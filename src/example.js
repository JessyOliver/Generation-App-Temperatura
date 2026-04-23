/**
 * EXEMPLOS DE USO - Funções Melhoradas
 * 
 * Este arquivo demonstra como usar as funções aprimoradas
 * Para testar, copie e cole no console do navegador ou Node.js
 */

// ============================================
// 1. BUSCA SIMPLES DE CLIMA
// ============================================
import { getWeatherData, clearWeatherCache } from './services/weatherService';

// Exemplo básico
const searchWeather = async () => {
  try {
    const weather = await getWeatherData('São Paulo');
    console.log('🌤️ Dados do Clima:', weather);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 2. BUSCA COM UNIDADE PERSONALIZADA
// ============================================
const searchWeatherFahrenheit = async () => {
  try {
    // Buscar em Fahrenheit
    const weather = await getWeatherData('New York', { unit: 'fahrenheit' });
    console.log('🌡️ Temperatura em Fahrenheit:', weather.temperature + weather.unit);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 3. BUSCAR SEM CACHE (SEMPRE FRESCO)
// ============================================
const searchWeatherNoCache = async () => {
  try {
    const weather = await getWeatherData('Rio de Janeiro', { useCache: false });
    console.log('🔄 Dados atualizados:', weather);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 4. USAR CACHE (MAIS RÁPIDO)
// ============================================
const searchWeatherCached = async () => {
  try {
    // Primeira busca - vai para API
    console.time('Primeira busca');
    const weather1 = await getWeatherData('Lisboa', { useCache: true });
    console.timeEnd('Primeira busca');
    
    // Segunda busca - vem do cache
    console.time('Segunda busca (cache)');
    const weather2 = await getWeatherData('Lisboa', { useCache: true });
    console.timeEnd('Segunda busca (cache)');
    
    console.log('✅ Ambas retornam os mesmos dados:', weather1 === weather2);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 5. MÚLTIPLAS CIDADES
// ============================================
const searchMultipleCities = async () => {
  const cities = ['Tokyo', 'Paris', 'Sydney', 'Dubai', 'Barcelona'];
  
  try {
    const promises = cities.map(city => getWeatherData(city));
    const results = await Promise.all(promises);
    
    results.forEach(weather => {
      console.log(`📍 ${weather.city}: ${weather.temperature}${weather.unit} - ${weather.icon} ${weather.description}`);
    });
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 6. USAR FUNÇÕES AUXILIARES
// ============================================
import { 
  getUVRisk, 
  calculateHeatIndex, 
  getWindClass 
} from './utils/weatherUtils';

const analyzeWeatherDetails = async () => {
  try {
    const weather = await getWeatherData('Salvador');
    
    // Classificar UV
    const uvRisk = getUVRisk(weather.uvIndex);
    console.log(`☀️ Índice UV: ${weather.uvIndex} - ${uvRisk.emoji} ${uvRisk.risk}`);
    
    // Calcular sensação térmica
    const heatIndex = calculateHeatIndex(weather.temperature, weather.humidity);
    console.log(`🌡️ Sensação térmica: ${heatIndex}${weather.unit}`);
    
    // Classificar vento
    const windClass = getWindClass(weather.windSpeed);
    console.log(`💨 Vento: ${weather.windSpeed} km/h - ${windClass.emoji} ${windClass.class}`);
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 7. BUSCAR MÚLTIPLAS CIDADES (AUTOCOMPLETE)
// ============================================
import { searchCities } from './utils/geoUtils';

const searchCityAutocomplete = async () => {
  try {
    // Buscar cidades que começam com "São"
    const results = await searchCities('São', 5);
    
    console.log('🔍 Cidades encontradas:');
    results.forEach((city, index) => {
      console.log(`${index + 1}. ${city.name}, ${city.country} (Pop: ${city.population})`);
    });
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// 8. GERENCIAR CACHE
// ============================================
import { getCacheInfo } from './services/weatherService';
import { clearGeoCache } from './utils/geoUtils';

const manageCacheExample = async () => {
  // Fazer algumas buscas
  await getWeatherData('London');
  await getWeatherData('Berlin');
  await getWeatherData('Rome');
  
  // Ver informações do cache
  const cacheInfo = getCacheInfo();
  console.log('📦 Informações do Cache:', cacheInfo);
  
  // Limpar cache
  clearWeatherCache();
  clearGeoCache();
  console.log('🗑️ Cache limpo!');
};

// ============================================
// 9. TRATAMENTO COMPLETO DE ERROS
// ============================================
const errorHandling = async () => {
  try {
    // Entrada inválida
    await getWeatherData(''); // Erro: muito curto
  } catch (error) {
    console.error('Erro esperado:', error.message);
  }
  
  try {
    // Cidade inexistente
    await getWeatherData('CidadeQueNaoExiste123456');
  } catch (error) {
    console.error('Erro esperado:', error.message);
  }
};

// ============================================
// 10. EXIBIR DADOS COMPLETOS
// ============================================
const displayFullWeatherData = async () => {
  try {
    const weather = await getWeatherData('São Paulo');
    
    console.log(`
╔════════════════════════════════════════════╗
║          🌤️  DADOS METEOROLÓGICOS         ║
╠════════════════════════════════════════════╣
║ Localização: ${weather.city}, ${weather.country}
║ Região: ${weather.region}
║ Fuso horário: ${weather.timezone}
╠════════════════════════════════════════════╣
║ Condição: ${weather.icon} ${weather.description}
║ Temperatura: ${weather.temperature}${weather.unit}
║ Sensação: ${weather.apparentTemperature}${weather.unit}
║ Umidade: ${weather.humidity}%
║ Vento: ${weather.windSpeed} km/h
║ Índice UV: ${weather.uvIndex}
║ Atualizado: ${new Date(weather.timestamp).toLocaleTimeString('pt-BR')}
╚════════════════════════════════════════════╝
    `);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// ============================================
// COMO EXECUTAR:
// ============================================
/*
1. Importe em seu componente React:
   import { getWeatherData } from './services/weatherService';

2. Use em um useEffect:
   useEffect(() => {
     getWeatherData('São Paulo')
       .then(weather => setWeatherData(weather))
       .catch(error => setError(error.message));
   }, []);

3. Ou com async/await:
   const fetchWeather = async () => {
     try {
       const weather = await getWeatherData('São Paulo');
       setWeatherData(weather);
     } catch (error) {
       setError(error.message);
     }
   };

MELHORIAS IMPLEMENTADAS:
✅ Cache local com 10 minutos de duração
✅ Validação de entrada (sanitização)
✅ Timeout de 8 segundos nas requisições
✅ Suporte a unidades (Celsius/Fahrenheit)
✅ Tratamento de erros específico
✅ Busca de múltiplas cidades (autocomplete)
✅ Funções auxiliares (UV, calor, vento)
✅ Sensação térmica (heat index)
✅ Classificação de índice UV
✅ Classificação de velocidade do vento
✅ Documentação JSDoc completa
✅ Gerenciamento de cache
*/

// ============================================
// EXEMPLOS COM FETCH API (weatherServiceFetch)
// ============================================
import { getWeatherByCityName, getWeatherDescription } from './services/weatherServiceFetch';

// Exemplo 1: Uso básico com Fetch API
const fetchApiBasic = async () => {
  try {
    const result = await getWeatherByCityName('São Paulo');
    console.log('📊 Dados completos:', result);
    
    console.log(`
    🏙️ Cidade: ${result.city.name}, ${result.city.country}
    📍 Coordenadas: ${result.city.latitude}, ${result.city.longitude}
    🌡️ Temperatura: ${result.weather.temperature}${result.unit}
    💨 Vento: ${result.weather.windSpeed} km/h
    💧 Umidade: ${result.weather.humidity}%
    ☀️ Índice UV: ${result.weather.uvIndex}
    `);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// Exemplo 2: Fetch API com Fahrenheit
const fetchApiFahrenheit = async () => {
  try {
    const result = await getWeatherByCityName('Nova York', 'fahrenheit');
    const weatherDesc = getWeatherDescription(result.weather.weatherCode);
    console.log(`${weatherDesc.emoji} ${result.city.name}: ${result.weather.temperature}${result.unit}`);
  } catch (error) {
    console.error('❌ Erro:', error.message);
  }
};

// Exemplo 3: Múltiplas cidades com Fetch API
const fetchApiMultipleCities = async () => {
  const cities = ['Rio de Janeiro', 'Salvador', 'Brasília', 'Fortaleza'];
  
  console.log('🌍 Buscando clima de múltiplas cidades...\n');
  
  for (const city of cities) {
    try {
      const result = await getWeatherByCityName(city);
      const weatherDesc = getWeatherDescription(result.weather.weatherCode);
      console.log(`${weatherDesc.emoji} ${city}: ${result.weather.temperature}${result.unit} - ${weatherDesc.description}`);
    } catch (error) {
      console.error(`❌ Erro ao buscar ${city}:`, error.message);
    }
  }
};

// Exemplo 4: Com tratamento de erro detalhado
const fetchApiWithErrorHandling = async () => {
  try {
    const result = await getWeatherByCityName('Cidade Inexistente XYZ');
  } catch (error) {
    if (error.message.includes('não encontrada')) {
      console.log('⚠️ A cidade não foi localizada no banco de dados.');
    } else if (error.message.includes('HTTP')) {
      console.log('⚠️ Erro de conexão com a API. Verifique sua internet.');
    } else {
      console.log('⚠️ Erro:', error.message);
    }
  }
};

// Exemplo 5: Comparar velocidades (Fetch API vs Axios)
const fetchApiPerformanceComparison = async () => {
  console.log('⏱️ Comparando tempo de resposta...\n');
  
  // Com Fetch API
  console.time('Fetch API');
  const result1 = await getWeatherByCityName('São Paulo');
  console.timeEnd('Fetch API');
  
  // Com Axios (do serviço antigo)
  console.time('Axios');
  const result2 = await getWeatherData('São Paulo', { useCache: false });
  console.timeEnd('Axios');
  
  console.log('✅ Ambos funcionam corretamente!');
};

export {
  searchWeather,
  searchWeatherFahrenheit,
  searchWeatherNoCache,
  searchWeatherCached,
  searchMultipleCities,
  analyzeWeatherDetails,
  searchCityAutocomplete,
  manageCacheExample,
  errorHandling,
  displayFullWeatherData,
  fetchApiBasic,
  fetchApiFahrenheit,
  fetchApiMultipleCities,
  fetchApiWithErrorHandling,
  fetchApiPerformanceComparison,
};
