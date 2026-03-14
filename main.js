// ================================================================
//  MAIN.JS — punto de entrada del juego
// ================================================================
import Phaser from 'phaser';
import { GameController }   from './src/controller.js';
import { SaveSystem }       from './src/systems/SaveSystem.js';
import { BootScene }        from './src/scenes/BootScene.js';
import { ParkScene }        from './src/scenes/ParkScene.js';
import { BarrioProtaScene } from './src/scenes/BarrioProtaScene.js';
import {
  OverworldScene, InteriorScene, ClubRoomScene, GymScene,
  BarrioScene, TiendaRopaScene, TiendaComidaScene, TiendaEquipScene
} from './src/scenes/ExploreScenes.js';
import { MatchScene }       from './src/scenes/MatchScene.js';

const game = new Phaser.Game({
  type: Phaser.AUTO, width: 800, height: 600,
  backgroundColor: '#000000', parent: 'game-container', pixelArt: true,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  physics: { default: 'arcade', arcade: { gravity: { y: 0 }, debug: false } },
  scene: [
    BootScene,
    BarrioProtaScene,
    OverworldScene, ParkScene, BarrioScene,
    InteriorScene, ClubRoomScene, GymScene,
    TiendaRopaScene, TiendaComidaScene, TiendaEquipScene,
    MatchScene,
  ]
});

GameController.phaserGame = game;

window.addEventListener('load', () => {
  if (SaveSystem.exists()) document.getElementById('btn-load-game')?.classList.remove('hidden');
});

document.getElementById('btn-new-game')?.addEventListener('click', () => {
  GameController.flags = {}; GameController.roster = ['protag'];
  GameController.inadolares = 0; GameController.returnScene = 'BarrioProtaScene';
  // Detener cualquier escena activa antes de arrancar la nueva
  ['ParkScene','OverworldScene','BarrioScene','InteriorScene','ClubRoomScene',
   'GymScene','MatchScene','BarrioProtaScene'].forEach(k => {
    if (game.scene.isActive(k)) game.scene.stop(k);
  });
  game.scene.start('BarrioProtaScene');
  GameController.hideAllUI();
});
document.getElementById('btn-load-game')?.addEventListener('click', () => GameController.loadGame());
document.getElementById('pause-save')?.addEventListener('click',  () => GameController.saveGame());
document.getElementById('pause-close')?.addEventListener('click', () => GameController.togglePauseMenu());
document.querySelectorAll('.pause-tab').forEach(btn => {
  btn.addEventListener('click', () => GameController._renderPauseTab(btn.dataset.tab));
});
document.getElementById('btn-shoot')?.addEventListener('click', () => {
  const scene = game.scene.getScene('MatchScene'); if (scene) scene.triggerShoot();
});
document.getElementById('btn-pass')?.addEventListener('click', () => GameController.triggerPass());
document.getElementById('dialog-btn-close')?.addEventListener('click', () => GameController.closeDialog());
document.getElementById('btn-return-map')?.addEventListener('click', () => GameController.resumeMap());

document.addEventListener('keydown', e => {
  const key = e.code;
  if (key === 'Space' || key === 'Enter') {
    e.preventDefault();
    if (game.scene.isActive('MatchScene') && !GameController.isUIActive()) {
      const ms = game.scene.getScene('MatchScene');
      const sb = document.getElementById('ui-shoot-btn');
      if (sb && !sb.classList.contains('hidden') && ms) ms.triggerShoot();
    } else { GameController.handleActionKey(); }
  }
  if (key === 'KeyX' || key === 'Escape') GameController.togglePauseMenu();
  if (key === 'KeyP' && game.scene.isActive('MatchScene')) GameController.triggerPass();
});