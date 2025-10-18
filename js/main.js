// =============================
// 📂 js/main.js
// =============================

import { startIntro } from "./core/intro.js";
import { GameController } from "./controllers/gameController.js";
import { VirtualKeyboard } from "./components/virtualKeyboard.js";

// Espera o DOM carregar completamente
document.addEventListener("DOMContentLoaded", () => {
  console.log("🚀 CyberType 2.0 carregado");

  // === INTRO ANIMADA ===
  startIntro();

  // === INSTANCIA DO CONTROLADOR PRINCIPAL ===
  const controller = new GameController();

  // === BOTÃO DE INÍCIO DO MENU ===
  const startButton = document.getElementById("startGame");
  if (startButton) {
    startButton.addEventListener("click", () => {
      console.log("🎮 Iniciando o jogo...");

      // Oculta menu e exibe tela do jogo
      document.getElementById("menu-screen").classList.add("hidden");
      document.getElementById("game-screen").classList.remove("hidden");

      // Inicia o jogo
      controller.startGame();

      // 💥 Vibração leve ao iniciar (somente em dispositivos compatíveis)
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }

      // 🧠 Cria teclado virtual se for dispositivo móvel
      if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
        new VirtualKeyboard(controller);
      }
    });
  }

  // === CONTROLE DE TECLAS FÍSICO (DESKTOP) ===
  document.addEventListener("keydown", (e) => {
    // Evita conflito com espaço (pausa)
    if (["Space", " "].includes(e.code)) {
      e.preventDefault();
      controller.togglePause();
      return;
    }

    controller.handleInput(e);
  });

  // === AJUSTE EM RESIZE (CANVAS DE FUNDO) ===
  window.addEventListener("resize", () => {
    if (typeof window.updateCanvasSize === "function") {
      window.updateCanvasSize();
    }
  });
});
