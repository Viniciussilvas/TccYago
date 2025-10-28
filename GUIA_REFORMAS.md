# 🏗️ Guia do Formulário de Reformas

Este guia explica em detalhes o funcionamento do formulário de orçamento para Reformas.

## 📋 Visão Geral

O formulário de Reformas foi desenvolvido para coletar informações detalhadas sobre projetos de reforma residencial e comercial. Ele é dividido em **3 etapas principais**:

1. **Dados do Cliente** (compartilhado com outros tipos)
2. **Ambientes e Objetivo** (específico de Reformas)
3. **Estilos e Preferências** (específico de Reformas)

---

## 🚀 Como o Cliente Usa

### Passo 1: Acessar o Formulário

1. Cliente acessa o site
2. Clica em "Orçamento" no menu
3. Seleciona a opção **"Reformas"**
4. É redirecionado para `/orcamento/reformas`

### Passo 2: Preencher Dados Pessoais

**Campos obrigatórios:**
- ✅ Nome completo
- ✅ Telefone (formato automático: (XX) XXXXX-XXXX)
- ✅ E-mail (validado)
- ✅ Endereço do projeto

**Validações:**
- Nome não pode estar vazio
- Telefone deve ter pelo menos 10 dígitos
- E-mail deve ter formato válido (xxx@xxx.xxx)
- Endereço não pode estar vazio

**Ação:**
- Clicar em "Próximo"

### Passo 3: Selecionar Ambientes

**6 opções disponíveis (Grid 3x2):**

| Sala 🛋️ | Cozinha 👨‍🍳 | Suíte 🛏️ |
|---------|-------------|----------|
| **Área Gourmet 🍽️** | **Fachada 🏠** | **Outros ➕** |

**Funcionalidades:**
- ✅ Pode selecionar **múltiplos ambientes**
- ✅ Botões ficam destacados quando selecionados (fundo preto)
- ✅ Se selecionar "Outros", aparece campo de texto para especificar

**Campo adicional:**
- Após selecionar qualquer ambiente, aparece campo de texto para "Detalhes dos ambientes"
- Cliente pode especificar medidas, estado atual, etc.

### Passo 4: Descrever Objetivo

**Campo de texto amplo:**
- "Explique brevemente o que você deseja com o projeto:"
- Cliente descreve suas expectativas, necessidades, etc.

**Ação:**
- Clicar em "Próximo" (avança para segunda parte)

### Passo 5: Escolher Estilos

**8 estilos disponíveis (Grid 4x2):**
- Minimalista 🎨
- Clássico 🏛️
- Rústico 🪵
- Industrial 🏭
- Escandinavo ❄️
- Retrô/Vintage 📻
- Contemporâneo 🏢
- Outro ✨

**Funcionalidades:**
- ✅ Seleção múltipla permitida
- ✅ Se selecionar "Outro", aparece campo para especificar
- ✅ Cada estilo tem ícone ilustrativo

### Passo 6: Definir Cores e Sensações

**3 campos de texto:**
1. **Cores preferidas**
   - Ex: azul, branco, tons terrosos

2. **Cores que não gosta ou deseja evitar**
   - Ex: vermelho, rosa

3. **Sensações que deseja transmitir**
   - Ex: aconchego, sofisticação, leveza, modernidade

### Passo 7: Materiais Favoritos

**Campo de texto:**
- "Há algum material ou acabamento que você gostaria de incluir no projeto?"
- Ex: madeira de demolição, mármore, concreto aparente

### Passo 8: Preferências Funcionais

**Checkbox Sim/Não:**
- "Há móveis, objetos ou equipamentos que será reaproveitado de outro espaço?"

**Se "Sim":**
- Aparece campo: "Quais seriam?"
- Cliente lista os móveis a reaproveitar

### Passo 9: Restrições

**8 opções disponíveis (Grid 4x4):**

| Evitar demolições 🏗️ | Limite de orçamento 💰 | Limitações estruturais ⚠️ | Prazo curto ⏰ |
|----------------------|------------------------|---------------------------|---------------|
| **Espaço para home office 💼** | **Acessibilidade ♿** | **Área para pets 🐾** | **Outros ➕** |

**Funcionalidades:**
- ✅ Seleção múltipla permitida
- ✅ Após selecionar qualquer restrição, aparece campo de texto para detalhes
- ✅ Cliente pode especificar mais informações sobre as restrições

