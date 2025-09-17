
import React, { useState } from 'react';
import type { CalculatorInputs } from './types';
import { useRetirementCalculator } from './hooks/useRetirementCalculator';
import InputSlider from './components/InputSlider';
import ProjectionChart from './components/ProjectionChart';
import ResultsDisplay from './components/ResultsDisplay';
import ExportModal from './components/ExportModal';
import Report from './components/Report';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const [inputs, setInputs] = useState<CalculatorInputs>({
    currentAge: 30,
    retirementAge: 67,
    currentSavings: 50000,
    monthlyContribution: 500,
    annualGrowthRate: 7,
    targetRetirementPot: 1000000,
  });

  const calculatorResults = useRetirementCalculator(inputs);

  const handleInputChange = (name: keyof CalculatorInputs, value: number) => {
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      console.log('Lead captured for report:', { name, email });
      setIsModalOpen(false);
      setShowReport(true);
    }
  };

  const commonHeader = (
    <header className="bg-brand-primary shadow-md no-print">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Retirement Savings Calculator
        </h1>
        <p className="text-brand-light mt-1">Plan your future, today.</p>
      </div>
    </header>
  );

  const commonFooter = (
     <footer className="text-center py-6 mt-8 text-gray-500 text-sm no-print">
        <p>Disclaimer: This calculator is for illustrative purposes only and does not constitute financial advice.</p>
        <p>&copy; {new Date().getFullYear()} Retirement Planner Pro. All Rights Reserved.</p>
      </footer>
  );
  
  if (showReport) {
    return (
      <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
        {commonHeader}
        <Report 
          inputs={inputs} 
          results={calculatorResults} 
          userName={name}
          onBack={() => setShowReport(false)}
        />
        {commonFooter}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      {commonHeader}
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-semibold text-brand-dark mb-6 border-b pb-3">Your Details</h2>
            <div className="space-y-6">
              <InputSlider
                label="Current Age"
                name="currentAge"
                value={inputs.currentAge}
                min={18}
                max={80}
                step={1}
                onChange={handleInputChange}
                unit="years"
              />
              <InputSlider
                label="Retirement Age"
                name="retirementAge"
                value={inputs.retirementAge}
                min={inputs.currentAge + 1}
                max={80}
                step={1}
                onChange={handleInputChange}
                unit="years"
              />
              <InputSlider
                label="Current Savings"
                name="currentSavings"
                value={inputs.currentSavings}
                min={0}
                max={1000000}
                step={1000}
                onChange={handleInputChange}
                unit="£"
                formatAsCurrency
              />
              <InputSlider
                label="Monthly Contribution"
                name="monthlyContribution"
                value={inputs.monthlyContribution}
                min={0}
                max={5000}
                step={50}
                onChange={handleInputChange}
                unit="£"
                formatAsCurrency
              />
              <InputSlider
                label="Annual Growth Rate"
                name="annualGrowthRate"
                value={inputs.annualGrowthRate}
                min={0}
                max={15}
                step={0.5}
                onChange={handleInputChange}
                unit="%"
              />
              <InputSlider
                label="Target Retirement Pot"
                name="targetRetirementPot"
                value={inputs.targetRetirementPot}
                min={100000}
                max={5000000}
                step={50000}
                onChange={handleInputChange}
                unit="£"
                formatAsCurrency
              />
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col">
            <h2 className="text-2xl font-semibold text-brand-dark mb-4 border-b pb-3">Projection & Results</h2>
             <div className="flex-grow min-h-[300px] md:min-h-[400px]">
              <ProjectionChart data={calculatorResults.projectionData} />
            </div>
            <div className="mt-6">
              <ResultsDisplay results={calculatorResults} onExportClick={() => setIsModalOpen(true)} />
            </div>
          </div>

        </div>
      </main>
      {commonFooter}
      <ExportModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleReportSubmit}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
      />
    </div>
  );
};

export default App;