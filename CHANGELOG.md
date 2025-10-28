# Changelog - Histórico de Atualizações

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

---

## [1.3.0] - 2025-10-23

### ✨ Novo - Sistema de Agendamento Completo

#### Adicionado
- **CalendarioAgendamento.jsx** - Componente de calendário dinâmico
- **emailService.js** - Serviço de envio de e-mails com EmailJS
- Sistema completo de agendamento de reuniões online
- E-mail automático de confirmação (modo simulado)

#### Funcionalidades do Sistema de Agendamento

**Calendário Dinâmico:**
- ✅ Datas disponíveis a partir de D+7
- ✅ Período de 30 dias de opções
- ✅ Apenas dias úteis (sem fins de semana)
- ✅ Interface responsiva em grid
- ✅ Agrupamento por mês

**Horários:**
- ✅ 9h às 18h (10 opções)
- ✅ Aparece dinamicamente após selecionar data
- ✅ Feedback visual de seleção

**Validação:**
- ✅ Data e hora obrigatórias
- ✅ Bloqueio de envio sem agendamento
- ✅ Mensagens de alerta claras

**E-mail:**
- ✅ Confirmação automática para o cliente
- ✅ Notificação para o arquiteto (opcional)
- ✅ Template profissional
- ✅ Modo simulado funcionando
- ✅ Pronto para ativação (EmailJS)

#### Modificado
- **BudgetForm.jsx** - Integração completa do agendamento
  - Campos dataReuniao e horaReuniao adicionados
  - Validação de data/hora antes de enviar
  - Envio de e-mail integrado ao fluxo
  - Formatação de data para e-mail

- **FormStep2.jsx** (Comercial) - Calendário integrado
  - Import do CalendarioAgendamento
  - Handler de seleção de data/hora
  - Card estilizado para o calendário

- **FormStep2Reformas.jsx** - Calendário integrado
  - Import do CalendarioAgendamento
  - Handler de seleção de data/hora
  - Card estilizado para o calendário

- **FormStep2Cenografia.jsx** - Calendário integrado
  - Import do CalendarioAgendamento
  - Handler de seleção de data/hora
  - Card estilizado para o calendário

- **package.json** - Nova dependência
  - @emailjs/browser: ^4.x.x

#### Documentação Criada
- **CONFIGURACAO_EMAIL.md** - Guia completo de configuração do EmailJS
- **SISTEMA_AGENDAMENTO.md** - Documentação técnica completa do sistema
- **README.md** - Seção de agendamento adicionada

### 🎨 Design e UX