### Passo 10: Comentários Finais

**Campo de texto amplo:**
- "Deixe aqui qualquer outra informação ou desejo que não foi citado nas perguntas anteriores:"
- Cliente adiciona informações extras

### Passo 11: Finalizar

**Ação:**
- Clicar em "Finalizar e Enviar"
- PDF é gerado automaticamente
- Modal de sucesso aparece
- Cliente é redirecionado para Home

---

## 🔧 Aspectos Técnicos

### Estrutura de Dados

```javascript
{
  // Etapa 1
  nomeCompleto: "João Silva",
  telefone: "(11) 99999-9999",
  email: "joao@email.com",
  endereco: "Rua Exemplo, 123",
  
  // Etapa 2 - Parte 1
  ambientesEnvolvidos: ["sala", "cozinha", "suite"],
  ambientes_outros: "Lavabo e varanda",
  detalhesAmbientes: "Sala: 5m x 4m, Cozinha: 3m x 3m",
  objetivoProjeto: "Modernizar os ambientes...",
  currentSubStep: 2,
  
  // Etapa 2 - Parte 2
  estilosDesejados: ["minimalista", "contemporaneo"],
  estilo_outro: "",
  coresPreferidas: "Branco, cinza, madeira clara",
  coresEvitar: "Vermelho, amarelo",
  sensacoes: "Aconchego, leveza, modernidade",
  materiaisFavoritos: "Mármore branco, madeira clara",
  reaproveitarMoveis: "sim",
  quaisMoveis: "Mesa de jantar e estante",
  restricoes: ["budget", "time"],
  restricoesDetalhes: "Orçamento até R$ 50.000, prazo de 3 meses",
  comentariosFinais: "Gostaria de incluir iluminação LED..."
}
```

### Navegação

**Botão Voltar (Seta à esquerda):**
- Etapa 1 → Volta para /orcamento
- Etapa 2 Parte 1 → Volta para Etapa 1
- Etapa 2 Parte 2 → Volta para Etapa 2 Parte 1

**Validações:**
- Apenas Etapa 1 tem validações obrigatórias
- Etapas 2 não bloqueiam avanço (campos opcionais)

### Geração de PDF

O PDF gerado contém:

1. **Cabeçalho**
   - Título: "Orçamento - Consultoria Arquitetônica"
   - Tipo de Serviço: Reformas

2. **Dados do Cliente**
   - Nome, Telefone, E-mail, Endereço

3. **Ambientes Envolvidos**
   - Lista dos ambientes selecionados
   - Detalhes dos ambientes

4. **Objetivo do Projeto**
   - Descrição completa

5. **Estilos Desejados**
   - Lista de estilos selecionados

6. **Cores e Sensações**
   - Cores preferidas
   - Cores a evitar
   - Sensações desejadas

7. **Materiais e Acabamentos**

8. **Móveis a Reaproveitar** (se aplicável)

9. **Restrições e Observações**
   - Lista de restrições
   - Detalhes das restrições

10. **Comentários Finais**

11. **Rodapé**
    - Número da página
    - Data de geração

---

## 🎨 Diferenças do Formulário Comercial

| Aspecto | Comercial | Reformas |
|---------|-----------|----------|
| **Etapas** | 2 (Dados + Detalhes) | 3 (Dados + Ambientes + Detalhes) |
| **Primeira pergunta específica** | Tipo de projeto (Lojas, Escritórios, etc.) | Ambientes envolvidos |
| **Grid inicial** | 2x2 (4 opções) | 3x2 (6 opções) |
| **Dimensões** | Pergunta específica com Sim/Não | Incluído em "Detalhes dos ambientes" |
| **Foco** | Tipo de estabelecimento comercial | Ambientes residenciais/comerciais a reformar |

---

## 💡 Dicas de Uso

### Para o Cliente

1. **Seja específico nos detalhes**
   - Quanto mais informações, melhor o orçamento
   
2. **Anexe fotos se possível**
   - Embora não implementado no formulário, pode enviar por e-mail depois

3. **Seja realista com orçamento e prazo**
   - Marque as restrições adequadas

4. **Inspire-se antes de preencher**
   - Veja o portfólio para entender os estilos

### Para o Arquiteto

1. **PDF completo**
   - Todas as informações em formato profissional
   - Nome do arquivo: `Orcamento_NomeDoCliente_Timestamp.pdf`

