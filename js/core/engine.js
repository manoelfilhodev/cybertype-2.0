export class Engine {
  constructor(updateCallback) {
    this.updateCallback = updateCallback;
    this.lastTime = 0;
    this.running = false;
  }

  start() {
    this.running = true;
    requestAnimationFrame(this.loop.bind(this));
  }

  stop() {
    this.running = false;
  }

  loop(time) {
    if (!this.running) return;
    const delta = time - this.lastTime;
    this.lastTime = time;
    if (this.updateCallback) this.updateCallback(delta);
    requestAnimationFrame(this.loop.bind(this));
  }
}