**Cores Integradas:**
- Verde (#0B624D) para datas selecionadas
- Laranja (#FA5309) para horários selecionados
- Azul claro (#BEF9F6) para confirmação
- Bege (#F6F1E4) para fundo do card

**Animações:**
- Hover nos botões (scale 1.05)
- Click feedback (scale 0.95)
- Aparição suave dos horários (fade + slide)
- Confirmação animada (scale + fade)

**Responsividade:**
- Mobile: 3 colunas
- Tablet: 4 colunas
- Desktop: 5 colunas

### 📊 Estatísticas da Atualização

- **Linhas adicionadas:** ~400 linhas
- **Novos componentes:** 1 (CalendarioAgendamento)
- **Novos utilitários:** 1 (emailService)
- **Arquivos modificados:** 5
  - BudgetForm.jsx
  - FormStep2.jsx
  - FormStep2Reformas.jsx
  - FormStep2Cenografia.jsx
  - package.json
- **Documentação:** 3 novos arquivos
- **Dependências:** +1 (@emailjs/browser)
- **Tempo estimado de desenvolvimento:** ~3 horas

### 🚀 Como Usar

1. Preencha qualquer formulário
2. Role até o final → Veja o calendário
3. Selecione uma data (D+7 ou posterior)
4. Selecione um horário (9h-18h)
5. Veja a confirmação visual
6. Clique "Finalizar e Enviar"
7. PDF + E-mail são gerados automaticamente

### ⚙️ Configuração Opcional

Para ativar e-mails reais:
1. Siga o guia em `CONFIGURACAO_EMAIL.md`
2. Crie conta no EmailJS
3. Configure Service ID, Template ID e Public Key
4. Troque para `enviarEmailAgendamento` no código

---

## [1.2.0] - 2025-10-22

### ✨ Novo - Formulário de Cenografia Implementado

#### Adicionado
- **FormStep2Cenografia.jsx** - Novo componente completo para formulário de Cenografia
- Formulário multi-etapa dividido em 3 partes:
  1. Etapa 1: Dados do cliente (compartilhado)
  2. Etapa 2 - Parte 1: Tipo de projeto e público-alvo
  3. Etapa 2 - Parte 2: Detalhes de marca e restrições

#### Funcionalidades do Formulário de Cenografia

**Tipo de Projeto (Grid 2x2):**
- Corporativo 🏢
- Feiras e estandes 🏪
- Shows e festivais 🎵
- Outro ❓

**Público-alvo (Seleção Múltipla):**
- Profissionais 👔
- Público curioso 🤔
- Famílias e pessoas buscando entretenimento 👨‍👩‍👧‍👦
- Clientes e fãs da marca ⭐
- Outro ✨

**Detalhes de Marca:**
- ✅ Cores da marca
- ✅ Cores que não usam
- ✅ Resumo da marca

**Restrições (Grid 5x2 - 10 opções):**
- Orçamento, Espaço, Segurança, Normas, Prazos
- Materiais, Montagem, Tecnologia, Identidade visual da marca, Outros

**Referências:**
- ✅ Possui referências? (Sim/Não)
- ✅ Campo condicional para descrever referências

#### Modificado
- **BudgetForm.jsx** - Adicionada lógica para formulário de Cenografia
  - Importação do componente FormStep2Cenografia
  - Adicionados campos de estado para Cenografia
  - Lógica de navegação entre sub-etapas atualizada

- **pdfGenerator.js** - Suporte completo para dados de Cenografia no PDF
  - Seção específica para "Tipo de Projeto"
  - Seção para "Público-alvo"
  - Seção para "Detalhes de Marca"
  - Seção para "Referências"
  - Mapeamento atualizado de restrições (10 opções)

#### Documentação Atualizada
- **README.md** - Adicionada seção do formulário de Cenografia
- **FUNCIONALIDADES.md** - Será atualizado
- **CHANGELOG.md** - Esta atualização

### 📊 Estatísticas da Atualização

- **Linhas adicionadas:** ~600 linhas
- **Novos componentes:** 1 (FormStep2Cenografia.jsx)
- **Arquivos modificados:** 4
  - BudgetForm.jsx
  - pdfGenerator.js
  - README.md
  - CHANGELOG.md
- **Novos campos no formulário:** 7
- **Tempo estimado de desenvolvimento:** ~2 horas

---

## [1.1.0] - 2025-10-22

### ✨ Novo - Formulário de Reformas Implementado

#### Adicionado
- **FormStep2Reformas.jsx** - Novo componente completo para formulário de Reformas
- Formulário multi-etapa dividido em 3 partes:
  1. Etapa 1: Dados do cliente (compartilhado)
  2. Etapa 2 - Parte 1: Ambientes envolvidos e objetivo
  3. Etapa 2 - Parte 2: Estilos, cores, materiais e preferências

#### Funcionalidades do Formulário de Reformas

**Ambientes Envolvidos (Grid 3x2):**
- Sala 🛋️
- Cozinha 👨‍🍳
- Suíte 🛏️
- Área Gourmet 🍽️
- Fachada 🏠
- Outros ➕

**Recursos Implementados:**
- ✅ Seleção múltipla de ambientes
- ✅ Campo de texto para "Outros ambientes"
- ✅ Campo de detalhes dos ambientes selecionados
- ✅ Campo de objetivo do projeto
- ✅ Botão "Próximo" para avançar

**Segunda Parte (Estilos e Preferências):**
- ✅ 8 estilos com seleção múltipla (mesmos do Comercial)
- ✅ Cores preferidas e cores a evitar
- ✅ Sensações desejadas
- ✅ Materiais e acabamentos favoritos
- ✅ Checkbox Sim/Não para reaproveitar móveis
- ✅ Campo condicional "Quais móveis?"
- ✅ 8 restrições em grid 4x4 (mesmas do Comercial)
- ✅ Campo de detalhes das restrições
- ✅ Comentários finais
- ✅ Botão "Finalizar e Enviar"

#### Modificado
- **BudgetForm.jsx** - Adicionada lógica para formulário de Reformas
  - Importação do componente FormStep2Reformas
  - Adicionados campos de estado para Reformas:
    - ambientesEnvolvidos (array)
    - ambientes_outros (string)
    - detalhesAmbientes (string)
    - currentSubStep (number)
  - Lógica de navegação entre sub-etapas
  - Renderização condicional baseada no tipo de orçamento

- **pdfGenerator.js** - Suporte para dados de Reformas no PDF
  - Seção específica para "Ambientes Envolvidos"
  - Mapeamento de IDs de ambientes para nomes legíveis
  - Inclusão de detalhes dos ambientes
  - Lógica condicional para campos específicos de cada tipo

#### Documentação Atualizada
- **README.md** - Adicionada seção do formulário de Reformas
- **FUNCIONALIDADES.md** - Movido de "Em Progresso" para "Implementado"
- **CHANGELOG.md** - Criado este arquivo

### 🎨 Melhorias de UX

- Seta de voltar funciona entre sub-etapas do formulário de Reformas
- Animações suaves entre transições de etapas
- Feedback visual consistente em todos os campos
- Ícones ilustrativos para cada ambiente

### 🐛 Correções

- Ajustada navegação do botão voltar para sub-etapas
- Validações de formulário mantidas entre tipos de orçamento

### 📊 Estatísticas da Atualização

- **Linhas adicionadas:** ~700 linhas
- **Novos componentes:** 1 (FormStep2Reformas.jsx)
- **Arquivos modificados:** 4
  - BudgetForm.jsx
  - pdfGenerator.js
  - README.md
  - FUNCIONALIDADES.md
- **Novos campos no formulário:** 3
- **Tempo estimado de desenvolvimento:** ~2 horas

---

## [1.0.0] - 2025-10-22

### 🎉 Lançamento Inicial

#### Criado
- Estrutura completa do projeto React + Vite + TailwindCSS
- 5 páginas principais (Home, Portfólio, Contato, Orçamento, Formulário)
- Menu hambúrguer animado
- Formulário multi-etapa para Comercial
- Geração de PDF com jsPDF
- Modal de sucesso
- Documentação completa

#### Funcionalidades Principais

**Páginas:**
- Home com hero section e apresentação
- Portfólio com grid de projetos
- Contato com informações e links
- Orçamento com 3 opções (Comercial, Cenografia, Reformas)

**Formulário Comercial:**
- Etapa 1: Dados pessoais (Nome, Telefone, E-mail, Endereço)
- Etapa 2: Detalhes completos do projeto
  - Tipo de projeto (4 opções em grid 2x2)
  - Dimensões
  - Objetivo
  - Estilos (8 opções, seleção múltipla)
  - Cores e sensações
  - Materiais
  - Preferências funcionais
  - Restrições (8 opções em grid 4x4)
  - Comentários finais

**Recursos Técnicos:**
- Validação de e-mail
- Formatação automática de telefone (XX) XXXXX-XXXX
- Campos condicionais
- Seleção múltipla
- Animações com Framer Motion
- Geração automática de PDF
- Design 100% responsivo

**Tecnologias:**
- React 18.2.0
- Vite 5.0.8
- TailwindCSS 3.3.6
- React Router DOM 6.20.0
- Framer Motion 10.16.16
- Lucide React 0.294.0
- jsPDF 2.5.1

**Documentação:**
- README.md - Visão geral
- INSTALACAO.md - Guia de instalação
- CUSTOMIZACAO.md - Como personalizar
- FUNCIONALIDADES.md - Lista de funcionalidades
- RESUMO_PROJETO.md - Resumo executivo
- INICIO_RAPIDO.txt - Guia rápido

---

## Formato das Versões

Este projeto segue [Semantic Versioning](https://semver.org/):

- **MAJOR** (X.0.0) - Mudanças incompatíveis na API
- **MINOR** (0.X.0) - Novas funcionalidades compatíveis
- **PATCH** (0.0.X) - Correções de bugs

## Categorias de Mudanças

- **Adicionado** - Novas funcionalidades
- **Modificado** - Mudanças em funcionalidades existentes
- **Descontinuado** - Funcionalidades que serão removidas
- **Removido** - Funcionalidades removidas
- **Corrigido** - Correções de bugs
- **Segurança** - Correções de vulnerabilidades

---

**Última atualização:** 22 de Outubro de 2025
