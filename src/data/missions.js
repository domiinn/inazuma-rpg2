// ================================================================
//  MISSIONS — sistema de misiones y objetivos
//
//  Estructura de una misión:
//  {
//    id:          string único
//    title:       nombre visible
//    desc:        descripción corta
//    steps:       array de pasos (en orden)
//    reward:      { inadolares, flag?, dialog }
//    autoStart:   true si arranca sin trigger manual
//    triggerFlag: flag que activa esta misión (opcional)
//  }
//
//  Cada step:
//  {
//    id:      string único del paso
//    desc:    texto visible en el menú de misiones
//    type:    'flag' | 'npc' | 'zone' | 'match'
//    target:  valor a comprobar (flagKey, npcId, sceneKey...)
//  }
// ================================================================
export const MISSIONS = [
  {
    id: 'main_01_llegada',
    title: 'Primer Día en la Academia',
    desc: 'Llega al campus, explora y preséntate al Director Steven.',
    autoStart: true,
    steps: [
      { id: 'reach_campus',  desc: 'Llega al Campus de la Academia',    type: 'zone',  target: 'OverworldScene'   },
      { id: 'meet_director', desc: 'Habla con el Director Steven',       type: 'npc',   target: 'director'         },
      { id: 'pass_test',     desc: 'Supera la prueba de evaluación',     type: 'match', target: 'testMatchCompleted' }
    ],
    reward: {
      inadolares: 10,
      flag: 'mainMission01Done',
      dialog: { title: 'Misión Completada', text: '¡Has superado la evaluación inicial! El Director te ha asignado al Equipo B. Tu camino a la cima acaba de empezar.', emoji: '🏆', bgClass: 'bg-yellow-700', titleClass: 'text-yellow-200' }
    }
  },
  {
    id: 'side_01_recluta_zabel',
    title: 'Busca a Zabel',
    desc: 'El delantero Zabel entrena solo en el campus. Convéncele de unirse.',
    triggerFlag: 'hasRegistered',
    steps: [
      { id: 'find_zabel',    desc: 'Encuentra a Zabel en el Campus',     type: 'npc',   target: 'recruit_teammate' },
      { id: 'recruit_zabel', desc: 'Recluta a Zabel para tu equipo',     type: 'flag',  target: 'recruited_teammate' }
    ],
    reward: {
      inadolares: 6,
      dialog: { title: 'Nuevo Compañero', text: '¡Zabel se une a tus entrenamientos! Su potencia de tiro será clave en los duelos.', emoji: '🔥', bgClass: 'bg-orange-700', titleClass: 'text-orange-200' }
    }
  }
  // Aquí se añaden más misiones fácilmente
];