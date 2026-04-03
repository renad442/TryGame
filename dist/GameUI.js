export class GameUI {
    constructor(board) {
        this.board = board;
    }
    render(cards, onClick) {
        this.board.innerHTML = "";
        cards.forEach(card => {
            const img = document.createElement("img");
            img.src = card.isFlipped || card.isMatched
                ? card.image
                : "assets/back.jpg";
            img.classList.add("card");
            img.addEventListener("click", () => onClick(card));
            this.board.appendChild(img);
        });
    }
}
