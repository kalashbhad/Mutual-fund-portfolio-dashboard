import React, { useState, useEffect } from 'react';
import { getOverallReturnProjections } from '../services/geminiService';
import type { Projection } from '../types';

interface OverallReturnProjectionProps {
  fundNames: string[];
  totalCurrentValue: number;
}

const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
  
const LoadingSkeleton: React.FC = () => (
    <div className="space-y-4 animate-pulse">
        <div className="flex justify-between items-center">
            <div className="h-5 bg-slate-light rounded w-1/3"></div>
            <div className="h-5 bg-slate-light rounded w-1/4"></div>
        </div>
        <div className="flex justify-between items-center">
            <div className="h-5 bg-slate-light rounded w-1/3"></div>
            <div className="h-5 bg-slate-light rounded w-1/4"></div>
        </div>
        <div className="flex justify-between items-center">
            <div className="h-5 bg-slate-light rounded w-1/3"></div>
            <div className="h-5 bg-slate-light rounded w-1/4"></div>
        </div>
    </div>
);

const OverallReturnProjection: React.FC<OverallReturnProjectionProps> = ({ fundNames, totalCurrentValue }) => {
    const [projections, setProjections] = useState<Projection | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProjections = async () => {
          setIsLoading(true);
          setError(null);
          try {
            const data = await getOverallReturnProjections(fundNames);
            if (data) {
              setProjections(data);
            } else {
              setError('Could not retrieve estimates.');
            }
          } catch (e) {
            setError('An unexpected error occurred.');
            console.error(e);
          } finally {
            setIsLoading(false);
          }
        };
    
        fetchProjections();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [fundNames]);

    const renderContent = () => {
        if (isLoading) {
          return <LoadingSkeleton />;
        }
    
        if (error) {
          return <p className="text-sm text-red-400 text-center">{error}</p>;
        }
    
        if (projections) {
          return (
            <div className="space-y-3">
              {Object.entries(projections).map(([key, value]) => {
                const year = parseInt(key.replace('year', ''));
                 // Correctly calculate compound return over the period
                const projectedReturnAmount = (totalCurrentValue * Math.pow(1 + value / 100, year)) - totalCurrentValue;
                return (
                  <div key={key} className="flex justify-between items-center text-base">
                    <span className="text-slate-400">{year} Year Est. Return</span>
                    <div className="text-right">
                        <span className="font-bold text-lg text-indigo-300">{value.toFixed(2)}% p.a.</span>
                        <span className="block text-sm text-slate-400">
                            (+{formatCurrency(projectedReturnAmount)} total)
                        </span>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        }
    
        return null;
      };

    return (
        <div className="bg-slate-medium p-6 rounded-xl shadow-2xl">
            <h3 className="text-xl font-bold text-slate-200 mb-4 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Overall Mutual Fund Portfolio Projections
            </h3>
            {renderContent()}
            <p className="text-xs text-slate-500 mt-4 text-center italic">
              *Estimates are AI-generated and for informational purposes only. Not financial advice.
            </p>
        </div>
    );
}

export default OverallReturnProjection;