// ================================================================
//  MATCH SCENE — escena del partido de fútbol
// ================================================================
import Phaser from 'phaser';
import { CONFIG }      from '../config.js';
import { ZONES }       from '../data/zones.js';
import { CHARACTERS, CINEMATIC_EFFECTS, CINEMATIC_SHAKE_MOVES } from '../data/characters.js';
import { GameController } from '../controller.js';

// CINEMATIC_GOALIE_ORIGIN: movimientos que se centran en el portero
const CINEMATIC_GOALIE_ORIGIN = ['Mano Divina', 'Escudo Estelar', 'Puño de Acero'];

export class MatchScene extends Phaser.Scene {
  constructor() { super('MatchScene'); }

  create() {
    const W = CONFIG.MATCH_FIELD_W, H = CONFIG.MATCH_FIELD_H;
    this.physics.world.setBounds(0, 0, W, H);
    this.cameras.main.setBounds(0, 0, W, H).setZoom(1.0);
    this.add.tileSprite(W/2, H/2, W, H, 'pitch_grass');

    this.drawPitchLines();
    this.initGoals();
    this.initGoalkeepers();
    this.initEnemies();
    this.initPlayers();

    this.ballPossession  = 'player';
    this.controlledPlayer = this.player;
    this.activeEnemy      = null;
    this.ball = this.add.sprite(this.controlledPlayer.x, this.controlledPlayer.y + CONFIG.BALL_OFFSET_Y, 'ball_sprite').setDepth(5);

    this.looseBallVX  = 0;
    this.looseBallVY  = 0;
    this.globalAiTimer = 0;

    this.physics.add.overlap(this.players, this.enemies, (pl, en) => {
      if (this.ballPossession === 'player'  && pl === this.controlledPlayer) this.triggerDuel(pl, en, 'player');
      else if (this.ballPossession === 'enemy' && en === this.activeEnemy)   this.triggerDuel(pl, en, 'enemy');
    });

    this.cursors  = this.input.keyboard.createCursorKeys();
    this.passKey  = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
    this.target   = null;
    this.input.enabled = true;
    this.input.on('pointerdown', pointer => {
      if (!GameController.isUIActive()) this.target = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY);
    });
    this.cameras.main.startFollow(this.controlledPlayer, true, 0.05, 0.05);

    this.inShootZone      = false;
    this.isPassing        = false;
    this.currentDuelEnemy = null;
    this.cinematicActive  = false;
    this.matchTime        = CONFIG.MATCH_DURATION_SEC;
    this.matchOver        = false;
    this.gkAutoPassTimer  = 0;

