# 🏛️ Consultoria Arquitetônica - Site de Orçamentos

Site moderno e interativo para automatizar o primeiro contato de uma consultoria arquitetônica, desenvolvido com React e TailwindCSS.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-cyan)
![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)

## ✨ Características Principais

- 🎨 **Design Moderno**: Interface limpa e profissional com TailwindCSS
- 📱 **Totalmente Responsivo**: Funciona perfeitamente em mobile, tablet e desktop
- 🎭 **Animações Suaves**: Transições elegantes com Framer Motion
- 📋 **Formulário Inteligente**: Multi-etapa com validações e campos dinâmicos
- 📄 **Geração de PDF**: Exportação automática dos orçamentos
- 🎯 **UX Otimizada**: Navegação intuitiva e feedback visual constante

## 🚀 Início Rápido

### Opção 1: Script Automático (Windows)
Simplesmente dê duplo clique em `start.bat` e tudo será configurado automaticamente!

### Opção 2: Manual

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

Acesse: `http://localhost:5173/`

## 📚 Documentação

- **[INSTALACAO.md](INSTALACAO.md)** - Guia completo de instalação e troubleshooting
- **[CUSTOMIZACAO.md](CUSTOMIZACAO.md)** - Como personalizar textos, cores e imagens
- **[FUNCIONALIDADES.md](FUNCIONALIDADES.md)** - Lista detalhada de todas as funcionalidades

## Tecnologias Utilizadas

- React 18
- Vite 5
- React Router DOM 6
- TailwindCSS 3
- Framer Motion 10
- Lucide React
- jsPDF 2

## Identidade Visual

### Tipografia
- **Fonte:** Lexend Zetta - Moderna, clean e altamente legível
- **Pesos:** 300, 400, 500, 600, 700

