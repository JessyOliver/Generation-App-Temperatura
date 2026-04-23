import axios from 'axios';
import { getCoordinates } from '../utils/geoUtils';
import { formatWeatherData } from '../utils/weatherUtils';

const OPEN_METEO_API = 'https://api.open-meteo.com/v1/forecast';
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos
const REQUEST_TIMEOUT = 8000; // 8 segundos

let weatherCache = {};

/**
 * Busca dados meteorológicos de uma cidade
 * @param {string} cityName - Nome da cidade
 * @param {object} options - Opções de configuração
 * @param {string} options.unit - Unidade de temperatura ('celsius' ou 'fahrenheit')
 * @param {boolean} options.useCache - Usar cache local (padrão: true)
 * @returns {Promise<object>} Dados meteorológicos formatados
 */
export const getWeatherData = async (
  cityName,
  options = { unit: 'celsius', useCache: true }
) => {
  try {
    // Validar entrada
    if (!cityName || typeof cityName !== 'string') {
      throw new Error('Nome da cidade inválido');
    }

    const trimmedCity = cityName.trim();
    if (trimmedCity.length < 2) {
      throw new Error('Nome da cidade deve ter pelo menos 2 caracteres');
    }

    // Verificar cache
    const cacheKey = `${trimmedCity.toLowerCase()}_${options.unit}`;
    if (options.useCache && weatherCache[cacheKey]) {
      const cached = weatherCache[cacheKey];
      if (Date.now() - cached.timestamp < CACHE_DURATION) {
        console.log('📦 Dados em cache:', trimmedCity);
        return cached.data;
      }
    }

    // Obter coordenadas da cidade
    const coordinates = await getCoordinates(trimmedCity);

    if (!coordinates) {
      throw new Error(`Cidade "${trimmedCity}" não encontrada. Verifique a ortografia.`);
    }

    const { latitude, longitude, name, country, admin1 } = coordinates;

    // Buscar dados meteorológicos com timeout
    const response = await axios.get(OPEN_METEO_API, {
      timeout: REQUEST_TIMEOUT,
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature,uv_index,surface_pressure,visibility',
        hourly: 'temperature_2m,weather_code',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,uv_index_max,precipitation_probability_max',
        timezone: 'auto',
        temperature_unit: options.unit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
      },
    });

    // Validar resposta
    if (!response.data || !response.data.current) {
      throw new Error('Resposta da API inválida');
    }

    // Formatar dados
    const formattedData = formatWeatherData(
      response.data,
      name,
      country,
      admin1,
      options.unit
    );

    // Guardar em cache
    weatherCache[cacheKey] = {
      data: formattedData,
      timestamp: Date.now(),
    };

    return formattedData;
  } catch (error) {
    // Tratamento de erros específico
    if (error.code === 'ECONNABORTED') {
      throw new Error('Requisição expirou. Tente novamente.');
    }
    if (error.response?.status === 400) {
      throw new Error('Coordenadas inválidas para a API.');
    }
    if (error.response?.status === 429) {
      throw new Error('Muitas requisições. Aguarde alguns minutos.');
    }
    throw new Error(error.message || 'Erro ao buscar dados meteorológicos');
  }
};

/**
 * Limpa o cache armazenado
 */
export const clearWeatherCache = () => {
  weatherCache = {};
  console.log('🗑️ Cache limpo');
};

/**
 * Retorna informações sobre o cache
 */
export const getCacheInfo = () => {
  return {
    entries: Object.keys(weatherCache).length,
    size: JSON.stringify(weatherCache).length,
    duration: `${CACHE_DURATION / 1000}s`,
  };
};
