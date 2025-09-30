import React, { useState } from 'react';
import type { BloodworkData } from '../types';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface BloodworkChartProps {
  bloodworkHistory: BloodworkData[];
}

type ChartMetric = 'hemoglobin' | 'whiteBloodCells' | 'platelets' | 'glucose' | 'cholesterol';

interface ChartData {
  date: string;
  hemoglobin: number;
  whiteBloodCells: number;
  platelets: number;
  glucose: number;
  totalCholesterol: number;
  hdl: number;
  ldl: number;
  triglycerides: number;
}

export const BloodworkChart: React.FC<BloodworkChartProps> = ({ bloodworkHistory }) => {
  const [selectedMetric, setSelectedMetric] = useState<ChartMetric>('hemoglobin');

  const chartData: ChartData[] = bloodworkHistory
    .map(data => ({
      date: format(new Date(data.testDate), 'MMM dd'),
      hemoglobin: data.hemoglobin,
      whiteBloodCells: data.whiteBloodCells,
      platelets: data.platelets,
      glucose: data.glucose,
      totalCholesterol: data.cholesterol.total,
      hdl: data.cholesterol.hdl,
      ldl: data.cholesterol.ldl,
      triglycerides: data.cholesterol.triglycerides
    }))
    .reverse();

  const metricOptions = [
    { value: 'hemoglobin' as ChartMetric, label: 'Hemoglobin (g/dL)', color: '#dc2626' },
    { value: 'whiteBloodCells' as ChartMetric, label: 'White Blood Cells (K/uL)', color: '#2563eb' },
    { value: 'platelets' as ChartMetric, label: 'Platelets (K/uL)', color: '#7c3aed' },
    { value: 'glucose' as ChartMetric, label: 'Glucose (mg/dL)', color: '#059669' },
    { value: 'cholesterol' as ChartMetric, label: 'Cholesterol Panel (mg/dL)', color: '#d97706' }
  ];

  const getChartConfig = () => {
    const currentOption = metricOptions.find(option => option.value === selectedMetric);
    if (!currentOption) return null;

    if (selectedMetric === 'cholesterol') {
      return {
        lines: [
          { key: 'totalCholesterol', name: 'Total', color: '#d97706' },
          { key: 'hdl', name: 'HDL', color: '#059669' },
          { key: 'ldl', name: 'LDL', color: '#dc2626' },
          { key: 'triglycerides', name: 'Triglycerides', color: '#7c3aed' }
        ],
        yAxisLabel: 'mg/dL'
      };
    }

    return {
      lines: [{ key: selectedMetric, name: currentOption.label.split(' (')[0], color: currentOption.color }],
      yAxisLabel: currentOption.label.match(/\(([^)]+)\)/)?.[1] || ''
    };
  };

  const chartConfig = getChartConfig();
  if (!chartConfig) return null;

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{
      name: string;
      value: number;
      color: string;
    }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{`Date: ${label}`}</p>
          {payload.map((entry, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {`${entry.name}: ${entry.value} ${chartConfig.yAxisLabel}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {metricOptions.map(option => (
          <button
            key={option.value}
            onClick={() => setSelectedMetric(option.value)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
              selectedMetric === option.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {option.label.split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="h-80 p-4 rounded-lg" style={{ backgroundColor: '#f9fafb' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis 
              dataKey="date" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              label={{ value: chartConfig.yAxisLabel, angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            {chartConfig.lines.length > 1 && <Legend />}
            
            {chartConfig.lines.map(line => (
              <Line
                key={line.key}
                type="monotone"
                dataKey={line.key}
                stroke={line.color}
                strokeWidth={2}
                dot={{ fill: line.color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: line.color, strokeWidth: 2 }}
                name={line.name}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="text-sm text-gray-600">
        <p>
          <strong>Trend Analysis:</strong> This chart shows the progression of selected bloodwork metrics over time.
          {selectedMetric === 'hemoglobin' && ' Hemoglobin levels indicate oxygen-carrying capacity.'}
          {selectedMetric === 'whiteBloodCells' && ' White blood cell count helps assess immune system function.'}
          {selectedMetric === 'platelets' && ' Platelet count is important for blood clotting function.'}
          {selectedMetric === 'glucose' && ' Glucose levels help monitor blood sugar control.'}
          {selectedMetric === 'cholesterol' && ' Cholesterol panel helps assess cardiovascular risk factors.'}
        </p>
      </div>
    </div>
  );
};