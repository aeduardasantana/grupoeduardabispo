# GEB Conecta — registro da prova de conceito

O desenvolvimento do **GEB Conecta** foi centralizado no repositório próprio:

**[aeduardasantana/gebconecta](https://github.com/aeduardasantana/gebconecta)**

Esta pasta no repositório institucional mantém apenas uma **referência histórica da POC**. Os arquivos aqui não são a fonte ativa para novas implementações nem devem ser publicados no site institucional.

## Situação da prova de conceito

- O projeto separado **GEB Conecta — Backend**, no Google Apps Script, já foi criado e testado manualmente.
- A planilha de laboratório foi criada com dados fictícios, e o gatilho de agendamento foi instalado.
- A interface privada abriu corretamente. Uma mensagem agendada apareceu com status `sent`, e duas reexecuções manuais do processador não realizaram novos envios (`due: 0`, `sent: 0`, `errors: 0`).
- O código da agenda de contatos e da navegação multicanal foi preparado, mas a usuária ainda **não aplicou essa atualização no Apps Script**.
- A interface pública responsiva está apenas prototipada; autenticação real por código de e-mail, acesso como visitante, cadastro, PWA, Push, Google Contatos, Meet e funcionalidades da LLM seguem pendentes.

## Fontes de referência

- [Código e estado atual do desenvolvimento](https://github.com/aeduardasantana/gebconecta)
- [Escopo consolidado e próximas etapas (Google Drive)](https://docs.google.com/document/d/1gSQ6TMBhCyMjDwaFAs7jafM9fZ8wfqZKBvWSrjGYhHE/edit)
- [Registro técnico da Fase 2 (Google Drive)](https://docs.google.com/document/d/1t-LE17-tzirqaj3rc-pngWm8khqzXAE-AqlaljIy2zQ/edit)

## Cuidados

**Não execute `setupPoc` novamente** na instância já configurada: a planilha existente deve ser preservada. Alterar arquivos no GitHub não atualiza automaticamente o projeto Apps Script.

Não liberar a interface de laboratório ao público e não utilizar dados reais de clientes ou pacientes antes da implementação e homologação das permissões e medidas de proteção necessárias.
