'use client';

import { useState } from 'react';
import { X, TrendingUp, Clock, PiggyBank, ArrowRight } from 'lucide-react';

type SortOption = 'trending' | 'newest' | 'highest-pool';
type Category = 'all' | 'strength' | 'cardio' | 'endurance' | 'flexibility';
type Status = 'active' | 'ending-soon' | 'completed';
type TimeRemaining = 'any' | '1h' | '24h' | '1w';

interface FilterState {
  sortBy: SortOption;
  categories: Category[];
  statuses: Status[];
  stakeRange: { min: number; max: number };
  timeRemaining: TimeRemaining;
}

interface FilterSortSheetProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApply: (filters: FilterState) => void;
  resultCount: number;
}

export default function FilterSortSheet({
  isOpen,
  onClose,
  filters: initialFilters,
  onApply,
  resultCount,
}: FilterSortSheetProps) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const sortOptions = [
    { id: 'trending' as SortOption, icon: TrendingUp, label: 'Trending' },
    { id: 'newest' as SortOption, icon: Clock, label: 'Newest First' },
    { id: 'highest-pool' as SortOption, icon: PiggyBank, label: 'Highest Pool' },
  ];

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'strength', label: 'Strength' },
    { id: 'cardio', label: 'Cardio' },
    { id: 'endurance', label: 'Endurance' },
    { id: 'flexibility', label: 'Flexibility' },
  ];

  const statuses: { id: Status; label: string }[] = [
    { id: 'active', label: 'Active' },
    { id: 'ending-soon', label: 'Ending Soon' },
    { id: 'completed', label: 'Completed' },
  ];

  const timeOptions: { id: TimeRemaining; label: string }[] = [
    { id: 'any', label: 'Any' },
    { id: '1h', label: '< 1h' },
    { id: '24h', label: '< 24h' },
    { id: '1w', label: '< 1w' },
  ];

  const handleReset = () => {
    setFilters({
      sortBy: 'trending',
      categories: ['all'],
      statuses: ['active'],
      stakeRange: { min: 0, max: 1000 },
      timeRemaining: 'any',
    });
  };

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const toggleCategory = (category: Category) => {
    if (category === 'all') {
      setFilters({ ...filters, categories: ['all'] });
    } else {
      const newCategories = filters.categories.filter(c => c !== 'all');
      if (newCategories.includes(category)) {
        const filtered = newCategories.filter(c => c !== category);
        setFilters({ ...filters, categories: filtered.length ? filtered : ['all'] });
      } else {
        setFilters({ ...filters, categories: [...newCategories, category] });
      }
    }
  };

  const toggleStatus = (status: Status) => {
    if (filters.statuses.includes(status)) {
      const filtered = filters.statuses.filter(s => s !== status);
      setFilters({ ...filters, statuses: filtered.length ? filtered : [status] });
    } else {
      setFilters({ ...filters, statuses: [...filters.statuses, status] });
    }
  };

  if (!isOpen) return null;

  // Calculate slider positions (percentage)
  const minPercent = (filters.stakeRange.min / 1000) * 100;
  const maxPercent = (filters.stakeRange.max / 1000) * 100;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Bottom Sheet Container */}
      <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col max-h-[92vh] rounded-t-[32px] bg-[#1e2210] border-t border-[#ccff00] shadow-[0_-10px_60px_-15px_rgba(0,0,0,0.8)]">
        
        {/* Drag Handle */}
        <div className="w-full flex justify-center pt-4 pb-2 shrink-0 cursor-grab active:cursor-grabbing">
          <div className="h-1.5 w-12 rounded-full bg-[#5d6831]/40" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-2 shrink-0">
          <div className="flex w-12 items-center justify-start">
            <button 
              onClick={onClose}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-7 h-7" />
            </button>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">
            Filter & Sort
          </h2>
          <div className="flex w-12 items-center justify-end">
            <button 
              onClick={handleReset}
              className="text-[#ccff00]/80 hover:text-[#ccff00] text-sm font-bold leading-normal tracking-wide shrink-0 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden pb-32 pt-2 no-scrollbar relative">
          
          {/* Sort By Section */}
          <div className="mb-6">
            <h3 className="text-white text-[18px] font-bold px-6 pb-4 pt-4">Sort By</h3>
            <div className="flex flex-col gap-3 px-6">
              {sortOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = filters.sortBy === option.id;
                return (
                  <label 
                    key={option.id}
                    className={`group flex items-center gap-4 rounded-2xl p-4 flex-row-reverse cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-[#ccff00]/50 bg-[#ccff00]/5 border' 
                        : 'bg-[#2a301a]/30 border border-transparent hover:bg-[#2a301a]/50'
                    }`}
                  >
                    <input 
                      type="radio"
                      name="sort_by"
                      checked={isSelected}
                      onChange={() => setFilters({ ...filters, sortBy: option.id })}
                      className="h-5 w-5 border-2 border-[#5d6831] bg-transparent text-[#ccff00] focus:ring-0 focus:ring-offset-0"
                    />
                    <div className="flex grow flex-col">
                      <p className={`text-sm font-semibold leading-normal transition-colors ${
                        isSelected ? 'text-[#ccff00]' : 'text-white'
                      }`}>
                        {option.label}
                      </p>
                    </div>
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-[#ccff00]' : 'text-[#5d6831]'}`} />
                  </label>
                );
              })}
            </div>
          </div>

          <div className="h-px bg-[#5d6831]/20 mx-6 mb-6" />

          {/* Categories Section */}
          <div className="mb-6">
            <h3 className="text-white text-[18px] font-bold px-6 pb-4">Categories</h3>
            <div className="flex gap-3 px-6 overflow-x-auto no-scrollbar pb-2">
              {categories.map((category) => {
                const isSelected = filters.categories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    onClick={() => toggleCategory(category.id)}
                    className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#ccff00] text-black font-bold shadow-[0_0_10px_rgba(204,255,0,0.3)]'
                        : 'border border-[#5d6831] bg-transparent text-white/90 hover:border-[#ccff00] hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status Section */}
          <div className="mb-6">
            <h3 className="text-white text-[18px] font-bold px-6 pb-4">Status</h3>
            <div className="flex gap-3 px-6 flex-wrap">
              {statuses.map((status) => {
                const isSelected = filters.statuses.includes(status.id);
                return (
                  <button
                    key={status.id}
                    onClick={() => toggleStatus(status.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#ccff00] text-black font-bold shadow-[0_0_10px_rgba(204,255,0,0.3)]'
                        : 'border border-[#5d6831] bg-transparent text-white/90 hover:border-[#ccff00] hover:text-white'
                    }`}
                  >
                    {status.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stake Range Section */}
          <div className="mb-8 px-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-white text-[18px] font-bold">Stake Range</h3>
              <span className="text-xs text-[#ccff00] font-bold tracking-wider">RACKD TOKEN</span>
            </div>

            {/* Slider Visual */}
            <div className="relative w-full h-8 mb-6">
              {/* Track Background */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-[#2a301a] rounded-full -translate-y-1/2" />
              {/* Active Track */}
              <div 
                className="absolute top-1/2 h-1 bg-[#ccff00] rounded-full -translate-y-1/2"
                style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
              />
              {/* Left Thumb */}
              <div 
                className="absolute top-1/2 w-6 h-6 rounded-full bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.5)] -translate-y-1/2 -translate-x-1/2 cursor-pointer"
                style={{ left: `${minPercent}%` }}
              />
              {/* Right Thumb */}
              <div 
                className="absolute top-1/2 w-6 h-6 rounded-full bg-[#ccff00] shadow-[0_0_10px_rgba(204,255,0,0.5)] -translate-y-1/2 -translate-x-1/2 cursor-pointer"
                style={{ left: `${maxPercent}%` }}
              />
            </div>

            {/* Inputs */}
            <div className="flex gap-4 items-center">
              <div className="flex-1 bg-[#2a301a]/50 rounded-xl p-3 border border-[#5d6831]/50 flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Min</span>
                <div className="flex items-center">
                  <span className="text-white font-bold text-lg">{filters.stakeRange.min}</span>
                </div>
              </div>
              <div className="text-gray-500 font-bold">-</div>
              <div className="flex-1 bg-[#2a301a]/50 rounded-xl p-3 border border-[#5d6831]/50 flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Max</span>
                <div className="flex items-center">
                  <span className="text-white font-bold text-lg">{filters.stakeRange.max}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Time Remaining Section */}
          <div className="mb-8">
            <h3 className="text-white text-[18px] font-bold px-6 pb-4">Time Remaining</h3>
            <div className="grid grid-cols-4 gap-2 px-6">
              {timeOptions.map((option) => {
                const isSelected = filters.timeRemaining === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => setFilters({ ...filters, timeRemaining: option.id })}
                    className={`rounded-xl py-3 text-xs font-bold text-center transition-colors ${
                      isSelected
                        ? 'bg-[#ccff00] text-black shadow-[0_0_10px_rgba(204,255,0,0.3)]'
                        : 'border border-[#5d6831] bg-transparent text-white/90 hover:border-[#ccff00] hover:text-white'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#1e2210] via-[#1e2210] via-80% to-transparent pt-10 pb-8">
          <button 
            onClick={handleApply}
            className="w-full bg-[#ccff00] hover:bg-[#d4ff2e] text-black font-extrabold text-base h-14 rounded-2xl shadow-[0_0_20px_rgba(204,255,0,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            Show {resultCount} Results
            <ArrowRight className="w-5 h-5 text-black" />
          </button>
          {/* Safe Area Spacer for iOS Home Indicator */}
          <div className="h-2" />
        </div>
      </div>
    </div>
  );
}
