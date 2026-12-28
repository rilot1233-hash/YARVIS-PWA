const canvas = document.getElementById("geometry");
const ctx = canvas.getContext("2d");

canvas.width = 320;
canvas.height = 260;

let time = 0;
const dots = [];

for (let i = 0; i < 45; i++) {
  dots.push({
    x: Math.random() * 320,
    y: Math.random() * 260,
    phase: Math.random() * Math.PI * 2,
    red: i % 5 === 0
  });
}

function animate() {
  ctx.clearRect(0, 0, 320, 260);
  time += 0.015;

  const points = dots.map(d => ({
    x: d.x + Math.sin(time + d.phase) * 22,
    y: d.y + Math.cos(time + d.phase) * 22,
    red: d.red
  }));

  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const a = points[i];
      const b = points[j];

      const distance = Math.hypot(
        a.x - b.x,
        a.y - b.y
      );

      if (distance < 85) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);

        ctx.strokeStyle = a.red
          ? "rgba(255,50,50,0.35)"
          : "rgba(70,255,130,0.25)";

        ctx.stroke();
      }
    }
  }

  for (const p of points) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);

    ctx.fillStyle = p.red ? "#ff3838" : "#62ff91";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  requestAnimationFrame(animate);
}

animate();
