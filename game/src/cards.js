// Original card roster, suit emblems, and inline SVG card art for Astral Tide

export const SUITS = ['solar', 'lunar', 'verdant', 'umbral'];

export const SUIT_META = {
  solar: {
    name: 'Solar',
    color: '#f59e0b',
    bonusText: 'Solar cards trigger Tide Surge',
    icon: '<svg viewBox="0 0 20 20" width="14" height="14"><circle cx="10" cy="10" r="4.5" fill="#fbbf24"/><g stroke="#fbbf24" stroke-width="1.6" stroke-linecap="round"><line x1="10" y1="1.5" x2="10" y2="4"/><line x1="10" y1="16" x2="10" y2="18.5"/><line x1="1.5" y1="10" x2="4" y2="10"/><line x1="16" y1="10" x2="18.5" y2="10"/><line x1="4" y1="4" x2="5.8" y2="5.8"/><line x1="14.2" y1="14.2" x2="16" y2="16"/><line x1="16" y1="4" x2="14.2" y2="5.8"/><line x1="5.8" y1="14.2" x2="4" y2="16"/></g></svg>',
  },
  lunar: {
    name: 'Lunar',
    color: '#38bdf8',
    bonusText: 'Lunar cards trigger Tide Surge',
    icon: '<svg viewBox="0 0 20 20" width="14" height="14"><path d="M12.5 2.5a7.5 7.5 0 1 0 5 13.1A6 6 0 1 1 12.5 2.5z" fill="#7dd3fc"/></svg>',
  },
  verdant: {
    name: 'Verdant',
    color: '#22c55e',
    bonusText: 'Verdant cards trigger Tide Surge',
    icon: '<svg viewBox="0 0 20 20" width="14" height="14"><path d="M16 3C9.5 3 4.5 7.5 4 15.5c3.5.5 7-1 9.5-3.5S16.5 6.5 16 3z" fill="#4ade80"/><path d="M4.5 15.5L12 8" stroke="#064e3b" stroke-width="1.5"/></svg>',
  },
  umbral: {
    name: 'Umbral',
    color: '#c084fc',
    bonusText: 'Umbral cards trigger Tide Surge',
    icon: '<svg viewBox="0 0 20 20" width="14" height="14"><circle cx="10" cy="10" r="7" fill="#c084fc"/><circle cx="12.2" cy="9.2" r="5.3" fill="#180a26"/></svg>',
  },
};

