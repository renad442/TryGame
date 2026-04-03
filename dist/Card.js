export class Card {
    constructor(id, image, isFlipped = false, isMatched = false) {
        this.id = id;
        this.image = image;
        this.isFlipped = isFlipped;
        this.isMatched = isMatched;
    }
}
