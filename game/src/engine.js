// Core Astral Tide game state, rules engine, AI opponent, and deterministic shot presets
import { createRng, shuffle } from './random.js';
import { SUITS, CARD_CATALOG, buildStarterDeck } from './cards.js';
import { sound } from './audio.js';

export const MAX_LIFE = 30;
export const MAX_MANA = 8;
export const MAX_HAND = 6;
export const MAX_CONSTRUCTS = 2;

export class AstralTideEngine {
  constructor(onChange, onFloat) {
    this.onChange = onChange;
    this.onFloat = onFloat;
    this.difficulty = 'adept';
    this.seed = 1;
    this.rng = createRng(1);
    this.state = null;
    this.aiTimer = null;
  }

  createSide(name) {
    const deck = shuffle(buildStarterDeck(), this.rng);
    return {
      name,
      life: MAX_LIFE,
      ward: 0,
      mana: 1,
      maxMana: 1,
      deck,
      hand: [],
      discard: [],
      constructs: [],
    };
  }

  startNewGame({ difficulty = this.difficulty, seed = Date.now() & 0xffff } = {}) {
    if (this.aiTimer) {
      clearTimeout(this.aiTimer);
      this.aiTimer = null;
    }
    this.difficulty = difficulty;
    this.seed = Number(seed) || 1;
    this.rng = createRng(this.seed);

    const player = this.createSide('Starweaver');
    const opp = this.createSide('The Tidekeeper');

    this.state = {
      screen: 'playing', // 'title' | 'playing' | 'win' | 'loss'
      difficulty,
      turn: 1,
      activeSide: 'player',
      tideIndex: 0,
      tideSuit: SUITS[0],
      selectedIndex: 0,
      score: 0,
      surgesTriggered: 0,
      cardsPlayed: 0,
      lastPlayed: null,
      log: ['Duel begun. The Solar Tide rises!'],
      player,
      opp,
      showHelp: false,
    };

    for (let i = 0; i < 4; i++) {
      this.drawCard(player);
      this.drawCard(opp);
    }

    this.onChange(this.state);
  }

  setTitleScreen() {
    this.startNewGame({ difficulty: this.difficulty, seed: this.seed });
    this.state.screen = 'title';
    this.onChange(this.state);
  }

  drawCard(side) {
    if (side.hand.length >= MAX_HAND) return null;
    if (side.deck.length === 0) {
      if (side.discard.length === 0) return null;
      side.deck = shuffle(side.discard, this.rng);
      side.discard = [];
    }
    const card = side.deck.pop();
    if (card) side.hand.push(card);
    return card;
  }

  addLog(text, kind = 'neutral') {
    this.state.log.unshift({ text, kind });
    if (this.state.log.length > 5) this.state.log.length = 5;
  }

  applyDamage(target, amount, piercing = false) {
    if (amount <= 0) return 0;
    let remaining = amount;
    if (!piercing && target.ward > 0) {
      const absorbed = Math.min(target.ward, remaining);
      target.ward -= absorbed;
      remaining -= absorbed;
    }
    if (remaining > 0) {
      target.life = Math.max(0, target.life - remaining);
    }
    return remaining;
  }

  applyHeal(target, amount) {
    if (amount <= 0) return 0;
    const before = target.life;
    target.life = Math.min(MAX_LIFE, target.life + amount);
    return target.life - before;
  }

  triggerConstructs(sideKey) {
    const actor = this.state[sideKey];
    const rival = this.state[sideKey === 'player' ? 'opp' : 'player'];
    for (const c of actor.constructs) {
      const eff = c.constructEffect || {};
      if (eff.damage) {
        const dealt = this.applyDamage(rival, eff.damage, false);
        this.addLog(actor.name + "'s " + c.name + ' strikes for ' + eff.damage + ' dmg (' + dealt + ' to HP).', sideKey);
        if (sideKey === 'player') this.state.score += eff.damage * 15;
      }
      if (eff.ward) {
        actor.ward += eff.ward;
        this.addLog(actor.name + "'s " + c.name + ' grants +' + eff.ward + ' Ward.', sideKey);
      }
      if (eff.heal) {
        const healed = this.applyHeal(actor, eff.heal);
        if (healed > 0) this.addLog(actor.name + "'s " + c.name + ' restores +' + healed + ' HP.', sideKey);
      }
    }
    this.checkEnd();
  }

