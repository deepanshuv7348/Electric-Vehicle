export interface EVRecord {
  vin: string;
  county: string;
  city: string;
  state: string;
  postalCode: string;
  modelYear: number;
  make: string;
  model: string;
  electricVehicleType: 'Battery Electric Vehicle (BEV)' | 'Plug-in Hybrid Electric Vehicle (PHEV)';
  cafvEligibility: string;
  electricRange: number;
  baseMSRP: number;
  legislativeDistrict: string;
  dolVehicleId: string;
  vehicleLocation: string;
  electricUtility: string;
  censusTract: string;
}

export interface DashboardStats {
  totalVehicles: number;
  bevCount: number;
  phevCount: number;
  avgElectricRange: number;
  topMake: string;
  topModel: string;
  mostPopularYear: number;
}

export interface ChartData {
  name: string;
  value: number;
  percentage?: number;
}

export interface YearlyData {
  year: number;
  count: number;
  bev: number;
  phev: number;
}

export interface CountyData {
  county: string;
  count: number;
  bevPercentage: number;
  phevPercentage: number;
}

export interface MakeModelData {
  make: string;
  model: string;
  count: number;
  avgRange: number;
  type: string;
}