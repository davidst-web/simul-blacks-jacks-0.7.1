import React from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';

interface DrawnHistoryProps {
  drawnCards: Card[];
}

export const DrawnHistory: React.FC<DrawnHistoryProps> = ({ drawnCards }) => {
  // Regrouper les cartes tirées par valeur et couleur
  const cardCounts = drawnCards.reduce((counts, card) => {
    const key = `${card.value}-${card.suit}`;
    if (!counts[key]) {
      counts[key] = {
        card,
        count: 0
      };
    }
    counts[key].count++;
    return counts;
  }, {} as Record<string, { card: Card; count: number }>);

  // Convertir en tableau avec un ordre stable
  const suits: Card['suit'][] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  
  const groupedCards = suits.flatMap(suit =>
    values.map(value => {
      const key = `${value}-${suit}`;
      return cardCounts[key];
    }).filter(Boolean)
  );

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        Historique des Tirages ({drawnCards.length} cartes tirées)
      </h3>
      {drawnCards.length === 0 ? (
        <div className="text-gray-500 text-center py-8">
          Aucune carte tirée pour le moment
        </div>
      ) : (
        <div className="flex flex-wrap gap-3 max-h-40 overflow-y-auto">
          {groupedCards.map(({ card, count }) => (
            <div key={`${card.value}-${card.suit}`} className="relative">
              <PlayingCard card={card} size="small" />
              <div className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg">
                {count}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};