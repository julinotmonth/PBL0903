'use client';

import { useState, useEffect } from 'react';
import { CarWithSource } from '@/lib/database';
import { X, Save, Car as CarIcon, Database } from 'lucide-react';

interface CarFormProps {
  car?: CarWithSource | null;
  ms: string;
  themeColor: string;
  onSave: (car: { carname: string; carbrand: string; carmodel: string; carprice: string; description: string; targetDb?: 'DB-A' | 'DB-B'; source?: 'DB-A' | 'DB-B' }) => void;
  onClose: () => void;
  isOpen: boolean;
  availableDatabases: ('DB-A' | 'DB-B')[];
  defaultDatabase: 'DB-A' | 'DB-B';
}

export default function CarForm({ 
  car, 
  ms, 
  themeColor, 
  onSave, 
  onClose, 
  isOpen,
  availableDatabases,
  defaultDatabase
}: CarFormProps) {
  const [formData, setFormData] = useState({
    carname: '',
    carbrand: '',
    carmodel: '',
    carprice: '',
    description: '',
    targetDb: defaultDatabase as 'DB-A' | 'DB-B',
  });

  useEffect(() => {
    if (car) {
      setFormData({
        carname: car.carname,
        carbrand: car.carbrand,
        carmodel: car.carmodel,
        carprice: car.carprice,
        description: car.description,
        targetDb: car.source,
      });
    } else {
      setFormData({
        carname: '',
        carbrand: '',
        carmodel: '',
        carprice: '',
        description: `Input from ${ms}`,
        targetDb: defaultDatabase,
      });
    }
  }, [car, ms, defaultDatabase]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (car) {
      // Update - use source from original car
      onSave({ ...formData, source: car.source });
    } else {
      // Create - use selected targetDb
      onSave(formData);
    }
  };

  const getColorClasses = () => {
    switch (themeColor) {
      case 'purple':
        return {
          gradient: 'from-purple-500 to-violet-600',
          bg: 'bg-purple-500',
          border: 'border-purple-500',
          focusBorder: 'focus:border-purple-500',
          ring: 'focus:ring-purple-500/20',
        };
      case 'cyan':
        return {
          gradient: 'from-cyan-500 to-teal-600',
          bg: 'bg-cyan-500',
          border: 'border-cyan-500',
          focusBorder: 'focus:border-cyan-500',
          ring: 'focus:ring-cyan-500/20',
        };
      case 'orange':
        return {
          gradient: 'from-orange-500 to-amber-600',
          bg: 'bg-orange-500',
          border: 'border-orange-500',
          focusBorder: 'focus:border-orange-500',
          ring: 'focus:ring-orange-500/20',
        };
      default:
        return {
          gradient: 'from-purple-500 to-violet-600',
          bg: 'bg-purple-500',
          border: 'border-purple-500',
          focusBorder: 'focus:border-purple-500',
          ring: 'focus:ring-purple-500/20',
        };
    }
  };

  const colors = getColorClasses();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-lg cyber-card rounded-2xl p-8 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${colors.gradient} flex items-center justify-center`}>
              <CarIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">
                {car ? 'Edit Car' : 'Add New Car'}
              </h2>
              {car && (
                <span className={`text-xs ${car.source === 'DB-A' ? 'text-cyan-400' : 'text-orange-400'}`}>
                  {car.source}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Database Selection - Only for new cars and if multiple DBs available */}
          {!car && availableDatabases.length > 1 && (
            <div>
              <label className="block font-display text-sm text-gray-400 mb-2">
                Target Database
              </label>
              <div className="flex gap-3">
                {availableDatabases.map((db) => (
                  <button
                    key={db}
                    type="button"
                    onClick={() => setFormData({ ...formData, targetDb: db })}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border transition-all ${
                      formData.targetDb === db
                        ? db === 'DB-A'
                          ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                          : 'bg-orange-500/20 border-orange-500 text-orange-400'
                        : 'border-gray-700 text-gray-400 hover:border-gray-600'
                    }`}
                  >
                    <Database className="w-4 h-4" />
                    <span className="font-display text-sm">{db}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block font-display text-sm text-gray-400 mb-2">
              Car Name
            </label>
            <input
              type="text"
              value={formData.carname}
              onChange={(e) => setFormData({ ...formData, carname: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl cyber-input font-body ${colors.focusBorder}`}
              placeholder="Enter car name"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-display text-sm text-gray-400 mb-2">
                Brand
              </label>
              <input
                type="text"
                value={formData.carbrand}
                onChange={(e) => setFormData({ ...formData, carbrand: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl cyber-input font-body ${colors.focusBorder}`}
                placeholder="Brand"
                required
              />
            </div>
            <div>
              <label className="block font-display text-sm text-gray-400 mb-2">
                Model
              </label>
              <input
                type="text"
                value={formData.carmodel}
                onChange={(e) => setFormData({ ...formData, carmodel: e.target.value })}
                className={`w-full px-4 py-3 rounded-xl cyber-input font-body ${colors.focusBorder}`}
                placeholder="Model"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-display text-sm text-gray-400 mb-2">
              Price (USD)
            </label>
            <input
              type="text"
              value={formData.carprice}
              onChange={(e) => setFormData({ ...formData, carprice: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl cyber-input font-body ${colors.focusBorder}`}
              placeholder="Enter price"
              required
            />
          </div>

          <div>
            <label className="block font-display text-sm text-gray-400 mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl cyber-input font-body resize-none ${colors.focusBorder}`}
              placeholder="Enter description"
              rows={3}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-700 hover:bg-gray-800 transition-colors font-display text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`flex-1 px-4 py-3 rounded-xl bg-gradient-to-r ${colors.gradient} hover:opacity-90 transition-opacity font-display text-sm flex items-center justify-center gap-2`}
            >
              <Save className="w-4 h-4" />
              {car ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