function artSvg(kind) {
  switch (kind) {
    case 'flare':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><defs><radialGradient id="gF" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#7c2d12" stop-opacity="0"/></radialGradient></defs><circle cx="60" cy="36" r="30" fill="url(#gF)"/><polygon points="60,6 67,27 92,36 67,45 60,66 53,45 28,36 53,27" fill="#fde047" stroke="#fff7ed" stroke-width="1.2"/></svg>';
    case 'lance':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M18 58 L96 14 L82 34 L104 20 L36 62 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.4"/><circle cx="94" cy="16" r="6" fill="#fef08a"/></svg>';
    case 'comet':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M16 54 Q52 38 96 16" stroke="#fb923c" stroke-width="9" stroke-linecap="round" opacity="0.55"/><path d="M24 50 Q58 36 96 16" stroke="#fde047" stroke-width="4" stroke-linecap="round"/><circle cx="96" cy="16" r="9" fill="#fef9c3"/><circle cx="42" cy="24" r="3" fill="#fdba74"/><circle cx="72" cy="52" r="2.5" fill="#fde047"/></svg>';
    case 'beacon':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><polygon points="60,8 74,62 46,62" fill="#92400e" stroke="#fbbf24" stroke-width="1.5"/><circle cx="60" cy="16" r="9" fill="#fef08a"/><path d="M30 16 L90 16 M42 6 L78 26 M78 6 L42 26" stroke="#fde047" stroke-width="1.5" opacity="0.8"/></svg>';
    case 'ward':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M60 8 L90 19 V38 C90 52 76 61 60 66 C44 61 30 52 30 38 V19 Z" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="2.5"/><path d="M60 16 L80 24 V37 C80 46 70 53 60 57 C50 53 40 46 40 37 V24 Z" fill="#38bdf8" opacity="0.35"/><path d="M64 24a11 11 0 1 0 8 18 9 9 0 1 1-8-18z" fill="#e0f2fe"/></svg>';
    case 'prism':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><polygon points="60,8 92,58 28,58" fill="#0369a1" fill-opacity="0.5" stroke="#7dd3fc" stroke-width="2"/><polygon points="60,18 79,52 41,52" fill="#bae6fd" fill-opacity="0.35"/><line x1="16" y1="36" x2="46" y2="36" stroke="#e0f2fe" stroke-width="2.5"/><line x1="74" y1="34" x2="106" y2="22" stroke="#38bdf8" stroke-width="2"/><line x1="74" y1="40" x2="106" y2="48" stroke="#c084fc" stroke-width="2"/></svg>';
    case 'chalice':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M40 16 H80 C80 36 72 44 60 44 C48 44 40 36 40 16 Z" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/><rect x="56" y="44" width="8" height="14" fill="#7dd3fc"/><rect x="44" y="58" width="32" height="5" rx="2" fill="#bae6fd"/><circle cx="60" cy="24" r="5" fill="#e0f2fe"/></svg>';
    case 'tidecall':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M14 48 C30 20 52 20 68 42 C80 56 96 52 106 30" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/><path d="M18 58 C36 34 56 36 72 52 C84 62 96 58 106 44" fill="none" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/></svg>';
    case 'thorn':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M22 60 Q48 16 98 14 Q76 48 22 60 Z" fill="#15803d" stroke="#86efac" stroke-width="2"/><path d="M26 56 L84 22" stroke="#bbf7d0" stroke-width="2"/><polygon points="44,36 34,26 50,30" fill="#4ade80"/><polygon points="64,34 78,42 60,42" fill="#4ade80"/></svg>';
    case 'golem':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><polygon points="60,8 84,26 76,62 44,62 36,26" fill="#14532d" stroke="#4ade80" stroke-width="2"/><circle cx="52" cy="30" r="4" fill="#bef264"/><circle cx="68" cy="30" r="4" fill="#bef264"/><path d="M48 46 H72" stroke="#86efac" stroke-width="2.5"/></svg>';
    case 'brew':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><rect x="52" y="10" width="16" height="10" rx="2" fill="#86efac"/><path d="M48 20 H72 L84 54 C86 60 80 64 74 64 H46 C40 64 34 60 36 54 Z" fill="#166534" stroke="#4ade80" stroke-width="2"/><circle cx="54" cy="46" r="4" fill="#bbf7d0"/><circle cx="66" cy="52" r="3" fill="#bbf7d0"/></svg>';
    case 'eclipse':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><circle cx="60" cy="36" r="24" fill="#a855f7" opacity="0.35"/><circle cx="60" cy="36" r="18" fill="#e9d5ff"/><circle cx="66" cy="34" r="16" fill="#160a24"/><path d="M20 36 H38 M82 36 H100" stroke="#d8b4fe" stroke-width="2"/></svg>';
    case 'siphon':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><path d="M22 52 C42 14 78 58 98 20" fill="none" stroke="#c084fc" stroke-width="4"/><circle cx="60" cy="36" r="14" fill="#581c87" stroke="#e9d5ff" stroke-width="2"/><circle cx="60" cy="36" r="6" fill="#f0abfc"/></svg>';
    case 'dagger':
      return '<svg viewBox="0 0 120 72" width="108" height="64"><polygon points="98,12 52,52 44,44" fill="#e9d5ff" stroke="#a855f7" stroke-width="1.8"/><rect x="34" y="48" width="16" height="6" transform="rotate(-45 42 51)" fill="#f0c96f"/><line x1="28" y1="60" x2="40" y2="48" stroke="#c084fc" stroke-width="5" stroke-linecap="round"/></svg>';
    default:
      return '<svg viewBox="0 0 120 72" width="108" height="64"><circle cx="60" cy="36" r="22" fill="#334155" stroke="#f0c96f" stroke-width="2"/></svg>';
  }
}

