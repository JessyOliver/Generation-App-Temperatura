import React from 'react';
import {
  calculateHeatIndex,
  calculateDewPoint,
  getWindScale,
  getUVRisk,
  getVisibilityCategory,
  getPressureCategory,
  getWeatherRecommendations
} from '../../utils/weatherCalculations';
import './DetailedMetrics.css';

function DetailedMetrics({ data }) {
  if (!data) return null;

  const heatIndex = calculateHeatIndex(data.temperature, data.humidity);
  const dewPoint = calculateDewPoint(data.temperature, data.humidity);
  const windScale = getWindScale(data.windSpeed);
  const uvRisk = getUVRisk(data.uvIndex);
  const visibility = getVisibilityCategory(data.visibility);
  const pressure = getPressureCategory(data.pressure);
  const recommendations = getWeatherRecommendations(data);

  return (
    <div className="detailed-metrics">
      <h3 className="metrics-title">📊 Métricas Meteorológicas Detalhadas</h3>

      {/* Grid de Métricas Principais */}
      <div className="metrics-grid">
        {/* Linha 1: Térmica */}
        <div className="metric-card thermal">
          <div className="metric-header">
            <span className="metric-icon">🌡️</span>
            <span className="metric-label">Índice de Calor</span>
          </div>
          <div className="metric-value">{heatIndex}°C</div>
          <div className="metric-detail">
            Sensação térmica em climas quentes/úmidos
          </div>
        </div>

        <div className="metric-card thermal">
          <div className="metric-header">
            <span className="metric-icon">💧</span>
            <span className="metric-label">Ponto de Orvalho</span>
          </div>
          <div className="metric-value">{dewPoint}°C</div>
          <div className="metric-detail">
            Temperatura de condensação do vapor
          </div>
        </div>

        {/* Linha 2: Pressão e Umidade */}
        <div className="metric-card pressure">
          <div className="metric-header">
            <span className="metric-icon">🔽</span>
            <span className="metric-label">Pressão Atmosférica</span>
          </div>
          <div className="metric-value">{data.pressure || 'N/A'} hPa</div>
          <div className="metric-detail">
            {pressure.category} • {pressure.description}
          </div>
          <div className="metric-trend">{pressure.trend} {pressure.risk}</div>
        </div>

        <div className="metric-card humidity">
          <div className="metric-header">
            <span className="metric-icon">💧</span>
            <span className="metric-label">Umidade Relativa</span>
          </div>
          <div className="metric-value">{data.humidity}%</div>
          <div className="metric-detail">
            {data.humidity < 30 ? 'Muito seco' : data.humidity < 60 ? 'Normal' : 'Úmido'}
          </div>
        </div>

        {/* Linha 3: Vento */}
        <div className="metric-card wind">
          <div className="metric-header">
            <span className="metric-icon">💨</span>
            <span className="metric-label">Vento</span>
          </div>
          <div className="metric-value">{data.windSpeed} km/h</div>
          <div className="metric-detail">
            Escala Beaufort: {windScale.scale}
          </div>
          <div className="metric-description">
            {windScale.emoji} {windScale.description}
          </div>
        </div>

        {/* Linha 4: UV e Visibilidade */}
        <div className={`metric-card uv ${uvRisk.level.toLowerCase()}`}>
          <div className="metric-header">
            <span className="metric-icon">☀️</span>
            <span className="metric-label">Índice UV</span>
          </div>
          <div className="metric-value">{data.uvIndex}</div>
          <div className="metric-detail">
            {uvRisk.emoji} {uvRisk.level} - Risco: {uvRisk.risk}
          </div>
        </div>

        <div className="metric-card visibility">
          <div className="metric-header">
            <span className="metric-icon">👁️</span>
            <span className="metric-label">Visibilidade</span>
          </div>
          <div className="metric-value">
            {data.visibility ? (data.visibility / 1000).toFixed(1) : 'N/A'} km
          </div>
          <div className="metric-detail">
            {visibility.emoji} {visibility.category}
          </div>
          <div className="metric-description">{visibility.description}</div>
        </div>
      </div>

      {/* Recomendações */}
      <div className="recommendations-section">
        <h4 className="recommendations-title">💡 Recomendações</h4>
        <div className="recommendations-list">
          {recommendations.map((rec, idx) => (
            <div key={idx} className={`recommendation recommendation-${rec.priority}`}>
              <span className="rec-emoji">{rec.emoji}</span>
              <span className="rec-text">{rec.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Resumo */}
      <div className="metrics-summary">
        <h4 className="summary-title">📋 Resumo do Clima</h4>
        <div className="summary-grid">
          <div className="summary-item">
            <span className="summary-label">Condição</span>
            <span className="summary-value">{data.description}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Zona</span>
            <span className="summary-value">
              {data.temperature < 0 ? '❄️ Congelante' : data.temperature < 10 ? '🥶 Frio' : data.temperature < 20 ? '😊 Fresco' : data.temperature < 30 ? '😌 Agradável' : data.temperature < 40 ? '😅 Quente' : '🔥 Muito quente'}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Conforto</span>
            <span className="summary-value">
              {data.humidity < 30 ? '😝 Seco' : data.humidity < 50 ? '😊 Confortável' : data.humidity < 70 ? '😐 Normal' : '😓 Úmido'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailedMetrics;
