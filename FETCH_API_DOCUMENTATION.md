# 🌤️ Função de Clima com Fetch API - Documentação

## 📋 Resumo

Criei uma função completa em JavaScript que utiliza a **Fetch API** para:
1. **Recuperar coordenadas** (latitude/longitude) de uma cidade usando a API de Geocodificação Open-Meteo
2. **Buscar dados de clima** atual usando a Open-Meteo Weather API

## 📂 Arquivos Criados/Modificados

### 1. **`src/services/weatherServiceFetch.js`** (Novo)
Arquivo principal com as funções usando Fetch API.

#### Funções Disponíveis:

#### `getWeatherByCityName(cityName, unit = 'celsius')`
Função principal que faz todo o processo de uma vez.

**Parâmetros:**
- `cityName` (string): Nome da cidade
- `unit` (string): 'celsius' ou 'fahrenheit' (padrão: 'celsius')

**Retorna:** Promise com objeto contendo:
```javascript
{
  city: {
    name: string,        // Nome da cidade
    country: string,     // País
    region: string,      // Estado/Região
    latitude: number,    // Latitude
    longitude: number    // Longitude
  },
  weather: {
    timestamp: string,          // Hora da atualização
    temperature: number,        // Temperatura atual
    apparentTemperature: number,// Sensação térmica
    humidity: number,           // Umidade (%)
    weatherCode: number,        // Código WMO
    windSpeed: number,          // Velocidade do vento (km/h)
    uvIndex: number,            // Índice UV
    timezone: string            // Fuso horário
  },
  unit: string  // '°C' ou '°F'
}
```

#### `getCoordinatesFromCity(cityName)`
Busca apenas as coordenadas de uma cidade.

#### `getCurrentWeatherData(latitude, longitude, unit)`
Busca dados de clima para coordenadas específicas.

#### `getWeatherDescription(code)`
Converte código WMO em descrição legível com emoji.

## 💡 Exemplos de Uso

### Exemplo 1: Básico

```javascript
import { getWeatherByCityName } from './services/weatherServiceFetch';

async function buscarClima() {
  try {
    const resultado = await getWeatherByCityName('São Paulo');
    
    console.log(`Cidade: ${resultado.city.name}`);
    console.log(`Temperatura: ${resultado.weather.temperature}${resultado.unit}`);
    console.log(`Umidade: ${resultado.weather.humidity}%`);
  } catch (erro) {
    console.error('Erro:', erro.message);
  }
}

buscarClima();
```

### Exemplo 2: Com Tratamento de Erro

```javascript
async function buscarClimaSeguro() {
  try {
    const resultado = await getWeatherByCityName('Brasília');
    
    if (!resultado) {
      console.log('Nenhum resultado encontrado');
      return;
    }
    
    // Processar dados
    console.log(resultado);
    
  } catch (erro) {
    if (erro.message.includes('não encontrada')) {
      console.log('Cidade não localizada. Tente outro nome.');
    } else if (erro.message.includes('HTTP')) {
      console.log('Erro de conexão. Verifique sua internet.');
    } else {
      console.log('Erro desconhecido:', erro.message);
    }
  }
}
```

### Exemplo 3: Múltiplas Cidades

```javascript
async function buscarVariasCidades() {
  const cidades = ['Rio de Janeiro', 'Salvador', 'Fortaleza'];
  
  for (const cidade of cidades) {
    try {
      const resultado = await getWeatherByCityName(cidade);
      console.log(`${cidade}: ${resultado.weather.temperature}${resultado.unit}`);
    } catch (erro) {
      console.error(`Erro em ${cidade}:`, erro.message);
    }
  }
}
```

### Exemplo 4: Em Componente React

```javascript
import React, { useState } from 'react';
import { getWeatherByCityName, getWeatherDescription } from './services/weatherServiceFetch';

function WeatherApp() {
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const handleBuscar = async (nomeCidade) => {
    setCarregando(true);
    setErro(null);
    
    try {
      const resultado = await getWeatherByCityName(nomeCidade);
      setClima(resultado);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  };

  if (carregando) return <div>Carregando...</div>;
  if (erro) return <div>Erro: {erro}</div>;
  
  if (clima) {
    const descricao = getWeatherDescription(clima.weather.weatherCode);
    return (
      <div>
        <h1>{clima.city.name}, {clima.city.country}</h1>
        <p>{descricao.emoji} {descricao.description}</p>
        <p>Temperatura: {clima.weather.temperature}{clima.unit}</p>
        <p>Umidade: {clima.weather.humidity}%</p>
        <p>Vento: {clima.weather.windSpeed} km/h</p>
        <button onClick={() => handleBuscar('São Paulo')}>Buscar</button>
      </div>
    );
  }
  
  return <button onClick={() => handleBuscar('São Paulo')}>Buscar Clima</button>;
}

export default WeatherApp;
```

### Exemplo 5: Converter para Fahrenheit