export const CARD_CATALOG = [
  // SOLAR
  {
    id: 'solar_flare',
    name: 'Solar Flare',
    suit: 'solar',
    cost: 1,
    badge: 'ATK 4',
    type: 'damage',
    value: 4,
    desc: 'Deal 4 damage.',
    surgeDesc: 'Surge: +2 damage',
    surgeBonus: { damage: 2 },
    art: artSvg('flare'),
  },
  {
    id: 'astral_lance',
    name: 'Astral Lance',
    suit: 'solar',
    cost: 2,
    badge: 'ATK 6',
    type: 'damage',
    value: 6,
    desc: 'Deal 6 damage.',
    surgeDesc: 'Surge: +2 dmg & Draw 1',
    surgeBonus: { damage: 2, draw: 1 },
    art: artSvg('lance'),
  },
  {
    id: 'comet_volley',
    name: 'Comet Volley',
    suit: 'solar',
    cost: 4,
    badge: 'ATK 10',
    type: 'damage',
    value: 10,
    desc: 'Deal 10 blazing damage.',
    surgeDesc: 'Surge: +3 damage',
    surgeBonus: { damage: 3 },
    art: artSvg('comet'),
  },
  {
    id: 'sunspire_beacon',
    name: 'Sunspire Beacon',
    suit: 'solar',
    cost: 3,
    badge: 'RELIC 2',
    type: 'construct',
    value: 2,
    constructDesc: 'Start of turn: Deal 2 dmg',
    constructEffect: { damage: 2 },
    desc: 'Relic: Deal 2 dmg each turn.',
    surgeDesc: 'Surge: +3 instant dmg',
    surgeBonus: { damage: 3 },
    art: artSvg('beacon'),
  },

  // LUNAR
  {
    id: 'crescent_ward',
    name: 'Crescent Ward',
    suit: 'lunar',
    cost: 1,
    badge: 'WARD 5',
    type: 'ward',
    value: 5,
    desc: 'Gain 5 Ward shield.',
    surgeDesc: 'Surge: +2 Ward & Draw 1',
    surgeBonus: { ward: 2, draw: 1 },
    art: artSvg('ward'),
  },
  {
    id: 'prism_barrier',
    name: 'Prism Barrier',
    suit: 'lunar',
    cost: 2,
    badge: 'WARD 6',
    type: 'ward_draw',
    value: 6,
    draw: 1,
    desc: 'Gain 6 Ward and Draw 1.',
    surgeDesc: 'Surge: +3 Ward',
    surgeBonus: { ward: 3 },
    art: artSvg('prism'),
  },
  {
    id: 'moonwell_chalice',
    name: 'Moonwell Chalice',
    suit: 'lunar',
    cost: 3,
    badge: 'RELIC 3',
    type: 'construct',
    value: 3,
    constructDesc: 'Start of turn: Gain 3 Ward',
    constructEffect: { ward: 3 },
    desc: 'Relic: Gain 3 Ward each turn.',
    surgeDesc: 'Surge: +3 instant Ward',
    surgeBonus: { ward: 3 },
    art: artSvg('chalice'),
  },
  {
    id: 'tidecaller_wave',
    name: 'Tidecaller Wave',
    suit: 'lunar',
    cost: 3,
    badge: 'ATK 5',
    type: 'damage_ward',
    value: 5,
    ward: 4,
    desc: 'Deal 5 dmg and gain 4 Ward.',
    surgeDesc: 'Surge: Draw 1 card',
    surgeBonus: { draw: 1 },
    art: artSvg('tidecall'),
  },

  // VERDANT
  {
    id: 'thorn_lash',
    name: 'Thorn Lash',
    suit: 'verdant',
    cost: 2,
    badge: 'DRAIN 4',
    type: 'drain',
    value: 4,
    heal: 3,
    desc: 'Deal 4 dmg and heal 3 HP.',
    surgeDesc: 'Surge: +2 heal',
    surgeBonus: { heal: 2 },
    art: artSvg('thorn'),
  },
  {
    id: 'starlight_brew',
    name: 'Starlight Brew',
    suit: 'verdant',
    cost: 2,
    badge: 'HEAL 6',
    type: 'heal',
    value: 6,
    desc: 'Restore 6 Life.',
    surgeDesc: 'Surge: +3 Ward & Draw 1',
    surgeBonus: { ward: 3, draw: 1 },
    art: artSvg('brew'),
  },
  {
    id: 'thorn_sentinel',
    name: 'Thorn Sentinel',
    suit: 'verdant',
    cost: 4,
    badge: 'RELIC 3',
    type: 'construct',
    value: 3,
    constructDesc: 'Turn: 2 dmg & heal 1 HP',
    constructEffect: { damage: 2, heal: 1 },
    desc: 'Relic: 2 dmg & 1 heal / turn.',
    surgeDesc: 'Surge: +4 instant Ward',
    surgeBonus: { ward: 4 },
    art: artSvg('golem'),
  },
  {
    id: 'briar_burst',
    name: 'Briar Burst',
    suit: 'verdant',
    cost: 1,
    badge: 'ATK 3',
    type: 'damage_heal',
    value: 3,
    heal: 2,
    desc: 'Deal 3 dmg and heal 2 HP.',
    surgeDesc: 'Surge: +2 damage',
    surgeBonus: { damage: 2 },
    art: artSvg('thorn'),
  },

  // UMBRAL
  {
    id: 'shadow_dagger',
    name: 'Shadow Dagger',
    suit: 'umbral',
    cost: 1,
    badge: 'PIERCE 3',
    type: 'pierce',
    value: 3,
    desc: 'Deal 3 damage ignoring Ward.',
    surgeDesc: 'Surge: +2 piercing dmg',
    surgeBonus: { pierce: 2 },
    art: artSvg('dagger'),
  },
  {
    id: 'void_siphon',
    name: 'Void Siphon',
    suit: 'umbral',
    cost: 3,
    badge: 'PIERCE 6',
    type: 'pierce_heal',
    value: 6,
    heal: 2,
    desc: '6 piercing dmg & heal 2 HP.',
    surgeDesc: 'Surge: Draw 1 card',
    surgeBonus: { draw: 1 },
    art: artSvg('siphon'),
  },
  {
    id: 'eclipse_blade',
    name: 'Eclipse Blade',
    suit: 'umbral',
    cost: 4,
    badge: 'PIERCE 9',
    type: 'pierce',
    value: 9,
    desc: 'Deal 9 dmg ignoring Ward.',
    surgeDesc: 'Surge: +3 piercing dmg',
    surgeBonus: { pierce: 3 },
    art: artSvg('eclipse'),
  },
  {
    id: 'dusk_ritual',
    name: 'Dusk Ritual',
    suit: 'umbral',
    cost: 2,
    badge: 'DRAW 2',
    type: 'draw_damage',
    value: 3,
    draw: 2,
    desc: 'Deal 3 dmg and Draw 2 cards.',
    surgeDesc: 'Surge: +2 piercing dmg',
    surgeBonus: { pierce: 2 },
    art: artSvg('siphon'),
  },
];

export function buildStarterDeck() {
  const deck = [];
  let uid = 1;
  // 20-card balanced deck: 2 copies of core 1-3 cost cards, 1 copy of 4-cost finishers
  const recipe = [
    ['solar_flare', 2],
    ['astral_lance', 2],
    ['comet_volley', 1],
    ['sunspire_beacon', 1],
    ['crescent_ward', 2],
    ['prism_barrier', 1],
    ['moonwell_chalice', 1],
    ['tidecaller_wave', 1],
    ['briar_burst', 2],
    ['thorn_lash', 1],
    ['starlight_brew', 1],
    ['thorn_sentinel', 1],
    ['shadow_dagger', 2],
    ['dusk_ritual', 1],
    ['void_siphon', 1],
  ];
  for (const [id, count] of recipe) {
    const base = CARD_CATALOG.find((c) => c.id === id);
    if (!base) continue;
    for (let i = 0; i < count; i++) {
      deck.push({ ...base, uid: uid++ });
    }
  }
  return deck;
}
