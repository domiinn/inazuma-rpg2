// ParkScene.js
import { BaseExploreScene } from './BaseExploreScene.js';
import { GameController } from '../controller.js';

export class ParkScene extends BaseExploreScene {
  constructor() { super('ParkScene', 'ParkScene'); }

  buildMap() {
    super.buildMap();
    // Campo de tierra — centro-sur del parque
    const fx = 600, fy = 600, fw = 800, fh = 500;
    this.add.tileSprite(fx, fy, fw, fh, 'dirt_field').setDepth(1);

    const g = this.add.graphics().setDepth(2);
    g.lineStyle(4, 0xffffff, 0.9);
    g.strokeRect(fx - fw/2 + 20, fy - fh/2 + 20, fw - 40, fh - 40);
    g.moveTo(fx - fw/2 + 20, fy); g.lineTo(fx + fw/2 - 20, fy); g.strokePath();
    g.strokeCircle(fx, fy, 60);
    g.strokeRect(fx - 120, fy + fh/2 - 100, 240, 80);
    g.strokeRect(fx - 120, fy - fh/2 + 20,  240, 80);
    g.fillStyle(0xffffff); g.fillCircle(fx, fy, 5);
    g.lineStyle(8, 0xc2a050, 0.4);
    g.strokeRect(fx - fw/2, fy - fh/2, fw, fh);

    this.goals = this.physics.add.staticGroup();
    const gT = this.goals.create(fx, fy - fh/2 + 20, 'goal_sprite').setDepth(fy - fh/2 + 20);
    gT.body.setSize(240, 20).setOffset(0, 20);
    const gB = this.goals.create(fx, fy + fh/2 - 20, 'goal_sprite').setAngle(180).setDepth(fy + fh/2 - 20);
    gB.body.setSize(240, 20).setOffset(0, 40);
    this._envColliders.push(this.goals);
  }

  afterCreate() {
    if (!GameController.flags.hasSeenIntro) {
      this.isCinematic = true;
      this.player.x = 980; this.player.y = 660;
      this.physics.moveTo(this.player, 980, 600, 100);
      this.player.anims.play(`walk_${this.player.baseKey}`, true);
      const timer = this.time.addEvent({
        delay: 16, loop: true,
        callback: () => {
          if (this.player.y <= 600) {
            this.player.body.stop(); this.player.setVelocity(0, 0);
            this.player.anims.stop(); this.player.setTexture(`${this.player.baseKey}_0`);
            timer.remove();
            GameController.showDialog({
              isChallenger: false, title: 'Pensamiento de Luc',
              text: 'He llegado... La ciudad deportiva de la Academia Élite. Mi nivel en mi antiguo equipo era bueno, pero aquí es donde se forjan los profesionales. ¡A darlo todo!',
              emoji: '⚽', bgClass: 'bg-blue-600', titleClass: 'text-blue-200'
            });
          }
        }
      });
    }
  }
}