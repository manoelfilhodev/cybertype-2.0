export class Character {
  constructor() {
    this.set = "abcdefghijklmnopqrstuvwxyz0123456789";
  }

  getRandom() {
    const i = Math.floor(Math.random() * this.set.length);
    return this.set[i];
  }
}