// ================================================================
//  AUDIO SYSTEM — gestión de música y efectos de sonido
//
//  Uso:
//    AudioSystem.init(phaserScene)   ← llamar en BootScene
//    AudioSystem.playMusic('town')   ← cambia música con fade
//    AudioSystem.playSfx('confirm')  ← efecto puntual
//    AudioSystem.setVolume(0.8)
//
//  Los tracks se definen en TRACKS abajo.
//  Para añadir un track: pon el MP3 en assets/audio/music/
//  y añade la entrada aquí.
// ================================================================
export const AudioSystem = {
  _scene:   null,
  _current: null,  // key del track actual
  _music:   null,  // instancia de Phaser Sound
  _vol:     0.6,

  // Mapa de tracks: key → archivo en assets/audio/music/
  TRACKS: {
    // title:     'title_theme.mp3',
    // campus:    'campus_theme.mp3',
    // park:      'park_theme.mp3',
    // barrio:    'barrio_theme.mp3',
    // interior:  'interior_theme.mp3',
    // gym:       'gym_theme.mp3',
    // match:     'match_theme.mp3',
    // victory:   'victory_fanfare.mp3',
    // defeat:    'defeat_theme.mp3',
  },

  // Mapa de zona → track (para cambio automático al entrar)
  ZONE_MUSIC: {
    // OverworldScene:  'campus',
    // ParkScene:       'park',
    // BarrioScene:     'barrio',
    // InteriorScene:   'interior',
    // GymScene:        'gym',
    // MatchScene:      'match',
  },

  // SFX disponibles (assets/audio/sfx/)
  SFX: {
    // confirm:   'confirm.mp3',
    // cancel:    'cancel.mp3',
    // step:      'step.mp3',
    // chest:     'chest_open.mp3',
    // levelup:   'levelup.mp3',
  },

  init(scene) {
    this._scene = scene;
  },

  playMusic(key, loop = true) {
    if (!this._scene || this._current === key) return;
    if (this._music) {
      this._music.stop();
      this._music.destroy();
    }
    const track = this.TRACKS[key];
    if (!track) return;
    this._current = key;
    this._music = this._scene.sound.add(key, { loop, volume: this._vol });
    this._music.play();
  },

  stopMusic() {
    if (this._music) { this._music.stop(); }
    this._current = null;
  },

  playSfx(key) {
    if (!this._scene || !this.SFX[key]) return;
    this._scene.sound.play(key, { volume: this._vol * 1.2 });
  },

  setVolume(v) {
    this._vol = Math.max(0, Math.min(1, v));
    if (this._music) this._music.setVolume(this._vol);
  },

  onZoneEnter(sceneKey) {
    const track = this.ZONE_MUSIC[sceneKey];
    if (track) this.playMusic(track);
  }
};