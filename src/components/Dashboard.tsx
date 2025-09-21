import React, { useState, useEffect, useMemo } from 'react';
import { EVRecord } from '../types';
import { 
  parseCSVData, 
  calculateDashboardStats, 
  getVehicleTypeData, 
  getYearlyData, 
  getTopCounties,
  getTopMakeModels 
} from '../utils/dataProcessor';
import { PieChart, BarChart, CountyChart } from './Charts';
import { StatsCard } from './StatsCard';
import { DataTable } from './DataTable';
import { FilterPanel } from './FilterPanel';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<EVRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filter states
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [selectedMake, setSelectedMake] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/data/ev_data.csv');
        if (!response.ok) {
          throw new Error('Failed to load data');
        }
        const csvText = await response.text();
        const parsedData = parseCSVData(csvText);
        
        setData(parsedData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Filter data based on selected filters
  const filteredData = useMemo(() => {
    return data.filter(record => {
      if (selectedYear && record.modelYear.toString() !== selectedYear) return false;
      if (selectedMake && record.make !== selectedMake) return false;
      if (selectedType && record.electricVehicleType !== selectedType) return false;
      return true;
    });
  }, [data, selectedYear, selectedMake, selectedType]);

  // Calculate stats for filtered data
  const stats = useMemo(() => {
    return calculateDashboardStats(filteredData);
  }, [filteredData]);

  // Get unique values for filters
  const availableYears = useMemo(() => {
    return Array.from(new Set(data.map(d => d.modelYear)))
      .filter(year => year >= 2010 && year <= 2024)
      .sort((a, b) => b - a);
  }, [data]);

  const availableMakes = useMemo(() => {
    return Array.from(new Set(data.map(d => d.make)))
      .sort();
  }, [data]);  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Electric Vehicle Data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️ Error Loading Data</div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const vehicleTypeData = getVehicleTypeData(filteredData);
  const yearlyData = getYearlyData(filteredData);
  const topCounties = getTopCounties(filteredData, 8);
  const topMakeModels = getTopMakeModels(filteredData, 10);

  const hasFilters = selectedYear || selectedMake || selectedType;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                🚗⚡ Electric Vehicle Analytics Dashboard
              </h1>
              <p className="mt-2 text-gray-600">
                Comprehensive insights into Washington State's Electric Vehicle Population
              </p>
              {hasFilters && (
                <div className="mt-2 flex items-center text-sm text-blue-600">
                  <span className="mr-2">🔍 Filters applied:</span>
                  {selectedYear && <span className="bg-blue-100 px-2 py-1 rounded mr-2">{selectedYear}</span>}
                  {selectedMake && <span className="bg-blue-100 px-2 py-1 rounded mr-2">{selectedMake}</span>}
                  {selectedType && <span className="bg-blue-100 px-2 py-1 rounded mr-2">{selectedType === 'Battery Electric Vehicle (BEV)' ? 'BEV' : 'PHEV'}</span>}
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">
                {hasFilters ? 'Filtered Results' : 'Total Dataset'}
              </div>
              <div className="text-2xl font-bold text-blue-600">
                {filteredData.length.toLocaleString()} vehicles
              </div>
              {hasFilters && (
                <div className="text-xs text-gray-500">
                  of {data.length.toLocaleString()} total
                </div>
              )}
            </div>
          </div>
        </div>
      </header>      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Panel */}
        <FilterPanel
          selectedYear={selectedYear}
          selectedMake={selectedMake}
          selectedType={selectedType}
          onYearChange={setSelectedYear}
          onMakeChange={setSelectedMake}
          onTypeChange={setSelectedType}
          availableYears={availableYears}
          availableMakes={availableMakes}
        />

        {/* Key Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total EVs"
            value={stats.totalVehicles.toLocaleString()}
            icon="🚗"
            color="primary"
          />
          <StatsCard
            title="Battery EVs"
            value={stats.bevCount.toLocaleString()}
            subtitle={`${Math.round((stats.bevCount / stats.totalVehicles) * 100)}% of total`}
            icon="🔋"
            color="electric"
          />
          <StatsCard
            title="Plug-in Hybrids"
            value={stats.phevCount.toLocaleString()}
            subtitle={`${Math.round((stats.phevCount / stats.totalVehicles) * 100)}% of total`}
            icon="⚡"
            color="teal"
          />
          <StatsCard
            title="Avg Range"
            value={`${stats.avgElectricRange} mi`}
            subtitle="Electric range"
            icon="📏"
            color="purple"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <PieChart 
            data={vehicleTypeData} 
            title="Vehicle Type Distribution" 
          />
          <BarChart 
            data={yearlyData} 
            title="EV Registrations by Year" 
          />
        </div>

        {/* County and Make/Model Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <CountyChart 
            data={topCounties} 
            title="Top Counties by EV Count" 
          />
          <DataTable 
            data={topMakeModels} 
            title="Most Popular EV Models" 
          />
        </div>        {/* Key Insights */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📊 Key Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-2">Market Leader</h4>
              <p className="text-blue-700">
                <strong>{stats.topMake}</strong> dominates the {hasFilters ? 'filtered' : ''} market with the highest number of registered vehicles.
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">Popular Model</h4>
              <p className="text-green-700">
                <strong>{stats.topModel}</strong> is the most registered electric vehicle model {hasFilters ? 'in this selection' : ''}.
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <h4 className="font-semibold text-purple-800 mb-2">Peak Year</h4>
              <p className="text-purple-700">
                <strong>{stats.mostPopularYear}</strong> saw the highest number of EV registrations {hasFilters ? 'in filtered data' : ''}.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white rounded-lg shadow-md p-6 border border-gray-200 text-center">
          <p className="text-gray-600 mb-2">
            Electric Vehicle Analytics Dashboard - Washington State Data
          </p>
          <p className="text-sm text-gray-500">
            Data source: Washington State Department of Licensing | Built with React & Tailwind CSS
          </p>
          <div className="mt-4 flex justify-center space-x-4 text-sm text-gray-500">
            <span>📊 Interactive Analytics</span>
            <span>🔍 Real-time Filtering</span>
            <span>📱 Responsive Design</span>
          </div>
        </footer>
      </main>
    </div>
  );
};