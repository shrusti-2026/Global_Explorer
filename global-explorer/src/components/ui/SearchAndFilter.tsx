import { Search, RotateCcw, Heart, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedBusinessRegions: string[];
  onBusinessRegionToggle: (region: string) => void;
  populationRange: string;
  onPopulationChange: (value: string) => void;
  sortOption: string;
  onSortChange: (value: string) => void;
  showFavorites: boolean;
  onToggleFavorites: () => void;
  onReset: () => void;
}

const BUSINESS_REGIONS = ['APAC', 'AMER', 'EMEA'];

export const SearchAndFilter = ({
  searchTerm,
  onSearchChange,
  selectedBusinessRegions,
  onBusinessRegionToggle,
  populationRange,
  onPopulationChange,
  sortOption,
  onSortChange,
  showFavorites,
  onToggleFavorites,
  onReset,
}: SearchAndFilterProps) => {
  return (
    <div className="space-y-10 mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Main Filter Section - Business Regions */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-[0.3em]">Select Business Region</h3>
          <span className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Multiselect Enabled</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {BUSINESS_REGIONS.map(region => (
            <button
              key={region}
              onClick={() => onBusinessRegionToggle(region)}
              className={cn(
                "px-10 py-5 rounded-2xl font-black text-xl transition-all border-2 shadow-sm flex items-center gap-4 active:scale-95",
                selectedBusinessRegions.includes(region)
                  ? "bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-200 dark:shadow-blue-900/20"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-blue-400 dark:hover:border-blue-500"
              )}
            >
              {region}
              {selectedBusinessRegions.includes(region) && (
                <div className="bg-white/20 rounded-lg p-0.5">
                  <Check className="h-5 w-5" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="h-px bg-slate-200 dark:bg-slate-800 w-full" />

      {/* Secondary Filter Section */}
      <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center">
        <div className="flex-1 relative shadow-sm rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 focus-within:ring-8 focus-within:ring-blue-100 dark:focus-within:ring-blue-900/10 transition-all">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-14 pr-6 py-5 bg-white dark:bg-slate-900 placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none sm:text-base font-medium"
            placeholder="Search by country or capital..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className="flex gap-4">
          <button
            onClick={onToggleFavorites}
            className={cn(
              "px-8 py-5 rounded-3xl font-black flex items-center justify-center gap-3 transition-all border shadow-sm",
              showFavorites 
                ? "bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400" 
                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
            )}
          >
            <Heart className={cn("h-5 w-5", showFavorites && "fill-current")} />
            <span className="hidden sm:inline">{showFavorites ? "Favorites Active" : "Favorites"}</span>
          </button>

          <button
            onClick={onReset}
            className="px-8 py-5 bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-black rounded-3xl hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-2xl"
          >
            <RotateCcw className="h-5 w-5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="relative">
          <select
            className="block w-full py-5 px-6 bg-slate-100 dark:bg-slate-800/80 border-transparent rounded-3xl text-slate-900 dark:text-white focus:outline-none focus:ring-8 focus:ring-blue-100 dark:focus:ring-blue-900/10 sm:text-base font-bold cursor-pointer appearance-none transition-all"
            value={populationRange}
            onChange={(e) => onPopulationChange(e.target.value)}
          >
            <option value="">Any Population</option>
            <option value="small">&lt; 1 Million</option>
            <option value="medium">1M – 10 Million</option>
            <option value="large">10 Million +</option>
          </select>
           <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none text-slate-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>

        <div className="relative">
          <select
            className="block w-full py-5 px-6 bg-slate-100 dark:bg-slate-800/80 border-transparent rounded-3xl text-slate-900 dark:text-white focus:outline-none focus:ring-8 focus:ring-blue-100 dark:focus:ring-blue-900/10 sm:text-base font-bold cursor-pointer appearance-none transition-all"
            value={sortOption}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="name">Sort: Alphabetical</option>
            <option value="pop">Sort: Population (High-Low)</option>
          </select>
           <div className="absolute inset-y-0 right-6 flex items-center pointer-events-none text-slate-400">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
      </div>
    </div>
  );
};
