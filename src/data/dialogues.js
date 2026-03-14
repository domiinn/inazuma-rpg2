// ================================================================
//  DIALOGUES — cinemáticas, monólogos interiores y diálogos
//  de historia que no pertenecen a un NPC concreto.
//
//  Estructura de una cinemática:
//  {
//    id:     string único
//    steps:  array de { speaker, portrait?, text, emoji, bg, titleClass }
//  }
//  El DialogSystem los reproduce en secuencia con typewriter.
// ================================================================
export const CINEMATICS = {
  // Intro cuando Luc entra al parque por primera vez
  intro_park: {
    id: 'intro_park',
    triggerFlag: 'seenIntroPark',
    steps: [
      {
        speaker:    'Luc',
        portrait:   'char_protag',
        text:       'Así que este es el campus de la Academia. Llevo meses soñando con este momento...',
        emoji:      '😤',
        bg:         'bg-slate-800',
        titleClass: 'text-blue-300'
      },
      {
        speaker:    'Luc',
        portrait:   'char_protag',
        text:       'No importa si me pusieron en el Equipo B. Voy a demostrar que merezco estar arriba. Empezaré por explorar el lugar.',
        emoji:      '💪',
        bg:         'bg-slate-800',
        titleClass: 'text-blue-300'
      }
    ]
  },

  // Cinemática post-victoria contra el Director
  post_director_win: {
    id: 'post_director_win',
    triggerFlag: 'seenPostDirectorWin',
    steps: [
      {
        speaker:    'Director Steven',
        portrait:   'char_director',
        text:       'Las pruebas han concluido. Tienes potencial, Luc, pero te falta mucha disciplina táctica.',
        emoji:      '📋',
        bg:         'bg-purple-900',
        titleClass: 'text-purple-200'
      },
      {
        speaker:    'Director Steven',
        portrait:   'char_director',
        text:       'Por ahora, empezarás desde lo más bajo: el Equipo B.',
        emoji:      '📋',
        bg:         'bg-purple-900',
        titleClass: 'text-purple-200'
      },
      {
        speaker:    'Luc',
        portrait:   'char_protag',
        text:       '¿Equipo B? ¡No pienso quedarme ahí! Entrenaré por mi cuenta, formaré mi propio grupo y les demostraré a todos mi verdadero nivel.',
        emoji:      '😤',
        bg:         'bg-slate-800',
        titleClass: 'text-blue-300'
      }
    ]
  }
};