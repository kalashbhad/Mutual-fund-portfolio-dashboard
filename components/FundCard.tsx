import React from 'react';
import type { Fund } from '../types';
import ReturnProjection from './ReturnProjection';

interface FundCardProps {
  fund: Fund;
}

const formatCurrency = (value: number) => {
  return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const FundCard: React.FC<FundCardProps> = ({ fund }) => {
  const isProfit = fund.pnlAbsolute >= 0;
  const pnlColorClass = isProfit ? 'text-brand-green' : 'text-brand-red';
  const pnlBgColorClass = isProfit ? 'bg-green-500/10' : 'bg-red-500/10';

  return (
    <div className="bg-slate-medium rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="font-bold text-lg text-slate-100 leading-tight mb-4">{fund.name}</h3>
        
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-slate-400">Invested</span>
          <span className="font-semibold text-slate-200">{formatCurrency(fund.invested)}</span>
        </div>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-slate-400">Current</span>
          <span className="font-semibold text-slate-200">{formatCurrency(fund.current)}</span>
        </div>

        <div className={`flex justify-between items-center p-3 rounded-lg ${pnlBgColorClass}`}>
          <span className="text-sm font-medium text-slate-300">P&L</span>
          <div className="text-right">
            <p className={`font-bold ${pnlColorClass}`}>{formatCurrency(fund.pnlAbsolute)}</p>
            <p className={`text-sm font-semibold ${pnlColorClass}`}>({fund.pnlPercentage.toFixed(2)}%)</p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-light/50 px-6 py-4">
        <ReturnProjection fundName={fund.name} currentValue={fund.current} />
      </div>
    </div>
  );
};

export default FundCard;