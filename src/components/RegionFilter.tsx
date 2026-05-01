interface RegionFilterProps {
  regionFilter: string;
  onRegionChange: (value: string) => void;
}

export function RegionFilter({ regionFilter, onRegionChange }: RegionFilterProps) {
  return (
    <div className="w-full md:w-64">
      <select
        className="block w-full py-3 pl-4 pr-10 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg shadow-sm bg-white cursor-pointer transition-shadow"
        value={regionFilter}
        onChange={(e) => onRegionChange(e.target.value)}
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}
