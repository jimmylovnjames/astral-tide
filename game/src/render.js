// DOM renderer for Astral Tide
import { SUIT_META, CARD_CATALOG } from './cards.js';
import { MAX_LIFE, MAX_MANA, MAX_CONSTRUCTS } from './engine.js';

function cardBackHtml() {
  return '<div class="card-back"><svg viewBox="0 0 40 56" width="32" height="44"><polygon points="20,6 24,22 36,28 24,34 20,50 16,34 4,28 16,22" fill="none" stroke="#e8c36e" stroke-width="1.6"/><circle cx="20" cy="28" r="4" fill="#8ad8ff"/></svg></div>';
}

export function renderCardHtml(card, { playable = false, selected = false, tideMatch = false, keyHint = '', mini = false } = {}) {
  const suit = SUIT_META[card.suit];
  const cls = [
    'game-card',
    'suit-' + card.suit,
    mini ? 'mini' : '',
    playable ? 'playable' : mini ? '' : 'unplayable',
    selected ? 'selected' : '',
    tideMatch ? 'tide-match' : '',
  ].filter(Boolean).join(' ');

  return (
    '<div class="' + cls + '">' +
      '<div class="card-top">' +
        '<span class="card-cost" title="Aether Cost">' + card.cost + '</span>' +
        '<span class="card-suit-tag" style="color:' + suit.color + '">' + suit.icon + '<span>' + suit.name + '</span></span>' +
      '</div>' +
      '<div class="card-art">' + card.art + '</div>' +
      '<div class="card-name">' + card.name + '</div>' +
      (mini
        ? '<div class="card-stats-row"><span class="card-val-badge">' + card.badge + '</span></div>'
        : '<div class="card-stats-row"><span class="card-val-badge">' + card.badge + '</span>' + (keyHint ? '<span class="card-key-hint">[' + keyHint + ']</span>' : '') + '</div>' +
          '<div class="card-desc">' + card.desc + '</div>' +
          '<div class="card-surge">' + card.surgeDesc + '</div>') +
    '</div>'
  );
}

