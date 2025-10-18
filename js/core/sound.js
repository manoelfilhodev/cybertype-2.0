export class Sound {
  constructor() {
    this.tracks = {
      hit: new Audio("./assets/audio/hit.wav"),
      miss: new Audio("./assets/audio/miss.wav"),
      bg: new Audio("./assets/audio/bg_cyber.mp3")
    };
    this.tracks.bg.loop = true;
  }

  init(volume = 0.5) {
    Object.values(this.tracks).forEach(a => a.volume = volume);
    this.tracks.bg.play().catch(()=>{});
  }

  play(name) {
    const track = this.tracks[name];
    if (track) {
      track.currentTime = 0;
      track.play().catch(()=>{});
    }
  }
}