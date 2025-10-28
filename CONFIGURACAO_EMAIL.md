# 📧 Configuração de E-mail (EmailJS)

## 🎯 Visão Geral

O sistema de agendamento envia e-mails automáticos de confirmação para os clientes após o preenchimento do formulário.

Atualmente está em **modo simulado** (não envia e-mails reais). Para ativar o envio real, siga este guia.

---

## 📋 Funcionalidades

- ✅ Calendário dinâmico com datas disponíveis (D+7)
- ✅ Seleção de data e horário
- ✅ Apenas dias úteis (sem fins de semana)
- ✅ Horários: 9h às 18h (de hora em hora)
- ✅ Confirmação visual do agendamento
- ✅ E-mail de confirmação para o cliente
- ✅ Notificação para o arquiteto (opcional)

---

## 🚀 Como Ativar E-mails Reais

### Passo 1: Criar Conta no EmailJS

1. Acesse: https://www.emailjs.com/
2. Clique em **"Sign Up"**
3. Crie uma conta gratuita (permite 200 e-mails/mês)

### Passo 2: Criar um Serviço de E-mail

1. No painel do EmailJS, vá em **"Email Services"**
2. Clique em **"Add New Service"**
3. Escolha seu provedor (Gmail, Outlook, etc.)
4. Conecte sua conta de e-mail
5. Copie o **Service ID** (ex: `service_abc123`)

### Passo 3: Criar Template de E-mail

1. Vá em **"Email Templates"**
2. Clique em **"Create New Template"**
3. Use este template para o cliente:

```html
Assunto: Confirmação de Reunião - Diógenes Neto Arquitetura

Olá {{cliente_nome}},

Sua reunião foi agendada com sucesso! 🎉

📅 Data: {{data_reuniao}}
🕐 Horário: {{hora_reuniao}}
📋 Tipo de Serviço: {{tipo_servico}}

Link para a reunião: {{link_reuniao}}

Dados de contato:
📧 E-mail: {{cliente_email}}
📱 Telefone: {{cliente_telefone}}

Nos vemos em breve!

---
Diógenes Neto Arquitetura
arquiteto@exemplo.com
(XX) XXXXX-XXXX
```

4. Copie o **Template ID** (ex: `template_xyz789`)

### Passo 4: Configurar no Projeto

Abra o arquivo: `src/utils/emailService.js`

```javascript
const EMAIL_CONFIG = {
  serviceId: 'SEU_SERVICE_ID_AQUI',     // Cole aqui
  templateId: 'SEU_TEMPLATE_ID_AQUI',   // Cole aqui
  publicKey: 'SUA_PUBLIC_KEY_AQUI'      // Cole aqui (da aba Account)
}
```

### Passo 5: Ativar Envio Real

No arquivo `src/pages/BudgetForm.jsx`, troque:

```javascript
// DE:
import { enviarEmailAgendamentoSimulado } from '../utils/emailService'
await enviarEmailAgendamentoSimulado(emailData)

// PARA:
import { enviarEmailAgendamento } from '../utils/emailService'
await enviarEmailAgendamento(emailData)
```

---

## 🔧 Personalização

### Alterar Link da Reunião

Edite em `src/utils/emailService.js`:

```javascript
link_reuniao: 'https://meet.google.com/seu-link-aqui'
```

### Alterar E-mail do Arquiteto

Para receber notificações, edite:

```javascript
to_email: 'seu-email@exemplo.com'
```

### Alterar Horários Disponíveis

Edite em `src/components/CalendarioAgendamento.jsx`:

```javascript
const availableTimes = [
  '09:00', '10:00', '11:00', // Adicione ou remova horários
]
```

### Alterar Dias de Antecedência (D+7)

Edite em `CalendarioAgendamento.jsx`:

```javascript
for (let i = 7; i < 37; i++) {  // Mudar o 7 para outro número
```

---

## 📝 Dados Enviados por E-mail

O sistema envia automaticamente:

- ✅ Nome do cliente
- ✅ E-mail do cliente
- ✅ Telefone do cliente
- ✅ Data da reunião (formatada)
- ✅ Hora da reunião
- ✅ Tipo de serviço (Comercial/Reformas/Cenografia)
- ✅ Link da reunião online

---

## 🧪 Testando o Sistema

### Modo Simulado (Atual)

1. Preencha qualquer formulário
2. Selecione data e hora
3. Clique em "Finalizar e Enviar"
4. Abra o **Console do navegador** (F12)
5. Veja a simulação do e-mail enviado

### Modo Real (Após Configurar)

1. Configure as chaves do EmailJS
2. Troque para `enviarEmailAgendamento`
3. Teste com um e-mail real
4. Verifique a caixa de entrada

---

## 📊 Limites do Plano Gratuito

**EmailJS Free:**
- ✅ 200 e-mails por mês
- ✅ 2 templates
- ✅ 1 serviço de e-mail
- ✅ Sem marca d'água

**Se precisar de mais:**
- Plano pago a partir de $9/mês
- Até 50.000 e-mails/mês

---

## ⚠️ Solução de Problemas

### E-mail não está sendo enviado

1. **Verifique as chaves** no `emailService.js`
2. **Verifique o console** do navegador (F12)
3. **Verifique o spam** na caixa de entrada
4. **Verifique limite mensal** no painel do EmailJS

### Erro "Invalid template_id"

- Certifique-se de copiar o ID correto do template
- Não inclua espaços ou caracteres extras

### Erro "Service not found"

- Verifique se o Service ID está correto
- Verifique se o serviço está ativo no EmailJS

### Horários não aparecem

- Certifique-se de selecionar uma data primeiro
- Verifique se a data está no formato correto

---

## 🎨 Customizar Visual do Calendário

As cores do calendário já estão integradas com sua paleta:

- **Verde** - Data selecionada
- **Laranja** - Horário selecionado
- **Azul claro** - Confirmação

Para alterar, edite as classes em `CalendarioAgendamento.jsx`:
- `bg-verde` → Sua cor principal
- `bg-laranja` → Cor de ação
- `bg-azul-light` → Cor de destaque

---

## 📚 Recursos Adicionais

- **Documentação EmailJS:** https://www.emailjs.com/docs/
- **Templates HTML:** Use HTML completo para e-mails mais bonitos
- **Anexos:** Plano pago permite anexar PDFs automaticamente

---

## ✅ Checklist de Implementação

- [ ] Criar conta no EmailJS
- [ ] Configurar serviço de e-mail
- [ ] Criar template de e-mail
- [ ] Copiar Service ID, Template ID e Public Key
- [ ] Colar IDs no arquivo `emailService.js`
- [ ] Trocar para `enviarEmailAgendamento` no `BudgetForm.jsx`
- [ ] Testar com e-mail real
- [ ] Customizar template de e-mail
- [ ] Adicionar link de reunião real
- [ ] Configurar notificação para o arquiteto (opcional)

---

## 🎯 Status Atual

**✅ SISTEMA IMPLEMENTADO E FUNCIONANDO**

- Modo: **Simulado** (pronto para produção após configuração)
- Calendário: **100% funcional**
- Validação: **Ativa** (bloqueia envio sem data/hora)
- E-mail: **Aguardando configuração EmailJS**

---

**📅 Versão:** 1.3.0  
**Data:** 23 de Outubro de 2025  
**Status:** ✅ Pronto para Configuração
