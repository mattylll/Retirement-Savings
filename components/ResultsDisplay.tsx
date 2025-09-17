
import React from 'react';
import type { CalculatorResults } from '../types';

interface ResultsDisplayProps {
  results: CalculatorResults;
  onExportClick: () => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const InfoCard: React.FC<{ title: string; value: string; extraClasses?: string; icon: React.ReactNode }> = ({ title, value, extraClasses, icon }) => (
  <div className={`bg-gray-50 p-4 rounded-lg flex items-center space-x-4 ${extraClasses}`}>
    <div className="flex-shrink-0">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onExportClick }) => {
  const { projectedValue, totalContributions, totalGrowth, shortfallOrSurplus } = results;
  const isOnTrack = shortfallOrSurplus >= 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InfoCard 
            title="Total Contributions" 
            value={formatCurrency(totalContributions)} 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
        />
        <InfoCard 
            title="Total Growth" 
            value={formatCurrency(totalGrowth)} 
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
        />
        <InfoCard 
            title="Projected Pot" 
            value={formatCurrency(projectedValue)}
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>}
        />
      </div>
      <div className={`p-6 rounded-lg text-white ${isOnTrack ? 'bg-green-600' : 'bg-red-600'}`}>
        <div className="flex items-center space-x-4">
          <div>
             {isOnTrack 
                ? <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                : <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
            }
          </div>
          <div>
            <h3 className="text-xl font-bold">
              {isOnTrack ? 'On Track!' : 'Attention Needed'}
            </h3>
            <p className="text-3xl font-bold tracking-tight">
              {formatCurrency(Math.abs(shortfallOrSurplus))}
            </p>
            <p className="text-sm opacity-90">
              {isOnTrack ? 'surplus above your target.' : 'shortfall from your target.'}
            </p>
          </div>
        </div>
      </div>
      <div className="pt-4 text-center">
        <button 
          onClick={onExportClick}
          className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition duration-300 transform hover:scale-105 shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 -mt-1" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a6 6 0 00-6 6v3.586l-1.293 1.293a1 1 0 001.414 1.414L6 12.414V16a2 2 0 002 2h4a2 2 0 002-2v-3.586l1.293 1.293a1 1 0 001.414-1.414L14 11.586V8a6 6 0 00-6-6zM8 2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-3a.5.5 0 01-.5-.5v-1z" />
          </svg>
          Export Your Report
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;