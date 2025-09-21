import React, { useMemo } from 'react';
import { EVRecord } from '../types';

interface GeographicAnalysisProps {
  data: EVRecord[];
}

export const GeographicAnalysis: React.FC<GeographicAnalysisProps> = ({ data }) => {
  const geoAnalytics = useMemo(() => {
    // County-level analysis
    const countyStats = data.reduce((acc, record) => {
      if (!acc[record.county]) {
        acc[record.county] = {
          county: record.county,
          total: 0,
          bev: 0,
          phev: 0,
          cities: new Set(),
          avgRange: 0,
          totalRange: 0,
          rangeCount: 0
        };
      }
      
      acc[record.county].total++;
      acc[record.county].cities.add(record.city);
      
      if (record.electricVehicleType === 'Battery Electric Vehicle (BEV)') {
        acc[record.county].bev++;
      } else {
        acc[record.county].phev++;
      }
      
      if (record.electricRange > 0) {
        acc[record.county].totalRange += record.electricRange;
        acc[record.county].rangeCount++;
      }
      
      return acc;
    }, {} as Record<string, any>);

    // Calculate averages and percentages
    const countyData = Object.values(countyStats).map((county: any) => ({
      ...county,
      cities: county.cities.size,
      bevPercentage: Math.round((county.bev / county.total) * 100),
      phevPercentage: Math.round((county.phev / county.total) * 100),
      avgRange: county.rangeCount > 0 ? Math.round(county.totalRange / county.rangeCount) : 0,
      density: Math.round(county.total / county.cities) // EVs per city
    })).sort((a, b) => b.total - a.total);

    // City-level analysis (top cities)
    const cityStats = data.reduce((acc, record) => {
      const key = `${record.city}, ${record.county}`;
      if (!acc[key]) {
        acc[key] = {
          city: record.city,
          county: record.county,
          total: 0,
          bev: 0,
          phev: 0
        };
      }
      
      acc[key].total++;
      if (record.electricVehicleType === 'Battery Electric Vehicle (BEV)') {
        acc[key].bev++;
      } else {
        acc[key].phev++;
      }
      
      return acc;
    }, {} as Record<string, any>);

    const topCities = Object.values(cityStats)
      .map((city: any) => ({
        ...city,
        bevPercentage: Math.round((city.bev / city.total) * 100)
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 15);

    return { countyData, topCities };
  }, [data]);

  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* County Analysis */}
      <div className="card hover-lift">
        <h3 className="card-header">🗺️ County-Level Analysis</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-blue-200">
            <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">County</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Total EVs</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Cities</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">EV Density</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">BEV %</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Avg Range</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-blue-700 uppercase tracking-wider">Distribution</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-blue-100">
              {geoAnalytics.countyData.slice(0, 10).map((county, index) => (
                <tr key={county.county} className="hover:bg-blue-50 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="text-2xl mr-2">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '📍'}
                      </span>
                      <div className="font-medium text-gray-900">{county.county}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-600">
                    {county.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {county.cities}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {county.density} EVs/city
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                          style={{ width: `${county.bevPercentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-blue-600">{county.bevPercentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {county.avgRange} mi
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="flex space-x-1">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded"
                        style={{ width: `${Math.max(county.bevPercentage / 2, 10)}px` }}
                        title={`${county.bev} BEVs`}
                      ></div>
                      <div 
                        className="bg-gradient-to-r from-teal-500 to-cyan-600 h-4 rounded"
                        style={{ width: `${Math.max(county.phevPercentage / 2, 5)}px` }}
                        title={`${county.phev} PHEVs`}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>      {/* Top Cities */}
      <div className="card hover-lift">
        <h3 className="card-header">🏙️ Top Cities by EV Adoption</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {geoAnalytics.topCities.map((city, index) => (
            <div 
              key={`${city.city}-${city.county}`}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 hover:shadow-lg transition-all duration-300 border border-blue-100 hover:border-blue-200"
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-800 truncate">{city.city}</h4>
                <span className="text-2xl">
                  {index < 3 ? ['🥇', '🥈', '🥉'][index] : '🏠️'}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{city.county} County</p>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total EVs:</span>
                  <span className="font-semibold text-blue-600">{city.total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">BEV Ratio:</span>
                  <span className="font-semibold text-purple-600">{city.bevPercentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                    style={{ width: `${city.bevPercentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Geographic Insights */}
      <div className="card hover-lift">
        <h3 className="card-header">🎯 Geographic Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold text-blue-600">
              {geoAnalytics.countyData[0]?.county || 'N/A'}
            </div>
            <div className="text-sm text-gray-600">Leading County</div>
            <div className="text-xs text-gray-500 mt-1">
              {geoAnalytics.countyData[0]?.total.toLocaleString() || 0} EVs
            </div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
            <div className="text-3xl mb-2">🌟</div>
            <div className="text-2xl font-bold text-purple-600">
              {geoAnalytics.topCities[0]?.city || 'N/A'}
            </div>
            <div className="text-sm text-gray-600">Top City</div>
            <div className="text-xs text-gray-500 mt-1">
              {geoAnalytics.topCities[0]?.total.toLocaleString() || 0} EVs
            </div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-lg border border-teal-200">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-teal-600">
              {geoAnalytics.countyData.length}
            </div>
            <div className="text-sm text-gray-600">Counties</div>
            <div className="text-xs text-gray-500 mt-1">with EV registrations</div>
          </div>
          
          <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-lg border border-cyan-200">
            <div className="text-3xl mb-2">🏠️</div>
            <div className="text-2xl font-bold text-cyan-600">
              {geoAnalytics.countyData.reduce((sum, county) => sum + county.cities, 0)}
            </div>
            <div className="text-sm text-gray-600">Cities</div>
            <div className="text-xs text-gray-500 mt-1">with EV adoption</div>
          </div>
        </div>
      </div>
    </div>
  );
};