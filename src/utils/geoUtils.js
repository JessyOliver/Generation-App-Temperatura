import axios from 'axios';

const GEO_CODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const GEO_TIMEOUT = 5000; // 5 segundos
let geoCache = {};

/**
 * Converte nome da cidade em coordenadas (latitude/longitude)
 * @param {string} cityName - Nome da cidade
 * @param {object} options - Opções adicionais
 * @returns {Promise<object|null>} Coordenadas e informações da cidade
 */
export const getCoordinates = async (cityName, options = { limit: 1 }) => {
  try {
    // Validar entrada
    if (!cityName || typeof cityName !== 'string') {
      return null;
    }

    const trimmedName = cityName.trim();
    if (trimmedName.length < 2) {
      return null;
    }

    // Verificar cache
    if (geoCache[trimmedName.toLowerCase()]) {
      console.log('📍 Coordenadas em cache:', trimmedName);
      return geoCache[trimmedName.toLowerCase()];
    }

    const response = await axios.get(GEO_CODING_API, {
      timeout: GEO_TIMEOUT,
      params: {
        name: trimmedName,
        count: options.limit || 1,
        language: 'pt',
        format: 'json',
      },
    });

    if (!response.data.results || response.data.results.length === 0) {
      return null;
    }

    const result = response.data.results[0];
    const coordinates = {
      latitude: result.latitude,
      longitude: result.longitude,
      name: result.name,
      country: result.country,
      admin1: result.admin1 || result.state || '',
      timezone: result.timezone || 'UTC',
      population: result.population || 0,
    };

    // Guardar em cache
    geoCache[trimmedName.toLowerCase()] = coordinates;

    return coordinates;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Geocodificação expirou. Tente novamente.');
    }
    console.error('Erro ao obter coordenadas:', error.message);
    throw new Error('Erro ao localizar a cidade');
  }
};

/**
 * Busca múltiplas cidades com correspondência parcial
 * @param {string} cityName - Nome da cidade
 * @param {number} limit - Limite de resultados
 * @returns {Promise<array>} Array de cidades encontradas
 */
export const searchCities = async (cityName, limit = 5) => {
  try {
    if (!cityName || cityName.trim().length < 2) {
      return [];
    }

    const response = await axios.get(GEO_CODING_API, {
      timeout: GEO_TIMEOUT,
      params: {
        name: cityName.trim(),
        count: limit,
        language: 'pt',
        format: 'json',
      },
    });

    return response.data.results || [];
  } catch (error) {
    console.error('Erro ao buscar cidades:', error.message);
    return [];
  }
};

/**
 * Limpa o cache de geocodificação
 */
export const clearGeoCache = () => {
  geoCache = {};
  console.log('🗑️ Cache de geocodificação limpo');
};
