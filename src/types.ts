export interface Card {
  id: string;
  suit: 'hearts' | 'diamonds' | 'clubs' | 'spades';
  value: string;
  color: 'red' | 'black';
}

export interface GameStats {
  totalCards: number;
  remainingCards: number;
  drawnCards: number;
  percentageDrawn: number;
  percentageRemaining: number;
  hiLoCount: number;
  trueCount: number;
}