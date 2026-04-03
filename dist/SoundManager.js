export class SoundManager {
    constructor() {
        this.flip = new Audio("assets/audio/flip.mp3");
        this.match = new Audio("assets/audio/good.mp3");
        this.wrong = new Audio("assets/audio/fail.mp3");
        this.win = new Audio("assets/audio/good.mp3");
        this.bg = new Audio("assets/audio/fulltrack.mp3");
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
    play(sound) {
        sound.currentTime = 0;
        sound.play();
    }
}
