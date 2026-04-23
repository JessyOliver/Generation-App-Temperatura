/**
 * 🧪 GUIA COMPLETO DE TESTES
 * Diferentes formas de testar as funções de clima
 */

// ===== OPÇÃO 1: TESTE NO CONSOLE DO NAVEGADOR =====
/*
1. Abra seu navegador e vá para: http://localhost:3000
2. Abra o DevTools (F12 ou Ctrl+Shift+I)
3. Vá para a aba "Console"
4. Cole e execute o código abaixo:
*/

// Teste 1: Busca simples
await getWeatherByCityName('São Paulo');

// Teste 2: Ver resultado detalhado
const resultado = await getWeatherByCityName('Rio de Janeiro');
console.log(resultado);

// Teste 3: Acessar dados específicos
const dados = await getWeatherByCityName('Brasília');
console.log(`Temperatura: ${dados.weather.temperature}°C`);
console.log(`Umidade: ${dados.weather.humidity}%`);
console.log(`Coordenadas: ${dados.city.latitude}, ${dados.city.longitude}`);

// ===== OPÇÃO 2: CRIAR ARQUIVO DE TESTE =====
// Crie um arquivo: src/testWeatherAPI.js

import { getWeatherByCityName, getWeatherDescription } from './services/weatherServiceFetch';

// Teste 1: Sucesso
async function testeSuccesso() {
  console.log('📋 Teste 1: Busca bem-sucedida');
  try {
    const resultado = await getWeatherByCityName('São Paulo');
    console.log('✅ PASSOU - Dados recebidos:');
    console.log(resultado);
  } catch (erro) {
    console.error('❌ FALHOU:', erro.message);
  }
}

// Teste 2: Cidade não encontrada
async function testeCidadeNaoEncontrada() {
  console.log('\n📋 Teste 2: Cidade não encontrada');
  try {
    const resultado = await getWeatherByCityName('CidadeXYZ123456');
    console.error('❌ FALHOU - Deveria ter lançado erro');
  } catch (erro) {
    if (erro.message.includes('não encontrada')) {
      console.log('✅ PASSOU - Erro esperado:', erro.message);
    } else {
      console.error('❌ FALHOU - Erro incorreto:', erro.message);
    }
  }
}

// Teste 3: Entrada vazia
async function testeEntradaVazia() {
  console.log('\n📋 Teste 3: Entrada vazia');
  try {
    const resultado = await getWeatherByCityName('');
    console.error('❌ FALHOU - Deveria ter lançado erro');
  } catch (erro) {
    console.log('✅ PASSOU - Erro esperado:', erro.message);
  }
}

// Teste 4: Fahrenheit
async function testeFahrenheit() {
  console.log('\n📋 Teste 4: Conversão para Fahrenheit');
  try {
    const resultado = await getWeatherByCityName('Nova York', 'fahrenheit');
    console.log('✅ PASSOU - Temperatura em Fahrenheit:');
    console.log(`${resultado.weather.temperature}${resultado.unit}`);
  } catch (erro) {
    console.error('❌ FALHOU:', erro.message);
  }
}

// Teste 5: Descrição de clima
async function testeDescricaoClima() {
  console.log('\n📋 Teste 5: Descrição de clima');
  try {
    const resultado = await getWeatherByCityName('Lisboa');
    const descricao = getWeatherDescription(resultado.weather.weatherCode);
    console.log('✅ PASSOU - Descrição:', descricao);
  } catch (erro) {
    console.error('❌ FALHOU:', erro.message);
  }
}

// Teste 6: Múltiplas cidades
async function testeMultiplasCidades() {
  console.log('\n📋 Teste 6: Múltiplas cidades');
  const cidades = ['São Paulo', 'Rio de Janeiro', 'Brasília'];
  
  for (const cidade of cidades) {
    try {
      const resultado = await getWeatherByCityName(cidade);
      console.log(`✅ ${cidade}: ${resultado.weather.temperature}°C`);
    } catch (erro) {
      console.error(`❌ ${cidade}: ${erro.message}`);
    }
  }
}

// Executar todos os testes
async function executarTodosTestes() {
  console.log('🧪 INICIANDO TESTES\n');
  console.log('=' .repeat(50));
  
  await testeSuccesso();
  await testeCidadeNaoEncontrada();
  await testeEntradaVazia();
  await testeFahrenheit();
  await testeDescricaoClima();
  await testeMultiplasCidades();
  
  console.log('=' .repeat(50));
  console.log('\n✅ TESTES CONCLUÍDOS');
}

