'use client';

import { useState } from 'react';
import { CarWithSource } from '@/lib/database';
import { Pencil, Trash2, Eye, Search, Database } from 'lucide-react';

interface CarTableProps {
  cars: CarWithSource[];
  ms: string;
  themeColor: string;
  onEdit: (car: CarWithSource) => void;
  onDelete: (id: number, source: 'DB-A' | 'DB-B') => void;
  onView: (car: CarWithSource) => void;
  canEditDbA?: boolean;
  canEditDbB?: boolean;
}

export default function CarTable({ 
  cars, 
  ms, 
  themeColor, 
  onEdit, 
  onDelete, 
  onView,
  canEditDbA = true,
  canEditDbB = true
}: CarTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDb, setFilterDb] = useState<'all' | 'DB-A' | 'DB-B'>('all');
  
  const filteredCars = cars.filter(car => {
    const matchesSearch = 
      car.carname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.carbrand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.carmodel.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterDb === 'all' || car.source === filterDb;
    
    return matchesSearch && matchesFilter;
  });

  const getColorClasses = () => {
    switch (themeColor) {
      case 'purple':
        return {
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
          hover: 'hover:bg-purple-500/20',
          focusBorder: 'focus:border-purple-500',
        };
      case 'cyan':
        return {
          bg: 'bg-cyan-500/10',
          border: 'border-cyan-500/30',
          text: 'text-cyan-400',
          hover: 'hover:bg-cyan-500/20',
          focusBorder: 'focus:border-cyan-500',
        };
      case 'orange':
        return {
          bg: 'bg-orange-500/10',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
          hover: 'hover:bg-orange-500/20',
          focusBorder: 'focus:border-orange-500',
        };
      default:
        return {
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
          hover: 'hover:bg-purple-500/20',
          focusBorder: 'focus:border-purple-500',
        };
    }
  };

  const colors = getColorClasses();
  
  // Check if this MS has access to multiple databases
  const hasMultipleDatabases = cars.some(c => c.source === 'DB-A') && cars.some(c => c.source === 'DB-B');

  const canEdit = (car: CarWithSource) => {
    if (car.source === 'DB-A') return canEditDbA;
    if (car.source === 'DB-B') return canEditDbB;
    return false;
  };

  return (
    <div className="space-y-4">
      {/* Search Bar and Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${colors.text}`} />
          <input
            type="text"
            placeholder="Search cars..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`w-full pl-12 pr-4 py-3 rounded-xl cyber-input font-body ${colors.focusBorder}`}
          />
        </div>
        
        {/* Database Filter - Only show if multiple databases */}
        {hasMultipleDatabases && (
          <div className="flex gap-2">
            <button
              onClick={() => setFilterDb('all')}
              className={`px-4 py-2 rounded-xl font-display text-sm transition-all ${
                filterDb === 'all' 
                  ? 'bg-gray-700 text-white' 
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterDb('DB-A')}
              className={`px-4 py-2 rounded-xl font-display text-sm transition-all flex items-center gap-2 ${
                filterDb === 'DB-A' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'bg-gray-800/50 text-gray-400 hover:bg-cyan-500/10'
              }`}
            >
              <Database className="w-4 h-4" />
              DB-A
            </button>
            <button
              onClick={() => setFilterDb('DB-B')}
              className={`px-4 py-2 rounded-xl font-display text-sm transition-all flex items-center gap-2 ${
                filterDb === 'DB-B' 
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50' 
                  : 'bg-gray-800/50 text-gray-400 hover:bg-orange-500/10'
              }`}
            >
              <Database className="w-4 h-4" />
              DB-B
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-800">
        <table className="cyber-table w-full">
          <thead>
            <tr className={`${colors.bg}`}>
              <th className="px-4 py-3 text-left text-sm">ID</th>
              <th className="px-4 py-3 text-left text-sm">Source</th>
              <th className="px-4 py-3 text-left text-sm">Name</th>
              <th className="px-4 py-3 text-left text-sm">Brand</th>
              <th className="px-4 py-3 text-left text-sm">Model</th>
              <th className="px-4 py-3 text-left text-sm">Price (USD)</th>
              <th className="px-4 py-3 text-left text-sm">Description</th>
              <th className="px-4 py-3 text-center text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCars.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-12 text-center text-gray-500">
                  <div className="flex flex-col items-center gap-2">
                    <Search className="w-8 h-8 opacity-50" />
                    <span>No cars found</span>
                  </div>
                </td>
              </tr>
            ) : (
              filteredCars.map((car, idx) => (
                <tr 
                  key={`${car.source}-${car.id}`} 
                  className="border-t border-gray-800/50 animate-slide-up"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <td className="px-4 py-3">
                    <span className={`font-display ${colors.text}`}>#{car.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-display ${
                      car.source === 'DB-A' 
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                        : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    }`}>
                      <Database className="w-3 h-3" />
                      {car.source}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-body font-semibold">{car.carname}</td>
                  <td className="px-4 py-3 font-body text-gray-400">{car.carbrand}</td>
                  <td className="px-4 py-3 font-body text-gray-400">{car.carmodel}</td>
                  <td className="px-4 py-3">
                    <span className="font-display text-green-400">${car.carprice}</span>
                  </td>
                  <td className="px-4 py-3 font-body text-gray-500 text-sm max-w-[200px] truncate">
                    {car.description}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onView(car)}
                        className={`p-2 rounded-lg ${colors.bg} ${colors.hover} transition-colors`}
                        title="View"
                      >
                        <Eye className="w-4 h-4 text-gray-400" />
                      </button>
                      {canEdit(car) ? (
                        <>
                          <button
                            onClick={() => onEdit(car)}
                            className="p-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors"
                            title="Edit"
                          >
                            <Pencil className="w-4 h-4 text-blue-400" />
                          </button>
                          <button
                            onClick={() => car.id && onDelete(car.id, car.source)}
                            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-red-400" />
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-gray-600 px-2">Read Only</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap justify-between items-center gap-2 text-sm text-gray-500 font-body">
        <span>Showing {filteredCars.length} of {cars.length} cars</span>
        <div className="flex gap-4">
          {cars.filter(c => c.source === 'DB-A').length > 0 && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
              DB-A: {cars.filter(c => c.source === 'DB-A').length}
            </span>
          )}
          {cars.filter(c => c.source === 'DB-B').length > 0 && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              DB-B: {cars.filter(c => c.source === 'DB-B').length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