    GameController.setHudMode('match');
    const timerEl = GameController.refs.hudTimer;
    if (timerEl) { timerEl.innerText = String(CONFIG.MATCH_DURATION_SEC); timerEl.classList.replace('text-red-500', 'text-yellow-400'); }
    GameController.updateHUD(this.controlledPlayer.role);
  }

  drawPitchLines() {
    const W = CONFIG.MATCH_FIELD_W, H = CONFIG.MATCH_FIELD_H;
    const g = this.add.graphics();
    g.lineStyle(4, 0xffffff, 0.9);
    g.strokeRect(40, 40, W-80, H-80);
    g.beginPath(); g.moveTo(40, H/2); g.lineTo(W-40, H/2); g.strokePath();
    g.strokeCircle(W/2, H/2, 100);
    g.strokeRect(W/2-150, 40,      300, 160);
    g.strokeRect(W/2-150, H-200,   300, 160);
    g.fillStyle(0xffffff); g.fillCircle(W/2, H/2, 6);
  }

  initGoals() {
    const W = CONFIG.MATCH_FIELD_W, H = CONFIG.MATCH_FIELD_H;
    this.add.sprite(W/2, 10,     'goal_sprite').setDepth(2);
    this.add.sprite(W/2, H-10,   'goal_sprite').setAngle(180).setDepth(2);
  }

  initGoalkeepers() {
    const W = CONFIG.MATCH_FIELD_W;
    this.enemyGk = this.physics.add.sprite(W/2, CONFIG.GK_HOME_Y_ENEMY, 'char_protag_gk_0');
    this.enemyGk.setTint(0x7c3aed);
    this.enemyGk.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
    this.enemyGk.setCollideWorldBounds(true);
    this.enemyGk.baseKey    = 'char_protag_gk';
    this.enemyGk.role       = 'enemy';
    this.enemyGk.stunned    = false;
    this.enemyGk.isGk       = true;
    this.enemyGk.homeY      = CONFIG.GK_HOME_Y_ENEMY;
    this.enemyGk.homeMinX   = CONFIG.GK_HOME_MIN_X;
    this.enemyGk.homeMaxX   = CONFIG.GK_HOME_MAX_X;
    this.enemyGk.speed      = CONFIG.GK_SPEED;
    this.enemyGk._patrolDir = 1;

    this.playerGk = this.physics.add.sprite(W/2, CONFIG.GK_HOME_Y_PLAYER, 'char_protag_gk_0');
    this.playerGk.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
    this.playerGk.setCollideWorldBounds(true);
    this.playerGk.baseKey    = 'char_protag_gk';
    this.playerGk.role       = 'protag';
    this.playerGk.stunned    = false;
    this.playerGk.isGk       = true;
    this.playerGk.homeY      = CONFIG.GK_HOME_Y_PLAYER;
    this.playerGk.homeMinX   = CONFIG.GK_HOME_MIN_X;
    this.playerGk.homeMaxX   = CONFIG.GK_HOME_MAX_X;
    this.playerGk.speed      = CONFIG.GK_SPEED;
    this.playerGk._patrolDir = 1;
  }

  initEnemies() {
    this.enemies = this.physics.add.group();
    [[200, 300], [600, 300], [400, 200]].forEach(([ex, ey]) => {
      const e = this.enemies.create(ex, ey, 'char_enemy_0');
      e.baseKey = 'char_enemy';
    });
    const baseSpeed = ZONES[GameController.returnScene]?.enemySpeed ?? 140;
    this.enemies.getChildren().forEach(e => {
      e.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
      e.speed       = baseSpeed + Phaser.Math.Between(-15, 15);
      e.stunned     = false;
      e.role        = 'enemy';
      e.aiTarget    = null;
      e.aiSpeedMult = 1.0;
    });
  }

  initPlayers() {
    this.players = this.physics.add.group();
    this.player  = this.players.create(CONFIG.MATCH_FIELD_W/2, CONFIG.GK_HOME_Y_PLAYER - 100, 'char_protag_0');
    this.player.baseKey = 'char_protag';
    this.player.setCollideWorldBounds(true);
    this.player.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
    this.player.role = 'protag';

    this.teammates = [];
    let rosterKeys = GameController.roster.filter(k => k !== 'protag');
    if (GameController.flags.testMatchStarted && !GameController.flags.testMatchCompleted) {
      rosterKeys = ['teammate', 'defensor', 'winger'];
    }

    const tmPositions = [270, 530, 400, 140, 660];
    rosterKeys.forEach((key, i) => {
      const ch = CHARACTERS[key];
      if (!ch || i >= tmPositions.length) return;
      const tm = this.players.create(tmPositions[i], CONFIG.GK_HOME_Y_PLAYER - 100, ch.sprite + '_0');
      tm.baseKey = ch.sprite;
      tm.setCollideWorldBounds(true);
      tm.body.setSize(CONFIG.PLAYER_BODY_WIDTH, CONFIG.PLAYER_BODY_HEIGHT).setOffset(CONFIG.PLAYER_BODY_OFFSET_X, CONFIG.PLAYER_BODY_OFFSET_Y);
      tm.role = key;
      this.teammates.push(tm);
    });
  }

  update(time, delta) {
    if (this.cinematicActive || this.matchOver || GameController.isUIActive()) return;
    this.updateTimers(delta);
    if (this.matchOver) return;
    if (this.isPassing) { this.ball.rotation += 0.2; return; }
    this.updateInput(delta);
    this.updateAI(delta);
    this.updateBall();
    this.updateAnimations();
  }

  updateTimers(delta) {
    if (this.physics.world.isPaused) return;
    this.matchTime -= delta / 1000;
    const timerEl = GameController.refs.hudTimer;
    if (this.matchTime <= 0) {
      this.matchTime = 0; this.matchOver = true; this.physics.pause();
      if (timerEl) { timerEl.innerText = '0.0'; timerEl.classList.replace('text-yellow-400', 'text-red-500'); }
      GameController.showEndScreen(false, '¡Se acabó el tiempo! En una prueba de acceso, si no marcas, estás fuera.');
      return;
    }
    if (timerEl) {
      timerEl.innerText = this.matchTime.toFixed(1);
      if (this.matchTime <= CONFIG.MATCH_LOW_TIME_THRESHOLD) timerEl.classList.replace('text-yellow-400', 'text-red-500');
      else timerEl.classList.replace('text-red-500', 'text-yellow-400');
    }
  }

  updateInput(delta) {
    const speed = GameController.getEffectiveSpeed(GameController.getMatchSpeed(), this.controlledPlayer.role);
    let vx = 0, vy = 0;
    if (this.cursors.left.isDown)  vx = -1; else if (this.cursors.right.isDown) vx = 1;
    if (this.cursors.up.isDown)    vy = -1; else if (this.cursors.down.isDown)  vy = 1;

    if (vx !== 0 || vy !== 0) {
      this.target = null;
      this.controlledPlayer.setVelocity(vx * speed, vy * speed);
      this.controlledPlayer.body.velocity.normalize().scale(speed);
      GameController.drainPE(this.controlledPlayer.role, CONFIG.PE_DRAIN_MATCH, delta);
    } else if (this.target) {
      if (Phaser.Math.Distance.Between(this.controlledPlayer.x, this.controlledPlayer.y, this.target.x, this.target.y) > 5) {
        this.physics.moveToObject(this.controlledPlayer, this.target, speed);
        GameController.drainPE(this.controlledPlayer.role, CONFIG.PE_DRAIN_MATCH, delta);
      } else {
        this.controlledPlayer.body.reset(this.target.x, this.target.y);
        this.target = null;
        GameController.recoverPE(this.controlledPlayer.role, CONFIG.PE_RECOVER_STAND, delta);
      }
    } else {
      this.controlledPlayer.setVelocity(0, 0);
      GameController.recoverPE(this.controlledPlayer.role, CONFIG.PE_RECOVER_STAND, delta);
    }
  }

  updateAI(delta) {
    this._updateGkAI(delta);
    this.globalAiTimer += delta;
    if (this.globalAiTimer >= 200) {
      this.globalAiTimer = 0;
      if (this.ballPossession === 'player' || this.ballPossession === 'playerGk') this._updateEnemyAI_PlayerPossession();
      else if (this.ballPossession === 'enemy') this._updateEnemyAI_EnemyPossession();
    }
  }

  updateBall() {
    const speed     = GameController.getEffectiveSpeed(GameController.getMatchSpeed(), this.controlledPlayer.role);
    const menuHidden = GameController.refs.uiDynamicMenu.classList.contains('hidden');
    switch (this.ballPossession) {
      case 'player':   this.handlePlayerPossession(speed, menuHidden); break;
      case 'playerGk': this.handlePlayerGkPossession(menuHidden); break;
      case 'enemyGk':  this.handleEnemyGkPossession(); break;
      case 'enemy':    this.handleEnemyPossession(speed); break;
      case 'loose':    this.handleLooseBall(this.game.loop.delta); break;
    }
  }

  updateAnimations() {
    const actors = [this.player, ...this.teammates, ...this.enemies.getChildren(), this.playerGk, this.enemyGk];
    for (let i = 0; i < actors.length; i++) {
      const p = actors[i];
      if (!p || p.stunned) continue;
      if (p.body && p.body.velocity.lengthSq() > 10) p.anims.play(`walk_${p.baseKey}`, true);
      else { p.anims.stop(); p.setTexture(`${p.baseKey}_0`); }
    }
  }

  _moveActiveEnemies() {
    const active = this.enemies.getChildren();
    for (let i = 0; i < active.length; i++) {
      const e = active[i];
      if (!e.stunned && e.aiTarget) this.physics.moveTo(e, e.aiTarget.x, e.aiTarget.y, e.speed * e.aiSpeedMult);
    }
  }

  handlePlayerPossession(speed, menuHidden) {
    this.ball.x = this.controlledPlayer.x + CONFIG.BALL_OFFSET_X;
    this.ball.y = this.controlledPlayer.y + CONFIG.BALL_OFFSET_Y;
    this.ball.rotation += 0.2;

    for (let idx = 0; idx < this.teammates.length; idx++) {
      const tm = this.teammates[idx];
      if (!tm || this.controlledPlayer === tm) continue;
      const tx = this.controlledPlayer.x < CONFIG.MATCH_FIELD_W/2 ? 600 - idx*100 : 200 + idx*100;
      const ty = Math.max(150, this.controlledPlayer.y - 150 - idx*50);
      if (Phaser.Math.Distance.Between(tm.x, tm.y, tx, ty) > 20) this.physics.moveTo(tm, tx, ty, speed * 0.85);
      else tm.setVelocity(0, 0);
    }
    this._moveActiveEnemies();

    const canPass = [this.player, ...this.teammates].filter(Boolean).length > 1;
    if (canPass && menuHidden) GameController.showPassBtn(); else GameController.hidePassBtn();
    if (Phaser.Input.Keyboard.JustDown(this.passKey)) this.executePass();

    if (this.controlledPlayer.y < CONFIG.SHOOT_ZONE_Y && !this.inShootZone) {
      this.inShootZone = true; GameController.showShootBtn();
    } else if (this.controlledPlayer.y >= CONFIG.SHOOT_ZONE_Y && this.inShootZone) {
      this.inShootZone = false; GameController.hideShootBtn();
    }
    if (this.inShootZone && Phaser.Input.Keyboard.JustDown(this.cursors.space) && menuHidden) {
      GameController.triggerMenu('shoot');
    }
  }

  handlePlayerGkPossession(menuHidden) {
    this.ball.x = this.playerGk.x + CONFIG.BALL_OFFSET_X;
    this.ball.y = this.playerGk.y + CONFIG.BALL_OFFSET_Y;
    this.ball.rotation += 0.2;
    GameController.hideShootBtn();
    const fieldPlayers = [this.player, ...this.teammates].filter(Boolean);
    if (fieldPlayers.length > 0 && menuHidden) GameController.showPassBtn(); else GameController.hidePassBtn();
    if (Phaser.Input.Keyboard.JustDown(this.passKey)) { this.gkAutoPassTimer = -1; this._gkPass(); }
    this.gkAutoPassTimer += this.game.loop.delta;
    if (this.gkAutoPassTimer >= CONFIG.GK_AUTO_PASS_PLAYER_MS) this._gkPass();
    this._moveActiveEnemies();
  }

  handleEnemyGkPossession() {
    this.ball.x = this.enemyGk.x + CONFIG.BALL_OFFSET_X;
    this.ball.y = this.enemyGk.y + CONFIG.BALL_OFFSET_Y;
    this.ball.rotation += 0.2;
    GameController.hideShootBtn(); GameController.hidePassBtn();
    this.gkAutoPassTimer += this.game.loop.delta;
    if (this.gkAutoPassTimer >= CONFIG.GK_AUTO_PASS_ENEMY_MS) {
      const fieldEnemies = this.enemies.getChildren().filter(e => !e.stunned);
      if (fieldEnemies.length > 0) {
        fieldEnemies.sort((a, b) => a.y - b.y);
        this.activeEnemy    = fieldEnemies[0];
        this.ballPossession = 'enemy';
        this.inShootZone    = false;
      }
    }
  }

  handleEnemyPossession(speed) {
    if (!this.activeEnemy || this.activeEnemy.stunned) {
      this.activeEnemy = this.enemies.getChildren().find(e => !e.stunned);
      if (!this.activeEnemy) { this.ballPossession = 'loose'; this.looseBallVX = 0; this.looseBallVY = 0; return; }
    }
    this.ball.x = this.activeEnemy.x + CONFIG.BALL_OFFSET_X;
    this.ball.y = this.activeEnemy.y + CONFIG.BALL_OFFSET_Y;
    this.ball.rotation += 0.2;
    GameController.hideShootBtn(); GameController.hidePassBtn();
    this._moveActiveEnemies();
    for (let i = 0; i < this.teammates.length; i++) {
      const tm = this.teammates[i];
      if (tm && this.controlledPlayer !== tm && !tm.stunned) this.physics.moveToObject(tm, this.activeEnemy, speed * 0.9);
    }
    if (!this.activeEnemy.stunned && this.activeEnemy.y > CONFIG.ENEMY_SHOOT_ZONE_Y && !this.inShootZone) {
      this.inShootZone = true; this.triggerEnemyShoot();
    }
  }

  handleLooseBall(delta) {
    GameController.hideShootBtn(); GameController.hidePassBtn();
    this.ball.x += this.looseBallVX * (delta / 1000);
    this.ball.y += this.looseBallVY * (delta / 1000);
    this.ball.rotation += 0.25;

    const friction = Math.pow(CONFIG.LOOSE_BALL_FRICTION_POW, delta / 1000);
    this.looseBallVX *= friction; this.looseBallVY *= friction;

    const FW = CONFIG.MATCH_FIELD_W, FH = CONFIG.MATCH_FIELD_H;
    if (this.ball.x < 45)       { this.looseBallVX =  Math.abs(this.looseBallVX) * 0.7; this.ball.x = 45; }
    if (this.ball.x > FW - 45)  { this.looseBallVX = -Math.abs(this.looseBallVX) * 0.7; this.ball.x = FW - 45; }
    if (this.ball.y < 45)       { this.looseBallVY =  Math.abs(this.looseBallVY) * 0.7; this.ball.y = 45; }
    if (this.ball.y > FH - 45)  { this.looseBallVY = -Math.abs(this.looseBallVY) * 0.7; this.ball.y = FH - 45; }

    const R = CONFIG.LOOSE_BALL_PICKUP_RADIUS;
    if (!this.controlledPlayer.stunned && Phaser.Math.Distance.Between(this.controlledPlayer.x, this.controlledPlayer.y, this.ball.x, this.ball.y) < R) {
      this.ballPossession = 'player'; this.looseBallVX = 0; this.looseBallVY = 0; return;
    }
    if (this.ball.y > FH - CONFIG.GK_ZONE_HEIGHT && !this.playerGk.stunned && Phaser.Math.Distance.Between(this.playerGk.x, this.playerGk.y, this.ball.x, this.ball.y) < R + 20) {
      this.ballPossession = 'playerGk'; this.looseBallVX = 0; this.looseBallVY = 0; this.gkAutoPassTimer = 0; return;
    }
    if (this.ball.y < CONFIG.GK_ZONE_HEIGHT && !this.enemyGk.stunned && Phaser.Math.Distance.Between(this.enemyGk.x, this.enemyGk.y, this.ball.x, this.ball.y) < R + 20) {
      this.ballPossession = 'enemyGk'; this.looseBallVX = 0; this.looseBallVY = 0; this.gkAutoPassTimer = 0; return;
    }
    const active = this.enemies.getChildren();
    for (let i = 0; i < active.length; i++) {
      const e = active[i];
      if (e.stunned) continue;
      if (Phaser.Math.Distance.Between(e.x, e.y, this.ball.x, this.ball.y) < R) {
        this.ballPossession = 'enemy'; this.activeEnemy = e; this.inShootZone = false;
        this.looseBallVX = 0; this.looseBallVY = 0; return;
      }
      this.physics.moveToObject(e, this.ball, e.speed * 0.85);
    }
  }

  _updateGkAI(delta) {
    if (this.ballPossession !== 'playerGk') {
      if (this.ball.y > CONFIG.MATCH_FIELD_H - CONFIG.GK_ZONE_HEIGHT && this.ballPossession === 'loose') this.physics.moveToObject(this.playerGk, this.ball, this.playerGk.speed);
      else this._gkPatrol(this.playerGk);
    } else {
      this.playerGk.setVelocity(0, 0);
    }
    if (this.ballPossession !== 'enemyGk') {
      if (this.ball.y < CONFIG.GK_ZONE_HEIGHT && this.ballPossession === 'loose') this.physics.moveToObject(this.enemyGk, this.ball, this.enemyGk.speed);
      else this._gkPatrol(this.enemyGk);
    } else {
      this.enemyGk.setVelocity(0, 0);
    }
  }

  _gkPatrol(gk) {
    const targetX = gk._patrolDir > 0 ? gk.homeMaxX : gk.homeMinX;
    if (Math.abs(gk.x - targetX) < 5) gk._patrolDir *= -1;
    const vx = gk._patrolDir * gk.speed * 0.7;
    const vy = Math.abs(gk.y - gk.homeY) > 4 ? (gk.homeY > gk.y ? 1 : -1) * gk.speed * 0.8 : 0;
    gk.setVelocity(vx, vy);
  }

  _gkPass() {
    if (this.ballPossession !== 'playerGk') return;
    const fieldPlayers = [this.player, ...this.teammates].filter(p => p && !p.stunned);
    if (fieldPlayers.length === 0) {
      this.ballPossession = 'player'; this.controlledPlayer = this.player;
      this.ball.x = this.player.x + CONFIG.BALL_OFFSET_X; this.ball.y = this.player.y + CONFIG.BALL_OFFSET_Y;
      GameController.hidePassBtn(); return;
    }
    fieldPlayers.sort((a, b) =>
      Phaser.Math.Distance.Between(a.x, a.y, this.playerGk.x, this.playerGk.y) -
      Phaser.Math.Distance.Between(b.x, b.y, this.playerGk.x, this.playerGk.y)
    );
    const target   = fieldPlayers[0];
    this.isPassing = true; this.input.enabled = false; GameController.hidePassBtn();
    this.tweens.add({
      targets: this.ball, x: target.x + CONFIG.BALL_OFFSET_X, y: target.y + CONFIG.BALL_OFFSET_Y, duration: 380, ease: 'Power2',
      onComplete: () => {
        this.ballPossession   = 'player'; this.controlledPlayer = target;
        this.cameras.main.startFollow(target, true, 0.08, 0.08);
        GameController.updateHUD(target.role);
        this.isPassing = false; this.input.enabled = true;
      }
    });
  }

  _updateEnemyAI_PlayerPossession() {
    const target    = this.ballPossession === 'playerGk' ? this.playerGk : this.controlledPlayer;
    const ptRatio   = (GameController.stats[target.role]?.pt ?? 99) / (GameController.stats[target.role]?.maxPt ?? 99);
    const pressBoost = ptRatio < 0.25 ? 1.4 : 1.0;
    const active    = this.enemies.getChildren().filter(e => !e.stunned);
    if (active.length === 0) return;

    active.sort((a, b) =>
      Phaser.Math.Distance.Between(a.x, a.y, target.x, target.y) -
      Phaser.Math.Distance.Between(b.x, b.y, target.x, target.y)
    );
    active[0].aiTarget    = { x: target.x, y: target.y };
    active[0].aiSpeedMult = 1.25 * pressBoost;

    if (active[1]) {
      const s = active[1];
      if (this.teammates.length > 0) {
        let closest = this.teammates[0], minD = Infinity;
        for (let i = 0; i < this.teammates.length; i++) {
          const tm = this.teammates[i]; if (tm.stunned) continue;
          const d = Phaser.Math.Distance.Between(s.x, s.y, tm.x, tm.y);
          if (d < minD) { minD = d; closest = tm; }
        }
        s.aiTarget = { x: closest.x, y: closest.y };
      } else {
        const fx = active[0].x < target.x ? target.x + 100 : target.x - 100;
        s.aiTarget = { x: fx, y: target.y + 30 };
      }
      s.aiSpeedMult = 1.05;
    }
    if (active[2]) {
      const inAtk = target.y < CONFIG.SHOOT_ZONE_Y + 30;
      active[2].aiTarget    = inAtk ? { x: target.x, y: target.y + 80 } : { x: CONFIG.MATCH_FIELD_W/2, y: 330 };
      active[2].aiSpeedMult = 0.75;
    }
  }

  _updateEnemyAI_EnemyPossession() {
    const active = this.enemies.getChildren();
    for (let i = 0; i < active.length; i++) {
      const e = active[i]; if (e.stunned) continue;
      if (e === this.activeEnemy) {
        e.aiTarget = { x: CONFIG.MATCH_FIELD_W/2, y: CONFIG.MATCH_FIELD_H - 50 }; e.aiSpeedMult = 1.3;
      } else {
        e.aiTarget = { x: e.x, y: Math.min(CONFIG.MATCH_FIELD_H - 50, e.y + 60) }; e.aiSpeedMult = 0.85;
      }
    }
  }

  executePass() {
    const allFieldPlayers = [this.player, ...this.teammates].filter(Boolean);
    if (allFieldPlayers.length < 2 || this.isPassing || this.ballPossession !== 'player') return;

    const dirX = (this.cursors.right.isDown ? 1 : 0) - (this.cursors.left.isDown ? 1 : 0);
    const dirY = (this.cursors.down.isDown  ? 1 : 0) - (this.cursors.up.isDown   ? 1 : 0);
    const dir  = new Phaser.Math.Vector2(dirX || 0, dirY || -1).normalize();

    let bestScore = -Infinity, best = null;
    for (let i = 0; i < allFieldPlayers.length; i++) {
      const tm = allFieldPlayers[i]; if (tm === this.controlledPlayer) continue;
      const dx = tm.x - this.controlledPlayer.x, dy = tm.y - this.controlledPlayer.y;
      const dist = Math.sqrt(dx*dx + dy*dy); if (dist < 5) continue;
      const dot  = dir.dot(new Phaser.Math.Vector2(dx, dy).normalize());
      const score = dot - (dist * 0.0008);
      if (score > bestScore) { bestScore = score; best = tm; }
    }
    if (!best) best = allFieldPlayers[(allFieldPlayers.indexOf(this.controlledPlayer) + 1) % allFieldPlayers.length];

    this.isPassing = true; this.input.enabled = false;
    this.controlledPlayer.setVelocity(0, 0); this.target = null; GameController.hidePassBtn();

    this.tweens.add({
      targets: this.ball, x: best.x + CONFIG.BALL_OFFSET_X, y: best.y + CONFIG.BALL_OFFSET_Y, duration: 350, ease: 'Power2',
      onComplete: () => {
        this.controlledPlayer = best;
        this.cameras.main.startFollow(this.controlledPlayer, true, 0.08, 0.08);
        GameController.updateHUD(this.controlledPlayer.role);
        this.isPassing = false; this.input.enabled = true;
      }
    });
  }

  triggerShoot() {
    if (this.inShootZone && this.ballPossession === 'player' && !GameController.isUIActive()) {
      GameController.triggerMenu('shoot');
    }
  }

  triggerDuel(pl, en, attackerIs) {
    if (en.stunned || pl.stunned || this.cinematicActive) return;
    this.physics.pause(); this.target = null; this.input.enabled = false;
    this.currentDuelEnemy = en; GameController.hidePassBtn();
    if (attackerIs === 'player') GameController.triggerMenu('duel_attack');
    else GameController.triggerMenu('duel_defend');
  }

  resolveDuel(playerKeepsBall) {
    if (this.currentDuelEnemy) {
      const loser = playerKeepsBall ? this.currentDuelEnemy : this.controlledPlayer;
      loser.stunned = true; loser.setTint(0x64748b); loser.anims.stop();
      loser.setTexture(`${loser.baseKey}_0`); loser.setVelocity(0, 0);
      if (loser.aiTarget !== undefined) loser.aiTarget = null;
      this.tweens.add({ targets: loser, y: loser.y + (playerKeepsBall ? 40 : -40), duration: 300, ease: 'Power2' });
      this.time.delayedCall(CONFIG.DUEL_STUN_MS, () => { if (loser.active) { loser.stunned = false; loser.clearTint(); } });
    }
    if (playerKeepsBall) {
      this.ballPossession = 'player'; this.currentDuelEnemy = null;
      this.input.enabled = true; this.physics.resume();
    } else {
      this.ballPossession = 'loose';
      const angle = Phaser.Math.Between(0, 360), bspeed = Phaser.Math.Between(120, 220);
      this.looseBallVX = Math.cos(Phaser.Math.DegToRad(angle)) * bspeed;
      this.looseBallVY = Math.sin(Phaser.Math.DegToRad(angle)) * bspeed;
      this.inShootZone = false;

      const stunned   = this.controlledPlayer;
      const available = [this.player, ...this.teammates].filter(p => p && p !== stunned && !p.stunned);
      if (available.length > 0) {
        available.sort((a, b) =>
          Phaser.Math.Distance.Between(a.x, a.y, this.ball.x, this.ball.y) -
          Phaser.Math.Distance.Between(b.x, b.y, this.ball.x, this.ball.y)
        );
        this.controlledPlayer = available[0];
        this.cameras.main.startFollow(this.controlledPlayer, true, 0.08, 0.08);
        GameController.updateHUD(this.controlledPlayer.role);
        this.currentDuelEnemy = null; this.input.enabled = true; this.physics.resume();
      } else {
        this.input.enabled = false;
        this.time.delayedCall(CONFIG.DUEL_STUN_MS, () => {
          if (stunned.active) { stunned.stunned = false; stunned.clearTint(); }
          this.controlledPlayer = stunned;
          this.cameras.main.startFollow(this.controlledPlayer, true, 0.08, 0.08);
          GameController.updateHUD(this.controlledPlayer.role);
          this.input.enabled = true;
        });
        this.currentDuelEnemy = null; this.physics.resume();
      }
    }
  }

  triggerEnemyShoot() {
    this.physics.pause(); this.controlledPlayer.setVelocity(0, 0);
    this.target = null; this.input.enabled = false;
    GameController.triggerMenu('defend_goal');
  }

  resolveSave() {
    this.activeEnemy = null; this.inShootZone = false;
    this.playerGk.x = CONFIG.MATCH_FIELD_W / 2;
    this.playerGk.y = CONFIG.GK_HOME_Y_PLAYER;
    this.ball.x = this.playerGk.x + CONFIG.BALL_OFFSET_X;
    this.ball.y = this.playerGk.y + CONFIG.BALL_OFFSET_Y;
    this.ballPossession  = 'playerGk';
    this.gkAutoPassTimer = 0;
    const active = this.enemies.getChildren();
    for (let i = 0; i < active.length; i++) {
      const e = active[i];
      e.x = 200 + i * 200; e.y = 300; e.setVelocity(0, 0);
      e.aiTarget = null; e.stunned = true; e.anims.stop(); e.setTexture(`${e.baseKey}_0`);
    }
    this.time.delayedCall(2000, () => { this.enemies.getChildren().forEach(e => e.stunned = false); });
    this.input.enabled = true; this.physics.resume();
  }

  resolveFailedShoot() {
    this.inShootZone = false;
    const gkCatches = Math.random() < CONFIG.LOOSE_BALL_GK_CATCH_RATE;
    if (gkCatches) {
      this.enemyGk.x = Phaser.Math.Clamp(this.ball.x, this.enemyGk.homeMinX, this.enemyGk.homeMaxX);
      this.enemyGk.y = this.enemyGk.homeY;
      this.ball.x    = this.enemyGk.x + CONFIG.BALL_OFFSET_X;
      this.ball.y    = this.enemyGk.y + CONFIG.BALL_OFFSET_Y;
      this.ballPossession  = 'enemyGk';
      this.gkAutoPassTimer = 0;
    } else {
      this.ballPossession = 'loose';
      const clearAngle = Phaser.Math.Between(120, 240), clearSpeed = Phaser.Math.Between(200, 320);
      this.looseBallVX = Math.cos(Phaser.Math.DegToRad(clearAngle)) * clearSpeed;
      this.looseBallVY = Math.sin(Phaser.Math.DegToRad(clearAngle)) * clearSpeed;
      this.ball.x = this.enemyGk.x + Phaser.Math.Between(-50, 50);
      this.ball.y = CONFIG.GK_HOME_Y_ENEMY + 65;
    }
    this.input.enabled = true; this.physics.resume();
  }

  playCinematic(moveName) {
    this.cinematicActive  = true;
    const goalieOrigin    = CINEMATIC_GOALIE_ORIGIN?.includes(moveName);
    const origin          = goalieOrigin ? this.playerGk : this.controlledPlayer;
    this.cameras.main.zoomTo(2, 500, 'Sine.easeInOut');
    this.cameras.main.pan(origin.x, origin.y, 500, 'Sine.easeInOut');

    const cfg        = CINEMATIC_EFFECTS?.[moveName];
    const color      = cfg?.color || 0xffffff;
    const scaleStart = cfg?.scaleStart ?? 1.0;
    const life       = cfg?.life ?? 500;

    if (cfg?.useHand) {
      const hand = this.add.sprite(origin.x, origin.y - 30, 'hand_sprite').setAlpha(0).setDepth(20);
      this.tweens.add({ targets: hand, alpha: 1, y: origin.y - 60, duration: 500, yoyo: true, hold: 500 });
    }

    const emitter = this.add.particles(origin.x, origin.y, 'particle_base', {
      speed: { min: 100, max: 400 }, angle: { min: 0, max: 360 },
      scale: { start: scaleStart, end: 0 }, tint: color, blendMode: 'ADD', lifespan: life, gravityY: 0
    }).setDepth(15);

    if (CINEMATIC_SHAKE_MOVES?.includes(moveName)) this.cameras.main.shake(1200, 0.02);

    this.time.delayedCall(1800, () => {
      emitter.destroy();
      this.cameras.main.zoomTo(1, 200, 'Sine.easeInOut');
      this.cameras.main.startFollow(this.controlledPlayer, true, 0.08, 0.08);
      this.cinematicActive = false;
    });
  }
}