export class VirtualKeyboard {
  constructor(containerId, onKeyPress) {
    this.container = document.getElementById(containerId);
    this.onKeyPress = onKeyPress;
    this.layout = "qwerty";
    this.render();
    this.handleResize();
  }

  getLayouts() {
    return {
      qwerty: [
        "1234567890-=",
        "QWERTYUIOP",
        "ASDFGHJKL",
        "ZXCVBNM"
      ],
      invertido: [
        "0987654321-=",
        "POIUYTREWQ",
        "LKJHGFDSA",
        "MNBVCXZ"
      ]
    };
  }

  render() {
    this.container.innerHTML = "";
    const layout = this.getLayouts()[this.layout];

    layout.forEach(rowKeys => {
      const row = document.createElement("div");
      row.classList.add("row");
      [...rowKeys].forEach(char => {
        const btn = document.createElement("button");
        btn.textContent = char;
        btn.onclick = () => this.onKeyPress(char);
        row.appendChild(btn);
      });
      this.container.appendChild(row);
    });
  }

  handleResize() {
    const reposition = () => {
      if (window.innerWidth < 768) {
        this.container.style.bottom = "5%";
      } else {
        this.container.style.bottom = "10%";
      }
    };
    window.addEventListener("resize", reposition);
    reposition();
  }
}
