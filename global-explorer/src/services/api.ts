import { Country } from '../types/country';

const API_URL = 'https://restcountries.com/v3.1/all?fields=name,flags,population,region,subregion,capital,cca2,cca3,languages,borders';

export const fetchCountries = async (): Promise<Country[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch countries');
  }
  return response.json();
};

export const fetchCountryByCode = async (code: string): Promise<Country> => {
  const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,flags,population,region,subregion,capital,cca2,cca3,languages,borders`);
  if (!response.ok) {
    throw new Error('Failed to fetch country details');
  }
  const data = await response.json();
  return Array.isArray(data) ? data[0] : data;
};
