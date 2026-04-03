import { Card } from "./Card.js";
export class Game {
    constructor(images) {
        this.cards = [];
        this.firstCard = null;
        this.secondCard = null;
        this.cards = images.map((img, index) => new Card(index, img));
    }
    getCards() {
        return this.cards;
    }
    flipCard(card) {
        if (card.isFlipped || card.isMatched)
            return false;
        card.isFlipped = true;
        if (!this.firstCard) {
            this.firstCard = card;
            return false;
        }
        this.secondCard = card;
        return true;
    }
    checkMatch() {
        if (!this.firstCard || !this.secondCard)
            return false;
        const match = this.firstCard.image === this.secondCard.image;
        if (match) {
            this.firstCard.isMatched = true;
            this.secondCard.isMatched = true;
        }
        return match;
    }
    resetTurn() {
        if (this.firstCard && this.secondCard) {
            if (!this.firstCard.isMatched)
                this.firstCard.isFlipped = false;
            if (!this.secondCard.isMatched)
                this.secondCard.isFlipped = false;
        }
        this.firstCard = null;
        this.secondCard = null;
    }
}
