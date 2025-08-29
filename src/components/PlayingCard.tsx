import React from 'react';
import { Card } from '../types';
import { getSuitSymbol, getSuitColor } from '../utils/cardUtils';

interface PlayingCardProps {
  card: Card;
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  isClickable?: boolean;
}

export const PlayingCard: React.FC<PlayingCardProps> = ({ 
  card, 
  size = 'medium', 
  onClick, 
  isClickable = false 
}) => {
  const sizeClasses = {
    small: 'w-12 h-16 text-[0.5rem] p-0.5',
    medium: 'w-14 h-20 text-[0.6rem] p-1',
    large: 'w-24 h-32 text-sm p-1.5'
  };

  const suitColor = getSuitColor(card.suit);
  const suitSymbol = getSuitSymbol(card.suit);

  return (
    <div
      className={`
        ${sizeClasses[size]}
        bg-white border-2 border-gray-300 rounded-lg
        flex flex-col justify-between shadow-md
        ${isClickable ? 'cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-200' : ''}
        ${isClickable ? 'hover:border-blue-400' : ''}
      `}
      onClick={onClick}
    >
      <div className={`${suitColor} font-bold`}>
        <div>{card.value}</div>
        <div className="text-[0.4rem]">{suitSymbol}</div>
      </div>
      
      <div className={`${suitColor} text-center font-bold ${size === 'small' ? 'text-sm' : size === 'medium' ? 'text-base' : 'text-xl'}`}>
        {suitSymbol}
      </div>
      
      <div className={`${suitColor} font-bold transform rotate-180 self-end text-right`}>
        <div>{card.value}</div>
        <div className="text-[0.4rem]">{suitSymbol}</div>
      </div>
    </div>
  );
};