  playCard(sideKey, handIndex) {
    if (!this.state || this.state.screen !== 'playing') return false;
    if (this.state.activeSide !== sideKey) return false;

    const actor = this.state[sideKey];
    const rival = this.state[sideKey === 'player' ? 'opp' : 'player'];
    const card = actor.hand[handIndex];
    if (!card || card.cost > actor.mana) return false;

    actor.mana -= card.cost;
    actor.hand.splice(handIndex, 1);
    const isSurge = card.suit === this.state.tideSuit;

    let totalDmg = 0;
    let totalPierce = 0;
    let totalWard = 0;
    let totalHeal = 0;
    let totalDraw = 0;

    if (card.type === 'damage') totalDmg += card.value;
    else if (card.type === 'ward') totalWard += card.value;
    else if (card.type === 'ward_draw') { totalWard += card.value; totalDraw += card.draw || 1; }
    else if (card.type === 'damage_ward') { totalDmg += card.value; totalWard += card.ward || 0; }
    else if (card.type === 'drain' || card.type === 'damage_heal') { totalDmg += card.value; totalHeal += card.heal || 0; }
    else if (card.type === 'heal') totalHeal += card.value;
    else if (card.type === 'pierce') totalPierce += card.value;
    else if (card.type === 'pierce_heal') { totalPierce += card.value; totalHeal += card.heal || 0; }
    else if (card.type === 'draw_damage') { totalDmg += card.value; totalDraw += card.draw || 1; }
    else if (card.type === 'construct') {
      if (actor.constructs.length >= MAX_CONSTRUCTS) {
        const retired = actor.constructs.shift();
        if (retired) actor.discard.push(retired);
      }
      actor.constructs.push(card);
    }

    if (card.type !== 'construct') {
      actor.discard.push(card);
    }

    if (isSurge && card.surgeBonus) {
      totalDmg += card.surgeBonus.damage || 0;
      totalPierce += card.surgeBonus.pierce || 0;
      totalWard += card.surgeBonus.ward || 0;
      totalHeal += card.surgeBonus.heal || 0;
      totalDraw += card.surgeBonus.draw || 0;
      if (sideKey === 'player') {
        this.state.surgesTriggered += 1;
        this.state.score += 75;
      }
    }

    if (totalDmg > 0) {
      this.applyDamage(rival, totalDmg, false);
      sound.hit();
      if (this.onFloat) this.onFloat('-' + totalDmg, sideKey === 'player' ? '#f87171' : '#fb923c');
    }
    if (totalPierce > 0) {
      this.applyDamage(rival, totalPierce, true);
      sound.hit();
      if (this.onFloat) this.onFloat('-' + totalPierce + ' PIERCE', '#e879f9');
    }
    if (totalWard > 0) {
      actor.ward += totalWard;
      sound.ward();
      if (this.onFloat) this.onFloat('+' + totalWard + ' WARD', '#7dd3fc');
    }
    if (totalHeal > 0) {
      this.applyHeal(actor, totalHeal);
      if (this.onFloat) this.onFloat('+' + totalHeal + ' HP', '#4ade80');
    }
    for (let i = 0; i < totalDraw; i++) this.drawCard(actor);

    sound.playCard(card.suit, isSurge);

    if (sideKey === 'player') {
      this.state.cardsPlayed += 1;
      this.state.score += (totalDmg + totalPierce) * 20 + totalWard * 10 + totalHeal * 10 + 15;
      if (this.state.selectedIndex >= actor.hand.length) {
        this.state.selectedIndex = Math.max(0, actor.hand.length - 1);
      }
    }

    this.state.lastPlayed = { card, by: sideKey, isSurge };
    const summaryParts = [];
    if (totalDmg) summaryParts.push(totalDmg + ' dmg');
    if (totalPierce) summaryParts.push(totalPierce + ' pierce');
    if (totalWard) summaryParts.push('+' + totalWard + ' Ward');
    if (totalHeal) summaryParts.push('+' + totalHeal + ' HP');
    if (totalDraw) summaryParts.push('Draw ' + totalDraw);
    if (card.type === 'construct') summaryParts.push('Summoned Relic');

    this.addLog(
      (sideKey === 'player' ? 'You' : 'Tidekeeper') +
        ' played ' + card.name + (isSurge ? ' [TIDE SURGE!]' : '') +
        (summaryParts.length ? ' -> ' + summaryParts.join(', ') : ''),
      isSurge ? 'surge' : sideKey
    );

    this.checkEnd();
    this.onChange(this.state);
    return true;
  }

