
import React from 'react';
import type { CalculatorInputs, CalculatorResults } from '../types';

interface ReportProps {
  inputs: CalculatorInputs;
  results: CalculatorResults;
  userName: string;
  onBack: () => void;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const ReportDetail: React.FC<{ label: string, value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-200">
        <dt className="text-gray-600">{label}</dt>
        <dd className="font-semibold text-gray-900">{value}</dd>
    </div>
);


const Report: React.FC<ReportProps> = ({ inputs, results, userName, onBack }) => {
  const { projectedValue, totalContributions, totalGrowth, shortfallOrSurplus } = results;
  const isOnTrack = shortfallOrSurplus >= 0;

  return (
    <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-gray-200 print-container">
            <div className="text-center border-b pb-6 mb-6">
                <h2 className="text-3xl font-bold text-brand-dark">Your Personal Retirement Report</h2>
                <p className="text-gray-500 mt-2">This projection was prepared for: <span className="font-semibold text-brand-primary">{userName}</span></p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-semibold text-brand-dark mb-4">Your Plan Inputs</h3>
                    <dl>
                        <ReportDetail label="Current Age" value={`${inputs.currentAge} years`} />
                        <ReportDetail label="Retirement Age" value={`${inputs.retirementAge} years`} />
                        <ReportDetail label="Current Savings" value={formatCurrency(inputs.currentSavings)} />
                        <ReportDetail label="Monthly Contribution" value={formatCurrency(inputs.monthlyContribution)} />
                        <ReportDetail label="Annual Growth Rate" value={`${inputs.annualGrowthRate}%`} />
                        <ReportDetail label="Target Retirement Pot" value={formatCurrency(inputs.targetRetirementPot)} />
                    </dl>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-brand-dark mb-4">Projected Outcome</h3>
                    <dl>
                        <ReportDetail label="Total Contributions" value={formatCurrency(totalContributions)} />
                        <ReportDetail label="Total Investment Growth" value={formatCurrency(totalGrowth)} />
                        <ReportDetail label="Projected Pot at Retirement" value={formatCurrency(projectedValue)} />
                    </dl>
                    <div className={`mt-6 p-6 rounded-lg text-white ${isOnTrack ? 'bg-green-600' : 'bg-red-600'}`}>
                        <h4 className="text-lg font-bold">{isOnTrack ? 'Projected Surplus' : 'Projected Shortfall'}</h4>
                        <p className="text-4xl font-bold tracking-tight">{formatCurrency(Math.abs(shortfallOrSurplus))}</p>
                        <p className="opacity-90">{isOnTrack ? 'You are on track to exceed your goal!' : 'You may not reach your retirement goal.'}</p>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t text-center text-gray-500 text-sm">
                <p>This report is an estimate for illustrative purposes only and is not a guarantee of future performance. It does not constitute financial advice.</p>
            </div>
        </div>

        <div className="max-w-4xl mx-auto mt-6 flex justify-center space-x-4 no-print">
             <button
                onClick={onBack}
                className="bg-gray-200 text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition duration-300"
            >
                &larr; Back to Calculator
            </button>
            <button
                onClick={() => window.print()}
                className="bg-brand-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition duration-300"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-2 -mt-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 4v3H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z" clipRule="evenodd" />
                </svg>
                Print Report
            </button>
        </div>
    </main>
  );
};

export default Report;
