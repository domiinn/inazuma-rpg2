import { BaseExploreScene } from './BaseExploreScene.js';
import { GameController } from '../controller.js';

export class OverworldScene extends BaseExploreScene {
  constructor() { super('OverworldScene', 'OverworldScene'); }
}

export class InteriorScene extends BaseExploreScene {
  constructor() { super('InteriorScene', 'InteriorScene'); }
}

export class ClubRoomScene extends BaseExploreScene {
  constructor() { super('ClubRoomScene', 'ClubRoomScene'); }

  afterCreate() {
    if (!GameController.flags.hasEnteredClub) {
      GameController.flags.hasEnteredClub = true;
      GameController.saveGame();
      GameController.showDialog({
        isChallenger: false, title: 'Pensamiento de Luc',
        text: 'Esta es la Sede del Club. Debería hablar con el Director Steven (el de la exclamación amarilla) para hacer las pruebas de acceso.',
        emoji: '💭', bgClass: 'bg-blue-800', titleClass: 'text-blue-200'
      });
    }
  }
}

export class GymScene extends BaseExploreScene {
  constructor() { super('GymScene', 'GymScene'); }
}

export class BarrioScene extends BaseExploreScene {
  constructor() { super('BarrioScene', 'BarrioScene'); }
}

export class TiendaRopaScene extends BaseExploreScene {
  constructor() { super('TiendaRopaScene', 'TiendaRopaScene'); }
}

export class TiendaComidaScene extends BaseExploreScene {
  constructor() { super('TiendaComidaScene', 'TiendaComidaScene'); }
}

export class TiendaEquipScene extends BaseExploreScene {
  constructor() { super('TiendaEquipScene', 'TiendaEquipScene'); }
}