```javascript
async function buscarEmFahrenheit() {
  try {
    const resultado = await getWeatherByCityName('Nova York', 'fahrenheit');
    console.log(`Temperatura: ${resultado.weather.temperature}${resultado.unit}`);
  } catch (erro) {
    console.error('Erro:', erro.message);
  }
}
```

## 🔄 Fluxo de Execução

```
getWeatherByCityName('São Paulo')
    ↓
[Valida entrada]
    ↓
getCoordinatesFromCity('São Paulo')
    ↓
[Requisição Fetch para API de Geocodificação]
    ↓
[Extrai latitude, longitude, nome, país]
    ↓
getCurrentWeatherData(latitude, longitude)
    ↓
[Requisição Fetch para API de Clima]
    ↓
[Combina dados de cidade + clima]
    ↓
[Retorna objeto completo]
```

## 🌐 APIs Utilizadas

### 1. Open-Meteo Geocoding API
**URL:** `https://geocoding-api.open-meteo.com/v1/search`

**Parâmetros:**
- `name`: Nome da cidade
- `count`: Número de resultados (padrão: 1)
- `language`: Idioma (pt, en, fr, etc.)
- `format`: json

**Resposta:**
```json
{
  "results": [
    {
      "name": "São Paulo",
      "latitude": -23.5505,
      "longitude": -46.6333,
      "country": "Brasil",
      "admin1": "São Paulo"
    }
  ]
}
```

### 2. Open-Meteo Weather API
**URL:** `https://api.open-meteo.com/v1/forecast`

**Parâmetros:**
- `latitude`: Latitude
- `longitude`: Longitude
- `current`: Dados atuais (temperatura, umidade, etc.)
- `timezone`: Fuso horário automático
- `temperature_unit`: celsius ou fahrenheit

**Resposta:**
```json
{
  "current": {
    "temperature_2m": 28,
    "relative_humidity_2m": 65,
    "weather_code": 2,
    "wind_speed_10m": 12,
    "apparent_temperature": 32,
    "uv_index": 7.5
  },
  "timezone": "America/Sao_Paulo"
}
```

## ⚙️ Códigos de Clima (WMO)

| Código | Emoji | Descrição |
|--------|-------|-----------|
| 0 | ☀️ | Céu Limpo |
| 1 | 🌤️ | Principalmente Limpo |
| 2 | ⛅ | Parcialmente Nublado |
| 3 | ☁️ | Nublado |
| 45-48 | 🌫️ | Nevoeiro |
| 51-65 | 🌧️ | Chuva |
| 71-86 | ❄️ | Neve |
| 80-82 | 🌧️ | Chuva de chuveiro |
| 95-99 | ⛈️ | Tempestade |

## 🛡️ Tratamento de Erros

A função captura e trata os seguintes erros:

```javascript
try {
  const resultado = await getWeatherByCityName('Brasília');
} catch (erro) {
  // Possíveis erros:
  // - "Nome da cidade deve ser uma string válida"
  // - "Nome da cidade deve ter pelo menos 2 caracteres"
  // - "Cidade 'XYZ' não encontrada"
  // - "Erro HTTP! Status: 400"
  // - "Latitude deve estar entre -90 e 90"
  // - "Resposta inválida da API de clima"
}
```

## 📊 Comparação: Fetch API vs Axios

| Aspecto | Fetch API | Axios |
|---------|-----------|-------|
| Nativo | ✅ Sim | ❌ Não (dependência) |
| Tamanho | ✅ Pequeno | ❌ Maior |
| Sintaxe | ⚠️ Um pouco verbosa | ✅ Mais simples |
| Interceptadores | ❌ Não nativo | ✅ Sim |
| Timeout | ⚠️ Necessita AbortController | ✅ Automático |
| Suporte | ✅ Todos os navegadores modernos | ✅ Node.js e navegadores |

## 🚀 Vantagens da Implementação

✅ **Sem dependências externas** - Usa apenas Fetch API nativa  
✅ **Validação robusta** - Verifica entrada e coordenadas  
✅ **Tratamento de erros** - Mensagens claras  
✅ **Documentação JSDoc** - Autocompletar no IDE  
✅ **Suporte a unidades** - Celsius ou Fahrenheit  
✅ **Dados completos** - Temperatura, umidade, vento, UV, etc.  
✅ **Timezone automático** - Respeita fuso horário local  
✅ **Fácil de usar** - API simples e intuitiva  

## 📝 Notas Importantes

1. **API Gratuita** - Open-Meteo não requer chave de API
2. **Limite de requisições** - Sem limite documentado, mas recomenda-se usar cache
3. **Idioma** - Suporta múltiplos idiomas, incluindo português
4. **CORS** - API suporta requisições de navegadores
5. **Performance** - Requisições típicas: 200-500ms

## 🔗 Links Úteis

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Fetch API MDN](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [Códigos WMO](https://www.noaa.gov/media/en/infographics/weather-codes-chart-high-res.jpg)

---

**Criado em:** Abril 2026  
**Versão:** 1.0  
**Status:** ✅ Pronto para produção
