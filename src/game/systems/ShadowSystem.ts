import Phaser from 'phaser'

export class ShadowSystem {
  static create(
    scene: Phaser.Scene,
    x: number,
    y: number
  ): Phaser.GameObjects.Ellipse {
    return scene.add
      .ellipse(
        x,
        y,
        26,
        10,
        0x000000,
        0.45
      )
      .setOrigin(0.5)
  }

  static update(
    shadow: Phaser.GameObjects.Ellipse,
    x: number,
    y: number,
    depth: number
  ): void {
    shadow.setPosition(x, y)
    shadow.setDepth(depth - 0.01)
  }
}