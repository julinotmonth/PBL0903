'use client';

import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteConfirmProps {
  isOpen: boolean;
  carName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirm({ isOpen, carName, onConfirm, onCancel }: DeleteConfirmProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onCancel}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md cyber-card rounded-2xl p-8 animate-slide-up border border-red-500/30">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <h2 className="font-display text-xl font-bold mb-2">Delete Car</h2>
          <p className="font-body text-gray-400">
            Are you sure you want to delete <span className="text-white font-semibold">{carName}</span>? This action cannot be undone.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-700 hover:bg-gray-800 transition-colors font-display text-sm"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition-colors font-display text-sm flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
