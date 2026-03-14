// ================================================================
//  SHOPS & ITEMS — tiendas, catálogos e inventario del juego
// ================================================================

// Todos los objetos del inventario (cofres + comprados en tiendas)
export const ITEMS = [
  { flag: 'hasBoots',      emoji: '👢', name: 'Botas Fibra Carbono',    desc: 'Velocidad aumentada en el mapa y en partidos.',              color: 'text-yellow-400', border: 'border-yellow-500' },
  { flag: 'hasArmband',    emoji: '💪', name: 'Brazalete Entrenamiento', desc: '+5% probabilidad de éxito en todas las supertécnicas.',      color: 'text-amber-400',  border: 'border-amber-500'  },
  { flag: 'hasNotes',      emoji: '📓', name: 'Manual Táctico',          desc: '+20 PT Máximos para todo el equipo.',                       color: 'text-orange-400', border: 'border-orange-500' },
  { flag: 'hasCinta',      emoji: '🎗️', name: 'Cinta de Concentración', desc: '+4% de éxito en todas las supertécnicas. Acumulable.',       color: 'text-pink-400',   border: 'border-pink-500'   },
  { flag: 'hasMunequera',  emoji: '🤜', name: 'Muñequera de Tensión',    desc: '+8% de éxito en regates y entradas defensivas.',            color: 'text-violet-400', border: 'border-violet-500' },
  { flag: 'hasBatido',     emoji: '🥤', name: 'Batido Proteico',         desc: '+5 PT máximos permanentes para Luc.',                       color: 'text-emerald-400',border: 'border-emerald-500' },
  { flag: 'hasGuantes',    emoji: '🧤', name: 'Guantes de Portero Pro',  desc: '+15% de éxito en paradas y despejes de portería.',          color: 'text-sky-400',    border: 'border-sky-500'    },
  { flag: 'hasTobilleras', emoji: '🦿', name: 'Tobilleras Aero',         desc: '+15% de velocidad al explorar el mapa.',                    color: 'text-cyan-400',   border: 'border-cyan-500'   }
];

// Catálogo de tiendas — shopId coincide con el que usan los NPCs vendedores
export const SHOPS = {
  tiendaRopa: {
    name: 'Equipaciones Élite', emoji: '👕', bgColor: '#4c1d95',
    items: [
      { id: 'cinta',     flag: 'hasCinta',     name: 'Cinta de Concentración', emoji: '🎗️', desc: '+4% éxito en todas las supertécnicas.',     cost: 8,  effect: 'globalBonus' },
      { id: 'munequera', flag: 'hasMunequera', name: 'Muñequera de Tensión',   emoji: '🤜', desc: '+8% en regates y entradas. Mejora duelos.',  cost: 14, effect: 'duelBonus'   }
    ]
  },
  tiendaComida: {
    name: 'Bocadillería Élite', emoji: '🥪', bgColor: '#7c2d12',
    items: [
      { id: 'bento',  flag: null,        name: 'Bento Energético', emoji: '🍱', desc: 'Restaura todo el PE del equipo al instante.',    cost: 6,  effect: 'restorePE',    consumable: true },
      { id: 'batido', flag: 'hasBatido', name: 'Batido Proteico',  emoji: '🥤', desc: '+5 PT máximos permanentes para Luc.',            cost: 10, effect: 'boostProtag', value: 5         }
    ]
  },
  tiendaEquip: {
    name: 'Deportes Pro', emoji: '⚽', bgColor: '#1e3a5f',
    items: [
      { id: 'guantes',    flag: 'hasGuantes',    name: 'Guantes Portero Pro', emoji: '🧤', desc: '+15% en paradas de portería.',  cost: 15, effect: 'goalieBonus' },
      { id: 'tobilleras', flag: 'hasTobilleras', name: 'Tobilleras Aero',     emoji: '🦿', desc: '+15% velocidad en el mapa.',    cost: 10, effect: 'speedBonus'  }
    ]
  }
};