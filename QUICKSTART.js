/**
 * 🚀 INÍCIO RÁPIDO - Função de Clima com Fetch API
 * 
 * Copie e cole este código no console ou em seu arquivo JS
 */

// ===== SOLUÇÃO COMPLETA =====
async function buscarClimaDaCidade(nomeCidade, unidade = 'celsius') {
  const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
  const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
  
  try {
    // ===== ETAPA 1: Buscar Coordenadas =====
    console.log(`🔍 Buscando ${nomeCidade}...`);
    
    const geoResponse = await fetch(
      `${GEO_API}?name=${encodeURIComponent(nomeCidade)}&count=1&language=pt&format=json`
    );
    
    if (!geoResponse.ok) throw new Error(`Erro HTTP ${geoResponse.status}`);
    
    const geoData = await geoResponse.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`Cidade "${nomeCidade}" não encontrada`);
    }
    
    const { latitude, longitude, name, country, admin1 } = geoData.results[0];
    console.log(`📍 Encontrado: ${name}, ${country}`);
    
    // ===== ETAPA 2: Buscar Clima =====
    console.log(`📡 Buscando dados de clima...`);
    
    const params = new URLSearchParams({
      latitude,
      longitude,
      current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature,uv_index',
      timezone: 'auto',
      temperature_unit: unidade === 'fahrenheit' ? 'fahrenheit' : 'celsius',
    });
    
    const weatherResponse = await fetch(`${WEATHER_API}?${params}`);
    
    if (!weatherResponse.ok) throw new Error(`Erro HTTP ${weatherResponse.status}`);
    
    const weatherData = await weatherResponse.json();
    
    if (!weatherData.current) throw new Error('Dados de clima inválidos');
    
    // ===== RETORNAR DADOS =====
    const resultado = {
      cidade: {
        nome: name,
        pais: country,
        regiao: admin1,
        latitude,
        longitude,
      },
      clima: {
        temperatura: weatherData.current.temperature_2m,
        sensacao: weatherData.current.apparent_temperature,
        umidade: weatherData.current.relative_humidity_2m,
        codigoClima: weatherData.current.weather_code,
        vento: weatherData.current.wind_speed_10m,
        indiceUV: weatherData.current.uv_index,
        timezone: weatherData.timezone,
      },
      unidade: unidade === 'fahrenheit' ? '°F' : '°C',
    };
    
    console.log('✅ Dados obtidos com sucesso!');
    return resultado;
    
  } catch (erro) {
    console.error('❌ Erro:', erro.message);
    throw erro;
  }
}

// ===== COMO USAR =====

// Exemplo 1: Básico
buscarClimaDaCidade('São Paulo').then(dados => {
  console.log(`
  🏙️ ${dados.cidade.nome}, ${dados.cidade.pais}
  🌡️ Temperatura: ${dados.clima.temperatura}${dados.unidade}
  💨 Vento: ${dados.clima.vento} km/h
  💧 Umidade: ${dados.clima.umidade}%
  ☀️ Índice UV: ${dados.clima.indiceUV}
  `);
});

// Exemplo 2: Com async/await
async function exemplo() {
  try {
    const dados = await buscarClimaDaCidade('Rio de Janeiro');
    console.log('Temperatura:', dados.clima.temperatura + dados.unidade);
  } catch (erro) {
    console.log('Erro:', erro.message);
  }
}

// Exemplo 3: Em Fahrenheit
buscarClimaDaCidade('Nova York', 'fahrenheit').then(dados => {
  console.log(`Temperatura em NY: ${dados.clima.temperatura}${dados.unidade}`);
});

// Exemplo 4: Múltiplas cidades
async function verificarVariosCidades() {
  const cidades = ['Brasília', 'Salvador', 'Fortaleza'];
  
  for (const cidade of cidades) {
    try {
      const dados = await buscarClimaDaCidade(cidade);
      console.log(`${cidade}: ${dados.clima.temperatura}${dados.unidade}`);
    } catch (erro) {
      console.error(`Erro em ${cidade}: ${erro.message}`);
    }
  }
}

// ===== ESTRUTURA DOS DADOS RETORNADOS =====
/*
{
  cidade: {
    nome: "São Paulo",
    pais: "Brasil",
    regiao: "São Paulo",
    latitude: -23.5505,
    longitude: -46.6333
  },
  clima: {
    temperatura: 28,
    sensacao: 32,
    umidade: 65,
    codigoClima: 2,
    vento: 12,
    indiceUV: 7.5,
    timezone: "America/Sao_Paulo"
  },
  unidade: "°C"
}
*/

// ===== CÓDIGOS DE CLIMA =====
const codigosClima = {
  0: '☀️ Céu Limpo',
  1: '🌤️ Principalmente Limpo',
  2: '⛅ Parcialmente Nublado',
  3: '☁️ Nublado',
  45: '🌫️ Nevoeiro',
  51: '🌧️ Chuva Leve',
  61: '🌧️ Chuva Leve',
  80: '🌧️ Chuva de Chuveiro',
  95: '⛈️ Tempestade',
};

// ===== FUNÇÃO HELPER: DESCREVER CLIMA =====
function descreverClima(codigo) {
  return codigosClima[codigo] || '❓ Desconhecido';
}

// Uso:
buscarClimaDaCidade('São Paulo').then(dados => {
  console.log(descreverClima(dados.clima.codigoClima));
});
