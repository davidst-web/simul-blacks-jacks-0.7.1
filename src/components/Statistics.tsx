import React from 'react';
import { GameStats } from '../types';
import { BarChart3, TrendingDown, TrendingUp, Package, Calculator, Target } from 'lucide-react';

interface StatisticsProps {
  stats: GameStats;
}

export const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  const getCountColor = (count: number) => {
    if (count >= 2) return 'text-green-600';
    if (count <= -2) return 'text-red-600';
    return 'text-gray-900';
  };

  const getCountBorderColor = (count: number) => {
    if (count >= 2) return 'border-green-500';
    if (count <= -2) return 'border-red-500';
    return 'border-gray-500';
  };

  const getIconColor = (count: number) => {
    if (count >= 2) return 'text-green-500';
    if (count <= -2) return 'text-red-500';
    return 'text-gray-500';
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Cartes Restantes</p>
            <p className="text-2xl font-bold text-gray-900">{stats.remainingCards}</p>
          </div>
          <Package className="h-8 w-8 text-blue-500" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Cartes Tirées (sur {stats.totalCards})</p>
            <p className="text-2xl font-bold text-gray-900">{stats.drawnCards}</p>
          </div>
          <BarChart3 className="h-8 w-8 text-green-500" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">% Sorti</p>
            <p className="text-2xl font-bold text-gray-900">{stats.percentageDrawn.toFixed(1)}%</p>
          </div>
          <TrendingUp className="h-8 w-8 text-red-500" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-amber-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">% Restant</p>
            <p className="text-2xl font-bold text-gray-900">{stats.percentageRemaining.toFixed(1)}%</p>
          </div>
          <TrendingDown className="h-8 w-8 text-amber-500" />
        </div>
      </div>

      <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${getCountBorderColor(stats.hiLoCount)}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Compte Hi-Lo</p>
            <p className={`text-2xl font-bold ${getCountColor(stats.hiLoCount)}`}>
              {Number.isFinite(stats.hiLoCount) ? 
                `${stats.hiLoCount > 0 ? '+' : ''}${stats.hiLoCount}` : 
                'N/A'
              }
            </p>
          </div>
          <Calculator className={`h-8 w-8 ${getIconColor(stats.hiLoCount)}`} />
        </div>
      </div>

      <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${getCountBorderColor(stats.trueCount)}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">Compte Réel</p>
            <p className={`text-2xl font-bold ${getCountColor(stats.trueCount)}`}>
              {Number.isFinite(stats.trueCount) ? 
                `${stats.trueCount > 0 ? '+' : ''}${stats.trueCount}` : 
                'N/A'
              }
            </p>
          </div>
          <Target className={`h-8 w-8 ${getIconColor(stats.trueCount)}`} />
        </div>
      </div>
    </div>
  );
};