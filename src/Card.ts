export class Card {
  constructor(
    public id: number,
    public image: string,
    public isFlipped: boolean = false,
    public isMatched: boolean = false
  ) {}
}