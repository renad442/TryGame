import { Game } from "./Game.js";
import { GameUI } from "./GameUI.js";
import { SoundManager } from "./SoundManager.js";
const images = [
    "assets/images/0.jpg", "assets/images/1.jpg", "assets/images/2.jpg", "assets/images/3.jpg",
    "assets/images/4.jpg", "assets/images/5.jpg",
    "assets/images/0.jpg", "assets/images/1.jpg", "assets/images/2.jpg", "assets/images/3.jpg",
    "assets/images/4.jpg", "assets/images/5.jpg",
    "assets/images/0.jpg", "assets/images/1.jpg", "assets/images/2.jpg", "assets/tscimages/3.jpg"
];
const board = document.getElementById("game-board");
const game = new Game(images);
const ui = new GameUI(board);
const sound = new SoundManager();
sound.startBackground();
function updateProgress() {
    const cards = game.getCards();
    const matchedCards = cards.filter(card => card.isMatched).length;
    const totalCards = cards.length;
    const progress = Math.floor((matchedCards / totalCards) * 100);
    const progressBar = document.getElementById("progress-bar");
    const progressText = document.getElementById("progress-text");
    progressBar.style.width = `${progress}%`;
    progressText.textContent = `${progress}%`;
}
function updateUI() {
    ui.render(game.getCards(), handleCardClick);
}
function handleCardClick(card) {
    const isSecond = game.flipCard(card);
    if (!card.isFlipped)
        return;
    sound.playFlip();
    updateUI();
    if (isSecond) {
        setTimeout(() => {
            const isMatch = game.checkMatch();
            if (isMatch) {
                sound.playMatch();
            }
            else {
                sound.playWrong();
            }
            game.resetTurn();
            updateUI();
            updateProgress();
        }, 800);
    }
}
updateUI();
