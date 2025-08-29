import React, { useState } from 'react';
import { ChevronDown, ChevronUp, DollarSign, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { GameStats } from '../types';

interface BettingManagementProps {
  stats: GameStats;
}

export const BettingManagement: React.FC<BettingManagementProps> = ({ stats }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [baseBet, setBaseBet] = useState<number>(10);
  const [bankroll, setBankroll] = useState<number>(1000);

  // Calculer la mise recommandée basée sur le compte réel
  const getRecommendedBet = (trueCount: number, baseBet: number): number => {
    if (!Number.isFinite(trueCount)) return baseBet;
    
    // Stratégie de mise progressive basée sur le compte réel
    if (trueCount >= 5) return baseBet * 8;
    if (trueCount >= 4) return baseBet * 6;
    if (trueCount >= 3) return baseBet * 4;
    if (trueCount >= 2) return baseBet * 3;
    if (trueCount >= 1) return baseBet * 2;
    if (trueCount >= 0) return baseBet;
    if (trueCount >= -1) return baseBet * 0.5;
    return 0; // Ne pas jouer si le compte est très négatif
  };

  // Calculer l'avantage estimé du joueur
  const getPlayerAdvantage = (trueCount: number): number => {
    if (!Number.isFinite(trueCount)) return -0.5;
    // Approximation : chaque point de compte réel = ~0.5% d'avantage
    return (trueCount * 0.5) - 0.5; // -0.5% est l'avantage de base de la maison
  };

  // Obtenir la couleur selon l'avantage
  const getAdvantageColor = (advantage: number) => {
    if (advantage > 1) return 'text-green-600 bg-green-100';
    if (advantage > 0) return 'text-green-700 bg-green-50';
    if (advantage > -1) return 'text-yellow-700 bg-yellow-50';
    return 'text-red-600 bg-red-100';
  };

  // Obtenir le niveau de risque
  const getRiskLevel = (trueCount: number) => {
    if (!Number.isFinite(trueCount)) return { level: 'Élevé', color: 'text-red-600' };
    if (trueCount >= 3) return { level: 'Faible', color: 'text-green-600' };
    if (trueCount >= 1) return { level: 'Modéré', color: 'text-yellow-600' };
    if (trueCount >= -1) return { level: 'Élevé', color: 'text-orange-600' };
    return { level: 'Très Élevé', color: 'text-red-600' };
  };

  const recommendedBet = getRecommendedBet(stats.trueCount, baseBet);
  const playerAdvantage = getPlayerAdvantage(stats.trueCount);
  const riskLevel = getRiskLevel(stats.trueCount);
  const betPercentage = bankroll > 0 ? (recommendedBet / bankroll) * 100 : 0;

  // Tableau des mises selon le compte réel
  const bettingTable = [
    { trueCount: '≥ +5', multiplier: '8x', advantage: '+2.0%', risk: 'Faible' },
    { trueCount: '+4', multiplier: '6x', advantage: '+1.5%', risk: 'Faible' },
    { trueCount: '+3', multiplier: '4x', advantage: '+1.0%', risk: 'Faible' },
    { trueCount: '+2', multiplier: '3x', advantage: '+0.5%', risk: 'Modéré' },
    { trueCount: '+1', multiplier: '2x', advantage: '0%', risk: 'Modéré' },
    { trueCount: '0', multiplier: '1x', advantage: '-0.5%', risk: 'Élevé' },
    { trueCount: '-1', multiplier: '0.5x', advantage: '-1.0%', risk: 'Élevé' },
    { trueCount: '≤ -2', multiplier: '0x', advantage: '≤ -1.5%', risk: 'Très Élevé' },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-2rem)]">
      <div className={`bg-slate-800 rounded-xl shadow-2xl transition-all duration-300 ${
        isExpanded ? 'w-full sm:w-[600px] max-h-[80vh] overflow-y-auto' : 'w-auto'
      }`}>
        <div 
          className="flex items-center justify-between p-2 sm:p-3 cursor-pointer hover:bg-slate-700 rounded-t-xl text-white"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <DollarSign className="h-4 w-4 text-green-400" />
            <span className="font-bold text-sm sm:text-base">Gestion des Mises</span>
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>

        {isExpanded && (
          <div className="p-2 sm:p-4 pt-0 text-white">
            {/* Configuration */}
            <div className="mb-4 sm:mb-6 bg-slate-700 p-3 sm:p-4 rounded-lg">
              <h4 className="font-bold text-yellow-400 mb-3 text-sm sm:text-base">Configuration</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm text-gray-300 mb-1">Mise de base (€)</label>
                  <input
                    type="number"
                    value={baseBet}
                    onChange={(e) => setBaseBet(Number(e.target.value))}
                    className="w-full px-2 sm:px-3 py-1 sm:py-2 bg-slate-600 text-white rounded border border-slate-500 focus:border-blue-400 focus:outline-none text-sm"
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm text-gray-300 mb-1">Bankroll (€)</label>
                  <input
                    type="number"
                    value={bankroll}
                    onChange={(e) => setBankroll(Number(e.target.value))}
                    className="w-full px-2 sm:px-3 py-1 sm:py-2 bg-slate-600 text-white rounded border border-slate-500 focus:border-blue-400 focus:outline-none text-sm"
                    min="1"
                  />
                </div>
              </div>
            </div>

            {/* Recommandation actuelle */}
            <div className="mb-4 sm:mb-6 bg-slate-700 p-3 sm:p-4 rounded-lg border-2 border-yellow-400">
              <h4 className="font-bold text-yellow-400 mb-3 text-sm sm:text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Recommandation Actuelle
              </h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="text-xs sm:text-sm text-gray-300 mb-1">Mise Recommandée</div>
                  <div className="text-lg sm:text-xl font-bold text-white">
                    {recommendedBet > 0 ? `${recommendedBet}€` : 'Ne pas jouer'}
                  </div>
                  <div className="text-xs text-gray-400">
                    {betPercentage.toFixed(1)}% du bankroll
                  </div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="text-xs sm:text-sm text-gray-300 mb-1">Avantage Estimé</div>
                  <div className={`text-lg sm:text-xl font-bold ${
                    playerAdvantage > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {playerAdvantage > 0 ? '+' : ''}{playerAdvantage.toFixed(2)}%
                  </div>
                  <div className={`text-xs ${riskLevel.color}`}>
                    Risque: {riskLevel.level}
                  </div>
                </div>
              </div>

              {/* Alerte si mise trop élevée */}
              {betPercentage > 10 && (
                <div className="mt-3 p-2 bg-red-600 rounded flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-xs sm:text-sm">
                    ⚠️ Attention: Cette mise représente {betPercentage.toFixed(1)}% de votre bankroll
                  </span>
                </div>
              )}
            </div>

            {/* Tableau des mises */}
            <div className="mb-4 sm:mb-6">
              <h4 className="font-bold text-blue-400 mb-3 text-sm sm:text-base">Tableau des Mises</h4>
              <div className="bg-slate-700 rounded-lg overflow-hidden">
                <table className="w-full text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-blue-600">
                      <th className="p-2 text-left font-bold">Compte Réel</th>
                      <th className="p-2 text-center font-bold">Multiplicateur</th>
                      <th className="p-2 text-center font-bold">Mise (€)</th>
                      <th className="p-2 text-center font-bold">Avantage</th>
                      <th className="p-2 text-center font-bold">Risque</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bettingTable.map((row, index) => {
                      const isCurrentRow = 
                        (row.trueCount === '≥ +5' && stats.trueCount >= 5) ||
                        (row.trueCount === '+4' && stats.trueCount >= 4 && stats.trueCount < 5) ||
                        (row.trueCount === '+3' && stats.trueCount >= 3 && stats.trueCount < 4) ||
                        (row.trueCount === '+2' && stats.trueCount >= 2 && stats.trueCount < 3) ||
                        (row.trueCount === '+1' && stats.trueCount >= 1 && stats.trueCount < 2) ||
                        (row.trueCount === '0' && stats.trueCount >= 0 && stats.trueCount < 1) ||
                        (row.trueCount === '-1' && stats.trueCount >= -1 && stats.trueCount < 0) ||
                        (row.trueCount === '≤ -2' && stats.trueCount < -1);

                      const multiplier = parseFloat(row.multiplier.replace('x', ''));
                      const betAmount = multiplier > 0 ? baseBet * multiplier : 0;

                      return (
                        <tr 
                          key={index} 
                          className={`border-b border-slate-600 transition-colors ${
                            isCurrentRow ? 'bg-yellow-500 text-black font-bold' : 'hover:bg-slate-600'
                          }`}
                        >
                          <td className="p-2 font-medium">{row.trueCount}</td>
                          <td className="p-2 text-center">{row.multiplier}</td>
                          <td className="p-2 text-center font-bold">
                            {betAmount > 0 ? `${betAmount}€` : 'Ne pas jouer'}
                          </td>
                          <td className={`p-2 text-center font-medium ${
                            isCurrentRow ? '' : (
                              row.advantage.startsWith('+') ? 'text-green-400' : 
                              row.advantage.startsWith('-') ? 'text-red-400' : 'text-gray-400'
                            )
                          }`}>
                            {row.advantage}
                          </td>
                          <td className={`p-2 text-center text-xs ${
                            isCurrentRow ? '' : (
                              row.risk === 'Faible' ? 'text-green-400' :
                              row.risk === 'Modéré' ? 'text-yellow-400' :
                              row.risk === 'Élevé' ? 'text-orange-400' : 'text-red-400'
                            )
                          }`}>
                            {row.risk}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Statistiques de bankroll */}
            <div className="mb-4 sm:mb-6">
              <h4 className="font-bold text-green-400 mb-3 text-sm sm:text-base">Gestion du Bankroll</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-700 p-3 rounded-lg">
                  <div className="text-xs text-gray-300 mb-1">Bankroll Actuel</div>
                  <div className="text-lg font-bold text-white">{bankroll}€</div>
                </div>
                
                <div className="bg-slate-700 p-3 rounded-lg">
                  <div className="text-xs text-gray-300 mb-1">Mise Recommandée</div>
                  <div className="text-lg font-bold text-white">
                    {recommendedBet > 0 ? `${recommendedBet}€` : '0€'}
                  </div>
                </div>
                
                <div className="bg-slate-700 p-3 rounded-lg">
                  <div className="text-xs text-gray-300 mb-1">% du Bankroll</div>
                  <div className={`text-lg font-bold ${
                    betPercentage > 10 ? 'text-red-400' : 
                    betPercentage > 5 ? 'text-yellow-400' : 'text-green-400'
                  }`}>
                    {betPercentage.toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>

            {/* Conseils de gestion */}
            <div className="bg-slate-700 p-3 sm:p-4 rounded-lg">
              <h4 className="font-bold text-purple-400 mb-3 text-sm sm:text-base">Conseils de Gestion</h4>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-300">
                    <strong>Compte positif (+2 ou plus):</strong> Augmentez progressivement vos mises
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-300">
                    <strong>Compte neutre (0 à +1):</strong> Misez conservateur avec la mise de base
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-300">
                    <strong>Compte négatif (-2 ou moins):</strong> Réduisez les mises ou arrêtez de jouer
                  </span>
                </div>
                
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span className="text-gray-300">
                    <strong>Règle générale:</strong> Ne jamais miser plus de 5% du bankroll sur une main
                  </span>
                </div>
              </div>
            </div>

            {/* Simulateur de gains/pertes */}
            <div className="mt-4 sm:mt-6 bg-slate-700 p-3 sm:p-4 rounded-lg">
              <h4 className="font-bold text-cyan-400 mb-3 text-sm sm:text-base">Simulation sur 100 mains</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="text-xs text-gray-300 mb-1">Gain Potentiel (scénario optimiste)</div>
                  <div className="text-base sm:text-lg font-bold text-green-400">
                    +{(recommendedBet * Math.max(playerAdvantage / 100, 0.01) * 100).toFixed(0)}€
                  </div>
                </div>
                
                <div className="bg-slate-600 p-2 sm:p-3 rounded">
                  <div className="text-xs text-gray-300 mb-1">Perte Potentielle (scénario pessimiste)</div>
                  <div className="text-base sm:text-lg font-bold text-red-400">
                    -{(recommendedBet * Math.abs(Math.min(playerAdvantage / 100, -0.01)) * 100).toFixed(0)}€
                  </div>
                </div>
              </div>
            </div>

            {/* Avertissement légal */}
            <div className="mt-4 bg-amber-600 p-2 sm:p-3 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-white">
                  <strong>Avertissement:</strong> Le jeu peut créer une dépendance. Jouez de manière responsable et ne misez jamais plus que ce que vous pouvez vous permettre de perdre.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};