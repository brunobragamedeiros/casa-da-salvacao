const SPEED = 240;
const JUMP = -620;

export class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "hero", 0);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setOrigin(0.5, 1);
    this.setScale(3);
    this.setDepth(5);
    this.setCollideWorldBounds(true);
    this.body.setSize(12, 22);
    this.body.setOffset(10, 16);
    this.body.setMaxVelocity(320, 720);
    this.coyote = 0;
    this.jumpBuffer = 0;
    this.play("hero-idle");
  }

  update(keys, locked, delta) {
    if (locked) {
      this.setVelocityX(0);
      if (this.body.blocked.down) this.play("hero-idle", true);
      return;
    }

    const left = keys.left.isDown || keys.A.isDown;
    const right = keys.right.isDown || keys.D.isDown;

    if (left && !right) {
      this.setVelocityX(-SPEED);
      this.setFlipX(true);
    } else if (right && !left) {
      this.setVelocityX(SPEED);
      this.setFlipX(false);
    } else {
      this.setVelocityX(0);
    }

    if (this.body.blocked.down) this.coyote = 120;
    else this.coyote -= delta;

    if (Phaser.Input.Keyboard.JustDown(keys.space)) this.jumpBuffer = 140;
    else this.jumpBuffer -= delta;

    if (this.jumpBuffer > 0 && this.coyote > 0) {
      this.setVelocityY(JUMP);
      this.coyote = 0;
      this.jumpBuffer = 0;
    }

    if (!this.body.blocked.down) this.play("hero-jump", true);
    else if (Math.abs(this.body.velocity.x) > 8) this.play("hero-walk", true);
    else this.play("hero-idle", true);
  }
}
