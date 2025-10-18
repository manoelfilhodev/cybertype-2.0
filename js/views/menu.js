// js/views/menu.js
export class Menu {
  constructor() {
    this.menuScreen = document.getElementById("menu-screen");
    this.startBtn = document.getElementById("startGame");
    this.modeSelect = document.getElementById("modeSelect");
    this.levelSelect = document.getElementById("levelSelect");
    this.soundCheckbox = document.getElementById("soundToggle");
    this.musicCheckbox = document.getElementById("musicToggle");
  }

  // 🔧 lê as configurações selecionadas no menu
  getSettings() {
    const mode = this.modeSelect ? this.modeSelect.value : "misto";
    const level = this.levelSelect ? this.levelSelect.value : "facil";
    const sound = this.soundCheckbox ? this.soundCheckbox.checked : true;
    const music = this.musicCheckbox ? this.musicCheckbox.checked : true;

    return { mode, level, sound, music };
  }

  // 🚀 associa callback ao botão de iniciar
  onStart(callback) {
    if (this.startBtn) {
      this.startBtn.addEventListener("click", () => {
        const settings = this.getSettings();
        callback(settings);
      });
    }
  }

  // 🧠 alterna visibilidade do menu
  show() {
    if (this.menuScreen) this.menuScreen.classList.remove("hidden");
  }

  hide() {
    if (this.menuScreen) this.menuScreen.classList.add("hidden");
  }

  // 🎚️ cria dinamicamente o layout do menu, se ainda não existir
  static initLayout() {
    const menu = document.getElementById("menu-screen");
    if (!menu) return;

    menu.innerHTML = `
      <h1>⚡ CYBERTYPE 2.0 ⚡</h1>
      <div class="menu-config">
        <label>Modo:</label>
        <select id="modeSelect">
          <option value="letras">Letras</option>
          <option value="numeros">Números</option>
          <option value="sinais">Sinais</option>
          <option value="vogais">Vogais</option>
          <option value="consoantes">Consoantes</option>
          <option value="misto" selected>Misto</option>
        </select>
      </div>

      <div class="menu-config">
        <label>Nível:</label>
        <select id="levelSelect">
          <option value="facil">Fácil</option>
          <option value="medio" selected>Médio</option>
          <option value="dificil">Difícil</option>
        </select>
      </div>

      <div class="menu-config">
        <label><input type="checkbox" id="soundToggle" checked> Sons</label>
        <label><input type="checkbox" id="musicToggle" checked> Música</label>
      </div>

      <button id="startGame">▶ Iniciar</button>
    `;
  }
}
