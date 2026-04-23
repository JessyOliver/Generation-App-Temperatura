import React, { useState } from 'react';
import DetailedMetrics from '../DetailedMetrics/DetailedMetrics';
import './WeatherDisplay.css';

function WeatherDisplay({ data, city, unit = 'celsius' }) {
  const [displayUnit, setDisplayUnit] = useState(unit || 'celsius');

  // Função para converter Celsius para Fahrenheit
  const celsiusToFahrenheit = (celsius) => Math.round((celsius * 9 / 5) + 32);

  // Obter temperatura em ambas as unidades
  const tempCelsius = data.temperature;
  const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
  const apparentCelsius = data.apparentTemperature;
  const apparentFahrenheit = celsiusToFahrenheit(apparentCelsius);

  // Temperatura a exibir
  const tempDisplay = displayUnit === 'celsius' ? tempCelsius : tempFahrenheit;
  const apparentDisplay = displayUnit === 'celsius' ? apparentCelsius : apparentFahrenheit;
  const unitSymbol = displayUnit === 'celsius' ? '°C' : '°F';

  const handleUnitChange = (newUnit) => {
    setDisplayUnit(newUnit);
  };

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h2 className="city-name">
          📍 {city}, {data.country}
        </h2>
        {data.region && <p className="city-region">{data.region}</p>}
      </div>

      {/* Seletor de Unidade */}
      <div className="temperature-selector">
        <button
          className={`temp-btn ${displayUnit === 'celsius' ? 'active' : ''}`}
          onClick={() => handleUnitChange('celsius')}
          title="Exibir em Celsius"
        >
          °C Celsius
        </button>
        <span className="separator">|</span>
        <button
          className={`temp-btn ${displayUnit === 'fahrenheit' ? 'active' : ''}`}
          onClick={() => handleUnitChange('fahrenheit')}
          title="Exibir em Fahrenheit"
        >
          °F Fahrenheit
        </button>
      </div>

      {/* Informação Principal */}
      <div className="weather-main">
        <div className="weather-icon">{data.icon}</div>
        <div className="weather-info">
          <div className="temperature-display">
            <div className="temperature">{tempDisplay}{unitSymbol}</div>
            <div className="description">{data.description}</div>
          </div>
          {/* Conversão rápida */}
          <div className="conversion-info">
            {displayUnit === 'celsius' ? (
              <small>🔄 = {tempFahrenheit}°F</small>
            ) : (
              <small>🔄 = {tempCelsius}°C</small>
            )}
          </div>
        </div>
      </div>

      {/* Detalhes do Clima */}
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">🌡️ Sensação Térmica</span>
          <span className="detail-value">{apparentDisplay}{unitSymbol}</span>
          <small className="detail-conversion">
            {displayUnit === 'celsius' 
              ? `≈ ${apparentFahrenheit}°F` 
              : `≈ ${apparentCelsius}°C`
            }
          </small>
        </div>

        <div className="detail-item">
          <span className="detail-label">💧 Umidade</span>
          <span className="detail-value">{data.humidity}%</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">💨 Vento</span>
          <span className="detail-value">{data.windSpeed} km/h</span>
        </div>

        <div className="detail-item">
          <span className="detail-label">☀️ Índice UV</span>
          <span className="detail-value">{data.uvIndex}</span>
        </div>
      </div>

      {/* Informações Adicionais */}
      <div className="weather-additional">
        <div className="info-box">
          <span className="info-label">🕐 Atualizado</span>
          <span className="info-value">
            {new Date(data.timestamp).toLocaleTimeString('pt-BR', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
        <div className="info-box">
          <span className="info-label">🌍 Timezone</span>
          <span className="info-value">{data.timezone}</span>
        </div>
      </div>

      {/* Métricas Detalhadas */}
      <DetailedMetrics data={{
        temperature: data.temperature,
        humidity: data.humidity,
        windSpeed: data.windSpeed,
        uvIndex: data.uvIndex,
        pressure: data.pressure,
        visibility: data.visibility,
        weatherCode: data.weatherCode,
        description: data.description
      }} />

      <div className="weather-footer">
        <small>📊 Dados fornecidos por Open-Meteo API</small>
      </div>
    </div>
  );
}

export default WeatherDisplay;
