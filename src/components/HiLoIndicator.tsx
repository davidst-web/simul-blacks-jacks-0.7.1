import React from 'react';
import { Card } from '../types';
import { getHiLoValue } from '../utils/cardUtils';

interface HiLoIndicatorProps {
  card: Card | null;
}

export const HiLoIndicator: React.FC<HiLoIndicatorProps> = ({ card }) => {
  if (!card) return null;

  const hiLoValue = getHiLoValue(card.value);
  
  const getValueColor = (value: number) => {
    if (value > 0) return 'text-green-600 bg-green-100';
    if (value < 0) return 'text-red-600 bg-red-100';
    return 'text-gray-600 bg-gray-100';
  };

  const getValueText = (value: number) => {
    if (value > 0) return `+${value}`;
    if (value === 0) return '0';
    return value.toString();
  };

  return (
    <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${getValueColor(hiLoValue)}`}>
      Hi-Lo: {getValueText(hiLoValue)}
    </div>
  );
};