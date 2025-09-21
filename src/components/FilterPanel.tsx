import React from 'react';

interface FilterPanelProps {
  selectedYear: string;
  selectedMake: string;
  selectedType: string;
  onYearChange: (year: string) => void;
  onMakeChange: (make: string) => void;
  onTypeChange: (type: string) => void;
  availableYears: number[];
  availableMakes: string[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  selectedYear,
  selectedMake,
  selectedType,
  onYearChange,
  onMakeChange,
  onTypeChange,
  availableYears,
  availableMakes,
}) => {
  return (
    <div className="filter-panel animate-fadeInUp">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">🔍 Filter Data</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Year Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Model Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            className="form-select w-full"
          >
            <option value="">All Years</option>
            {availableYears.map(year => (
              <option key={year} value={year.toString()}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Make Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vehicle Make
          </label>
          <select
            value={selectedMake}
            onChange={(e) => onMakeChange(e.target.value)}
            className="form-select w-full"
          >
            <option value="">All Makes</option>
            {availableMakes.map(make => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vehicle Type
          </label>
          <select
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
            className="form-select w-full"
          >
            <option value="">All Types</option>
            <option value="Battery Electric Vehicle (BEV)">Battery Electric Vehicle (BEV)</option>
            <option value="Plug-in Hybrid Electric Vehicle (PHEV)">Plug-in Hybrid Electric Vehicle (PHEV)</option>
          </select>
        </div>
      </div>
    </div>
  );
};