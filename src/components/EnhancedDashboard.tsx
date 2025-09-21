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
import { Sidebar } from './Sidebar';
import { AdvancedAnalytics } from './AdvancedAnalytics';
import { DataExplorer } from './DataExplorer';
import { GeographicAnalysis } from './GeographicAnalysis';

export const EnhancedDashboard: React.FC = () => {
  const [data, setData] = useState<EVRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [useCompleteData, setUseCompleteData] = useState(false);
  
  // Filter states
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [selectedMake, setSelectedMake] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const dataFile = useCompleteData ? '/data/complete_ev_data.csv' : '/data/ev_data.csv';
        const response = await fetch(dataFile);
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
  }, [useCompleteData]);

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center glass p-12 rounded-3xl">
          <div className="animate-spin rounded-full h-20 w-20 mx-auto mb-8">
            <div className="h-20 w-20 rounded-full border-4 border-transparent" 
                 style={{background: 'linear-gradient(135deg, #667eea, #764ba2)', 
                        mask: 'radial-gradient(circle at center, transparent 50%, black 50%)'}}></div>
          </div>
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Loading Electric Vehicle Data...
          </p>
          <div className="flex items-center justify-center space-x-3">
            <div className="animate-bounce w-4 h-4 rounded-full gradient-ocean" style={{animationDelay: '0s'}}></div>
            <div className="animate-bounce w-4 h-4 rounded-full gradient-purple" style={{animationDelay: '0.1s'}}></div>
            <div className="animate-bounce w-4 h-4 rounded-full gradient-forest" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto glass p-12 rounded-3xl">
          <div className="text-8xl mb-6 animate-bounce">⚠️</div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent mb-4">
            Error Loading Data
          </h2>
          <p className="text-gray-600 mb-8 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn-primary hover-lift"
          >
            🔄 Try Again
          </button>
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

  const renderContent = () => {
    switch (activeSection) {
      case 'analytics':
        return <AdvancedAnalytics data={filteredData} />;
      case 'geographic':
        return <GeographicAnalysis data={filteredData} />;
      case 'data-explorer':
        return <DataExplorer data={filteredData} />;
      case 'trends':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="card hover-lift">
              <h3 className="card-header">📈 Trend Analysis</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <BarChart data={yearlyData} title="Registration Trends Over Time" />
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">Key Trends</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <div className="font-medium text-blue-800">Growth Pattern</div>
                      <div className="text-sm text-blue-600 mt-1">
                        EV registrations show {yearlyData.length > 1 && yearlyData[yearlyData.length-1].count > yearlyData[0].count ? 'upward' : 'varied'} trend over time
                      </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <div className="font-medium text-green-800">Peak Year</div>
                      <div className="text-sm text-green-600 mt-1">
                        {stats.mostPopularYear} recorded the highest registrations
                      </div>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                      <div className="font-medium text-purple-800">Technology Shift</div>
                      <div className="text-sm text-purple-600 mt-1">
                        BEV adoption is {Math.round((stats.bevCount / stats.totalVehicles) * 100)}% of total registrations
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'comparison':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="card hover-lift">
              <h3 className="card-header">⚖️ Comparative Analysis</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <PieChart data={vehicleTypeData} title="BEV vs PHEV Distribution" />
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">Technology Comparison</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                      <div>
                        <div className="font-medium text-green-800">Battery Electric (BEV)</div>
                        <div className="text-sm text-green-600">{stats.bevCount.toLocaleString()} vehicles</div>
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {Math.round((stats.bevCount / stats.totalVehicles) * 100)}%
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                      <div>
                        <div className="font-medium text-yellow-800">Plug-in Hybrid (PHEV)</div>
                        <div className="text-sm text-yellow-600">{stats.phevCount.toLocaleString()} vehicles</div>
                      </div>
                      <div className="text-2xl font-bold text-yellow-600">
                        {Math.round((stats.phevCount / stats.totalVehicles) * 100)}%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'export':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="card hover-lift">
              <h3 className="card-header">💾 Export Data</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-3">📊 Export Current View</h4>
                  <p className="text-sm text-blue-600 mb-4">
                    Export the currently filtered dataset ({filteredData.length.toLocaleString()} records)
                  </p>
                  <div className="space-y-2">
                    <button 
                      onClick={() => {
                        const headers = Object.keys(filteredData[0] || {});
                        const csvContent = [
                          headers.join(','),
                          ...filteredData.map(record => 
                            headers.map(header => `"${record[header as keyof EVRecord]}"`).join(',')
                          )
                        ].join('\n');
                        const blob = new Blob([csvContent], { type: 'text/csv' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `ev_filtered_data_${new Date().toISOString().split('T')[0]}.csv`;
                        a.click();
                      }}
                      className="w-full btn-primary"
                    >
                      📄 Download as CSV
                    </button>
                    <button 
                      onClick={() => {
                        const jsonContent = JSON.stringify(filteredData, null, 2);
                        const blob = new Blob([jsonContent], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `ev_filtered_data_${new Date().toISOString().split('T')[0]}.json`;
                        a.click();
                      }}
                      className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      📋 Download as JSON
                    </button>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <h4 className="font-semibold text-purple-800 mb-3">📈 Export Analytics</h4>
                  <p className="text-sm text-purple-600 mb-4">
                    Export summary statistics and insights
                  </p>
                  <button 
                    onClick={() => {
                      const analyticsData = {
                        summary: stats,
                        vehicleTypes: vehicleTypeData,
                        yearlyTrends: yearlyData,
                        topCounties: topCounties,
                        topModels: topMakeModels,
                        exportDate: new Date().toISOString(),
                        filters: { selectedYear, selectedMake, selectedType }
                      };
                      const jsonContent = JSON.stringify(analyticsData, null, 2);
                      const blob = new Blob([jsonContent], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `ev_analytics_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                    }}
                    className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    📊 Download Analytics Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'insights':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="card hover-lift">
              <h3 className="card-header">🤖 AI-Powered Insights</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">🎯 Smart Recommendations</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-l-4 border-blue-500">
                      <div className="font-medium text-blue-800">Market Opportunity</div>
                      <div className="text-sm text-blue-600 mt-1">
                        {topCounties.slice(3, 6).map(c => c.county).join(', ')} counties show potential for EV growth
                      </div>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-l-4 border-green-500">
                      <div className="font-medium text-green-800">Technology Trend</div>
                      <div className="text-sm text-green-600 mt-1">
                        BEV adoption ({Math.round((stats.bevCount / stats.totalVehicles) * 100)}%) indicates strong preference for full electric
                      </div>
                    </div>
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border-l-4 border-purple-500">
                      <div className="font-medium text-purple-800">Range Analysis</div>
                      <div className="text-sm text-purple-600 mt-1">
                        Average range of {stats.avgElectricRange} miles meets most daily driving needs
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">📊 Data Quality Insights</h4>
                  <div className="space-y-3">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-800">Dataset Completeness</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {data.length.toLocaleString()} records analyzed with comprehensive coverage
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-800">Geographic Coverage</div>
                      <div className="text-sm text-gray-600 mt-1">
                        Data spans multiple counties and cities across Washington State
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-800">Temporal Range</div>
                      <div className="text-sm text-gray-600 mt-1">
                        Historical data from {Math.min(...availableYears)} to {Math.max(...availableYears)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'overview':
      default:
        return (
          <div className="space-y-8">
            {/* Key Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fadeInUp">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeInUp">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeInUp">
              <CountyChart 
                data={topCounties} 
                title="Top Counties by EV Count" 
              />
              <DataTable 
                data={topMakeModels} 
                title="Most Popular EV Models" 
              />
            </div>

            {/* Key Insights */}
            <div className="card hover-lift animate-fadeInUp">
              <h3 className="card-header">🎯 Key Insights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 hover-glow">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    <span className="mr-2">👑</span> Market Leader
                  </h4>
                  <p className="text-blue-700">
                    <strong>{stats.topMake}</strong> dominates the {hasFilters ? 'filtered' : ''} market with the highest number of registered vehicles.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 hover-glow">
                  <h4 className="font-bold text-green-800 mb-3 flex items-center">
                    <span className="mr-2">🏆</span> Popular Model
                  </h4>
                  <p className="text-green-700">
                    <strong>{stats.topModel}</strong> is the most registered electric vehicle model {hasFilters ? 'in this selection' : ''}.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 hover-glow">
                  <h4 className="font-bold text-purple-800 mb-3 flex items-center">
                    <span className="mr-2">📅</span> Peak Year
                  </h4>
                  <p className="text-purple-700">
                    <strong>{stats.mostPopularYear}</strong> saw the highest number of EV registrations {hasFilters ? 'in filtered data' : ''}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };  return (
    <div className="min-h-screen">
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <div className="main-content min-h-screen ">
        {/* Header */}
        <header className="glass-header">
          <div className="max-w-none">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="lg:hidden p-2 rounded-lg hover:bg-white/20 mr-4"
                >
                  ☰
                </button>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Electric Vehicle Analytics Dashboard
                  </h1>
                  <p className="mt-2 text-gray-600">
                    Comprehensive insights into Washington State's Electric Vehicle Population
                  </p>
                  {hasFilters && (
                    <div className="mt-3 flex items-center text-sm">
                      <span className="mr-2 text-blue-600">🔍 Active Filters:</span>
                      {selectedYear && <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full mr-2 text-xs">{selectedYear}</span>}
                      {selectedMake && <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full mr-2 text-xs">{selectedMake}</span>}
                      {selectedType && <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full mr-2 text-xs">{selectedType === 'Battery Electric Vehicle (BEV)' ? 'BEV' : 'PHEV'}</span>}
                      <button
                        onClick={() => {
                          setSelectedYear('');
                          setSelectedMake('');
                          setSelectedType('');
                        }}
                        className="text-red-600 hover:text-red-800 text-xs ml-2"
                      >
                        Clear All ✕
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-gray-500">
                      {hasFilters ? 'Filtered Results' : 'Dataset Size'}
                    </div>
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {filteredData.length.toLocaleString()}
                    </div>
                    {hasFilters && (
                      <div className="text-xs text-gray-500">
                        of {data.length.toLocaleString()} total
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => setUseCompleteData(!useCompleteData)}
                      className={`px-6 py-3 rounded-xl text-sm font-bold transition-all hover-lift ${
                        useCompleteData 
                          ? 'btn-secondary' 
                          : 'glass hover-glow text-gray-700'
                      }`}
                    >
                      {useCompleteData ? '✅ Complete Dataset (50K)' : '📊 Sample Dataset (5K)'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="content-wrapper">
          {/* Filter Panel - only show on overview */}
          {activeSection === 'overview' && (
            <div className="animate-fadeInUp">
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
            </div>
          )}

          {/* Dynamic Content */}
          {renderContent()}
        </main>
      </div>
    </div>
  );
};