(() => {
  const canvas = document.getElementById("geometry");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  let W, H;
  let time = 0;
  let pointer = { x: -1000, y: -1000 };
  let target = { x: -1000, y: -1000 };
  let ripples = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    W = rect.width || 320;
    H = rect.height || 260;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  window.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect();
    target.x = e.clientX - r.left;
    target.y = e.clientY - r.top;
  });

  window.addEventListener("pointerdown", e => {
    const r = canvas.getBoundingClientRect();

    ripples.push({
      x: e.clientX - r.left,
      y: e.clientY - r.top,
      born: time
    });
  });

  window.addEventListener("pointerout", e => {
    if (!e.relatedTarget) {
      target.x = -1000;
      target.y = -1000;
    }
  });

  const rows = 48;
  const cols = 85;

  function animate() {
    time += 0.018;

    pointer.x += (target.x - pointer.x) * 0.09;
    pointer.y += (target.y - pointer.y) * 0.09;

    ctx.fillStyle = "#030807";
    ctx.fillRect(0, 0, W, H);

    ripples = ripples.filter(r => time - r.born < 3);

    for (let row = 0; row < rows; row++) {
      const depth = row / (rows - 1);
      const perspective = 0.4 + depth * 0.9;

      for (let col = 0; col < cols; col++) {
        const u = col / (cols - 1);

        let x = W / 2 +
          (u - 0.5) * W * 1.5 * perspective;

        let wave =
          Math.sin(u * 12 + time + depth * 5) * 0.55 +
          Math.cos(u * 8 - time * 0.8 + depth * 9) * 0.45;

        let y = H * (0.35 + depth * 0.7)
          + wave * H * 0.12 * perspective;

        const dx = pointer.x - x;
        const dy = pointer.y - y;
        const dist = Math.hypot(dx, dy);

        if (dist < 130) {
          const pull = (1 - dist / 130) ** 2;
          x += dx * pull * 0.3;
          y += dy * pull * 0.3;
        }

        for (const r of ripples) {
          const age = time - r.born;
          const d = Math.hypot(x - r.x, y - r.y);
          const ring = d - age * 110;

          y += Math.sin(ring * 0.12)
            * Math.exp(-Math.abs(ring) / 35)
            * Math.exp(-age * 1.3) * 22;
        }

        const red = wave > 0.12;
        const alpha = 0.3 + depth * 0.65;
        const radius = 0.65 + depth * 1.1;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);

        ctx.fillStyle = red
          ? `rgba(255,55,85,${alpha})`
          : `rgba(55,255,145,${alpha})`;

        ctx.fill();
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
})();
