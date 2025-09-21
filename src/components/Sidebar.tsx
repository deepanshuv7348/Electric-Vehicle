import React from 'react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeSection, 
  onSectionChange, 
  isOpen, 
  onToggle 
}) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: '📊', description: 'Dashboard Summary' },
    { id: 'analytics', label: 'Analytics', icon: '📈', description: 'Deep Dive Analysis' },
    { id: 'geographic', label: 'Geographic', icon: '🗺️', description: 'Location Insights' },
    { id: 'trends', label: 'Trends', icon: '📉', description: 'Time Series Analysis' },
    { id: 'comparison', label: 'Comparison', icon: '⚖️', description: 'Comparative Analysis' },
    { id: 'data-explorer', label: 'Data Explorer', icon: '🔍', description: 'Raw Data View' },
    { id: 'export', label: 'Export Data', icon: '💾', description: 'Download & Export' },
    { id: 'insights', label: 'AI Insights', icon: '🤖', description: 'Smart Recommendations' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        sidebar transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:translate-x-0
      `}>
        {/* Header */}
        <div className="p-6 border-b border-blue-300/30 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">EV Analytics</h2>
              <p className="text-sm text-blue-200 mt-1">Washington State Data</p>
            </div>
            <button
              onClick={onToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-blue-600/20 text-blue-200 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-2 min-h-0">
          <div className="space-y-2">
            {menuItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`flex sidebar-item ${activeSection === item.id ? 'active' : ''} group`}
              >
                <span className="text-2xl mr-2 group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{item.label}</div>
                  <div className="text-xs opacity-75 mt-0.5">{item.description}</div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-blue-300/30 flex-shrink-0">
          <div className="text-center text-xs text-blue-300">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-200">Live Dashboard</span>
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            </div>
            <p className="mt-1 text-blue-300/60">© 2025 EV Analytics Dashboard</p>
          </div>
        </div>
      </div>
    </>
  );
};