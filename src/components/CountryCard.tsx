import type { Country } from '../types';

interface CountryCardProps {
  country: Country;
}

export function CountryCard({ country }: CountryCardProps) {
  const { name, flags, population, region, capital } = country;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:-translate-y-1 border border-gray-100">
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-gray-100 bg-gray-100 relative">
        <img
          src={flags.svg}
          alt={flags.alt || `Flag of ${name.common}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 line-clamp-1" title={name.common}>
          {name.common}
        </h2>
        <div className="space-y-2 text-sm text-gray-700">
          <p>
            <span className="font-semibold text-gray-900">Population:</span>{' '}
            {population.toLocaleString()}
          </p>
          <p>
            <span className="font-semibold text-gray-900">Region:</span> {region}
          </p>
          <p>
            <span className="font-semibold text-gray-900">Capital:</span>{' '}
            {capital && capital.length > 0 ? capital.join(', ') : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}
