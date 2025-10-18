// js/views/gameView.js
export class GameView {
  constructor() {
    this.charEl = document.getElementById("char");
    this.statusEl = document.getElementById("status");
    this.hudEl = document.getElementById("hud");
    this.menuScreen = document.getElementById("menu-screen");
    this.gameScreen = document.getElementById("game-screen");
  }

  // 🚀 exibe o jogo e oculta o menu
  showGame() {
    this.menuScreen.classList.add("hidden");
    this.gameScreen.classList.remove("hidden");
  }

  // 🔙 retorna ao menu inicial
  showMenu() {
    this.menuScreen.classList.remove("hidden");
    this.gameScreen.classList.add("hidden");
  }

  // 🎯 atualiza o caractere atual
  setCharacter(char, color = "#00ffe7") {
    if (!this.charEl) return;
    this.charEl.textContent = char.toUpperCase();
    this.charEl.style.color = color;
    this.charEl.style.textShadow = `0 0 30px ${color}`;
    this._pulse();
  }

  // 🧠 atualiza o status textual (acerto, erro, fim etc)
  setStatus(message, color = "#00ffe7") {
    if (!this.statusEl) return;
    this.statusEl.textContent = message;
    this.statusEl.style.color = color;
    this.statusEl.style.textShadow = `0 0 15px ${color}`;
  }

  // 🧱 atualiza o painel de HUD
  setHudContent(html) {
    if (!this.hudEl) return;
    this.hudEl.innerHTML = html;
  }

  // 💥 efeito visual no caractere (glow / impacto)
  _pulse() {
    if (!this.charEl) return;
    this.charEl.animate(
      [
        { transform: "scale(1)", filter: "brightness(1)" },
        { transform: "scale(1.2)", filter: "brightness(2)" },
        { transform: "scale(1)", filter: "brightness(1)" }
      ],
      {
        duration: 200,
        easing: "ease-out"
      }
    );
  }

  // ⚡ tela de pausa (overlay simples)
  showPauseOverlay() {
    const overlay = document.createElement("div");
    overlay.id = "pauseOverlay";
    overlay.textContent = "⏸️ PAUSADO";
    Object.assign(overlay.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: "100vw",
      height: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "4rem",
      color: "#ff00ff",
      textShadow: "0 0 30px #ff00ff",
      background: "rgba(0,0,0,0.6)",
      zIndex: "9999",
      animation: "blink 1s infinite alternate"
    });
    document.body.appendChild(overlay);
  }

  hidePauseOverlay() {
    const overlay = document.getElementById("pauseOverlay");
    if (overlay) overlay.remove();
  }
}
