
import React from 'react';
import { Trend } from '../types';
import { BoltIcon } from './Icons';

interface TrendCardProps {
  trend: Trend;
}

const TrendCard: React.FC<TrendCardProps> = ({ trend }) => {
  return (
    <div className="bg-secondary p-6 rounded-lg border border-border-color hover:border-accent transition-colors duration-300 shadow-md">
      <div className="flex items-center mb-3">
        <BoltIcon className="w-6 h-6 text-accent mr-3" />
        <h3 className="text-xl font-bold text-text-primary">{trend.title}</h3>
      </div>
      <p className="text-text-secondary leading-relaxed">
        {trend.description}
      </p>
    </div>
  );
};

export default TrendCard;
