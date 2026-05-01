import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Users, Globe, Building2, Languages } from 'lucide-react';
import { Country } from '../types/country';
import { fetchCountryByCode } from '../services/api';
import { Loader } from '../components/ui/Loader';
import { formatNumber } from '../utils/formatNumber';

export const DetailsPage = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!code) return;
    const getDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchCountryByCode(code);
        setCountry(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load details');
      } finally {
        setLoading(false);
      }
    };
    getDetails();
  }, [code]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950"><Loader /></div>;
  if (error || !country) return <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50 dark:bg-slate-950 transition-colors"><p className="text-red-500 font-bold">{error || 'Country not found'}</p><button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 text-white rounded-xl">Go Back</button></div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 pt-10">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-colors mb-10 group"
        >
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
          Back to List
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2">
            <img 
              src={country.flags.svg} 
              alt={country.flags.alt} 
              className="w-full h-auto rounded-2xl"
            />
          </div>

          <div className="space-y-10">
            <div>
              <h1 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white mb-2 leading-tight">
                {country.name.common}
              </h1>
              <p className="text-xl text-slate-400 font-medium">{country.name.official}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: 'Population', value: formatNumber(country.population), icon: Users },
                { label: 'Region', value: country.region, icon: MapPin },
                { label: 'Subregion', value: country.subregion || 'N/A', icon: Globe },
                { label: 'Capital', value: country.capital?.join(', ') || 'N/A', icon: Building2 },
                { label: 'Languages', value: Object.values(country.languages || {}).join(', ') || 'N/A', icon: Languages },
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex gap-4">
                  <div className="h-12 w-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 shrink-0">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-lg font-bold text-slate-900 dark:text-white">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {country.borders && country.borders.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-widest text-sm">Border Countries</h3>
                <div className="flex flex-wrap gap-2">
                  {country.borders.map(border => (
                    <Link 
                      key={border} 
                      to={`/country/${border}`}
                      className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:border-blue-500 transition-all shadow-sm"
                    >
                      {border}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