### Paleta de Cores
- **Verde (#0B624D)** - Cor principal
- **Laranja (#FA5309)** - Ações e CTAs
- **Azul Claro (#BEF9F6)** - Destaques suaves
- **Amarelo (#FCA90B)** - Notificações
- **Bege (#F6F1E4)** - Fundos

Veja o guia completo em [PALETA_CORES.md](PALETA_CORES.md)

## Estrutura do Projeto
## Estrutura do Projeto

```
TCC Yago/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── HamburgerMenu.jsx
│   │   ├── FormStep1.jsx
│   │   ├── FormStep2.jsx
│   │   ├── FormStep2Reformas.jsx
│   │   ├── FormStep2Cenografia.jsx  # NOVO!
│   │   └── SuccessModal.jsx
│   ├── pages/               # Páginas da aplicação
│   │   ├── Home.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Contact.jsx
│   │   ├── Budget.jsx
│   │   └── BudgetForm.jsx
│   ├── utils/               # Utilitários
│   │   └── pdfGenerator.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/                  # Arquivos estáticos
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Funcionalidades

### ✅ Páginas

- **Home**: Apresentação do arquiteto com hero section e serviços
- **Portfólio**: Galeria de projetos realizados
- **Contato**: Informações de contato e redes sociais
- **Orçamento**: Seleção de tipo de serviço

### ✅ Formulário de Orçamento (Comercial)

**Etapa 1 - Dados do Cliente:**
- Nome completo (validado)
- Telefone com formatação automática: (XX) XXXXX-XXXX
- Endereço do projeto
- E-mail com validação

**Etapa 2 - Detalhes do Projeto:**
- Tipo de projeto (Lojas, Escritórios, Restaurantes, Outro)
- Dimensões do ambiente
- Objetivo do projeto
- Estilos desejados (seleção múltipla)
- Cores e sensações
- Materiais favoritos
- Preferências funcionais
- Restrições e observações
- Comentários finais

### ✅ Formulário de Orçamento (Reformas)

**Etapa 1 - Dados do Cliente:**
- Nome completo (validado)
- Telefone com formatação automática: (XX) XXXXX-XXXX
- Endereço do projeto
- E-mail com validação

**Etapa 2 - Parte 1 (Ambientes e Objetivo):**
- Ambientes envolvidos (seleção múltipla: Sala, Cozinha, Suíte, Área Gourmet, Fachada, Outros)
- Detalhes dos ambientes
- Objetivo do projeto

**Etapa 2 - Parte 2 (Detalhes e Preferências):**
- Estilos desejados (seleção múltipla)
- Cores e sensações
- Materiais favoritos
- Preferências funcionais
- Restrições e observações
- Comentários finais

### ✅ Formulário de Orçamento (Cenografia) - NOVO!

**Etapa 1 - Dados do Cliente:**
- Nome completo (validado)
- Telefone com formatação automática: (XX) XXXXX-XXXX
- Endereço do projeto
- E-mail com validação

**Etapa 2 - Parte 1 (Tipo e Público):**
- Tipo de projeto (grid 2x2: Corporativo, Feiras e estandes, Shows e festivais, Outro)
- Público-alvo (seleção múltipla)
- Objetivo do projeto

**Etapa 2 - Parte 2 (Detalhes de Marca):**
- Cores da marca
- Cores que não usam
- Resumo da marca
- Restrições (grid 5x2: 10 opções)
- Referências (Sim/Não + detalhes)
- Comentários finais

### ✅ Menu Hambúrguer
- Animação suave de abertura/fechamento
- Logo centralizada
- Navegação para todas as páginas
- Presente em todas as telas

### ✅ Exportação de PDF
- Geração automática com todos os dados
- Formatação profissional
- Download instantâneo

### ✅ Sistema de Agendamento - NOVO!
- Calendário dinâmico integrado
- Datas disponíveis a partir de D+7
- Apenas dias úteis (sem fins de semana)
- Horários: 9h às 18h
- E-mail de confirmação automático
- Notificação para cliente e arquiteto
- Nome personalizado com timestamp

## 🎨 Personalização

### Cores
Edite `tailwind.config.js` para mudar a paleta de cores:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores aqui
      },
    },
  },
}
```

### Textos e Imagens
Veja o guia completo em [CUSTOMIZACAO.md](CUSTOMIZACAO.md)

## 🌐 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta 'dist' no Netlify
```

## 📱 Compatibilidade

- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile (iOS/Android)
- ✅ Tablets

## 🤝 Contribuindo

Melhorias são bem-vindas! Sinta-se livre para:

1. Fork o projeto
2. Criar uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abrir um Pull Request

## 📝 Próximos Passos

- [x] ~~Implementar formulário para Reformas~~ ✅ CONCLUÍDO
- [x] ~~Implementar formulário para Cenografia~~ ✅ CONCLUÍDO
- [x] ~~Sistema de agendamento com calendário~~ ✅ CONCLUÍDO
- [x] ~~Envio automático de e-mails~~ ✅ CONCLUÍDO (modo simulado)
- [ ] Configurar EmailJS para e-mails reais (ver CONFIGURACAO_EMAIL.md)
- [ ] Backend para armazenar orçamentos
- [ ] Painel administrativo
- [ ] Integração com WhatsApp Business API

Veja a lista completa em [FUNCIONALIDADES.md](FUNCIONALIDADES.md)

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

## 🆘 Suporte

Encontrou algum problema? 

1. Verifique a seção de troubleshooting em [INSTALACAO.md](INSTALACAO.md)
2. Veja a documentação completa
3. Abra uma issue no repositório

## 👨‍💻 Desenvolvimento

```bash
# Instalar dependências
npm install

# Desenvolvimento com hot-reload
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🎓 Aprendizado

Este projeto utiliza conceitos modernos de desenvolvimento web:

- **React Hooks** (useState, useNavigate, useParams)
- **React Router** para SPA
- **Tailwind** utility-first CSS
- **Framer Motion** para animações
- **Form Validation** do lado do cliente
- **PDF Generation** com jsPDF
- **Responsive Design** mobile-first

---

**Desenvolvido com ❤️ usando React e TailwindCSS**
