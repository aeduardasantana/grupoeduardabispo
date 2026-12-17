# GEB Conecta — POC Fase 2 (GitHub + Google Apps Script)

**Status:** código inicial de prova de conceito; NÃO implantado, NÃO homologado, NÃO apropriado para clientes ou pacientes reais.

Arquitetura definida pela mantenedora:
- **GitHub:** fonte de código e histórico de alterações. Esta POC está isolada na branch `dev/geb-conecta-poc`, sem mudar `main` ou acionar o deploy FTP de produção.
- **Google Apps Script (standalone):** backend, funções de negócio, relógio de tarefas e interface de homologação privada via HTML Service.
- **Google Sheets:** persistência de registros de teste; gerada com `setupPoc()`, na pasta GEB Conecta do Google Drive.
- **Google Drive:** documentação e armazenamento, não utilizar prontuários ou dados sensíveis.
- **Frontend definitivo:** GitHub + hospedagem Locaweb do GEB. Na POC, `Index.html` roda como HtmlService para testar funções via `google.script.run` sem expor endpoints públicos ou encontrar problemas de CORS. A versão Locaweb deverá incluir gateway de autenticação/controle de origem antes de atender clientes.
- **Sem Lovable, Supabase, MySQL, Chatwoot, Netlify ou custos adicionais.** Não tocar scripts existentes, inscrições, cadastros ou produção.

## Escopo implementado no código (ainda precisa ser implantado para testar)
1. Estrutura de canais GEB Educação, GEB Empresarial e Eduarda Bispo.
2. Cliente fictício Alfa com conversas em Educação e Eduarda; cliente fictício Beta em Educação.
3. Caixa de entrada de teste única com seletor de conversa e histórico independente.
4. Simulação explícita de envio humano e de mensagem originada pelo cliente; não equivale a autenticação real de clientes.
5. Agendamento individual em planilha com processamento por gatilho instalável do Apps Script, disponível até a cada minuto (sujeito a quotas e imprecisão de agendamento).
6. Cancelamento de agendamentos, idempotência de envios por `job_id` e exclusão de duplicidades.
7. Painel de status de execução e mensagens enviadas. Nenhum envio promocional real ou Push nesta POC.

## Como instalar para homologação PRIVADA
1. Usar a conta Google institucional autorizada do GEB. Abrir **script.google.com** e criar um projeto Apps Script **independente**, denominado `GEB Conecta — POC Privada`. Nunca editar a automação atual de captação/atendimento que possa usar nome parecido.
2. No projeto, criar o arquivo `Code.gs` com o conteúdo deste repositório e um arquivo HTML chamado **Index**, copiando `Index.html`.
3. Executar **setupPoc** pelo editor, conceder somente as permissões indispensáveis. Ela cria a planilha com dados fictícios e move para a pasta Drive do projeto. Guardar o URL retornado no registro de homologação.
4. Executar **installPocTrigger** pelo editor. Confere/instala um gatilho de **1 minuto** para `processScheduledMessages`, sem tocar gatilhos existentes de outros projetos.
5. Testar funções pelo editor e, se necessário, pela URL **/dev** (somente editores do script). **NÃO implantar como aplicativo Web público e NÃO escolher acesso “Qualquer pessoa”** nesta fase; não existe autenticação segura de cliente em produção.
6. Criar uma mensagem de teste para alguns minutos no futuro, fechar a interface e verificar na planilha a execução por trigger. Relatório: agendado, executado no intervalo, mensagem criada uma vez, reconciliação de ID, log de falha.
7. Ao encerrar testes, executar **removePocTrigger** se não for manter o laboratório ativo. Gatilho parado não implica perda dos dados já registrados.

## Parâmetros
- `ADMIN_EMAIL`: definido em Script Properties por setupPoc a partir da conta executora; a interface `/dev` bloqueia uso quando `Session.getActiveUser().getEmail()` não identifica esta conta. A disponibilidade do e-mail deve ser verificada no ambiente específico.
- `SHEET_ID`: ID da planilha criada pelo próprio script.
- `PROJECT_FOLDER_ID`: pasta GEB Conecta no Drive (`1C-VHeF5sSup9JN000BfuZYBPbqBoLj_8`), constante do código.
- Hora: armazenar UTC ISO e mostrar `America/Sao_Paulo` na interface. Gatilho não garante precisão ao segundo: um disparo pode ocorrer no próximo ciclo.
- Nenhuma chave, senha, token ou dado de paciente entra no GitHub.

## Limitações abertas para a próxima fase
- A POC não é aplicativo comercial, não tem cadastro/login de clientes; “simular cliente” é operação administrativa interna e deve ser removida antes de produção.
- Google Sheets + Apps Script podem servir para MVP de baixa escala, mas exigem validação de volume, latência, bloqueio concorrente, quotas, isolamento de acesso e retenção antes da operação real.
- API do Google Meet, Web Push, LLM, campanhas em massa e aceitação de chamada estão planejados, mas NÃO foram implementados nesta POC.
- Para frontend definitivo da Locaweb, desenvolver gateway PHP de sessão no mesmo domínio e autenticação verificável; nunca expor chave de Apps Script ao navegador.
- Conteúdo clínico/pacientes deve permanecer fora desta POC e só entrar depois de auditoria técnica e adequação à privacidade.

## Critério mínimo de aceite
- O administrador executa setup + install trigger em projeto novo e isolado.
- O cliente Alfa tem duas conversas distintas; Beta não é confundido com Alfa.
- Mensagens manuais aparecem no histórico da conversa certa.
- Mensagem agendada aparece no histórico após a hora, mesmo que o navegador esteja fechado.
- Dois disparos concorrentes não produzem duas cópias do mesmo `job_id`.
- Logs e status de cada job permitem auditar o resultado.

Referências oficiais:
- https://developers.google.com/apps-script/guides/triggers/installable
- https://developers.google.com/apps-script/reference/lock/
- https://developers.google.com/apps-script/guides/html/communication
- https://developers.google.com/apps-script/guides/services/quotas
