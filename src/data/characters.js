// ================================================================
//  CHARACTERS — datos de todos los personajes jugables
//  Para añadir un personaje nuevo: copia un bloque y modifica.
//  El sprite referencia una clave de textura generada en BootScene.
// ================================================================
export const CHARACTERS = {
  protag: {
    key: 'protag', sprite: 'char_protag', gkSprite: 'char_protag_gk',
    name: 'Luc', role: 'Centrocampista', menuEmoji: '⚡',
    pt: 50, maxPt: 50,
    accentColor: '#38bdf8',
    barClass: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    hudLabel: 'LUC:',
    baseStats: { tiro: 72, velocidad: 78, defensa: 55, regate: 80, resistencia: 70 },
    moves: {
      duel_attack: [
        { name: 'Regate Clásico',     cost: 0,  rate: 0.50, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Espejismo de Balón', cost: 15, rate: 1.00, color: '#38bdf8', btnClass: 'bg-cyan-600 hover:bg-cyan-500 border-cyan-900 shadow-[0_0_15px_rgba(6,182,212,0.4)]' }
      ],
      duel_defend: [
        { name: 'Carga con Hombro', cost: 0,  rate: 0.40, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Corte Rápido',     cost: 15, rate: 0.90, color: '#facc15', btnClass: 'bg-yellow-600 hover:bg-yellow-500 border-yellow-900 shadow-[0_0_15px_rgba(250,204,21,0.4)]' }
      ],
      shoot: [
        { name: 'Chut Potente',   cost: 0,  rate: 0.30, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Tiro Relámpago', cost: 25, rate: 0.85, color: '#facc15', btnClass: 'bg-yellow-500 hover:bg-yellow-400 border-yellow-800 text-yellow-900 shadow-[0_0_15px_rgba(250,204,21,0.6)]' }
      ],
      defend_goal: [
        { name: 'Despeje de Puños', cost: 0,  rate: 0.20, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Mano Mágica',      cost: 20, rate: 0.90, color: '#facc15', btnClass: 'bg-amber-600 hover:bg-amber-500 border-amber-900 shadow-[0_0_15px_rgba(245,158,11,0.6)]' }
      ]
    }
  },

  teammate: {
    key: 'teammate', sprite: 'char_striker',
    name: 'Zabel', role: 'Delantero', menuEmoji: '🔥',
    pt: 60, maxPt: 60,
    accentColor: '#f97316',
    barClass: 'bg-gradient-to-r from-orange-500 to-red-600',
    hudLabel: 'ZABEL:',
    baseStats: { tiro: 88, velocidad: 85, defensa: 38, regate: 75, resistencia: 55 },
    moves: {
      duel_attack: [
        { name: 'Regate Clásico',   cost: 0,  rate: 0.50, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Avance Flamígero', cost: 20, rate: 1.00, color: '#ef4444', btnClass: 'bg-red-600 hover:bg-red-500 border-red-900 shadow-[0_0_15px_rgba(239,68,68,0.4)]' }
      ],
      duel_defend: [
        { name: 'Carga con Hombro', cost: 0,  rate: 0.40, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Segada Ardiente',  cost: 20, rate: 0.95, color: '#ef4444', btnClass: 'bg-orange-600 hover:bg-orange-500 border-orange-900 shadow-[0_0_15px_rgba(234,88,12,0.4)]' }
      ],
      shoot: [
        { name: 'Chut Potente',    cost: 0,  rate: 0.30, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Tornado de Fuego',cost: 30, rate: 0.95, color: '#ef4444', btnClass: 'bg-red-600 hover:bg-red-500 border-red-900 shadow-[0_0_15px_rgba(239,68,68,0.6)]' }
      ],
      defend_goal: [
        { name: 'Despeje de Puños', cost: 0, rate: 0.20, color: '#fff', btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' }
      ]
    }
  },

  defensor: {
    key: 'defensor', sprite: 'char_defender',
    name: 'Jack', role: 'Defensa Central', menuEmoji: '🪨',
    pt: 45, maxPt: 45,
    accentColor: '#22c55e',
    barClass: 'bg-gradient-to-r from-green-500 to-emerald-600',
    hudLabel: 'JACK:',
    baseStats: { tiro: 52, velocidad: 55, defensa: 92, regate: 58, resistencia: 88 },
    moves: {
      duel_attack: [
        { name: 'Regate Clásico', cost: 0,  rate: 0.50, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Bloqueo Total',  cost: 15, rate: 0.85, color: '#22c55e', btnClass: 'bg-emerald-700 hover:bg-emerald-600 border-emerald-900 shadow-[0_0_15px_rgba(34,197,94,0.4)]' }
      ],
      duel_defend: [
        { name: 'Carga con Hombro',  cost: 0,  rate: 0.40, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Muro de Hormigón',  cost: 20, rate: 0.95, color: '#22c55e', btnClass: 'bg-emerald-700 hover:bg-emerald-600 border-emerald-900 shadow-[0_0_15px_rgba(34,197,94,0.4)]' }
      ],
      shoot: [
        { name: 'Chut Potente',       cost: 0,  rate: 0.30, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Cañonazo Defensivo', cost: 20, rate: 0.75, color: '#22c55e', btnClass: 'bg-emerald-700 hover:bg-emerald-600 border-emerald-900 shadow-[0_0_15px_rgba(34,197,94,0.5)]' }
      ],
      defend_goal: [
        { name: 'Despeje de Puños', cost: 0,  rate: 0.20, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Placaje de Élite', cost: 30, rate: 1.00, color: '#22c55e', btnClass: 'bg-emerald-700 hover:bg-emerald-600 border-emerald-900 shadow-[0_0_20px_rgba(34,197,94,0.7)]' }
      ]
    }
  },

  winger: {
    key: 'winger', sprite: 'char_winger',
    name: 'Powder', role: 'Extremo', menuEmoji: '💨',
    pt: 40, maxPt: 40,
    accentColor: '#0ea5e9',
    barClass: 'bg-gradient-to-r from-sky-400 to-blue-500',
    hudLabel: 'POWDER:',
    baseStats: { tiro: 68, velocidad: 96, defensa: 30, regate: 88, resistencia: 60 },
    moves: {
      duel_attack: [
        { name: 'Regate Clásico', cost: 0,  rate: 0.50, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Sprint Ciclón',  cost: 15, rate: 0.95, color: '#0ea5e9', btnClass: 'bg-sky-600 hover:bg-sky-500 border-sky-900 shadow-[0_0_15px_rgba(14,165,233,0.4)]' }
      ],
      duel_defend: [
        { name: 'Carga con Hombro', cost: 0, rate: 0.40, color: '#fff', btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' }
      ],
      shoot: [
        { name: 'Chut Potente',  cost: 0,  rate: 0.30, color: '#fff',    btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' },
        { name: 'Tiro Vendaval', cost: 20, rate: 0.80, color: '#0ea5e9', btnClass: 'bg-sky-600 hover:bg-sky-500 border-sky-900 shadow-[0_0_15px_rgba(14,165,233,0.6)]' }
      ],
      defend_goal: [
        { name: 'Despeje de Puños', cost: 0, rate: 0.20, color: '#fff', btnClass: 'bg-slate-700 hover:bg-slate-600 border-slate-900' }
      ]
    }
  }
};

// Datos de cinemáticas por movimiento
export const CINEMATIC_EFFECTS = {
  'Espejismo de Balón':  { color: 0x38bdf8, scaleStart: 2.0, life: 800  },
  'Avance Flamígero':    { color: 0xef4444, scaleStart: 2.5, life: 1000 },
  'Segada Ardiente':     { color: 0xef4444, scaleStart: 2.5, life: 1000 },
  'Tornado de Fuego':    { color: 0xdc2626, scaleStart: 4.0, life: 1500 },
  'Tiro Relámpago':      { color: 0xfacc15, scaleStart: 3.0, life: 800  },
  'Corte Rápido':        { color: 0xfacc15, scaleStart: 3.0, life: 800  },
  'Bloqueo Total':       { color: 0x22c55e, scaleStart: 3.0, life: 900  },
  'Muro de Hormigón':    { color: 0x22c55e, scaleStart: 3.0, life: 900  },
  'Placaje de Élite':    { color: 0x22c55e, scaleStart: 4.0, life: 1500 },
  'Cañonazo Defensivo':  { color: 0x22c55e, scaleStart: 4.0, life: 1500 },
  'Mano Mágica':         { color: 0xf59e0b, scaleStart: 2.0, life: 1500, useHand: true },
  'Despeje de Puños':    { color: 0xffffff, scaleStart: 1.0, life: 500  },
  'Sprint Ciclón':       { color: 0x0ea5e9, scaleStart: 2.2, life: 800  },
  'Tiro Vendaval':       { color: 0x0ea5e9, scaleStart: 3.5, life: 1200 }
};

export const CINEMATIC_SHAKE_MOVES   = ['Tornado de Fuego', 'Tiro Relámpago', 'Mano Mágica', 'Placaje de Élite', 'Tiro Vendaval'];
export const CINEMATIC_GOALIE_ORIGIN = ['Parada Normal', 'Mano Mágica', 'Despeje de Puños', 'Placaje de Élite'];

export const MENU_TITLES = {
  duel_attack:  { text: '¡CHOQUE DE TITANES!', cls: 'text-red-400'    },
  duel_defend:  { text: '¡ROBA ESE BALÓN!',    cls: 'text-blue-400'   },
  shoot:        { text: '¡DESTROZA LA RED!',   cls: 'text-yellow-400' },
  defend_goal:  { text: '¡PROTEGE LA META!',   cls: 'text-orange-500' }
};

export const ACTION_MSGS = {
  duel_attack:  { ok: '¡Regate Imparable!',   fail: '¡Te han barrido!'      },
  duel_defend:  { ok: '¡Balón Nuestro!',       fail: '¡Te han roto la cadera!' },
  shoot:        { ok: '¡GOLAZO HISTÓRICO!',    fail: '¡Despeje en la línea!' },
  defend_goal:  { ok: '¡PARADÓN BRUTAL!',      fail: '¡GOOOOL DEL RIVAL!'    }
};

export const STAT_CONFIG = [
  { key: 'tiro',        label: 'Tiro',        emoji: '🎯', color: '#f87171' },
  { key: 'velocidad',   label: 'Velocidad',   emoji: '⚡', color: '#fbbf24' },
  { key: 'defensa',     label: 'Defensa',     emoji: '🛡️', color: '#60a5fa' },
  { key: 'regate',      label: 'Regate',      emoji: '🌀', color: '#a78bfa' },
  { key: 'resistencia', label: 'Resistencia', emoji: '🫁', color: '#4ade80' }
];