import React, { useMemo } from 'react';
import { EVRecord } from '../types';

interface AdvancedAnalyticsProps {
  data: EVRecord[];
}

export const AdvancedAnalytics: React.FC<AdvancedAnalyticsProps> = ({ data }) => {
  const analytics = useMemo(() => {
    // Range Analysis
    const rangeStats = data.reduce((acc, record) => {
      if (record.electricRange > 0) {
        acc.ranges.push(record.electricRange);
        acc.total += record.electricRange;
        acc.count++;
      }
      return acc;
    }, { ranges: [] as number[], total: 0, count: 0 });

    const sortedRanges = rangeStats.ranges.sort((a, b) => a - b);
    const median = sortedRanges[Math.floor(sortedRanges.length / 2)] || 0;
    const q1 = sortedRanges[Math.floor(sortedRanges.length * 0.25)] || 0;
    const q3 = sortedRanges[Math.floor(sortedRanges.length * 0.75)] || 0;

    // CAFV Eligibility Analysis
    const cafvStats = data.reduce((acc, record) => {
      acc[record.cafvEligibility] = (acc[record.cafvEligibility] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Year-over-Year Growth
    const yearlyGrowth = data.reduce((acc, record) => {
      const year = record.modelYear;
      acc[year] = (acc[year] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);

    const growthRates = Object.entries(yearlyGrowth)
      .sort(([a], [b]) => parseInt(a) - parseInt(b))
      .map(([year, count], index, arr) => {
        const prevCount = index > 0 ? arr[index - 1][1] : 0;
        const growthRate = prevCount > 0 ? ((count - prevCount) / prevCount) * 100 : 0;
        return { year: parseInt(year), count, growthRate };
      });

    // Market Concentration (HHI)
    const makeShares = data.reduce((acc, record) => {
      acc[record.make] = (acc[record.make] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalVehicles = data.length;
    const hhi = Object.values(makeShares).reduce((sum, count) => {
      const share = (count / totalVehicles) * 100;
      return sum + (share * share);
    }, 0);

    return {
      rangeStats: {
        mean: Math.round(rangeStats.total / rangeStats.count),
        median,
        q1,
        q3,
        min: Math.min(...sortedRanges),
        max: Math.max(...sortedRanges),
      },
      cafvStats,
      growthRates: growthRates.slice(-5),
      marketConcentration: {
        hhi: Math.round(hhi),
        interpretation: hhi > 2500 ? 'Highly Concentrated' : hhi > 1500 ? 'Moderately Concentrated' : 'Competitive'
      }
    };
  }, [data]);

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Range Distribution Analysis */}
      <div className="card hover-lift">
        <h3 className="card-header">📏 Electric Range Analysis</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{analytics.rangeStats.mean}</div>
            <div className="text-sm text-gray-600">Mean Range (mi)</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{analytics.rangeStats.median}</div>
            <div className="text-sm text-gray-600">Median Range (mi)</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{analytics.rangeStats.q1}</div>
            <div className="text-sm text-gray-600">Q1 Range (mi)</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{analytics.rangeStats.q3}</div>
            <div className="text-sm text-gray-600">Q3 Range (mi)</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{analytics.rangeStats.min}</div>
            <div className="text-sm text-gray-600">Min Range (mi)</div>
          </div>
          <div className="text-center p-4 bg-indigo-50 rounded-lg">
            <div className="text-2xl font-bold text-indigo-600">{analytics.rangeStats.max}</div>
            <div className="text-sm text-gray-600">Max Range (mi)</div>
          </div>
        </div>
      </div>      {/* CAFV Eligibility Breakdown */}
      <div className="card hover-lift">
        <h3 className="card-header">🏆 CAFV Eligibility Analysis</h3>
        <div className="space-y-3">
          {Object.entries(analytics.cafvStats)
            .sort(([,a], [,b]) => b - a)
            .map(([status, count]) => {
              const percentage = ((count / data.length) * 100).toFixed(1);
              return (
                <div key={status} className="flex items-center">
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-gray-700">{status}</span>
                      <span className="text-sm text-gray-500">{count.toLocaleString()} ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Growth Rate Analysis */}
      <div className="card hover-lift">
        <h3 className="card-header">📈 Year-over-Year Growth Analysis</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Year</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Registrations</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Growth Rate</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Trend</th>
              </tr>
            </thead>
            <tbody>
              {analytics.growthRates.map((item) => (
                <tr key={item.year} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{item.year}</td>
                  <td className="py-3 px-4">{item.count.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`font-medium ${
                      item.growthRate > 0 ? 'text-green-600' : 
                      item.growthRate < 0 ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {item.growthRate > 0 ? '+' : ''}{item.growthRate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {item.growthRate > 20 ? '🚀' : 
                     item.growthRate > 0 ? '📈' : 
                     item.growthRate < 0 ? '📉' : '➡️'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Market Concentration */}
      <div className="card hover-lift">
        <h3 className="card-header">🎯 Market Concentration Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
            <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {analytics.marketConcentration.hhi}
            </div>
            <div className="text-sm text-gray-600 mt-2">Herfindahl-Hirschman Index</div>
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl mb-2">
                {analytics.marketConcentration.interpretation === 'Highly Concentrated' ? '🔴' :
                 analytics.marketConcentration.interpretation === 'Moderately Concentrated' ? '🟡' : '🟢'}
              </div>
              <div className="font-semibold text-gray-700">
                {analytics.marketConcentration.interpretation}
              </div>
              <div className="text-sm text-gray-500 mt-1">Market Structure</div>
            </div>
          </div>
        </div>
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>HHI Interpretation:</strong> Values below 1,500 indicate a competitive market, 
            1,500-2,500 indicate moderate concentration, and above 2,500 indicate high concentration.
          </p>
        </div>
      </div>
    </div>
  );
};