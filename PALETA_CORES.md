# 🎨 Identidade Visual do Projeto

## Nova Identidade Visual

Esta identidade visual completa (cores + tipografia) foi aplicada em todo o site para criar uma marca única e profissional.

---

## 🔤 Tipografia

### Lexend Zetta
**Fonte Principal:** Lexend Zetta  
**Pesos:** 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)  
**Uso:** Toda a interface - títulos, textos, botões, formulários  

**Características:**
- ✅ Moderna e clean
- ✅ Alta legibilidade
- ✅ Ideal para interfaces digitais
- ✅ Transmite contemporaneidade e inovação

**Aplicação:** Configurada como fonte padrão em `tailwind.config.js`

---

## 🎨 Cores Principais

### 🟢 Verde - Cor Principal
**Hex:** `#0B624D`  
**Uso:** Botões primários, títulos, elementos de destaque  
**Variantes:**
- `verde-light`: `#0d7a5f` (hover states)
- `verde-dark`: `#094d3d` (sombras)

**Classe Tailwind:** `bg-verde`, `text-verde`, `border-verde`

---

### 🟠 Laranja - Cor de Ação
**Hex:** `#FA5309`  
**Uso:** Call-to-actions, elementos interativos, foco em inputs  
**Variantes:**
- `laranja-light`: `#fb7339` (hover)
- `laranja-dark`: `#c94207` (pressed)

**Classe Tailwind:** `bg-laranja`, `text-laranja`, `border-laranja`

---

### 🔵 Azul Claro - Cor de Destaque Suave
**Hex:** `#BEF9F6`  
**Uso:** Fundos suaves, highlights, elementos secundários  
**Variantes:**
- `azul-light`: `#d4fbf9`
- `azul-dark`: `#9ff3ef`

**Classe Tailwind:** `bg-azul`, `text-azul`, `border-azul`

---

### 🟡 Amarelo - Cor de Alerta/Destaque
**Hex:** `#FCA90B`  
**Uso:** Notificações, badges, elementos de atenção  
**Variantes:**
- `amarelo-light`: `#fdb939`
- `amarelo-dark`: `#ca8709`

**Classe Tailwind:** `bg-amarelo`, `text-amarelo`, `border-amarelo`

---

### 🟤 Bege - Cor de Fundo
**Hex:** `#F6F1E4`  
**Uso:** Fundo do site, cards, áreas neutras  
**Variantes:**
- `bege-light`: `#faf7ed` (fundo principal)
- `bege-dark`: `#ebe3cd` (bordas)

**Classe Tailwind:** `bg-bege`, `text-bege`, `border-bege`

---

## 📋 Aplicações por Elemento

### Botões
```jsx
// Botão primário (Verde)
<button className="btn-primary">Enviar</button>

// Botão secundário (Outline Verde)
<button className="btn-secondary">Cancelar</button>
```

### Inputs
```jsx
// Input com foco laranja
<input className="input-field" />
```

### Cards
```jsx
// Card branco com borda bege
<div className="card">Conteúdo</div>
```

### Fundos
```jsx
// Fundo bege claro (body padrão)
<body className="bg-bege-light"></body>

// Seção com fundo azul claro
<section className="bg-azul-light"></section>
```

---

## 🎯 Hierarquia Visual

1. **Verde (#0B624D)** - Ações principais e navegação
2. **Laranja (#FA5309)** - CTAs e interações importantes
3. **Amarelo (#FCA90B)** - Destaques e notificações
4. **Azul Claro (#BEF9F6)** - Elementos secundários e fundos alternativos
5. **Bege (#F6F1E4)** - Fundo geral e áreas neutras

---

## 💡 Exemplos de Uso

### Hero Section
```jsx
<div className="bg-verde text-white">
  <h1>Consultoria Arquitetônica</h1>
  <button className="bg-laranja hover:bg-laranja-light">
    Solicitar Orçamento
  </button>
</div>
```

### Formulário
```jsx
<form className="card">
  <input 
    className="input-field focus:ring-laranja" 
    placeholder="Nome"
  />
  <button className="btn-primary">
    Próximo
  </button>
</form>
```

### Notificação
```jsx
<div className="bg-amarelo-light border-l-4 border-amarelo p-4">
  <p className="text-gray-800">Atenção: Preencha todos os campos</p>
</div>
```

---

## 🔧 Como Usar no Código

### Tailwind Config
As cores estão configuradas em `tailwind.config.js`:

```js
colors: {
  verde: {
    DEFAULT: '#0B624D',
    light: '#0d7a5f',
    dark: '#094d3d',
  },
  laranja: {
    DEFAULT: '#FA5309',
    light: '#fb7339',
    dark: '#c94207',
  },
  // ... outras cores
}
```

### CSS Global
Classes globais em `src/index.css`:

```css
.btn-primary {
  @apply bg-verde text-white hover:bg-verde-light;
}

.input-field {
  @apply focus:ring-laranja focus:border-laranja;
}
```

---

## ✅ Checklist de Atualização

- [x] Tailwind config atualizado
- [x] CSS global atualizado
- [x] Classes de botões atualizadas
- [x] Classes de inputs atualizadas
- [x] Fundo do body atualizado
- [ ] Componentes individuais (a aplicar gradualmente)

---

## 🎨 Paleta Visual

```
🟢 Verde    #0B624D  ████████
🟠 Laranja  #FA5309  ████████
🔵 Azul     #BEF9F6  ████████
🟡 Amarelo  #FCA90B  ████████
🟤 Bege     #F6F1E4  ████████
```

---

## 📚 Referências

- **Arquivo de configuração:** `tailwind.config.js`
- **CSS global:** `src/index.css`
- **Documentação Tailwind:** https://tailwindcss.com/docs/customizing-colors

---

**Versão:** 1.2.0  
**Data:** 22 de Outubro de 2025  
**Status:** ✅ Aplicado
