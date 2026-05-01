import { CountryCard } from './CountryCard';
import type { Country } from '../types';

interface CountryListProps {
  countries: Country[];
}

export function CountryList({ countries }: CountryListProps) {
  if (countries.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 col-span-full">
        <h3 className="text-xl font-medium text-gray-900 mb-2">No countries found</h3>
        <p className="text-gray-500">Try adjusting your search or region filter.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {countries.map((country) => (
        <CountryCard key={country.cca3} country={country} />
      ))}
    </div>
  );
}
