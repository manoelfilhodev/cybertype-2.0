// =============================
// 📂 js/components/VirtualKeyboard.js
// =============================

export class VirtualKeyboard {
  constructor(controller, layoutMode = "normal") {
    this.controller = controller;
    this.layoutMode = layoutMode;
    this.container = document.createElement("div");
    this.container.id = "virtualKeyboard";
    document.body.appendChild(this.container);

    this.layouts = {
      normal: [
        ["1","2","3","4","5","6","7","8","9","0","-","="],
        ["Q","W","E","R","T","Y","U","I","O","P"],
        ["A","S","D","F","G","H","J","K","L"],
        ["Z","X","C","V","B","N","M"],
        ["␣","⌫","⏎"]
      ],
      mirrored: [
        ["=","-","0","9","8","7","6","5","4","3","2","1"],
        ["P","O","I","U","Y","T","R","E","W","Q"],
        ["L","K","J","H","G","F","D","S","A"],
        ["M","N","B","V","C","X","Z"],
        ["␣","⌫","⏎"]
      ],
      random: [] // será gerado dinamicamente
    };

    if (layoutMode === "random") {
      const allKeys = "1234567890-=QWERTYUIOPASDFGHJKLZXCVBNM".split("");
      const shuffled = allKeys.sort(() => Math.random() - 0.5);
      this.layouts.random = [
        shuffled.slice(0, 12),
        shuffled.slice(12, 22),
        shuffled.slice(22, 31),
        shuffled.slice(31),
        ["␣","⌫","⏎"]
      ];
    }

    this.createKeys(this.layouts[this.layoutMode]);
  }

  createKeys(layout) {
    layout.forEach((rowKeys) => {
      const row = document.createElement("div");
      row.classList.add("vk-row");

      rowKeys.forEach((key) => {
        const btn = document.createElement("button");
        btn.classList.add("vk-key");
        btn.textContent = key;

        btn.addEventListener("click", () => {
          this.handleKeyPress(key);
        });

        row.appendChild(btn);
      });

      this.container.appendChild(row);
    });
  }

  handleKeyPress(key) {
    if (navigator.vibrate) navigator.vibrate(20);

    if (key === "␣") {
      this.controller.togglePause();
      return;
    }

    if (key === "⌫") {
      // possível uso futuro (backspace)
      return;
    }

    if (key === "⏎") {
      // enter pode confirmar / próxima fase
      return;
    }

    // aciona a lógica do jogo
    this.controller.handleInput({ key });
    this.playKeySound();

    // feedback visual
    const btn = [...this.container.querySelectorAll(".vk-key")].find(b => b.textContent === key);
    if (btn) {
      btn.classList.add("pressed");
      setTimeout(() => btn.classList.remove("pressed"), 150);
    }
  }

  playKeySound() {
    try {
      const audio = new Audio("/assets/sfx/keyclick.mp3");
      audio.volume = 0.3;
      audio.play();
    } catch (e) {
      console.warn("🎧 Som desativado:", e);
    }
  }

  destroy() {
    this.container.remove();
  }
}
