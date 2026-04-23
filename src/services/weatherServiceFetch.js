/**
 * Serviço de Clima com Fetch API
 * Utiliza a Open-Meteo Geocoding API e Weather API
 */

const GEO_CODING_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

/**
 * Busca coordenadas (latitude/longitude) de uma cidade
 * @param {string} cityName - Nome da cidade
 * @returns {Promise<object|null>} Objeto com latitude, longitude, nome da cidade e país
 */
async function getCoordinatesFromCity(cityName) {
  try {
    // Validação de entrada
    if (!cityName || typeof cityName !== 'string') {
      throw new Error('Nome da cidade deve ser uma string válida');
    }

    const trimmedCity = cityName.trim();
    if (trimmedCity.length < 2) {
      throw new Error('Nome da cidade deve ter pelo menos 2 caracteres');
    }

    // Requisição para a API de Geocodificação
    const response = await fetch(
      `${GEO_CODING_API}?name=${encodeURIComponent(trimmedCity)}&count=1&language=pt&format=json`
    );

    if (!response.ok) {
      throw new Error(`Erro HTTP! Status: ${response.status}`);
    }

    const data = await response.json();

    // Verificar se encontrou resultados
    if (!data.results || data.results.length === 0) {
      return null;
    }

    // Extrair informações da primeira cidade encontrada
    const result = data.results[0];
    return {
      latitude: result.latitude,
      longitude: result.longitude,
      name: result.name,
      country: result.country,
      admin1: result.admin1 || '', // Estado/Região
    };
  } catch (error) {
    console.error('Erro ao buscar coordenadas:', error);
    throw error;
  }
}

/**
 * Busca dados atuais de clima para coordenadas específicas
 * @param {number} latitude - Latitude da localização
 * @param {number} longitude - Longitude da localização
 * @param {string} unit - Unidade de temperatura: 'celsius' ou 'fahrenheit'
 * @returns {Promise<object>} Dados atuais de clima
 */
async function getCurrentWeatherData(latitude, longitude, unit = 'celsius') {
  try {
    // Validação de coordenadas
    if (typeof latitude !== 'number' || typeof longitude !== 'number') {
      throw new Error('Latitude e longitude devem ser números');
    }

    if (latitude < -90 || latitude > 90) {
      throw new Error('Latitude deve estar entre -90 e 90');
    }

    if (longitude < -180 || longitude > 180) {
      throw new Error('Longitude deve estar entre -180 e 180');
    }

    // Parâmetros da requisição
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature,uv_index',
      timezone: 'auto',
      temperature_unit: unit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
    });

    // Requisição para a API de Clima
    const response = await fetch(`${WEATHER_API}?${params}`);

    if (!response.ok) {
      throw new Error(`Erro HTTP! Status: ${response.status}`);
    }

    const data = await response.json();

    // Validar resposta
    if (!data.current) {
      throw new Error('Resposta inválida da API de clima');
    }

    // Retornar dados formatados
    return {
      timestamp: data.current.time,
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      uvIndex: data.current.uv_index,
      timezone: data.timezone,
    };
  } catch (error) {
    console.error('Erro ao buscar dados de clima:', error);
    throw error;
  }
}

/**
 * Função principal: busca o clima de uma cidade
 * @param {string} cityName - Nome da cidade
 * @param {string} unit - Unidade de temperatura (padrão: 'celsius')
 * @returns {Promise<object>} Objeto contendo coordenadas, informações da cidade e dados de clima
 */
export async function getWeatherByCityName(cityName, unit = 'celsius') {
  try {
    console.log(`🔍 Buscando clima para: ${cityName}`);

    // Etapa 1: Obter coordenadas
    const coordinates = await getCoordinatesFromCity(cityName);

    if (!coordinates) {
      throw new Error(`Cidade "${cityName}" não encontrada. Verifique a ortografia.`);
    }

    console.log(`📍 Coordenadas encontradas: ${coordinates.latitude}, ${coordinates.longitude}`);

    // Etapa 2: Obter dados de clima
    const weatherData = await getCurrentWeatherData(
      coordinates.latitude,
      coordinates.longitude,
      unit
    );

    console.log(`✅ Dados de clima obtidos com sucesso`);

    // Combinar e retornar todos os dados
    return {
      city: {
        name: coordinates.name,
        country: coordinates.country,
        region: coordinates.admin1,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      },
      weather: weatherData,
      unit: unit === 'fahrenheit' ? '°F' : '°C',
    };
  } catch (error) {
    console.error('Erro ao buscar dados de clima:', error.message);
    throw error;
  }
}

/**
 * Função auxiliar para interpretar código de clima (WMO)
 * @param {number} code - Código WMO
 * @returns {object} Descrição e emoji do clima
 */
export function getWeatherDescription(code) {
  const weatherCodes = {
    0: { emoji: '☀️', description: 'Céu Limpo' },
    1: { emoji: '🌤️', description: 'Principalmente Limpo' },
    2: { emoji: '⛅', description: 'Parcialmente Nublado' },
    3: { emoji: '☁️', description: 'Nublado' },
    45: { emoji: '🌫️', description: 'Nevoeiro' },
    48: { emoji: '🌫️', description: 'Nevoeiro com Deposição' },
    51: { emoji: '🌧️', description: 'Chuva Leve' },
    53: { emoji: '🌧️', description: 'Chuva Moderada' },
    55: { emoji: '🌧️', description: 'Chuva Pesada' },
    61: { emoji: '🌧️', description: 'Chuva Leve' },
    63: { emoji: '🌧️', description: 'Chuva Moderada' },
    65: { emoji: '⛈️', description: 'Chuva Pesada' },
    71: { emoji: '❄️', description: 'Neve Leve' },
    73: { emoji: '❄️', description: 'Neve Moderada' },
    75: { emoji: '❄️', description: 'Neve Pesada' },
    80: { emoji: '🌧️', description: 'Chuva Leve' },
    81: { emoji: '🌧️', description: 'Chuva Moderada' },
    82: { emoji: '🌧️', description: 'Chuva Violenta' },
    85: { emoji: '❄️', description: 'Neve Leve' },
    86: { emoji: '❄️', description: 'Neve Pesada' },
    95: { emoji: '⛈️', description: 'Tempestade' },
    96: { emoji: '⛈️', description: 'Tempestade com Granizo' },
    99: { emoji: '⛈️', description: 'Tempestade com Granizo' },
  };

  return weatherCodes[code] || { emoji: '❓', description: 'Desconhecido' };
}
