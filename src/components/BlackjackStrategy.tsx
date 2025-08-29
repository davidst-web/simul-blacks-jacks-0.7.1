import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Target } from 'lucide-react';

export const BlackjackStrategy: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedPlayerHand, setSelectedPlayerHand] = useState<string | null>(null);
  const [selectedDealerCard, setSelectedDealerCard] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<'hard' | 'pairs' | 'soft' | null>(null);

  // Mains dures (sans As) - selon l'image
  const hardHands = {
    '17': ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
    '16': ['R', 'R', 'R', 'R', 'R', 'T', 'T', 'T', 'T', 'T'],
    '15': ['R', 'R', 'R', 'R', 'R', 'T', 'T', 'T', 'T', 'T'],
    '14': ['R', 'R', 'R', 'R', 'R', 'T', 'T', 'T', 'T', 'T'],
    '13': ['R', 'R', 'R', 'R', 'R', 'T', 'T', 'T', 'T', 'T'],
    '12': ['T', 'T', 'R', 'R', 'R', 'T', 'T', 'T', 'T', 'T'],
    '11': ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'T', 'T'],
    '10': ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'T', 'T'],
    '9': ['T', 'D', 'D', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
    '8': ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'],
    '7': ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'],
    '6': ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'],
    '5': ['T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'],
  };

  // Paires - selon l'image
  const pairs = {
    'A-A': ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    '10-10': ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
    '9-9': ['P', 'P', 'P', 'P', 'P', 'R', 'P', 'P', 'R', 'R'],
    '8-8': ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'],
    '7-7': ['P', 'P', 'P', 'P', 'P', 'P', 'T', 'T', 'T', 'T'],
    '6-6': ['P', 'P', 'P', 'P', 'P', 'T', 'T', 'T', 'T', 'T'],
    '5-5': ['D', 'D', 'D', 'D', 'D', 'D', 'D', 'D', 'T', 'T'],
    '4-4': ['T', 'T', 'T', 'P', 'P', 'T', 'T', 'T', 'T', 'T'],
    '3-3': ['P', 'P', 'P', 'P', 'P', 'P', 'T', 'T', 'T', 'T'],
    '2-2': ['P', 'P', 'P', 'P', 'P', 'P', 'T', 'T', 'T', 'T'],
  };

  // Mains souples (avec As) - selon l'image
  const softHands = {
    'A-10': ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
    'A-9': ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
    'A-8': ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
    'A-7': ['D', 'D', 'D', 'D', 'D', 'R', 'R', 'T', 'T', 'T'],
    'A-6': ['T', 'D', 'D', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
    'A-5': ['T', 'T', 'D', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
    'A-4': ['T', 'T', 'D', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
    'A-3': ['T', 'T', 'T', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
    'A-2': ['T', 'T', 'T', 'D', 'D', 'T', 'T', 'T', 'T', 'T'],
  };

  const dealerCards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'A'];

  const getActionColor = (action: string) => {
    switch (action) {
      case 'T': return 'bg-green-500 text-white'; // Tirer
      case 'R': return 'bg-red-500 text-white';   // Rester
      case 'D': return 'bg-blue-500 text-white';  // Doubler
      case 'P': return 'bg-orange-500 text-white'; // Partager
      case 'A': return 'bg-purple-500 text-white'; // Assurance
      default: return 'bg-gray-500 text-white';
    }
  };

  const getActionText = (action: string) => {
    switch (action) {
      case 'T': return 'Tirer';
      case 'R': return 'Rester';
      case 'D': return 'Doubler';
      case 'P': return 'Partager';
      case 'A': return 'Assurance';
      default: return '';
    }
  };

  const getRecommendation = () => {
    if (!selectedPlayerHand || !selectedDealerCard) return null;

    const dealerIndex = dealerCards.indexOf(selectedDealerCard);
    if (dealerIndex === -1) return null;

    let action = '';
    let tableType: 'hard' | 'pairs' | 'soft' | null = null;
    
    // Vérifier dans les mains dures
    if (hardHands[selectedPlayerHand]) {
      action = hardHands[selectedPlayerHand][dealerIndex];
      tableType = 'hard';
    }
    // Vérifier dans les paires
    else if (pairs[selectedPlayerHand]) {
      action = pairs[selectedPlayerHand][dealerIndex];
      tableType = 'pairs';
    }
    // Vérifier dans les mains souples
    else if (softHands[selectedPlayerHand]) {
      action = softHands[selectedPlayerHand][dealerIndex];
      tableType = 'soft';
    }

    return { action, tableType };
  };

  const recommendationData = getRecommendation();
  const recommendation = recommendationData?.action;

  // Mettre à jour la table sélectionnée quand on fait une sélection
  React.useEffect(() => {
    if (recommendationData?.tableType) {
      setSelectedTable(recommendationData.tableType);
    }
  }, [recommendationData?.tableType]);

  const isHandSelected = (hand: string) => selectedPlayerHand === hand;
  const isDealerCardSelected = (card: string) => selectedDealerCard === card;

  const RecommendationSection = () => {
    if (!recommendation) return null;
    
    return (
      <div className="mb-6 bg-slate-700 p-4 rounded-lg border-2 border-yellow-400">
        <h4 className="font-bold text-yellow-400 mb-2">Recommandation</h4>
        <div className="flex items-center gap-4">
          <div className="text-lg">
            <span className="text-gray-300">Joueur: </span>
            <span className="font-bold text-white">{selectedPlayerHand}</span>
            <span className="text-gray-300"> vs Croupier: </span>
            <span className="font-bold text-white">{selectedDealerCard}</span>
          </div>
          <div className={`px-4 py-2 rounded-lg font-bold text-lg ${getActionColor(recommendation)}`}>
            {getActionText(recommendation)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed top-4 right-4 z-40 max-w-[calc(100vw-2rem)]">
      <div className={`bg-slate-800 rounded-xl shadow-2xl transition-all duration-300 ${
        isExpanded ? 'w-full sm:w-[700px] max-h-[85vh] overflow-y-auto' : 'w-auto'
      }`}>
        <div 
          className="flex items-center justify-between p-2 sm:p-3 cursor-pointer hover:bg-slate-700 rounded-t-xl text-white"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-blue-400" />
            <span className="font-bold text-sm sm:text-base">Stratégie BlackJack</span>
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>

        {isExpanded && (
          <div className="p-2 sm:p-3 pt-0 text-white max-h-[60vh] overflow-y-auto">

            {/* Instructions */}
            <div className="mb-2 sm:mb-4 bg-slate-700 p-2 sm:p-3 rounded-lg">
              <p className="text-xs sm:text-sm text-gray-300">
                <span className="font-bold text-yellow-400">Instructions:</span> Cliquez sur une main de joueur et une carte du croupier pour voir la recommandation
              </p>
            </div>

            {/* Légende */}
            <div className="mb-4 sm:mb-6 bg-slate-700 p-2 sm:p-4 rounded-lg">
              <h4 className="font-bold text-yellow-400 mb-2 sm:mb-3 text-xs sm:text-sm">Légende</h4>
              <div className="grid grid-cols-2 gap-1 sm:gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 bg-green-500 rounded flex items-center justify-center font-bold text-xs">T</span>
                  <span>Tirer</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 bg-blue-500 rounded flex items-center justify-center font-bold text-xs">D</span>
                  <span>Doubler</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 bg-red-500 rounded flex items-center justify-center font-bold text-xs">R</span>
                  <span>Rester</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 sm:w-6 sm:h-6 bg-orange-500 rounded flex items-center justify-center font-bold text-xs">P</span>
                  <span>Partager</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {/* Mains dures */}
              <div>
                {selectedTable === 'hard' && <RecommendationSection />}
                <div className="bg-blue-600 text-center py-2 rounded-t-lg">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Mains Dures - Croupier</h4>
                </div>
                <table className="w-full text-[0.6rem] sm:text-xs border-collapse">
                  <thead>
                    <tr className="bg-blue-500">
                      <th className="p-1 sm:p-2 text-left text-white font-bold">Joueur</th>
                      {dealerCards.map(card => (
                        <th 
                          key={card} 
                          className={`p-1 sm:p-2 text-center font-bold w-6 sm:w-8 cursor-pointer transition-colors ${
                            isDealerCardSelected(card) 
                              ? 'bg-yellow-500 text-black' 
                              : 'text-white hover:bg-blue-400'
                          }`}
                          onClick={() => setSelectedDealerCard(card)}
                        >
                          {card}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(hardHands).reverse().map(([hand, actions]) => (
                      <tr key={hand} className="border-b border-slate-600">
                        <td 
                          className={`p-1 sm:p-2 font-bold cursor-pointer transition-colors ${
                            isHandSelected(hand)
                              ? 'bg-yellow-500 text-black'
                              : 'text-white bg-slate-700 hover:bg-slate-600'
                          }`}
                          onClick={() => setSelectedPlayerHand(hand)}
                        >
                          {hand}
                        </td>
                        {actions.map((action, index) => (
                          <td key={index} className="p-1">
                            <div className={`w-4 h-4 sm:w-6 sm:h-6 rounded text-center leading-4 sm:leading-6 font-bold text-[0.6rem] sm:text-xs ${getActionColor(action)}`}>
                              {action}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paires */}
              <div>
                {selectedTable === 'pairs' && <RecommendationSection />}
                <div className="bg-blue-600 text-center py-2 rounded-t-lg">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Paires - Croupier</h4>
                </div>
                <table className="w-full text-[0.6rem] sm:text-xs border-collapse">
                  <thead>
                    <tr className="bg-blue-500">
                      <th className="p-1 sm:p-2 text-left text-white font-bold">Joueur</th>
                      {dealerCards.map(card => (
                        <th 
                          key={card} 
                          className={`p-1 sm:p-2 text-center font-bold w-6 sm:w-8 cursor-pointer transition-colors ${
                            isDealerCardSelected(card) 
                              ? 'bg-yellow-500 text-black' 
                              : 'text-white hover:bg-blue-400'
                          }`}
                          onClick={() => setSelectedDealerCard(card)}
                        >
                          {card}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(pairs).map(([hand, actions]) => (
                      <tr key={hand} className="border-b border-slate-600">
                        <td 
                          className={`p-1 sm:p-2 font-bold cursor-pointer transition-colors ${
                            isHandSelected(hand)
                              ? 'bg-yellow-500 text-black'
                              : 'text-white bg-slate-700 hover:bg-slate-600'
                          }`}
                          onClick={() => setSelectedPlayerHand(hand)}
                        >
                          {hand}
                        </td>
                        {actions.map((action, index) => (
                          <td key={index} className="p-1">
                            <div className={`w-4 h-4 sm:w-6 sm:h-6 rounded text-center leading-4 sm:leading-6 font-bold text-[0.6rem] sm:text-xs ${getActionColor(action)}`}>
                              {action}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mains souples */}
              <div>
                {selectedTable === 'soft' && <RecommendationSection />}
                <div className="bg-blue-600 text-center py-2 rounded-t-lg">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Mains Souples - Croupier</h4>
                </div>
                <table className="w-full text-[0.6rem] sm:text-xs border-collapse">
                  <thead>
                    <tr className="bg-blue-500">
                      <th className="p-1 sm:p-2 text-left text-white font-bold">Joueur</th>
                      {dealerCards.map(card => (
                        <th 
                          key={card} 
                          className={`p-1 sm:p-2 text-center font-bold w-6 sm:w-8 cursor-pointer transition-colors ${
                            isDealerCardSelected(card) 
                              ? 'bg-yellow-500 text-black' 
                              : 'text-white hover:bg-blue-400'
                          }`}
                          onClick={() => setSelectedDealerCard(card)}
                        >
                          {card}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(softHands).map(([hand, actions]) => (
                      <tr key={hand} className="border-b border-slate-600">
                        <td 
                          className={`p-1 sm:p-2 font-bold cursor-pointer transition-colors ${
                            isHandSelected(hand)
                              ? 'bg-yellow-500 text-black'
                              : 'text-white bg-slate-700 hover:bg-slate-600'
                          }`}
                          onClick={() => setSelectedPlayerHand(hand)}
                        >
                          {hand}
                        </td>
                        {actions.map((action, index) => (
                          <td key={index} className="p-1">
                            <div className={`w-4 h-4 sm:w-6 sm:h-6 rounded text-center leading-4 sm:leading-6 font-bold text-[0.6rem] sm:text-xs ${getActionColor(action)}`}>
                              {action}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};