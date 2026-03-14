// ================================================================
//  BASE EXPLORE SCENE — motor de exploración genérico.
//  Todas las zonas heredan de esta clase.
//  El mapa se construye a partir del mapDef en src/data/zones.js.
// ================================================================
import Phaser from 'phaser';
import { CONFIG }      from '../config.js';
import { ZONES }       from '../data/zones.js';
import { CHARACTERS }  from '../data/characters.js';
import { GameController } from '../controller.js';

export class BaseExploreScene extends Phaser.Scene {
  constructor(sceneKey, zoneKey) {
    super(sceneKey);
    this._zoneKey = zoneKey || sceneKey;
  }

  init(data) {
    const zone  = ZONES[this._zoneKey];
    this.spawnX = data?.spawnX ?? zone?.defaultSpawn?.x ?? 100;
    this.spawnY = data?.spawnY ?? zone?.defaultSpawn?.y ?? 100;
  }

  getZoneData() { return ZONES[this._zoneKey]; }

  // ── buildMap: procesa zone.mapDef de forma genérica ────────────
  buildMap() {
    const zone = this.getZoneData();
    const def  = zone?.mapDef;
    if (!def) return;

    this._envColliders = [];

    // 1. Suelo principal
    if (def.floor) {
      this.add.tileSprite(def.floor.cx, def.floor.cy, zone.mapW, zone.mapH, def.floor.key);
    }

    // 2. Capas overlay (tileSprites de ancho completo)
    def.overlays?.forEach(ov => {
      this.add.tileSprite(ov.cx, ov.cy, zone.mapW, ov.h, ov.key);
    });

    // 2b. Paths arbitrarios
    def.paths?.forEach(pd => {
      this.add.tileSprite(pd.x + pd.w / 2, pd.y + pd.h / 2, pd.w, pd.h, pd.key || 'tile_path').setDepth(pd.depth ?? 0);
    });

    // 3. Sprites estáticos (edificios, props)
    def.staticSprites?.forEach(sd => {
      if (sd.noBody) {
        this.add.sprite(sd.x, sd.y, sd.key).setDepth(sd.depth ?? sd.y);
      } else {
        const spr = this.physics.add.staticSprite(sd.x, sd.y, sd.key);
        if (sd.bodyW) spr.setSize(sd.bodyW, sd.bodyH).setOffset(sd.bodyOffX ?? 0, sd.bodyOffY ?? 0);
        if (sd.depth !== undefined) spr.setDepth(sd.depth);
        this._envColliders.push(spr);
      }
    });

    // 4. Grupo de árboles
    if (def.trees) {
      const trees = this.physics.add.staticGroup();
      def.trees.positions.forEach(([tx, ty]) => trees.create(tx, ty, def.trees.key).setDepth(ty));
      this.trees = trees;
      this._envColliders.push(trees);
    }

    // 5. Paredes rectangulares
    if (def.walls?.length) {
      const walls = this.physics.add.staticGroup();
      def.walls.forEach(wd => {
        const rect = this.add.rectangle(wd.x, wd.y, wd.w, wd.h, wd.color);
        this.physics.add.existing(rect, true);
        walls.add(rect);
      });
      this.walls = walls;
      this._envColliders.push(walls);
    }

    // 6. Rectángulos decorativos (sin física)
    def.rects?.forEach(rd => {
      this.add.rectangle(rd.x, rd.y, rd.w, rd.h, rd.color).setDepth(rd.depth ?? 0);
    });

    // 7. Cuadrícula de mesas (InteriorScene)
    if (def.deskGrid) {
      const { rows, cols, startX, startY, stepX, stepY } = def.deskGrid;
      this.desks = this.physics.add.staticGroup();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dy   = startY + r * stepY;
          const desk = this.desks.create(startX + c * stepX, dy, 'desk_sprite').setDepth(dy);
          desk.body.setSize(90, 30).setOffset(0, 15);
        }
      }
      this._envColliders.push(this.desks);
    }

    // 8. Mesas individuales (ClubRoom)
    if (def.desks) {
      this.desks = this.physics.add.staticGroup();
      def.desks.forEach(({ x, y }) => {
        const desk = this.desks.create(x, y, 'desk_sprite').setDepth(y);
        desk.body.setSize(90, 30).setOffset(0, 15);
      });
      this._envColliders.push(this.desks);
    }

    // 9. Farolas
    def.lampposts?.forEach(([lx, ly]) => {
      const g = this.add.graphics().setDepth(ly - 1);
      g.fillStyle(0x475569); g.fillRect(lx-2, ly, 4, 80);
      g.fillStyle(0x94a3b8); g.fillRect(lx-4, ly, 8, 6);
      g.fillStyle(0xfef08a, 0.9); g.fillCircle(lx, ly, 10);
      g.fillStyle(0xfef9c3, 0.5); g.fillCircle(lx, ly, 18);
    });

    // 10. Banderines / Mástiles
    def.flagpoles?.forEach(([fx, fy, flagColor, poleH = 90]) => {
      const g = this.add.graphics().setDepth(fy + poleH);
      g.fillStyle(0x000000, 0.18); g.fillEllipse(fx+8, fy+poleH+4, 20, 6);
      g.fillStyle(0xd4d4d8); g.fillRect(fx-2, fy, 4, poleH);
      g.fillStyle(0x94a3b8); g.fillRect(fx-4, fy+poleH-4, 8, 4);
      g.fillStyle(0xe2e8f0); g.fillRect(fx-3, fy-4, 6, 8);
      const fc = flagColor ?? 0xef4444;
      g.fillStyle(fc); g.fillTriangle(fx+2, fy+2, fx+2, fy+20, fx+28, fy+11);
      g.fillStyle(0xffffff, 0.5); g.fillRect(fx+2, fy+2, 26, 5);
      g.lineStyle(1, 0xcbd5e1, 0.6);
      g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy+poleH); g.strokePath();
    });

    // 11. Jardines de flores
    def.flowerBeds?.forEach(fb => {
      const g = this.add.graphics().setDepth(fb.y + fb.h / 2 + 5);
      g.fillStyle(0x78350f); g.fillRoundedRect(fb.x - fb.w/2, fb.y - fb.h/2, fb.w, fb.h, 6);
      g.lineStyle(3, 0x92400e);
      g.strokeRoundedRect(fb.x - fb.w/2, fb.y - fb.h/2, fb.w, fb.h, 6);
      g.fillStyle(0x16a34a);
      const rng = Phaser.Math.RND;
      for (let i = 0; i < Math.floor(fb.w * fb.h / 60); i++) {
        const px = fb.x - fb.w/2 + 6 + rng.between(0, fb.w-12);
        const py = fb.y - fb.h/2 + 6 + rng.between(0, fb.h-12);
        g.fillCircle(px, py, rng.between(3, 6));
      }
      const cols = fb.colors ?? [0xef4444, 0xfbbf24, 0xffffff, 0xf9a8d4, 0xfb923c];
      for (let i = 0; i < Math.floor(fb.w * fb.h / 80); i++) {
        const px = fb.x - fb.w/2 + 8 + rng.between(0, fb.w-16);
        const py = fb.y - fb.h/2 + 8 + rng.between(0, fb.h-16);
        g.fillStyle(cols[i % cols.length]); g.fillCircle(px, py, 4);
        g.fillStyle(0xfef9c3); g.fillCircle(px, py, 1.5);
      }
      const body = this.add.rectangle(fb.x, fb.y, fb.w, fb.h);
      this.physics.add.existing(body, true);
      this._envColliders.push(body);
    });

    // 12. Vallas
    def.fences?.forEach(fe => {
      if (fe.vertical) {
        for (let i = 0; i < fe.h; i += 36) {
          this.add.sprite(fe.x, fe.y + i + 18, 'fence_segment').setAngle(90).setDepth(fe.y + i);
        }
      } else {
        for (let i = 0; i < fe.w; i += 64) {
          this.add.sprite(fe.x + i + 32, fe.y, 'fence_segment').setDepth(fe.y);
        }
      }
    });

    // 13. Pasos de cebra
    def.crosswalks?.forEach(cw => {
      const cwg = this.add.graphics().setDepth(cw.roadY + 2);
      cwg.fillStyle(0xfbbf24, 0.7);
      cwg.fillTriangle(cw.x+cw.w/2, cw.roadY-18, cw.x+cw.w/2-10, cw.roadY-4, cw.x+cw.w/2+10, cw.roadY-4);
      cwg.fillTriangle(cw.x+cw.w/2, cw.roadY+cw.roadH+18, cw.x+cw.w/2-10, cw.roadY+cw.roadH+4, cw.x+cw.w/2+10, cw.roadY+cw.roadH+4);
      cwg.fillStyle(0xf0f4ff, 0.88);
      for (let y = cw.roadY+6; y < cw.roadY+cw.roadH-6; y += 18) cwg.fillRect(cw.x, y, cw.w, 10);
      cwg.lineStyle(2, 0xfbbf24, 0.5); cwg.strokeRect(cw.x, cw.roadY, cw.w, cw.roadH);
    });

    // 14. Etiquetas de texto
    def.labels?.forEach(ld => {
      const t = this.add.text(ld.x, ld.y, ld.text, ld.style).setOrigin(ld.originX ?? 0.5, ld.originY ?? 0.5);
      if (ld.depth !== undefined) t.setDepth(ld.depth);
    });
  }

  setupEnvCollisions() {
    this._envColliders?.forEach(obj => this.physics.add.collider(this.player, obj));
  }

  // Hook de post-creación para subclases
  afterCreate() {}

  create() {
    const zone = this.getZoneData();
    if (!zone) return;

    this.physics.world.setBounds(0, 0, zone.mapW, zone.mapH);
    this.cameras.main.setBounds(0, 0, zone.mapW, zone.mapH).setZoom(zone.zoom || 1.3);
    this.cameras.main.fadeIn(280, 0, 0, 0);

    GameController.returnScene = this._zoneKey;
    GameController.updateZoneLabel(zone.name);

    this.npcsGroup    = [];
    this.recruitsGroup = [];
    this.itemsGroup   = [];
    this.isCinematic  = false;
    this.target       = null;

    this.buildMap();
    this._spawnNPCs(zone);
    this._spawnRecruits(zone);
    this._spawnItems(zone);

    this.player = this.physics.add.sprite(this.spawnX, this.spawnY, 'char_protag_0');
    this.player.baseKey = 'char_protag';
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    this.npcsGroup.forEach(n => this.physics.add.collider(this.player, n));
    this.recruitsGroup.forEach(r => this.physics.add.collider(this.player, r));
    this.setupEnvCollisions();

    zone.exits?.forEach(exitData => {
      const exitZone = this.add.zone(exitData.x, exitData.y, exitData.w, exitData.h).setOrigin(0, 0);
      this.physics.add.existing(exitZone, true);
      this.physics.add.overlap(this.player, exitZone, () => {
        if (!this.isCinematic) {
          GameController.returnScene = exitData.targetScene;
          this.scene.start(exitData.targetScene, { spawnX: exitData.spawnX, spawnY: exitData.spawnY });
        }
      });
    });

    this.cursors  = this.input.keyboard.createCursorKeys();
    this.shiftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    this.input.on('pointerdown', pointer => {
      if (!this.isCinematic && !GameController.isUIActive()) {
        this.target = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY);
      }
    });

    this._spawnFountains(zone);
    this.afterCreate();
  }

  _spawnNPCs(zone) {
    zone.npcs?.forEach(d => {
      const npc = this.physics.add.sprite(d.x, d.y, d.sprite + '_0').setImmovable(true);
      npc.baseKey      = d.sprite;
      npc.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
      if (d.tint) npc.setTint(d.tint);
      npc.dialogData   = d.dialog;
      npc.npcId        = d.id;
      npc.isShopkeeper = d.isShopkeeper || false;
      npc.shopId       = d.shopId || null;
      npc.setDepth(d.y);
      this.add.text(d.x, d.y - 60, d.label || '...', {
        font: `bold ${d.labelColor ? 20 : 16}px Arial`,
        fill: d.labelColor || '#ffffff',
        stroke: '#000', strokeThickness: 3
      }).setOrigin(0.5).setDepth(d.y + 10);
      this.npcsGroup.push(npc);
    });
  }

  _spawnRecruits(zone) {
    zone.recruits?.forEach(d => {
      if (GameController.roster.includes(d.characterKey)) return;
      const ch      = CHARACTERS[d.characterKey];
      if (!ch) return;
      const recruit = this.physics.add.sprite(d.x, d.y, ch.sprite + '_0').setImmovable(true);
      recruit.baseKey      = ch.sprite;
      recruit.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
      recruit.characterKey = d.characterKey;
      recruit.setDepth(d.y);
      recruit.textLabel = this.add.text(d.x, d.y - 60, '?', {
        font: 'bold 24px Arial', fill: '#facc15', stroke: '#000', strokeThickness: 4
      }).setOrigin(0.5).setDepth(d.y + 10);
      this.recruitsGroup.push(recruit);
    });
  }

  _spawnItems(zone) {
    zone.items?.forEach(d => {
      if (GameController.flags[d.flagKey]) return;
      const item    = this.physics.add.staticSprite(d.x, d.y, d.sprite).setSize(32, 32);
      item.itemData = d;
      item.setDepth(d.y);
      this.itemsGroup.push(item);
    });
    zone.items?.forEach(d => {
      if (GameController.flags[d.flagKey] && d.openSprite) {
        this.add.sprite(d.x, d.y, d.openSprite).setDepth(d.y);
      }
    });
  }

  _spawnFountains(zone) {
    this.fountainsGroup = [];
    zone.fountains?.forEach(fd => {
      const spr      = this.physics.add.staticSprite(fd.x, fd.y, 'fountain_sprite').setSize(36, 20).setOffset(6, 28);
      spr.fountainId = fd.id;
      spr.setDepth(fd.y);
      this.fountainsGroup.push(spr);
      this.add.text(fd.x, fd.y - 44, '💧 ' + fd.label, {
        font: 'bold 11px Arial', fill: '#7dd3fc', stroke: '#0c4a6e', strokeThickness: 3
      }).setOrigin(0.5).setDepth(fd.y + 10);
    });
  }

  update() {
    if (this.player && this.player.body) this.player.setDepth(this.player.y);

    if (GameController.isUIActive()) {
      if (this.player && this.player.body) {
        this.player.setVelocity(0, 0);
        this.player.anims.stop();
        this.player.setTexture(`${this.player.baseKey}_0`);
      }
      return;
    }
    if (this.isCinematic) return;

    const speed       = GameController.getOverworldSpeed();
    const isSprinting = this.shiftKey && this.shiftKey.isDown;
    let effective     = GameController.getEffectiveSpeed(speed, 'protag');
    if (isSprinting) effective *= 1.6;

    let vx = 0, vy = 0;
    if (this.cursors.left.isDown)  vx = -1; else if (this.cursors.right.isDown) vx = 1;
    if (this.cursors.up.isDown)    vy = -1; else if (this.cursors.down.isDown)  vy = 1;

    if (vx !== 0 || vy !== 0) {
      this.target = null;
      this.player.setVelocity(vx * effective, vy * effective);
      this.player.body.velocity.normalize().scale(effective);
      this.player.anims.play(`walk_${this.player.baseKey}`, true);
      this.player.anims.timeScale = isSprinting ? 1.5 : 1.0;
    } else if (this.target) {
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.target.x, this.target.y);
      if (dist > 5) {
        this.physics.moveToObject(this.player, this.target, effective);
        this.player.anims.play(`walk_${this.player.baseKey}`, true);
        this.player.anims.timeScale = isSprinting ? 1.5 : 1.0;
      } else {
        this.player.body.reset(this.target.x, this.target.y);
        this.target = null;
        this.player.anims.stop();
        this.player.setTexture(`${this.player.baseKey}_0`);
      }
    } else {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setTexture(`${this.player.baseKey}_0`);
    }

    if (Phaser.Input.Keyboard.JustDown(this.cursors.space)) {
      if (Date.now() - GameController.lastUIInteractionTime > 300) this._handleInteraction();
    }
  }

  getClosestInteractable(group, maxDist) {
    let closest = null, minD = maxDist;
    group.forEach(obj => {
      if (obj.active === false) return;
      const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, obj.x, obj.y);
      if (d < minD) { closest = obj; minD = d; }
    });
    return closest;
  }

  _handleInteraction() {
    const stopPlayer = () => {
      this.player.body.stop();
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setTexture(`${this.player.baseKey}_0`);
      this.target = null;
    };
    const R = CONFIG.INTERACTION_RADIUS;

    const nearestNPC = this.getClosestInteractable(this.npcsGroup, R);
    if (nearestNPC) {
      stopPlayer();
      if (nearestNPC.isShopkeeper) GameController.showShop(nearestNPC.shopId);
      else GameController.showDialog(nearestNPC.dialogData);
      return;
    }

    const nearestRecruit = this.getClosestInteractable(this.recruitsGroup, Math.max(R, 85));
    if (nearestRecruit) { stopPlayer(); GameController.showRecruitDialog(nearestRecruit.characterKey, this); return; }

    const nearestItem = this.getClosestInteractable(this.itemsGroup, R);
    if (nearestItem) { stopPlayer(); GameController.collectItem(nearestItem.itemData, nearestItem, this); return; }

    const nearestFountain = this.getClosestInteractable(this.fountainsGroup, R);
    if (nearestFountain) { stopPlayer(); GameController.useFountain(nearestFountain.fountainId); return; }
  }
}