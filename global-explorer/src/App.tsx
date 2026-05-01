import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/ui/Navbar';
import { HomePage } from './pages/HomePage';
import { DetailsPage } from './pages/DetailsPage';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleTheme = () => setDarkMode(!darkMode);

  const handleToggleFavorite = (cca3: string) => {
    setFavorites(prev => 
      prev.includes(cca3) ? prev.filter(id => id !== cca3) : [...prev, cca3]
    );
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen transition-colors">
        <Navbar darkMode={darkMode} onToggleTheme={handleToggleTheme} />
        <Routes>
          <Route path="/" element={<HomePage favorites={favorites} onToggleFavorite={handleToggleFavorite} />} />
          <Route path="/country/:code" element={<DetailsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
