/**
 * Utilitários para cálculos meteorológicos adicionais
 * Índice de calor, ponto de orvalho, classificações de vento, etc.
 */

/**
 * Calcula o índice de calor (Humidex) - sensação térmica em climas quentes/úmidos
 * @param {number} temp - Temperatura em Celsius
 * @param {number} humidity - Umidade relativa em %
 * @returns {number} Índice de calor em Celsius
 */
export const calculateHeatIndex = (temp, humidity) => {
  if (temp < 27) return temp; // Índice de calor só é relevante acima de 27°C
  
  // Fórmula do Humidex canadense
  const c1 = -42.379;
  const c2 = 2.04901523;
  const c3 = 10.14333127;
  const c4 = -0.22475541;
  const c5 = -0.00683783;
  const c6 = -0.05481717;
  const c7 = 0.00122874;
  const c8 = 0.00085282;
  const c9 = -0.00000199;

  const tempF = (temp * 9/5) + 32;
  const rh = humidity;

  const heatIndexF = c1 + (c2 * tempF) + (c3 * rh) + 
                     (c4 * tempF * rh) + (c5 * tempF * tempF) + 
                     (c6 * rh * rh) + (c7 * tempF * tempF * rh) + 
                     (c8 * tempF * rh * rh) + (c9 * tempF * tempF * rh * rh);

  return Math.round(((heatIndexF - 32) * 5/9) * 10) / 10;
};

/**
 * Calcula o ponto de orvalho (temperatura em que o vapor se condensa)
 * @param {number} temp - Temperatura em Celsius
 * @param {number} humidity - Umidade relativa em %
 * @returns {number} Ponto de orvalho em Celsius
 */
export const calculateDewPoint = (temp, humidity) => {
  const a = 17.27;
  const b = 237.7;
  
  const alpha = ((a * temp) / (b + temp)) + Math.log(humidity / 100);
  const dewPoint = (b * alpha) / (a - alpha);
  
  return Math.round(dewPoint * 10) / 10;
};

/**
 * Classifica a velocidade do vento pela escala Beaufort
 * @param {number} windSpeed - Velocidade do vento em km/h
 * @returns {object} { scale: número, description: string, emoji: string }
 */
export const getWindScale = (windSpeed) => {
  // Converter km/h para m/s
  const windMs = windSpeed / 3.6;

  if (windMs < 1) return { scale: 0, description: 'Calmaria', emoji: '🌊' };
  if (windMs < 2) return { scale: 1, description: 'Brisa muito leve', emoji: '🌬️' };
  if (windMs < 3) return { scale: 2, description: 'Brisa leve', emoji: '🌬️' };
  if (windMs < 5) return { scale: 3, description: 'Brisa fraca', emoji: '💨' };
  if (windMs < 8) return { scale: 4, description: 'Brisa moderada', emoji: '💨' };
  if (windMs < 11) return { scale: 5, description: 'Brisa fresca', emoji: '💨' };
  if (windMs < 14) return { scale: 6, description: 'Vento fresco', emoji: '🌪️' };
  if (windMs < 17) return { scale: 7, description: 'Vento forte', emoji: '🌪️' };
  if (windMs < 21) return { scale: 8, description: 'Vento muito forte', emoji: '⛈️' };
  if (windMs < 24) return { scale: 9, description: 'Vendaval', emoji: '⛈️' };
  if (windMs < 28) return { scale: 10, description: 'Vendaval forte', emoji: '⛈️' };
  if (windMs < 32) return { scale: 11, description: 'Tormenta', emoji: '⛈️' };
  return { scale: 12, description: 'Furacão', emoji: '🌀' };
};

/**
 * Classifica o índice UV
 * @param {number} uvIndex - Índice UV
 * @returns {object} { level: string, risk: string, emoji: string }
 */
export const getUVRisk = (uvIndex) => {
  if (uvIndex < 3) return { level: 'Baixo', risk: 'Mínimo', emoji: '🟢' };
  if (uvIndex < 6) return { level: 'Moderado', risk: 'Moderado', emoji: '🟡' };
  if (uvIndex < 8) return { level: 'Alto', risk: 'Alto', emoji: '🟠' };
  if (uvIndex < 11) return { level: 'Muito Alto', risk: 'Muito Alto', emoji: '🔴' };
  return { level: 'Extremo', risk: 'Extremo', emoji: '🟣' };
};

/**
 * Classifica a visibilidade
 * @param {number} visibility - Visibilidade em metros
 * @returns {object} { category: string, description: string, emoji: string }
 */
