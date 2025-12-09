'use client';

import { CarWithSource } from '@/lib/database';
import { X, Car as CarIcon, Tag, Layers, DollarSign, FileText, Database } from 'lucide-react';

interface CarDetailProps {
  car: CarWithSource | null;
  themeColor: string;
  onClose: () => void;
  isOpen: boolean;
}

export default function CarDetail({ car, themeColor, onClose, isOpen }: CarDetailProps) {
  const getColorClasses = () => {
    switch (themeColor) {
      case 'purple':
        return {
          gradient: 'from-purple-500 to-violet-600',
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
        };
      case 'cyan':
        return {
          gradient: 'from-cyan-500 to-teal-600',
          bg: 'bg-cyan-500/10',
          border: 'border-cyan-500/30',
          text: 'text-cyan-400',
        };
      case 'orange':
        return {
          gradient: 'from-orange-500 to-amber-600',
          bg: 'bg-orange-500/10',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
        };
      default:
        return {
          gradient: 'from-purple-500 to-violet-600',
          bg: 'bg-purple-500/10',
          border: 'border-purple-500/30',
          text: 'text-purple-400',
        };
    }
  };

  const colors = getColorClasses();

  if (!isOpen || !car) return null;

  const details = [
    { icon: Database, label: 'Database Source', value: car.source, isSource: true },
    { icon: CarIcon, label: 'Car Name', value: car.carname },
    { icon: Tag, label: 'Brand', value: car.carbrand },
    { icon: Layers, label: 'Model', value: car.carmodel },
    { icon: DollarSign, label: 'Price', value: `$${car.carprice}` },
    { icon: FileText, label: 'Description', value: car.description },
  ];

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
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${colors.gradient} flex items-center justify-center`}>
              <CarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">{car.carname}</h2>
              <div className="flex items-center gap-2">
                <span className={`font-display text-sm ${colors.text}`}>ID #{car.id}</span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-display ${
                  car.source === 'DB-A' 
                    ? 'bg-cyan-500/20 text-cyan-400' 
                    : 'bg-orange-500/20 text-orange-400'
                }`}>
                  {car.source}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Details */}
        <div className="space-y-4">
          {details.map((detail, idx) => (
            <div 
              key={detail.label}
              className={`flex items-start gap-4 p-4 rounded-xl ${
                detail.isSource 
                  ? car.source === 'DB-A' 
                    ? 'bg-cyan-500/10 border border-cyan-500/30' 
                    : 'bg-orange-500/10 border border-orange-500/30'
                  : `${colors.bg} ${colors.border} border`
              } animate-slide-up`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                detail.isSource
                  ? car.source === 'DB-A'
                    ? 'bg-gradient-to-r from-cyan-500 to-teal-600'
                    : 'bg-gradient-to-r from-orange-500 to-amber-600'
                  : `bg-gradient-to-r ${colors.gradient}`
              }`}>
                <detail.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display text-xs text-gray-500 uppercase tracking-wider mb-1">
                  {detail.label}
                </div>
                <div className={`font-body text-lg ${
                  detail.isSource 
                    ? car.source === 'DB-A' ? 'text-cyan-400' : 'text-orange-400'
                    : ''
                }`}>
                  {detail.value}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-full mt-6 px-4 py-3 rounded-xl border border-gray-700 hover:bg-gray-800 transition-colors font-display text-sm"
        >
          Close
        </button>
      </div>
    </div>
  );
}
