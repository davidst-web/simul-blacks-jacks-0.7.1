import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BarChart3, Target, TrendingUp, Calculator } from 'lucide-react';
import { Card, GameStats } from '../types';
import { PlayingCard } from './PlayingCard';
import { getSuitSymbol } from '../utils/cardUtils';

interface ProbabilityPredictionProps {
  availableCards: Card[];
  stats: GameStats;
}

interface CardProbability {
  card: Card;
  count: number;
  probability: number;
  category: 'high' | 'low' | 'neutral';
}

interface ValueProbability {
  value: string;
  count: number;
  probability: number;
  cards: Card[];
  category: 'high' | 'low' | 'neutral';
}

interface SuitProbability {
  suit: Card['suit'];
  count: number;
  probability: number;
  cards: Card[];
}

export const ProbabilityPrediction: React.FC<ProbabilityPredictionProps> = ({ 
  availableCards, 
  stats 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'individual' | 'values' | 'suits' | 'predictions'>('predictions');

  // Calculer les probabilités individuelles pour chaque carte unique
  const getIndividualProbabilities = (): CardProbability[] => {
    const cardMap = new Map<string, { card: Card; count: number }>();
    
    availableCards.forEach(card => {
      const key = `${card.value}-${card.suit}`;
      if (!cardMap.has(key)) {
        cardMap.set(key, { card, count: 0 });
      }
      cardMap.get(key)!.count++;
    });

    return Array.from(cardMap.values()).map(({ card, count }) => {
      const probability = availableCards.length > 0 ? (count / availableCards.length) * 100 : 0;
      const category = ['2', '3', '4', '5', '6'].includes(card.value) ? 'low' :
                     ['7', '8', '9'].includes(card.value) ? 'neutral' : 'high';
      
      return { card, count, probability, category };
    }).sort((a, b) => b.probability - a.probability);
  };

  // Calculer les probabilités par valeur
  const getValueProbabilities = (): ValueProbability[] => {
    const valueMap = new Map<string, { count: number; cards: Card[] }>();
    
    availableCards.forEach(card => {
      if (!valueMap.has(card.value)) {
        valueMap.set(card.value, { count: 0, cards: [] });
      }
      const entry = valueMap.get(card.value)!;
      entry.count++;
      entry.cards.push(card);
    });

    return Array.from(valueMap.entries()).map(([value, { count, cards }]) => {
      const probability = availableCards.length > 0 ? (count / availableCards.length) * 100 : 0;
      const category = ['2', '3', '4', '5', '6'].includes(value) ? 'low' :
                     ['7', '8', '9'].includes(value) ? 'neutral' : 'high';
      
      return { value, count, probability, cards, category };
    }).sort((a, b) => b.probability - a.probability);
  };

  // Calculer les probabilités par couleur
  const getSuitProbabilities = (): SuitProbability[] => {
    const suitMap = new Map<Card['suit'], { count: number; cards: Card[] }>();
    
    availableCards.forEach(card => {
      if (!suitMap.has(card.suit)) {
        suitMap.set(card.suit, { count: 0, cards: [] });
      }
      const entry = suitMap.get(card.suit)!;
      entry.count++;
      entry.cards.push(card);
    });

    return Array.from(suitMap.entries()).map(([suit, { count, cards }]) => {
      const probability = availableCards.length > 0 ? (count / availableCards.length) * 100 : 0;
      return { suit, count, probability, cards };
    }).sort((a, b) => b.probability - a.probability);
  };

  // Prédictions intelligentes
  const getSmartPredictions = () => {
    const valueProbabilities = getValueProbabilities();
    const totalCards = availableCards.length;
    
    if (totalCards === 0) return [];

    // Calculer les probabilités pour les prochaines cartes
    const predictions = [
      {
        type: 'Carte la plus probable',
        items: valueProbabilities.slice(0, 3).map(vp => ({
          description: `${vp.value} (${vp.count} cartes)`,
          probability: vp.probability,
          color: vp.category === 'high' ? 'text-red-600' : vp.category === 'low' ? 'text-green-600' : 'text-gray-600'
        }))
      },
      {
        type: 'Cartes hautes (10, J, Q, K, A)',
        items: [{
          description: `${valueProbabilities.filter(vp => vp.category === 'high').reduce((sum, vp) => sum + vp.count, 0)} cartes`,
          probability: valueProbabilities.filter(vp => vp.category === 'high').reduce((sum, vp) => sum + vp.probability, 0),
          color: 'text-red-600'
        }]
      },
      {
        type: 'Cartes basses (2, 3, 4, 5, 6)',
        items: [{
          description: `${valueProbabilities.filter(vp => vp.category === 'low').reduce((sum, vp) => sum + vp.count, 0)} cartes`,
          probability: valueProbabilities.filter(vp => vp.category === 'low').reduce((sum, vp) => sum + vp.probability, 0),
          color: 'text-green-600'
        }]
      },
      {
        type: 'Cartes neutres (7, 8, 9)',
        items: [{
          description: `${valueProbabilities.filter(vp => vp.category === 'neutral').reduce((sum, vp) => sum + vp.count, 0)} cartes`,
          probability: valueProbabilities.filter(vp => vp.category === 'neutral').reduce((sum, vp) => sum + vp.probability, 0),
          color: 'text-gray-600'
        }]
      }
    ];

    // Prédiction pour les 5 prochaines cartes
    const next5Predictions = [];
    for (let i = 1; i <= 5; i++) {
      const remainingAfterDraw = totalCards - i;
      if (remainingAfterDraw >= 0) {
        const highCardProb = valueProbabilities.filter(vp => vp.category === 'high').reduce((sum, vp) => sum + vp.probability, 0);
        next5Predictions.push({
          position: i,
          highCardChance: highCardProb,
          recommendation: highCardProb > 40 ? 'Favorable au joueur' : highCardProb < 30 ? 'Favorable à la maison' : 'Neutre'
        });
      }
    }

    return { predictions, next5Predictions };
  };

  const individualProbs = getIndividualProbabilities();
  const valueProbs = getValueProbabilities();
  const suitProbs = getSuitProbabilities();
  const smartPredictions = getSmartPredictions();

  const getCategoryColor = (category: 'high' | 'low' | 'neutral') => {
    switch (category) {
      case 'high': return 'bg-red-100 border-red-300';
      case 'low': return 'bg-green-100 border-green-300';
      case 'neutral': return 'bg-gray-100 border-gray-300';
    }
  };

  const getCategoryTextColor = (category: 'high' | 'low' | 'neutral') => {
    switch (category) {
      case 'high': return 'text-red-700';
      case 'low': return 'text-green-700';
      case 'neutral': return 'text-gray-700';
    }
  };

  const suitNames = {
    hearts: 'Cœurs',
    diamonds: 'Carreaux', 
    clubs: 'Trèfles',
    spades: 'Piques'
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]">
      <div className={`bg-slate-800 rounded-xl shadow-2xl transition-all duration-300 ${
        isExpanded ? 'w-full sm:w-[800px] max-h-[85vh] overflow-y-auto' : 'w-auto'
      }`}>
        <div 
          className="flex items-center justify-between p-2 sm:p-3 cursor-pointer hover:bg-slate-700 rounded-t-xl text-white"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-purple-400" />
            <span className="font-bold text-sm sm:text-base">Prédictions & Probabilités</span>
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>

        {isExpanded && (
          <div className="p-2 sm:p-4 pt-0 text-white">
            {/* Onglets */}
            <div className="mb-4 sm:mb-6">
              <div className="flex flex-wrap gap-1 sm:gap-2 bg-slate-700 p-1 rounded-lg">
                {[
                  { id: 'predictions', label: 'Prédictions', icon: Target },
                  { id: 'individual', label: 'Cartes', icon: BarChart3 },
                  { id: 'values', label: 'Valeurs', icon: Calculator },
                  { id: 'suits', label: 'Couleurs', icon: TrendingUp }
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setSelectedTab(id as any)}
                    className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-2 rounded text-xs sm:text-sm font-medium transition-colors ${
                      selectedTab === id 
                        ? 'bg-purple-600 text-white' 
                        : 'text-gray-300 hover:bg-slate-600 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contenu des onglets */}
            {selectedTab === 'predictions' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Prédictions intelligentes */}
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-purple-400 mb-3 sm:mb-4 text-sm sm:text-base flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Prédictions Intelligentes
                  </h4>
                  
                  {smartPredictions.predictions.map((prediction, index) => (
                    <div key={index} className="mb-3 sm:mb-4 bg-slate-600 p-2 sm:p-3 rounded">
                      <h5 className="font-semibold text-yellow-400 mb-2 text-xs sm:text-sm">{prediction.type}</h5>
                      {prediction.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between items-center mb-1">
                          <span className="text-xs sm:text-sm text-gray-300">{item.description}</span>
                          <span className={`font-bold text-sm sm:text-base ${item.color}`}>
                            {item.probability.toFixed(1)}%
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Prédictions pour les 5 prochaines cartes */}
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-cyan-400 mb-3 sm:mb-4 text-sm sm:text-base">
                    Analyse des 5 Prochaines Positions
                  </h4>
                  <div className="space-y-2">
                    {smartPredictions.next5Predictions.map((pred, index) => (
                      <div key={index} className="flex justify-between items-center bg-slate-600 p-2 sm:p-3 rounded">
                        <span className="text-xs sm:text-sm text-gray-300">Position #{pred.position}</span>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="text-xs sm:text-sm">
                            Cartes hautes: <span className="font-bold text-red-400">{pred.highCardChance.toFixed(1)}%</span>
                          </span>
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            pred.recommendation === 'Favorable au joueur' ? 'bg-green-600' :
                            pred.recommendation === 'Favorable à la maison' ? 'bg-red-600' : 'bg-gray-600'
                          }`}>
                            {pred.recommendation}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommandations stratégiques */}
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-green-400 mb-3 text-sm sm:text-base">Recommandations Stratégiques</h4>
                  <div className="space-y-2 text-xs sm:text-sm">
                    {(() => {
                      const highCardPercentage = valueProbs.filter(vp => vp.category === 'high').reduce((sum, vp) => sum + vp.probability, 0);
                      const lowCardPercentage = valueProbs.filter(vp => vp.category === 'low').reduce((sum, vp) => sum + vp.probability, 0);
                      
                      const recommendations = [];
                      
                      if (highCardPercentage > 45) {
                        recommendations.push({
                          text: "Forte concentration de cartes hautes - Idéal pour doubler sur 10 et 11",
                          color: "text-green-400",
                          icon: "🎯"
                        });
                      }
                      
                      if (lowCardPercentage > 45) {
                        recommendations.push({
                          text: "Forte concentration de cartes basses - Évitez de tirer sur 12-16",
                          color: "text-yellow-400",
                          icon: "⚠️"
                        });
                      }
                      
                      if (Math.abs(highCardPercentage - lowCardPercentage) < 5) {
                        recommendations.push({
                          text: "Distribution équilibrée - Suivez la stratégie de base",
                          color: "text-blue-400",
                          icon: "⚖️"
                        });
                      }

                      if (stats.trueCount > 2 && highCardPercentage > 40) {
                        recommendations.push({
                          text: "Conditions optimales - Augmentez vos mises",
                          color: "text-green-400",
                          icon: "💰"
                        });
                      }

                      if (stats.trueCount < -1 && lowCardPercentage < 30) {
                        recommendations.push({
                          text: "Conditions défavorables - Réduisez vos mises",
                          color: "text-red-400",
                          icon: "🛑"
                        });
                      }

                      return recommendations;
                    })().map((rec, index) => (
                      <div key={index} className="flex items-start gap-2 bg-slate-600 p-2 sm:p-3 rounded">
                        <span className="text-base">{rec.icon}</span>
                        <span className={`${rec.color} font-medium`}>{rec.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'individual' && (
              <div className="space-y-4">
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-purple-400 mb-3 sm:mb-4 text-sm sm:text-base">
                    Probabilités par Carte Individuelle (Top 20)
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                    {individualProbs.slice(0, 20).map((prob, index) => (
                      <div key={prob.card.id} className={`p-2 sm:p-3 rounded-lg border-2 ${getCategoryColor(prob.category)}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-1 sm:gap-2">
                            <PlayingCard card={prob.card} size="small" />
                            <div>
                              <div className={`text-xs sm:text-sm font-bold ${getCategoryTextColor(prob.category)}`}>
                                #{index + 1}
                              </div>
                              <div className="text-xs text-gray-600">
                                {prob.card.value} {getSuitSymbol(prob.card.suit)}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className={`text-lg sm:text-xl font-bold ${getCategoryTextColor(prob.category)}`}>
                            {prob.probability.toFixed(2)}%
                          </div>
                          <div className="text-xs text-gray-600">
                            {prob.count} carte{prob.count > 1 ? 's' : ''}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'values' && (
              <div className="space-y-4">
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-blue-400 mb-3 sm:mb-4 text-sm sm:text-base">
                    Probabilités par Valeur
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                    {valueProbs.map((prob, index) => (
                      <div key={prob.value} className={`p-3 sm:p-4 rounded-lg border-2 ${getCategoryColor(prob.category)}`}>
                        <div className="text-center">
                          <div className={`text-2xl sm:text-3xl font-bold mb-2 ${getCategoryTextColor(prob.category)}`}>
                            {prob.value}
                          </div>
                          <div className={`text-lg sm:text-xl font-bold ${getCategoryTextColor(prob.category)}`}>
                            {prob.probability.toFixed(1)}%
                          </div>
                          <div className="text-xs sm:text-sm text-gray-600 mt-1">
                            {prob.count} carte{prob.count > 1 ? 's' : ''} disponible{prob.count > 1 ? 's' : ''}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            Rang #{index + 1}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Analyse par catégorie */}
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-yellow-400 mb-3 text-sm sm:text-base">Analyse par Catégorie Hi-Lo</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                    {['low', 'neutral', 'high'].map(category => {
                      const categoryProbs = valueProbs.filter(vp => vp.category === category);
                      const totalCount = categoryProbs.reduce((sum, vp) => sum + vp.count, 0);
                      const totalProb = categoryProbs.reduce((sum, vp) => sum + vp.probability, 0);
                      const categoryName = category === 'low' ? 'Basses (2-6)' : 
                                         category === 'neutral' ? 'Neutres (7-9)' : 'Hautes (10-A)';
                      const hiLoValue = category === 'low' ? '+1' : category === 'neutral' ? '0' : '-1';
                      
                      return (
                        <div key={category} className={`p-3 sm:p-4 rounded-lg border-2 ${getCategoryColor(category as any)}`}>
                          <div className="text-center">
                            <div className={`text-sm sm:text-base font-bold mb-2 ${getCategoryTextColor(category as any)}`}>
                              {categoryName}
                            </div>
                            <div className={`text-xl sm:text-2xl font-bold ${getCategoryTextColor(category as any)}`}>
                              {totalProb.toFixed(1)}%
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600 mt-1">
                              {totalCount} cartes (Hi-Lo: {hiLoValue})
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'suits' && (
              <div className="space-y-4">
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-green-400 mb-3 sm:mb-4 text-sm sm:text-base">
                    Probabilités par Couleur
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                    {suitProbs.map((prob, index) => {
                      const suitColor = prob.suit === 'hearts' || prob.suit === 'diamonds' ? 'text-red-600' : 'text-gray-800';
                      const bgColor = prob.suit === 'hearts' || prob.suit === 'diamonds' ? 'bg-red-100 border-red-300' : 'bg-gray-100 border-gray-300';
                      
                      return (
                        <div key={prob.suit} className={`p-3 sm:p-4 rounded-lg border-2 ${bgColor}`}>
                          <div className="text-center">
                            <div className={`text-2xl sm:text-3xl mb-2 ${suitColor}`}>
                              {getSuitSymbol(prob.suit)}
                            </div>
                            <div className={`text-sm sm:text-base font-bold mb-2 ${suitColor}`}>
                              {suitNames[prob.suit]}
                            </div>
                            <div className={`text-lg sm:text-xl font-bold ${suitColor}`}>
                              {prob.probability.toFixed(1)}%
                            </div>
                            <div className="text-xs sm:text-sm text-gray-600 mt-1">
                              {prob.count} carte{prob.count > 1 ? 's' : ''}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Rang #{index + 1}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Distribution équilibrée */}
                <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
                  <h4 className="font-bold text-cyan-400 mb-3 text-sm sm:text-base">Équilibre des Couleurs</h4>
                  <div className="space-y-2">
                    {suitProbs.map(prob => {
                      const expectedPercentage = 25; // 25% pour chaque couleur dans un jeu équilibré
                      const deviation = prob.probability - expectedPercentage;
                      const isBalanced = Math.abs(deviation) < 2;
                      
                      return (
                        <div key={prob.suit} className="flex items-center justify-between bg-slate-600 p-2 sm:p-3 rounded">
                          <div className="flex items-center gap-2">
                            <span className={`text-lg ${prob.suit === 'hearts' || prob.suit === 'diamonds' ? 'text-red-400' : 'text-gray-400'}`}>
                              {getSuitSymbol(prob.suit)}
                            </span>
                            <span className="text-xs sm:text-sm text-gray-300">{suitNames[prob.suit]}</span>
                          </div>
                          <div className="flex items-center gap-2 sm:gap-3">
                            <span className="text-xs sm:text-sm font-bold text-white">
                              {prob.probability.toFixed(1)}%
                            </span>
                            <span className={`text-xs px-2 py-1 rounded font-medium ${
                              isBalanced ? 'bg-green-600' : 
                              deviation > 0 ? 'bg-yellow-600' : 'bg-orange-600'
                            }`}>
                              {deviation > 0 ? '+' : ''}{deviation.toFixed(1)}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Statistiques avancées */}
            <div className="mt-4 sm:mt-6 bg-slate-700 p-3 sm:p-4 rounded-lg">
              <h4 className="font-bold text-orange-400 mb-3 text-sm sm:text-base">Statistiques Avancées</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="bg-slate-600 p-2 sm:p-3 rounded text-center">
                  <div className="text-xs text-gray-300 mb-1">Entropie</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {(() => {
                      // Calculer l'entropie de Shannon pour mesurer l'incertitude
                      const entropy = individualProbs.reduce((sum, prob) => {
                        const p = prob.probability / 100;
                        return p > 0 ? sum - (p * Math.log2(p)) : sum;
                      }, 0);
                      return entropy.toFixed(2);
                    })()}
                  </div>
                  <div className="text-xs text-gray-400">bits</div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded text-center">
                  <div className="text-xs text-gray-300 mb-1">Variance</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {(() => {
                      const mean = 100 / individualProbs.length;
                      const variance = individualProbs.reduce((sum, prob) => {
                        return sum + Math.pow(prob.probability - mean, 2);
                      }, 0) / individualProbs.length;
                      return variance.toFixed(1);
                    })()}
                  </div>
                  <div className="text-xs text-gray-400">%²</div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded text-center">
                  <div className="text-xs text-gray-300 mb-1">Carte Max</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {individualProbs[0]?.probability.toFixed(2) || '0'}%
                  </div>
                  <div className="text-xs text-gray-400">
                    {individualProbs[0]?.card.value || 'N/A'} {individualProbs[0] ? getSuitSymbol(individualProbs[0].card.suit) : ''}
                  </div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded text-center">
                  <div className="text-xs text-gray-300 mb-1">Uniformité</div>
                  <div className="text-sm sm:text-base font-bold text-white">
                    {(() => {
                      const expectedProb = 100 / individualProbs.length;
                      const uniformity = 100 - (individualProbs.reduce((sum, prob) => {
                        return sum + Math.abs(prob.probability - expectedProb);
                      }, 0) / individualProbs.length);
                      return Math.max(0, uniformity).toFixed(1);
                    })()}%
                  </div>
                  <div className="text-xs text-gray-400">équilibre</div>
                </div>
              </div>
            </div>

            {/* Prédiction de séquences */}
            <div className="mt-4 sm:mt-6 bg-slate-700 p-3 sm:p-4 rounded-lg">
              <h4 className="font-bold text-pink-400 mb-3 text-sm sm:text-base">Prédiction de Séquences</h4>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Probabilité de 2 cartes hautes consécutives:</span>
                    <span className="font-bold text-red-400">
                      {(() => {
                        const highCardProb = valueProbs.filter(vp => vp.category === 'high').reduce((sum, vp) => sum + vp.probability, 0) / 100;
                        return (highCardProb * highCardProb * 100).toFixed(1);
                      })()}%
                    </span>
                  </div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Probabilité de 2 cartes basses consécutives:</span>
                    <span className="font-bold text-green-400">
                      {(() => {
                        const lowCardProb = valueProbs.filter(vp => vp.category === 'low').reduce((sum, vp) => sum + vp.probability, 0) / 100;
                        return (lowCardProb * lowCardProb * 100).toFixed(1);
                      })()}%
                    </span>
                  </div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Probabilité d'un As dans les 3 prochaines:</span>
                    <span className="font-bold text-yellow-400">
                      {(() => {
                        const aceProb = valueProbs.find(vp => vp.value === 'A')?.probability || 0;
                        const noAceProb = (100 - aceProb) / 100;
                        const atLeastOneAce = (1 - Math.pow(noAceProb, 3)) * 100;
                        return atLeastOneAce.toFixed(1);
                      })()}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};