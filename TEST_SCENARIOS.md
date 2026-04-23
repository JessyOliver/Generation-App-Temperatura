# 🧪 GUIA DE TESTE - MELHORIAS IMPLEMENTADAS

## 🚀 Como Iniciar a Aplicação

```bash
npm start
```

A aplicação abrirá em: `http://localhost:3000`

---

## ✅ TESTE 1: Validação de Input Vazio

### Passo 1: Deixar o input vazio
- Não digite nada no campo de entrada

### Passo 2: Clicar em "Buscar"
- Clique no botão "🔍 Buscar"

### Resultado Esperado:
✔️ O input recebe foco (borda azul)
✔️ Mensagem vermelha aparece: "⚠️ Por favor, digite o nome de uma cidade"
✔️ Campo fica com fundo rosado

### Passo 3: Começar a digitar
- Digite qualquer letra

### Resultado Esperado:
✔️ A mensagem de erro desaparece
✔️ O input volta ao normal

---

## ✅ TESTE 2: Entrada Muito Curta

### Passo 1: Digitar apenas 1 caractere
- Digite: "A"

### Passo 2: Clicar em "Buscar"
- Clique no botão

### Resultado Esperado:
✔️ Mensagem: "⚠️ Digite pelo menos 2 caracteres"
✔️ Input com foco

---

## ✅ TESTE 3: Cidade Não Encontrada

### Passo 1: Digitar nome de cidade inválida
- Digite: "CidadeXYZ12345"

### Passo 2: Clicar em "Buscar"
- Clique no botão

### Resultado Esperado:
✔️ Tela com loading (spinner)
✔️ Depois aparece erro com animação shake
✔️ Mensagem: "❌ Cidade 'CidadeXYZ12345' não foi encontrada"
✔️ Dica abaixo: "💡 Dica: Verifique a ortografia e tente novamente"

---

## ✅ TESTE 4: Seletor de Unidade (Celsius/Fahrenheit)

### Passo 1: Digitar uma cidade válida
- Digite: "São Paulo"

### Passo 2: Verificar seletor
- Observe o dropdown acima do campo de entrada
- Mostra: "°C (Celsius)" selecionado por padrão

### Passo 3: Buscar em Celsius
- Clique em "Buscar"

### Resultado Esperado:
✔️ Dados carregam
✔️ Temperatura exibida em °C
✔️ Exemplo: "28°C"

### Passo 4: Mudar para Fahrenheit
- Clique no seletor
- Escolha: "°F (Fahrenheit)"

### Resultado Esperado:
✔️ Seletor muda para "°F (Fahrenheit)"
✔️ Todos os dados permanecem visíveis

### Passo 5: Buscar novamente
- Clique em "Buscar"

### Resultado Esperado:
✔️ Dados carregam em Fahrenheit
✔️ Temperatura exibida em °F
✔️ Exemplo: "82°F"

---

## ✅ TESTE 5: Conversão de Temperatura em Tempo Real

### Passo 1: Buscar uma cidade em Celsius
- Digite: "Rio de Janeiro"
- Selecione: "°C (Celsius)"
- Clique: "Buscar"

### Passo 2: Observar exibição de Celsius
- Température principal: 28°C
- Conversão rápida abaixo: "🔄 = 82°F"

### Passo 3: Alternar para Fahrenheit
- Clique no botão "°F Fahrenheit"

### Passo 4: Observar exibição de Fahrenheit
- Temperatura muda para 82°F
- Conversão agora mostra: "🔄 = 28°C"

### Resultado Esperado:
✔️ Conversão automática
✔️ Botão ativo fica destacado
✔️ Ambas as unidades sempre visíveis

---

## ✅ TESTE 6: Sensação Térmica com Conversão

### Passo 1: Buscar com sucesso
- Digite: "Brasília"
- Clique: "Buscar"

### Passo 2: Observar card de sensação térmica
- Mostra: "🌡️ Sensação Térmica"
- Temperatura em Celsius
- Conversão em pequeno: "≈ XXX°F"

### Passo 3: Alternar para Fahrenheit
- Clique: "°F Fahrenheit"

### Resultado Esperado:
✔️ Sensação térmica muda
✔️ Conversão também muda
✔️ Valores corretos

---

## ✅ TESTE 7: Múltiplas Cidades

### Teste cada cidade:

#### São Paulo
```
- Digitar: "São Paulo"
- Buscar
- Observar: Dados carregam
```

#### Rio de Janeiro
```
- Digitar: "Rio de Janeiro"
- Buscar
- Observar: Dados diferentes
```

#### Brasília
```
- Digitar: "Brasília"
- Buscar
- Observar: Dados diferentes
```

#### Salvador
```
- Digitar: "Salvador"
- Buscar
- Observar: Dados diferentes
```

#### Fortaleza
```
- Digitar: "Fortaleza"
- Buscar
- Observar: Dados diferentes
```

