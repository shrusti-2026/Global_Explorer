import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Country } from '../../types/country';
import { formatNumber } from '../../utils/formatNumber';
import { cn } from '../../utils/cn';

interface CountryCardProps {
  country: Country;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

export const CountryCard = ({ country, isFavorite, onToggleFavorite }: CountryCardProps) => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group hover:-translate-y-1.5 border border-slate-100 dark:border-slate-800 relative">
      <button
        onClick={onToggleFavorite}
        className="absolute top-3 right-3 z-10 p-2.5 rounded-xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-md shadow-sm border border-slate-100 dark:border-slate-700 transition-all hover:scale-110 active:scale-95"
      >
        <Heart className={cn("h-5 w-5 transition-colors", isFavorite ? "fill-red-500 text-red-500" : "text-slate-400 dark:text-slate-500")} />
      </button>
      
      <Link to={`/country/${country.cca3}`}>
        <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 relative">
          <img
            src={country.flags.svg}
            alt={country.flags.alt || `Flag of ${country.name.common}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>
        <div className="p-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 line-clamp-1 group-hover:text-blue-600 transition-colors" title={country.name.common}>
            {country.name.common}
          </h2>
          <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
            <p className="flex justify-between">
              <span className="font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider text-[10px]">Population</span>{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-200">{formatNumber(country.population)}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider text-[10px]">Region</span>{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-200">{country.region}</span>
            </p>
            <p className="flex justify-between">
              <span className="font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider text-[10px]">Capital</span>{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-200 truncate ml-4">
                {country.capital && country.capital.length > 0 ? country.capital[0] : 'N/A'}
              </span>
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};
