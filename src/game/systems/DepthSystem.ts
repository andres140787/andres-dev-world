import { GAME_LAYERS } from '../config/gameLayers'

export class DepthSystem {
  static getDepth(worldY: number): number {
    return GAME_LAYERS.WORLD_OBJECTS + worldY
  }
}