  checkEnd() {
    if (!this.state || this.state.screen !== 'playing') return;
    if (this.state.opp.life <= 0) {
      this.state.score += this.state.player.life * 35 + Math.max(0, 15 - this.state.turn) * 30;
      this.state.screen = 'win';
      sound.win();
      this.addLog('Victory! The Tidekeeper falls before your Starlight.', 'surge');
    } else if (this.state.player.life <= 0) {
      this.state.screen = 'loss';
      sound.loss();
      this.addLog('Defeat! Your Starlight has been extinguished.', 'opp');
    }
  }

  endPlayerTurn() {
    if (!this.state || this.state.screen !== 'playing' || this.state.activeSide !== 'player') return;
    sound.endTurn();
    this.state.activeSide = 'opp';
    const opp = this.state.opp;
    opp.maxMana = Math.min(MAX_MANA, this.state.turn + (this.difficulty === 'archon' ? 1 : 0));
    opp.mana = opp.maxMana;
    this.drawCard(opp);
    this.triggerConstructs('opp');
    this.onChange(this.state);

    if (this.state.screen !== 'playing') return;
    this.aiTimer = setTimeout(() => this.runOpponentTurn(), 380);
  }

  scoreAiCard(card) {
    const opp = this.state.opp;
    const player = this.state.player;
    let s = card.cost * 2;
    const isSurge = card.suit === this.state.tideSuit;
    if (isSurge) s += this.difficulty === 'apprentice' ? 1 : 4;
    if (card.type === 'pierce' || card.type === 'pierce_heal') {
      s += player.ward > 0 ? 6 : 3;
      if (card.value >= player.life) s += 50;
    }
    if (card.type === 'damage' || card.type === 'damage_ward' || card.type === 'drain') {
      s += card.value;
      if (card.value >= player.life + player.ward) s += 50;
    }
    if (card.type === 'ward' || card.type === 'ward_draw') {
      s += opp.life <= 14 ? 7 : 3;
    }
    if (card.type === 'heal' && opp.life < MAX_LIFE - 4) s += 6;
    if (card.type === 'construct' && opp.constructs.length < MAX_CONSTRUCTS) s += 6;
    return s;
  }