export {
  testeSuccesso,
  testeCidadeNaoEncontrada,
  testeEntradaVazia,
  testeFahrenheit,
  testeDescricaoClima,
  testeMultiplasCidades,
  executarTodosTestes,
};


// ===== OPÇÃO 3: TESTES COM JEST (UNITÁRIOS) =====
// Crie: src/services/__tests__/weatherServiceFetch.test.js

/*
import { getWeatherByCityName, getWeatherDescription } from '../weatherServiceFetch';

describe('weatherServiceFetch', () => {
  
  // Teste 1: Função retorna objeto com estrutura correta
  test('getWeatherByCityName retorna objeto com propriedades esperadas', async () => {
    const resultado = await getWeatherByCityName('São Paulo');
    
    expect(resultado).toHaveProperty('city');
    expect(resultado).toHaveProperty('weather');
    expect(resultado).toHaveProperty('unit');
    
    expect(resultado.city).toHaveProperty('name');
    expect(resultado.city).toHaveProperty('latitude');
    expect(resultado.city).toHaveProperty('longitude');
    
    expect(resultado.weather).toHaveProperty('temperature');
    expect(resultado.weather).toHaveProperty('humidity');
    expect(resultado.weather).toHaveProperty('windSpeed');
  });
  
  // Teste 2: Coordenadas são números válidos
  test('Coordenadas são números válidos', async () => {
    const resultado = await getWeatherByCityName('Rio de Janeiro');
    
    expect(typeof resultado.city.latitude).toBe('number');
    expect(typeof resultado.city.longitude).toBe('number');
    expect(resultado.city.latitude).toBeGreaterThanOrEqual(-90);
    expect(resultado.city.latitude).toBeLessThanOrEqual(90);
    expect(resultado.city.longitude).toBeGreaterThanOrEqual(-180);
    expect(resultado.city.longitude).toBeLessThanOrEqual(180);
  });
  
  // Teste 3: Temperatura é um número
  test('Temperatura é um número', async () => {
    const resultado = await getWeatherByCityName('Brasília');
    
    expect(typeof resultado.weather.temperature).toBe('number');
    expect(resultado.weather.temperature).toBeLessThanOrEqual(70);
    expect(resultado.weather.temperature).toBeGreaterThanOrEqual(-50);
  });
  
  // Teste 4: Umidade entre 0 e 100
  test('Umidade está entre 0 e 100', async () => {
    const resultado = await getWeatherByCityName('Salvador');
    
    expect(resultado.weather.humidity).toBeGreaterThanOrEqual(0);
    expect(resultado.weather.humidity).toBeLessThanOrEqual(100);
  });
  
  // Teste 5: Suporta Fahrenheit
  test('Suporta conversão para Fahrenheit', async () => {
    const resultadoCelsius = await getWeatherByCityName('São Paulo', 'celsius');
    const resultadoFahrenheit = await getWeatherByCityName('São Paulo', 'fahrenheit');
    
    expect(resultadoCelsius.unit).toBe('°C');
    expect(resultadoFahrenheit.unit).toBe('°F');
    expect(resultadoFahrenheit.weather.temperature).not.toBe(resultadoCelsius.weather.temperature);
  });
  
  // Teste 6: Lança erro para cidade não encontrada
  test('Lança erro para cidade não encontrada', async () => {
    await expect(getWeatherByCityName('CidadeXYZ123456')).rejects.toThrow('não encontrada');
  });
  
  // Teste 7: Lança erro para entrada vazia
  test('Lança erro para entrada vazia', async () => {
    await expect(getWeatherByCityName('')).rejects.toThrow();
  });
  
  // Teste 8: getWeatherDescription retorna emoji
  test('getWeatherDescription retorna descrição com emoji', () => {
    const descricao = getWeatherDescription(0);
    
    expect(descricao).toHaveProperty('emoji');
    expect(descricao).toHaveProperty('description');
    expect(descricao.emoji).toBeTruthy();
    expect(descricao.description).toBeTruthy();
  });
  
  // Teste 9: Responde em tempo razoável
  test('Responde em menos de 5 segundos', async () => {
    const inicio = Date.now();
    await getWeatherByCityName('São Paulo');
    const duracao = Date.now() - inicio;
    
    expect(duracao).toBeLessThan(5000);
  });
  
  // Teste 10: Timezone é válido
  test('Timezone retorna valor válido', async () => {
    const resultado = await getWeatherByCityName('Tokyo');
    
    expect(resultado.weather.timezone).toBeTruthy();
    expect(typeof resultado.weather.timezone).toBe('string');
    expect(resultado.weather.timezone.includes('/')).toBe(true);
  });
});
*/


