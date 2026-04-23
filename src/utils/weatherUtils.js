// Interpretação dos códigos meteorológicos WMO
const WEATHER_CODES = {
  0: { icon: '☀️', description: 'Céu Limpo' },
  1: { icon: '🌤️', description: 'Principalmente Limpo' },
  2: { icon: '⛅', description: 'Parcialmente Nublado' },
  3: { icon: '☁️', description: 'Nublado' },
  45: { icon: '🌫️', description: 'Nevoeiro' },
  48: { icon: '🌫️', description: 'Nevoeiro com Deposição' },
  51: { icon: '🌧️', description: 'Chuva Leve' },
  53: { icon: '🌧️', description: 'Chuva Moderada' },
  55: { icon: '🌧️', description: 'Chuva Pesada' },
  61: { icon: '🌧️', description: 'Chuva Leve' },
  63: { icon: '🌧️', description: 'Chuva Moderada' },
  65: { icon: '⛈️', description: 'Chuva Pesada' },
  71: { icon: '❄️', description: 'Neve Leve' },
  73: { icon: '❄️', description: 'Neve Moderada' },
  75: { icon: '❄️', description: 'Neve Pesada' },
  80: { icon: '🌧️', description: 'Chuva Leve' },
  81: { icon: '🌧️', description: 'Chuva Moderada' },
  82: { icon: '🌧️', description: 'Chuva Violenta' },
  85: { icon: '❄️', description: 'Neve Leve' },
  86: { icon: '❄️', description: 'Neve Pesada' },
  95: { icon: '⛈️', description: 'Tempestade' },
  96: { icon: '⛈️', description: 'Tempestade com Granizo' },
  99: { icon: '⛈️', description: 'Tempestade com Granizo' },
};

/**
 * Formata dados meteorológicos da API
 * @param {object} data - Dados da Open-Meteo API
 * @param {string} cityName - Nome da cidade
 * @param {string} countryName - Nome do país
 * @param {string} admin1 - Estado/Região
 * @param {string} unit - Unidade de temperatura
 */
export const formatWeatherData = (
  data,
  cityName,
  countryName,
  admin1 = '',
  unit = 'celsius'
) => {
  const current = data.current;
  const weatherCode = current.weather_code;
  const weatherInfo = WEATHER_CODES[weatherCode] || {
    icon: '🌡️',
    description: 'Desconhecido',
  };

  const temperature = Math.round(current.temperature_2m);
  const apparentTemp = Math.round(current.apparent_temperature);

  return {
    // Localização
    city: cityName,
    country: countryName,
    region: admin1,
    timezone: data.timezone,

    // Temperatura
    temperature,
    apparentTemperature: apparentTemp,
    unit: unit === 'fahrenheit' ? '°F' : '°C',

    // Condições
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    uvIndex: Math.round(current.uv_index * 10) / 10,
    pressure: current.surface_pressure || null,
    visibility: current.visibility || null,
    weatherCode,
    description: weatherInfo.description,
    icon: weatherInfo.icon,

    // Metadata
    timestamp: new Date().toISOString(),
    cached: false,
  };
};

/**
 * Retorna ícone baseado no código meteorológico
 */
export const getWeatherIcon = (weatherCode) => {
  return WEATHER_CODES[weatherCode]?.icon || '🌡️';
};

/**
 * Retorna descrição baseada no código meteorológico
 */
export const getWeatherDescription = (weatherCode) => {
  return WEATHER_CODES[weatherCode]?.description || 'Desconhecido';
};

/**
 * Classifica a qualidade do UV
 */
export const getUVRisk = (uvIndex) => {
  if (uvIndex < 3) return { risk: 'Baixo', emoji: '🟢' };
  if (uvIndex < 6) return { risk: 'Moderado', emoji: '🟡' };
  if (uvIndex < 8) return { risk: 'Alto', emoji: '🟠' };
  if (uvIndex < 11) return { risk: 'Muito Alto', emoji: '🔴' };
  return { risk: 'Extremo', emoji: '⚫' };
};

/**
 * Calcula sensação térmica (Índice de Calor simplificado)
 */
export const calculateHeatIndex = (temp, humidity) => {
  const T = temp;
  const RH = humidity;

  if (T < 27) return temp;

  const c1 = -4.78469475556;
  const c2 = 1.61139411;
  const c3 = 2.338549;
  const c4 = -0.14611123;
  const c5 = -0.22475541;
  const c6 = -0.00385205;

  const HI = c1 + c2 * T + c3 * RH + c4 * T * RH + c5 * T * T + 
             c6 * RH * RH;
  
  return Math.round(HI);
};

/**
 * Classifica velocidade do vento
 */
export const getWindClass = (windSpeed) => {
  if (windSpeed < 2) return { class: 'Calmo', emoji: '🍃' };
  if (windSpeed < 6) return { class: 'Leve', emoji: '🌬️' };
  if (windSpeed < 12) return { class: 'Moderado', emoji: '💨' };
  if (windSpeed < 20) return { class: 'Fresco', emoji: '🌪️' };
  return { class: 'Forte', emoji: '🌀' };
};
