import React from 'react';

interface PortfolioSummaryProps {
  totalInvested: number;
  totalCurrent: number;
  totalPnlAbsolute: number;
  totalPnlPercentage: number;
}

const formatCurrency = (value: number) => {
  return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const SummaryCard: React.FC<{ title: string; value: string; className?: string }> = ({ title, value, className }) => (
    <div className={`p-4 rounded-lg bg-slate-light ${className}`}>
        <p className="text-sm text-slate-400">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
    </div>
);


const PortfolioSummary: React.FC<PortfolioSummaryProps> = ({
  totalInvested,
  totalCurrent,
  totalPnlAbsolute,
  totalPnlPercentage,
}) => {
  const isProfit = totalPnlAbsolute >= 0;
  const pnlColorClass = isProfit ? 'text-brand-green' : 'text-brand-red';
  const pnlBgColorClass = isProfit ? 'bg-green-500/10' : 'bg-red-500/10';
  const pnlIcon = isProfit ? (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L12 11.586l3.293-3.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1V9a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L12 8.414l3.293 3.293a1 1 0 001.414 0z" clipRule="evenodd" /></svg>
  );

  return (
    <div className="bg-slate-medium p-6 rounded-xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Invested Value" value={formatCurrency(totalInvested)} />
        <SummaryCard title="Current Value" value={formatCurrency(totalCurrent)} />
        <div className={`p-4 rounded-lg flex flex-col justify-center ${pnlBgColorClass}`}>
            <p className="text-sm text-slate-400">Overall P&L</p>
            <p className={`text-2xl font-bold ${pnlColorClass}`}>{formatCurrency(totalPnlAbsolute)}</p>
            <div className={`flex items-center space-x-1 font-semibold ${pnlColorClass} mt-1`}>
                {pnlIcon}
                <span>{totalPnlPercentage.toFixed(2)}%</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioSummary;
