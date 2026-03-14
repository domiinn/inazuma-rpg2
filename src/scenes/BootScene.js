// ================================================================
//  BOOT SCENE — genera todas las texturas procedurales al inicio.
//  Al terminar, lanza ParkScene.
//
//  Para añadir más PNGs:
//    1. Pon el archivo en public/assets/tiles/
//    2. Descomenta su línea en preload()
//    3. Comenta/elimina su createTexture() en create()
// ================================================================
import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  // ── Carga de assets externos (PNGs) ───────────────────────────
  preload() {
    // ── Tiles ya listos (descomenta cuando tengas el PNG) ────────
    this.load.image('grass',        'assets/tiles/grass.png');
    this.load.tilemapTiledJSON('map_barrio_prota', 'assets/maps/barrio_prota.tmj');
    this.load.image('tileset_barrio', 'assets/maps/tileset_barrio.jpg');
    // this.load.image('dirt_field',   'assets/tiles/dirt_field.png');
    // this.load.image('pitch_grass',  'assets/tiles/pitch_grass.png');
    // this.load.image('tile_asphalt', 'assets/tiles/asphalt.png');
    // this.load.image('tile_path',    'assets/tiles/path.png');
    // this.load.image('tile_sidewalk','assets/tiles/sidewalk.png');
    // this.load.image('tile_road',    'assets/tiles/road.png');
    // this.load.image('rubber_floor', 'assets/tiles/rubber_floor.png');
    // this.load.image('wood_floor',   'assets/tiles/wood_floor.png');
  }

  create() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // ── drawNDSChar ──────────────────────────────────────────────
    const drawNDSChar = (key, cfg) => {
      const drawFrame = (frameKey, frameIndex) => {
        g.clear();
        g.fillStyle(0x000000, 0.25);
        g.fillEllipse(24, 60, 24, 8);

        let leftLegY = 0, rightLegY = 0, leftArmY = 0, rightArmY = 0;
        if (frameIndex === 1) { leftLegY  = -4; rightArmY = -2; }
        if (frameIndex === 2) { rightLegY = -4; leftArmY  = -2; }

        g.fillStyle(cfg.skinDark || 0xd97706); g.fillRect(16, 42 + leftLegY,  6, 12);
        g.fillStyle(cfg.skin);                 g.fillRect(17, 43 + leftLegY,  4, 10);
        g.fillStyle(cfg.shoeDark || 0x111111); g.fillRect(15, 52 + leftLegY,  8,  8);
        g.fillStyle(cfg.shoe);                 g.fillRect(16, 53 + leftLegY,  6,  6);
        g.fillStyle(0xffffff);                 g.fillRect(16, 57 + leftLegY,  6,  2);
        g.fillStyle(cfg.skinDark || 0xd97706); g.fillRect(26, 42 + rightLegY, 6, 12);
        g.fillStyle(cfg.skin);                 g.fillRect(27, 43 + rightLegY, 4, 10);
        g.fillStyle(cfg.shoeDark || 0x111111); g.fillRect(25, 52 + rightLegY, 8,  8);
        g.fillStyle(cfg.shoe);                 g.fillRect(26, 53 + rightLegY, 6,  6);
        g.fillStyle(0xffffff);                 g.fillRect(26, 57 + rightLegY, 6,  2);

        g.fillStyle(0x111111);                   g.fillRoundedRect(13, 34, 22, 12, 2);
        g.fillStyle(cfg.pantsDark || cfg.pants); g.fillRoundedRect(14, 35, 20, 10, 2);
        g.fillStyle(cfg.pants);                  g.fillRoundedRect(15, 35, 18,  8, 2);

        g.fillStyle(0x111111);                   g.fillRoundedRect(11, 19, 26, 18, 4);
        g.fillStyle(cfg.shirtDark || cfg.shirt); g.fillRoundedRect(12, 20, 24, 16, 3);
        g.fillStyle(cfg.shirt);                  g.fillRoundedRect(13, 20, 20, 14, 3);
        if (cfg.stripe) { g.fillStyle(cfg.stripe); g.fillRect(12, 28, 24, 4); }
        if (cfg.build === 'wide') {
          g.fillStyle(0x111111);                g.fillRect(7, 19, 6, 6); g.fillRect(35, 19, 6, 6);
          g.fillStyle(cfg.shirtDark||cfg.shirt); g.fillRect(8, 20, 5, 5); g.fillRect(36, 20, 5, 5);
          g.fillStyle(cfg.shirt);               g.fillRect(9, 21, 4, 4); g.fillRect(37, 21, 4, 4);
        }

        g.fillStyle(0x111111);                   g.fillRoundedRect(7,  20 + leftArmY,  8, 16, 3);
        g.fillStyle(cfg.shirtDark || cfg.shirt); g.fillRoundedRect(8,  21 + leftArmY,  6, 14, 2);
        g.fillStyle(cfg.shirt);                  g.fillRoundedRect(9,  21 + leftArmY,  4, 12, 2);
        g.fillStyle(0x111111);                   g.fillCircle(11, 36 + leftArmY, 4);
        g.fillStyle(cfg.skin);                   g.fillCircle(11, 36 + leftArmY, 3);
        g.fillStyle(0x111111);                   g.fillRoundedRect(33, 20 + rightArmY, 8, 16, 3);
        g.fillStyle(cfg.shirtDark || cfg.shirt); g.fillRoundedRect(34, 21 + rightArmY, 6, 14, 2);
        g.fillStyle(cfg.shirt);                  g.fillRoundedRect(35, 21 + rightArmY, 4, 12, 2);
        g.fillStyle(0x111111);                   g.fillCircle(37, 36 + rightArmY, 4);
        g.fillStyle(cfg.skin);                   g.fillCircle(37, 36 + rightArmY, 3);

        g.fillStyle(0x111111);               g.fillRect(20, 16, 8, 6);
        g.fillStyle(cfg.skinDark||0xd97706); g.fillRect(21, 17, 6, 5);
        g.fillStyle(0x111111);               g.fillRoundedRect(13, 3, 22, 20, 8);
        g.fillStyle(cfg.skinDark||0xd97706); g.fillRoundedRect(14, 4, 20, 18, 7);
        g.fillStyle(cfg.skin);               g.fillRoundedRect(15, 4, 18, 16, 6);

        if (cfg.beard) {
          g.fillStyle(cfg.beard);       g.fillRect(17, 17, 14, 4);
          g.fillStyle(cfg.beard, 0.65); g.fillRect(15, 15, 4, 3); g.fillRect(29, 15, 4, 3);
        }
        if (cfg.scar) {
          g.fillStyle(0xfda4af); g.fillRect(28, 12, 2, 5);
          g.fillStyle(0xfb7185); g.fillRect(29, 13, 1, 3);
        }

        const hStyle = cfg.hairStyle || 'spiky';
        const hD = cfg.hairDark || cfg.hair;
        if (hStyle === 'spiky') {
          g.fillStyle(0x111111);
          g.beginPath(); g.moveTo(10,15);g.lineTo(14,-2);g.lineTo(24,2);g.lineTo(34,-2);g.lineTo(38,15);g.fillPath();
          g.fillStyle(hD);
          g.beginPath(); g.moveTo(11,14);g.lineTo(15,0);g.lineTo(24,4);g.lineTo(33,0);g.lineTo(37,14);g.fillPath();
          g.fillStyle(cfg.hair);
          g.beginPath(); g.moveTo(13,12);g.lineTo(16,2);g.lineTo(24,6);g.lineTo(32,2);g.lineTo(35,12);g.fillPath();
          g.fillStyle(0x111111); g.fillRect(15,4,18,6);
          g.fillStyle(cfg.hair); g.fillRect(16,3,16,6);
        } else if (hStyle === 'swept') {
          g.fillStyle(0x111111);
          g.fillRect(10,4,28,12);
          g.beginPath();g.moveTo(10,15);g.lineTo(10,1);g.lineTo(20,-3);g.lineTo(36,3);g.lineTo(38,15);g.fillPath();
          g.fillStyle(hD);
          g.beginPath();g.moveTo(11,14);g.lineTo(11,2);g.lineTo(20,-1);g.lineTo(35,4);g.lineTo(37,14);g.fillPath();
          g.fillStyle(cfg.hair);
          g.beginPath();g.moveTo(13,13);g.lineTo(13,4);g.lineTo(21,1);g.lineTo(33,6);g.lineTo(35,13);g.fillPath();
        } else if (hStyle === 'long') {
          g.fillStyle(0x111111); g.fillRect(9,3,30,16); g.fillRect(8,14,6,12); g.fillRect(34,14,6,12);
          g.fillStyle(hD);       g.fillRect(10,2,28,15);g.fillRect(9,15,5,10); g.fillRect(34,15,5,10);
          g.fillStyle(cfg.hair); g.fillRect(11,2,26,13);g.fillRect(10,16,4,8); g.fillRect(34,16,4,8);
          g.fillStyle(cfg.hair); g.fillRect(19,0,10,4);
        } else if (hStyle === 'flat') {
          g.fillStyle(0x111111); g.fillRect(12,5,24,11);
          g.fillStyle(hD);       g.fillRect(13,6,22,9);
          g.fillStyle(cfg.hair); g.fillRect(13,6,22,5);
          g.fillStyle(hD);       g.fillRect(13,12,4,4); g.fillRect(31,12,4,4);
        } else if (hStyle === 'thin') {
          g.fillStyle(hD);       g.fillRect(14,5,20,7);
          g.fillStyle(cfg.hair); g.fillRect(17,4,14,5);
          g.fillStyle(hD);       g.fillRect(14,8,4,4); g.fillRect(30,8,4,4);
        }

        if (cfg.headband) {
          g.fillStyle(0x111111);     g.fillRect(14,5,20,4);
          g.fillStyle(cfg.headband); g.fillRect(15,6,18,2);
        }

        g.fillStyle(0xffffff); g.fillRect(16,11,6,6); g.fillRect(26,11,6,6);
        g.fillStyle(cfg.eye);  g.fillRect(18,12,4,5); g.fillRect(26,12,4,5);
        g.fillStyle(0x111111); g.fillRect(19,13,2,2); g.fillRect(27,13,2,2);
        g.fillStyle(0xffffff); g.fillRect(18,12,1,1); g.fillRect(26,12,1,1);

        if (cfg.brow === 'angry') {
          g.fillStyle(cfg.hairDark || cfg.hair || 0x111111);
          g.fillRect(16,10,7,2); g.fillRect(25,10,7,2);
          g.fillStyle(0x111111); g.fillRect(22,9,2,2); g.fillRect(24,9,2,2);
        } else {
          g.fillStyle(0x111111); g.fillRect(15,10,8,2); g.fillRect(25,10,8,2);
        }

        if (cfg.smirk) {
          g.fillStyle(0x111111); g.fillRect(22,19,7,1); g.fillRect(22,18,2,1);
        } else {
          g.fillStyle(0x111111); g.fillRect(21,19,6,1);
        }

        g.generateTexture(frameKey, 48, 64);
      };

      drawFrame(`${key}_0`, 0);
      drawFrame(`${key}_1`, 1);
      drawFrame(`${key}_2`, 2);
      this.anims.create({
        key: `walk_${key}`,
        frames: [{ key:`${key}_1` }, { key:`${key}_0` }, { key:`${key}_2` }, { key:`${key}_0` }],
        frameRate: 6, repeat: -1
      });
    };

    // ── drawPixelChar ────────────────────────────────────────────
    const drawPixelChar = (key, frames, pal, sc = 3) => {
      frames.forEach((tpl, fi) => {
        g.clear();
        const ph = tpl.length * sc, pw = tpl[0].length * sc;
        g.fillStyle(0x000000, 0.25); g.fillEllipse(pw / 2, ph - sc * 0.8, pw * 0.65, sc * 2.5);
        for (let y = 0; y < tpl.length; y++)
          for (let x = 0; x < tpl[y].length; x++) {
            const c = tpl[y][x];
            if (c !== ' ' && pal[c] !== undefined) { g.fillStyle(pal[c]); g.fillRect(x * sc, y * sc, sc, sc); }
          }
        g.generateTexture(`${key}_${fi}`, pw, ph);
      });
      this.anims.create({
        key: `walk_${key}`,
        frames: [{ key:`${key}_1` }, { key:`${key}_0` }, { key:`${key}_2` }, { key:`${key}_0` }],
        frameRate: 6, repeat: -1
      });
    };

    // ── drawPixelArt ─────────────────────────────────────────────
    const drawPixelArt = (key, template, palette, pxSize = 4, addShadow = true) => {
      g.clear();
      const height = template.length * pxSize;
      const width  = template[0].length * pxSize;
      if (addShadow) { g.fillStyle(0x000000, 0.25); g.fillEllipse(width / 2, height - pxSize * 1.5, width * 0.7, pxSize * 2.5); }
      for (let y = 0; y < template.length; y++)
        for (let x = 0; x < template[y].length; x++) {
          const char = template[y][x];
          if (char !== ' ' && palette[char] !== undefined) { g.fillStyle(palette[char]); g.fillRect(x * pxSize, y * pxSize, pxSize, pxSize); }
        }
      g.generateTexture(key, width, height);
    };

    const createTexture = (key, width, height, logicFn) => { g.clear(); logicFn(g, width, height); g.generateTexture(key, width, height); };

    // ────────────────────────────────────────────────────────────
    // PERSONAJES
    // ────────────────────────────────────────────────────────────
    const LP = { O:0x111111,H:0xf97316,h:0xc2410c,S:0xfde68a,s:0xd97706,e:0x1d4ed8,b:0xfacc15,B:0x2563eb,D:0x1e3a8a,w:0xf8fafc,g:0xcbd5e1,W:0xffffff };
    const LH = [
      "  OhHhHhO     ",
      " OHHHHHHhO    ",
      "OHHhHHHhHO    ",
      "OHbbbbbbbO    ",
      " OSSSsSSSO    ",
      " OShhshhSO    ",
      " OSeeSOeeSO   ",
      " OSSsSSSSSO   ",
      " OSSSOSSSO    ",
      "  OsDBBsO     ",
      " ODDBBBDDO    ",
      " ODBBbbBBO    ",
      " ODBBbbBBO    ",
      " ODDBBBDDO    ",
      "  OggggO      ",
    ];
    const LL = [
      [ "  OwwOwwO     ","  OwwOwwO     ","  ObbObbO     ","  ObbObbO     ","  OWWOWWO     " ],
      [ "  OwwwOwO     ","  OwwwOwO     ","  ObbObbO     ","  ObbObbO     ","  OWWOWWO     " ],
      [ "  OwOwwwO     ","  OwOwwwO     ","  ObbObbO     ","  ObbObbO     ","  OWWOWWO     " ],
    ];
    drawPixelChar('char_protag', [0,1,2].map(i => [...LH, ...LL[i]]), LP, 3);
    const LPK = { ...LP, B:0xca8a04, D:0xa16207, b:0xef4444, g:0x92400e };
    drawPixelChar('char_protag_gk', [0,1,2].map(i => [...LH, ...LL[i]]), LPK, 3);

    drawNDSChar('char_director', { hair:0xc0cdd8, hairDark:0x94a3b8, skin:0xfde68a, skinDark:0xd97706, eye:0x334155, shirt:0x0f172a, shirtDark:0x000000, stripe:0x475569, pants:0x1e293b, pantsDark:0x0f172a, shoe:0x111111, shoeDark:0x0f172a, hairStyle:'swept', build:'wide', brow:'angry' });
    drawNDSChar('char_enemy',    { hair:0x7c3aed, hairDark:0x5b21b6, skin:0xfde68a, eye:0xef4444, shirt:0x991b1b, shirtDark:0x7f1d1d, stripe:0x7c3aed, pants:0x7f1d1d, pantsDark:0x450a0a, shoe:0x0f172a, hairStyle:'swept', brow:'angry', scar:true, build:'wide' });
    drawNDSChar('char_coach',    { hair:0x6b7280, hairDark:0x4b5563, skin:0xfde68a, eye:0x334155, shirt:0x1e293b, shirtDark:0x0f172a, stripe:0xe2e8f0, pants:0x0f172a, pantsDark:0x000000, shoe:0x000000, hairStyle:'flat', beard:0x4b5563, build:'wide' });
    drawNDSChar('char_striker',  { hair:0xeab308, hairDark:0xca8a04, skin:0xfde68a, eye:0xea580c, shirt:0xea580c, shirtDark:0xc2410c, stripe:0xfde047, pants:0x9a3412, pantsDark:0x7c2d12, shoe:0x0f172a, hairStyle:'swept', smirk:true });
    drawNDSChar('char_winger',   { hair:0x0ea5e9, hairDark:0x0284c7, skin:0xfde68a, eye:0x0369a1, shirt:0x0ea5e9, shirtDark:0x0284c7, stripe:0xffffff, pants:0x0f172a, pantsDark:0x000000, shoe:0xef4444, hairStyle:'long' });
    drawNDSChar('char_defender', { hair:0x374151, hairDark:0x1f2937, skin:0xfcd34d, eye:0x15803d, shirt:0x15803d, shirtDark:0x14532d, stripe:0x4ade80, pants:0x14532d, pantsDark:0x064e3b, shoe:0x1c1917, hairStyle:'flat', build:'wide', brow:'angry' });
    drawNDSChar('char_old',      { hair:0xe2e8f0, hairDark:0x9ca3af, skin:0xfcd34d, skinDark:0xd97706, eye:0x6b7280, shirt:0x78716c, shirtDark:0x57534e, stripe:0x9ca3af, pants:0x44403c, pantsDark:0x292524, shoe:0x1c1917, hairStyle:'thin', beard:0x9ca3af });

    // ────────────────────────────────────────────────────────────
    // PROPS DE ENTORNO
    // ────────────────────────────────────────────────────────────
    const envPal = { 'O':0x000000,'G':0x16a34a,'g':0x14532d,'l':0x22c55e,'T':0x431407,'t':0x78350f,'B':0x92400e,'Y':0xfacc15,'y':0xca8a04,'W':0x7dd3fc,'w':0x0369a1,'S':0x64748b,'M':0x94a3b8,'P':0xffffff,'m':0x1e3a8a };

    const tpl_tree = ["   OOOOOOOO   ","  OOGGGGgGOO  "," OGlGGGGGggGO "," OGGGlGGGGgGO "," OGGGGgGggGGO ","  OOGGGGGGOO  ","   OOTTTTOO   ","   OOTtTTOO   ","   OTTTTTTO   "];
    drawPixelArt('tree_25d',  tpl_tree, envPal, 5, true);
    drawPixelArt('park_tree', tpl_tree, { ...envPal, 'G':0x15803d,'g':0x064e3b,'l':0x16a34a }, 5, true);

    // ── Arbusto de borde de campo ─────────────────────────────────
    // Tres variantes de tamaño para romper la monotonía
    const bushPal = { 'O':0x000000,'D':0x064e3b,'d':0x14532d,'G':0x15803d,'g':0x16a34a,'L':0x22c55e,'l':0x4ade80,'Y':0x86efac };
    drawPixelArt('bush_sm', [
      "  OGGL  ",
      " OGgLlO ",
      "OGgGLlGO",
      "OdGgGgdO",
      " OddddO ",
      "  OOOO  ",
    ], bushPal, 5, false);
    drawPixelArt('bush_md', [
      "   OLGlO   ",
      " OGlLGgLO  ",
      "OGgLlGGgLO ",
      "OdGgGLlGgO ",
      " OGgGgGgO  ",
      "  OdddddO  ",
      "   OOOOO   ",
    ], bushPal, 5, false);
    drawPixelArt('bush_lg', [
      "  OLGlO    OlGO ",
      " OGlLGgLOOGgLO  ",
      "OGgLlGGgLGgLlGO ",
      "OdGgGLlGgGLlGgO ",
      " OGgGgGgGgGgGO  ",
      "  OddGgGgGddO   ",
      "   OOdddddOO    ",
      "    OOOOOOO     ",
    ], bushPal, 5, false);

    const tpl_desk = ["  OOOOOOOOOOOOOOOO  "," OMMMMMMMMMMMMMMMMO "," OMmmMwwMwMwMMMMwMO "," OMmmMwwMwMwMMMMwMO "," OMmmMwwMwMwMMMMwMO "," OMMMMMMMMMMMMMMMMO ","  OOOOOOOOOOOOOOOO  ","   OO          OO   ","   OO          OO   "];
    drawPixelArt('desk_sprite', tpl_desk, envPal, 4, true);
    drawPixelArt('chest_closed',   [" OOOOOOO ","OBBBBBBBO","OBBYYBBBO","OBBBBBBBO"," OOOOOOO "], envPal, 4, true);
    drawPixelArt('chest_open',     [" OOOOOOO ","OBBBYBBBO","OOOOOOOOO","OBBBBBBBO"," OOOOOOO "], envPal, 4, true);
    drawPixelArt('fountain_sprite',["   OOOO   ","  OSSSSO  ","  OWWWWO  "," OOSSSSOO "," OSwWwWSO "," OOSSSSOO ","   OOOO   "], envPal, 6, true);
    drawPixelArt('ball_sprite',    ["  OOOOOO  "," OOWWWWOO "," OWOOOWWO ","OWOWWWOWWO","OWOOWOOWWO","OWOOWOOWWO","OWOWWWOWWO"," OWOOOWWO "," OOWWWWOO ","  OOOOOO  "], { 'O':0x111111,'W':0xffffff }, 2, true);

    // ────────────────────────────────────────────────────────────
    // TEXTURAS DE SUELO
    // (comenta el bloque cuando añadas su PNG en preload)
    // ────────────────────────────────────────────────────────────

    // 'grass' viene del PNG — bloque procedural eliminado

    createTexture('dirt_field', 128, 128, (g, w, h) => {
      g.fillStyle(0xd97706); g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
        const r = Math.random();
        if (r < 0.1)      { g.fillStyle(0xb45309); g.fillRect(x, y, 2, 2); }
        else if (r < 0.2) { g.fillStyle(0xf59e0b); g.fillRect(x, y, 2, 2); }
      }
    });

    createTexture('wood_floor', 128, 128, (g, w, h) => {
      g.fillStyle(0xb45309); g.fillRect(0, 0, w, h);
      const plankH = 16;
      for (let y = 0; y < h; y += plankH) {
        const offsetX = (y % (plankH * 2) === 0) ? 0 : 32;
        for (let x = -32; x < w; x += 64) {
          const px = x + offsetX;
          g.fillStyle((x + y) % 3 === 0 ? 0xc2410c : 0xb45309); g.fillRect(px, y, 62, plankH - 1);
          g.fillStyle(0x9a3412, 0.4); g.fillRect(px + 4, y + 4, 50, 1); g.fillRect(px + 10, y + 10, 40, 1);
          g.fillStyle(0x451a03); g.fillRect(px, y + plankH - 1, 64, 1); g.fillRect(px + 62, y, 2, plankH);
        }
      }
    });

    createTexture('pitch_grass', 128, 128, (g, w, h) => {
      for (let i = 0; i < 4; i++) { g.fillStyle(i % 2 === 0 ? 0x22c55e : 0x16a34a); g.fillRect(0, i * 32, w, 32); }
    });

    createTexture('tile_asphalt', 128, 128, (g, w, h) => {
      g.fillStyle(0x64748b); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 300; i++) { g.fillStyle(Math.random() > 0.5 ? 0x475569 : 0x94a3b8); g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    });

    createTexture('tile_path', 128, 128, (g, w, h) => {
      g.fillStyle(0xd6cfc4); g.fillRect(0, 0, w, h);
      g.fillStyle(0xbfb8ad); g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64);
      g.fillStyle(0xcdc5ba); g.fillRect(0, 64, 64, 64); g.fillRect(64, 0, 64, 64);
      g.fillStyle(0xa89f93); g.fillRect(0, 63, w, 3); g.fillRect(63, 0, 3, h);
      for (let i = 0; i < 80; i++) { g.fillStyle(Math.random() > 0.5 ? 0xc8c0b5 : 0xd8d2c8); g.fillRect(Math.random() * w, Math.random() * h, 3, 2); }
    });

    createTexture('tile_sidewalk', 128, 128, (g, w, h) => {
      g.fillStyle(0xc8cdd8); g.fillRect(0, 0, w, h);
      g.fillStyle(0xa0a8b5);
      for (let y = 0; y <= h; y += 32) g.fillRect(0, y, w, 2);
      for (let x = 0; x <= w; x += 32) g.fillRect(x, 0, 2, h);
      for (let i = 0; i < 60; i++) { g.fillStyle(Math.random() > 0.5 ? 0xb5bcc9 : 0xd4d9e4); g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    });

    createTexture('tile_road', 128, 128, (g, w, h) => {
      g.fillStyle(0x373f51); g.fillRect(0, 0, w, h);
      for (let i = 0; i < 220; i++) { g.fillStyle(Math.random() > 0.5 ? 0x2b3040 : 0x424d60); g.fillRect(Math.random() * w, Math.random() * h, 3, 2); }
      g.fillStyle(0xfbbf24);
      for (let x = 0; x < w; x += 22) g.fillRect(x, 60, 14, 5);
    });

    createTexture('rubber_floor', 128, 128, (g, w, h) => {
      g.fillStyle(0x1c1917); g.fillRect(0, 0, w, h);
      const lanes = [0x1e3a8a, 0x7f1d1d, 0x78350f, 0x14532d];
      for (let i = 0; i < 4; i++) { g.fillStyle(lanes[i]); g.fillRect(i * 32, 0, 30, h); }
      g.fillStyle(0x44403c);
      for (let x = 0; x <= w; x += 32) g.fillRect(x, 0, 2, h);
      for (let i = 0; i < 200; i++) { g.fillStyle(0x000000, 0.3); g.fillRect(Math.random() * w, Math.random() * h, 1, 1); }
    });

    // ────────────────────────────────────────────────────────────
    // PROPS VECTORIALES
    // ────────────────────────────────────────────────────────────
    createTexture('school_facade', 1400, 160, (g) => {
      g.fillStyle(0x475569); g.fillRect(0, 0, 1400, 24);
      g.fillStyle(0xdde1e8); g.fillRect(0, 24, 1400, 136);
      g.fillStyle(0xcbd5e1); g.fillRect(0, 150, 1400, 10);
      for (let x = 60; x < 1340; x += 100) {
        if (x > 600 && x < 800) continue;
        g.fillStyle(0x94a3b8); g.fillRect(x - 2, 38, 44, 44); g.fillRect(x - 2, 98, 44, 44);
        g.fillStyle(0x1e293b); g.fillRect(x, 40, 40, 40); g.fillRect(x, 100, 40, 40);
        g.fillStyle(0x3b82f6, 0.4); g.fillRect(x + 5, 45, 10, 30); g.fillRect(x + 5, 105, 10, 30);
      }
      g.fillStyle(0x78350f); g.fillRect(650, 50, 100, 110);
      g.fillStyle(0x451a03); g.fillRect(696, 50, 8, 110);
      g.fillStyle(0xfacc15); g.fillRect(685, 100, 8, 4); g.fillRect(707, 100, 8, 4);
    });

    createTexture('gym_facade', 120, 300, (g) => {
      g.fillStyle(0x334155); g.fillRect(0, 0, 120, 30);
      g.fillStyle(0x0f172a); g.fillRect(0, 30, 120, 270);
      g.fillStyle(0x1e3a8a); g.fillRect(20, 50, 80, 80); g.fillRect(20, 180, 80, 100);
      g.fillStyle(0x38bdf8, 0.2); g.fillRect(25, 55, 20, 70); g.fillRect(25, 185, 20, 90);
    });

    createTexture('goal_sprite', 240, 60, (g) => {
      g.fillStyle(0xffffff); g.fillRect(0, 0, 240, 60);
      g.fillStyle(0x64748b);
      for (let i = 0; i <= 240; i += 8) g.fillRect(i, 0, 2, 60);
      for (let i = 0; i <= 60;  i += 8) g.fillRect(0, i, 240, 2);
      g.fillStyle(0xffffff); g.fillRect(0, 0, 240, 8); g.fillRect(0, 0, 8, 60); g.fillRect(232, 0, 8, 60);
    });

    createTexture('bench_sprite', 72, 40, (g) => {
      g.fillStyle(0x713f12); g.fillRect(6, 20, 6, 20); g.fillRect(60, 20, 6, 20);
      g.fillStyle(0x713f12); g.fillRect(18, 22, 5, 18); g.fillRect(49, 22, 5, 18);
      g.fillStyle(0xb45309); g.fillRect(2, 16, 68, 6);
      g.fillStyle(0xa16207); g.fillRect(2, 23, 68, 6);
      g.fillStyle(0x78350f); g.fillRect(2, 22, 68, 2);
      g.fillStyle(0xb45309); g.fillRect(2, 4, 68, 5);
      g.fillStyle(0xa16207); g.fillRect(2, 10, 68, 5);
      g.fillStyle(0x713f12); g.fillRect(8, 4, 5, 16); g.fillRect(59, 4, 5, 16);
      g.fillStyle(0xfbbf24); g.fillRect(10, 19, 2, 2); g.fillRect(60, 19, 2, 2);
    });

    createTexture('trash_sprite', 24, 34, (g) => {
      g.fillStyle(0x2d6a4f); g.fillRect(4, 8, 16, 26);
      g.fillStyle(0x1b4332); g.fillRect(2, 5, 20, 6); g.fillRect(8, 2, 8, 5);
      g.fillStyle(0x40916c, 0.8); g.fillRect(5, 9, 3, 24);
      g.fillStyle(0x081c15); g.fillRect(6, 7, 12, 3);
      g.fillStyle(0xd4a017); g.fillRect(9, 3, 6, 2);
    });

    createTexture('fence_segment', 64, 36, (g) => {
      g.fillStyle(0x64748b); g.fillRect(0, 6, 64, 4); g.fillRect(0, 24, 64, 4);
      for (let x = 0; x <= 60; x += 20) { g.fillStyle(0x475569); g.fillRect(x, 0, 5, 36); }
      g.fillStyle(0x94a3b8);
      for (let x = 0; x <= 60; x += 20) { g.fillTriangle(x+2, 0, x+5, -6, x+8, 0); }
    });

    createTexture('particle_base', 8,  8,  (g) => { g.fillStyle(0xffffff); g.fillRect(0, 0, 8, 8); });
    createTexture('drop_sprite',   6,  12, (g) => { g.fillStyle(0x38bdf8); g.fillEllipse(3, 6, 3, 6); });
    createTexture('hand_sprite',   40, 40, (g) => { g.fillStyle(0xfacc15, 0.85); g.fillRoundedRect(0, 0, 40, 40, 8); });
    createTexture('door_mat',     100, 40, (g) => { g.fillStyle(0x1c1917); g.fillRoundedRect(0, 0, 100, 40, 4); g.fillStyle(0x44403c); g.fillRoundedRect(4, 4, 92, 32, 2); });

    createTexture('locker_bank', 120, 80, (g) => {
      g.fillStyle(0x334155); g.fillRect(0, 0, 120, 80);
      for (let i = 0; i < 4; i++) {
        const lx = i * 30;
        g.fillStyle(0x475569); g.fillRect(lx + 1, 1, 28, 74);
        g.fillStyle(0x1e293b); g.fillRect(lx + 2, 2, 26, 72);
        g.fillStyle(0x334155);
        for (let r = 0; r < 4; r++) g.fillRect(lx + 5, 6 + r * 3, 18, 1);
        g.fillStyle(0xfbbf24); g.fillCircle(lx + 15, 45, 3);
        g.fillStyle(0xca8a04); g.fillRect(lx + 13, 46, 4, 6);
        g.fillStyle(0xf1f5f9); g.fillRect(lx + 10, 20, 10, 6);
        g.fillStyle(0x64748b); g.fillRect(lx + 1, 18, 3, 6); g.fillRect(lx + 1, 50, 3, 6);
      }
    });

    createTexture('gym_machine', 80, 60, (g) => {
      g.fillStyle(0x1e293b); g.fillRect(0, 30, 80, 30);
      g.fillStyle(0x334155); g.fillRect(5, 32, 70, 26);
      g.fillStyle(0x0f172a); g.fillRect(10, 34, 60, 18);
      g.fillStyle(0x1e293b); for (let x = 10; x < 70; x += 8) g.fillRect(x, 34, 6, 18);
      g.fillStyle(0x1e3a8a); g.fillRect(25, 5, 30, 22);
      g.fillStyle(0x0ea5e9, 0.6); g.fillRect(27, 7, 26, 16);
      g.fillStyle(0x38bdf8, 0.8); g.fillRect(30, 9, 8, 3); g.fillRect(38, 11, 6, 3); g.fillRect(44, 8, 4, 5); g.fillRect(48, 10, 6, 3);
      g.fillStyle(0x334155); g.fillRect(24, 4, 5, 32); g.fillRect(51, 4, 5, 32);
      g.fillStyle(0xef4444); g.fillCircle(68, 12, 4);
      g.fillStyle(0x22c55e); g.fillCircle(68, 24, 4);
    });

    createTexture('weights_rack', 90, 50, (g) => {
      g.fillStyle(0x292524); g.fillRect(0, 10, 90, 40);
      g.fillStyle(0x44403c); g.fillRect(2, 12, 86, 36);
      g.fillStyle(0x78716c); g.fillRect(5, 15, 80, 5); g.fillRect(5, 27, 80, 5); g.fillRect(5, 39, 80, 5);
      const dumbells = [[12,20,8,0xef4444],[28,20,10,0x1e3a8a],[44,20,7,0x22c55e],[60,20,12,0xf59e0b],[12,32,9,0x7c3aed],[28,32,7,0xef4444],[44,32,11,0x1e3a8a],[60,32,8,0xffffff]];
      dumbells.forEach(([dx,dy,r,c]) => { g.fillStyle(0x1c1917); g.fillCircle(dx,dy,r+1); g.fillStyle(c); g.fillCircle(dx,dy,r); g.fillStyle(0x000000,0.3); g.fillEllipse(dx,dy+1,r*1.2,r*0.4); });
      g.fillStyle(0x9ca3af); g.fillRect(0, 5, 90, 6);
      g.fillStyle(0xe2e8f0); g.fillRect(0, 6, 90, 2);
      g.fillStyle(0x1c1917); g.fillRect(0, 0, 8, 50); g.fillRect(82, 0, 8, 50);
    });

    createTexture('tactic_board', 100, 70, (g) => {
      g.fillStyle(0x78350f); g.fillRect(0, 0, 100, 70);
      g.fillStyle(0x14532d); g.fillRect(5, 5, 90, 60);
      g.lineStyle(1, 0x4ade80, 0.9);
      g.strokeRect(10, 10, 80, 50);
      g.moveTo(10, 35); g.lineTo(90, 35); g.strokePath();
      g.strokeCircle(50, 35, 10);
      g.strokeRect(26, 10, 20, 12); g.strokeRect(54, 10, 20, 12);
      g.strokeRect(26, 48, 20, 12); g.strokeRect(54, 48, 20, 12);
      g.lineStyle(1, 0xffffff, 0.7);
      g.moveTo(30, 30); g.lineTo(45, 22); g.strokePath();
      g.moveTo(70, 30); g.lineTo(55, 22); g.strokePath();
      g.moveTo(50, 40); g.lineTo(50, 52); g.strokePath();
      [[22,32],[48,18],[78,32],[48,50]].forEach(([px,py]) => { g.fillStyle(0x38bdf8); g.fillCircle(px, py, 3); });
      [[35,28],[65,28],[50,38]].forEach(([px,py]) => { g.lineStyle(1.5, 0xef4444); g.strokeRect(px-2, py-2, 5, 5); });
      g.fillStyle(0x78350f); g.fillRect(44, 65, 12, 5);
      g.fillTriangle(38, 70, 50, 63, 62, 70);
    });

    createTexture('trophy_case', 80, 100, (g) => {
      g.fillStyle(0x1e293b); g.fillRect(0, 0, 80, 100);
      g.fillStyle(0x7dd3fc, 0.15); g.fillRect(3, 3, 74, 94);
      g.fillStyle(0x334155); g.fillRect(3, 3, 74, 4); g.fillRect(3, 52, 74, 4); g.fillRect(3, 93, 74, 4);
      g.fillStyle(0xfbbf24); g.fillRect(32, 10, 16, 4);
      g.fillStyle(0xf59e0b); g.fillEllipse(40, 22, 18, 14);
      g.fillStyle(0xfbbf24); g.fillRect(37, 28, 6, 14);
      g.fillStyle(0xca8a04); g.fillRect(32, 40, 16, 4);
      g.fillStyle(0xd1d5db); g.fillEllipse(22, 72, 12, 9);
      g.fillStyle(0xe5e7eb); g.fillRect(19, 76, 6, 8);
      g.fillStyle(0xd1d5db); g.fillRect(15, 82, 14, 3);
      g.fillStyle(0xfbbf24); g.fillCircle(56, 68, 5);
      g.fillStyle(0xd1d5db); g.fillCircle(68, 72, 4);
      g.fillStyle(0xb45309); g.fillCircle(62, 78, 3.5);
      g.fillStyle(0xffffff, 0.06); g.fillRect(3, 3, 8, 94);
    });

    const drawShopFacade = (key, wallColor, roofColor, doorColor, accentColor, glassColor) => {
      createTexture(key, 200, 150, (g) => {
        g.fillStyle(roofColor); g.fillRect(0, 0, 200, 28);
        g.fillStyle(accentColor); g.fillRect(0, 24, 200, 5);
        g.fillStyle(roofColor, 0.6); for (let x = 10; x < 190; x += 18) g.fillRect(x, 26, 8, 3);
        g.fillStyle(wallColor); g.fillRect(0, 29, 200, 121);
        g.fillStyle(accentColor); for (let x = 0; x < 200; x += 20) g.fillTriangle(x, 29, x + 10, 48, x + 20, 29);
        g.fillStyle(accentColor); g.fillRect(0, 47, 200, 3);
        g.fillStyle(0x111827); g.fillRect(8, 55, 70, 60);
        g.fillStyle(glassColor); g.fillRect(10, 57, 66, 56);
        g.fillStyle(0xffffff, 0.18); g.fillRect(10, 57, 16, 56);
        g.fillStyle(0xffffff, 0.08); g.fillRect(28, 57, 8, 56);
        g.fillStyle(accentColor); g.fillRect(6, 53, 74, 3); g.fillRect(6, 53, 3, 64); g.fillRect(77, 53, 3, 64);
        g.fillStyle(0x111827); g.fillRect(84, 55, 36, 42);
        g.fillStyle(glassColor); g.fillRect(86, 57, 32, 38);
        g.fillStyle(0xffffff, 0.15); g.fillRect(86, 57, 9, 38);
        g.fillStyle(accentColor); g.fillRect(82, 53, 40, 3); g.fillRect(82, 53, 3, 46); g.fillRect(120, 53, 3, 46);
        g.fillStyle(doorColor); g.fillRect(130, 58, 62, 92);
        g.fillStyle(accentColor); g.fillRect(130, 58, 62, 8);
        g.fillStyle(0x111827); g.fillRect(132, 68, 58, 82);
        g.fillStyle(glassColor, 0.75); g.fillRect(134, 70, 54, 78);
        g.fillStyle(0xffffff, 0.15); g.fillRect(134, 70, 12, 78);
        g.fillStyle(0xfbbf24); g.fillRect(168, 104, 12, 4); g.fillRect(168, 104, 3, 10);
        g.fillStyle(accentColor); g.fillRect(128, 56, 4, 94); g.fillRect(190, 56, 4, 94);
        g.fillStyle(0x000000, 0.12); g.fillRect(0, 146, 200, 4);
      });
    };
    // ────────────────────────────────────────────────────────────
    // ESTADIO Y EDIFICIOS FUTURISTAS (OverworldScene)
    // ────────────────────────────────────────────────────────────

    // Estadio oval — 580×420
    // Capas concéntricas de gradas azules, campo verde con marcas
    createTexture('stadium_outer', 580, 420, (g) => {
      // Sombra exterior
      g.fillStyle(0x000000, 0.22); g.fillEllipse(293, 214, 580, 420);
      // Estructura exterior (negro oscuro)
      g.fillStyle(0x0f172a); g.fillEllipse(290, 210, 572, 410);
      // Gradas — 5 anillos alternando tonos azules
      g.fillStyle(0x1e3a8a); g.fillEllipse(290, 210, 538, 371);
      g.fillStyle(0x1d4ed8); g.fillEllipse(290, 210, 505, 348);
      g.fillStyle(0x1e3a8a); g.fillEllipse(290, 210, 472, 325);
      g.fillStyle(0x2563eb); g.fillEllipse(290, 210, 440, 303);
      g.fillStyle(0x1e3a8a); g.fillEllipse(290, 210, 410, 282);
      // Muro interior (sombra)
      g.fillStyle(0x0f172a); g.fillEllipse(290, 210, 388, 267);
      // Césped del campo
      g.fillStyle(0x16a34a); g.fillEllipse(290, 210, 368, 253);
      // Líneas del campo (blancas)
      g.lineStyle(1.5, 0xffffff, 0.88);
      g.strokeRect(180, 103, 220, 214);          // borde exterior
      g.moveTo(180, 210); g.lineTo(400, 210); g.strokePath(); // línea centro
      g.strokeCircle(290, 210, 26);              // círculo central
      g.strokeRect(240, 103, 100, 36);           // área norte
      g.strokeRect(240, 271, 100, 46);           // área sur
      g.fillStyle(0xffffff); g.fillCircle(290, 210, 2.5); // punto central
      // Torres de luz (4 esquinas)
      [[78,64],[502,64],[78,356],[502,356]].forEach(([tx,ty]) => {
        g.fillStyle(0x334155); g.fillRect(tx-3, ty, 6, 18);
        g.fillStyle(0x64748b); g.fillRect(tx-5, ty-3, 10, 4);
        g.fillStyle(0xfef08a, 0.95); g.fillEllipse(tx, ty-2, 13, 7);
        g.fillStyle(0xfef9c3, 0.28); g.fillCircle(tx, ty-2, 13);
      });
      // Accesos norte y sur
      g.fillStyle(0x1e293b);
      g.fillRect(272, 0, 36, 22);    // N
      g.fillRect(272, 398, 36, 22);  // S
      // Destellos de acceso
      g.fillStyle(0x38bdf8, 0.7);
      g.fillRect(274, 0, 32, 3);
      g.fillRect(274, 418, 32, 3);
      // Líneas de fila en gradas
      g.lineStyle(1, 0x93c5fd, 0.15);
      g.strokeEllipse(290, 210, 527, 363);
      g.strokeEllipse(290, 210, 495, 341);
      g.strokeEllipse(290, 210, 462, 318);
    });

    // Edificio futurista — lado izquierdo (trapezoidal, angular izquierda)
    createTexture('building_sci_l', 190, 320, (g) => {
      // Sombra
      g.fillStyle(0x000000, 0.2); g.fillRect(4, 4, 186, 316);
      // Cuerpo principal (trapecio inclinado a la izquierda)
      g.fillStyle(0x1e293b);
      g.beginPath(); g.moveTo(38,320); g.lineTo(0,190); g.lineTo(0,0); g.lineTo(190,0); g.lineTo(190,320); g.closePath(); g.fillPath();
      g.fillStyle(0x263548);
      g.beginPath(); g.moveTo(40,318); g.lineTo(3,193); g.lineTo(3,3); g.lineTo(187,3); g.lineTo(187,318); g.closePath(); g.fillPath();
      // Paneles de cristal
      g.fillStyle(0x38bdf8, 0.18);
      g.fillRect(52, 20, 122, 88); g.fillRect(52, 122, 122, 76); g.fillRect(52, 212, 122, 68);
      // Cuadrícula ventanas
      g.fillStyle(0x60a5fa, 0.28);
      for (let yw = 20; yw < 295; yw += 32) g.fillRect(52, yw, 122, 1);
      for (let xw = 52; xw < 174; xw += 28) g.fillRect(xw, 20, 1, 265);
      // Borde angular izquierdo (cara inclinada)
      g.fillStyle(0x0ea5e9, 0.45);
      g.beginPath(); g.moveTo(0,0); g.lineTo(38,0); g.lineTo(0,190); g.closePath(); g.fillPath();
      g.fillStyle(0x7dd3fc, 0.18);
      g.beginPath(); g.moveTo(2,2); g.lineTo(28,2); g.lineTo(2,155); g.closePath(); g.fillPath();
      // Techo / coronación
      g.fillStyle(0x0f172a); g.fillRect(0, 0, 190, 11);
      g.fillStyle(0x1e3a8a); g.fillRect(110, 0, 80, 11);
      // Antena
      g.fillStyle(0x64748b); g.fillRect(162, -14, 5, 16); g.fillStyle(0xef4444, 0.9); g.fillCircle(164, -14, 3);
      // Planta baja / entrada
      g.fillStyle(0x0f172a); g.fillRect(0, 294, 190, 26);
      g.fillStyle(0x1e3a8a, 0.8); g.fillRect(105, 296, 78, 22);
      g.fillStyle(0x38bdf8, 0.3); g.fillRect(107, 298, 74, 18);
    });

    // Edificio futurista — lado derecho (espejo del izquierdo)
    createTexture('building_sci_r', 190, 320, (g) => {
      g.fillStyle(0x000000, 0.2); g.fillRect(0, 4, 186, 316);
      g.fillStyle(0x1e293b);
      g.beginPath(); g.moveTo(152,320); g.lineTo(190,190); g.lineTo(190,0); g.lineTo(0,0); g.lineTo(0,320); g.closePath(); g.fillPath();
      g.fillStyle(0x263548);
      g.beginPath(); g.moveTo(150,318); g.lineTo(187,193); g.lineTo(187,3); g.lineTo(3,3); g.lineTo(3,318); g.closePath(); g.fillPath();
      g.fillStyle(0x38bdf8, 0.18);
      g.fillRect(16, 20, 122, 88); g.fillRect(16, 122, 122, 76); g.fillRect(16, 212, 122, 68);
      g.fillStyle(0x60a5fa, 0.28);
      for (let yw = 20; yw < 295; yw += 32) g.fillRect(16, yw, 122, 1);
      for (let xw = 16; xw < 138; xw += 28) g.fillRect(xw, 20, 1, 265);
      // Borde angular derecho
      g.fillStyle(0x0ea5e9, 0.45);
      g.beginPath(); g.moveTo(190,0); g.lineTo(152,0); g.lineTo(190,190); g.closePath(); g.fillPath();
      g.fillStyle(0x7dd3fc, 0.18);
      g.beginPath(); g.moveTo(188,2); g.lineTo(162,2); g.lineTo(188,155); g.closePath(); g.fillPath();
      g.fillStyle(0x0f172a); g.fillRect(0, 0, 190, 11);
      g.fillStyle(0x1e3a8a); g.fillRect(0, 0, 80, 11);
      g.fillStyle(0x64748b); g.fillRect(23, -14, 5, 16); g.fillStyle(0xef4444, 0.9); g.fillCircle(25, -14, 3);
      g.fillStyle(0x0f172a); g.fillRect(0, 294, 190, 26);
      g.fillStyle(0x1e3a8a, 0.8); g.fillRect(7, 296, 78, 22);
      g.fillStyle(0x38bdf8, 0.3); g.fillRect(9, 298, 74, 18);
    });

    // Panel de información / mapa del campus
    createTexture('info_board', 90, 112, (g) => {
      // Poste
      g.fillStyle(0x64748b); g.fillRect(39, 80, 12, 32);
      g.fillStyle(0x94a3b8); g.fillRect(41, 80, 8, 32);
      g.fillStyle(0x475569); g.fillRect(28, 108, 34, 4);
      // Carcasa del panel
      g.fillStyle(0x0f172a); g.fillRoundedRect(0, 0, 90, 82, 4);
      g.fillStyle(0x1e3a8a); g.fillRoundedRect(2, 2, 86, 78, 3);
      // Pantalla
      g.fillStyle(0x0c4a6e); g.fillRoundedRect(5, 5, 80, 72, 2);
      // Contenido del mapa (simplificado)
      g.fillStyle(0x15803d, 0.75); g.fillRect(22, 24, 46, 32);   // zona verde (campus)
      g.fillStyle(0xd6cfc4, 0.85); g.fillRect(8, 18, 14, 56);    // camino izquierdo
      g.fillStyle(0xd6cfc4, 0.85); g.fillRect(22, 52, 56, 10);   // camino sur
      g.fillStyle(0x1e3a8a, 0.6);  g.fillEllipse(45, 40, 22, 16); // estadio
      g.fillStyle(0xef4444);        g.fillCircle(45, 40, 3);       // ubicación actual
      g.fillStyle(0xffffff);        g.fillCircle(45, 40, 1);
      // Barra de título
      g.fillStyle(0x1e3a8a); g.fillRect(5, 5, 80, 11);
      g.fillStyle(0x38bdf8); g.fillRect(8, 7, 52, 2);
      g.fillStyle(0xfbbf24); g.fillRect(8, 10, 28, 2);
      // Borde luminoso
      g.lineStyle(1, 0x38bdf8, 0.8); g.strokeRoundedRect(2, 2, 86, 78, 3);
    });

    drawShopFacade('shop_facade_ropa',   0x6b21a8, 0x4c1d95, 0x7c3aed, 0xf0abfc, 0xe879f9);
    drawShopFacade('shop_facade_comida', 0x9a3412, 0x7c2d12, 0xc2410c, 0xfed7aa, 0xfb923c);
    drawShopFacade('shop_facade_equip',  0x1e40af, 0x1e3a5f, 0x2563eb, 0xbae6fd, 0x38bdf8);

    // El juego espera en pantalla de título hasta que el usuario pulse Nueva Partida
  }
}