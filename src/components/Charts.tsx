import React from 'react';
import { ChartData, YearlyData, CountyData } from '../types';

interface PieChartProps {
  data: ChartData[];
  title: string;
}

export const PieChart: React.FC<PieChartProps> = ({ data, title }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let cumulativePercentage = 0;
  
  const colors = ['#667eea', '#764ba2', '#4f46e5', '#8b5cf6', '#06b6d4'];
  
  return (
    <div className="chart-container">
      <h3 className="card-header">{title}</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-64 h-64">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            {data.map((item, index) => {
              const percentage = (item.value / total) * 100;
              const startAngle = (cumulativePercentage / 100) * 360;
              const endAngle = ((cumulativePercentage + percentage) / 100) * 360;
              
              const startAngleRad = (startAngle - 90) * (Math.PI / 180);
              const endAngleRad = (endAngle - 90) * (Math.PI / 180);
              
              const largeArcFlag = percentage > 50 ? 1 : 0;
              
              const x1 = 100 + 80 * Math.cos(startAngleRad);
              const y1 = 100 + 80 * Math.sin(startAngleRad);
              const x2 = 100 + 80 * Math.cos(endAngleRad);
              const y2 = 100 + 80 * Math.sin(endAngleRad);
              
              const pathData = [
                `M 100 100`,
                `L ${x1} ${y1}`,
                `A 80 80 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                'Z'
              ].join(' ');
              
              cumulativePercentage += percentage;
              
              return (
                <path
                  key={index}
                  d={pathData}
                  fill={colors[index % colors.length]}
                  stroke="white"
                  strokeWidth="2"
                />
              );
            })}
          </svg>
        </div>
        <div className="ml-8">
          {data.map((item, index) => (
            <div key={index} className="flex items-center mb-2">
              <div 
                className="w-4 h-4 rounded mr-3"
                style={{ backgroundColor: colors[index % colors.length] }}
              ></div>
              <span className="text-sm">
                {item.name}: {item.value.toLocaleString()} ({item.percentage}%)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};interface BarChartProps {
  data: YearlyData[];
  title: string;
}

export const BarChart: React.FC<BarChartProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.count));
  const chartHeight = 300;
  const chartWidth = 600;
  const barWidth = chartWidth / data.length - 10;
  
  return (
    <div className="chart-container">
      <h3 className="card-header">{title}</h3>
      <div className="overflow-x-auto">
        <svg width={chartWidth + 100} height={chartHeight + 100} className="mx-auto">
          <defs>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#667eea" />
              <stop offset="100%" stopColor="#764ba2" />
            </linearGradient>
          </defs>
          {/* Y-axis */}
          <line x1="50" y1="50" x2="50" y2={chartHeight + 50} stroke="#475569" strokeWidth="2"/>
          {/* X-axis */}
          <line x1="50" y1={chartHeight + 50} x2={chartWidth + 50} y2={chartHeight + 50} stroke="#475569" strokeWidth="2"/>
          
          {/* Y-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, index) => {
            const y = chartHeight + 50 - (ratio * chartHeight);
            const value = Math.round(maxValue * ratio);
            return (
              <g key={index}>
                <line x1="45" y1={y} x2="50" y2={y} stroke="#475569" strokeWidth="1"/>
                <text x="40" y={y + 5} textAnchor="end" fontSize="12" fill="#475569">
                  {value}
                </text>
              </g>
            );
          })}
          
          {/* Bars */}
          {data.map((item, index) => {
            const x = 60 + index * (barWidth + 10);
            const barHeight = (item.count / maxValue) * chartHeight;
            const y = chartHeight + 50 - barHeight;
            
            return (
              <g key={index}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={barHeight}
                  fill="url(#blueGradient)"
                  rx="4"
                />
                <text
                  x={x + barWidth / 2}
                  y={chartHeight + 70}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#475569"
                >
                  {item.year}
                </text>
                <text
                  x={x + barWidth / 2}
                  y={y - 5}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#475569"
                >
                  {item.count}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};interface CountyChartProps {
  data: CountyData[];
  title: string;
}

export const CountyChart: React.FC<CountyChartProps> = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.count));
  
  return (
    <div className="chart-container">
      <h3 className="card-header">{title}</h3>
      <div className="space-y-3">
        {data.map((county, index) => (
          <div key={index} className="flex items-center">
            <div className="w-24 text-sm font-medium text-slate-800 truncate">
              {county.county}
            </div>
            <div className="flex-1 mx-4">
              <div className="bg-gray-200 rounded-full h-6 relative">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-6 rounded-full flex items-center justify-end pr-2"
                  style={{ width: `${(county.count / maxValue) * 100}%` }}
                >
                  <span className="text-white text-xs font-medium">
                    {county.count.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-sm text-blue-600 w-16 text-right font-medium">
              {county.bevPercentage}% BEV
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};