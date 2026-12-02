import { FONT, INK } from "./styles.js";
import { Dialogue } from "./dialogue.js";
import { Player } from "./player.js";

const REACH = 78;

export class RoomScene extends Phaser.Scene {
  initRoom({ width, height, variant }) {
    this.worldWidth = width;
    this.worldHeight = height;
    this.leaving = false;
    this.interactables = [];
    this.platformList = [];
    this.prevX = 0;
    this.bumpLock = false;
    this.usePit = false;

    this.physics.world.setBounds(0, 0, width, height + 360);
    this.cameras.main.setBounds(0, 0, width, height);
    this.cameras.main.setBackgroundColor("#0e0c0b");
    this.cameras.main.roundPixels = true;

    this.platforms = this.physics.add.staticGroup();
    this.keys = this.input.keyboard.addKeys({
      A: Phaser.Input.Keyboard.KeyCodes.A,
      D: Phaser.Input.Keyboard.KeyCodes.D,
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
      space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      E: Phaser.Input.Keyboard.KeyCodes.E,
      enter: Phaser.Input.Keyboard.KeyCodes.ENTER,
      one: Phaser.Input.Keyboard.KeyCodes.ONE,
      two: Phaser.Input.Keyboard.KeyCodes.TWO,
    });
    this.input.keyboard.addCapture([
      Phaser.Input.Keyboard.KeyCodes.SPACE,
      Phaser.Input.Keyboard.KeyCodes.UP,
      Phaser.Input.Keyboard.KeyCodes.DOWN,
      Phaser.Input.Keyboard.KeyCodes.LEFT,
      Phaser.Input.Keyboard.KeyCodes.RIGHT,
    ]);

    this.dialogue = new Dialogue(this);
    this.prompt = this.add
      .text(0, 0, "", {
        fontFamily: FONT.pixel,
        fontSize: "12px",
        color: INK.text,
        backgroundColor: "#16130fe8",
        padding: { left: 6, right: 6, top: 4, bottom: 4 },
      })
      .setOrigin(0.5, 1)
      .setDepth(40)
      .setVisible(false);

    this.objective = this.add
      .text(20, 16, "", {
        fontFamily: FONT.ui,
        fontSize: "16px",
        color: INK.text,
        backgroundColor: "#14110ee6",
        padding: { left: 10, right: 10, top: 6, bottom: 6 },
      })
      .setScrollFactor(0)
      .setDepth(50);

    this.bannerTitle = this.add
      .text(480, 168, "", {
        fontFamily: FONT.ui,
        fontSize: "42px",
        color: INK.text,
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(60)
      .setAlpha(0);

    this.bannerKicker = this.add
      .text(480, 128, "", {
        fontFamily: FONT.pixel,
        fontSize: "13px",
        color: "#e2b56a",
      })
      .setOrigin(0.5)
      .setScrollFactor(0)
      .setDepth(60)
      .setAlpha(0);

    this.variant = variant;
  }

  showBanner(kicker, title) {
    this.bannerKicker.setText(kicker);
    this.bannerTitle.setText(title);
    this.tweens.add({
      targets: [this.bannerKicker, this.bannerTitle],
      alpha: 1,
      duration: 400,
      yoyo: false,
    });
    this.tweens.add({
      targets: [this.bannerKicker, this.bannerTitle],
      alpha: 0,
      delay: 2400,
      duration: 700,
    });
  }

  setObjective(text) {
    this.objective.setText(text);
    this.objective.setVisible(text.length > 0);
  }

  addPlatform(x, top, tiles, texture = "floor") {
    const width = tiles * 48;
    for (let index = 0; index < tiles; index += 1) {
      this.add
        .image(x + index * 48 + 24, top + 24, texture)
        .setScale(3)
        .setDepth(3);
    }
    const body = this.platforms.create(x + width / 2, top + 24, "white");
    body.setVisible(false);
    body.setDisplaySize(width, 48);
    body.refreshBody();
    const plat = { x, top, w: width, right: x + width };
    this.platformList.push(plat);
    return plat;
  }

  addInteractable(config) {
    const sprite = this.add
      .image(config.x, config.y, config.texture)
      .setScale(config.scale || 3)
      .setOrigin(0.5, config.originY ?? 1)
      .setDepth(4);
    const item = {
      sprite,
      label: config.label || "examinar",
      onInteract: config.onInteract,
      point: config.point || null,
      get x() {
        return this.point ? this.point.x : sprite.x;
      },
      get y() {
        if (this.point) return this.point.y;
        return sprite.y - sprite.displayHeight * 0.45;
      },
    };
    this.interactables.push(item);
    return item;
  }

  spawn(x, y) {
    this.player = new Player(this, x, y);
    this.player.body.customBoundsRectangle = new Phaser.Geom.Rectangle(
      0,
      0,
      this.worldWidth,
      this.worldHeight + 320,
    );
    this.physics.add.collider(this.player, this.platforms);
    this.cameras.main.startFollow(this.player, true, 0.14, 0.14);
    this.cameras.main.setDeadzone(100, 70);
    this.lastSafe = { x, y };
    this.prevX = x;

    if (this.usePit) {
      const pit = this.add.zone(this.worldWidth / 2, this.worldHeight + 80, this.worldWidth, 70);
      this.physics.add.existing(pit, true);
      this.physics.add.overlap(this.player, pit, () => this.respawn());
    }

    this.cameras.main.fadeIn(420, 8, 6, 7);
    this.game.canvas.focus();
  }

  nearestInteractable() {
    let best = null;
    let bestDistance = REACH;
    this.interactables.forEach((item) => {
      const distance = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        item.x,
        item.y,
      );
      if (distance < bestDistance) {
        best = item;
        bestDistance = distance;
      }
    });
    return best;
  }

  tryInteract() {
    const item = this.nearestInteractable();
    if (!item) return;
    item.onInteract();
  }

  updateRoom() {
    const locked = this.dialogue.isOpen || this.leaving;
    this.player.update(this.keys, locked, this.game.loop.delta);

    if (!locked && this.player.body.blocked.down && this.player.y < this.worldHeight) {
      const plat = this.platformList.find(
        (p) =>
          this.player.body.right > p.x &&
          this.player.body.left < p.right &&
          Math.abs(this.player.body.bottom - p.top) < 16,
      );
      if (plat) {
        const margin = Math.min(48, plat.w / 2);
        const safeX = Phaser.Math.Clamp(this.player.x, plat.x + margin, plat.right - margin);
        this.lastSafe = { x: safeX, y: plat.top - 4 };
      }
    }

    if (this.usePit && this.player.y > this.worldHeight + 40) {
      this.respawn();
    }

    const near = locked ? null : this.nearestInteractable();
    if (near) {
      this.prompt.setText(`E  —  ${near.label}`);
      this.prompt.setPosition(near.x, near.y - 28);
      this.prompt.setVisible(true);
    } else {
      this.prompt.setVisible(false);
    }

    const pressE =
      Phaser.Input.Keyboard.JustDown(this.keys.E) ||
      Phaser.Input.Keyboard.JustDown(this.keys.enter);
    if (pressE) {
      if (this.dialogue.isOpen) this.dialogue.advance();
      else this.tryInteract();
    }

    if (this.dialogue.hasChoices) {
      if (Phaser.Input.Keyboard.JustDown(this.keys.one)) this.dialogue.choose(0);
      if (Phaser.Input.Keyboard.JustDown(this.keys.two)) this.dialogue.choose(1);
    }

    if (typeof this.onAfterMove === "function") this.onAfterMove();
    this.prevX = this.player.x;
  }

  guardGate(gate) {
    if (gate.open || this.leaving) return;
    const overX =
      this.player.x > gate.ledge.x - 16 && this.player.x < gate.ledge.right + 16;
    const overY =
      this.player.y > gate.ledge.top - 230 && this.player.y < gate.ledge.top + 24;
    if (overX && overY && this.prevX < gate.x && this.player.x >= gate.x) {
      this.player.x = gate.x - 16;
      this.player.setVelocityX(0);
      this.bump(gate.message);
    }
  }

  bump(message) {
    if (!message || this.bumpLock || this.dialogue.isOpen) return;
    this.bumpLock = true;
    this.time.delayedCall(700, () => {
      this.bumpLock = false;
    });
    this.dialogue.say([{ speaker: "Portão", text: message }]);
  }

  respawn() {
    if (this.respawning || this.leaving) return;
    this.respawning = true;
    this.player.body.reset(this.lastSafe.x, this.lastSafe.y);
    this.time.delayedCall(250, () => {
      this.respawning = false;
    });
  }

  fadeTo(key, data) {
    if (this.leaving) return;
    this.leaving = true;
    this.player.setVelocity(0, 0);
    this.prompt.setVisible(false);
    this.cameras.main.fadeOut(460, 8, 6, 7);
    this.cameras.main.once(Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE, () => {
      this.scene.start(key, data || {});
    });
  }
}
