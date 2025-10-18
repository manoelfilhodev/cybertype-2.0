// js/core/intro.js
export function startIntro() {
  const canvas = document.getElementById("bgCanvas");
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 1,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      color: Math.random() > 0.5 ? "#00ffe7" : "#ff00ff"
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > width) p.dx *= -1;
      if (p.y < 0 || p.y > height) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }

  draw();

  // depois de 3.5s, mostra o menu
  setTimeout(() => {
    document.getElementById("intro").classList.add("fadeOut");
    setTimeout(() => {
      document.getElementById("intro").remove();
      document.getElementById("menu-screen").classList.remove("hidden");
    }, 1000);
  }, 3500);
}
