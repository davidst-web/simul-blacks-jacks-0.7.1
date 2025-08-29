import React from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';
import { HiLoIndicator } from './HiLoIndicator';

interface DrawnCardProps {
  drawnCards: Card[];
}

export const DrawnCard: React.FC<DrawnCardProps> = ({ drawnCards }) => {
  // Prendre les 3 dernières cartes tirées
  const lastThreeCards = drawnCards.slice(-3).reverse();
  
  if (drawnCards.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-2 text-center">
        <h3 className="text-sm font-bold text-gray-800 mb-2">3 Dernières Cartes Tirées</h3>
        <div className="w-12 h-16 mx-auto bg-gray-200 rounded-lg border-2 border-dashed border-gray-400 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Aucune carte<br />tirée</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-2 text-center">
      <h3 className="text-sm font-bold text-gray-800 mb-2">
        3 Dernières Cartes Tirées ({drawnCards.length} total)
      </h3>
      <div className="flex justify-center gap-1">
        {lastThreeCards.map((card, index) => (
          <div key={card.id} className="relative">
            <PlayingCard card={card} size="small" />
            {/* Indicateur de l'ordre (1 = plus récente) */}
            <div className="absolute -top-1 -left-1 bg-blue-600 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-lg">
              {3 - index}
            </div>
          </div>
        ))}
        {/* Afficher des emplacements vides si moins de 3 cartes */}
        {Array.from({ length: 3 - lastThreeCards.length }).map((_, index) => (
          <div key={`empty-${index}`} className="w-12 h-16 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
            <span className="text-gray-400 text-xs">-</span>
          </div>
        ))}
      </div>
      
      {/* Détails des cartes */}
      <div className="mt-2 space-y-1">
        {lastThreeCards.map((card, index) => (
          <div key={card.id} className="flex items-center justify-between text-xs">
            <span className="text-gray-600">
              #{index + 1}: {card.value} de {card.suit === 'hearts' ? 'Cœur' : 
                                           card.suit === 'diamonds' ? 'Carreau' :
                                           card.suit === 'clubs' ? 'Trèfle' : 'Pique'}
            </span>
            <HiLoIndicator card={card} />
          </div>
        ))}
      </div>
    </div>
  );
};