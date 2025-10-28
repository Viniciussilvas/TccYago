# Guia de Customização

Este guia ajudará você a personalizar o site de acordo com suas necessidades.

## 📝 Informações a Personalizar

### 1. Logo e Identidade Visual

**Menu Hambúrguer** (`src/components/HamburgerMenu.jsx`):
- Linha 55-57: Substitua o círculo com letra "A" pela sua logo real
- Linha 59: Altere o texto "Arquiteto" para o nome do profissional

```jsx
<div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-900 to-gray-700 rounded-full flex items-center justify-center shadow-xl">
  {/* Substitua por: <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-full" /> */}
  <span className="text-white text-4xl font-bold">A</span>
</div>
```

### 2. Textos e Conteúdo

**Página Home** (`src/pages/Home.jsx`):
- Linha 17-19: Título principal
- Linha 26-28: Subtítulo
- Linha 64-74: Texto sobre o arquiteto
- Atualize os emojis dos serviços (linhas 95-113)

**Página de Contato** (`src/pages/Contact.jsx`):
- Linhas 8-31: Atualize telefone, e-mail, Instagram e localização
- Linhas 127-133: Atualize horário de atendimento

### 3. Imagens

Substitua os placeholders de imagem nos seguintes arquivos:

**Home** (`src/pages/Home.jsx` - linha 80-86):
```jsx
<div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
  {/* Adicione: <img src="/images/arquiteto.jpg" alt="Arquiteto" className="w-full h-full object-cover" /> */}
</div>
```

**Portfólio** (`src/pages/Portfolio.jsx` - linhas 91-96):
- Adicione imagens reais dos projetos
- Atualize os dados dos projetos (linhas 7-38)

### 4. Cores e Estilo

**TailwindCSS** (`tailwind.config.js`):
- Altere a paleta de cores primárias (linhas 11-21)
- O site usa principalmente `gray-900` como cor principal

**CSS Global** (`src/index.css`):
- Personalize as classes de botões e inputs

### 5. Adicionar Formulários para Reformas e Cenografia

Atualmente, apenas o formulário para "Comercial" está implementado. Para adicionar os outros:

1. Crie `src/components/FormStep2Reformas.jsx` e `FormStep2Cenografia.jsx`
2. Atualize `src/pages/BudgetForm.jsx` para incluir condicionais:

```jsx
{currentStep === 2 && tipo === 'reformas' && (
  <FormStep2Reformas ... />
)}
{currentStep === 2 && tipo === 'cenografia' && (
  <FormStep2Cenografia ... />
)}
```

## 🎨 Adicionando Imagens Reais

1. Crie uma pasta `public/images/`
2. Adicione suas imagens nesta pasta
3. Referencie-as como `/images/nome-da-imagem.jpg`

Exemplo:
```jsx
<img src="/images/logo.png" alt="Logo" />
<img src="/images/projeto1.jpg" alt="Projeto 1" />
```

## 🌐 Configurações de E-mail

Para enviar os PDFs por e-mail automaticamente:

1. Configure um backend (Node.js/Express)
2. Use bibliotecas como `nodemailer`
3. Envie o PDF junto com os dados do formulário

## 📱 Responsividade

O site já é totalmente responsivo. As classes do TailwindCSS garantem isso:
- `md:` - Desktop
- `sm:` - Mobile
- Sem prefixo - Padrão mobile-first

## 🎯 SEO e Meta Tags

Atualize o arquivo `index.html`:
- Linha 7: Altere o título
- Adicione meta descriptions
- Adicione Open Graph tags

## 🔧 Próximos Passos Recomendados

1. Adicionar analytics (Google Analytics)
2. Implementar backend para armazenar orçamentos
3. Adicionar integração com WhatsApp Business API
4. Criar painel administrativo para gerenciar orçamentos
5. Adicionar autenticação para área restrita
6. Implementar envio automático de e-mails
7. Adicionar galeria de imagens com lightbox no portfólio
8. Implementar lazy loading para otimizar performance

## 💡 Dicas

- Use imagens otimizadas (WebP quando possível)
- Mantenha os arquivos organizados
- Teste em diferentes dispositivos
- Valide acessibilidade (WCAG)
