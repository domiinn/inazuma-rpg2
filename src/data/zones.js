// ================================================================
//  ZONES — definición de todos los mapas del juego
//
//  Cada zona sigue esta estructura:
//  {
//    name, mapW, mapH, zoom, defaultSpawn,
//    mapDef: { floor, overlays, paths, staticSprites, walls,
//              rects, trees, lampposts, flowerBeds, fences,
//              flagpoles, crosswalks, deskGrid, desks, labels },
//    npcs[], recruits[], items[], fountains[],
//    enemySpeed, exits[]
//  }
//
//  Para añadir una zona nueva: añade una clave aquí y crea
//  su Scene en src/scenes/ (hereda de BaseExploreScene).
// ================================================================
export const ZONES = {

  // ── PARQUE URBANO ──────────────────────────────────────────────
  ParkScene: {
    name: 'Parque Urbano', mapW: 1200, mapH: 1000, zoom: 1.2,
    defaultSpawn: { x: 600, y: 100 },
    mapDef: {
      floor: { key: 'grass', cx: 600, cy: 500 },
      paths: [
        { key: 'tile_path', x: 490, y: 0,   w: 220, h: 230, depth: 1 },
        { key: 'tile_path', x: 490, y: 230, w: 220, h: 130, depth: 1 },
      ],
      rects: [
        { x: 1090, y: 570, w: 60,  h: 310, color: 0xa8a29e, depth: 2 },
        { x: 1115, y: 570, w: 60,  h: 300, color: 0x9ca3af, depth: 3 },
        { x: 1140, y: 575, w: 60,  h: 290, color: 0xb0b9c5, depth: 4 },
        { x: 1090, y: 725, w: 175, h: 5,   color: 0x64748b, depth: 5 },
      ],
      trees: { key: 'park_tree', positions: [
        [80,180],[60,350],[80,500],[70,650],[100,800],[80,950],
        [1120,180],[1140,380],[1120,520],[1140,700],[1120,850],
        [200,850],[350,900],[500,950],[700,930],[900,900],[1020,870],
        [1160,200],[1170,380]
      ]},
      staticSprites: [
        { key: 'bench_sprite', x: 1085, y: 485, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 1085, y: 545, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 1085, y: 605, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 1085, y: 665, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 1085, y: 725, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 200,  y: 480, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 200,  y: 700, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'trash_sprite', x: 148, y: 508, noBody: true, depth: 509 },
        { key: 'trash_sprite', x: 148, y: 728, noBody: true, depth: 729 },
      ],
      flagpoles: [
        [200,  352, 0xef4444, 40],
        [1000, 352, 0xef4444, 40],
        [200,  852, 0xef4444, 40],
        [1000, 852, 0xef4444, 40],
      ],
      lampposts: [
        [460, 230], [740, 230],
        [130, 430], [130, 630], [130, 800],
      ],
      labels: [
        { x: 600,  y: 108, text: '▲ CAMPUS DE LA ACADEMIA', style: { font: 'bold 13px Arial', fill: '#facc15', stroke: '#000', strokeThickness: 3 }, depth: 200 },
        { x: 1095, y: 450, text: 'GRADAS',  style: { font: 'bold 9px Arial',  fill: '#d4d4d8', stroke: '#000', strokeThickness: 2 }, depth: 200 },
        { x: 1170, y: 100, text: '►\nBAR.', style: { font: 'bold 12px Arial', fill: '#4ade80', stroke: '#000', strokeThickness: 2 }, depth: 200 }
      ]
    },
    npcs: [
      { id: 'camello',      x: 700, y: 700, sprite: 'char_enemy', label: '!', labelColor: '#ef4444', dialog: { isChallenger: true,  title: 'Retador Callejero',  text: 'Aquí solo juegan los que no dan la talla para el equipo oficial de Steven. ¿Tú crees que sirves? Demuéstralo.', emoji: '🔥', bgClass: 'bg-orange-900', titleClass: 'text-orange-400' } },
      { id: 'retired_coach',x: 600, y: 320, sprite: 'char_old',   label: '...', dialog: { isChallenger: false, title: 'Ojeador del Club', text: 'Tienes buena pinta, Luc. Pero en la élite el talento no basta, hace falta disciplina. Entra al instituto cuando estés listo para ver a Ethan.', emoji: '📋', bgClass: 'bg-amber-900', titleClass: 'text-amber-200' } },
      { id: 'fan',          x: 1080,y: 570, sprite: 'char_old',   label: '...', dialog: { isChallenger: false, title: 'Aficionado', text: 'Vengo todos los días a ver quién entrena. En estas gradas he visto a futuros profesionales. ¿Cuál es tu posición?', emoji: '📣', bgClass: 'bg-stone-700', titleClass: 'text-stone-300' } }
    ],
    recruits: [
      { id: 'recruit_defensor', x: 380, y: 550, characterKey: 'defensor', dialog: { title: 'Jack', text: 'Me echaron del filial por ser demasiado lento... pero nadie me gana en fuerza. Soy Jack. ¿Me dejas entrenar contigo?', emoji: '🪨', bgClass: 'bg-green-900', titleClass: 'text-green-300' } }
    ],
    items: [],
    fountains: [{ id: 'fountain_park', x: 980, y: 560, label: 'Fuente del Parque' }],
    enemySpeed: 155,
    exits: [
      { id: 'park_north', x: 490,  y: 0,   w: 220, h: 80,  targetScene: 'OverworldScene', spawnX: 700,  spawnY: 900 },
      { id: 'park_east',  x: 1170, y: 300, w: 30,  h: 400, targetScene: 'BarrioScene',    spawnX: 80,   spawnY: 400 },
      { id: 'park_south_barrio', x: 350, y: 980, w: 500, h: 20, targetScene: 'BarrioProtaScene', spawnX: 640, spawnY: 20 }
    ]
  },

  // ── CAMPUS DE LA ACADEMIA ──────────────────────────────────────
  OverworldScene: {
    // ── CAMPUS DE LA ACADEMIA — rediseño estilo anime ────────────
    // Estadio oval en el centro, edificios futuristas en los lados,
    // plazas de piedra radiales, árboles y jardines en las esquinas.
    name: 'Campus de la Academia', mapW: 1400, mapH: 1000, zoom: 1.2,
    defaultSpawn: { x: 700, y: 770 },
    mapDef: {
      floor: { key: 'grass', cx: 700, cy: 500 },
      paths: [
        // Norte (acceso a escuela y edificios)
        { key: 'tile_path', x: 0,    y: 160, w: 1400, h: 195, depth: 1 },
        // Camino este hacia el gimnasio
        { key: 'tile_path', x: 790,  y: 410, w: 560,  h: 90,  depth: 1 },
        // Pasillo oeste (rodea estadio por la izquierda)
        { key: 'tile_path', x: 380,  y: 560, w: 200,  h: 450, depth: 1 },
        // Pasillo este (rodea estadio por la derecha)
        { key: 'tile_path', x: 1020, y: 560, w: 200,  h: 450, depth: 1 },
        // Plaza sur (conecta ambos pasillos antes de la salida)
        { key: 'tile_path', x: 700,  y: 775, w: 760,  h: 120, depth: 1 },
        // Camino de salida al parque
        { key: 'tile_path', x: 700,  y: 920, w: 350,  h: 170, depth: 1 },
      ],
      staticSprites: [
        // ── Edificio principal (norte) ───────────────────────────
        { key: 'school_facade', x: 700,  y: 80,  bodyW: 1400, bodyH: 120, bodyOffX: 0,  bodyOffY: 40 },
        // ── Polideportivo (noreste) ──────────────────────────────
        { key: 'gym_facade',    x: 1360, y: 310, bodyW: 80,   bodyH: 240, bodyOffX: 20, bodyOffY: 30 },
        // ── Estadio central ──────────────────────────────────────
        // Textura 580×420. Body cubre el oval de gradas (deja libre los accesos N/S).
        // Sprite spans x=410-990, y=260-680. Body x=540-860, y=380-560.
        { key: 'stadium_outer', x: 700,  y: 470, bodyW: 320,  bodyH: 180, bodyOffX: 130, bodyOffY: 120, depth: 5 },
        // ── Edificios futuristas izquierda (NO y SO) ─────────────
        { key: 'building_sci_l', x: 110, y: 390, bodyW: 180,  bodyH: 28, bodyOffX: 5, bodyOffY: 258, depth: 550 },
        { key: 'building_sci_l', x: 110, y: 660, bodyW: 180,  bodyH: 28, bodyOffX: 5, bodyOffY: 258, depth: 820 },
        // ── Edificios futuristas derecha (NE y SE) ───────────────
        { key: 'building_sci_r', x: 1230, y: 390, bodyW: 180, bodyH: 28, bodyOffX: 5, bodyOffY: 258, depth: 550 },
        { key: 'building_sci_r', x: 1230, y: 660, bodyW: 180, bodyH: 28, bodyOffX: 5, bodyOffY: 258, depth: 820 },
        // ── Panel de información (plaza sur) ─────────────────────
        { key: 'info_board', x: 860, y: 800, noBody: true, depth: 801 },
        // ── Bancos entrada norte ─────────────────────────────────
        { key: 'bench_sprite',  x: 230,  y: 270, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite',  x: 510,  y: 280, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite',  x: 890,  y: 280, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite',  x: 1170, y: 270, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        // ── Papeleras ────────────────────────────────────────────
        { key: 'trash_sprite',  x: 165,  y: 295, noBody: true, depth: 296 },
        { key: 'trash_sprite',  x: 575,  y: 308, noBody: true, depth: 309 },
        { key: 'trash_sprite',  x: 825,  y: 308, noBody: true, depth: 309 },
        { key: 'trash_sprite',  x: 1235, y: 295, noBody: true, depth: 296 },
      ],
      flowerBeds: [
        // Entrada norte (mantener)
        { x: 230,  y: 210, w: 140, h: 70, colors: [0xef4444, 0xfbbf24, 0xffffff] },
        { x: 1170, y: 210, w: 140, h: 70, colors: [0x60a5fa, 0xffffff, 0xc4b5fd] },
        { x: 450,  y: 215, w: 100, h: 60, colors: [0xf9a8d4, 0xfbbf24, 0x4ade80] },
        { x: 950,  y: 215, w: 100, h: 60, colors: [0xfb923c, 0xfef08a, 0x86efac] },
        // Esquinas del estadio (cuatro esquinas de la plaza)
        { x: 380,  y: 390, w: 100, h: 80, colors: [0x4ade80, 0x86efac, 0xfbbf24] },
        { x: 380,  y: 660, w: 100, h: 80, colors: [0x4ade80, 0xfbbf24, 0xffffff] },
        { x: 1020, y: 390, w: 100, h: 80, colors: [0x60a5fa, 0xc4b5fd, 0xffffff] },
        { x: 1020, y: 660, w: 100, h: 80, colors: [0x60a5fa, 0xfbbf24, 0x86efac] },
      ],
      flagpoles: [
        // Escuela (norte)
        [390,  162, 0x2563eb, 95],
        [1010, 162, 0x2563eb, 95],
        [150,  162, 0xef4444, 80],
        [1250, 162, 0xef4444, 80],
        // Estadio (cuatro esquinas del oval)
        [540,  275, 0x1e3a8a, 55],
        [860,  275, 0x1e3a8a, 55],
        [540,  720, 0x2563eb, 55],
        [860,  720, 0x2563eb, 55],
      ],
      trees: { key: 'tree_25d', positions: [
        // Esquinas norte
        [60,220],[60,320],[1340,220],[1340,320],
        // Borde oeste (junto a edificios y pasillo)
        [250,380],[250,530],[250,680],[60,480],[60,630],[60,780],
        // Borde este
        [1150,380],[1150,530],[1150,680],[1340,480],[1340,630],[1340,780],
        // Sur (frente a salida al parque)
        [200,870],[350,920],[500,960],[700,960],[900,960],[1100,920],[1200,870],
        // Flancos del estadio (norte y sur del oval)
        [440,295],[960,295],
        [440,740],[960,740],
      ]},
      lampposts: [
        // Norte
        [310,168],[610,168],[790,168],[1090,168],
        // Accesos al estadio (norte y sur)
        [510,295],[890,295],
        [510,740],[890,740],
        // Pasillos laterales
        [382,450],[382,640],
        [1018,450],[1018,640],
        // Plaza sur
        [550,775],[850,775],
      ],
      fences: [
        { x: 0,   y: 920, w: 480 },
        { x: 920, y: 920, w: 480 }
      ],
      labels: [
        { x: 700,  y: 470, text: '⚽ ESTADIO ACADEMIA ÉLITE', style: { font: 'bold 11px Arial', fill: '#38bdf8', stroke: '#0c4a6e', strokeThickness: 3 }, depth: 471 },
        { x: 1360, y: 175, text: 'POLIDEPORTIVO',  style: { font: 'bold 10px Arial', fill: '#94a3b8', stroke: '#000', strokeThickness: 2 } },
        { x: 700,  y: 948, text: '▼ PARQUE URBANO', style: { font: 'bold 14px Arial', fill: '#4ade80', stroke: '#000', strokeThickness: 3 }, depth: 950 }
      ]
    },
    npcs: [
      // rival_capitan movido a la plaza sur (fuera del cuerpo del estadio)
      { id: 'rival_capitan', x: 700, y: 710, sprite: 'char_enemy',  label: '!', labelColor: '#ef4444', dialog: { isChallenger: true,  title: 'Jugador del Primer Equipo', text: '¿Tú eres Luc, el novato? Ja. Si quieres pisar el campo principal, tendrás que demostrarme que no eres un estorbo.', emoji: '😈', bgClass: 'bg-red-800',   titleClass: 'text-red-400' } },
      { id: 'oldman',        x: 290, y: 590, sprite: 'char_old',    label: '...', dialog: { isChallenger: false, title: 'Estudiante Veterano',  text: 'Muchos llegan creyéndose estrellas, pero el nivel de esta academia los destroza en semanas. Ten cuidado con el Director Steven.', emoji: '🏫', bgClass: 'bg-stone-700', titleClass: 'text-stone-300' } },
      { id: 'student',       x: 940, y: 680, sprite: 'char_protag', tint: 0x94a3b8, label: '...', dialog: { isChallenger: false, title: 'Aspirante Nervioso', text: 'Mañana son las pruebas de acceso al filial con el entrenador Ethan. Estoy tan atacado que ni me salen los regates básicos.', emoji: '😨', bgClass: 'bg-slate-700', titleClass: 'text-slate-300' } },
      { id: 'park_guard',    x: 700, y: 870, sprite: 'char_coach',  label: '...', dialog: { isChallenger: false, title: 'Vigilante del Campus',  text: 'Los campos oficiales están en mantenimiento. Puedes ir a la pista de tierra del parque al sur si necesitas calentar.', emoji: '🚶', bgClass: 'bg-slate-600', titleClass: 'text-slate-200' } }
    ],
    recruits: [
      // recruit_teammate en pasillo oeste
      { id: 'recruit_teammate', x: 340, y: 500, characterKey: 'teammate', dialog: { title: 'Zabel', text: 'Vengo de otra región. Dicen que aquí están los mejores del país, y yo quiero superarlos a todos. Me llamo Zabel, ¿entrenamos juntos?', emoji: '😏', bgClass: 'bg-yellow-600', titleClass: 'text-yellow-200' } }
    ],
    items: [],
    fountains: [{ id: 'fountain_school', x: 700, y: 245, label: 'Fuente del Campus' }],
    enemySpeed: 130,
    exits: [
      // spawnX actualizado: llega al pasillo oeste al volver del edificio
      { id: 'school_door', x: 650,  y: 155, w: 100, h: 30,  targetScene: 'InteriorScene', spawnX: 430, spawnY: 600 },
      { id: 'park_south',  x: 550,  y: 935, w: 300, h: 65,  targetScene: 'ParkScene',     spawnX: 600, spawnY: 120 },
      { id: 'gym_east',    x: 1385, y: 300, w: 20,  h: 200, targetScene: 'GymScene',      spawnX: 80,  spawnY: 400 }
    ]
  },

  // ── EDIFICIO PRINCIPAL ────────────────────────────────────────
  InteriorScene: {
    name: 'Edificio Principal', mapW: 1200, mapH: 800, zoom: 1.3,
    defaultSpawn: { x: 200, y: 700 },
    mapDef: {
      floor: { key: 'wood_floor', cx: 600, cy: 400 },
      walls: [
        { x: 415, y: 120, w: 30, h: 240, color: 0x1e293b },
        { x: 415, y: 680, w: 30, h: 240, color: 0x1e293b },
      ],
      rects: [
        { x: 600, y: 15,  w: 1200, h: 35,  color: 0x0f172a, depth: 2 },
        { x: 600, y: 50,  w: 1200, h: 8,   color: 0x334155, depth: 3 },
        { x: 600, y: 30,  w: 1200, h: 25,  color: 0x1e3a8a, depth: 2 },
        { x: 600, y: 785, w: 1200, h: 20,  color: 0x1e293b, depth: 2 },
        { x: 600, y: 775, w: 1200, h: 8,   color: 0x334155, depth: 3 },
        { x: 850, y: 32,  w: 420,  h: 40,  color: 0x14532d, depth: 10 },
        { x: 850, y: 32,  w: 410,  h: 30,  color: 0x064e3b, depth: 11 },
        { x: 215, y: 400, w: 380,  h: 4,   color: 0xfbbf24, depth: 1 },
      ],
      staticSprites: [
        { key: 'door_mat',    x: 150,  y: 45,  depth: 45, noBody: true },
        { key: 'trophy_case', x: 1130, y: 60,  bodyW: 76,  bodyH: 20, bodyOffX: 2, bodyOffY: 60, depth: 10 },
        { key: 'locker_bank', x:  70,  y: 180, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 109 },
        { key: 'locker_bank', x:  70,  y: 310, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 259 },
        { key: 'locker_bank', x:  70,  y: 480, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 429 },
        { key: 'locker_bank', x:  70,  y: 620, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 569 },
        { key: 'tactic_board',x: 300,  y: 38,  bodyW: 96,  bodyH: 10, bodyOffX: 2, bodyOffY: 55, depth: 5, noBody: true },
      ],
      deskGrid: { rows: 4, cols: 4, startX: 600, startY: 200, stepX: 140, stepY: 155 },
      labels: [
        { x: 150, y: 15,  text: '▲ SEDE DEL CLUB', style: { font: 'bold 12px Arial', fill: '#facc15', stroke: '#000', strokeThickness: 2 }, depth: 50 },
        { x: 850, y: 32,  text: '📋 TABLÓN DE ANUNCIOS — TEMPORADA', style: { font: 'bold 9px Arial', fill: '#86efac', stroke: '#14532d', strokeThickness: 2 }, depth: 15 },
        { x: 200, y: 760, text: '▼ SALIDA AL CAMPUS', style: { font: 'bold 12px Arial', fill: '#4ade80', stroke: '#000', strokeThickness: 2 }, depth: 800 },
      ]
    },
    npcs: [
      { id: 'coach',     x: 220, y: 360, sprite: 'char_coach', label: '...', dialog: { isChallenger: false, title: 'Entrenador Ethan', text: 'Soy Ethan, tu entrenador. En esta academia solo aceptamos la excelencia, Luc. Si quieres un puesto de titular, tendrás que ganártelo sudando sangre en el campo.', emoji: '👔', bgClass: 'bg-slate-700', titleClass: 'text-slate-300' } },
      { id: 'hall_rival',x: 620, y: 420, sprite: 'char_enemy', label: '!', labelColor: '#ef4444', dialog: { isChallenger: true, title: 'Capitán del Filial', text: 'Aquí no se camina con el balón en los pies, novato. ¡Te enseñaré modales en una pachanga!', emoji: '💢', bgClass: 'bg-red-900', titleClass: 'text-red-400' } },
      { id: 'teacher',   x: 920, y: 100, sprite: 'char_old',   label: '...', dialog: { isChallenger: false, title: 'Analista Táctico', text: 'El fútbol moderno se gana en la pizarra tanto como en el césped. Pásate por la sede del club para revisar nuestras tácticas.', emoji: '📋', bgClass: 'bg-amber-900', titleClass: 'text-amber-300' } }
    ],
    recruits: [],
    items: [
      { id: 'boots_chest', x: 1140, y: 160, sprite: 'chest_closed', openSprite: 'chest_open', flagKey: 'chestOpened', rewardFlag: 'hasBoots', dialog: { title: '¡Objeto Encontrado!', text: '¡Has encontrado unas Botas de Fibra de Carbono! Aumentarán tu velocidad en el campo.', emoji: '👢', bgClass: 'bg-yellow-600', titleClass: 'text-yellow-200' } }
    ],
    enemySpeed: 140,
    exits: [
      { id: 'exit_south', x: 100, y: 780, w: 200, h: 20, targetScene: 'OverworldScene', spawnX: 700, spawnY: 220 },
      { id: 'club_door',  x: 100, y: 10,  w: 100, h: 40, targetScene: 'ClubRoomScene',  spawnX: 400, spawnY: 480 }
    ]
  },

  // ── SEDE DEL CLUB ─────────────────────────────────────────────
  ClubRoomScene: {
    name: 'Sede del Club', mapW: 800, mapH: 600, zoom: 1.5,
    defaultSpawn: { x: 400, y: 530 },
    mapDef: {
      floor: { key: 'wood_floor', cx: 400, cy: 300 },
      walls: [
        { x: 400, y: 10,  w: 800, h: 40,  color: 0xd4d4d8 },
        { x: 185, y: 590, w: 370, h: 20,  color: 0x1e293b },
        { x: 615, y: 590, w: 370, h: 20,  color: 0x1e293b },
        { x: 10,  y: 300, w: 20,  h: 600, color: 0x1e293b },
        { x: 790, y: 300, w: 20,  h: 600, color: 0x1e293b }
      ],
      desks: [
        { x: 250, y: 200 },
        { x: 250, y: 400 },
        { x: 650, y: 250 }
      ],
      labels: [
        { x: 400, y: 550, text: '▼ VOLVER AL PASILLO', style: { font: 'bold 13px Arial', fill: '#fff', stroke: '#000', strokeThickness: 3 }, depth: 500 }
      ]
    },
    npcs: [
      { id: 'director', x: 650, y: 200, sprite: 'char_director', label: '!', labelColor: '#facc15', dialog: { isChallenger: true, isStoryTest: true, title: 'Director Steven', text: '¿Tú eres Luc, el nuevo aspirante? Soy Steven, el Director. Si quieres un hueco en mi academia, tendrás que pasar unas pruebas.\n\nJugarás una pachanga 4vs4 de evaluación para ver si estás a la altura. ¿Estás listo?', emoji: '📋', bgClass: 'bg-purple-900', titleClass: 'text-purple-200' } },
      { id: 'manager',  x: 200, y: 250, sprite: 'char_protag', tint: 0xfbcfe8, label: '...', dialog: { isChallenger: false, title: 'Gerente del Club', text: 'Gestionamos a más de 100 jugadores en la academia. Tú eres Luc, el nuevo becado, ¿verdad? Recuerda estudiar bien el tablón táctico.', emoji: '📊', bgClass: 'bg-pink-700', titleClass: 'text-pink-200' } }
    ],
    recruits: [
      { id: 'recruit_winger', x: 600, y: 400, characterKey: 'winger', dialog: { title: 'Powder', text: 'La táctica del entrenador Ethan es muy rígida, a mí solo me gusta correr por la banda. Soy Powder. Si estás montando un grupo secundario para entrenar, me apunto.', emoji: '💨', bgClass: 'bg-sky-600', titleClass: 'text-sky-200' } }
    ],
    items: [
      { id: 'notes_chest', x: 250, y: 150, sprite: 'chest_closed', openSprite: 'chest_open', flagKey: 'hasNotes', rewardFlag: 'hasNotes', dialog: { title: '¡Objeto Legendario!', text: '¡Manual de Tácticas Avanzadas! Los PT MÁXIMOS de todos aumentan en +20.', emoji: '📓', bgClass: 'bg-orange-700', titleClass: 'text-orange-200' } }
    ],
    enemySpeed: 140,
    exits: [{ id: 'exit_hall', x: 370, y: 560, w: 60, h: 40, targetScene: 'InteriorScene', spawnX: 150, spawnY: 100 }]
  },

  // ── LABORATORIO DE ALTO RENDIMIENTO ──────────────────────────
  GymScene: {
    name: 'Laboratorio de Alto Rendimiento', mapW: 1200, mapH: 800, zoom: 1.3,
    defaultSpawn: { x: 80, y: 400 },
    mapDef: {
      floor: { key: 'rubber_floor', cx: 600, cy: 400 },
      walls: [
        { x: 600, y: 8,    w: 1200, h: 20, color: 0x0f172a },
        { x: 600, y: 795,  w: 1200, h: 20, color: 0x0f172a },
        { x: 1195,y: 400,  w: 20,  h: 800, color: 0x0f172a },
      ],
      rects: [
        { x: 600, y: 20,  w: 1200, h: 50,  color: 0x1e293b, depth: 2 },
        { x: 200, y: 32,  w: 120,  h: 30,  color: 0x7dd3fc, depth: 3 },
        { x: 450, y: 32,  w: 120,  h: 30,  color: 0x7dd3fc, depth: 3 },
        { x: 700, y: 32,  w: 120,  h: 30,  color: 0x7dd3fc, depth: 3 },
        { x: 950, y: 32,  w: 120,  h: 30,  color: 0x7dd3fc, depth: 3 },
        { x: 600, y: 775, w: 1200, h: 15,  color: 0x1e293b, depth: 2 },
      ],
      staticSprites: [
        { key: 'gym_machine',  x: 250,  y: 160, bodyW: 76,  bodyH: 44, bodyOffX: 2, bodyOffY: 10 },
        { key: 'gym_machine',  x: 380,  y: 160, bodyW: 76,  bodyH: 44, bodyOffX: 2, bodyOffY: 10 },
        { key: 'gym_machine',  x: 510,  y: 160, bodyW: 76,  bodyH: 44, bodyOffX: 2, bodyOffY: 10 },
        { key: 'gym_machine',  x: 640,  y: 160, bodyW: 76,  bodyH: 44, bodyOffX: 2, bodyOffY: 10 },
        { key: 'gym_machine',  x: 770,  y: 160, bodyW: 76,  bodyH: 44, bodyOffX: 2, bodyOffY: 10 },
        { key: 'weights_rack', x: 500,  y: 550, bodyW: 86,  bodyH: 35, bodyOffX: 2, bodyOffY: 10 },
        { key: 'weights_rack', x: 700,  y: 550, bodyW: 86,  bodyH: 35, bodyOffX: 2, bodyOffY: 10 },
        { key: 'weights_rack', x: 900,  y: 550, bodyW: 86,  bodyH: 35, bodyOffX: 2, bodyOffY: 10 },
        { key: 'tactic_board', x: 1050, y: 300, bodyW: 96,  bodyH: 30, bodyOffX: 2, bodyOffY: 35, depth: 299 },
        { key: 'trophy_case',  x: 1120, y: 530, bodyW: 76,  bodyH: 20, bodyOffX: 2, bodyOffY: 60, depth: 479 },
        { key: 'locker_bank',  x:  70,  y: 160, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 109 },
        { key: 'locker_bank',  x: 190,  y: 160, bodyW: 116, bodyH: 14, bodyOffX: 2, bodyOffY: 60, depth: 109 },
      ],
      labels: [
        { x: 140,  y: 50,  text: '🏋️ ZONA CARDIO',      style: { font: 'bold 11px Arial', fill: '#7dd3fc', stroke: '#000', strokeThickness: 2 }, depth: 60 },
        { x: 700,  y: 510, text: '💪 ZONA DE PESAS',     style: { font: 'bold 11px Arial', fill: '#fbbf24', stroke: '#000', strokeThickness: 2 }, depth: 60 },
        { x: 1050, y: 220, text: '📋 ANÁLISIS TÁCTICO',  style: { font: 'bold 10px Arial', fill: '#c4b5fd', stroke: '#000', strokeThickness: 2 }, depth: 60 },
        { x: 110,  y: 390, text: '◄ SALIDA AL EXTERIOR', style: { font: 'bold 12px Arial', fill: '#4ade80', stroke: '#000', strokeThickness: 2 }, originX: 0, originY: 0.5 },
      ]
    },
    npcs: [
      { id: 'backup_gk',  x: 400, y: 680, sprite: 'char_protag_gk', label: '...', dialog: { isChallenger: false, title: 'Portero Suplente',  text: 'La titularidad está carísima. El portero del primer equipo no deja pasar ni el aire. Yo entreno aquí cada día.', emoji: '🧤', bgClass: 'bg-green-900',  titleClass: 'text-green-300' } },
      { id: 'teclista',   x: 900, y: 350, sprite: 'char_enemy',      label: '!', labelColor: '#a855f7', dialog: { isChallenger: true,  title: 'Analista de Datos', text: 'Estoy procesando las estadísticas del último partido. Tus números no son gran cosa, te lo demostraré.', emoji: '💻', bgClass: 'bg-purple-900', titleClass: 'text-purple-400' } },
      { id: 'preparador', x: 650, y: 400, sprite: 'char_coach',       label: '...', dialog: { isChallenger: false, title: 'Preparador Físico', text: 'Cada máquina tiene su protocolo. No toques el rack de pesas sin calentamiento previo.', emoji: '🏃', bgClass: 'bg-slate-700',  titleClass: 'text-slate-200' } }
    ],
    recruits: [],
    items: [
      { id: 'armband_chest', x: 1140, y: 700, sprite: 'chest_closed', openSprite: 'chest_open', flagKey: 'hasArmband', rewardFlag: 'hasArmband', dialog: { title: '¡Objeto Encontrado!', text: '¡Brazalete de Entrenamiento! (+5% éxito en Supertécnicas).', emoji: '💪', bgClass: 'bg-amber-700', titleClass: 'text-amber-200' } }
    ],
    enemySpeed: 165,
    exits: [{ id: 'gym_west', x: 15, y: 330, w: 25, h: 150, targetScene: 'OverworldScene', spawnX: 1320, spawnY: 450 }]
  },

  // ── BARRIO COMERCIAL ──────────────────────────────────────────
  BarrioScene: {
    name: 'Barrio Comercial', mapW: 1400, mapH: 900, zoom: 1.2,
    defaultSpawn: { x: 80, y: 450 },
    mapDef: {
      floor: { key: 'tile_sidewalk', cx: 700, cy: 450 },
      overlays: [
        { key: 'tile_road', cx: 700, cy: 430, h: 220 },
        { key: 'grass',     cx: 700, cy: 840, h: 120 }
      ],
      crosswalks: [{ x: 1248, roadY: 322, roadH: 216, w: 88 }],
      paths: [],
      rects: [
        { x: 700, y: 321, w: 1400, h: 8,  color: 0xcbd5e1, depth: 1 },
        { x: 700, y: 541, w: 1400, h: 8,  color: 0xcbd5e1, depth: 1 },
        { x: 700, y: 155, w: 1400, h: 12, color: 0x1a1a2e, depth: 10 }
      ],
      staticSprites: [
        { key: 'shop_facade_ropa',   x: 350,  y: 75,  bodyW: 200, bodyH: 110, bodyOffX: 0, bodyOffY: 35 },
        { key: 'shop_facade_comida', x: 700,  y: 75,  bodyW: 200, bodyH: 110, bodyOffX: 0, bodyOffY: 35 },
        { key: 'shop_facade_equip',  x: 1050, y: 75,  bodyW: 200, bodyH: 110, bodyOffX: 0, bodyOffY: 35 },
        { key: 'bench_sprite', x: 490,  y: 242, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 910,  y: 242, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'trash_sprite', x: 558,  y: 268, noBody: true, depth: 270 },
        { key: 'trash_sprite', x: 845,  y: 268, noBody: true, depth: 270 },
        { key: 'bench_sprite', x: 400,  y: 612, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'bench_sprite', x: 950,  y: 612, bodyW: 68, bodyH: 18, bodyOffX: 2, bodyOffY: 14 },
        { key: 'trash_sprite', x: 338,  y: 638, noBody: true, depth: 640 },
        { key: 'trash_sprite', x: 1012, y: 638, noBody: true, depth: 640 }
      ],
      trees: { key: 'tree_25d', positions: [
        [80,650],[200,690],[310,670],[1090,670],[1200,690],[1320,650],[80,580],[1320,580]
      ]},
      lampposts: [
        [245,215],[545,215],[845,215],[1145,215],
        [245,562],[545,562],[845,562],[1145,562]
      ],
      labels: [
        { x: 350,  y: 8,   text: 'EQUIPACIONES ÉLITE', style: { font: 'bold 10px Arial', fill: '#f0abfc', stroke: '#4c1d95', strokeThickness: 3 } },
        { x: 700,  y: 8,   text: 'BOCADILLERÍA ÉLITE',  style: { font: 'bold 10px Arial', fill: '#fed7aa', stroke: '#7c2d12', strokeThickness: 3 } },
        { x: 1050, y: 8,   text: 'DEPORTES PRO',         style: { font: 'bold 10px Arial', fill: '#bae6fd', stroke: '#1e3a5f', strokeThickness: 3 } },
        { x: 80,   y: 450, text: '◄ PARQUE URBANO',      style: { font: 'bold 12px Arial', fill: '#4ade80', stroke: '#000',    strokeThickness: 2 }, originX: 0, originY: 0.5 }
      ]
    },
    npcs: [
      { id: 'peatón1',  x: 900, y: 575, sprite: 'char_old',   label: '...', dialog: { isChallenger: false, title: 'Vecino del Barrio',   text: 'Las tiendas llevan aquí décadas. La de equipaciones tiene los mejores precios de la ciudad.', emoji: '🧓', bgClass: 'bg-stone-700', titleClass: 'text-stone-300' } },
      { id: 'rival_b',  x: 700, y: 430, sprite: 'char_enemy', label: '!', labelColor: '#f59e0b', dialog: { isChallenger: true, title: 'Juvenil Presumido', text: 'Aquí los que van a la academia se creen superiores. ¡Demuestra que no eres un juguete roto!', emoji: '😤', bgClass: 'bg-amber-900', titleClass: 'text-amber-400' } },
      { id: 'turista',  x: 500, y: 590, sprite: 'char_coach', label: '...', dialog: { isChallenger: false, title: 'Turista Deportivo',   text: 'He venido desde muy lejos solo para ver el campus. Dicen que de aquí han salido varios jugadores profesionales.', emoji: '📸', bgClass: 'bg-slate-600', titleClass: 'text-slate-200' } }
    ],
    recruits: [],
    items: [],
    fountains: [{ id: 'fountain_barrio', x: 1310, y: 592, label: 'Fuente del Barrio' }],
    enemySpeed: 145,
    exits: [
      { id: 'barrio_west',        x: 0,    y: 300, w: 30, h: 300, targetScene: 'ParkScene',         spawnX: 1140, spawnY: 450 },
      { id: 'tienda_ropa_door',   x: 320,  y: 152, w: 60, h: 30,  targetScene: 'TiendaRopaScene',   spawnX: 300,  spawnY: 450 },
      { id: 'tienda_comida_door', x: 670,  y: 152, w: 60, h: 30,  targetScene: 'TiendaComidaScene', spawnX: 300,  spawnY: 450 },
      { id: 'tienda_equip_door',  x: 1020, y: 152, w: 60, h: 30,  targetScene: 'TiendaEquipScene',  spawnX: 300,  spawnY: 450 }
    ]
  },

  // ── TIENDAS (interiores pequeños) ────────────────────────────
  TiendaRopaScene: {
    name: 'Equipaciones Élite', mapW: 700, mapH: 550, zoom: 1.6,
    defaultSpawn: { x: 300, y: 450 },
    mapDef: {
      floor: { key: 'wood_floor', cx: 350, cy: 275 },
      walls: [
        { x: 350, y: 10,  w: 700, h: 30,  color: 0x4c1d95 },
        { x: 10,  y: 275, w: 20,  h: 550, color: 0x4c1d95 },
        { x: 690, y: 275, w: 20,  h: 550, color: 0x4c1d95 }
      ],
      desks: [{ x: 550, y: 150 }, { x: 550, y: 280 }],
      rects: [
        { x: 350, y: 80, w: 680, h: 120, color: 0x2e1065, depth: 5 },
        { x: 350, y: 80, w: 660, h: 100, color: 0x4c1d95, depth: 6 }
      ],
      labels: [
        { x: 350, y: 45,  text: '👕  EQUIPACIONES ÉLITE  👕', style: { font: 'bold 14px Arial', fill: '#f0abfc', stroke: '#4c1d95', strokeThickness: 4 } },
        { x: 350, y: 510, text: '▼ VOLVER AL BARRIO',         style: { font: 'bold 12px Arial', fill: '#fff',    stroke: '#000',    strokeThickness: 2 } }
      ]
    },
    npcs: [
      { id: 'vendedor_ropa', x: 180, y: 200, sprite: 'char_protag', tint: 0xf0abfc, label: '🛒', labelColor: '#f0abfc', isShopkeeper: true, shopId: 'tiendaRopa',
        dialog: { isChallenger: false, title: 'Vendedora Rosa', text: 'Bienvenido a Equipaciones Élite. ¿Qué te apetece hoy?', emoji: '👕', bgClass: 'bg-purple-900', titleClass: 'text-purple-200' } }
    ],
    recruits: [], items: [], fountains: [], enemySpeed: 999,
    exits: [{ id: 'ropa_exit', x: 250, y: 520, w: 100, h: 30, targetScene: 'BarrioScene', spawnX: 350, spawnY: 200 }]
  },

  TiendaComidaScene: {
    name: 'Bocadillería Élite', mapW: 700, mapH: 550, zoom: 1.6,
    defaultSpawn: { x: 300, y: 450 },
    mapDef: {
      floor: { key: 'wood_floor', cx: 350, cy: 275 },
      walls: [
        { x: 350, y: 10,  w: 700, h: 30,  color: 0x7c2d12 },
        { x: 10,  y: 275, w: 20,  h: 550, color: 0x7c2d12 },
        { x: 690, y: 275, w: 20,  h: 550, color: 0x7c2d12 }
      ],
      desks: [{ x: 550, y: 160 }, { x: 180, y: 300 }],
      rects: [
        { x: 350, y: 85, w: 680, h: 110, color: 0x431407, depth: 5 },
        { x: 350, y: 85, w: 660, h: 90,  color: 0x7c2d12, depth: 6 }
      ],
      labels: [
        { x: 350, y: 45,  text: '🥪  BOCADILLERÍA ÉLITE  🥪', style: { font: 'bold 14px Arial', fill: '#fed7aa', stroke: '#7c2d12', strokeThickness: 4 } },
        { x: 350, y: 510, text: '▼ VOLVER AL BARRIO',          style: { font: 'bold 12px Arial', fill: '#fff',    stroke: '#000',    strokeThickness: 2 } }
      ]
    },
    npcs: [
      { id: 'vendedor_comida', x: 180, y: 200, sprite: 'char_old', tint: 0xfed7aa, label: '🛒', labelColor: '#fbbf24', isShopkeeper: true, shopId: 'tiendaComida',
        dialog: { isChallenger: false, title: 'Cocinero Pepe', text: '¡Bienvenido, campeón! Un bento ahora y llegas al doble de rendimiento.', emoji: '🥪', bgClass: 'bg-orange-900', titleClass: 'text-orange-200' } }
    ],
    recruits: [], items: [], fountains: [], enemySpeed: 999,
    exits: [{ id: 'comida_exit', x: 250, y: 520, w: 100, h: 30, targetScene: 'BarrioScene', spawnX: 700, spawnY: 200 }]
  },

  TiendaEquipScene: {
    name: 'Deportes Pro', mapW: 700, mapH: 550, zoom: 1.6,
    defaultSpawn: { x: 300, y: 450 },
    mapDef: {
      floor: { key: 'wood_floor', cx: 350, cy: 275 },
      walls: [
        { x: 350, y: 10,  w: 700, h: 30,  color: 0x1e3a5f },
        { x: 10,  y: 275, w: 20,  h: 550, color: 0x1e3a5f },
        { x: 690, y: 275, w: 20,  h: 550, color: 0x1e3a5f }
      ],
      desks: [{ x: 550, y: 160 }, { x: 550, y: 310 }, { x: 180, y: 260 }],
      rects: [
        { x: 350, y: 85, w: 680, h: 110, color: 0x0f172a, depth: 5 },
        { x: 350, y: 85, w: 660, h: 90,  color: 0x1e3a5f, depth: 6 }
      ],
      labels: [
        { x: 350, y: 45,  text: '⚽  DEPORTES PRO  ⚽', style: { font: 'bold 14px Arial', fill: '#bae6fd', stroke: '#1e3a5f', strokeThickness: 4 } },
        { x: 350, y: 510, text: '▼ VOLVER AL BARRIO',    style: { font: 'bold 12px Arial', fill: '#fff',    stroke: '#000',    strokeThickness: 2 } }
      ]
    },
    npcs: [
      { id: 'vendedor_equip', x: 180, y: 200, sprite: 'char_defender', tint: 0xbae6fd, label: '🛒', labelColor: '#38bdf8', isShopkeeper: true, shopId: 'tiendaEquip',
        dialog: { isChallenger: false, title: 'Armador Bruno', text: 'En Deportes Pro solo vendemos lo que mejora resultados reales. ¿Buscas algo específico?', emoji: '⚽', bgClass: 'bg-blue-900', titleClass: 'text-blue-200' } }
    ],
    recruits: [], items: [], fountains: [], enemySpeed: 999,
    exits: [{ id: 'equip_exit', x: 250, y: 520, w: 100, h: 30, targetScene: 'BarrioScene', spawnX: 1050, spawnY: 200 }]
  }
};