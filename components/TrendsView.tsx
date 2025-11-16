
import React, { useState, useEffect } from 'react';
import { Trend } from '../types';
import { fetchTrendingTopics } from '../services/geminiService';
import TrendCard from './TrendCard';

const TrendsView: React.FC = () => {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getTrends = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const fetchedTrends = await fetchTrendingTopics();
        setTrends(fetchedTrends);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    };
    getTrends();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-accent"></div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-20 bg-red-900/20 border border-red-500 rounded-lg text-red-300">
          <h3 className="text-xl font-bold mb-2">Failed to load trends</h3>
          <p>{error}</p>
        </div>
      );
    }
    
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
          {trends.map((trend, index) => (
            <TrendCard key={index} trend={trend} />
          ))}
      </div>
    );
  };
  
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-text-primary mb-2">Latest Trends</h1>
      <p className="text-text-secondary mb-6">AI-powered insights to keep your content fresh and relevant.</p>
      {renderContent()}
    </div>
  );
};

export default TrendsView;
