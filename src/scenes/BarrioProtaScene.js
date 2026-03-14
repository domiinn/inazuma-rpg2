import Phaser from 'phaser';
import { GameController } from '../controller.js';
import { CONFIG } from '../config.js';

export class BarrioProtaScene extends Phaser.Scene {
  constructor() { super('BarrioProtaScene'); }

  init(data) {
    this.spawnX = data?.spawnX ?? 640;
    this.spawnY = data?.spawnY ?? 20;
  }

  create() {
    const map   = this.make.tilemap({ key: 'map_barrio_prota' });
    const tiles = map.addTilesetImage('interior moderno', 'tileset_barrio');

    // Capa 1 (suelo) — sin colisión
    const layer1 = map.createLayer('Capa de patrones 1', tiles, 0, 0);
    // Capa 2 (objetos encima) — con colisión
    const layer2 = map.createLayer('Capa de patrones 2', tiles, 0, 0);

    const mapW = map.widthInPixels;   // 80 * 16 = 1280
    const mapH = map.heightInPixels;  // 60 * 16 = 960

    this.physics.world.setBounds(0, 0, mapW, mapH);
    this.cameras.main.setBounds(0, 0, mapW, mapH).setZoom(2.0);
    this.cameras.main.fadeIn(280, 0, 0, 0);

    GameController.updateZoneLabel('Barrio del Protagonista');
    GameController.returnScene = 'BarrioProtaScene';

    // Jugador
    this.player = this.physics.add.sprite(this.spawnX, this.spawnY, 'char_protag_0');
    this.player.baseKey = 'char_protag';
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT)
                    .setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
    this.player.setDepth(999);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    // Colisión con capa 2
    layer2.setCollisionByExclusion([-1]);
    this.physics.add.collider(this.player, layer2);

    layer1.setDepth(0);
    layer2.setDepth(1);

    // ── Salida norte → Parque Urbano ─────────────────────────────
    // El mapa mide 960px de alto. La salida está en el borde sur (y≈950)
    // porque en el Tiled el barrio está debajo del parque.
    // El jugador sale por el borde sur del barrio y llega al borde sur del parque.
    const exitNorth = this.add.zone(640, 8, 500, 16).setOrigin(0.5, 0);
    this.physics.add.existing(exitNorth, true);
    this.physics.add.overlap(this.player, exitNorth, () => {
      this.scene.start('ParkScene', { spawnX: 600, spawnY: 940 });
    });

    // Controles
    this.cursors  = this.input.keyboard.createCursorKeys();
    this.shiftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);

    GameController.setHudMode('hidden');
  }

  update() {
    if (!this.player?.body) return;
    this.player.setDepth(this.player.y + 100);

    if (GameController.isUIActive()) {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setTexture(`${this.player.baseKey}_0`);
      return;
    }

    const speed     = 160;
    const effective = this.shiftKey?.isDown ? speed * 1.6 : speed;

    let vx = 0, vy = 0;
    if (this.cursors.left.isDown)       vx = -1;
    else if (this.cursors.right.isDown) vx =  1;
    if (this.cursors.up.isDown)         vy = -1;
    else if (this.cursors.down.isDown)  vy =  1;

    if (vx !== 0 || vy !== 0) {
      this.player.setVelocity(vx * effective, vy * effective);
      this.player.body.velocity.normalize().scale(effective);
      this.player.anims.play(`walk_${this.player.baseKey}`, true);
    } else {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setTexture(`${this.player.baseKey}_0`);
    }
  }
}