// ===== OPÇÃO 4: COMPONENTE REACT COM TESTES =====
// Crie: src/components/WeatherTest/WeatherTest.js

/*
import React, { useState } from 'react';
import { getWeatherByCityName, getWeatherDescription } from '../../services/weatherServiceFetch';
import './WeatherTest.css';

function WeatherTest() {
  const [city, setCity] = useState('');
  const [resultado, setResultado] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);
  const [tempoResposta, setTempoResposta] = useState(null);

  const handleBuscar = async (e) => {
    e.preventDefault();
    
    if (!city.trim()) {
      setErro('Digite um nome de cidade');
      return;
    }
    
    setCarregando(true);
    setErro(null);
    setResultado(null);
    setTempoResposta(null);
    
    const inicio = Date.now();
    
    try {
      const dados = await getWeatherByCityName(city);
      const duracao = Date.now() - inicio;
      
      setResultado(dados);
      setTempoResposta(duracao);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  };

  const testesCidades = ['São Paulo', 'Rio de Janeiro', 'Brasília'];
  
  const handleTestePredefinido = async (nomeCidade) => {
    setCity(nomeCidade);
    setCarregando(true);
    setErro(null);
    setResultado(null);
    
    const inicio = Date.now();
    
    try {
      const dados = await getWeatherByCityName(nomeCidade);
      const duracao = Date.now() - inicio;
      
      setResultado(dados);
      setTempoResposta(duracao);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="weather-test">
      <h2>🧪 Teste de Clima - Fetch API</h2>
      
      <form onSubmit={handleBuscar}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Digite o nome de uma cidade..."
          disabled={carregando}
        />
        <button type="submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>
      
      <div className="teste-botoes">
        {testesCidades.map((cidade) => (
          <button
            key={cidade}
            onClick={() => handleTestePredefinido(cidade)}
            disabled={carregando}
            className="botao-teste"
          >
            {cidade}
          </button>
        ))}
      </div>
      
      {tempo Resposta && (
        <p className="info-tempo">⏱️ Resposta em {tempoResposta}ms</p>
      )}
      
      {erro && (
        <div className="erro">
          <h3>❌ Erro</h3>
          <p>{erro}</p>
        </div>
      )}
      
      {resultado && (
        <div className="resultado">
          <h3>✅ Resultado</h3>
          <div className="dados">
            <div className="secao">
              <h4>📍 Localização</h4>
              <p><strong>Cidade:</strong> {resultado.city.name}</p>
              <p><strong>País:</strong> {resultado.city.country}</p>
              <p><strong>Região:</strong> {resultado.city.region}</p>
              <p><strong>Coordenadas:</strong> {resultado.city.latitude.toFixed(4)}, {resultado.city.longitude.toFixed(4)}</p>
            </div>
            
            <div className="secao">
              <h4>🌤️ Clima</h4>
              <p>
                <strong>Condição:</strong> {getWeatherDescription(resultado.weather.weatherCode).emoji} {getWeatherDescription(resultado.weather.weatherCode).description}
              </p>
              <p><strong>Temperatura:</strong> {resultado.weather.temperature}{resultado.unit}</p>
              <p><strong>Sensação:</strong> {resultado.weather.apparentTemperature}{resultado.unit}</p>
              <p><strong>Umidade:</strong> {resultado.weather.humidity}%</p>
              <p><strong>Vento:</strong> {resultado.weather.windSpeed} km/h</p>
              <p><strong>Índice UV:</strong> {resultado.weather.uvIndex}</p>
            </div>
            
            <div className="secao">
              <h4>⏰ Informações</h4>
              <p><strong>Timezone:</strong> {resultado.weather.timezone}</p>
              <p><strong>Atualizado:</strong> {new Date(resultado.weather.timestamp).toLocaleString('pt-BR')}</p>
            </div>
          </div>
          
          <details className="raw-data">
            <summary>Ver dados brutos (JSON)</summary>
            <pre>{JSON.stringify(resultado, null, 2)}</pre>
          </details>
        </div>
      )}
    </div>
  );
}

export default WeatherTest;
*/

// ===== OPÇÃO 5: TESTAR VIA LINHA DE COMANDO =====
// Execute no terminal: npm run test

/*
No package.json, adicione:

"scripts": {
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage"
}

Depois execute:
npm run test
*/
