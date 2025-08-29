import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Calculator, TrendingUp, TrendingDown } from 'lucide-react';

export const HiLoExplanation: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed top-4 left-4 z-40 max-w-[calc(100vw-2rem)]">
      <div className={`bg-slate-800 rounded-xl shadow-2xl transition-all duration-300 ${
        isExpanded ? 'w-full sm:w-[280px] md:w-[320px] lg:w-[350px]' : 'w-auto'
      }`}>
        <div 
          className="flex items-center justify-between p-2 sm:p-3 cursor-pointer hover:bg-slate-700 rounded-t-xl text-white"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-green-400" />
            <span className="font-bold text-sm sm:text-base">Compte Hi-Lo</span>
          </div>
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>

        {isExpanded && (
          <div className="p-2 sm:p-3 pt-0 text-white max-h-[60vh] overflow-y-auto">
            <div className="space-y-2 sm:space-y-3">
              {/* Titre principal */}
              <div className="bg-slate-700 p-2 sm:p-3 rounded-lg border border-green-400">
                <h3 className="font-bold text-green-400 text-sm sm:text-base mb-1">Système Hi-Lo</h3>
                <p className="text-xs text-gray-300">
                  Technique pour évaluer l'avantage du joueur en fonction des cartes restantes
                </p>
              </div>

              {/* Valeurs Hi-Lo */}
              <div className="bg-slate-700 p-2 sm:p-3 rounded-lg">
                <h4 className="font-bold text-yellow-400 mb-2 flex items-center gap-1 text-xs sm:text-sm">
                  <Calculator className="h-4 w-4" />
                  Valeurs Hi-Lo
                </h4>
                
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center justify-between bg-green-600 p-1.5 rounded text-xs sm:text-sm">
                    <span className="font-bold text-white text-sm sm:text-base">+1</span>
                    <span className="text-white font-medium text-xs sm:text-sm">2, 3, 4, 5, 6</span>
                  </div>
                  
                  <div className="flex items-center justify-between bg-gray-600 p-1.5 rounded text-xs sm:text-sm">
                    <span className="font-bold text-white text-sm sm:text-base">0</span>
                    <span className="text-white font-medium text-xs sm:text-sm">7, 8, 9</span>
                  </div>
                  
                  <div className="flex items-center justify-between bg-red-600 p-1.5 rounded text-xs sm:text-sm">
                    <span className="font-bold text-white text-sm sm:text-base">-1</span>
                    <span className="text-white font-medium text-xs sm:text-sm">10, J, Q, K, A</span>
                  </div>
                </div>
              </div>

              {/* Formule du compte réel */}
              <div className="bg-slate-700 p-2 sm:p-3 rounded-lg">
                <h4 className="font-bold text-blue-400 mb-2 text-xs sm:text-sm">Compte Réel</h4>
                <div className="bg-slate-600 p-1.5 sm:p-2 rounded text-center">
                  <p className="text-xs sm:text-sm font-mono text-white break-words">
                    <span className="text-blue-300">Compte Réel</span> = 
                    <span className="text-green-300"> Compte Courant</span> ÷ 
                    <span className="text-yellow-300"> Paquets Restants</span>
                  </p>
                </div>
              </div>

              {/* Interprétation */}
              <div className="bg-slate-700 p-2 sm:p-3 rounded-lg">
                <h4 className="font-bold text-purple-400 mb-2 text-xs sm:text-sm">Interprétation</h4>
                <div className="space-y-1 sm:space-y-2">
                  <div className="flex items-center gap-1 sm:gap-2 p-1.5 bg-green-600 rounded">
                    <TrendingUp className="h-4 w-4 text-white" />
                    <span className="text-white text-xs">
                      <strong>Positif</strong> = Avantage joueur
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1 sm:gap-2 p-1.5 bg-red-600 rounded">
                    <TrendingDown className="h-4 w-4 text-white" />
                    <span className="text-white text-xs">
                      <strong>Négatif</strong> = Avantage maison
                    </span>
                  </div>
                </div>
              </div>

              {/* Note importante */}
              <div className="bg-amber-600 p-1.5 sm:p-2 rounded-lg">
                <p className="text-xs text-white">
                  <strong>⚠️ Note :</strong> Le comptage de cartes est légal mais peut être interdit dans certains casinos.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};