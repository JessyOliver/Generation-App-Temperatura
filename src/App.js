import React, { useState } from 'react';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherDisplay from './components/WeatherDisplay/WeatherDisplay';
import Loading from './components/Loading/Loading';
import Error from './components/Error/Error';
import { getWeatherData } from './services/weatherService';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState('celsius');

  const handleSearch = async (cityName) => {
    // Validação final
    if (!cityName || !cityName.trim()) {
      setError('Por favor, digite o nome de uma cidade');
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);
    setCity(cityName);

    try {
      const data = await getWeatherData(cityName, { 
        unit: 'celsius',
        useCache: true 
      });
      
      if (!data) {
        setError(`❌ Cidade "${cityName}" não foi encontrada. Verifique a ortografia e tente novamente.`);
      } else {
        setWeatherData(data);
        setUnit('celsius');
      }
    } catch (err) {
      // Tratamento de erros específicos
      if (err.message.includes('não encontrada') || err.message.includes('not found')) {
        setError(`❌ Cidade "${cityName}" não foi encontrada. Verifique a ortografia e tente novamente.`);
      } else if (err.message.includes('expirou') || err.message.includes('timeout')) {
        setError('⏱️ A requisição expirou. Verifique sua conexão e tente novamente.');
      } else if (err.message.includes('Muitas requisições')) {
        setError('🚫 Muitas requisições. Por favor, aguarde alguns minutos antes de tentar novamente.');
      } else {
        setError(err.message || '❌ Erro ao buscar dados meteorológicos. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="app-content">
        <h1 className="app-title">🌤️ Weather App</h1>
        <SearchBar onSearch={handleSearch} />
        
        {loading && <Loading />}
        {error && <Error message={error} />}
        {weatherData && (
          <WeatherDisplay 
            data={weatherData} 
            city={city}
            unit={unit}
            onUnitChange={setUnit}
          />
        )}
      </div>
    </div>
  );
}

export default App;
