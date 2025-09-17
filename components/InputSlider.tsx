
import React from 'react';
import type { CalculatorInputs } from '../types';

interface InputSliderProps {
  label: string;
  name: keyof CalculatorInputs;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (name: keyof CalculatorInputs, value: number) => void;
  unit: string;
  formatAsCurrency?: boolean;
}

const formatValue = (value: number, formatAsCurrency?: boolean, unit?: string) => {
  if (formatAsCurrency) {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
  }
  return `${value.toLocaleString()}${unit === '%' ? '%' : ''}`;
};


const InputSlider: React.FC<InputSliderProps> = ({
  label,
  name,
  value,
  min,
  max,
  step,
  onChange,
  unit,
  formatAsCurrency = false,
}) => {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(name, parseFloat(e.target.value));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/[^0-9.]/g, '');
    let numValue = parseFloat(rawValue);
    if (isNaN(numValue)) numValue = min;
    if (numValue > max) numValue = max;
    if (numValue < min) numValue = min;
    onChange(name, numValue);
  };

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex justify-between items-baseline">
        <label htmlFor={name} className="font-medium text-gray-700">{label}</label>
        <input
          type="text"
          id={`${name}-text`}
          value={formatValue(value, formatAsCurrency, unit)}
          onChange={handleInputChange}
          className="w-28 text-right font-semibold text-brand-primary bg-brand-light/50 rounded-md px-2 py-1 border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-secondary"
        />
      </div>
      <input
        type="range"
        id={name}
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleSliderChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-secondary"
      />
    </div>
  );
};

export default InputSlider;