#### Cidades Internacionais
```
- Digitar: "Nova York"
- Buscar
- Observar: Dados em hora local

- Digitar: "Tokyo"
- Buscar
- Observar: Fuso horário diferente

- Digitar: "Londres"
- Buscar
- Observar: Conversão funcionando
```

---

## ✅ TESTE 8: Responsividade

### Desktop (Acima de 1024px)
```
1. Abra em navegador full screen
2. Observe layout com grid
3. Todos os elementos visíveis
```

### Tablet (768px a 1024px)
```
1. Abra DevTools (F12)
2. Clique em "Toggle device toolbar"
3. Selecione "iPad" ou redimensione para ~768px
4. Observe elementos se reorganizarem
```

### Mobile (Abaixo de 480px)
```
1. Redimensione para ~320px-480px
2. Observe:
   - Input em tamanho completo
   - Seletor em tamanho completo
   - Botão em tamanho completo
   - Cards em coluna única
   - Texto legível
```

---

## ✅ TESTE 9: Animações e Transições

### Verificar:
- ✔️ Input com erro tem transição de borda
- ✔️ Mensagem de erro aparece com slide-down
- ✔️ Loader (spinner) rotaciona
- ✔️ Dados carregam com fade-in
- ✔️ Ícone do clima flutua
- ✔️ Cards têm hover com elevação
- ✔️ Botões têm feedback ao clicar

---

## ✅ TESTE 10: Interações do Usuário

### Teste cada interação:

1. **Foco no Input**
   - Clique no input
   - Observe: Borda azul, sombra

2. **Hover nos Botões**
   - Passe mouse sobre botões
   - Observe: Mudança de cor, elevação

3. **Clique em Botão Ativo**
   - Na conversão de temperatura
   - Observe: Fica mais destacado

4. **Selecionar no Dropdown**
   - Clique no seletor de unidade
   - Observe: Opções aparecem

5. **Teclado (Enter)**
   - Digite em input
   - Pressione Enter
   - Observe: Busca é enviada

---

## 📊 CHECKLIST DE TESTES

```
[ ] Input vazio - mostra erro
[ ] Input curto - mostra erro
[ ] Cidade não encontrada - mostra erro
[ ] Cidade válida - dados carregam
[ ] Seletor de unidade funciona
[ ] Conversão Celsius→Fahrenheit
[ ] Conversão Fahrenheit→Celsius
[ ] Sensação térmica com conversão
[ ] Múltiplas cidades funcionam
[ ] Layout desktop OK
[ ] Layout tablet OK
[ ] Layout mobile OK
[ ] Animações suaves
[ ] Mensagens de erro claras
[ ] Botão "Buscar" responsivo
[ ] Hover effects funcionam
[ ] Loading funciona
[ ] Foco no input automático
[ ] Conversão rápida exibe
[ ] Ícone emoji exibe corretamente
```

---

## 🐛 Reportar Problemas

Se encontrar algum problema:

1. **Descreva o comportamento esperado**
2. **Descreva o comportamento atual**
3. **Listar passos para reproduzir**
4. **Incluir screenshots se possível**
5. **Listar navegador/versão**

---

## 💾 Screenshots Para Referência

### Após buscar (Sucesso)
```
┌─────────────────────────────┐
│   🌤️ Weather App            │
├─────────────────────────────┤
│                             │
│  [Input de cidade]          │
│  [°C ◄─────┤─────► °F]      │
│  [Buscar]                   │
│                             │
│ ┌───────────────────────┐   │
│ │  °C Celsius │ °F ... │   │
│ ├───────────────────────┤   │
│ │  📍 São Paulo, Brasil │   │
│ │  🌤️ 28°C              │   │
│ │  🔄 = 82°F            │   │
│ │                       │   │
│ │  🌡️ Sensação: 32°C   │   │
│ │  💧 Umidade: 65%     │   │
│ │  💨 Vento: 12 km/h   │   │
│ │  ☀️ UV: 7.5          │   │
│ └───────────────────────┘   │
└─────────────────────────────┘
```

### Após buscar com Erro
```
┌─────────────────────────────┐
│   🌤️ Weather App            │
├─────────────────────────────┤
│                             │
│  [Input de cidade]          │
│  ⚠️ Cidade não encontrada   │
│  [°C ◄─────┤─────► °F]      │
│  [Buscar]                   │
│                             │
│ ┌───────────────────────┐   │
│ │ ⚠️                     │   │
│ │ ❌ Cidade 'XYZ' não   │   │
│ │    foi encontrada     │   │
│ │                       │   │
│ │ 💡 Dica: Verifique    │   │
│ │    a ortografia       │   │
│ └───────────────────────┘   │
└─────────────────────────────┘
```

---

**Última Atualização:** Abril 2026
**Status:** ✅ Pronto para Teste
