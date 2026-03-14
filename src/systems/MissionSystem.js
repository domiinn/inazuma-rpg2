// ================================================================
//  MISSION SYSTEM — seguimiento de misiones activas y completadas
// ================================================================
import { MISSIONS } from '../data/missions.js';

export const MissionSystem = {
  // Estado interno (se serializa en el save)
  _active:    [],   // ids de misiones activas
  _completed: [],   // ids de misiones completadas
  _stepsDone: {},   // { missionId: [stepId, ...] }

  // Inicializa desde el save (o vacío en nueva partida)
  init(savedState = {}) {
    this._active    = savedState.active    ?? [];
    this._completed = savedState.completed ?? [];
    this._stepsDone = savedState.stepsDone ?? {};

    // Arrancar misiones con autoStart que aún no han comenzado
    MISSIONS.forEach(m => {
      if (m.autoStart && !this._active.includes(m.id) && !this._completed.includes(m.id)) {
        this._active.push(m.id);
      }
    });
  },

  // Comprueba si un flag activa alguna misión pendiente
  onFlagSet(flag, gameFlags) {
    MISSIONS.forEach(m => {
      if (m.triggerFlag === flag && !this._active.includes(m.id) && !this._completed.includes(m.id)) {
        this._active.push(m.id);
      }
    });
    this._checkAllSteps(gameFlags);
  },

  // Comprueba pasos de tipo 'flag' en todas las misiones activas
  _checkAllSteps(gameFlags) {
    this._active.forEach(id => {
      const mission = MISSIONS.find(m => m.id === id);
      if (!mission) return;
      if (!this._stepsDone[id]) this._stepsDone[id] = [];
      mission.steps.forEach(step => {
        if (step.type === 'flag' && gameFlags[step.target] && !this._stepsDone[id].includes(step.id)) {
          this._stepsDone[id].push(step.id);
        }
      });
    });
  },

  // Marca un paso por tipo 'npc' o 'zone' o 'match'
  markStep(missionId, stepId) {
    if (!this._stepsDone[missionId]) this._stepsDone[missionId] = [];
    if (!this._stepsDone[missionId].includes(stepId)) {
      this._stepsDone[missionId].push(stepId);
    }
  },

  // Devuelve si una misión está completada (todos sus pasos hechos)
  isMissionComplete(id) {
    const mission = MISSIONS.find(m => m.id === id);
    if (!mission) return false;
    const done = this._stepsDone[id] ?? [];
    return mission.steps.every(s => done.includes(s.id));
  },

  // Finaliza una misión y devuelve su reward
  complete(id) {
    if (this._completed.includes(id)) return null;
    this._active    = this._active.filter(a => a !== id);
    this._completed.push(id);
    return MISSIONS.find(m => m.id === id)?.reward ?? null;
  },

  // Para el menú de pausa: lista de misiones activas con progreso
  getActiveSummary() {
    return this._active.map(id => {
      const mission = MISSIONS.find(m => m.id === id);
      if (!mission) return null;
      const done  = this._stepsDone[id] ?? [];
      const total = mission.steps.length;
      const next  = mission.steps.find(s => !done.includes(s.id));
      return { id, title: mission.title, progress: `${done.length}/${total}`, nextStep: next?.desc ?? '—' };
    }).filter(Boolean);
  },

  // Serializa para el save
  serialize() {
    return { active: this._active, completed: this._completed, stepsDone: this._stepsDone };
  }
};