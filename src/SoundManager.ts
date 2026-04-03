export class SoundManager {
  private flip = new Audio("assets/audio/flip.mp3");
  private match = new Audio("assets/audio/good.mp3");
  private wrong = new Audio("assets/audio/fail.mp3");
  private win = new Audio("assets/audio/good.mp3");
  private bg = new Audio("assets/audio/fulltrack.mp3");

   constructor() {
    this.bg.loop = true;     
    this.bg.volume = 0.3;    
  }

  startBackground() {
      this.bg.play();
  }

  playFlip() {
    this.play(this.flip);
  }

  playMatch() {
    this.play(this.match);
  }

  playWrong() {
    this.play(this.wrong);
  }

  playWin() {
    this.play(this.win);
  }

  private play(sound: HTMLAudioElement) {
    sound.currentTime = 0;
    sound.play();
  }
}