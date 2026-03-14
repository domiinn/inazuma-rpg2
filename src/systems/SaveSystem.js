// ================================================================
//  SAVE SYSTEM — guardado y carga del estado del juego
// ================================================================
import { CONFIG } from '../config.js';

export const SaveSystem = {
  save(state) {
    try {
      localStorage.setItem(CONFIG.SAVE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      console.warn('Error al guardar:', e);
      return false;
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(CONFIG.SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('Error al cargar:', e);
      return null;
    }
  },

  exists() {
    return !!localStorage.getItem(CONFIG.SAVE_KEY);
  },

  clear() {
    localStorage.removeItem(CONFIG.SAVE_KEY);
  }
};