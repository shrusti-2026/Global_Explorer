import { CountryCard } from './CountryCard';
import { Country } from '../../types/country';

interface CountryGridProps {
  countries: Country[];
  favorites: string[];
  onToggleFavorite: (cca3: string) => void;
}

export const CountryGrid = ({ countries, favorites, onToggleFavorite }: CountryGridProps) => {
  if (countries.length === 0) {
    return (
      <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm col-span-full">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No countries found</h3>
        <p className="text-slate-500 dark:text-slate-400">Try adjusting your filters or resetting.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {countries.map((country) => (
        <CountryCard 
          key={country.cca3} 
          country={country} 
          isFavorite={favorites.includes(country.cca3)}
          onToggleFavorite={(e) => {
            e.preventDefault();
            onToggleFavorite(country.cca3);
          }}
        />
      ))}
    </div>
  );
};
