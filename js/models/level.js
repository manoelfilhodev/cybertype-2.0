export class Level {
  constructor() {
    this.stage = 1;
    this.timeLimit = 3000;
  }

  advance() {
    this.stage++;
    this.timeLimit = Math.max(800, this.timeLimit - 200);
  }

  getColor() {
    const colors = ["#00ffe7", "#ff00ff", "#00ff88", "#ff3300"];
    return colors[Math.min(this.stage - 1, colors.length - 1)];
  }
}

