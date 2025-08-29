import React, { useState, useMemo } from 'react';
import { Card, GameStats } from './types';
import { createDeck, calculateHiLoCount, calculateTrueCount } from './utils/cardUtils';
import { Statistics } from './components/Statistics';
import { DrawnCard } from './components/DrawnCard';
import { CardSelector } from './components/CardSelector';
import { DrawnHistory } from './components/DrawnHistory';
import { BlackjackStrategy } from './components/BlackjackStrategy';
import { HiLoExplanation } from './components/HiLoExplanation';
import { BettingManagement } from './components/BettingManagement';
import { ProbabilityPrediction } from './components/ProbabilityPrediction';
import { RotateCcw, Shuffle, Settings } from 'lucide-react';

function App() {
  const [numberOfDecks, setNumberOfDecks] = useState<number>(8);
  const [availableCards, setAvailableCards] = useState<Card[]>(createDeck(8));
  const [drawnCards, setDrawnCards] = useState<Card[]>([]);
  const [lastDrawnCard, setLastDrawnCard] = useState<Card | null>(null);

  const stats: GameStats = useMemo(() => {
    const totalCards = createDeck(numberOfDecks).length;
    const remainingCards = availableCards.length;
    const drawn = drawnCards.length;
    const hiLoCount = calculateHiLoCount(drawnCards);
    const remainingDecks = remainingCards > 0 ? remainingCards / 52 : 0.1;
    const trueCount = calculateTrueCount(hiLoCount, remainingDecks);
    
    return {
      totalCards,
      remainingCards,
      drawnCards: drawn,
      percentageDrawn: totalCards > 0 ? (drawn / totalCards) * 100 : 0,
      percentageRemaining: totalCards > 0 ? (remainingCards / totalCards) * 100 : 0,
      hiLoCount,
      trueCount,
    };
  }, [availableCards.length, drawnCards.length, numberOfDecks]);

  const handleCardSelect = (card: Card) => {
    setAvailableCards(prev => prev.filter(c => c.id !== card.id));
    setDrawnCards(prev => [...prev, card]);
    setLastDrawnCard(card);
  };

  const handleReset = () => {
    setAvailableCards(createDeck(numberOfDecks));
    setDrawnCards([]);
    setLastDrawnCard(null);
  };

  const handleDeckCountChange = (newCount: number) => {
    setNumberOfDecks(newCount);
    setAvailableCards(createDeck(newCount));
    setDrawnCards([]);
    setLastDrawnCard(null);
  };
  const handleShuffle = () => {
    setAvailableCards(prev => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-emerald-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🎴 Simulateur de Tirage de Cartes
          </h1>
          <p className="text-green-100">
            Choisissez les cartes à tirer et observez les statistiques en temps réel
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-center gap-4">
            <Settings className="h-6 w-6 text-gray-600" />
            <label className="text-lg font-semibold text-gray-800">
              Nombre de jeux de cartes :
            </label>
            <select
              value={numberOfDecks}
              onChange={(e) => handleDeckCountChange(Number(e.target.value))}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold text-gray-800 bg-white hover:border-blue-400 focus:border-blue-500 focus:outline-none transition-colors"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>
                  {num} jeu{num > 1 ? 'x' : ''} ({num * 52} cartes)
                </option>
              ))}
            </select>
          </div>
        </div>
        <Statistics stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DrawnCard drawnCards={drawnCards} />
          <DrawnHistory drawnCards={drawnCards} />
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <RotateCcw size={20} />
            Nouveau Jeu
          </button>
          
          {availableCards.length > 0 && (
            <button
              onClick={handleShuffle}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Shuffle size={20} />
              Mélanger
            </button>
          )}
        </div>

        <CardSelector 
          availableCards={availableCards}
          onCardSelect={handleCardSelect}
        />

        <BlackjackStrategy />
        <HiLoExplanation />
        <BettingManagement stats={stats} />
        <ProbabilityPrediction availableCards={availableCards} stats={stats} />
      </div>
    </div>
  );
}

export default App;