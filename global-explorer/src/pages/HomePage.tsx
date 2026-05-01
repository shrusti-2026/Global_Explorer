import { useState, useMemo } from 'react';
import { SearchAndFilter } from '../components/ui/SearchAndFilter';
import { CountryGrid } from '../components/ui/CountryGrid';
import { Loader } from '../components/ui/Loader';
import { useCountries } from '../hooks/useCountries';

interface HomePageProps {
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
}

export const HomePage = ({ favorites, onToggleFavorite }: HomePageProps) => {
  const { countries, loading, error } = useCountries();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBusinessRegions, setSelectedBusinessRegions] = useState<string[]>([]);
  const [populationRange, setPopulationRange] = useState('');
  const [sortOption, setSortOption] = useState('name');
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredCountries = useMemo(() => {
    let result = [...countries];

    // Search by name or capital
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(c => 
        c.name.common.toLowerCase().includes(search) || 
        c.capital?.some(cap => cap.toLowerCase().includes(search))
      );
    }

    // Business Region Mapping (Multiselect)
    if (selectedBusinessRegions.length > 0) {
      result = result.filter(c => {
        const isAPAC = c.region === 'Asia' || c.region === 'Oceania';
        const isAMER = c.region === 'Americas';
        const isEMEA = c.region === 'Europe' || c.region === 'Africa';

        if (selectedBusinessRegions.includes('APAC') && isAPAC) return true;
        if (selectedBusinessRegions.includes('AMER') && isAMER) return true;
        if (selectedBusinessRegions.includes('EMEA') && isEMEA) return true;
        return false;
      });
    }

    // Population Filter
    if (populationRange) {
      result = result.filter(c => {
        if (populationRange === 'small') return c.population < 1000000;
        if (populationRange === 'medium') return c.population >= 1000000 && c.population <= 10000000;
        if (populationRange === 'large') return c.population > 10000000;
        return true;
      });
    }

    // Favorites Only
    if (showFavorites) {
      result = result.filter(c => favorites.includes(c.cca3));
    }

    // Sorting
    result.sort((a, b) => {
      if (sortOption === 'name') return a.name.common.localeCompare(b.name.common);
      if (sortOption === 'pop') return b.population - a.population;
      return 0;
    });

    return result;
  }, [countries, searchTerm, selectedBusinessRegions, populationRange, sortOption, showFavorites, favorites]);

  const handleToggleBusinessRegion = (region: string) => {
    setSelectedBusinessRegions(prev => 
      prev.includes(region) ? prev.filter(r => r !== region) : [...prev, region]
    );
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedBusinessRegions([]);
    setPopulationRange('');
    setSortOption('name');
    setShowFavorites(false);
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors">
      <SearchAndFilter 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm}
        selectedBusinessRegions={selectedBusinessRegions}
        onBusinessRegionToggle={handleToggleBusinessRegion}
        populationRange={populationRange}
        onPopulationChange={setPopulationRange}
        sortOption={sortOption}
        onSortChange={setSortOption}
        showFavorites={showFavorites}
        onToggleFavorites={() => setShowFavorites(!showFavorites)}
        onReset={handleReset}
      />

      {loading && <Loader />}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-6 py-4 rounded-3xl relative shadow-sm" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-10 animate-in fade-in duration-700">
          <div className="space-y-10">
            <div className="flex items-center justify-between px-4">
              <p className="text-slate-400 dark:text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">
                Showing <span className="text-slate-900 dark:text-white">{filteredCountries.length}</span> countries
              </p>
            </div>
            <CountryGrid 
              countries={filteredCountries} 
              favorites={favorites}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
        </div>
      )}
    </main>
  );
};
