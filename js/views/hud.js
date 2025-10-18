export class Hud {
  constructor() {
    this.el = document.getElementById("hud");
  }

  update(score, lives) {
    this.el.innerHTML = `
      <p>Pontuação: <b>${score}</b> | Vidas: <b>${lives}</b></p>
    `;
  }

  message(text, color = "#00ffe7") {
    const status = document.getElementById("status");
    status.textContent = text;
    status.style.color = color;
  }
}