export const getVisibilityCategory = (visibility) => {
  if (!visibility) return { category: 'N/A', description: 'Dados não disponíveis', emoji: '❓' };
  
  const visKm = visibility / 1000;
  
  if (visKm < 0.1) return { category: 'Nenhuma', description: 'Nevoeiro muito denso', emoji: '🌫️' };
  if (visKm < 0.5) return { category: 'Muito baixa', description: 'Nevoeiro denso', emoji: '🌫️' };
  if (visKm < 1) return { category: 'Baixa', description: 'Nevoeiro moderado', emoji: '🌫️' };
  if (visKm < 2) return { category: 'Reduzida', description: 'Nevoeiro leve', emoji: '🌫️' };
  if (visKm < 4) return { category: 'Moderada', description: 'Céu nublado', emoji: '⛅' };
  if (visKm < 10) return { category: 'Boa', description: 'Boa visibilidade', emoji: '👁️' };
  if (visKm < 20) return { category: 'Muito boa', description: 'Ótima visibilidade', emoji: '👁️' };
  return { category: 'Excelente', description: 'Visibilidade perfeita', emoji: '👁️' };
};

/**
 * Classifica a pressão atmosférica e tendência
 * @param {number} pressure - Pressão em hPa
 * @returns {object} { category: string, description: string, trend: string }
 */
export const getPressureCategory = (pressure) => {
  if (!pressure) return { category: 'N/A', description: 'Dados não disponíveis', trend: '➡️' };

  // Pressão normal está entre 980-1020 hPa
  if (pressure < 980) {
    return {
      category: 'Baixa',
      description: 'Possível mau tempo',
      trend: '📉',
      risk: 'Chuva provável'
    };
  }
  
  if (pressure < 1000) {
    return {
      category: 'Moderada',
      description: 'Tempo instável',
      trend: '➡️',
      risk: 'Possível chuva'
    };
  }
  
  if (pressure < 1020) {
    return {
      category: 'Normal',
      description: 'Tempo estável',
      trend: '➡️',
      risk: 'Céu aberto'
    };
  }
  
  return {
    category: 'Alta',
    description: 'Bom tempo esperado',
    trend: '📈',
    risk: 'Tempo ensolarado'
  };
};

/**
 * Calcula a probabilidade de precipitação com base em vários fatores
 * @param {number} humidity - Umidade relativa
 * @param {number} cloudCover - Cobertura de nuvens (0-100%)
 * @returns {number} Probabilidade em %
 */
export const calculatePrecipitationProbability = (humidity, cloudCover = 0) => {
  if (!humidity) return 0;
  
  // Fórmula simplificada
  let probability = (humidity - 30) * 2; // Começa a aumentar depois de 30% de umidade
  
  if (cloudCover) {
    probability += cloudCover * 0.3; // Adiciona influência da cobertura de nuvens
  }
  
  // Limitar entre 0 e 100
  return Math.min(100, Math.max(0, Math.round(probability)));
};

/**
 * Fornece recomendações baseadas nas condições climáticas
 * @param {object} data - Dados meteorológicos
 * @returns {array} Array de recomendações
 */
export const getWeatherRecommendations = (data) => {
  const recommendations = [];
  
  const { temperature, humidity, uvIndex, windSpeed, weatherCode } = data;
  
  // Recomendações de proteção solar
  if (uvIndex >= 6) {
    recommendations.push({
      emoji: '☀️',
      text: 'Use protetor solar (FPS 30+). Índice UV alto!',
      priority: 'high'
    });
  }
  
  // Recomendações de hidratação
  if (temperature > 30 && humidity < 50) {
    recommendations.push({
      emoji: '💧',
      text: 'Beba muita água. Calor intenso e clima seco.',
      priority: 'high'
    });
  }
  
  // Recomendações de roupa
  if (temperature < 10) {
    recommendations.push({
      emoji: '🧥',
      text: 'Vista-se em camadas. Faz frio!',
      priority: 'medium'
    });
  }
  
  if (temperature > 28) {
    recommendations.push({
      emoji: '👕',
      text: 'Use roupas leves e claras.',
      priority: 'medium'
    });
  }
  
  // Recomendações de vento
  if (windSpeed > 40) {
    recommendations.push({
      emoji: '🌪️',
      text: 'Vento forte! Tenha cuidado ao sair.',
      priority: 'high'
    });
  }
  
  // Recomendações de chuva
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) {
    recommendations.push({
      emoji: '☔',
      text: 'Leve um guarda-chuva. Chuva esperada.',
      priority: 'high'
    });
  }
  
  // Se tudo está ótimo
  if (recommendations.length === 0) {
    recommendations.push({
      emoji: '✨',
      text: 'Excelente dia! Aproveite ao máximo.',
      priority: 'low'
    });
  }
  
  return recommendations;
};

/**
 * Sensação térmica com base em temperatura e vento
 * @param {number} temp - Temperatura em Celsius
 * @param {number} windSpeed - Velocidade do vento em km/h
 * @returns {number} Temperatura aparente
 */
export const calculateWindChill = (temp, windSpeed) => {
  if (temp > 10 || windSpeed < 5) return temp;
  
  // Fórmula do índice de sensação térmica
  const windMs = windSpeed / 3.6;
  const windChill = 13.12 + 0.6215 * temp - 11.37 * Math.pow(windMs, 0.16) + 0.3965 * temp * Math.pow(windMs, 0.16);
  
  return Math.round(windChill * 10) / 10;
};
