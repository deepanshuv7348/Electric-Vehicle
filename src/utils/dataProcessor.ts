import { EVRecord, DashboardStats, ChartData, YearlyData, CountyData, MakeModelData } from '../types';

export const parseCSVData = (csvData: string): EVRecord[] => {
  const lines = csvData.trim().split('\n');
  // Skip header line
  
  return lines.slice(1).map(line => {
    const values = parseCSVLine(line);
    return {
      vin: values[0] || '',
      county: values[1] || '',
      city: values[2] || '',
      state: values[3] || '',
      postalCode: values[4] || '',
      modelYear: parseInt(values[5]) || 0,
      make: values[6] || '',
      model: values[7] || '',
      electricVehicleType: values[8] as 'Battery Electric Vehicle (BEV)' | 'Plug-in Hybrid Electric Vehicle (PHEV)',
      cafvEligibility: values[9] || '',
      electricRange: parseInt(values[10]) || 0,
      baseMSRP: parseInt(values[11]) || 0,
      legislativeDistrict: values[12] || '',
      dolVehicleId: values[13] || '',
      vehicleLocation: values[14] || '',
      electricUtility: values[15] || '',
      censusTract: values[16] || '',
    };
  });
};

const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};export const calculateDashboardStats = (data: EVRecord[]): DashboardStats => {
  const totalVehicles = data.length;
  const bevCount = data.filter(d => d.electricVehicleType === 'Battery Electric Vehicle (BEV)').length;
  const phevCount = data.filter(d => d.electricVehicleType === 'Plug-in Hybrid Electric Vehicle (PHEV)').length;
  
  const avgElectricRange = data.reduce((sum, d) => sum + d.electricRange, 0) / totalVehicles;
  
  const makeCount = data.reduce((acc, d) => {
    acc[d.make] = (acc[d.make] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const modelCount = data.reduce((acc, d) => {
    const key = `${d.make} ${d.model}`;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const yearCount = data.reduce((acc, d) => {
    acc[d.modelYear] = (acc[d.modelYear] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);
  
  const topMake = Object.entries(makeCount).sort(([,a], [,b]) => b - a)[0]?.[0] || '';
  const topModel = Object.entries(modelCount).sort(([,a], [,b]) => b - a)[0]?.[0] || '';
  const mostPopularYear = parseInt(Object.entries(yearCount).sort(([,a], [,b]) => b - a)[0]?.[0] || '0');
  
  return {
    totalVehicles,
    bevCount,
    phevCount,
    avgElectricRange: Math.round(avgElectricRange),
    topMake,
    topModel,
    mostPopularYear,
  };
};

export const getVehicleTypeData = (data: EVRecord[]): ChartData[] => {
  const bevCount = data.filter(d => d.electricVehicleType === 'Battery Electric Vehicle (BEV)').length;
  const phevCount = data.filter(d => d.electricVehicleType === 'Plug-in Hybrid Electric Vehicle (PHEV)').length;
  const total = bevCount + phevCount;
  
  return [
    { 
      name: 'Battery Electric Vehicle (BEV)', 
      value: bevCount, 
      percentage: Math.round((bevCount / total) * 100) 
    },
    { 
      name: 'Plug-in Hybrid Electric Vehicle (PHEV)', 
      value: phevCount, 
      percentage: Math.round((phevCount / total) * 100) 
    },
  ];
};export const getYearlyData = (data: EVRecord[]): YearlyData[] => {
  const yearlyStats = data.reduce((acc, d) => {
    const year = d.modelYear;
    if (!acc[year]) {
      acc[year] = { year, count: 0, bev: 0, phev: 0 };
    }
    acc[year].count++;
    if (d.electricVehicleType === 'Battery Electric Vehicle (BEV)') {
      acc[year].bev++;
    } else {
      acc[year].phev++;
    }
    return acc;
  }, {} as Record<number, YearlyData>);
  
  return Object.values(yearlyStats)
    .filter(d => d.year >= 2010 && d.year <= 2024)
    .sort((a, b) => a.year - b.year);
};

export const getTopCounties = (data: EVRecord[], limit: number = 10): CountyData[] => {
  const countyStats = data.reduce((acc, d) => {
    if (!acc[d.county]) {
      acc[d.county] = { county: d.county, count: 0, bev: 0, phev: 0 };
    }
    acc[d.county].count++;
    if (d.electricVehicleType === 'Battery Electric Vehicle (BEV)') {
      acc[d.county].bev++;
    } else {
      acc[d.county].phev++;
    }
    return acc;
  }, {} as Record<string, { county: string; count: number; bev: number; phev: number }>);
  
  return Object.values(countyStats)
    .map(d => ({
      county: d.county,
      count: d.count,
      bevPercentage: Math.round((d.bev / d.count) * 100),
      phevPercentage: Math.round((d.phev / d.count) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
};

export const getTopMakeModels = (data: EVRecord[], limit: number = 10): MakeModelData[] => {
  const modelStats = data.reduce((acc, d) => {
    const key = `${d.make}|${d.model}`;
    if (!acc[key]) {
      acc[key] = {
        make: d.make,
        model: d.model,
        count: 0,
        totalRange: 0,
        type: d.electricVehicleType,
      };
    }
    acc[key].count++;
    acc[key].totalRange += d.electricRange;
    return acc;
  }, {} as Record<string, { make: string; model: string; count: number; totalRange: number; type: string }>);
  
  return Object.values(modelStats)
    .map(d => ({
      make: d.make,
      model: d.model,
      count: d.count,
      avgRange: Math.round(d.totalRange / d.count),
      type: d.type,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
};