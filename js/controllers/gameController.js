import { Player } from "../models/player.js";
import { Level } from "../models/level.js";
import { Character } from "../models/character.js";
import { Hud } from "../views/hud.js";
import { Sound } from "../core/sound.js";

export class GameController {
  constructor() {
    this.player = new Player();
    this.level = new Level();
    this.character = new Character();
    this.hud = new Hud();
    this.sound = new Sound();

    this.currentChar = "_";
    this.running = false;
  }

  startGame() {
    document.getElementById("menu-screen").classList.add("hidden");
    document.getElementById("game-screen").classList.remove("hidden");
    this.running = true;
    this.player.reset();
    this.hud.update(this.player.score, this.player.lives);
    this.nextChar();
  }

  nextChar() {
    this.currentChar = this.character.getRandom();
    const charEl = document.getElementById("char");
    charEl.textContent = this.currentChar.toUpperCase();
    charEl.style.color = this.level.getColor();
  }

  handleInput(e) {
    if (!this.running) return;
    const key = e.key.toLowerCase();

    if (key === this.currentChar) {
      this.player.addScore();
      this.sound.play("hit");
      this.hud.message("✅ Acertou!", "#00ffcc");
    } else {
      this.sound.play("miss");
      const alive = this.player.loseLife();
      this.hud.message("❌ Errou!", "#ff0066");
      if (!alive) return this.endGame();
    }

    this.hud.update(this.player.score, this.player.lives);

    if (this.player.score % 10 === 0) {
      this.level.advance();
    }

    setTimeout(() => this.nextChar(), 500);
  }

  endGame() {
    this.running = false;
    this.hud.message(`Fim de jogo! Pontuação: ${this.player.score}`);
    document.getElementById("game-screen").classList.add("hidden");
    document.getElementById("menu-screen").classList.remove("hidden");
  }
}
