import { Card } from '../types';

export const createDeck = (numberOfDecks: number = 8): Card[] => {
  const suits: Card['suit'][] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  
  const deck: Card[] = [];
  
  for (let deckNumber = 1; deckNumber <= numberOfDecks; deckNumber++) {
    suits.forEach(suit => {
      values.forEach(value => {
        deck.push({
          id: `${value}-${suit}-deck${deckNumber}`,
          suit,
          value,
          color: suit === 'hearts' || suit === 'diamonds' ? 'red' : 'black'
        });
      });
    });
  }
  
  return deck;
};

export const getSuitSymbol = (suit: Card['suit']): string => {
  const symbols = {
    hearts: '♥',
    diamonds: '♦',
    clubs: '♣',
    spades: '♠'
  };
  return symbols[suit];
};

export const getSuitColor = (suit: Card['suit']): string => {
  return suit === 'hearts' || suit === 'diamonds' ? 'text-red-600' : 'text-gray-900';
};

export const getHiLoValue = (value: string): number => {
  // +1 pour les cartes basses (2, 3, 4, 5, 6)
  if (['2', '3', '4', '5', '6'].includes(value)) {
    return 1;
  }
  // 0 pour les cartes neutres (7, 8, 9)
  if (['7', '8', '9'].includes(value)) {
    return 0;
  }
  // -1 pour les cartes hautes (10, J, Q, K, A)
  if (['10', 'J', 'Q', 'K', 'A'].includes(value)) {
    return -1;
  }
  return 0;
};

export const calculateHiLoCount = (drawnCards: Card[]): number => {
  return drawnCards.reduce((count, card) => count + getHiLoValue(card.value), 0);
};

export const calculateTrueCount = (hiLoCount: number, remainingDecks: number): number => {
  if (remainingDecks <= 0.1) {
    const result = hiLoCount / 0.1;
    return Number.isFinite(result) ? result : 0;
  }
  const result = Math.round((hiLoCount / remainingDecks) * 100) / 100;
  return Number.isFinite(result) ? result : 0;
}