  runOpponentTurn() {
    this.aiTimer = null;
    if (!this.state || this.state.screen !== 'playing' || this.state.activeSide !== 'opp') return;

    const opp = this.state.opp;
    let safety = 0;
    while (safety++ < 6 && this.state.screen === 'playing') {
      const affordable = opp.hand
        .map((c, idx) => ({ c, idx, score: this.scoreAiCard(c) }))
        .filter((x) => x.c.cost <= opp.mana);
      if (affordable.length === 0) break;
      affordable.sort((a, b) => b.score - a.score);
      const pick = this.difficulty === 'apprentice' && affordable.length > 1 && this.rng() < 0.35
        ? affordable[1]
        : affordable[0];
      this.playCard('opp', pick.idx);
    }

    if (this.state.screen !== 'playing') return;

    // Advance to next Player turn and rotate Astral Tide
    this.state.turn += 1;
    this.state.tideIndex = (this.state.tideIndex + 1) % SUITS.length;
    this.state.tideSuit = SUITS[this.state.tideIndex];
    this.state.activeSide = 'player';

    const player = this.state.player;
    player.maxMana = Math.min(MAX_MANA, this.state.turn);
    player.mana = player.maxMana;
    this.drawCard(player);
    this.addLog('Turn ' + this.state.turn + ': Tide shifts to ' + this.state.tideSuit.toUpperCase() + '.', 'neutral');
    this.triggerConstructs('player');
    this.onChange(this.state);
  }

  // Deterministic visual states for ?shot=title|table|win|loss
  loadShotPreset(shotName, seed = 1) {
    this.startNewGame({ difficulty: 'adept', seed });
    const byId = (id, uid) => ({ ...CARD_CATALOG.find((c) => c.id === id), uid });

    if (shotName === 'title') {
      this.state.screen = 'title';
      this.onChange(this.state);
      return;
    }

    // Build an exciting mid-duel board for table / win / loss
    this.state.turn = 5;
    this.state.tideIndex = 0;
    this.state.tideSuit = 'solar';
    this.state.score = 640;
    this.state.surgesTriggered = 3;
    this.state.cardsPlayed = 8;

    this.state.player.life = 22;
    this.state.player.ward = 5;
    this.state.player.mana = 5;
    this.state.player.maxMana = 5;
    this.state.player.hand = [
      byId('solar_flare', 101),
      byId('astral_lance', 102),
      byId('prism_barrier', 103),
      byId('thorn_lash', 104),
      byId('void_siphon', 105),
    ];
    this.state.player.constructs = [byId('sunspire_beacon', 106)];
    this.state.player.deck = this.state.player.deck.slice(0, 9);
    this.state.player.discard = [byId('crescent_ward', 107), byId('briar_burst', 108), byId('shadow_dagger', 109)];

    this.state.opp.life = 14;
    this.state.opp.ward = 4;
    this.state.opp.mana = 2;
    this.state.opp.maxMana = 5;
    this.state.opp.hand = [
      byId('crescent_ward', 201),
      byId('shadow_dagger', 202),
      byId('comet_volley', 203),
      byId('starlight_brew', 204),
    ];
    this.state.opp.constructs = [byId('moonwell_chalice', 205)];
    this.state.opp.deck = this.state.opp.deck.slice(0, 10);

    this.state.lastPlayed = { card: byId('tidecaller_wave', 206), by: 'opp', isSurge: false };
    this.state.selectedIndex = 1;
    this.state.log = [
      { text: 'Turn 5: Tide shifts to SOLAR. Solar cards trigger Tide Surge!', kind: 'surge' },
      { text: 'Your Sunspire Beacon strikes for 2 dmg (2 to HP).', kind: 'player' },
      { text: 'Tidekeeper played Tidecaller Wave -> 5 dmg, +4 Ward', kind: 'opp' },
      { text: 'You played Crescent Ward [TIDE SURGE!] -> +7 Ward, Draw 1', kind: 'surge' },
    ];

    if (shotName === 'win') {
      this.state.opp.life = 0;
      this.state.opp.ward = 0;
      this.state.player.life = 19;
      this.state.turn = 8;
      this.state.surgesTriggered = 5;
      this.state.score = 1845;
      this.state.screen = 'win';
    } else if (shotName === 'loss') {
      this.state.player.life = 0;
      this.state.player.ward = 0;
      this.state.opp.life = 9;
      this.state.turn = 7;
      this.state.surgesTriggered = 2;
      this.state.score = 720;
      this.state.screen = 'loss';
    } else {
      this.state.screen = 'playing';
    }

    this.onChange(this.state);
  }
}
