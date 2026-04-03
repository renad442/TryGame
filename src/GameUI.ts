import { Card } from "./Card.js";

export class GameUI {
  constructor(private board: HTMLElement) {}

  render(cards: Card[], onClick: (card: Card) => void): void {
    this.board.innerHTML = "";

    cards.forEach(card => {
      const img = document.createElement("img");

      img.src = card.isFlipped || card.isMatched
        ? card.image
        : "images/back.jpg";

      img.classList.add("card");

      img.addEventListener("click", () => onClick(card));

      this.board.appendChild(img);
    });
  }
}