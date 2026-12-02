export function paintHouse(scene, width, height, variant) {
  const palettes = {
    porao: { base: 0x221c18, line: 0x120f0d, beam: 0x100d0b },
    escada: { base: 0x2a2428, line: 0x151216, beam: 0x100e12 },
    sotao: { base: 0x3c342c, line: 0x241c16, beam: 0x2a2118 },
    menu: { base: 0x181410, line: 0x0e0c0a, beam: 0x0c0a09 },
  };
  const palette = palettes[variant] || palettes.menu;
  const graphics = scene.add.graphics().setDepth(0);
  graphics.fillStyle(palette.base, 1);
  graphics.fillRect(0, 0, width, height);
  graphics.fillStyle(palette.line, 1);

  for (let y = 0; y < height; y += 32) {
    graphics.fillRect(0, y, width, 3);
    const offset = Math.floor(y / 32) % 2 === 0 ? 0 : 32;
    for (let x = offset; x < width; x += 64) {
      graphics.fillRect(x, y, 3, 32);
    }
  }

  graphics.fillStyle(palette.beam, 0.72);
  graphics.fillRect(0, 0, 16, height);
  graphics.fillRect(width - 16, 0, 16, height);

  if (variant === "porao") {
    graphics.fillStyle(0x1c3330, 0.28);
    graphics.fillEllipse(280, 180, 220, 90);
    graphics.fillEllipse(920, 240, 260, 70);
    graphics.fillStyle(0x0c0a09, 0.55);
    for (let x = 80; x < width; x += 220) {
      graphics.fillRect(x, 0, 28, 78);
    }
  }

  if (variant === "sotao") {
    graphics.fillStyle(0x241c16, 1);
    graphics.beginPath();
    graphics.moveTo(0, 0);
    graphics.lineTo(width, 0);
    graphics.lineTo(width, 150);
    graphics.lineTo(width / 2, 36);
    graphics.lineTo(0, 150);
    graphics.closePath();
    graphics.fillPath();
    graphics.fillStyle(0x3a3128, 0.9);
    graphics.fillRect(0, 150, width, 8);
  }

  return graphics;
}

export function addCandle(scene, x, floorTop) {
  const candle = scene.add
    .image(x, floorTop, "candle")
    .setOrigin(0.5, 1)
    .setScale(3)
    .setDepth(4);
  scene.tweens.add({
    targets: candle,
    alpha: { from: 0.72, to: 1 },
    duration: 220 + Math.random() * 260,
    yoyo: true,
    repeat: -1,
  });
  return candle;
}
