# 🚀 Guia de Instalação e Execução

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 16 ou superior)
  - Download: https://nodejs.org/
  - Verifique a instalação: `node --version`

- **npm** (geralmente vem com Node.js)
  - Verifique a instalação: `npm --version`

## 📦 Instalação

### Passo 1: Abrir o Terminal

Abra o terminal/PowerShell na pasta do projeto (`TCC Yago`).

### Passo 2: Instalar Dependências

Execute o seguinte comando para instalar todas as dependências do projeto:

```bash
npm install
```

Este comando irá instalar:
- React 18
- React Router DOM
- TailwindCSS
- Lucide React (ícones)
- jsPDF (geração de PDF)
- Framer Motion (animações)
- Vite (build tool)

⏱️ **Tempo estimado:** 2-5 minutos (dependendo da velocidade da internet)

### Passo 3: Iniciar o Servidor de Desenvolvimento

Após a instalação, execute:

```bash
npm run dev
```

Você verá algo como:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Passo 4: Abrir no Navegador

Abra seu navegador e acesse:
```
http://localhost:5173/
```

## 🎯 Comandos Disponíveis

### Desenvolvimento
```bash
npm run dev
```
Inicia o servidor de desenvolvimento com hot-reload

### Build para Produção
```bash
npm run build
```
Cria uma versão otimizada do site na pasta `dist/`

### Preview da Build
```bash
npm run preview
```
Visualiza a versão de produção localmente

## 🌐 Deploy

### Deploy com Vercel (Recomendado)

1. Instale o Vercel CLI:
```bash
npm install -g vercel
```

2. Execute na pasta do projeto:
```bash
vercel
```

3. Siga as instruções no terminal

### Deploy com Netlify

1. Faça build do projeto:
```bash
npm run build
```

2. Arraste a pasta `dist/` para https://app.netlify.com/drop

### Deploy Manual

1. Execute o build:
```bash
npm run build
```

2. O conteúdo da pasta `dist/` pode ser hospedado em qualquer servidor web estático

## 🔧 Resolução de Problemas

### Erro: "npm não é reconhecido"
- Certifique-se de que o Node.js está instalado corretamente
- Reinicie o terminal após a instalação

### Erro: "Cannot find module"
- Execute novamente: `npm install`
- Delete a pasta `node_modules` e execute `npm install` novamente

### Porta 5173 já está em uso
- Feche outros projetos Vite que estejam rodando
- Ou o Vite automaticamente usará a próxima porta disponível (5174, 5175, etc.)

### Problemas com TailwindCSS
- Certifique-se de que os arquivos de configuração estão presentes
- Reinicie o servidor de desenvolvimento

## 📱 Testando em Dispositivos Móveis

1. Com o servidor rodando, encontre o IP local da sua máquina:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`

2. No dispositivo móvel (conectado à mesma rede Wi-Fi), acesse:
```
http://SEU_IP_LOCAL:5173/
```

Exemplo: `http://192.168.1.100:5173/`

## 🎨 Estrutura do Projeto

```
TCC Yago/
├── public/              # Arquivos públicos estáticos
├── src/
│   ├── components/      # Componentes React reutilizáveis
│   │   ├── HamburgerMenu.jsx
│   │   ├── FormStep1.jsx
│   │   └── FormStep2.jsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Home.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Contact.jsx
│   │   ├── Budget.jsx
│   │   └── BudgetForm.jsx
│   ├── utils/           # Funções utilitárias
│   │   └── pdfGenerator.js
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Ponto de entrada
│   └── index.css        # Estilos globais
├── index.html           # Template HTML
├── package.json         # Dependências e scripts
├── vite.config.js       # Configuração do Vite
├── tailwind.config.js   # Configuração do TailwindCSS
└── postcss.config.js    # Configuração do PostCSS
```

## ✅ Checklist Pós-Instalação

- [ ] Dependências instaladas sem erros
- [ ] Servidor de desenvolvimento rodando
- [ ] Site abrindo no navegador
- [ ] Menu hambúrguer funcionando
- [ ] Navegação entre páginas funcionando
- [ ] Formulário de orçamento abrindo
- [ ] Testado em mobile (opcional)

## 🆘 Suporte

Se encontrar problemas:

1. Verifique se todas as dependências foram instaladas
2. Confirme que está usando Node.js 16+
3. Tente deletar `node_modules` e `package-lock.json`, depois execute `npm install` novamente
4. Verifique o console do navegador (F12) para erros
5. Verifique o terminal para erros do servidor

## 📚 Próximos Passos

Após a instalação bem-sucedida:

1. Leia o arquivo `CUSTOMIZACAO.md` para personalizar o site
2. Substitua textos, imagens e informações de contato
3. Teste todas as funcionalidades
4. Faça o deploy quando estiver pronto

## 🎓 Recursos de Aprendizado

- [Documentação React](https://react.dev/)
- [Documentação TailwindCSS](https://tailwindcss.com/docs)
- [Documentação Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
