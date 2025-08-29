import React from 'react';
import { Card } from '../types';
import { PlayingCard } from './PlayingCard';

interface CardSelectorProps {
  availableCards: Card[];
  onCardSelect: (card: Card) => void;
}

export const CardSelector: React.FC<CardSelectorProps> = ({ availableCards, onCardSelect }) => {
  // Définir l'ordre fixe des cartes
  const suits: Card['suit'][] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  const suitNames = {
    hearts: 'Cœurs ♥',
    diamonds: 'Carreaux ♦',
    clubs: 'Trèfles ♣',
    spades: 'Piques ♠'
  };

  // Compter les cartes disponibles pour chaque combinaison valeur/couleur
  const cardCounts = availableCards.reduce((counts, card) => {
    const key = `${card.value}-${card.suit}`;
    if (!counts[key]) {
      counts[key] = 0;
    }
    counts[key]++;
    return counts;
  }, {} as Record<string, number>);

  // Compter le total de cartes par valeur (tous les As, tous les 2, etc.)
  const valueCountsTotal = availableCards.reduce((counts, card) => {
    if (!counts[card.value]) {
      counts[card.value] = 0;
    }
    counts[card.value]++;
    return counts;
  }, {} as Record<string, number>);

  if (availableCards.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <p className="text-xl font-bold text-gray-800 mb-2">🎉 Toutes les cartes ont été tirées !</p>
        <p className="text-gray-600">Cliquez sur "Nouveau Jeu" pour recommencer.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">
        Choisissez une carte à tirer ({availableCards.length} restantes)
      </h3>
      
      <div className="flex gap-6">
        {/* Section principale des cartes - à gauche */}
        <div className="flex-1 space-y-8">
        {suits.map((suit) => (
          <div key={suit}>
            <h4 className="font-semibold text-gray-700 mb-4 text-lg">
              {suitNames[suit]}
            </h4>
            <div className="flex flex-wrap gap-4">
              {values.map((value) => {
                const key = `${value}-${suit}`;
                const count = cardCounts[key] || 0;
                
                // Si aucune carte de ce type n'est disponible, ne pas l'afficher
                if (count === 0) {
                  return null;
                }

                // Créer une carte représentative pour l'affichage
                const representativeCard: Card = {
                  id: `${value}-${suit}-representative`,
                  suit,
                  value,
                  color: suit === 'hearts' || suit === 'diamonds' ? 'red' : 'black'
                };

                // Trouver la première carte disponible de ce type pour la sélection
                const actualCard = availableCards.find(card => 
                  card.value === value && card.suit === suit
                );

                // Calculer le pourcentage de chance de tirer cette carte
                const percentage = availableCards.length > 0 ? (count / availableCards.length) * 100 : 0;
                return (
                  <div key={`${key}-${count}`} className="relative">
                    <PlayingCard
                      card={representativeCard}
                      size="medium"
                      isClickable
                      onClick={() => actualCard && onCardSelect(actualCard)}
                    />
                    <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-sm font-bold rounded-full w-7 h-7 flex items-center justify-center shadow-lg">
                      {count}
                    </div>
                    <div className="absolute -bottom-2 -left-2 bg-green-600 text-white text-sm font-bold rounded-full w-10 h-5 flex items-center justify-center shadow-lg">
                      {percentage.toFixed(1)}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        </div>
        
        {/* Section des pourcentages totaux par valeur - à droite */}
        <div className="w-96 bg-gray-50 p-6 rounded-lg h-fit">
          <h4 className="font-bold text-gray-800 mb-4 text-center">
            Pourcentages totaux par valeur
          </h4>
          <div className="grid grid-cols-4 gap-4 mt-8">
            {values.map((value) => {
              const totalCount = valueCountsTotal[value] || 0;
              const percentage = availableCards.length > 0 ? (totalCount / availableCards.length) * 100 : 0;
              
              // Trouver la première carte disponible de cette valeur
              const firstAvailableCard = availableCards.find(card => card.value === value);
              
              // Utiliser la première carte disponible ou créer une carte représentative avec une couleur variée
              const representativeCard: Card = firstAvailableCard || {
                id: `${value}-total-representative`,
                suit: ['hearts', 'diamonds', 'clubs', 'spades'][values.indexOf(value) % 4] as Card['suit'],
                value,
                color: (['hearts', 'diamonds', 'clubs', 'spades'][values.indexOf(value) % 4] === 'hearts' || 
                       ['hearts', 'diamonds', 'clubs', 'spades'][values.indexOf(value) % 4] === 'diamonds') ? 'red' : 'black'
              };

              return (
                <div 
                  key={value} 
                  className={`bg-white p-3 rounded-lg shadow-md transition-all duration-200 ${
                    firstAvailableCard ? 'cursor-pointer hover:shadow-lg hover:scale-105 hover:bg-blue-50' : 'opacity-50'
                  }`}
                  onClick={() => firstAvailableCard && onCardSelect(firstAvailableCard)}
                  title={firstAvailableCard ? `Cliquer pour tirer un ${value}` : `Aucun ${value} disponible`}
                >
                  <div className="relative flex justify-center mb-2">
                    <PlayingCard
                      card={representativeCard}
                      size="medium"
                    />
                    <div className={`absolute -top-2 -right-2 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg ${
                      totalCount > 0 ? 'bg-blue-600' : 'bg-gray-400'
                    }`}>
                      {totalCount}
                    </div>
                    <div className={`absolute -bottom-2 -left-2 text-white text-sm font-bold rounded-full w-10 h-5 flex items-center justify-center shadow-lg ${
                      totalCount > 0 ? 'bg-green-600' : 'bg-gray-400'
                    }`}>
                      {percentage.toFixed(1)}%
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* Carte groupée pour les cartes basses (2, 3, 4, 5, 6) */}
            {(() => {
              const lowCards = ['2', '3', '4', '5', '6'];
              const totalLowCount = lowCards.reduce((sum, value) => sum + (valueCountsTotal[value] || 0), 0);
              const lowPercentage = availableCards.length > 0 ? (totalLowCount / availableCards.length) * 100 : 0;
              const firstLowCard = availableCards.find(card => lowCards.includes(card.value));
              
              const representativeLowCard: Card = {
                id: 'low-cards-group',
                suit: 'hearts',
                value: '2-6',
                color: 'red'
              };

              return (
                <div 
                  className={`bg-gradient-to-br from-green-100 to-green-200 p-3 rounded-lg shadow-md border-2 border-green-400 transition-all duration-200 ${
                    firstLowCard ? 'cursor-pointer hover:shadow-lg hover:scale-105 hover:from-green-200 hover:to-green-300' : 'opacity-50'
                  }`}
                  onClick={() => firstLowCard && onCardSelect(firstLowCard)}
                  title={firstLowCard ? `Cliquer pour tirer une carte basse (2-6)` : `Aucune carte basse disponible`}
                >
                  <div className="relative flex justify-center mb-2">
                    <div className="w-14 h-20 bg-white border-2 border-green-500 rounded-lg flex flex-col justify-between p-1 shadow-md">
                      <div className="text-green-600 font-bold text-xs">
                        <div>2-6</div>
                        <div className="text-[0.4rem]">♥</div>
                      </div>
                      
                      <div className="text-green-600 text-center font-bold text-base">
                        +1
                      </div>
                      
                      <div className="text-green-600 font-bold transform rotate-180 self-end text-right text-xs">
                        <div>2-6</div>
                        <div className="text-[0.4rem]">♥</div>
                      </div>
                    </div>
                    <div className={`absolute -top-2 -right-2 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg ${
                      totalLowCount > 0 ? 'bg-green-600' : 'bg-gray-400'
                    }`}>
                      {totalLowCount}
                    </div>
                    <div className={`absolute -bottom-2 -left-2 text-white text-sm font-bold rounded-full w-10 h-5 flex items-center justify-center shadow-lg ${
                      totalLowCount > 0 ? 'bg-green-600' : 'bg-gray-400'
                    }`}>
                      {lowPercentage.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center text-xs font-semibold text-green-700">
                    Cartes Basses
                  </div>
                </div>
              );
            })()}

            {/* Carte groupée pour les cartes neutres (7, 8, 9) */}
            {(() => {
              const neutralCards = ['7', '8', '9'];
              const totalNeutralCount = neutralCards.reduce((sum, value) => sum + (valueCountsTotal[value] || 0), 0);
              const neutralPercentage = availableCards.length > 0 ? (totalNeutralCount / availableCards.length) * 100 : 0;
              const firstNeutralCard = availableCards.find(card => neutralCards.includes(card.value));

              return (
                <div 
                  className={`bg-gradient-to-br from-gray-100 to-gray-200 p-3 rounded-lg shadow-md border-2 border-gray-400 transition-all duration-200 ${
                    firstNeutralCard ? 'cursor-pointer hover:shadow-lg hover:scale-105 hover:from-gray-200 hover:to-gray-300' : 'opacity-50'
                  }`}
                  onClick={() => firstNeutralCard && onCardSelect(firstNeutralCard)}
                  title={firstNeutralCard ? `Cliquer pour tirer une carte neutre (7-9)` : `Aucune carte neutre disponible`}
                >
                  <div className="relative flex justify-center mb-2">
                    <div className="w-14 h-20 bg-white border-2 border-gray-500 rounded-lg flex flex-col justify-between p-1 shadow-md">
                      <div className="text-gray-600 font-bold text-xs">
                        <div>7-9</div>
                        <div className="text-[0.4rem]">♠</div>
                      </div>
                      
                      <div className="text-gray-600 text-center font-bold text-base">
                        0
                      </div>
                      
                      <div className="text-gray-600 font-bold transform rotate-180 self-end text-right text-xs">
                        <div>7-9</div>
                        <div className="text-[0.4rem]">♠</div>
                      </div>
                    </div>
                    <div className={`absolute -top-2 -right-2 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg ${
                      totalNeutralCount > 0 ? 'bg-gray-600' : 'bg-gray-400'
                    }`}>
                      {totalNeutralCount}
                    </div>
                    <div className={`absolute -bottom-2 -left-2 text-white text-sm font-bold rounded-full w-10 h-5 flex items-center justify-center shadow-lg ${
                      totalNeutralCount > 0 ? 'bg-gray-600' : 'bg-gray-400'
                    }`}>
                      {neutralPercentage.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center text-xs font-semibold text-gray-700">
                    Cartes Neutres
                  </div>
                </div>
              );
            })()}

            {/* Carte groupée pour les cartes hautes (10, J, Q, K, A) */}
            {(() => {
              const highCards = ['10', 'J', 'Q', 'K', 'A'];
              const totalHighCount = highCards.reduce((sum, value) => sum + (valueCountsTotal[value] || 0), 0);
              const highPercentage = availableCards.length > 0 ? (totalHighCount / availableCards.length) * 100 : 0;
              const firstHighCard = availableCards.find(card => highCards.includes(card.value));

              return (
                <div 
                  className={`bg-gradient-to-br from-red-100 to-red-200 p-3 rounded-lg shadow-md border-2 border-red-400 transition-all duration-200 ${
                    firstHighCard ? 'cursor-pointer hover:shadow-lg hover:scale-105 hover:from-red-200 hover:to-red-300' : 'opacity-50'
                  }`}
                  onClick={() => firstHighCard && onCardSelect(firstHighCard)}
                  title={firstHighCard ? `Cliquer pour tirer une carte haute (10-A)` : `Aucune carte haute disponible`}
                >
                  <div className="relative flex justify-center mb-2">
                    <div className="w-14 h-20 bg-white border-2 border-red-500 rounded-lg flex flex-col justify-between p-1 shadow-md">
                      <div className="text-red-600 font-bold text-xs">
                        <div>10-A</div>
                        <div className="text-[0.4rem]">♦</div>
                      </div>
                      
                      <div className="text-red-600 text-center font-bold text-base">
                        -1
                      </div>
                      
                      <div className="text-red-600 font-bold transform rotate-180 self-end text-right text-xs">
                        <div>10-A</div>
                        <div className="text-[0.4rem]">♦</div>
                      </div>
                    </div>
                    <div className={`absolute -top-2 -right-2 text-white text-sm font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg ${
                      totalHighCount > 0 ? 'bg-red-600' : 'bg-gray-400'
                    }`}>
                      {totalHighCount}
                    </div>
                    <div className={`absolute -bottom-2 -left-2 text-white text-sm font-bold rounded-full w-10 h-5 flex items-center justify-center shadow-lg ${
                      totalHighCount > 0 ? 'bg-red-600' : 'bg-gray-400'
                    }`}>
                      {highPercentage.toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center text-xs font-semibold text-red-700">
                    Cartes Hautes
                  </div>
                </div>
              );
            })()}
          </div>
          
          {/* Bouton pour tirer une carte aléatoire */}
          {availableCards.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-300">
              <button
                onClick={() => {
                  const randomIndex = Math.floor(Math.random() * availableCards.length);
                  const randomCard = availableCards[randomIndex];
                  onCardSelect(randomCard);
                }}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-4 rounded-lg font-semibold transition-all duration-200 text-lg"
              >
                🎲 Carte Aléatoire
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};