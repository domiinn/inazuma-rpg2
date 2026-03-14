// ================================================================
//  GAME CONTROLLER — estado global y lógica de la UI HTML
//
//  No hereda de Phaser. Es un objeto JS puro que:
//  - guarda el estado del juego (roster, flags, stats, inadolares)
//  - controla los elementos HTML del UI layer
//  - coordina escenas de Phaser mediante phaserGame.scene
//
//  Imports de datos — añade aquí si necesitas más módulos
// ================================================================
import { CONFIG }   from './config.js';
import { CHARACTERS, MENU_TITLES, ACTION_MSGS, CINEMATIC_EFFECTS, CINEMATIC_SHAKE_MOVES } from './data/characters.js';
import { ITEMS, SHOPS } from './data/shops.js';
import { ZONES }    from './data/zones.js';
import { PORTRAITS, PORTRAIT_TITLE_MAP } from './portraits.js';

export const GameController = {

  // ── Estado serializable (se guarda/carga) ──────────────────────
  roster:      ['protag'],
  flags:       {},
  stats:       {},
  inadolares:  0,
  returnScene: 'ParkScene',

  // ── Estado efímero ─────────────────────────────────────────────
  phaserGame:              null,
  isMenuOpen:              false,
  pausedScene:             null,
  pendingRecruitKey:       null,
  pendingRecruitScene:     null,
  lastUIDisplayTime:       0,
  lastUIInteractionTime:   0,
  typewriterTimer:         null,
  isTyping:                false,
  fullDialogText:          '',
  _refs:                   null,

  // ── Referencias DOM (lazy, cacheadas) ─────────────────────────
  get refs() {
    if (!this._refs) {
      this._refs = {
        uiStart:          document.getElementById('ui-start'),
        uiHud:            document.getElementById('hud'),
        uiDialog:         document.getElementById('ui-dialog'),
        uiDynamicMenu:    document.getElementById('ui-dynamic-menu'),
        uiShootBtn:       document.getElementById('ui-shoot-btn'),
        uiPassBtn:        document.getElementById('ui-pass-btn'),
        uiAction:         document.getElementById('ui-action'),
        uiResult:         document.getElementById('ui-result'),
        uiEnd:            document.getElementById('ui-end'),
        uiPauseMenu:      document.getElementById('ui-pause-menu'),
        ptBar:            document.getElementById('pt-bar'),
        ptText:           document.getElementById('pt-text'),
        peBar:            document.getElementById('pe-bar'),
        peText:           document.getElementById('pe-text'),
        hudZone:          document.getElementById('hud-zone'),
        hudInadolares:    document.getElementById('hud-inadolares'),
        hudTimer:         document.getElementById('hud-timer'),
        ptRole:           document.getElementById('pt-role'),
        dialogTitle:      document.getElementById('dialog-title'),
        dialogText:       document.getElementById('dialog-text'),
        dialogEmoji:      document.getElementById('dialog-emoji'),
        dialogEmojiBg:    document.getElementById('dialog-emoji-bg'),
        dialogPortrait:   document.getElementById('dialog-portrait'),
        dialogBtnAccept:  document.getElementById('dialog-btn-accept'),
        dialogBtnRecruit: document.getElementById('dialog-btn-recruit'),
        dialogBtnClose:   document.getElementById('dialog-btn-close'),
        dynMenuTitle:     document.getElementById('dyn-menu-title'),
        dynMenuButtons:   document.getElementById('dyn-menu-buttons'),
        actionBanner:     document.getElementById('action-banner'),
        actionText:       document.getElementById('action-text'),
        actionFlash:      document.getElementById('action-flash'),
        resultText:       document.getElementById('result-text'),
        endTitle:         document.getElementById('end-title'),
        endDesc:          document.getElementById('end-desc'),
        endReward:        document.getElementById('end-reward'),
        pauseZoneName:    document.getElementById('pause-zone-name'),
        pauseContent:     document.getElementById('pause-content'),
        pauseSave:        document.getElementById('pause-save'),
        pauseClose:       document.getElementById('pause-close'),
      };
    }
    return this._refs;
  },

  // ── HUD ────────────────────────────────────────────────────────
  setHudMode(mode) {
    const hud   = this.refs.uiHud;
    const left  = document.getElementById('hud-left');
    const right = document.getElementById('hud-right');
    const timer = this.refs.hudTimer;
    hud.className = 'absolute top-0 w-full text-white p-3 flex justify-between items-center interactive transition-all duration-300';
    left.classList.remove('hidden');
    right.classList.remove('hidden');
    timer.classList.add('hidden');

    if (mode === 'hidden') {
      hud.classList.add('hidden');
    } else if (mode === 'menu') {
      hud.classList.add('bg-slate-800', 'border-b-4', 'border-slate-700', 'shadow-lg', 'rounded-b-xl', 'z-[70]');
    } else if (mode === 'match') {
      hud.classList.add('z-20');
      left.classList.add('hidden');
      timer.classList.remove('hidden');
    }
  },

  updateHUD(role) {
    const ch = CHARACTERS[role];
    const st = this.stats[role];
    if (!ch || !st) return;
    const r = this.refs;
    r.ptRole.innerText = ch.hudLabel;

    const ptPct = st.pt / st.maxPt;
    r.ptBar.style.width = `${ptPct * 100}%`;
    r.ptText.innerText  = `${Math.ceil(st.pt)}/${st.maxPt}`;

    if (ptPct <= 0.25)     r.ptBar.className = 'h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300 anim-pulse';
    else if (ptPct <= 0.5) r.ptBar.className = 'h-full bg-gradient-to-r from-orange-500 to-yellow-400 transition-all duration-300';
    else                   r.ptBar.className = `h-full ${ch.barClass} transition-all duration-300`;

    if (r.peBar && r.peText && st.maxPe) {
      const pePct = st.pe / st.maxPe;
      r.peBar.style.width = `${pePct * 100}%`;
      r.peText.innerText  = `${Math.ceil(st.pe)}/${st.maxPe}`;
      if (pePct <= 0.30)      r.peBar.className = 'h-full bg-gradient-to-r from-red-500 to-orange-400 transition-all duration-150 anim-pulse';
      else if (pePct <= 0.55) r.peBar.className = 'h-full bg-gradient-to-r from-yellow-400 to-lime-400 transition-all duration-150';
      else                    r.peBar.className = 'h-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-150';
    }
  },

  updateInadolaresHUD() { if (this.refs.hudInadolares) this.refs.hudInadolares.innerText = `${this.inadolares}`; },
  earnInadolares(amount) { this.inadolares += amount; this.updateInadolaresHUD(); },
  updateZoneLabel(zoneName) { if (this.refs.hudZone) this.refs.hudZone.innerText = zoneName || ''; },

  updatePT(cost, role) {
    if (this.stats[role]) { this.stats[role].pt = Math.max(0, this.stats[role].pt - cost); this.updateHUD(role); }
  },

  // ── Estadísticas de personaje ──────────────────────────────────
  ensureCharacterStats(key) {
    const ch = CHARACTERS[key];
    if (!ch) return;
    const maxPe   = (ch.baseStats?.resistencia ?? CONFIG.DEFAULT_RESISTANCE) * 2;
    const bonusPt = this.flags.hasNotes ? 20 : 0;
    if (!this.stats[key]) {
      this.stats[key] = { pt: ch.pt + bonusPt, maxPt: ch.maxPt + bonusPt, pe: maxPe, maxPe };
    }
  },

  initStats() {
    this.stats = {};
    Object.keys(CHARACTERS).forEach(key => this.ensureCharacterStats(key));
  },

  // ── Velocidad y bonus ──────────────────────────────────────────
  getOverworldSpeed() {
    let s = this.flags.hasBoots ? CONFIG.OVERWORLD_SPEED_BOOTS : CONFIG.OVERWORLD_SPEED_BASE;
    if (this.flags.hasTobilleras) s = Math.round(s * 1.15);
    return s;
  },
  getMatchSpeed() { return this.flags.hasBoots ? CONFIG.MATCH_SPEED_BOOTS : CONFIG.MATCH_SPEED_BASE; },

  getMoveBonus(menuType) {
    let b = 0;
    if (this.flags.hasArmband)   b += 0.05;
    if (this.flags.hasCinta)     b += 0.04;
    if (this.flags.hasMunequera && (menuType === 'duel_attack' || menuType === 'duel_defend')) b += 0.08;
    if (this.flags.hasGuantes   && menuType === 'defend_goal') b += 0.15;
    return b;
  },

  getStaminaFactor(role) {
    const st = this.stats[role];
    if (!st || !st.maxPe) return 1;
    return Math.max(0.30, st.pe / st.maxPe);
  },

  getEffectiveSpeed(baseSpeed, role) {
    const ch        = CHARACTERS[role];
    const velStat   = ch?.baseStats?.velocidad ?? 75;
    const velFactor = 0.70 + 0.30 * (velStat / 100);
    return Math.round(baseSpeed * this.getStaminaFactor(role) * velFactor);
  },

  getStatMod(role, statName) {
    const ch  = CHARACTERS[role];
    const val = ch?.baseStats?.[statName] ?? 75;
    return 0.60 + 0.40 * (val / 100);
  },

  getEffectiveRate(baseRate, role, statName, menuType) {
    const staminaMod = 0.60 + 0.40 * this.getStaminaFactor(role);
    const statMod    = this.getStatMod(role, statName);
    return Math.min(0.97, baseRate * statMod * staminaMod + this.getMoveBonus(menuType));
  },

  drainPE(role, amt, delta) {
    const st = this.stats[role];
    if (!st) return;
    st.pe = Math.max(0, st.pe - amt * (delta / 1000));
    this.updateHUD(role);
  },

  recoverPE(role, amt, delta) {
    const st = this.stats[role];
    if (!st) return;
    st.pe = Math.min(st.maxPe, st.pe + amt * (delta / 1000));
    this.updateHUD(role);
  },

  // ── Fuente ─────────────────────────────────────────────────────
  useFountain() {
    const cost = CONFIG.FOUNTAIN_COST;
    if (this.inadolares < cost) {
      this.showDialog({ isChallenger: false, title: '💧 Fuente', text: `Necesitas ${cost} Puntos de Mérito (★). Tienes ${this.inadolares}.`, emoji: '💧', bgClass: 'bg-slate-700', titleClass: 'text-slate-300' });
      return;
    }
    if (this.roster.every(k => this.stats[k] && this.stats[k].pt >= this.stats[k].maxPt && this.stats[k].pe >= this.stats[k].maxPe)) {
      this.showDialog({ isChallenger: false, title: '💧 Fuente', text: 'El equipo ya está al máximo de energía.', emoji: '💧', bgClass: 'bg-slate-700', titleClass: 'text-slate-300' });
      return;
    }
    this.inadolares -= cost;
    this.roster.forEach(key => {
      if (this.stats[key]) { this.stats[key].pt = this.stats[key].maxPt; this.stats[key].pe = this.stats[key].maxPe; }
    });
    this.updateHUD('protag');
    this.updateInadolaresHUD();
    this.showDialog({ isChallenger: false, title: '💧 Fuente', text: `¡PT y PE al máximo! Coste: ${cost} ★. Te quedan ${this.inadolares} ★.`, emoji: '💧', bgClass: 'bg-cyan-800', titleClass: 'text-cyan-300' });
  },

  // ── Flujo de juego ─────────────────────────────────────────────
  isUIActive() {
    const r = this.refs;
    if (!r) return false;
    return !r.uiDialog.classList.contains('hidden') ||
           !r.uiDynamicMenu.classList.contains('hidden') ||
           !r.uiEnd.classList.contains('hidden') ||
           !r.uiPauseMenu.classList.contains('hidden') ||
           !r.uiStart.classList.contains('hidden');
  },

  hideAllUI() {
    [this.refs.uiStart, this.refs.uiDialog, this.refs.uiDynamicMenu,
     this.refs.uiShootBtn, this.refs.uiPassBtn, this.refs.uiAction,
     this.refs.uiResult, this.refs.uiEnd].forEach(el => el?.classList.add('hidden'));
    if (document.activeElement && document.activeElement.tagName !== 'BODY') document.activeElement.blur();
  },

handleActionKey() {
    if (Date.now() - this.lastUIDisplayTime < 300) return;
    const r = this.refs;
    let handled = false;

    if (!r.uiStart.classList.contains('hidden')) {
      this.startNewGame(); handled = true;
    } else if (!r.uiDialog.classList.contains('hidden')) {
      if (this.isTyping) {
        clearInterval(this.typewriterTimer);
        r.dialogText.innerText = this.fullDialogText;
        r.dialogText.classList.remove('typing-cursor');
        this.isTyping = false;
        this.lastUIDisplayTime = Date.now();
        return;
      }
      if (!r.dialogBtnAccept.classList.contains('hidden'))       r.dialogBtnAccept.click();
      else if (!r.dialogBtnRecruit.classList.contains('hidden')) r.dialogBtnRecruit.click();
      else this.closeDialog();
      handled = true;
    } else if (!r.uiEnd.classList.contains('hidden')) {
      this.resumeMap(); handled = true;
    } else {
      // Sin UI activa — disparar interacción en la escena activa
      const exploreScenes = [
        'ParkScene', 'OverworldScene', 'InteriorScene', 'ClubRoomScene',
        'GymScene', 'BarrioScene', 'TiendaRopaScene', 'TiendaComidaScene', 'TiendaEquipScene'
      ];
      for (const key of exploreScenes) {
        const scene = this.phaserGame?.scene.getScene(key);
        if (scene && this.phaserGame.scene.isActive(key) && !scene.isCinematic) {
          scene._handleInteraction();
          handled = true;
          break;
        }
      }
    }
    if (handled) {
      this.lastUIInteractionTime = Date.now();
      if (document.activeElement && document.activeElement.tagName !== 'BODY') document.activeElement.blur();
    }
  },

  startNewGame() {
    this.initStats();
    this.inadolares = 0;
    this.flags = {}; this.roster = ['protag'];
    this.hideAllUI();
    this.setHudMode('hidden');
    this.updateInadolaresHUD();
    this.returnScene = 'BarrioProtaScene';
    ['ParkScene','OverworldScene','BarrioScene','InteriorScene',
     'ClubRoomScene','GymScene','MatchScene','BarrioProtaScene'].forEach(k => {
      if (this.phaserGame.scene.isActive(k)) this.phaserGame.scene.stop(k);
    });
    this.phaserGame.scene.start('BarrioProtaScene');
  },

  startOverworld() {
    this.initStats();
    this.inadolares = 0;
    this.hideAllUI();
    this.setHudMode('hidden');
    this.updateInadolaresHUD();
    this.returnScene = 'ParkScene';
    this.phaserGame.scene.stop('MatchScene');
    this.phaserGame.scene.start('ParkScene', { spawnX: 980, spawnY: 660 });
  },

  loadGame() {
    const raw = localStorage.getItem(CONFIG.SAVE_KEY);
    const save = raw ? JSON.parse(raw) : null;
    if (!save) return;
    this.roster      = save.roster      || ['protag'];
    this.flags       = save.flags       || {};
    this.stats       = save.stats       || {};
    this.inadolares  = save.inadolares  ?? 0;
    this.returnScene = save.returnScene || 'ParkScene';
    this.roster.forEach(key => this.ensureCharacterStats(key));
    this.updateHUD('protag');
    this.updateInadolaresHUD();
    this.hideAllUI();
    this.setHudMode('hidden');
    this.phaserGame.scene.stop('MatchScene');
    this.phaserGame.scene.start(this.returnScene);
  },

  saveGame() {
    localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify({
      roster: this.roster, flags: this.flags, stats: this.stats,
      returnScene: this.returnScene, inadolares: this.inadolares
    }));
    const btn = this.refs.pauseSave;
    if (btn) { btn.innerText = '✓ ¡Guardada!'; setTimeout(() => btn.innerText = '💾 Guardar', 2000); }
  },

  resumeMap() {
    this.hideAllUI();
    this.setHudMode('hidden');
    const scene      = this.phaserGame.scene.getScene('MatchScene');
    const losingRole = scene?.controlledPlayer?.role || 'protag';
    if (this.stats[losingRole]) {
      this.stats[losingRole].pt = Math.max(0, this.stats[losingRole].pt - CONFIG.DEFEAT_PT_PENALTY);
    }
    this.updateHUD('protag');
    this.phaserGame.scene.stop('MatchScene');
    this.phaserGame.scene.start(this.returnScene);

    if (this.flags.testMatchStarted && !this.flags.testMatchCompleted) {
      this.flags.testMatchCompleted = true;
      this.flags.hasRegistered      = true;
      this.saveGame();
      setTimeout(() => {
        this.showDialog({
          isChallenger: false, title: 'Director Steven',
          text: 'Las pruebas han concluido. Tienes potencial, Luc, pero te falta disciplina táctica. Por ahora, empezarás desde lo más bajo: el Equipo B.\n\nLuc: ¿Equipo B? ¡No pienso quedarme ahí! Formaré mi propio grupo y les demostraré mi verdadero nivel.',
          emoji: '😤', bgClass: 'bg-blue-900', titleClass: 'text-blue-200'
        });
      }, 100);
    }
  },

  // ── Menú de pausa ──────────────────────────────────────────────
  togglePauseMenu() {
    const r = this.refs;
    if (!r.uiStart.classList.contains('hidden') ||
        !r.uiAction.classList.contains('hidden') ||
        !r.uiResult.classList.contains('hidden') ||
        !r.uiEnd.classList.contains('hidden')) return;

    const activeScene = this.phaserGame.scene.getScenes(true)[0];

    if (this.isMenuOpen) {
      this.isMenuOpen = false;
      r.uiPauseMenu.classList.add('hidden');
      const isMatch = activeScene && activeScene.scene.key === 'MatchScene';
      this.setHudMode(isMatch ? 'match' : 'hidden');
      if (this.pausedScene) { this.pausedScene.scene.resume(); this.pausedScene = null; }
    } else if (activeScene && activeScene.scene.key !== 'BootScene') {
      this.isMenuOpen  = true;
      this.pausedScene = activeScene;
      activeScene.scene.pause();
      r.uiPauseMenu.classList.remove('hidden');
      this.setHudMode('menu');
      const zoneData = ZONES[activeScene.scene.key];
      if (r.pauseZoneName) r.pauseZoneName.innerText = zoneData?.name ?? activeScene.scene.key;
      this._renderPauseTab('equipo');
    }
  },

  _renderPauseTab(tabName) {
    // Actualizar tabs
    document.querySelectorAll('.pause-tab').forEach(btn => {
      const active = btn.dataset.tab === tabName;
      btn.className = `pause-tab flex-1 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider ${active ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300'}`;
    });

    const content = this.refs.pauseContent;
    if (tabName === 'equipo')    content.innerHTML = this._buildEquipoHTML();
    if (tabName === 'objetos')   content.innerHTML = this._buildObjetosHTML();
    if (tabName === 'misiones')  content.innerHTML = this._buildMisionesHTML();
  },

  _buildEquipoHTML() {
    const STAT_DISPLAY = [
      { key: 'tiro',        label: 'Tiro',        emoji: '🎯', color: '#f87171' },
      { key: 'velocidad',   label: 'Velocidad',   emoji: '⚡', color: '#fbbf24' },
      { key: 'defensa',     label: 'Defensa',     emoji: '🛡️', color: '#60a5fa' },
      { key: 'regate',      label: 'Regate',      emoji: '🌀', color: '#a78bfa' },
      { key: 'resistencia', label: 'Resistencia', emoji: '🫁', color: '#4ade80' },
    ];
    let html = '';
    this.roster.forEach(key => {
      const ch = CHARACTERS[key];
      const st = this.stats[key];
      if (!ch) return;
      const ptPct  = Math.round((st.pt / st.maxPt) * 100);
      const pePct  = st.maxPe ? Math.round((st.pe / st.maxPe) * 100) : 100;
      const ptColor = ptPct > 50 ? '#38bdf8' : ptPct > 25 ? '#facc15' : '#ef4444';
      const peColor = pePct > 55 ? '#4ade80' : pePct > 30 ? '#facc15' : '#ef4444';
      const statsHTML = STAT_DISPLAY.map(s => `
        <div class="flex items-center gap-2">
          <span class="w-5 text-center">${s.emoji}</span>
          <span class="text-slate-300 w-20 text-xs font-semibold">${s.label}</span>
          <div class="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden">
            <div class="h-full rounded-full" style="width:${ch.baseStats?.[s.key] ?? 0}%;background:${s.color}"></div>
          </div>
          <span class="text-xs font-bold w-7 text-right" style="color:${s.color}">${ch.baseStats?.[s.key] ?? 0}</span>
        </div>`).join('');
      html += `
        <div class="mb-3 p-3 bg-slate-700/80 rounded-lg border border-slate-500">
          <div class="flex items-center gap-3 mb-2">
            <div class="w-10 h-10 rounded-xl border-2 flex items-center justify-center text-2xl" style="border-color:${ch.accentColor};background:${ch.accentColor}22">${ch.menuEmoji}</div>
            <div class="flex-1">
              <h4 class="font-bold uppercase tracking-wider text-sm" style="color:${ch.accentColor}">${ch.name} <span class="text-xs text-slate-400 font-normal normal-case">${ch.role}</span></h4>
              <div class="flex gap-3 mt-0.5">
                <span class="text-xs">PT: <b style="color:${ptColor}">${Math.ceil(st.pt)}/${st.maxPt}</b></span>
                <span class="text-xs">PE: <b style="color:${peColor}">${Math.ceil(st.pe ?? 0)}/${st.maxPe ?? 0}</b></span>
              </div>
            </div>
          </div>
          <div class="flex flex-col gap-1">${statsHTML}</div>
        </div>`;
    });
    for (let i = this.roster.length; i < CONFIG.MAX_TEAM_SLOTS; i++) {
      html += `<div class="p-4 bg-slate-800/50 rounded-lg border-2 border-slate-600 border-dashed text-center text-slate-400 italic text-xs mb-3">Hueco libre</div>`;
    }
    return html;
  },

  _buildObjetosHTML() {
    let html = '';
    ITEMS.forEach(item => {
      if (!this.flags[item.flag]) return;
      html += `
        <div class="p-3 bg-slate-700/80 rounded-lg border ${item.border} flex items-center gap-3 mb-2">
          <div class="text-3xl">${item.emoji}</div>
          <div><h4 class="${item.color} font-bold text-sm uppercase">${item.name}</h4>
          <p class="text-xs text-slate-300">${item.desc}</p></div>
        </div>`;
    });
    html += `
      <div class="mt-3 p-3 bg-slate-900/60 rounded-lg border border-yellow-600/40 flex items-center gap-3">
        <span class="text-2xl">★</span>
        <div><h4 class="text-yellow-400 font-bold text-sm uppercase">Méritos</h4>
        <p class="text-slate-300 text-xs">Puntos de Mérito: <b class="text-yellow-300 text-lg">${this.inadolares}</b></p></div>
      </div>`;
    if (!ITEMS.some(item => this.flags[item.flag])) {
      html = `<p class="text-center text-slate-400 italic text-xs pb-3">Inventario vacío.</p>` + html;
    }
    return html;
  },

  _buildMisionesHTML() {
    // Placeholder — se conecta al MissionSystem cuando esté listo
    return `<p class="text-center text-slate-400 italic text-xs py-4">Sin misiones activas.</p>`;
  },

  // ── Diálogo ────────────────────────────────────────────────────
  showDialog(cfg) {
    this.lastUIDisplayTime = Date.now();
    let displayCfg = { ...cfg };

    if (displayCfg.isStoryTest && this.flags.testMatchCompleted) {
      displayCfg = { isChallenger: false, title: 'Director Steven', text: 'Ya te he evaluado, Luc. Tu lugar de momento está en el Equipo B. Demuestra tu valía en el campo si quieres ascender.', emoji: '📋', bgClass: 'bg-purple-900', titleClass: 'text-purple-200' };
    } else if (displayCfg.isChallenger && !this.flags.hasRegistered && !displayCfg.isStoryTest) {
      displayCfg = { isChallenger: false, title: 'Pensamiento de Luc', text: 'Aún no me he inscrito formalmente en el club. Debo ir a la sede principal y hacer la prueba de acceso con el Director Steven.', emoji: '💭', bgClass: 'bg-slate-800', titleClass: 'text-slate-400' };
    }

    const r = this.refs;
    r.uiDialog.classList.remove('hidden');
    r.dialogTitle.innerText  = displayCfg.title;
    r.dialogTitle.className  = `${displayCfg.titleClass} font-bold mb-2 uppercase tracking-widest text-sm`;
    r.dialogEmoji.innerText  = displayCfg.emoji;
    r.dialogEmojiBg.className = `${displayCfg.bgClass} w-16 h-16 rounded-xl border-2 border-white flex-shrink-0 overflow-hidden relative shadow-inner`;

    // Retrato de personaje (con fallback a emoji)
    const portraitKey = displayCfg.portraitKey || PORTRAIT_TITLE_MAP[displayCfg.title];
    const portraitFn  = PORTRAITS[portraitKey];
    if (portraitFn && r.dialogPortrait) {
      r.dialogPortrait.style.display = 'block';
      r.dialogEmoji.style.display    = 'none';
      const pCtx = r.dialogPortrait.getContext('2d');
      pCtx.clearRect(0, 0, 64, 64);
      portraitFn(pCtx);
    } else {
      r.dialogPortrait.style.display = 'none';
      r.dialogEmoji.style.display    = '';
    }

    r.dialogBtnAccept.classList.add('hidden');
    r.dialogBtnRecruit.classList.add('hidden');
    r.dialogBtnClose.innerHTML = displayCfg.isChallenger ? 'Entrar al Campo' : 'Entendido';

    // Efecto máquina de escribir
    this.fullDialogText = displayCfg.text;
    r.dialogText.innerText = '';
    r.dialogText.classList.add('typing-cursor');
    this.isTyping = true;
    clearInterval(this.typewriterTimer);
    let charIndex = 0;
    this.typewriterTimer = setInterval(() => {
      r.dialogText.innerText += this.fullDialogText.charAt(charIndex);
      charIndex++;
      if (charIndex >= this.fullDialogText.length) {
        clearInterval(this.typewriterTimer);
        r.dialogText.classList.remove('typing-cursor');
        this.isTyping = false;
      }
    }, CONFIG.DIALOGUE_TYPE_SPEED_MS);

    if (displayCfg.isChallenger) {
      r.dialogBtnAccept.classList.remove('hidden');
      r.dialogBtnAccept.onclick = () => {
        if (displayCfg.isStoryTest) this.flags.testMatchStarted = true;
        this.startMatch();
      };
    }
    if (displayCfg.isRecruit) {
      r.dialogBtnRecruit.classList.remove('hidden');
      r.dialogBtnRecruit.onclick = () => this.acceptRecruit();
    }
  },

  closeDialog() {
    this.refs.uiDialog.classList.add('hidden');
    this.pendingRecruitKey   = null;
    this.pendingRecruitScene = null;
    clearInterval(this.typewriterTimer);
    if (!this.flags.hasSeenIntro) {
      this.flags.hasSeenIntro = true;
      const scene = this.phaserGame.scene.getScene('ParkScene');
      if (scene) scene.isCinematic = false;
    }
    const scene = this.phaserGame.scene.getScene(this.returnScene);
    if (scene && scene.player) { scene.target = null; }
  },

  // ── Reclutas ───────────────────────────────────────────────────
  showRecruitDialog(charKey, scene) {
    this.pendingRecruitKey   = charKey;
    this.pendingRecruitScene = scene;
    if (!this.flags.hasRegistered) {
      this.showDialog({ isChallenger: false, title: 'Pensamiento de Luc', text: 'Primero debo hacer la prueba de acceso con el Director Steven antes de formar mi propio grupo de entrenamiento.', emoji: '💭', bgClass: 'bg-slate-800', titleClass: 'text-slate-400' });
      return;
    }
    const zoneData    = ZONES[scene._zoneKey || scene.scene.key];
    const recruitData = zoneData?.recruits?.find(r => r.characterKey === charKey);
    if (recruitData) this.showDialog({ ...recruitData.dialog, isRecruit: true });
  },

  acceptRecruit() {
    const key   = this.pendingRecruitKey;
    const scene = this.pendingRecruitScene;
    if (!key) return;
    if (!this.roster.includes(key)) this.roster.push(key);
    this.ensureCharacterStats(key);
    if (scene && scene.recruitsGroup) {
      scene.recruitsGroup.forEach(r => { if (r.characterKey === key) { r.textLabel?.destroy(); r.destroy(); } });
      scene.recruitsGroup = scene.recruitsGroup.filter(r => r.active);
    }
    this.pendingRecruitKey   = null;
    this.pendingRecruitScene = null;
    this.showDialog({ isChallenger: false, isRecruit: false, title: 'Sistema', text: '¡Nuevo talento se une a tus entrenamientos! Usa P para pasarle el balón en los partidos.', emoji: '🤝', bgClass: 'bg-green-600', titleClass: 'text-green-300' });
  },

  // ── Cofres / Items ─────────────────────────────────────────────
  collectItem(itemData, sprite, scene) {
    this.flags[itemData.flagKey] = true;
    if (itemData.rewardFlag) this.flags[itemData.rewardFlag] = true;
    if (itemData.rewardFlag === 'hasNotes') {
      Object.keys(this.stats).forEach(k => {
        if (this.stats[k]) { this.stats[k].maxPt += 20; this.stats[k].pt += 20; }
      });
      this.updateHUD('protag');
    }
    sprite.setTexture(itemData.openSprite || itemData.sprite);
    if (scene && scene.itemsGroup) scene.itemsGroup = scene.itemsGroup.filter(i => i !== sprite);
    this.showDialog({ isChallenger: false, ...itemData.dialog });
  },

  // ── Tienda ─────────────────────────────────────────────────────
  showShop(shopId) {
    const shop = SHOPS[shopId];
    if (!shop) return;
    this.lastUIDisplayTime = Date.now();
    const r = this.refs;
    r.dynMenuTitle.innerHTML = `<span style="background:${shop.bgColor};padding:2px 10px;border-radius:6px">${shop.emoji} ${shop.name}</span> &nbsp;<span class="text-yellow-400 font-black">★ ${this.inadolares}</span>`;
    r.dynMenuTitle.className = 'text-white font-bold mb-4 text-center text-sm';
    const container = r.dynMenuButtons;
    container.innerHTML = '';

    shop.items.forEach(item => {
      const owned     = item.flag && this.flags[item.flag];
      const canAfford = this.inadolares >= item.cost;
      const btn       = document.createElement('button');
      let stateLabel, stateClass;
      if (owned)           { stateLabel = '✓ Adquirido'; stateClass = 'opacity-50 cursor-not-allowed bg-slate-700 border-slate-900'; }
      else if (!canAfford) { stateLabel = 'Sin fondos';  stateClass = 'opacity-50 cursor-not-allowed bg-slate-800 border-slate-900'; }
      else                 { stateLabel = `${item.cost} ★`; stateClass = 'bg-emerald-700 hover:bg-emerald-600 border-emerald-900 cursor-pointer'; }
      btn.className = `px-4 py-3 rounded-xl font-bold flex justify-between items-center border-b-4 transition-all text-white text-base ${stateClass}`;
      btn.innerHTML = `<span>${item.emoji} ${item.name}</span><div class="flex flex-col items-end ml-4"><span class="text-sm font-black">${stateLabel}</span><span class="text-xs opacity-70 text-right max-w-[160px]">${item.desc}</span></div>`;
      if (!owned && canAfford) btn.onclick = () => this.buyItem(item, shopId);
      container.appendChild(btn);
    });

    const closeBtn = document.createElement('button');
    closeBtn.className = 'mt-2 w-full py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold border-b-4 border-slate-900 transition-all text-sm uppercase tracking-wider';
    closeBtn.innerText = 'Salir de la tienda';
    closeBtn.onclick = () => this.closeShop();
    container.appendChild(closeBtn);
    r.uiDynamicMenu.classList.remove('hidden');
  },

  closeShop() {
    this.refs.uiDynamicMenu.classList.add('hidden');
    const scene = this.phaserGame.scene.getScenes(true)[0];
    if (scene?.player) scene.target = null;
  },

  buyItem(item, shopId) {
    if (this.inadolares < item.cost) return;
    if (item.flag && this.flags[item.flag]) return;
    this.inadolares -= item.cost;
    this.updateInadolaresHUD();
    if (item.flag) this.flags[item.flag] = true;
    switch (item.effect) {
      case 'restorePE':
        this.roster.forEach(k => { if (this.stats[k]) this.stats[k].pe = this.stats[k].maxPe; });
        this.updateHUD('protag');
        break;
      case 'boostProtag':
        if (this.stats.protag) { this.stats.protag.maxPt += item.value; this.stats.protag.pt = Math.min(this.stats.protag.pt + item.value, this.stats.protag.maxPt); }
        this.updateHUD('protag');
        break;
    }
    this.showShop(shopId);
  },

  // ── Partido ────────────────────────────────────────────────────
  startMatch() {
    this.hideAllUI();
    this.setHudMode('match');
    this.phaserGame.scene.stop(this.returnScene);
    this.phaserGame.scene.start('MatchScene');
  },

  showShootBtn() { this.refs.uiShootBtn.classList.remove('hidden'); },
  hideShootBtn() { this.refs.uiShootBtn.classList.add('hidden');    },
  showPassBtn()  { this.refs.uiPassBtn.classList.remove('hidden');  },
  hidePassBtn()  { this.refs.uiPassBtn.classList.add('hidden');     },
  triggerPass()  { const s = this.phaserGame.scene.getScene('MatchScene'); if (s) s.executePass(); },

  triggerMenu(menuType) {
    this.hideAllUI();
    this.setHudMode('match');
    const scene = this.phaserGame.scene.getScene('MatchScene');
    scene.physics.pause();
    scene.input.enabled = false;

    const currentRole = menuType === 'defend_goal' ? 'protag' : (scene.controlledPlayer?.role || 'protag');
    const moves       = CHARACTERS[currentRole]?.moves?.[menuType] || [];
    const t           = MENU_TITLES[menuType] || { text: menuType, cls: 'text-white' };

    this.refs.dynMenuTitle.innerText = t.text;
    this.refs.dynMenuTitle.className = `${t.cls} font-bold mb-4 text-center uppercase tracking-widest text-sm`;

    const container = this.refs.dynMenuButtons;
    container.innerHTML = '';

    const stFactor = this.getStaminaFactor(currentRole);
    const relStat  = { duel_attack: 'regate', duel_defend: 'defensa', shoot: 'tiro', defend_goal: 'defensa' }[menuType] || 'tiro';

    container.innerHTML = `
      <div class="text-xs flex justify-between text-slate-400 mb-2 px-1">
        <span>⚡ ${relStat.toUpperCase()}: <b style="color:${CHARACTERS[currentRole]?.accentColor}">${CHARACTERS[currentRole]?.baseStats?.[relStat] ?? 75}</b></span>
        <span>🫁 Energía: <b style="color:${stFactor >= 0.7 ? '#4ade80' : stFactor >= 0.4 ? '#facc15' : '#f87171'}">${Math.round(stFactor * 100)}%</b></span>
      </div>`;

    moves.forEach(move => {
      const afford  = (this.stats[currentRole]?.pt ?? 0) >= move.cost;
      const effRate = this.getEffectiveRate(move.rate, currentRole, relStat, menuType);
      const btn     = document.createElement('button');
      btn.className = afford
        ? `px-4 py-4 rounded-xl font-bold flex justify-between border-b-4 transition-all text-lg text-white ${move.btnClass}`
        : 'px-4 py-4 rounded-xl font-bold flex justify-between border-b-4 bg-slate-800 text-slate-500 border-slate-900 opacity-50 cursor-not-allowed text-lg';
      btn.innerHTML = `
        <span>${move.cost > 0 ? '✨' : '⚽'} ${move.name}</span>
        <div class="flex flex-col items-end">
          <span class="text-sm opacity-90">${move.cost > 0 ? move.cost + ' PT' : 'GRATIS'}</span>
          <span class="text-xs opacity-75">${Math.round(effRate * 100)}% éxito</span>
        </div>`;
      if (afford) btn.onclick = () => this.executeAction(move.name, move.cost, effRate, menuType, move.color, currentRole);
      container.appendChild(btn);
    });
    this.refs.uiDynamicMenu.classList.remove('hidden');
  },

  executeAction(name, cost, successRate, menuType, color, role) {
    this.refs.uiDynamicMenu.classList.add('hidden');
    this.updatePT(cost, role);
    const scene     = this.phaserGame.scene.getScene('MatchScene');
    const isSuccess = Math.random() < successRate;
    const msgs      = ACTION_MSGS[menuType];

    if (cost > 0) {
      this.refs.uiAction.classList.remove('hidden');
      this.refs.actionBanner.style.borderColor = color;
      this.refs.actionText.innerText           = name;
      this.refs.actionText.style.color         = color;
      this.refs.actionFlash.className          = 'absolute inset-0 bg-white anim-flash';
      scene.playCinematic(name);
      setTimeout(() => { this.refs.uiAction.classList.add('hidden'); this.resolveAction(isSuccess, msgs.ok, msgs.fail, menuType, scene); }, 2000);
    } else {
      this.resolveAction(isSuccess, msgs.ok, msgs.fail, menuType, scene);
    }
  },

  resolveAction(isSuccess, msgOk, msgFail, menuType, scene) {
    this.refs.uiResult.classList.remove('hidden');
    this.refs.resultText.innerText         = isSuccess ? msgOk : msgFail;
    this.refs.resultText.style.color       = isSuccess ? '#4ade80' : '#ef4444';
    this.refs.resultText.style.borderColor = isSuccess ? '#4ade80' : '#ef4444';
    setTimeout(() => {
      this.refs.uiResult.classList.add('hidden');
      if (menuType.includes('duel'))       scene.resolveDuel(isSuccess);
      else if (menuType === 'shoot')       isSuccess ? this.showEndScreen(true, '¡Has marcado el gol!') : scene.resolveFailedShoot();
      else if (menuType === 'defend_goal') isSuccess ? scene.resolveSave() : this.showEndScreen(false, '¡GOL DEL RIVAL!');
    }, 1500);
  },

  showEndScreen(playerWon, desc) {
    this.lastUIDisplayTime = Date.now();
    this.hideAllUI();
    this.refs.uiEnd.classList.remove('hidden');
    if (playerWon) {
      const earned = CONFIG.VICTORY_INADOLARES_BASE + (this.roster.length - 1) * CONFIG.VICTORY_INADOLARES_PER_TEAMMATE;
      this.earnInadolares(earned);
      this.refs.uiEnd.className    = 'absolute inset-0 flex flex-col items-center justify-center p-8 text-center interactive bg-blue-600/95 backdrop-blur-xl z-50';
      this.refs.endTitle.innerText = '¡PRUEBA SUPERADA!';
      this.refs.endDesc.innerText  = desc;
      this.refs.endDesc.className  = 'text-blue-900 font-black text-2xl mb-4 bg-white/40 px-8 py-3 rounded-full backdrop-blur-sm';
      if (this.refs.endReward) { this.refs.endReward.classList.remove('hidden'); this.refs.endReward.innerText = `+${earned} ★ (Méritos Totales: ${this.inadolares})`; }
    } else {
      this.refs.uiEnd.className    = 'absolute inset-0 flex flex-col items-center justify-center p-8 text-center interactive bg-red-950/95 backdrop-blur-xl z-50';
      this.refs.endTitle.innerText = '¡FIN DEL PARTIDO!';
      this.refs.endDesc.innerText  = desc;
      this.refs.endDesc.className  = 'text-red-200 font-black text-2xl mb-4 bg-black/40 px-8 py-3 rounded-full backdrop-blur-sm';
      if (this.refs.endReward) this.refs.endReward.classList.add('hidden');
    }
  }
};