import React from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: string;
  color: 'primary' | 'secondary' | 'success' | 'warning' | 'electric' | 'ocean' | 'purple' | 'indigo' | 'teal';
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color 
}) => {
  const colorClasses = {
    primary: 'gradient-primary',
    secondary: 'gradient-secondary',
    success: 'gradient-success',
    warning: 'gradient-warning',
    electric: 'gradient-electric',
    ocean: 'gradient-ocean',
    purple: 'gradient-purple',
    indigo: 'gradient-indigo',
    teal: 'gradient-teal',
  };

  return (
    <div className={`stat-card ${colorClasses[color]} hover-lift`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-90">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          {subtitle && (
            <p className="text-sm opacity-80 mt-1">{subtitle}</p>
          )}
        </div>
        <div className="text-4xl opacity-80">
          {icon}
        </div>
      </div>
    </div>
  );
};