export function createRenderer(onCardClick, onCardSelect) {
  const el = {
    oppLifeBar: document.getElementById('opp-life-bar'),
    oppLifeText: document.getElementById('opp-life-text'),
    oppWardPill: document.getElementById('opp-ward-pill'),
    oppManaText: document.getElementById('opp-mana-text'),
    oppHand: document.getElementById('opp-hand'),
    oppHandCount: document.getElementById('opp-hand-count'),
    oppDeckCount: document.getElementById('opp-deck-count'),
    oppConstructs: document.getElementById('opp-constructs'),
    diffPill: document.getElementById('diff-pill'),

    tideBanner: document.getElementById('tide-banner'),
    tideIcon: document.getElementById('tide-icon'),
    tideName: document.getElementById('tide-name'),
    tideBonus: document.getElementById('tide-bonus'),
    turnPill: document.getElementById('turn-pill'),
    scorePill: document.getElementById('score-pill'),

    playerConstructs: document.getElementById('player-constructs'),
    lastPlayedSlot: document.getElementById('last-played-slot'),
    combatLog: document.getElementById('combat-log'),
    floatLayer: document.getElementById('float-layer'),
    playerDeckCount: document.getElementById('player-deck-count'),
    playerDiscardCount: document.getElementById('player-discard-count'),
    btnEndTurn: document.getElementById('btn-end-turn'),
    turnIndicator: document.getElementById('turn-indicator'),

    playerHand: document.getElementById('player-hand'),
    playerLifeBar: document.getElementById('player-life-bar'),
    playerLifeText: document.getElementById('player-life-text'),
    playerWardPill: document.getElementById('player-ward-pill'),
    playerManaText: document.getElementById('player-mana-text'),
    playerManaGems: document.getElementById('player-mana-gems'),
    surgesPill: document.getElementById('surges-pill'),

    overlayTitle: document.getElementById('overlay-title'),
    titleShowcase: document.getElementById('title-showcase'),
    overlayEnd: document.getElementById('overlay-end'),
    endModal: document.getElementById('end-modal'),
    endKicker: document.getElementById('end-kicker'),
    endTitle: document.getElementById('end-title'),
    endSubtitle: document.getElementById('end-subtitle'),
    endScore: document.getElementById('end-score'),
    endPlayerHp: document.getElementById('end-player-hp'),
    endOppHp: document.getElementById('end-opp-hp'),
    endTurns: document.getElementById('end-turns'),
    endSurges: document.getElementById('end-surges'),
    endRank: document.getElementById('end-rank'),
    overlayHelp: document.getElementById('overlay-help'),
  };

  // Populate title screen showcase cards once
  const showcaseIds = ['astral_lance', 'prism_barrier', 'thorn_sentinel', 'eclipse_blade'];
  el.titleShowcase.innerHTML = showcaseIds
    .map((id) => {
      const c = CARD_CATALOG.find((x) => x.id === id);
      return c ? renderCardHtml(c, { mini: true }) : '';
    })
    .join('');

  function renderConstructs(container, list) {
    let html = '';
    for (let i = 0; i < MAX_CONSTRUCTS; i++) {
      const c = list[i];
      if (c) {
        html += '<div class="construct-chip"><span class="construct-name">' + c.name + '</span><span class="construct-desc">' + c.constructDesc + '</span></div>';
      } else {
        html += '<div class="construct-chip empty">Empty Relic Slot</div>';
      }
    }
    container.innerHTML = html;
  }

  function spawnFloat(text, color = '#fde047') {
    const node = document.createElement('div');
    node.className = 'float-num';
    node.style.color = color;
    node.textContent = text;
    el.floatLayer.appendChild(node);
    setTimeout(() => node.remove(), 950);
  }

  function render(state) {
    if (!state) return;
    const { player, opp } = state;

    // Opponent HUD
    el.oppLifeBar.style.width = Math.max(0, (opp.life / MAX_LIFE) * 100) + '%';
    el.oppLifeText.textContent = opp.life + ' / ' + MAX_LIFE + ' HP';
    el.oppWardPill.textContent = 'WARD ' + opp.ward;
    el.oppManaText.textContent = opp.mana + ' / ' + opp.maxMana;
    el.oppHandCount.textContent = opp.hand.length + (opp.hand.length === 1 ? ' card' : ' cards');
    el.oppDeckCount.textContent = 'Deck ' + opp.deck.length;
    el.diffPill.textContent = state.difficulty[0].toUpperCase() + state.difficulty.slice(1);
    el.oppHand.innerHTML = opp.hand.map(() => cardBackHtml()).join('');

    // Tide + meta
    const tideMeta = SUIT_META[state.tideSuit];
    el.tideBanner.className = 'tide-banner tide-' + state.tideSuit;
    el.tideIcon.innerHTML = tideMeta.icon;
    el.tideName.textContent = tideMeta.name.toUpperCase();
    el.tideName.style.color = tideMeta.color;
    el.tideBonus.textContent = tideMeta.bonusText;
    el.turnPill.textContent = 'TURN ' + state.turn;
    el.scorePill.textContent = 'SCORE ' + state.score;

    // Constructs
    renderConstructs(el.oppConstructs, opp.constructs);
    renderConstructs(el.playerConstructs, player.constructs);

    // Last played + log
    if (state.lastPlayed) {
      el.lastPlayedSlot.innerHTML = renderCardHtml(state.lastPlayed.card, { mini: true, tideMatch: state.lastPlayed.isSurge });
    } else {
      el.lastPlayedSlot.innerHTML = '<div class="empty-clash">Play a card to channel the Astral Tide</div>';
    }
    el.combatLog.innerHTML = state.log
      .map((entry) => '<div class="log-entry ' + (entry.kind || 'neutral') + '">' + entry.text + '</div>')
      .join('');

    // Piles + Turn indicator
    el.playerDeckCount.textContent = String(player.deck.length);
    el.playerDiscardCount.textContent = String(player.discard.length);
    const isPlayerTurn = state.screen === 'playing' && state.activeSide === 'player';
    el.btnEndTurn.disabled = !isPlayerTurn;
    el.turnIndicator.textContent = isPlayerTurn ? 'YOUR TURN' : 'TIDEKEEPER TURN';
    el.turnIndicator.className = 'turn-indicator ' + (isPlayerTurn ? 'your-turn' : 'opp-turn');

    // Player HUD
    el.playerLifeBar.style.width = Math.max(0, (player.life / MAX_LIFE) * 100) + '%';
    el.playerLifeText.textContent = player.life + ' / ' + MAX_LIFE + ' HP';
    el.playerWardPill.textContent = 'WARD ' + player.ward;
    el.playerManaText.textContent = player.mana + ' / ' + player.maxMana;
    el.surgesPill.textContent = 'SURGES ' + state.surgesTriggered;

    let gemsHtml = '';
    for (let i = 0; i < MAX_MANA; i++) {
      const cls = i < player.mana ? 'mana-gem filled' : i < player.maxMana ? 'mana-gem maxed' : 'mana-gem';
      gemsHtml += '<span class="' + cls + '"></span>';
    }
    el.playerManaGems.innerHTML = gemsHtml;

    // Player hand
    el.playerHand.innerHTML = '';
    player.hand.forEach((card, idx) => {
      const playable = isPlayerTurn && card.cost <= player.mana;
      const selected = idx === state.selectedIndex;
      const tideMatch = card.suit === state.tideSuit;
      const wrapper = document.createElement('div');
      wrapper.innerHTML = renderCardHtml(card, { playable, selected, tideMatch, keyHint: String(idx + 1) });
      const cardEl = wrapper.firstElementChild;
      cardEl.dataset.index = String(idx);
      cardEl.addEventListener('mouseenter', () => onCardSelect(idx));
      cardEl.addEventListener('click', () => onCardClick(idx));
      el.playerHand.appendChild(cardEl);
    });

    // Overlays
    el.overlayTitle.classList.toggle('visible', state.screen === 'title');
    el.overlayHelp.classList.toggle('visible', Boolean(state.showHelp));

    const isEnd = state.screen === 'win' || state.screen === 'loss';
    el.overlayEnd.classList.toggle('visible', isEnd);
    if (isEnd) {
      const won = state.screen === 'win';
      el.endModal.className = 'end-card ' + (won ? 'win-mode' : 'loss-mode');
      el.endKicker.textContent = won ? 'STARWEAVER TRIUMPHANT' : 'STARLIGHT EXTINGUISHED';
      el.endTitle.textContent = won ? 'VICTORY' : 'DEFEAT';
      el.endSubtitle.textContent = won
        ? 'You mastered the Astral Tide and shattered the Tidekeeper.'
        : 'The Tidekeeper overwhelmed your defenses. Realign the stars and try again.';
      el.endScore.textContent = String(state.score);
      el.endPlayerHp.textContent = player.life + ' HP';
      el.endOppHp.textContent = opp.life + ' HP';
      el.endTurns.textContent = String(state.turn);
      el.endSurges.textContent = String(state.surgesTriggered);
      const rank = won ? (state.score >= 1600 ? 'S' : state.score >= 1100 ? 'A' : 'B') : 'C';
      el.endRank.textContent = rank;
    }
  }

  return { render, spawnFloat };
}
