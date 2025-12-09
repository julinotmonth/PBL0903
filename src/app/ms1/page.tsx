'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { CarWithSource } from '@/lib/database';
import CarTable from '@/components/CarTable';
import CarForm from '@/components/CarForm';
import CarDetail from '@/components/CarDetail';
import DeleteConfirm from '@/components/DeleteConfirm';
import Toast from '@/components/Toast';
import { 
  Database, 
  Server, 
  Plus, 
  RefreshCw, 
  Home,
  ArrowLeft,
  ArrowRight,
  Activity
} from 'lucide-react';

const MS = 'MS1';
const THEME_COLOR = 'purple';
const API_URL = '/api/ms1';
const AVAILABLE_DBS: ('DB-A' | 'DB-B')[] = ['DB-A'];
const DEFAULT_DB: 'DB-A' | 'DB-B' = 'DB-A';

export default function MS1Page() {
  const [cars, setCars] = useState<CarWithSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<CarWithSource | null>(null);
  const [toast, setToast] = useState({ message: '', type: 'success' as const, isVisible: false });

  const fetchCars = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCars(data);
    } catch (error) {
      showToast('Failed to fetch cars', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type, isVisible: true });
  };

  const handleCreate = () => {
    setSelectedCar(null);
    setIsFormOpen(true);
  };

  const handleEdit = (car: CarWithSource) => {
    setSelectedCar(car);
    setIsFormOpen(true);
  };

  const handleView = (car: CarWithSource) => {
    setSelectedCar(car);
    setIsDetailOpen(true);
  };

  const handleDeleteClick = (id: number, source: 'DB-A' | 'DB-B') => {
    const car = cars.find(c => c.id === id && c.source === source);
    if (car) {
      setSelectedCar(car);
      setIsDeleteOpen(true);
    }
  };

  const handleSave = async (carData: { carname: string; carbrand: string; carmodel: string; carprice: string; description: string; targetDb?: 'DB-A' | 'DB-B'; source?: 'DB-A' | 'DB-B' }) => {
    try {
      if (selectedCar) {
        const res = await fetch(API_URL, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: selectedCar.id, ...carData, source: selectedCar.source }),
        });
        if (res.ok) {
          showToast('Car updated successfully', 'success');
        } else {
          const err = await res.json();
          showToast(err.error || 'Failed to update', 'error');
        }
      } else {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(carData),
        });
        if (res.ok) {
          showToast('Car created successfully', 'success');
        }
      }
      fetchCars();
      setIsFormOpen(false);
    } catch (error) {
      showToast('Failed to save car', 'error');
    }
  };

  const handleDelete = async () => {
    if (!selectedCar?.id) return;
    try {
      const res = await fetch(`${API_URL}?id=${selectedCar.id}&source=${selectedCar.source}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        showToast('Car deleted successfully', 'success');
        fetchCars();
      } else {
        const err = await res.json();
        showToast(err.error || 'Failed to delete', 'error');
      }
    } catch (error) {
      showToast('Failed to delete car', 'error');
    } finally {
      setIsDeleteOpen(false);
      setSelectedCar(null);
    }
  };

  const dbACars = cars.filter(c => c.source === 'DB-A').length;

  return (
    <main className="min-h-screen p-6 md:p-8">
      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link 
              href="/"
              className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <Home className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 flex items-center justify-center">
                  <Server className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="font-display text-3xl font-bold bg-gradient-to-r from-purple-500 to-violet-600 bg-clip-text text-transparent">
                    {MS}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Database className="w-4 h-4 text-cyan-500" />
                    <span className="font-body text-sm text-cyan-400">DB-A only</span>
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <Link
              href="/ms3"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-500/10 border border-orange-500/30 hover:border-orange-500 transition-colors text-sm font-display"
            >
              <ArrowLeft className="w-4 h-4" />
              MS3
            </Link>
            <Link
              href="/ms2"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 hover:border-cyan-500 transition-colors text-sm font-display"
            >
              MS2
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Database Access Info */}
      <div className="mb-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/30">
        <div className="flex items-center gap-3">
          <Database className="w-5 h-5 text-purple-400" />
          <span className="font-display text-sm text-purple-300">
            MS1 Access: <span className="text-cyan-400">DB-A</span> (Read/Write)
          </span>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="cyber-card rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold">{cars.length}</div>
              <div className="font-body text-xs text-gray-500">Total Cars</div>
            </div>
          </div>
        </div>
        <div className="cyber-card rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
              <Database className="w-5 h-5 text-cyan-500" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-cyan-400">{dbACars}</div>
              <div className="font-body text-xs text-gray-500">DB-A Cars</div>
            </div>
          </div>
        </div>
        <div className="cyber-card rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Server className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-green-400">Active</div>
              <div className="font-body text-xs text-gray-500">Status</div>
            </div>
          </div>
        </div>
        <div className="cyber-card rounded-xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
              <span className="font-display text-sm font-bold text-pink-500">API</span>
            </div>
            <div>
              <div className="font-display text-sm font-bold text-pink-400">/api/ms1</div>
              <div className="font-body text-xs text-gray-500">Endpoint</div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={handleCreate}
          className="cyber-btn flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 hover:opacity-90 transition-opacity"
        >
          <Plus className="w-5 h-5" />
          Add Car to DB-A
        </button>
        <button
          onClick={fetchCars}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-700 hover:bg-gray-800 transition-colors font-display text-sm"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Table */}
      <div className="cyber-card rounded-2xl p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-purple-500" />
          </div>
        ) : (
          <CarTable
            cars={cars}
            ms={MS}
            themeColor={THEME_COLOR}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            onView={handleView}
            canEditDbA={true}
            canEditDbB={false}
          />
        )}
      </div>

      {/* Modals */}
      <CarForm
        car={selectedCar}
        ms={MS}
        themeColor={THEME_COLOR}
        onSave={handleSave}
        onClose={() => setIsFormOpen(false)}
        isOpen={isFormOpen}
        availableDatabases={AVAILABLE_DBS}
        defaultDatabase={DEFAULT_DB}
      />

      <CarDetail
        car={selectedCar}
        themeColor={THEME_COLOR}
        onClose={() => setIsDetailOpen(false)}
        isOpen={isDetailOpen}
      />

      <DeleteConfirm
        isOpen={isDeleteOpen}
        carName={selectedCar?.carname || ''}
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteOpen(false)}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </main>
  );
}
