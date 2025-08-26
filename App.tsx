import React from 'react';
import { PORTFOLIO_DATA } from './constants';
import Header from './components/Header';
import PortfolioSummary from './components/PortfolioSummary';
import FundCard from './components/FundCard';
import type { Fund } from './types';
import OverallReturnProjection from './components/OverallReturnProjection';

const App: React.FC = () => {
  const portfolio: Fund[] = PORTFOLIO_DATA;
  const fundNames = portfolio.map((fund) => fund.name);

  const totalInvested = portfolio.reduce((acc, fund) => acc + fund.invested, 0);
  const totalCurrent = portfolio.reduce((acc, fund) => acc + fund.current, 0);
  const totalPnlAbsolute = totalCurrent - totalInvested;
  const totalPnlPercentage = totalInvested === 0 ? 0 : (totalPnlAbsolute / totalInvested) * 100;

  return (
    <div className="min-h-screen bg-slate-dark font-sans">
      <Header userName="Kalash Dilip Bhad" />
      <main className="container mx-auto px-4 py-8">
        <PortfolioSummary 
          totalInvested={totalInvested}
          totalCurrent={totalCurrent}
          totalPnlAbsolute={totalPnlAbsolute}
          totalPnlPercentage={totalPnlPercentage}
        />

        <div className="mt-8">
          <OverallReturnProjection 
            fundNames={fundNames}
            totalCurrentValue={totalCurrent}
          />
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-slate-200 mb-6">My Funds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((fund) => (
              <FundCard key={fund.name} fund={fund} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;