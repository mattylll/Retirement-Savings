import React from 'react';
// FIX: Removed 'Defs' and 'linearGradient' from import as they are not exported members of 'recharts'.
// The <defs> and <linearGradient> JSX tags are rendered as standard SVG elements.
import { ResponsiveContainer, AreaChart, XAxis, YAxis, CartesianGrid, Tooltip, Area } from 'recharts';
import type { ProjectionDataPoint } from '../types';

interface ProjectionChartProps {
  data: ProjectionDataPoint[];
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    notation: 'compact',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(value);
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
                <p className="font-bold text-gray-800">{`Age: ${label}`}</p>
                <p className="text-brand-primary">{`Pot Value: ${formatCurrency(payload[0].value)}`}</p>
            </div>
        );
    }
    return null;
};

const ProjectionChart: React.FC<ProjectionChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={data}
        margin={{
          top: 10,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#1976D2" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#1976D2" stopOpacity={0.1}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis 
          dataKey="age" 
          tick={{ fill: '#4B5563' }}
          label={{ value: 'Age', position: 'insideBottom', offset: -10, fill: '#4B5563', dy: 10 }}
        />
        <YAxis
          tickFormatter={formatCurrency}
          tick={{ fill: '#4B5563' }}
          label={{ value: 'Savings', angle: -90, position: 'insideLeft', fill: '#4B5563', dx: -10 }}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="value" stroke="#0D47A1" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ProjectionChart;