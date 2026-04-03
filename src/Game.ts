import { Card } from "./Card.js";

export class Game {
  private cards: Card[] = [];
  private firstCard: Card | null = null;
  private secondCard: Card | null = null;

  constructor(images: string[]) {
    this.cards = images.map((img, index) => new Card(index, img));
  }

  getCards(): Card[] {
    return this.cards;
  }

  flipCard(card: Card): boolean {
    if (card.isFlipped || card.isMatched) return false;

    card.isFlipped = true;

    if (!this.firstCard) {
      this.firstCard = card;
      return false;
    }

    this.secondCard = card;
    return true;
  }

  checkMatch(): boolean {
    if (!this.firstCard || !this.secondCard) return false;

    const match = this.firstCard.image === this.secondCard.image;

    if (match) {
      this.firstCard.isMatched = true;
      this.secondCard.isMatched = true;
    }

    return match;
  }

  resetTurn(): void {
    if (this.firstCard && this.secondCard) {
      if (!this.firstCard.isMatched) this.firstCard.isFlipped = false;
      if (!this.secondCard.isMatched) this.secondCard.isFlipped = false;
    }

    this.firstCard = null;
    this.secondCard = null;
  }
}