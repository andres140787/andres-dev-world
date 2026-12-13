import Phaser from 'phaser'

import { BootScene } from '../scenes/BootScene'
import { PreloadScene } from '../scenes/PreloadScene'
import { CityScene } from '../scenes/CityScene'

import { GAME_CONSTANTS } from './gameConstants'

export const GAME_WIDTH = GAME_CONSTANTS.WIDTH
export const GAME_HEIGHT = GAME_CONSTANTS.HEIGHT

export const createGameConfig = (
  parent: HTMLElement
): Phaser.Types.Core.GameConfig => ({
  type: Phaser.AUTO,

  parent,

  width: GAME_WIDTH,
  height: GAME_HEIGHT,

  backgroundColor: GAME_CONSTANTS.COLORS.BACKGROUND,

  pixelArt: true,
  antialias: false,
  roundPixels: true,

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },

  physics: {
    default: 'arcade',

    arcade: {
      gravity: {
        x: 0,
        y: 0,
      },

      debug: false,
    },
  },

  scene: [
    BootScene,
    PreloadScene,
    CityScene,
  ],
})