2. **Analisar prioridades**
   - Ambientes selecionados indicam escopo
   - Restrições indicam limitações

3. **Follow-up**
   - Entrar em contato por telefone/e-mail
   - Agendar visita técnica se necessário

---

## 🔄 Fluxo Completo

```mermaid
graph TD
    A[Cliente acessa /orcamento] --> B[Clica em Reformas]
    B --> C[Página /orcamento/reformas]
    C --> D[Etapa 1: Dados Pessoais]
    D --> E{Validação OK?}
    E -->|Não| D
    E -->|Sim| F[Etapa 2 Parte 1: Ambientes]
    F --> G[Seleciona ambientes]
    G --> H[Descreve objetivo]
    H --> I[Clica Próximo]
    I --> J[Etapa 2 Parte 2: Detalhes]
    J --> K[Escolhe estilos]
    K --> L[Define cores e sensações]
    L --> M[Especifica materiais]
    M --> N[Define preferências]
    N --> O[Marca restrições]
    O --> P[Adiciona comentários]
    P --> Q[Clica Finalizar e Enviar]
    Q --> R[PDF gerado]
    R --> S[Modal de sucesso]
    S --> T[Redirecionado para Home]
```

---

## 🐛 Troubleshooting

### Problema: Botão "Próximo" não funciona

**Solução:**
- Verifique se todos os campos obrigatórios foram preenchidos
- Mensagens de erro aparecem em vermelho abaixo dos campos

### Problema: Campos condicionais não aparecem

**Solução:**
- Certifique-se de ter clicado no botão/checkbox correspondente
- Exemplo: Selecione "Outros" para ver campo de texto

### Problema: PDF não é gerado

**Solução:**
- Verifique console do navegador (F12)
- Pode ser bloqueador de pop-ups
- Tente novamente

---

## 📚 Arquivos Relacionados

- **Componente:** `src/components/FormStep2Reformas.jsx`
- **Controlador:** `src/pages/BudgetForm.jsx`
- **Gerador PDF:** `src/utils/pdfGenerator.js`
- **Dados compartilhados:** `src/components/FormStep1.jsx`

---

## 🎯 Casos de Uso Comuns

### Caso 1: Reforma de Cozinha

**Cliente quer:**
- Modernizar cozinha antiga
- Estilo contemporâneo
- Cores claras

**Preenche:**
1. Dados pessoais
2. Seleciona: Cozinha
3. Detalhes: "5m x 3m, cozinha dos anos 80"
4. Objetivo: "Modernizar, aumentar espaço de armazenamento"
5. Estilo: Contemporâneo
6. Cores: Branco, cinza
7. Materiais: Mármore branco, inox
8. Restrições: Evitar demolições

### Caso 2: Reforma Completa de Apartamento

**Cliente quer:**
- Reformar sala, cozinha e suíte
- Estilo minimalista
- Reaproveitar móveis

**Preenche:**
1. Dados pessoais
2. Seleciona: Sala, Cozinha, Suíte
3. Detalhes completos de cada ambiente
4. Objetivo: "Integrar ambientes, criar sensação de amplitude"
5. Estilo: Minimalista
6. Cores: Neutras
7. Reaproveitar: Sim → "Sofá, mesa de jantar, cama"
8. Restrições: Limite de orçamento, Prazo curto

### Caso 3: Reforma de Fachada

**Cliente quer:**
- Modernizar fachada
- Estilo contemporâneo
- Acessibilidade

**Preenche:**
1. Dados pessoais
2. Seleciona: Fachada
3. Objetivo: "Modernizar visual externo, melhorar entrada"
4. Estilo: Contemporâneo
5. Materiais: Revestimento moderno
6. Restrições: Acessibilidade, Limitações estruturais

---

## ✅ Checklist de Qualidade

Antes de enviar, cliente deve revisar:

- [ ] Todos os campos obrigatórios preenchidos
- [ ] Telefone no formato correto
- [ ] E-mail válido
- [ ] Ambientes selecionados estão corretos
- [ ] Objetivo está claro e detalhado
- [ ] Estilos refletem preferência real
- [ ] Cores e sensações estão alinhadas
- [ ] Restrições importantes foram marcadas
- [ ] Comentários finais adicionados (se necessário)

---

**Última atualização:** 22 de Outubro de 2025
**Versão do formulário:** 1.1.0
