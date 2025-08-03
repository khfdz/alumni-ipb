import { Search, Grid, List } from 'lucide-react';
import React from 'react';

const AcaraFilter = ({ 
  searchTerm, 
  setSearchTerm, 
  viewMode, 
  setViewMode, 
  totalEvents, 
  filteredCount 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Cari acara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:border-transparent transition-all duration-300"
            style={{ focusRingColor: '#a5eaee' }}
          />
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center space-x-1 p-1 rounded-lg" style={{ backgroundColor: 'rgba(165, 234, 238, 0.1)' }}>
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all duration-300 ${
              viewMode === 'grid' ? 'text-white' : 'text-gray-600'
            }`}
            style={viewMode === 'grid' ? { backgroundColor: '#23246e' } : {}}
          >
            <Grid size={18} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md transition-all duration-300 ${
              viewMode === 'list' ? 'text-white' : 'text-gray-600'
            }`}
            style={viewMode === 'list' ? { backgroundColor: '#23246e' } : {}}
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 text-sm text-gray-500">
        Menampilkan {filteredCount} dari {totalEvents} acara
      </div>
    </div>
  );
};

export default AcaraFilter;