# Weather App 🌤️

Um aplicativo simples de clima construído com **React** que consome dados da API **Open-Meteo**.

## Funcionalidades

✅ Buscar dados meteorológicos por cidade  
✅ Exibir temperatura, umidade e velocidade do vento  
✅ Interface intuitiva e responsiva  
✅ Uso de API gratuita (Open-Meteo)  
✅ Tratamento de erros  

## Estrutura do Projeto

```
weather-app/
├── public/              # Arquivos estáticos
│   └── index.html       # HTML raiz
├── src/
│   ├── components/      # Componentes React reutilizáveis
│   │   ├── SearchBar/   # Barra de busca
│   │   ├── WeatherDisplay/  # Exibição de dados
│   │   ├── Loading/     # Indicador de carregamento
│   │   └── Error/       # Componente de erro
│   ├── services/        # Chamadas à API
│   │   └── weatherService.js
│   ├── utils/           # Funções auxiliares
│   │   ├── geoUtils.js       # Geocodificação
│   │   └── weatherUtils.js   # Formatação de dados
│   ├── styles/          # Estilos globais (extensível)
│   ├── App.js           # Componente principal
│   ├── index.js         # Ponto de entrada
│   └── index.css        # Estilos globais
├── package.json         # Dependências
└── README.md           # Este arquivo
```

## Instalação

1. **Clone ou navegue até o diretório do projeto:**
```bash
cd weather-app
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm start
```

4. **Abra no navegador:**
```
http://localhost:3000
```

## Como Usar

1. Digite o nome de uma cidade na barra de busca
2. Clique em "Buscar" ou pressione Enter
3. Veja os dados meteorológicos em tempo real

## Tecnologias

- **React** 18.2.0
- **Axios** para requisições HTTP
- **Open-Meteo API** para dados meteorológicos
- **CSS3** para estilos e responsividade

## APIs Utilizadas

### Open-Meteo Geocoding API
```
https://geocoding-api.open-meteo.com/v1/search
```
Converte nome da cidade em coordenadas (latitude/longitude)

### Open-Meteo Weather API
```
https://api.open-meteo.com/v1/forecast
```
Fornece dados meteorológicos em tempo real

## Dados Exibidos

- 🌡️ **Temperatura** em Celsius
- 💧 **Umidade** relativa (%)
- 💨 **Velocidade do Vento** (km/h)
- ☀️ **Condição Meteorológica** (com ícone)
- 📍 **Localização** (cidade e país)

## Scripts Disponíveis

```bash
npm start    # Inicia o servidor de desenvolvimento
npm build    # Cria a build para produção
npm test     # Executa os testes
npm eject    # Expõe a configuração do Create React App
```

## Melhorias Futuras

- [ ] Previsão de 5 dias
- [ ] Múltiplas cidades salvas
- [ ] Modo escuro
- [ ] Unidades personalizáveis (°C/°F, km/h/mph)
- [ ] Histórico de buscas
- [ ] Geolocalização automática
- [ ] Testes automatizados

## Licença

Este projeto é de código aberto e disponível para uso educacional.

## Autor

Desenvolvido com ❤️ como projeto educacional.
