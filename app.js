/*! ======================================================================
 *  Amorim Firmo — Advocacia e Consultoria Jurídica · aplicativo de gestão
 *  © 2026 EFS Technology — todos os direitos reservados.
 *  Contato: efstechnology.app@gmail.com · WhatsApp 83 9 99944-7957
 *
 *  Software protegido pela Lei 9.609/1998 (Lei do Software) e pela
 *  Lei 9.610/1998 (Direitos Autorais). É proibido copiar, modificar,
 *  reproduzir, publicar ou distribuir este código, no todo ou em parte,
 *  sem autorização escrita da EFS Technology. Uso licenciado
 *  exclusivamente ao escritório Amorim Firmo nos endereços autorizados.
 * ====================================================================== */
'use strict';
/* =====================================================================
   AMORIM FIRMO — Advocacia e Consultoria Jurídica
   Núcleo: configuração, utilidades, armazenamento e sincronização
   ===================================================================== */

/* A configuração do login fica no arquivo config.js (veja CONFIGURAR-LOGIN.md) */
const APP_VERSAO = '1.42.3';
/* Desenvolvimento e proteção do aplicativo */
const DEV = { nome: 'EFS Technology', lema: 'Soluções digitais sob medida', tel: '83 9 99944-7957', wa: '5583999447957', email: 'efstechnology.app@gmail.com' };
/** ícone da EFS Technology (o "E" de linhas de código) */
const devIco = (px = 14) => `<svg class="dev-ico" width="${px}" height="${px}" viewBox="0 0 160 160" aria-hidden="true"><defs><linearGradient id="efsg" gradientUnits="userSpaceOnUse" x1="42" y1="0" x2="118" y2="0"><stop offset="0" stop-color="#14B8A6"/><stop offset="1" stop-color="#2563EB"/></linearGradient></defs><rect width="160" height="160" rx="36" fill="#16213A"/><g fill="none" stroke-linecap="round" stroke-width="14"><path d="M42 46H118M42 80H100M42 114H118" stroke="url(#efsg)"/><path d="M42 46V114" stroke="#fff"/></g><circle cx="128" cy="80" r="8" fill="#fff"/></svg>`;
/** endereços em que o app pode rodar; outros domínios mostram o aviso de cópia não autorizada.
 *  Para um domínio próprio, inclua-o aqui ou em config.js (CONFIG.DOMINIOS = ['meudominio.com.br']). */
const DOMINIOS = ['efstechnologyapp.github.io', 'localhost', '127.0.0.1', '[::1]'];
const dominioOk = () => { const h = location.hostname.toLowerCase(); if (!/^https?:$/.test(location.protocol)) return true; return [...DOMINIOS, ...((window.CONFIG && window.CONFIG.DOMINIOS) || [])].some(d => h === d || h.endsWith('.' + d)) || h.endsWith('.localhost'); };
const CONFIG = Object.assign({ GOOGLE_CLIENT_ID: '', APPS_SCRIPT_URL: '' }, window.CONFIG || {}, { VERSION: APP_VERSAO });
const VERSOES = [
  { numero: '1.42.3', data: '02/12/2026', itens: ['UF do tomador: letras acentuadas passam a contar como letra — “PARAÍBA” não é mais lido como BA (Bahia) na importação da planilha e no vínculo de CCT.'] },
  { numero: '1.42.2', data: '02/12/2026', itens: ['Juntada e cadastro pelos documentos: painel de progresso no topo da janela — arquivo atual, quantos faltam, percentual, tempo restante estimado e barra por situação; contadores clicáveis filtram a lista (guardados e lidos, só guardados com IA pendente, com erro, aguardando); a lista acompanha o arquivo atual e a aba do navegador mostra o percentual.'] },
  { numero: '1.42.1', data: '02/12/2026', itens: ['Juntada de documentos e cadastro de empresa pelos documentos: o progresso (arquivo atual, quantos faltam, tempo estimado) aparece no selo do canto da tela para os demais membros do escritório, como já acontecia na análise da IA; ao terminar, todos recebem o aviso.'] },
  { numero: '1.42.0', data: '01/12/2026', itens: ['Relatório de auditoria: ao clicar em Gerar, a caixinha pergunta se inclui o parecer conclusivo redigido pela IA. A IA usa só o que o sistema apurou (conferências, divergências, documentos faltantes, CCT, repactuação, riscos) e o parecer entra como última seção, para revisão no editor.', 'Histórico de relatórios indica os que tiveram parecer da IA.'] },
  { numero: '1.41.4', data: '01/12/2026', itens: ['Vigência no relatório: início e término conferidos separadamente — ✓ verde quando a planilha bate com o documento, legenda vermelha quando diverge (no início, dizendo o termo inicial que o contrato prevê); sem o documento que prova o início, a nota cinza fica no próprio início.'] },
  { numero: '1.41.3', data: '01/12/2026', itens: ['CCT de outra categoria vinculada ao contrato (ex.: limpeza num contrato de cozinheiras) não é mais enviada à IA na análise.', 'Oportunidade de repactuação apontada pela IA com base numa CCT de outra categoria ganha legenda vermelha no relatório, na ficha e na planilha comparativa.'] },
  { numero: '1.41.2', data: '01/12/2026', itens: ['Quadro comparativo: fonte menor e colunas reajustadas para caber na página.', 'Contratos críticos: cada linha diz o problema (documentos inconsistentes, risco alto com a descrição, vigência vencida, vencimento em 90 dias) e o que fazer, com o responsável — no lugar de “risco alto”.', 'Postos: reconhece posto/mês também quando a IA traz o salário (24 em R$ 10.272,98/mês = 2 postos); quando não fecha número inteiro (2 posto-mês em 12 meses), mostra “2 posto-mês” e explica, em vez de 0,17 posto.', 'Mão de obra: não duplica o custo nem repete “valor total ÷ 12” quando há registros sem dados apurados.'] },
  { numero: '1.41.1', data: '01/12/2026', itens: ['Quadro comparativo e planilha comparativa (Excel): nova coluna “Faturamento mensal”, depois do Global — vem da coluna Faturamento Mensal da planilha de controle; sem ela, do último mês faturado lançado no Financeiro ou nas Medições.', 'Quadro comparativo: postos em número de postos (o anexo do contrato traz posto/mês: 72 = 6 postos).'] },
  { numero: '1.41.0', data: '01/12/2026', itens: ['Conferência planilha/sistema × documentos: o relatório mostra o dado da planilha ou do cadastro; ✓ verde quando o documento lido pela IA confere; legenda vermelha embaixo quando diverge, citando o documento e a cláusula e o que ele diz.', 'Conferidos: nº do contrato, órgão/unidade, vigência atual, limite da vigência total, valor mensal, postos, sindicato e mês-base (pela CCT juntada) e repactuação concedida (aditivo/apostilamento juntado).'] },
  { numero: '1.40.5', data: '30/11/2026', itens: ['Relatório de auditoria: a aba “Relatórios” saiu — a emissão é só pela janela do relatório. A planilha comparativa (Excel) foi para o rodapé da janela e usa os contratos escolhidos nela.', 'Histórico de relatórios no fim da janela: data, hora e quem gerou, abrangência, leitura por IA (completa, parcial ou sem), seções, período, retrato na emissão e “Gerar de novo com os mesmos parâmetros”.'] },
  { numero: '1.40.4', data: '30/11/2026', itens: ['Mão de obra no relatório: sem postos cadastrados, usa os postos lidos do contrato; quando o anexo traz posto/mês (ex.: 72), divide pelos meses da vigência (72 ÷ 12 = 6 postos). Alocação sem folha/remessa aparece como “não comprovada”.', 'Valor total × mensal: a divisão usa os meses da vigência do contrato (6, 12, 24…), não mais 12 fixo.', 'Relatórios: o tomador escolhido ao lado de “Gerar relatório” já vem marcado na janela do relatório.'] },
  { numero: '1.40.3', data: '30/11/2026', itens: ['CCT: a sigla do sindicato na planilha (ex.: SINDILIMPE/ES) passa a ser reconhecida no nome por extenso da convenção (Sind. Trab. Empresas Asseio Cons. Limp.) — antes a CCT de asseio e conservação era descartada para todos os contratos.', 'CCT com base territorial só no estado ("ES", "Espírito Santo") passa a valer para os municípios desse estado.'] },
  { numero: '1.40.2', data: '30/11/2026', itens: ['Leitura do período: novo alerta com os contratos sem o termo de contrato juntado (dados só da planilha), avisando os que estão sem vigência.', 'Sumário executivo: “contratos vigentes” informa quantos ficaram de fora por não ter vigência informada.'] },
  { numero: '1.40.1', data: '30/11/2026', itens: ['Contrato 634/2026 (cozinheiras, Santa Maria de Jetibá/ES): sindicato corrigido de SINDILIMPE/ES para SINTRAREFEIÇÃO/ES — a CCT de limpeza deixa de valer para ele.'] },
  { numero: '1.40.0', data: '30/11/2026', itens: ['Relatório › Repactuação por CCT: legenda automática para cada convenção juntada — número, abrangência local, categoria e atividades, sindicatos, data-base, vigência e reajuste previsto — e a situação dos contratos caso a caso, com o fundamento (já incluída no preço, cabe pedir agora, pedida e em andamento, concedida, preclusa) e a próxima repactuação.', '“CCT vigente na proposta” passa a “Já incluída no preço”, com a CCT e o reajuste que já estão na proposta; anos anteriores ao contrato mostram “contrato de AAAA”.', 'Nova coluna “Próxima repactuação”: convenção, data-base e até quando pedir (fim da vigência atual), além das que estão em andamento.', 'Contratos de outra categoria (ex.: cozinheiras) aparecem como “Não se aplica”/“CCT não juntada”; lista dos contratos sem CCT juntada, por sindicato.'] },
  { numero: '1.39.4', data: '30/11/2026', itens: ['Quadro comparativo: o valor global acompanha o valor mensal — quando vale o mensal do contrato, o global também é o do contrato.'] },
  { numero: '1.39.3', data: '30/11/2026', itens: ['Santa Maria de Jetibá: o valor mensal volta a ser o do contrato (valor total da Cl. 5.1 ÷ 12). A planilha trazia o valor total na coluna de valor mensal.', 'Quando a planilha/cadastro trouxer o valor total no lugar do mensal, vale o mensal do contrato, com o aviso “⚠ a informação diverge do documento juntado: … esse é o valor total — corrigir a planilha”; na importação da planilha, esse valor não é importado.', 'IA: “valor total da contratação” é do período inteiro; quantidade em postos-mês não é postos por mês.'] },
  { numero: '1.39.2', data: '30/11/2026', itens: ['Município sempre com a UF logo depois do nome (ex.: “Município de Vila Velha/ES”, “Prefeitura Municipal de Igarassu/PE”) nas listas, filtros, painéis, fichas e relatórios — inclusive quando o cadastro foi digitado sem a UF.'] },
  { numero: '1.39.1', data: '30/11/2026', itens: ['Relatório de auditoria › Auditoria consultiva: o contador diz a quem se referem os números (todos os contratos da empresa, um estado ou um tomador) e o que cada número significa, e quantos contratos — e quais — serão analisados ao clicar em “Analisar”.', 'Ao terminar, a mensagem diz o tomador/estado analisado, a data e hora, os contratos analisados e, se algum falhar, como tentar de novo só ele.', 'Corrigido: um clique duplo em “Analisar” podia iniciar duas análises iguais ao mesmo tempo (a segunda relia os contratos e sobrecarregava a IA do Google).'] },
  { numero: '1.39.0', data: '30/11/2026', itens: ['Fonte da informação: quando vigência, valor ou repactuação vêm da planilha de controle ou do cadastro, e não de documento juntado, aparece ao lado, em letra pequena, “(fonte: planilha — juntar …)” com o documento que falta.', 'Divergência: quando a planilha/cadastro diz uma coisa e o documento juntado diz outra, aparece “⚠ a informação da planilha diverge do documento juntado: …”, com a cláusula e a página.', 'Vigência: a IA identifica o marco que o contrato estipula para o início (assinatura, publicação, ordem de serviço ou data fixa), usa a data da última assinatura digital (não a do fecho) e, sem o documento que comprova o marco, aponta-o como pendente de juntada. Vale a cláusula do contrato, não a do termo de referência.', 'Status, vencidos e quadros do relatório passam a usar a vigência atual; achados da IA que a planilha desmente vêm com aviso; repactuação “pedida” também considera a planilha.', 'Correções conferidas nos PDFs da GT: GT-011, Jetibá (10), Câmara de VV, SEMSU, SEMDEST, SEMMA e FMASVV 154 e 163/2026.'] },
  { numero: '1.38.0', data: '30/11/2026', itens: ['Análise da IA em andamento visível para todo o escritório: selo no canto da tela com quem está rodando, empresa, contrato atual, progresso e tempo restante; no Relatório de auditoria, a mesma barra de progresso.', 'Trava por tarefa e empresa: enquanto uma análise roda, “Analisar” fica bloqueado para os outros (sem análise em dobro). Sem sinal por 10 minutos, a trava se solta e quem clicar em “Analisar” retoma de onde parou.', 'Por login, não por aparelho: quem começou no computador acompanha e pode parar pelo celular, e depois continuar do celular; ao terminar, todos recebem o aviso e os dados se atualizam.'] },
  { numero: '1.37.0', data: '30/11/2026', itens: ['Juntar documentos: pergunta se os arquivos são de contratos específicos ou gerais (valem para vários contratos). Para os gerais, escolha a abrangência — a IA identifica pelo conteúdo, todos os contratos da empresa, um estado ou alguns tomadores — e, se quiser, outras empresas do escritório.', 'Nova tela “Contratos vinculados”: mostra, por empresa › estado › tomador, os contratos que ficam ligados ao documento e o motivo de cada um; dá para marcar/desmarcar. Na aba Documentos, “Ver / alterar vinculados” reabre a tela.', 'Aba Documentos: nova coluna “Juntado por”, antes da data e hora da juntada.'] },
  { numero: '1.36.0', data: '30/11/2026', itens: ['Tabela com vários contratos (ex.: “Planilha de Repactuação”): a IA reconhece a tabela e lê cada linha; o documento vira documento comum (aparece em “Arquivos no Drive” de cada contrato da tabela) e nunca cria contrato falso. A conferência “Tabela de contratos × app” liga cada linha ao contrato e lança o valor repactuado, os retroativos, as notas fiscais e o pagamento (pago / em aberto).', 'Contrato: quadro dos retroativos com nota fiscal e situação do pagamento; o card “Reajuste / repactuação” usa também a planilha de controle (CCT concedida, instrumento, data e próxima data-base).', 'Relatório de auditoria: seção “Retroativos de repactuação: pagos e em aberto” e cobrança dos valores em aberto no plano de ação.'] },
  { numero: '1.35.3', data: '30/11/2026', itens: ['Relatório de auditoria → Analisar: pula os contratos que ainda não têm documento juntado (ex.: os criados pela planilha de controle); o contador mostra quantos estão nessa situação.'] },
  { numero: '1.35.2', data: '30/11/2026', itens: ['A conferência saiu do Painel e foi para a aba Documentos, com novo nome (“Conferência: documentos × cadastro”) e legenda explicando para que serve; no Painel fica só um aviso na Leitura do período quando há algo a revisar.', 'Cadastro a revisar: número repetido só conta no mesmo órgão; vigência e valor vindos da planilha de controle não são mais comparados com documento antigo; CCT, ata e edital não aparecem como “arquivo sem contrato”.'] },
  { numero: '1.35.1', data: '30/11/2026', itens: ['Planilha de controle × app: quando o mesmo nº de contrato aparece em órgãos diferentes (ex.: 002/2024), o app agora casa pelo órgão, pela cidade e pelo estado, e não pelo primeiro que encontra.', 'Reconhece nºs escritos de outro jeito (ex.: “PJ-023/2026”, “153/PMCSA-SME/2026”), o estado da Paraíba e a cidade completa (ex.: Vitória de Santo Antão/PE).'] },
  { numero: '1.35.0', data: '30/11/2026', itens: ['Planilha de controle de contratos (formato “Auditoria de contratos”): em Juntar documentos, o app reconhece a planilha, casa cada linha com o contrato pelo nº (e pela cidade/estado), cria os que faltam e mostra a tela “Planilha × app” para aplicar vigência atual e total, valores, sindicato, mês-base, renovação, contatos, observações e o histórico de repactuação por CCT/ano.', 'Contrato: novos campos (âmbito, vigência total, pedido de renovação, sindicato, mês-base, contatos, observações) e o quadro “Renovação e repactuação” com a situação da renovação e a CCT de cada ano.', 'Painel: cards Renovação e Repactuação CCT do ano; leitura do período com vencidos, prazos de renovação, última prorrogação, repactuação a solicitar e preclusões.', 'Relatório de auditoria: nova seção “Vigência, renovação e repactuação por CCT”, com quadro por ano, retroativos e plano de ação priorizado com os contatos; filtro por estado além de por tomador.'] },
  { numero: '1.34.3', data: '26/11/2026', itens: ['Assistente da CCT: passar de novo pela etapa 2 sem mudar a seleção não zera mais a retomada (antes, a auditoria recomeçava do zero); resumo mostra “Auditoria interrompida” quando se clica em Parar.'] },
  { numero: '1.34.2', data: '25/11/2026', itens: ['Análises retomáveis: se a auditoria parar no meio (erro, atualização, internet), a próxima rodada continua só dos contratos que faltam — no assistente da CCT (com opção “refazer todos”) e no Relatório de auditoria com “Refazer os já analisados”.'] },
  { numero: '1.34.1', data: '25/11/2026', itens: ['CCT: quando a auditoria confirma a convenção mas não encontra a planilha de custos, o contrato mantém a estimativa preliminar pelos postos (em vez de ficar sem valor).', 'Assistente da CCT, etapa 2: aviso dos contratos marcados antes que não batem com a CCT, com botão para desmarcar.'] },
  { numero: '1.34.0', data: '25/11/2026', itens: ['Assistente da convenção coletiva, numa janela só e sem trocar de página: 1. Leitura (o que a IA leu) → 2. Contratos (marcados pela categoria, com o motivo) → 3. Impacto preliminar por contrato → 4. Auditoria (situação de cada contrato) → resumo final com repactuação e carteira atualizada.', 'Análises longas: ao fechar a janela, o andamento segue num selo no canto da tela (contrato da vez, tempo restante, ver e parar).', 'CCT: a função hospitalar/convencional do contrato é ligada ao piso correspondente.'] },
  { numero: '1.33.4', data: '25/11/2026', itens: ['Abrangência da CCT: contrato sem a sigla do estado no cadastro (ex.: “Município de Vila Velha”) usa o estado dos outros contratos da mesma cidade.', 'Ao salvar a abrangência, o documento passa a valer só para os contratos marcados (inclusive o contrato a que foi juntado, se desmarcado); dos desvinculados, saem da ficha os dados da CCT.'] },
  { numero: '1.33.3', data: '25/11/2026', itens: ['CCT: o cruzamento com os contratos usa todas as funções lidas (inclusive as citadas só dentro das atividades) — porteiro, ASG banheirista etc. deixam de aparecer como “não constam”.', 'CCT com várias tabelas por área (geral, industrial, petrolífera…): a IA usa a tabela que vale para órgãos públicos e informa qual; também informa a regra de reajuste do ano seguinte.'] },
  { numero: '1.33.2', data: '25/11/2026', itens: ['Leitura da CCT: a IA agrupa as funções por atividade (limpeza, portaria, recepção…), indica o piso vigente quando a tabela tem mais de um valor e explica as colunas; a janela mostra as atividades abrangidas, a lista completa de funções com piso e o piso de cada função coberta do contrato.'] },
  { numero: '1.33.1', data: '25/11/2026', itens: ['Abrangência da CCT: quando a base territorial é “todo o estado”, o app confere o estado de cada contrato — contratos de outro estado ficam de fora e os sem estado identificado ficam desmarcados para conferir.'] },
  { numero: '1.33.0', data: '25/11/2026', itens: ['Convenção coletiva: ao juntar (ou com “Ler a CCT com a IA”), a IA lê a categoria profissional, a base territorial e as funções com piso; a janela de abrangência já marca só os contratos da categoria, com o motivo ao lado (funções cobertas ou não).', 'Impacto da CCT na hora: estimativa preliminar com os postos e salários já cadastrados, nos cards, no painel e no relatório; ao salvar, a auditoria dos contratos marcados roda sozinha e refina pela planilha de custos.', 'Auditoria: confere se a CCT abrange cada função do contrato; funções de outra categoria ficam fora do cálculo.'] },
  { numero: '1.32.1', data: '25/11/2026', itens: ['Juntar documentos: convenção coletiva, ata de registro de preços e edital não criam mais contrato novo — vão como “só registrar o documento” e o app pede a abrangência (para quais contratos vale).', 'Definir abrangência: a opção “só este contrato” fica registrada e o aviso some.'] },
  { numero: '1.32.0', data: '25/11/2026', itens: ['Documento comum a vários contratos (convenção coletiva, ata de registro de preços, edital): na aba Documentos, “Definir abrangência” — vale para todos os contratos de um tomador ou para os escolhidos. A auditoria de cada contrato passa a ler o documento.', 'Convenção coletiva (CCT): a IA compara os salários da planilha com os pisos da CCT e estima o novo custo mensal e o valor da repactuação. Aparece no card de reajuste do contrato, na ficha, no painel (card “Repactuação pela CCT” e carteira atualizada), na leitura do período, no relatório (seção “Impacto da CCT nos custos”) e na planilha.'] },
  { numero: '1.31.5', data: '25/11/2026', itens: ['Leitura do período no Painel e no portal: a lista de contratos pendentes fica recolhida — aparece ao clicar em “Ver os N contrato(s)” e some em “Recolher”. No relatório impresso continua aberta.', 'Reajuste, repactuação, revisão e reequilíbrio aparecem como um só tema (previsto, já houve e quando, próximo) no quadro comparativo, na ficha e na planilha, sem informação repetida.'] },
  { numero: '1.31.4', data: '25/11/2026', itens: ['Relatório de auditoria: quadro comparativo cabe na página (os quatro temas de reajuste numa só coluna).', 'Explicação de “Contratos críticos” e legenda dos níveis de risco (alto, médio, baixo) abaixo de cada tabela com classificação de risco e no rodapé das páginas.', 'Todas as tabelas que citam contrato trazem também o nº real e o órgão/unidade (providências, oportunidades, obrigações, mão de obra, achados).', 'A IA da auditoria usa os mesmos critérios de nível de risco da legenda.', 'Leitura do período (painel, portal e relatório): abaixo de cada alerta, em letra menor, a lista dos contratos pendentes com o nº e o órgão/unidade.', 'Rodapé do relatório impresso não sobrepõe mais o texto e traz “Página X de Y”.'] },
  { numero: '1.31.3', data: '25/11/2026', itens: ['Correção: o Relatório de auditoria filtrado por tomador (ex.: Município de Vila Velha) só aplicava o filtro à seção da auditoria consultiva; sumário, carteira, obrigações, mão de obra, achados e cobertura documental traziam contratos de todos os tomadores. Agora todas as seções usam só os contratos escolhidos, e a capa indica o tomador.'] },
  { numero: '1.31.2', data: '25/11/2026', itens: ['Correção: depois de “Analisar de novo” (ou outra gravação) numa janela aberta a partir de uma lista, ao fechar e reabrir aparecia a versão antiga do registro — os dados estavam salvos, mas a lista não tinha sido atualizada. Agora a lista se atualiza ao fechar a janela e sempre abre a versão mais recente.'] },
  { numero: '1.31.1', data: '25/11/2026', itens: ['Auditoria consultiva passa a ler o CNPJ do órgão contratante e preenche o CNPJ tomador quando estiver vazio.', 'Valor mensal: quando o contrato só traz o valor global, o app calcula o mensal (global ÷ meses da vigência).'] },
  { numero: '1.31.0', data: '25/11/2026', itens: ['Conferência do cadastro (Painel → quadro da pasta do Drive): aponta contrato com CNPJ tomador de outra cidade, número de contrato repetido no mesmo tomador e dados diferentes do que a IA leu nos PDFs (início, término, valor mensal); botão “Revisar” para corrigir marcando o que aplicar.', 'Agrupamento por tomador: a cidade escrita no tomador vale mais que o CNPJ, e a raiz do CNPJ fica com a cidade da maioria dos contratos — um CNPJ errado não leva mais o contrato para o grupo de outra cidade.', 'Conferir com a pasta: lista também os contratos do tomador que estão no sistema mas não estão na pasta.', 'Menu do portal do cliente: mesma correção do fechamento ao arrastar o mouse para fora.'] },
  { numero: '1.30.4', data: '25/11/2026', itens: ['Correção: selecionar o texto de um campo (ex.: CNPJ) arrastando o mouse e soltar fora da janela fechava a janela de edição. Agora a janela só fecha se o clique começar no fundo escuro.'] },
  { numero: '1.30.3', data: '25/11/2026', itens: ['Documento pendente da vigência também identificado pelo cadastro (status e prazo, ex.: “data de publicação a confirmar”), mesmo em contratos ainda não analisados pela IA.'] },
  { numero: '1.30.2', data: '25/11/2026', itens: ['Lista de contratos: a coluna “Data fim/vigência” mostra quando o prazo depende de documento pendente de juntada e qual é (ex.: Ordem de Serviço, termo aditivo de prorrogação).'] },
  { numero: '1.30.1', data: '25/11/2026', itens: ['Relatório de auditoria: nova seção “Documentos pendentes de juntada”, com a lista por documento (ex.: Ordem de Serviço — contratos tais) e a tabela por contrato, incluindo os demais documentos apontados pela auditoria.'] },
  { numero: '1.30.0', data: '25/11/2026', itens: ['Vigência que depende de documento fora do sistema (ex.: “12 meses a contar da Ordem de Serviço”, contrato vencido sem aditivo de prorrogação): o card de Vigência, a ficha, a leitura do período, o relatório e a planilha dizem que o prazo depende de documento pendente de juntada e qual é o documento.', 'Corrigir vigência: ao informar só o início, o término é preenchido sozinho com o prazo do contrato (início + prazo − 1 dia).', 'Contrato sem término e com status “Vigente” passa a contar como vigente (e entra na carteira mensal), com o aviso “término a confirmar”.'] },
  { numero: '1.29.5', data: '25/11/2026', itens: ['Relatório de auditoria: clicar em Analisar já inicia a análise, sem confirmação.'] },
  { numero: '1.29.4', data: '25/11/2026', itens: ['Botão “Relatório” da empresa renomeado para “Relatório de auditoria”.', 'A Auditoria consultiva (IA) saiu do Painel e foi para dentro do Relatório de auditoria, acima do parecer: usa o seletor “Contratos da auditoria consultiva” da própria janela — escolha um grupo ou todos e clique em Analisar. O progresso aparece ali e volta a aparecer ao reabrir a janela.'] },
  { numero: '1.29.3', data: '25/11/2026', itens: ['Auditoria consultiva em lote: a tela se atualiza sozinha a cada contrato concluído (cards do painel, contador de analisados, tomadores), sem precisar recarregar a página. Não atualiza enquanto houver janela aberta ou campo em edição.'] },
  { numero: '1.29.2', data: '25/11/2026', itens: ['Contratos que só dizem o prazo (ex.: “12 meses a contar da assinatura”): o app calcula o término (início + prazo − 1 dia), e o contrato passa a contar como vigente e a entrar na carteira mensal.', 'A IA da auditoria agora lê também a data de assinatura e o prazo em meses; contratos analisados antes e ainda sem término voltam para a fila uma vez.'] },
  { numero: '1.29.1', data: '25/11/2026', itens: ['Juntar documentos: quando um PDF de contrato só “parece” com um contrato cadastrado (sem o mesmo número), ele vem marcado como ligação incerta e, por segurança, como contrato novo — a sugestão fica à vista para escolher só se tiver certeza.', 'Conferência automática ao terminar de juntar: verifica os vínculos e, se a pasta do Drive da empresa estiver informada, compara com ela; avisa na hora se algo ficou errado ou faltando.', 'Auditoria consultiva confere a consistência: se os PDFs forem de outro número ou de contratos diferentes, a ficha, o card do contrato, o relatório e a planilha mostram o alerta “documentos inconsistentes”.'] },
  { numero: '1.29.0', data: '25/11/2026', itens: ['As análises em lote (inclusive as da correção de vínculos) aparecem sempre no quadro “Auditoria consultiva (IA)” do painel, com barra de progresso e botão Parar.', 'Juntar documentos: o número do contrato escrito no PDF passa a mandar — um PDF do contrato nº X nunca mais é ligado, por semelhança de nome, a um contrato de nº Y; sem contrato com aquele número, a sugestão é criar um novo. Na revisão, aviso em destaque se você escolher um contrato de número diferente.', 'Conferência com a pasta: detecta PDFs de contrato ligados ao contrato errado e corrige em um clique — cria o contrato certo (ou usa o que já tem o número), leva junto postos, obrigações e aditivos que vieram do PDF, apaga as divergências indevidas e refaz a auditoria consultiva dos envolvidos.'] },
  { numero: '1.28.4', data: '25/11/2026', itens: ['Inventário documental: nova coluna “Juntado ao sistema em” (data e hora em que cada arquivo entrou no app), com os mais recentes no topo por padrão.', 'Empresa: no computador, as abas (Documentos, Aditivos, Remessas mensais, Portal, Relatórios…) quebram em duas linhas em vez de ficarem escondidas à direita.'] },
  { numero: '1.28.3', data: '25/11/2026', itens: ['A auditoria consultiva também preenche o tomador quando ele está vazio no cadastro.', 'Agrupamento por município mais preciso: secretarias e fundos entram no município também pela raiz do CNPJ do tomador e pelo nome da cidade na unidade, mesmo quando o nome do contratante não cita a cidade.'] },
  { numero: '1.28.2', data: '25/11/2026', itens: ['Auditoria consultiva e “Ler de novo”: passam a abrir também os PDFs que estão em pastas do Drive fora do app (ligados ao contrato pelo link), pela conta do app.', 'Painel da empresa: “Conferência com a pasta do Drive” — cole o link da pasta e veja quantos contratos há nela, quantos estão no sistema e quais faltam.'] },
  { numero: '1.28.1', data: '25/11/2026', itens: ['Ficha do contrato: o card de Vigência (início, término, dias restantes e prorrogação) substitui o indicador antigo, na mesma linha de Valor mensal, Postos e Completude.', 'Reajuste, repactuação, revisão e reequilíbrio num card só: se o contrato prevê, se já houve e quando, e a data do próximo reajuste (12 meses do último ou do início), com alerta quando o prazo já está aberto.'] },
  { numero: '1.28.0', data: '25/11/2026', itens: ['Auditoria consultiva (IA): a IA lê os PDFs de cada contrato (contrato, aditivos, apostilamentos, TR e planilhas) e monta a ficha individual — dados com cláusula e página, custos, faturamento, garantias, penalidades, rescisão, riscos alto/médio/baixo com providência e setor, oportunidades de repactuação e documentos que faltam. Em lote no painel da empresa ou um a um na ficha do contrato.', 'Ficha do contrato: card no topo com vigência (início, término, dias restantes, prorrogação) e se o contrato prevê e se houve reajuste, repactuação/apostilamento, revisão e reequilíbrio econômico-financeiro — com alerta quando passa de 12 meses sem reajuste. Pode ser corrigido à mão.', 'Relatório de auditoria: novas seções de auditoria consultiva (relatório geral, quadro comparativo e fichas individuais), com filtro por tomador; e planilha comparativa em Excel.', 'Contratos por tomador: prefeitura, secretarias e fundos do mesmo município passam a contar juntos (ex.: “Município de Vila Velha”).', 'Painel da empresa: “Conferência com a pasta” mostra PDFs juntados que não ficaram ligados a nenhum contrato.'] },
  { numero: '1.27.0', data: '25/11/2026', itens: ['Atendimento com mais de um cliente (ex.: casal, coproprietários, vários autores): em “Cliente e caso”, inclua outros clientes ou cadastre um novo na hora.', 'Contrato de honorários com todos os contratantes qualificados, responsabilidade solidária e uma assinatura para cada um.', 'Procuração: com mais de um cliente, escolha entre uma procuração conjunta (todos os outorgantes) ou uma procuração para cada cliente, em páginas separadas.', 'A IA qualifica todos os clientes como requerentes ou autores no requerimento e na petição; as demandas e o processo já nascem com todos os clientes.'] },
  { numero: '1.26.4', data: '18/11/2026', itens: ['Pastas do escritório no Drive compartilhadas automaticamente com cada membro da equipe (administrador ou equipe): os links dos documentos abrem com a própria conta Google de cada um, sem pedir acesso. Clientes não recebem acesso às pastas.', 'Documentos pessoais dos clientes passam a ficar na pasta “_Clientes (documentos pessoais)”.', 'Demanda administrativa: documentos do caso não aparecem mais repetidos.'] },
  { numero: '1.26.3', data: '18/11/2026', itens: ['Demanda administrativa: o quadro Documentos agora se divide em “Documentos pessoais” (do cadastro do cliente) e “Documentos do caso” (do atendimento), sempre atualizados — o que for juntado depois de abrir a demanda também aparece, com link para cada arquivo.'] },
  { numero: '1.26.2', data: '18/11/2026', itens: ['Requerimentos e petições: a IA recebe o endereço, o e-mail e o telefone do escritório cadastrados no sistema e os usa na qualificação e na assinatura; se ainda sobrar algum [COMPLETAR] desses dados, o app preenche sozinho.', 'Requerimento e petição inicial: mostra quando o texto foi redigido pela IA e a data da última edição, e destaca o texto novo ao terminar.'] },
  { numero: '1.26.1', data: '18/11/2026', itens: ['Relato e documentos: ao lado do botão aparece “Fatos organizados em [data e hora]”, e o quadro “Caso organizado pela IA” mostra a data e a hora da versão. Ao terminar, a tela desce até o resultado e o destaca.'] },
  { numero: '1.26.0', data: '18/11/2026', itens: ['Cadastro do cliente: nova área “Documentos pessoais” para juntar RG, CPF, CNH, comprovante de residência e certidões (PDF ou foto). Os arquivos vão para a pasta do cliente no Drive do escritório.', 'A IA lê os documentos e completa nome, CPF, RG e endereço nos campos vazios; se ler algo diferente do que já está no cadastro, mostra a sugestão com o botão “Usar”.', 'Os documentos pessoais aparecem também na ficha do cliente, com link para a pasta no Drive.'] },
  { numero: '1.25.2', data: '18/11/2026', itens: ['IA mais insistente: sem versão fixa, o app passa por todos os modelos Gemini disponíveis na chave (começando pelo último que funcionou) até um responder, sem perder tempo esperando o modelo ocupado; só depois de tentar todos espera e faz nova rodada.', 'Arquivos acima de 4 MB vão à IA pelo envio de arquivos do Gemini, mais estável para PDFs grandes.', 'Atendimentos › Relato e documentos: botão “Ler de novo com a IA” nos documentos que a IA não leu (e ícone para reler os demais).'] },
  { numero: '1.25.1', data: '17/11/2026', itens: ['Administrativo: o atendimento aceita mais de um órgão ou cartório (ex.: Prefeitura e Registro de Imóveis), com um requerimento redigido para cada órgão.', 'Concluir o atendimento abre uma demanda por órgão, ligadas entre si (“Procedimentos relacionados”). O número do protocolo fica pendente e é informado depois, em cada demanda, sem travar o restante do sistema.', 'Nova situação “Aguardando protocolo” e indicador correspondente no painel do Administrativo.'] },
  { numero: '1.25.0', data: '17/11/2026', itens: ['Contencioso: a visão geral passa a ter o card “Contencioso”, com as seções Judicial (como antes) e Administrativo.', 'Nova seção Administrativo: demandas extrajudiciais e administrativas (cartórios de notas, registro civil, registro de imóveis, prefeitura, INSS, Detran, fisco e órgãos públicos), com órgão, protocolo, situação, andamentos, prazos e exigências.', 'Atendimentos: ao abrir, escolha se o trabalho será judicial ou administrativo. O administrativo segue as mesmas etapas (cliente e caso, contrato, procuração, relato e documentos), terminando no requerimento redigido pela IA e no registro do protocolo, que cria a demanda.', 'Área do cliente: o cliente acompanha também as demandas administrativas.', 'Menu: Cadastros › Clientes passa para logo após a Visão geral.'] },
  { numero: '1.24.0', data: '17/11/2026', itens: ['Atendimentos: nova etapa “Procuração”, entre o contrato e o relato. Tipos ad judicia, ad extra (ad negotia) e ad judicia et extra, com ou sem poderes especiais — os do art. 105 do CPC e os do art. 661, § 1º, do Código Civil já vêm listados para marcar —, outorgados, finalidade e substabelecimento. O texto abre no editor para ajustes e sai impresso no papel timbrado.'] },
  { numero: '1.23.3', data: '16/11/2026', itens: ['Link direto da área do cliente: o endereço do app terminado em “?cliente” (usado no QR code da placa do escritório) abre já na tela de acesso do cliente.'] },
  { numero: '1.23.2', data: '13/11/2026', itens: ['Auditoria reorganizada em cartões: locais de acesso (escritório e cada empresa) → usuários → movimentações, com caminho para voltar e filtro de acessos/alterações.'] },
  { numero: '1.23.1', data: '13/11/2026', itens: ['Trilha de auditoria: passa a registrar as entradas (login) e o uso do app de todos os usuários, do escritório e dos clientes; filtros por tipo (acessos ou alterações) e por usuário; mostra até 1.000 registros.'] },
  { numero: '1.23.0', data: '13/11/2026', itens: ['Nova identidade da EFS Technology: o ícone do “E” de linhas de código aparece no login, no menu lateral, no “Sobre o App” (com o lema “Soluções digitais sob medida”), no rodapé do portal do cliente e no aviso de domínio não autorizado.'] },
  { numero: '1.22.4', data: '12/11/2026', itens: ['Listas resumidas com “+ N” (alertas da consultoria, próximos compromissos, tabelas do detalhe do contrato e plano de ação no portal) agora abrem com um clique em “ver todos” e fecham em “Recolher”.'] },
  { numero: '1.22.3', data: '12/11/2026', itens: ['Painel do escritório: a saudação passa a ser “Bom dia / Boa tarde / Boa noite, Dr. Nome” (ou Dra.); o quadro “Processos por área” vem antes de “Próximos compromissos”.'] },
  { numero: '1.22.2', data: '12/11/2026', itens: ['Área do cliente: botão “Início” no topo, para diretoria, gerente e funcionário. Quem tem acesso a várias empresas volta aos cartões de escolha; quem tem uma só volta à primeira tela do seu perfil.'] },
  { numero: '1.22.1', data: '12/11/2026', itens: ['Área do cliente: quem tem acesso a várias empresas volta a ver a abertura com todas elas e os cartões para escolher, mesmo depois de sair e entrar de novo ou de ganhar acesso a uma empresa nova.'] },
  { numero: '1.22.0', data: '12/11/2026', itens: ['Relatório da consultoria: “Gerar relatório” abre um editor tipo Word já com o conteúdo padrão (gráficos e tabelas protegidos); o advogado acrescenta texto, títulos, listas e observações, salva e imprime/salva em PDF.', 'Cada relatório salvo vai para a pasta da empresa no Drive do escritório (subpasta “Relatórios”) e fica no histórico com “Abrir e continuar editando”.'] },
  { numero: '1.21.3', data: '12/11/2026', itens: ['Listas de pessoas com acesso (escritório e equipe do gerente): quando a pessoa ainda não informou o nome, aparece só o e-mail e o WhatsApp — nunca o nome da empresa.'] },
  { numero: '1.21.2', data: '12/11/2026', itens: ['Portal › Fale com o escritório: sem o nome do advogado e a OAB.'] },
  { numero: '1.21.1', data: '12/11/2026', itens: ['Empresa: o logo passa a ser escolhido dentro de “Empresa” (edição), com prévia; “Ver como a empresa” fica só na aba Acessos ao portal.'] },
  { numero: '1.21.0', data: '12/11/2026', itens: ['A página Gestão do App (sistema, usuários do escritório, log, conexão do Drive e chave de IA) passa a ser exclusiva do desenvolvedor (EFS Technology). Os demais administradores continuam cuidando dos acessos de clientes nas empresas.'] },
  { numero: '1.20.5', data: '12/11/2026', itens: ['Portal da empresa › Acessos: a coluna “Pessoa” mostra “Nome (e-mail / telefone)” de cada usuário autorizado, com o WhatsApp clicável. Nome completo e WhatsApp podem ser informados no convite (pelo escritório ou no pedido do gerente) e a própria pessoa completa ou corrige em “Meus dados”.'] },
  { numero: '1.20.4', data: '12/11/2026', itens: ['Portal da empresa › Acessos: cada pessoa aparece uma vez, pelo e-mail e pelo nome que ela mesma informou (não mais o nome da empresa), com o perfil nesta empresa e a linha “Também acessa” para as outras empresas dela.', 'Servidor: registros repetidos do mesmo e-mail são juntados automaticamente.'] },
  { numero: '1.20.3', data: '12/11/2026', itens: ['Crédito do desenvolvedor (EFS Technology, WhatsApp e e-mail) no login, no menu, em “Sobre o App” e no portal do cliente.', 'Proteção: o app só roda nos endereços autorizados; uma cópia publicada em outro domínio mostra o aviso de cópia não autorizada. Aviso de direitos autorais no código.'] },
  { numero: '1.20.2', data: '12/11/2026', itens: ['Portal: quem tem acesso a várias empresas vê uma abertura própria — o cartão percorre os logos das empresas, acendendo um ponto para cada uma, e termina na tela de escolha.'] },
  { numero: '1.20.1', data: '12/11/2026', itens: ['Portal: quem tem perfil mais alto pode atuar num perfil abaixo (Diretoria → Gerente ou Funcionário; Gerente → Funcionário), pelo menu em “Atuar como”. Uma faixa avisa o perfil em uso e tem “Voltar ao meu perfil”.'] },
  { numero: '1.20.0', data: '12/11/2026', itens: ['Portal da empresa com 3 perfis: Funcionário (contratos, pendências atribuídas e remessa), Gerente/Administrador (contratos, plano de ação, revisa e envia a remessa, pede acessos de funcionários) e Diretoria (painel com carteira, receita, custos, margem, vigências e riscos; PDF executivo e Excel).', 'O servidor entrega a cada perfil só os dados que ele pode ver.', 'Empresa › aba “Portal da empresa”: acessos com perfil, reenviar convite, zerar senha, remover, aprovar pedidos do gerente e escolher quais achados publicar.', 'Remessa: o funcionário envia ao gerente, que revisa e envia ao escritório (sem gerente, vai direto).', 'Pré-visualização do portal com seletor de perfil.'] },
  { numero: '1.19.0', data: '12/11/2026', itens: ['Portal: o mesmo e-mail pode ter acesso a várias empresas. Ao entrar, o usuário vê os cards das empresas (contratos, ações em aberto e situação da remessa) e escolhe em qual vai trabalhar; o menu ganhou “Trocar de empresa”.', 'Habilitar o portal de uma segunda empresa para um e-mail já cadastrado agora soma o acesso, em vez de substituir.'] },
  { numero: '1.18.2', data: '12/11/2026', itens: ['Portal: o cartão de conexão (escritório × empresa) aparece em todo login e toda vez que o app é aberto, no lugar da abertura padrão.'] },
  { numero: '1.18.1', data: '12/11/2026', itens: ['Portal: botão do menu e painel lateral passam para o lado esquerdo; no topo do painel, a empresa e, abaixo, o nome do usuário, e-mail, cidade, data e hora do acesso.', '“Meus dados”: cada funcionário da empresa preenche os próprios dados (nome completo, cargo, telefone e endereço); o cadastro da empresa continua com o escritório.'] },
  { numero: '1.18.0', data: '12/11/2026', itens: ['Portal do cliente: senha própria. No 1º acesso, depois de confirmar o código do e-mail, a pessoa cria a senha; nos próximos, entra com e-mail e senha (com “Esqueci minha senha”). 5 tentativas erradas bloqueiam por 15 minutos.', 'Portal: menu do usuário (toque nas iniciais, no topo) com empresa, atalhos (Consultoria, Remessa mensal com prazo/situação, relatório), Meu perfil, Alterar senha, instalar o app, falar com o escritório e Sair.', 'Gestão › Usuários: mostra se o cliente já criou senha e tem o botão “Zerar senha”.'] },
  { numero: '1.17.3', data: '12/11/2026', itens: ['Habilitar portal: o botão mostra “Enviando convite…” girando enquanto envia e, no fim, uma janela confirma para quais e-mails o convite foi e como o cliente entra.'] },
  { numero: '1.17.2', data: '12/11/2026', itens: ['Portal da empresa: vários e-mails de acesso (separados por vírgula); “Habilitar portal” convida cada um e, depois, só os e-mails novos.'] },
  { numero: '1.17.1', data: '12/11/2026', itens: ['Empresas: o portal passa a ser da própria empresa. No cadastro, “E-mail de acesso ao portal” substitui a escolha entre clientes dos processos; o app cria o cliente pessoa jurídica com os dados da empresa.', 'Página da empresa: botões “Habilitar portal” (envia o convite; depois mostra “Portal habilitado”) e “Ver como a empresa”.', 'Portal de empresa sem processos judiciais abre direto na Consultoria.'] },
  { numero: '1.17.0', data: '12/11/2026', itens: ['Remessa mensal: no portal, a empresa informa por contrato o faturado, o recebido, os postos ocupados, faltas e ocorrências, e anexa os documentos do mês (folha, benefícios, FGTS/INSS, notas, recebimentos, ponto, aditivos/apólices).', 'Tudo o que a empresa envia entra na fila “Remessas mensais” do escritório e só alimenta os dados gerais quando aprovado: divergências automáticas (faturado × contrato, recebido × faturado, postos, documentos obrigatórios) viram achados; números vão para Financeiro e Mão de obra; arquivos para Documentos.', 'Aba “Remessas mensais” em cada empresa, indicador na Visão geral e prazo mensal configurável no cadastro da empresa.', 'Portal: abertura com o cartão de conexão (brasão × logo da empresa). Botão “Logo” na página da empresa.'] },
  { numero: '1.16.2', data: '11/11/2026', itens: ['Páginas do menu (áreas do Judicial, Agenda, Empresas, Achados, Clientes…) ganharam o botão “Visão geral” no topo; ao voltar, a visão geral abre no card da seção de onde você veio (Judicial ou Consultoria).'] },
  { numero: '1.16.1', data: '11/11/2026', itens: ['Visão geral: as abas Judicial e Consultoria viraram dois cards com resumo (processos e compromissos; empresas e achados de risco alto); o card escolhido fica destacado.'] },
  { numero: '1.16.0', data: '11/11/2026', itens: ['Visão geral separada em duas abas, Judicial e Consultoria; o app lembra a última aba aberta.', 'Judicial: processos em andamento, compromissos em 7 dias, intimações novas do DJEN, próximos compromissos, processos por área e últimas movimentações.', 'Consultoria: empresas, contratos auditados, contratos vencendo em 90 dias (com a lista), achados de risco alto e alertas.'] },
  { numero: '1.15.0', data: '11/11/2026', itens: ['Judicial: cada área (e “Todos os processos”) tem os cards “Pessoas físicas” e “Pessoas jurídicas”; tocar num card mostra só os processos daquele tipo, com as relações do escritório e em parceria. O tipo vem do cadastro do cliente (ou do CNPJ).', 'Card “Cliente a definir” aparece quando há processos sem cliente vinculado.'] },
  { numero: '1.14.3', data: '11/11/2026', itens: ['Judicial: botão “Alterar representação” nas relações de processos do escritório e em parceria, para corrigir em lote se o processo é próprio ou em parceria (e com quem).', 'Ficha do processo: campo “Representação” para trocar entre próprio e os parceiros.'] },
  { numero: '1.14.2', data: '11/11/2026', itens: ['Processos encontrados pela OAB: a tabela rola dentro da janela, com a barra de rolagem lateral sempre visível embaixo e o cabeçalho fixo no topo.'] },
  { numero: '1.14.1', data: '11/11/2026', itens: ['Processos encontrados pela OAB: nova coluna “Representação” para indicar se o processo é próprio ou em parceria (com parceiro já cadastrado ou com o advogado intimado junto, que passa a ser parceiro). Quando um parceiro cadastrado aparece na intimação, a opção já vem marcada.'] },
  { numero: '1.14.0', data: '11/11/2026', itens: ['Judicial: processos em parceria com outros advogados/escritórios ficam numa relação própria, abaixo dos processos do escritório, em cada área e em “Todos os processos”.', 'Botão “Parceiros”: lista os advogados intimados junto com os nossos (na mesma parte) para marcar quem é parceiro, com o nome do escritório; também dá para incluir pela OAB.', 'Ficha do processo: etiqueta “Em parceria com …” e a opção “não é parceria” para casos isolados.'] },
  { numero: '1.13.8', data: '11/11/2026', itens: ['Painel da empresa: “+ outros” em Contratos por tomador expande e recolhe a lista.', 'Achados em aberto: tocar num risco ou numa área abre a página de achados já filtrada para resolver.', 'Vencimentos: tocar num mês (gráfico ou tabela) lista os contratos que vencem nele; “Ver todos” mostra os 12 meses, e cada contrato abre a ficha.'] },
  { numero: '1.13.7', data: '11/11/2026', itens: ['Visão geral: o quadro “Últimas movimentações” passou a ser o último da página.'] },
  { numero: '1.13.6', data: '11/11/2026', itens: ['Ficha do contrato: o quadro “postos contratados” mostra o salário-base × quantidade de cada posto e a linha “Total mensal” com o total de postos, de salários-base e do custo previsto.'] },
  { numero: '1.13.5', data: '11/11/2026', itens: ['Ficha do contrato: ao abrir um item (posto, linha mensal do DP, obrigação, achado, documento, custo superveniente) ou “Editar contrato”, a janela tem o botão “Voltar”, que retorna à ficha do contrato; salvar ou excluir também retornam à ficha.'] },
  { numero: '1.13.4', data: '11/11/2026', itens: ['Ficha do contrato: Mão de obra separada em dois quadros — “postos contratados” e “custo mês a mês (Departamento Pessoal)”, este com competência, postos contratados, empregados na folha, folha bruta, benefícios, férias, salários previstos e divergência, em ordem de mês. Corrigido: a coluna de custo apurado (folha bruta) não recebe mais, por engano, o valor dos benefícios nos meses em que o relatório da folha não traz o bruto — basta juntar de novo a planilha da folha para corrigir os meses já importados.'] },
  { numero: '1.13.3', data: '11/11/2026', itens: ['Juntada de várias planilhas: terminada a última conferência, a tela se encerra. Se você sair de uma conferência para outra janela (ex.: abrir um contrato) ou começar nova juntada, as conferências pendentes da juntada anterior não reaparecem depois.'] },
  { numero: '1.13.2', data: '11/11/2026', itens: ['Relatórios do DP juntados na mesma leva: cada planilha passa a aproveitar os vínculos departamento → contrato criados pela anterior (ex.: férias usa o nº de contrato lido no vale-transporte).'] },
  { numero: '1.13.1', data: '11/11/2026', itens: ['Relatórios do DP: o contrato de cada departamento também é identificado pelo nº do contrato que a própria planilha traz (ex.: tabela do consolidado do vale-transporte) e pelos nº guardados na importação da folha. Departamento com nº de contrato não cadastrado no app aparece com o nº indicado.'] },
  { numero: '1.13.0', data: '11/11/2026', itens: ['RELATÓRIOS DO DP: além da folha de pagamento, o app reconhece os relatórios de vale-alimentação, cesta básica, vale-transporte e férias. Os departamentos são ligados aos contratos pelos vínculos da folha. Em Mão de obra, a linha do DP de cada competência recebe Benefícios (VA + cesta + VT), Encargos/provisões (férias pagas), Benefícios comprovados? e divergência quando há empregados da folha sem vale-alimentação; a evidência detalha cada benefício. Em Obrigações, as de benefícios e de férias já cadastradas recebem o verificado, o valor realizado e o status. Os demais dados das planilhas são ignorados.'] },
  { numero: '1.12.2', data: '11/11/2026', itens: ['Ao juntar várias planilhas de uma vez, cada uma é tratada por vez (a conferência da folha do DP não é mais atropelada pelas seguintes) e as não reconhecidas aparecem num único aviso, com os nomes dos arquivos.'] },
  { numero: '1.12.1', data: '11/11/2026', itens: ['FOLHA DE PAGAMENTO (DP): ao juntar na empresa o “Relatório da Folha de Pagamento” do Departamento Pessoal, o app liga cada departamento ao contrato pelo nº (abas antigas, sem nº, pelo código do departamento) e preenche os campos que a auditoria já tem. Em Mão de obra, uma linha por competência com alocados na folha × postos contratados, folha bruta × custo previsto, CCT, divergências (postos vagos, saldo a pagar, pagamento após o 5º dia útil) e evidência. Em Obrigações, a execução com os postos recebe o verificado, a quantidade realizada e o status; o pagamento dos salários recebe previsto (líquido) × realizado (pago), desvios e status. Importar de novo atualiza sem duplicar.'] },
  { numero: '1.11.0', data: '11/11/2026', itens: ['CUSTOS SUPERVENIENTES por contrato: na ficha do contrato, “Juntar notas fiscais” (PDF com várias notas, mesmo escaneadas; fotos; XML da NF-e) com natureza do pedido (reembolso, reequilíbrio, repactuação), justificativa e situação (em análise, apresentado, deferido, pago)', 'A IA separa as notas do PDF e lê de cada uma só o essencial — número, data, emitente, valor total e a anotação à mão — e sugere o contrato pela anotação/local; uma tela de conferência permite marcar as notas e ajustar o contrato de cada uma', 'Conferências automáticas: duplicidade, mesmo emitente/data/valor, emissão fora da vigência, destinatário com CNPJ diferente da contratada, sem justificativa', 'Relatório de auditoria do contrato (papel timbrado): identificação, documentação, mão de obra, achados, obrigações, custos supervenientes com quantidade de documentos e valor total por natureza e situação, parecer e assinatura — e anexo com a cópia de cada nota (as páginas exatas)', 'Nova aba “Custos supervenientes” na empresa'] },
  { numero: '1.10.2', data: '11/11/2026', itens: ['PDF compilado (ex.: aditivo + contrato original + termo de referência + anexos no mesmo arquivo): a IA lista cada peça com as páginas, e na ficha do contrato o lápis ao lado do arquivo permite marcar o que ele contém', 'A legenda da documentação passa a reconhecer o contrato principal dentro do compilado e lembra de concluir o achado correspondente', 'Documento do inventário sem arquivo: botão para escolher o PDF e anexá-lo ao Drive ali mesmo', 'Peças marcadas no compilado contam como arquivo: o aditivo do inventário deixa de aparecer “sem arquivo” quando está dentro do PDF; e o achado do contrato-base pode ser concluído com um clique, com a evidência (arquivo e páginas) já escrita'] },
  { numero: '1.10.1', data: '11/11/2026', itens: ['Juntar documentos (empresas, processos e atendimentos): o arquivo é guardado no Drive primeiro e lido pela IA em seguida — se a IA demorar ou estiver ocupada, o arquivo não se perde e aparece o botão “Ler de novo com a IA”', 'A IA desiste com aviso claro antes de estourar o tempo (em vez de “o servidor demorou demais”)', 'Tabelas da consultoria (contratos, obrigações, mão de obra, achados…) sempre em ordem pelo código (JSP-001, JSP-002…); clicar no título da coluna continua reordenando', 'Ficha do contrato: botões para abrir no Drive o contrato, os aditivos e os demais arquivos juntados (ou “Juntar o contrato”, se ainda não houver), com uma legenda do que falta (ex.: “Falta o contrato principal — só há termo aditivo”)', 'Documento do inventário sem arquivo: botão para escolher o PDF e anexá-lo ao Drive ali mesmo, ficando disponível para abrir na ficha do contrato'] },
  { numero: '1.10.0', data: '10/11/2026', itens: ['Link de consulta para os clientes (…/#/consulta), para o Instagram, Linktree e WhatsApp: o cliente informa CPF/CNPJ, telefone ou e-mail do cadastro, recebe um código no e-mail cadastrado e vê só os próprios processos — sem precisar de conta Google nem de liberação manual', 'Link pronto para copiar em Gestão do App › Sistema', 'Celular: os botões do topo das telas quebram a linha em vez de passar da largura da tela (sem precisar arrastar para o lado)'] },
  { numero: '1.9.0', data: '10/11/2026', itens: ['Nova seção ATENDIMENTOS (Judicial › Atendimentos, ou “Novo atendimento” no cadastro do cliente): do primeiro contato ao ajuizamento, em 4 etapas', 'Contrato de honorários: modelo padrão completo (objeto, honorários fixos, de êxito ou mistos com valor por extenso, sucumbência, despesas, revogação, título executivo, LGPD, foro, assinaturas) gerado com a qualificação do cliente e do advogado, editável e impresso em papel timbrado', 'Relato e documentos: relato livre + documentos no Drive do escritório; a IA resume o que cada documento prova e organiza o caso (fatos em ordem, parte contrária, ação sugerida, competência, fundamentos, pedidos, documentos a pedir, perguntas ao cliente e riscos)', 'Petição inicial redigida pela IA com base nos fatos revisados, sem jurisprudência inventada (marca [INSERIR PRECEDENTE] e [COMPLETAR]); editor no app e impressão em papel timbrado', 'Registrar ajuizamento: informe o número e o processo é criado já vinculado ao cliente, com os documentos', 'Cadastro do cliente com nacionalidade, estado civil, profissão, RG e representante legal (para a qualificação)', 'Achados de auditoria: painel próprio (clique no cartão da Visão geral ou no menu) com o que cada achado significa — critério, causa, risco, contrato, valor e o que fazer — e ações para resolver: em andamento, responsável e prazo, concluir com evidência', 'Cabeçalhos com o nome curto do escritório (a legenda já diz “Advocacia e Consultoria Jurídica”) e OAB no formato “OAB/PB 33.255”', 'Botão Voltar também no celular'] },
  { numero: '1.8.2', data: '10/11/2026', itens: ['Corrigida a duplicação de processos: a lista de processos encontrados pela OAB passava do limite de 50 mil caracteres por célula da planilha e não era gravada no servidor — agora registros grandes são gravados em partes; o cadastro nunca cria um processo com número já existente; duplicados existentes são unificados sozinhos (movimentações, prazos, partes e arquivos)', 'Decisões, sentenças, acórdãos e despachos publicados mostram só a PARTE DISPOSITIVA; a íntegra fica em “ler inteiro teor” (também no portal do cliente)', 'Intimações com texto longo agora são guardadas inteiras (antes eram cortadas em 6 mil caracteres, perdendo o dispositivo) — a próxima consulta completa os textos antigos', 'Cartão Partes no topo do processo, antes das movimentações', 'Botão Voltar nas páginas de detalhe', 'Advogado responsável aparece com o nome (não só o nº da OAB)', 'Revisão dos processos encontrados pela OAB: nenhum vem marcado — você marca os que o escritório acompanha, e o botão mostra quantos serão cadastrados (“Cadastrar 3 de 34”)', 'Processos cadastrados pela OAB: lista para desfazer em lote — devolver para a revisão ou remover e ignorar', 'Dados do processo logo abaixo das Partes, antes das movimentações', 'Textos longos: botão “▲ recolher” depois de ler tudo', 'Valor das causas: o cartão mostra em quantos processos há valor e abre uma tela para informar os demais (DJEN e DataJud não trazem esse dado); “50.000” passa a ser lido como cinquenta mil', 'Partes: nomes limpos (sem “1.” e com o papel — agravante, agravado… — à parte) e sem os advogados do escritório listados como parte', 'Botão “é o cliente” em cada parte: troca o cliente do processo com um clique (acerta polo e parte contrária; o cliente criado por engano sai do cadastro) — e o cartão Partes passa a refletir o cliente escolhido em Editar', 'Impressão da relação de processos (ícone ao lado do filtro de situação): todos ou por área, respeitando filtro e busca — cabeçalho com brasão, dados do escritório, indicadores, agrupamento por área, paginação e aviso de sigilo; pronto para imprimir ou salvar em PDF', 'Cadastro de cliente: ao digitar um CNPJ válido, os dados da Receita entram sozinhos (razão social, endereço, telefone, e-mail)', 'E-mail do cliente direto na página do processo: informar/alterar, ligar o aviso automático de andamento e convidar para o portal'] },
  { numero: '1.8.1', data: '10/11/2026', itens: ['Cadastro de advogado só com o número da OAB e a seccional: o nome vem do próprio DJEN na primeira consulta', 'Ao cadastrar uma OAB, a busca começa na hora e traz todo o histórico de intimações do advogado no DJEN (depois, só as novas)', 'Consulta ao DJEN mais robusta: quando a API responde “sistema muito ocupado”, o app espera e tenta de novo, respeitando o limite de consultas por minuto', 'Consulta testada com a OAB real: a API do DJEN às vezes falha em páginas com registros defeituosos (“sistema muito ocupado”) — o app agora tenta de novo e, se preciso, lê a página em partes e pula só o trecho defeituoso', 'Cliente: vinculado sozinho quando uma parte já é cliente cadastrado; nos demais casos, a revisão mostra as partes de cada processo para escolher o cliente (com sugestão quando as intimações dão sinal claro) — testes com os processos reais mostraram que o lado do escritório não dá para deduzir com segurança só pelo DJEN'] },
  { numero: '1.8.0', data: '10/11/2026', itens: ['Partes em campos próprios: polo ativo e polo passivo, cada parte com seus advogados (OAB/UF) e o selo “escritório” nos advogados da casa', 'Cliente automático: a parte do lado em que atua o advogado do escritório vira o cliente — vinculada se já existir, criada se não existir', 'Na revisão dos processos encontrados pela OAB, a coluna “Cliente do escritório” mostra o lado detectado e permite corrigir', 'Processos já cadastrados sem cliente recebem partes e cliente a cada nova intimação'] },
  { numero: '1.7.0', data: '10/11/2026', itens: ['Cadastro dos advogados do escritório (nome, OAB, UF) em Gestão do App › Sistema', 'Consulta automática diária às intimações do DJEN (API pública do CNJ) em nome desses advogados: cada intimação é lançada no processo, com o texto publicado', 'Processos com intimação ainda não cadastrados aparecem para revisar e cadastrar com um clique (com os andamentos do DataJud) ou ignorar'] },
  { numero: '1.6.0', data: '10/11/2026', itens: ['A IA lê as PEÇAS PRINCIPAIS dos autos (inicial, contestação, réplica, saneador, audiência de instrução, alegações finais, sentença, recursos, contrarrazões, decisões monocráticas e acórdãos, cumprimento de sentença e impugnação, alvará, termo de compromisso/guarda e certidão de trânsito), identificadas pelo índice do PDF ou pelo rodapé do PJe', 'Cada peça principal vira movimentação com data e resumo do que pede ou decide', 'Trânsito em julgado da fase de conhecimento: detectado nos arquivos, no DataJud e na sincronização diária, com selo no processo e no portal do cliente'] },
  { numero: '1.5.0', data: '10/11/2026', itens: ['Leitura leve dos PDFs, igual ao app Meus Concursos: o arquivo completo vai para o Drive, mas a IA recebe só o texto das primeiras e últimas páginas (ou imagens leves, se o PDF for digitalizado) — gasta uma fração da cota do Gemini', 'Tempo-limite nas chamadas à IA: nenhum botão fica preso em “Testando…” ou “Processando…”'] },
  { numero: '1.4.1', data: '10/11/2026', itens: ['IA mais resistente à cota gratuita: se o modelo escolhido estourar o limite (comum com PDFs grandes), o app tenta automaticamente outros modelos do Gemini, cada um com cota própria', 'Botão “Ler de novo com a IA” na revisão do processo, sem precisar enviar o arquivo outra vez', 'Mensagem clara do motivo quando a IA não consegue ler'] },
  { numero: '1.4.0', data: '10/11/2026', itens: ['Cadastrar processos pelos arquivos: arraste petições, decisões, atas ou a cópia dos autos — a IA preenche o cadastro (número, partes, cliente, vara, classe, valor, fase), lança movimentações, audiências e prazos, e você confere antes de salvar', 'Arquivos guardados no Drive do escritório em Judicial (processos) › Área › Processo; a pasta acompanha a área se o processo for reclassificado', 'Vários processos de uma vez, separados pelo número CNJ', 'Cartão “Arquivos” e botão “Juntar arquivos” no processo'] },
  { numero: '1.3.1', data: '09/11/2026', itens: ['Escolha automática do modelo do Gemini, igual ao app Meus Concursos: usa o “flash” mais novo disponível para a chave, guarda por 7 dias e troca sozinho se o Google aposentar o modelo', 'Novas tentativas automáticas quando o Gemini está ocupado (limite por minuto)'] },
  { numero: '1.3.0', data: '09/11/2026', itens: ['Conexão com o escritório (como a repartição no Custódia Digital): o administrador conecta uma vez a conta Google do escritório e todos os usuários habilitados já entram conectados', 'Documentos juntados vão para o Google Drive da conta do escritório e a IA usa a chave do escritório — todo o código continua na conta da efstech', 'A equipe só começa a usar o app depois que o escritório estiver conectado'] },
  { numero: '1.2.0', data: '09/11/2026', itens: ['Cadastro de empresa pelo CNPJ com dados públicos da Receita Federal (razão social, atividade, situação, endereço, sócios)', 'Cadastro de empresa pelos documentos: a IA identifica a contratada nos contratos, o app consulta a Receita e cria a empresa já com os arquivos', 'Consulta de CNPJ também no cadastro de clientes pessoa jurídica'] },
  { numero: '1.1.0', data: '09/11/2026', itens: ['“Juntar documentos”: arraste a pasta com contratos, aditivos e planilha — o app guarda no Drive, lê os PDFs com IA (Gemini), liga cada arquivo ao contrato e sugere o preenchimento, com revisão antes de aplicar', 'Divergências entre cadastro e documento viram achados de auditoria', 'Postos e obrigações extraídos do contrato entram em Mão de obra e Obrigações', 'Configuração da chave do Gemini em Gestão do App › Sistema'] },
  { numero: '1.0.0', data: '09/11/2026', itens: ['Lançamento: seção Judicial (Cível, Penal, Administrativo, Previdenciário e Trabalhista) com movimentações, agenda e sincronização com o DataJud/CNJ', 'Portal do cliente com acesso próprio e restrito', 'Consultoria Jurídica: cadastro de empresas, auditoria de contratos em 10 abas espelhando a planilha, importação/exportação Excel, painel de indicadores e relatório de auditoria', 'Login com Google + código por e-mail + autorização do administrador', 'Gestão do App: informações, usuários, sistema e trilha de auditoria'] }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = (p = '') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const norm = s => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- números, moeda, datas ---------- */
function num(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number') return isFinite(v) ? v : null;
  let s = String(v).replace(/R\$|\s/g, '');
  if (!/^-?[\d.,]+$/.test(s)) return null;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); // 50.000 = cinquenta mil
  else if ((s.match(/\./g) || []).length > 1) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return isFinite(n) ? n : null;
}
const isNum = v => num(v) !== null;
const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const BRL0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const NUM = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const fmtMoney = v => (num(v) === null ? (v ?? '') : BRL.format(num(v)));
const fmtMoneyShort = v => {
  const n = num(v); if (n === null) return '—';
  const a = Math.abs(n);
  if (a >= 1e6) return 'R$ ' + NUM.format(+(n / 1e6).toFixed(2)) + ' mi';
  if (a >= 1e3) return 'R$ ' + NUM.format(+(n / 1e3).toFixed(1)) + ' mil';
  return BRL0.format(n);
};
const fmtNum = v => (num(v) === null ? (v ?? '') : NUM.format(num(v)));
const fmtPct = v => (v === null || !isFinite(v) ? '—' : NUM.format(+(v * 100).toFixed(1)) + '%');

function parseDate(v) {
  if (v === null || v === undefined || v === '') return null;
  if (v instanceof Date && !isNaN(v)) return v.toISOString().slice(0, 10);
  if (typeof v === 'number' && v > 20000 && v < 80000) { // serial do Excel
    const d = new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 864e5);
    return d.toISOString().slice(0, 10);
  }
  const s = String(v).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/);
  if (m) {
    let y = +m[3]; if (y < 100) y += 2000;
    const mo = +m[2], d = +m[1];
    if (mo >= 1 && mo <= 12 && d >= 1 && d <= 31) return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }
  return null;
}
const isISO = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '');
const fmtDate = v => { if (!v) return ''; const iso = isISO(v) ? v : parseDate(v); if (!iso) return String(v); const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; };
const fmtDateTime = v => { if (!v) return ''; const d = new Date(v); if (isNaN(d)) return fmtDate(v); return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
const todayISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
const daysUntil = iso => { if (!isISO(iso)) return null; return Math.round((new Date(iso + 'T12:00:00') - new Date(todayISO() + 'T12:00:00')) / 864e5); };
// competência -> 'AAAA-MM'
function parseComp(v) {
  if (v === null || v === undefined || v === '') return null;
  if (typeof v === 'number' && v > 20000) { const iso = parseDate(v); return iso.slice(0, 7); }
  const s = String(v).trim();
  let m = s.match(/^(\d{1,2})[\/.-](\d{4})$/); if (m && +m[1] >= 1 && +m[1] <= 12) return `${m[2]}-${String(+m[1]).padStart(2, '0')}`;
  m = s.match(/^(\d{4})-(\d{2})/); if (m) return `${m[1]}-${m[2]}`;
  const iso = parseDate(s); return iso ? iso.slice(0, 7) : null;
}
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const fmtComp = v => { const c = /^\d{4}-\d{2}$/.test(v || '') ? v : parseComp(v); if (!c) return v ?? ''; const [y, m] = c.split('-'); return `${m}/${y}`; };
const fmtCompShort = c => { const [y, m] = c.split('-'); return `${MESES[+m - 1]}/${y.slice(2)}`; };

/* valores "não identificados" (lacunas documentais) */
const isGap = v => typeof v === 'string' && /^n[ãa]o (identificad|informad|localizad|apresentad|comprovad)/i.test(v.trim());

/* ---------- validações ---------- */
const onlyDigits = s => String(s || '').replace(/\D/g, '');
function validCPF(v) {
  const c = onlyDigits(v); if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  for (let t = 9; t < 11; t++) { let s = 0; for (let i = 0; i < t; i++) s += +c[i] * (t + 1 - i); if (((s * 10) % 11) % 10 !== +c[t]) return false; }
  return true;
}
function validCNPJ(v) {
  const c = onlyDigits(v); if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
  const calc = n => { let s = 0, p = n - 7; for (let i = 0; i < n; i++) { s += +c[i] * p--; if (p < 2) p = 9; } const r = s % 11; return r < 2 ? 0 : 11 - r; };
  return calc(12) === +c[12] && calc(13) === +c[13];
}
const fmtDoc = v => { const c = onlyDigits(v); if (c.length === 11) return c.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4'); if (c.length === 14) return c.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5'); return v || ''; };
/* Número único CNJ: NNNNNNN-DD.AAAA.J.TR.OOOO */
function cnjParts(v) {
  const d = onlyDigits(v); if (d.length !== 20) return null;
  return { n: d.slice(0, 7), dv: d.slice(7, 9), ano: d.slice(9, 13), j: d.slice(13, 14), tr: d.slice(14, 16), o: d.slice(16, 20), digits: d };
}
const fmtCNJ = v => { const p = cnjParts(v); return p ? `${p.n}-${p.dv}.${p.ano}.${p.j}.${p.tr}.${p.o}` : (v || ''); };
function validCNJ(v) {
  const p = cnjParts(v); if (!p) return false;
  const base = p.n + p.ano + p.j + p.tr + p.o + '00';
  let r = 0; for (const ch of base) r = (r * 10 + +ch) % 97;
  return String(98 - r).padStart(2, '0') === p.dv;
}
const UF_TR = ['', 'ac', 'al', 'ap', 'am', 'ba', 'ce', 'dft', 'es', 'go', 'ma', 'mt', 'ms', 'mg', 'pa', 'pb', 'pr', 'pe', 'pi', 'rj', 'rn', 'rs', 'ro', 'rr', 'sc', 'se', 'sp', 'to'];
function tribunalAlias(v) {
  const p = cnjParts(v); if (!p) return null; const tr = +p.tr;
  switch (p.j) {
    case '8': return tr === 7 ? 'tjdft' : (UF_TR[tr] ? 'tj' + UF_TR[tr] : null);
    case '5': return tr === 0 ? 'tst' : 'trt' + tr;
    case '4': return tr ? 'trf' + tr : null;
    case '6': return tr === 0 ? 'tse' : (UF_TR[tr] ? 'tre-' + (tr === 7 ? 'df' : UF_TR[tr]) : null);
    case '3': return 'stj';
    case '7': return 'stm';
    case '9': return ({ 13: 'tjmmg', 21: 'tjmrs', 26: 'tjmsp' })[tr] || null;
  }
  return null;
}
const tribunalNome = a => a ? a.toUpperCase().replace('TRE-', 'TRE-') : '';

/* ---------- IndexedDB (cache local) ---------- */
const kv = {
  _db: null,
  open() {
    if (this._db) return Promise.resolve(this._db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('amorim-firmo', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => { this._db = r.result; res(this._db); };
      r.onerror = () => rej(r.error);
    });
  },
  async get(k) { try { const db = await this.open(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(undefined); }); } catch { return undefined; } },
  async set(k, v) { try { const db = await this.open(); await new Promise(res => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = res; t.onerror = res; }); } catch { } },
  async del(k) { try { const db = await this.open(); await new Promise(res => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').delete(k); t.oncomplete = res; t.onerror = res; }); } catch { } }
};
const ls = {
  get(k, d = null) { try { const v = localStorage.getItem('af.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('af.' + k, JSON.stringify(v)); } catch { } },
  del(k) { try { localStorage.removeItem('af.' + k); } catch { } }
};

/* ---------- API (Apps Script) ---------- */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__afInstall = e; });
const apiUrl = () => CONFIG.APPS_SCRIPT_URL || ls.get('apiUrl', '');
async function api(action, payload = {}) {
  const url = apiUrl(); if (!url) throw new Error('Servidor não configurado.');
  const body = JSON.stringify({ action, token: Session.token, ...payload });
  const r = await fetch(url, { method: 'POST', body, redirect: 'follow' });
  const j = await r.json();
  if (!j.ok) { const e = new Error(j.error || 'Falha no servidor'); e.code = j.code; throw e; }
  return j.data;
}

/* ---------- Sessão ---------- */
const Session = {
  mode: null, token: null, user: null,
  load() { const s = ls.get('session'); if (s) Object.assign(this, s); return !!this.user; },
  save() { ls.set('session', { mode: this.mode, token: this.token, user: this.user }); },
  clear() { this.mode = this.token = this.user = null; ls.del('session'); },
  get isStaff() { return this.user && (this.user.papel === 'admin' || this.user.papel === 'equipe'); },
  get isAdmin() { return this.user && this.user.papel === 'admin'; },
  /** desenvolvedor do sistema: único com acesso à Gestão do App (no modo local, quem usa o app) */
  get isDev() { return !!this.user && this.user.papel === 'admin' && (this.mode === 'local' || this.user.dev === true); },
  get remote() { return this.mode === 'remote'; }
};

/* ---------- Banco de dados local + sincronização ---------- */
const COLLS = ['clientes', 'processos', 'movimentos', 'prazos', 'empresas', 'contratos', 'obrigacoes', 'maoDeObra', 'materiais', 'financeiro', 'medicoes', 'indicadores', 'achados', 'documentos', 'aditivos', 'config', 'atendimentos', 'supervenientes', 'remessas', 'demandas'];
const DB = {
  data: {}, outbox: [], syncing: false, lastSync: null, rev: 0,
  /** procura um registro pelo id em todas as coleções */
  find(id) { for (const c of COLLS) { const r = this.data[c]?.get(id); if (r) return r; } return null; },
  key() { return 'db:' + (Session.mode || 'x') + ':' + (Session.user?.email || 'local'); },
  reset() { this.data = {}; COLLS.forEach(c => this.data[c] = new Map()); },
  all(c) { return [...(this.data[c] || new Map()).values()]; },
  get(c, id) { return this.data[c]?.get(id) || null; },
  where(c, fn) { return this.all(c).filter(fn); },
  async init() {
    this.reset();
    const cached = await kv.get(this.key());
    if (cached) { for (const c of COLLS) for (const r of (cached[c] || [])) this.data[c].set(r.id, r); this.lastSync = cached._lastSync || null; }
    this.outbox = (await kv.get(this.key() + ':outbox')) || [];
  },
  async persist() {
    const o = { _lastSync: this.lastSync }; for (const c of COLLS) o[c] = this.all(c);
    await kv.set(this.key(), o); await kv.set(this.key() + ':outbox', this.outbox);
  },
  async pull() {
    if (!Session.remote) return;
    const d = await api('load');
    this.reset();
    for (const c of COLLS) for (const r of (d[c] || [])) this.data[c].set(r.id, r);
    // reaplica operações ainda não enviadas
    for (const op of this.outbox) this._applyLocal(op);
    this.lastSync = new Date().toISOString();
    await this.persist();
  },
  _applyLocal(op) {
    if (op.op === 'save') op.records.forEach(r => this.data[op.c].set(r.id, r));
    else op.ids.forEach(id => this.data[op.c].delete(id));
  },
  stamp(r) { r.updatedAt = new Date().toISOString(); r.updatedBy = Session.user?.email || 'local'; if (!r.createdAt) { r.createdAt = r.updatedAt; r.createdBy = r.updatedBy; } return r; },
  async save(c, recs) {
    recs = (Array.isArray(recs) ? recs : [recs]).map(r => { if (!r.id) r.id = uid(c.slice(0, 2)); return this.stamp(r); });
    const op = { op: 'save', c, records: recs };
    this._applyLocal(op); this.rev++;
    if (Session.remote) { for (let i = 0; i < recs.length; i += 250) this.outbox.push({ op: 'save', c, records: recs.slice(i, i + 250) }); }
    await this.persist(); this.flush();
    return recs;
  },
  async remove(c, ids) {
    ids = Array.isArray(ids) ? ids : [ids];
    const op = { op: 'remove', c, ids }; this._applyLocal(op); this.rev++;
    if (Session.remote) this.outbox.push(op);
    await this.persist(); this.flush();
  },
  async flush() {
    if (!Session.remote || this.syncing || !this.outbox.length) { UI.syncBadge(); return; }
    if (!navigator.onLine) { UI.syncBadge(); return; }
    this.syncing = true; UI.syncBadge();
    try {
      while (this.outbox.length) {
        const op = this.outbox[0];
        if (op.op === 'save') await api('save', { collection: op.c, records: op.records });
        else await api('remove', { collection: op.c, ids: op.ids });
        this.outbox.shift(); await kv.set(this.key() + ':outbox', this.outbox);
      }
      this.lastSync = new Date().toISOString();
    } catch (e) {
      if (e.code === 'AUTH') { UI.toast('Sessão expirada. Entre novamente.', 'bad'); App.logout(); }
      else UI.toast(navigator.onLine && e.message && !/fetch|network|rede/i.test(e.message) ? 'O servidor recusou uma gravação: ' + e.message + ' — as alterações continuam guardadas neste aparelho.' : 'Sem conexão com o servidor — alterações guardadas e serão enviadas depois.', 'warn', 8000);
    } finally { this.syncing = false; UI.syncBadge(); }
  }
};
window.addEventListener('online', () => DB.flush());
/* =====================================================================
   Esquemas de dados — espelham as abas da planilha de auditoria
   ===================================================================== */
const F = (k, label, type = 'text', o = {}) => ({ k, label, type, ...o });
const SIM_NAO = ['Sim', 'Não', 'Parcial', 'Não verificado', 'Não aplicável'];
const RISCOS = ['Baixo', 'Médio', 'Alto', 'Crítico'];
/* tipos de demanda administrativa/extrajudicial: [nome, órgão onde tramita] */
const ADM_TIPOS = [
  ['Inventário e partilha extrajudicial', 'Cartório de notas'], ['Divórcio ou separação extrajudicial', 'Cartório de notas'], ['Escritura pública (compra e venda, doação, união estável)', 'Cartório de notas'], ['Ata notarial', 'Cartório de notas'],
  ['Retificação de registro civil', 'Registro civil'], ['Alteração de nome ou sobrenome', 'Registro civil'], ['Alteração de prenome e gênero', 'Registro civil'], ['Reconhecimento de paternidade / filiação socioafetiva', 'Registro civil'], ['Registro tardio / segunda via de certidões', 'Registro civil'],
  ['Usucapião extrajudicial', 'Registro de imóveis'], ['Registro de escritura ou formal de partilha', 'Registro de imóveis'], ['Retificação de área ou de matrícula', 'Registro de imóveis'], ['Averbação de construção ou demolição', 'Registro de imóveis'], ['Adjudicação compulsória extrajudicial', 'Registro de imóveis'], ['Regularização fundiária (Reurb)', 'Registro de imóveis'],
  ['Atualização cadastral de imóvel (IPTU)', 'Prefeitura'], ['Revisão ou impugnação de IPTU / ITBI', 'Prefeitura'], ['Alvará, licença ou habite-se', 'Prefeitura'],
  ['Requerimento de benefício previdenciário', 'INSS / previdência'], ['Recurso administrativo previdenciário (CRPS)', 'INSS / previdência'],
  ['Defesa de autuação ou recurso de multa', 'Trânsito (Detran / Jari)'], ['Processo de habilitação ou de suspensão da CNH', 'Trânsito (Detran / Jari)'],
  ['Defesa em auto de infração ou lançamento fiscal', 'Fisco (Receita / Sefaz)'], ['Restituição, compensação ou parcelamento de tributo', 'Fisco (Receita / Sefaz)'],
  ['Processo administrativo disciplinar (defesa)', 'Administração pública'], ['Requerimento a órgão público', 'Administração pública'], ['Recurso administrativo', 'Administração pública'],
  ['Notificação extrajudicial', 'Outros'], ['Outra demanda extrajudicial', 'Outros']
];
const ADM_GRUPO = t => (ADM_TIPOS.find(x => x[0] === t) || [, 'Outros'])[1];
const ADM_STATUS = ['Em preparação', 'Aguardando protocolo', 'Protocolado', 'Em análise', 'Com exigência', 'Em recurso', 'Deferido', 'Indeferido', 'Concluído', 'Arquivado'];
const admAberta = d => !/Conclu|Arquiv|Indeferido/.test(d.status || '');
const AREAS = {
  civil: { nome: 'Cível', icon: 'scale' },
  penal: { nome: 'Penal', icon: 'gavel' },
  administrativo: { nome: 'Administrativo', icon: 'landmark' },
  previdenciario: { nome: 'Previdenciário', icon: 'shield' },
  trabalhista: { nome: 'Trabalhista', icon: 'briefcase' }
};

const SCHEMAS = {
  /* ---------------- Judicial ---------------- */
  clientes: {
    titulo: 'Clientes', singular: 'cliente', fields: [
      F('tipo', 'Tipo', 'select', { opts: ['Pessoa física', 'Pessoa jurídica'], list: 1, req: 1 }),
      F('nome', 'Nome / razão social', 'text', { list: 1, req: 1, w: 'full' }),
      F('doc', 'CPF / CNPJ', 'doc', { list: 1 }),
      F('email', 'E-mail (acesso ao portal)', 'email', { list: 1 }),
      F('telefone', 'Telefone / WhatsApp', 'tel', { list: 1 }),
      F('endereco', 'Endereço', 'text', { w: 'full' }),
      F('nacionalidade', 'Nacionalidade', 'text', { hint: 'Para a qualificação no contrato e na inicial' }),
      F('estadoCivil', 'Estado civil', 'select', { opts: ['Solteiro(a)', 'Casado(a)', 'União estável', 'Divorciado(a)', 'Separado(a)', 'Viúvo(a)'] }),
      F('profissao', 'Profissão', 'text'),
      F('rg', 'RG / órgão expedidor', 'text'),
      F('representante', 'Representante legal (pessoa jurídica ou incapaz)', 'text', { w: 'full' }),
      F('obs', 'Observações', 'long')
    ]
  },
  processos: {
    titulo: 'Processos', singular: 'processo', fields: [
      F('numero', 'Número do processo (CNJ)', 'cnj', { list: 1, req: 1 }),
      F('area', 'Área', 'select', { opts: Object.keys(AREAS), labels: Object.values(AREAS).map(a => a.nome), req: 1 }),
      F('clienteIds', 'Cliente(s)', 'clientes', { w: 'full', req: 1 }),
      F('polo', 'Polo do cliente', 'select', { opts: ['Autor', 'Réu', 'Requerente', 'Requerido', 'Reclamante', 'Reclamado', 'Exequente', 'Executado', 'Impetrante', 'Assistente de acusação', 'Querelante', 'Querelado', 'Investigado', 'Terceiro interessado'] }),
      F('parteContraria', 'Parte contrária', 'text'),
      F('classe', 'Classe processual', 'text', { list: 1 }),
      F('assunto', 'Assunto', 'text'),
      F('orgao', 'Órgão julgador (vara/câmara)', 'text', { list: 1 }),
      F('comarca', 'Comarca / seção', 'text'),
      F('tribunal', 'Tribunal', 'text', { hint: 'Preenchido automaticamente pelo número CNJ' }),
      F('distribuicao', 'Data de distribuição', 'date'),
      F('valorCausa', 'Valor da causa (R$)', 'money'),
      F('status', 'Situação', 'select', { opts: ['Ativo', 'Suspenso', 'Sobrestado', 'Arquivado provisoriamente', 'Encerrado'], list: 1 }),
      F('fase', 'Fase', 'select', { opts: ['Conhecimento', 'Instrução', 'Sentença', 'Recursal', 'Cumprimento de sentença', 'Execução', 'Inquérito', 'Administrativa'] }),
      F('transito', 'Trânsito em julgado (fase de conhecimento)', 'date', { hint: 'Preenchido automaticamente pela certidão de trânsito nos arquivos ou pelo DataJud' }),
      F('responsavel', 'Advogado responsável', 'text'),
      F('honorarios', 'Honorários contratados', 'text'),
      F('segredo', 'Segredo de justiça', 'bool'),
      F('notificarCliente', 'Avisar o cliente por e-mail a cada nova movimentação', 'bool', { w: 'full' }),
      F('obs', 'Anotações internas (não visíveis ao cliente)', 'long')
    ]
  },
  /* ---------------- Contencioso administrativo (demandas extrajudiciais) ---------------- */
  demandas: {
    titulo: 'Demandas administrativas', singular: 'demanda administrativa', fields: [
      F('tipo', 'Tipo de demanda', 'select', { opts: ADM_TIPOS.map(t => t[0]), req: 1, list: 1 }),
      F('clienteIds', 'Cliente(s)', 'clientes', { w: 'full', req: 1 }),
      F('orgao', 'Órgão / cartório / repartição', 'text', { list: 1, hint: 'Ex.: 2º Ofício de Notas de João Pessoa · Cartório de Registro de Imóveis da Zona Sul · Secretaria da Receita Municipal (SEREM)' }),
      F('numero', 'Nº do protocolo / procedimento', 'text', { list: 1 }),
      F('dataProtocolo', 'Data do protocolo', 'date'),
      F('interessados', 'Outros interessados / parte contrária', 'text', { w: 'full' }),
      F('status', 'Situação', 'select', { opts: ADM_STATUS, list: 1 }),
      F('custas', 'Emolumentos, taxas e custas (R$)', 'money'),
      F('responsavel', 'Advogado responsável', 'text'),
      F('honorarios', 'Honorários contratados', 'text'),
      F('notificarCliente', 'Avisar o cliente por e-mail a cada novo andamento', 'bool', { w: 'full' }),
      F('obs', 'Anotações internas (não visíveis ao cliente)', 'long')
    ]
  },
  movimentos: {
    titulo: 'Movimentações', singular: 'movimentação', fields: [
      F('data', 'Data', 'date', { req: 1 }),
      F('titulo', 'Movimentação', 'text', { req: 1, w: 'full' }),
      F('descricao', 'Detalhes', 'long'),
      F('explicacao', 'Explicação ao cliente (linguagem simples)', 'long', { hint: 'Aparece no portal do cliente abaixo da movimentação' }),
      F('visivelCliente', 'Visível no portal do cliente', 'bool')
    ]
  },
  prazos: {
    titulo: 'Agenda e prazos', singular: 'compromisso', fields: [
      F('tipo', 'Tipo', 'select', { opts: ['Prazo', 'Audiência', 'Perícia', 'Reunião', 'Diligência', 'Julgamento', 'Exigência', 'Outro'], req: 1 }),
      F('data', 'Data', 'date', { req: 1 }),
      F('hora', 'Hora', 'time'),
      F('descricao', 'Descrição', 'text', { req: 1, w: 'full' }),
      F('local', 'Local / link', 'text', { w: 'full' }),
      F('concluido', 'Concluído', 'bool'),
      F('visivelCliente', 'Visível no portal do cliente', 'bool')
    ]
  },
  /* ---------------- Consultoria ---------------- */
  empresas: {
    titulo: 'Empresas', singular: 'empresa', fields: [
      F('cnpj', 'CNPJ', 'doc', { hint: 'Digite o CNPJ e clique em “Buscar na Receita” para preencher o resto' }),
      F('razao', 'Razão social', 'text', { req: 1 }),
      F('fantasia', 'Nome fantasia', 'text'),
      F('segmento', 'Atividade principal (CNAE)', 'text'),
      F('situacao', 'Situação cadastral (RFB)', 'text'),
      F('abertura', 'Data de abertura', 'date'),
      F('porte', 'Porte', 'text'),
      F('capital', 'Capital social (R$)', 'money'),
      F('endereco', 'Endereço', 'text', { w: 'full' }),
      F('socios', 'Quadro de sócios e administradores', 'long'),
      F('sigla', 'Prefixo dos IDs de contrato', 'text', { hint: 'Ex.: JSP (gera JSP-001, JSP-002…)' }),
      F('diaRemessa', 'Dia limite da remessa mensal', 'num', { hint: 'A empresa envia, pelo portal, os números e documentos do mês anterior até este dia (padrão: 15).' }),
      F('contato', 'Contato principal', 'text'),
      F('email', 'E-mail', 'email'),
      F('telefone', 'Telefone', 'tel'),
      F('inicio', 'Início da consultoria', 'date'),
      F('honorario', 'Honorário mensal (R$)', 'money'),
      F('obs', 'Observações', 'long')
    ]
  },
  contratos: {
    titulo: 'Contratos', sheet: 'Cadastro contratos', singular: 'contrato', key: 'codigo', fields: [
      F('codigo', 'ID contrato', 'text', { list: 1, req: 1 }),
      F('tomador', 'Tomador/cliente', 'text', { list: 1, w: 'full', cel: (v, r) => esc(comUF(v, r)) }),
      F('cnpjTomador', 'CNPJ tomador', 'doc'),
      F('unidade', 'Unidade/local', 'text', { list: 1 }),
      F('grupo', 'Grupo contratual', 'text'),
      F('natureza', 'Natureza (público/privado)', 'select', { opts: ['Público', 'Privado'] }),
      F('objeto', 'Objeto/escopo resumido', 'long'),
      F('numero', 'Nº contrato/processo', 'text', { list: 1 }),
      F('inicio', 'Data início', 'date'),
      F('fim', 'Data fim/vigência', 'date', { list: 1, cel: (v, r) => { const P = AuditCons.docPend(r); return UI.cell({ type: 'date' }, v) + (P ? `<small class="ac-pend" style="margin-top:4px">${icon('alert')}<span>${P.juntado ? `${esc(P.doc)} já juntado — analisar de novo` : `Pendente de juntada: <b>${esc(P.doc)}</b>`}</span></small>` : ''); } }),
      F('prazo', 'Prazo/prorrogação', 'text'),
      F('valorMensal', 'Valor mensal contratado (R$)', 'money', { list: 1 }),
      F('valorAnual', 'Valor anual estimado (R$)', 'money'),
      F('reajuste', 'Índice/data-base reajuste', 'text'),
      F('cct', 'Convenção coletiva/categoria', 'text'),
      F('fiscal', 'Fiscal/gestor do contrato', 'text'),
      F('responsavel', 'Responsável interno', 'text'),
      F('aditivos', 'Aditivos/alterações', 'long'),
      F('documentos', 'Documentos recebidos?', 'text'),
      F('status', 'Status', 'text', { list: 1, cel: (v, r) => esc(AuditCons.situacao(r)) + AuditCons.fonteHtml(AuditCons.vig(r)) }),
      // planilha de controle (não entram no índice de completude)
      F('ambito', 'Âmbito (Estado/Prefeitura/Federal)', 'text', { extra: 1 }),
      F('vigTotalIni', 'Vigência total – início', 'date', { extra: 1 }),
      F('vigTotalFim', 'Vigência total – limite', 'date', { extra: 1 }),
      F('renovEnvio', 'Pedido de renovação enviado em', 'date', { extra: 1 }),
      F('sindicato', 'Sindicato', 'text', { extra: 1 }),
      F('mesBase', 'Mês-base da repactuação', 'text', { extra: 1 }),
      F('contatos', 'Contatos no órgão', 'text', { extra: 1 }),
      F('observacoes', 'Observações', 'long', { extra: 1 })
    ]
  },
  obrigacoes: {
    titulo: 'Obrigações', sheet: 'Obrigações', singular: 'obrigação', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1, req: 1 }),
      F('clausula', 'Cláusula/item', 'text', { list: 1 }),
      F('grupo', 'Grupo', 'select', { opts: ['Mão de obra', 'Benefícios', 'Materiais', 'Equipamentos', 'Gestão', 'Documental', 'Financeiro', 'Trabalhista', 'Previdenciário', 'Tributário', 'SST', 'Outros'], list: 1 }),
      F('obrigacao', 'Obrigação contratual / entrega exigida', 'long', { list: 1 }),
      F('frequencia', 'Frequência/prazo', 'text'),
      F('qtdPrevista', 'Quantidade prevista', 'text'),
      F('unidade', 'Unidade', 'text'),
      F('responsavel', 'Responsável', 'text'),
      F('evidencia', 'Evidência exigida', 'text'),
      F('verificado', 'O que foi verificado', 'long'),
      F('qtdRealizada', 'Quantidade realizada', 'text'),
      F('status', 'Status (cumprimento)', 'select', { opts: ['Cumprido', 'Parcialmente cumprido', 'Não cumprido', 'Não verificado', 'Não aplicável'], list: 1 }),
      F('desvio', 'Desvio/pendência', 'text'),
      F('impacto', 'Impacto (baixo/médio/alto)', 'select', { opts: ['Baixo', 'Médio', 'Alto'], list: 1 }),
      F('valorPrevisto', 'Valor previsto (R$)', 'money'),
      F('valorRealizado', 'Valor realizado (R$)', 'money'),
      F('diferenca', 'Diferença (R$)', 'money', { calc: 1 }),
      F('providencia', 'Providência recomendada', 'long'),
      F('prazo', 'Prazo', 'date'),
      F('respCorrecao', 'Responsável pela correção', 'text')
    ]
  },
  maoDeObra: {
    titulo: 'Mão de obra', sheet: 'Mão de obra', singular: 'posto', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1, req: 1 }),
      F('competencia', 'Competência (MM/AAAA)', 'comp', { list: 1 }),
      F('posto', 'Posto/função', 'text', { list: 1 }),
      F('cct', 'CCT/categoria', 'text'),
      F('qtdContratada', 'Qtd. contratada', 'num', { list: 1 }),
      F('qtdAlocada', 'Qtd. alocada', 'num', { list: 1 }),
      F('nome', 'Nome/matrícula (controle restrito)', 'text'),
      F('salario', 'Salário-base (R$)', 'money', { list: 1 }),
      F('adicionais', 'Adicionais (R$)', 'money'),
      F('horasExtras', 'Horas extras (R$)', 'money'),
      F('beneficios', 'Benefícios (R$)', 'money'),
      F('encargos', 'Encargos/provisões (R$)', 'money'),
      F('custoApurado', 'Custo total apurado (R$)', 'money', { list: 1 }),
      F('custoPrevisto', 'Custo previsto (R$)', 'money', { list: 1 }),
      F('diferenca', 'Diferença (R$)', 'money', { calc: 1, list: 1 }),
      F('ponto', 'Ponto/escala conferidos?', 'select', { opts: SIM_NAO }),
      F('folha', 'Folha/holerites conferidos?', 'select', { opts: SIM_NAO }),
      F('fgtsInss', 'FGTS/INSS conferidos?', 'select', { opts: SIM_NAO }),
      F('benefComprovados', 'Benefícios comprovados?', 'select', { opts: SIM_NAO }),
      F('aso', 'ASO/treinamentos/EPI?', 'select', { opts: SIM_NAO }),
      F('divergencia', 'Divergência/risco', 'text', { list: 1 }),
      F('evidencia', 'Evidência/localização', 'text')
    ]
  },
  materiais: {
    titulo: 'Materiais', sheet: 'Materiais', singular: 'item', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1, req: 1 }),
      F('competencia', 'Competência', 'comp', { list: 1 }),
      F('item', 'Item/material/equipamento', 'text', { list: 1 }),
      F('especificacao', 'Especificação exigida', 'text'),
      F('unidade', 'Unidade', 'text'),
      F('qtdPrevista', 'Qtd. prevista', 'num', { list: 1 }),
      F('qtdComprada', 'Qtd. comprada', 'num'),
      F('qtdEntregue', 'Qtd. entregue ao posto', 'num', { list: 1 }),
      F('qtdConsumida', 'Qtd. consumida/estoque', 'num'),
      F('fornecedor', 'Fornecedor', 'text'),
      F('nf', 'NF/documento', 'text'),
      F('dataCompra', 'Data compra', 'date'),
      F('precoUnit', 'Preço unitário (R$)', 'money'),
      F('valorTotal', 'Valor total (R$)', 'money', { list: 1 }),
      F('previsto', 'Orçamento/previsto (R$)', 'money', { list: 1 }),
      F('diferenca', 'Diferença (R$)', 'money', { calc: 1, list: 1 }),
      F('incluso', 'Está incluso no contrato?', 'select', { opts: SIM_NAO }),
      F('qualidade', 'Qualidade/conformidade', 'text'),
      F('estoque', 'Estoque/controle conferido?', 'select', { opts: SIM_NAO }),
      F('uso', 'Uso no posto comprovado?', 'select', { opts: SIM_NAO }),
      F('falta', 'Falta/excesso/desperdício', 'text'),
      F('obs', 'Observações/evidência', 'long')
    ]
  },
  financeiro: {
    titulo: 'Financeiro', sheet: 'Financeiro', singular: 'lançamento', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1 }),
      F('competencia', 'Competência', 'comp', { list: 1 }),
      F('tipo', 'Tipo (receita/custo)', 'select', { opts: ['Receita', 'Receita prevista', 'Custo', 'Custo previsto', 'Tributo', 'Retenção', 'Glosa'], list: 1 }),
      F('grupo', 'Grupo', 'text', { list: 1 }),
      F('descricao', 'Descrição', 'text', { list: 1, w: 'full' }),
      F('documento', 'Documento de suporte', 'text'),
      F('emissao', 'Data emissão', 'date'),
      F('vencimento', 'Data vencimento', 'date'),
      F('pagamento', 'Data pagamento/recebimento', 'date'),
      F('previsto', 'Valor previsto (R$)', 'money', { list: 1 }),
      F('realizado', 'Valor realizado (R$)', 'money', { list: 1 }),
      F('diferenca', 'Diferença (R$)', 'money', { calc: 1 }),
      F('pago', 'Pago/recebido?', 'text', { list: 1 }),
      F('centroCusto', 'Centro de custo', 'text'),
      F('classificacao', 'Classificação (direto/indireto)', 'select', { opts: ['Direto', 'Indireto'] }),
      F('obs', 'Observações', 'long')
    ]
  },
  medicoes: {
    titulo: 'Medições', sheet: 'Medições', singular: 'medição', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1, req: 1 }),
      F('competencia', 'Competência', 'comp', { list: 1 }),
      F('numero', 'Nº medição', 'text', { list: 1 }),
      F('periodo', 'Período medido', 'text'),
      F('servico', 'Serviço/indicador medido', 'text'),
      F('meta', 'Meta contratual', 'text'),
      F('resultado', 'Resultado apurado', 'text'),
      F('unidade', 'Unidade', 'text'),
      F('aprovado', 'Aprovado pelo tomador?', 'select', { opts: SIM_NAO, list: 1 }),
      F('valorMedido', 'Valor medido (R$)', 'money', { list: 1 }),
      F('valorFaturado', 'Valor faturado (R$)', 'money', { list: 1 }),
      F('glosa', 'Valor glosado/retido (R$)', 'money', { list: 1 }),
      F('nf', 'NF nº/data', 'text'),
      F('protocolo', 'Data de protocolo', 'date'),
      F('pagamento', 'Data de pagamento', 'date', { list: 1 }),
      F('prazoPgto', 'Prazo contratual pagamento', 'text', { hint: 'Nº de dias após o protocolo' }),
      F('atraso', 'Atraso (dias)', 'num', { calc: 1, list: 1 }),
      F('justificativa', 'Justificativa/glosa', 'text'),
      F('evidencia', 'Evidência', 'text')
    ]
  },
  indicadores: {
    titulo: 'Indicadores mensais', sheet: 'Indicadores mensais', singular: 'competência', key: 'competencia', fields: [
      F('competencia', 'Competência (MM/AAAA)', 'comp', { list: 1, req: 1 }),
      F('receita', 'Receita bruta (R$)', 'money', { list: 1 }),
      F('custo', 'Custo total (R$)', 'money', { list: 1 }),
      F('folha', 'Folha de pagamento (R$)', 'money', { list: 1 }),
      F('inss', 'INSS / previdência (R$)', 'money', { list: 1 }),
      F('fgts', 'FGTS (R$)', 'money', { list: 1 }),
      F('iss', 'ISS (R$)', 'money', { list: 1 }),
      F('federais', 'PIS/COFINS/IRPJ/CSLL (R$)', 'money', { list: 1 }),
      F('outrosTributos', 'Outros tributos (R$)', 'money'),
      F('headcount', 'Funcionários ativos', 'num', { list: 1 }),
      F('admissoes', 'Admissões', 'num', { list: 1 }),
      F('desligamentos', 'Desligamentos', 'num', { list: 1 }),
      F('obs', 'Observações', 'long')
    ]
  },
  achados: {
    titulo: 'Achados e plano de ação', sheet: 'Plano de ação', singular: 'achado', key: 'codigo', fields: [
      F('codigo', 'ID achado', 'text', { list: 1 }),
      F('contrato', 'ID contrato', 'contrato', { list: 1 }),
      F('periodo', 'Competência/período', 'text'),
      F('area', 'Área', 'text', { list: 1 }),
      F('achado', 'Achado/constatação', 'long', { list: 1, req: 1 }),
      F('criterio', 'Critério (cláusula/lei/política)', 'text'),
      F('causa', 'Causa provável', 'text'),
      F('risco', 'Risco/impacto', 'select', { opts: RISCOS, list: 1 }),
      F('valor', 'Valor envolvido (R$)', 'money'),
      F('recomendacao', 'Recomendação/ação corretiva', 'long'),
      F('responsavel', 'Responsável', 'text'),
      F('prazo', 'Prazo', 'date', { list: 1 }),
      F('status', 'Status', 'select', { opts: ['Pendente', 'Em andamento', 'Concluído', 'Validado', 'Não aplicável'], list: 1 }),
      F('evidenciaConclusao', 'Evidência de conclusão', 'text'),
      F('dataValidacao', 'Data de validação', 'date'),
      F('resultado', 'Resultado após correção', 'long'),
      F('visivelEmpresa', 'Visível à empresa (portal)?', 'select', { opts: ['Não', 'Sim'], list: 1, hint: 'Só os achados marcados “Sim” aparecem para o gerente/funcionário no portal; a diretoria vê apenas os números.' }),
      F('responsavelPortal', 'Responsável na empresa (e-mail)', 'text'),
      F('prazoInterno', 'Prazo interno da empresa', 'date'),
      F('providenciaEmpresa', 'Providência informada pela empresa', 'long')
    ]
  },
  documentos: {
    titulo: 'Inventário documental', sheet: 'Inventário documental', singular: 'documento', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1 }),
      F('tomador', 'Tomador', 'text'),
      F('grupo', 'Grupo contratual', 'text'),
      F('tipo', 'Tipo documento', 'text', { list: 1 }),
      F('numero', 'Número identificado', 'text', { list: 1 }),
      F('arquivo', 'Arquivo', 'text', { list: 1, w: 'full' }),
      F('link', 'Link do arquivo (Drive)', 'link', { list: 1, w: 'full' }),
      F('createdBy', 'Juntado por', 'by', { list: 1, cel: (v, r) => quemJuntou(v, r) }),
      F('createdAt', 'Juntado ao sistema em', 'stamp', { list: 1 }),
      F('origem', 'RAR de origem', 'text'),
      F('caminho', 'Caminho interno', 'text', { w: 'full' }),
      F('paginas', 'Páginas', 'num', { list: 1 }),
      F('caracteres', 'Caracteres extraídos', 'num'),
      F('legibilidade', 'Legibilidade', 'text', { list: 1 }),
      F('valor', 'Valor rotulado (R$)', 'money'),
      F('tipoValor', 'Tipo valor', 'text'),
      F('datas', 'Datas mencionadas', 'text'),
      F('trecho', 'Trecho do valor', 'text'),
      F('limitacao', 'Limitação', 'text')
    ]
  },
  supervenientes: {
    titulo: 'Custos supervenientes', sheet: 'Custos supervenientes', singular: 'comprovante', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1 }),
      F('dataEmissao', 'Data de emissão', 'date', { list: 1 }),
      F('tipoDoc', 'Tipo de documento', 'select', { opts: ['NF-e', 'NFS-e', 'Cupom fiscal', 'Recibo', 'Fatura', 'Boleto', 'Guia', 'Outro'], list: 1 }),
      F('numero', 'Número', 'text', { list: 1 }),
      F('emitente', 'Emitente (fornecedor)', 'text', { list: 1 }),
      F('cnpjEmitente', 'CNPJ do emitente', 'doc'),
      F('destinatario', 'Destinatário', 'text'),
      F('cnpjDestinatario', 'CNPJ do destinatário', 'doc'),
      F('anotacao', 'Anotação / local (escrito na nota)', 'text'),
      F('descricao', 'Descrição (opcional)', 'text', { w: 'full' }),
      F('valor', 'Valor (R$)', 'money', { list: 1 }),
      F('natureza', 'Natureza do pedido', 'select', { opts: ['Reembolso de despesa extraordinária', 'Reequilíbrio econômico-financeiro (fato imprevisível)', 'Repactuação / reajuste (CCT, insumos)', 'Outro'], list: 1 }),
      F('justificativa', 'Justificativa (por que o custo não estava previsto)', 'long', { w: 'full' }),
      F('status', 'Situação', 'select', { opts: ['Em análise', 'Apresentado à Administração', 'Deferido', 'Deferido parcialmente', 'Indeferido', 'Pago'], list: 1 }),
      F('valorDeferido', 'Valor deferido (R$)', 'money'),
      F('protocolo', 'Protocolo / processo administrativo', 'text'),
      F('link', 'Arquivo (Drive)', 'link'),
      F('obsAuditoria', 'Observações da auditoria', 'long', { w: 'full' })
    ]
  },
  aditivos: {
    titulo: 'Aditivos', sheet: 'Aditivos identificados', singular: 'aditivo', fields: [
      F('contrato', 'ID contrato', 'contrato', { list: 1 }),
      F('grupo', 'Grupo', 'text'),
      F('numero', 'Número identificado', 'text', { list: 1 }),
      F('nome', 'Nome do aditivo', 'text', { list: 1, w: 'full' }),
      F('caminho', 'Caminho interno', 'text', { w: 'full' }),
      F('datas', 'Datas citadas', 'text', { list: 1 }),
      F('valor', 'Valor citado (R$)', 'money', { list: 1 }),
      F('tipoValor', 'Tipo do valor', 'text'),
      F('trecho', 'Trecho de origem', 'text'),
      F('providencia', 'Providência de validação', 'text')
    ]
  }
};
/* coleções de auditoria (uma aba cada), na ordem da planilha */
const AUDIT = ['contratos', 'obrigacoes', 'maoDeObra', 'materiais', 'financeiro', 'medicoes', 'indicadores', 'achados', 'documentos', 'aditivos', 'supervenientes'];

/* campos calculados — garantem consistência dos dados */
function derive(c, r) {
  const d = (a, b) => (num(a) !== null && num(b) !== null) ? +(num(a) - num(b)).toFixed(2) : (r.diferenca ?? null);
  if (c === 'obrigacoes') r.diferenca = d(r.valorRealizado, r.valorPrevisto);
  if (c === 'maoDeObra') {
    const parts = ['salario', 'adicionais', 'horasExtras', 'beneficios', 'encargos'].map(k => num(r[k]));
    if (num(r.custoApurado) === null && parts.slice(1).some(v => v !== null)) r.custoApurado = +parts.reduce((s, v) => s + (v || 0), 0).toFixed(2);
    r.diferenca = d(r.custoApurado, r.custoPrevisto);
  }
  if (c === 'materiais') {
    if (num(r.valorTotal) === null && num(r.precoUnit) !== null && num(r.qtdComprada) !== null) r.valorTotal = +(num(r.precoUnit) * num(r.qtdComprada)).toFixed(2);
    r.diferenca = d(r.valorTotal, r.previsto);
  }
  if (c === 'financeiro') r.diferenca = d(r.realizado, r.previsto);
  if (c === 'medicoes') {
    const pz = num(r.prazoPgto);
    if (isISO(r.protocolo) && pz !== null) {
      const venc = new Date(r.protocolo + 'T12:00:00'); venc.setDate(venc.getDate() + pz);
      const ref = isISO(r.pagamento) ? new Date(r.pagamento + 'T12:00:00') : new Date();
      r.atraso = Math.max(0, Math.round((ref - venc) / 864e5));
    }
  }
  return r;
}
/* =====================================================================
   Excel (.xlsx) — leitura e gravação sem bibliotecas externas
   ===================================================================== */
const XLSX = (() => {
  const td = new TextDecoder();
  async function inflate(u8) {
    const s = new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Uint8Array(await new Response(s).arrayBuffer());
  }
  function unzipIndex(buf) {
    const dv = new DataView(buf); let e = buf.byteLength - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('Arquivo não é um .xlsx válido');
    const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {};
    for (let i = 0; i < n; i++) {
      const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lho = dv.getUint32(p + 42, true);
      const name = td.decode(new Uint8Array(buf, p + 46, nl)); p += 46 + nl + xl + cl;
      const lnl = dv.getUint16(lho + 26, true), lxl = dv.getUint16(lho + 28, true);
      files[name] = { method, raw: new Uint8Array(buf, lho + 30 + lnl + lxl, csize) };
    }
    return files;
  }
  async function text(files, name) {
    name = name.replace(/^\//, '');
    const f = files[name]; if (!f) return null;
    return td.decode(f.method === 0 ? f.raw : await inflate(f.raw));
  }
  const xml = s => new DOMParser().parseFromString(s, 'application/xml');
  const tags = (el, t) => [...el.getElementsByTagNameNS('*', t)];
  const colIdx = ref => { const m = ref.match(/^[A-Z]+/)[0]; let n = 0; for (const ch of m) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };

  /** lê um .xlsx → { nomeDaAba: [[...linha], ...] } */
  async function read(buf) {
    const files = unzipIndex(buf);
    const wb = xml(await text(files, 'xl/workbook.xml'));
    const rels = xml(await text(files, 'xl/_rels/workbook.xml.rels'));
    const relMap = {}; tags(rels, 'Relationship').forEach(r => relMap[r.getAttribute('Id')] = r.getAttribute('Target'));
    const ssTxt = await text(files, 'xl/sharedStrings.xml');
    const ss = ssTxt ? tags(xml(ssTxt), 'si').map(si => tags(si, 't').map(t => t.textContent).join('')) : [];
    const out = {};
    for (const sh of tags(wb, 'sheet')) {
      const rid = sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || sh.getAttribute('r:id');
      let target = relMap[rid] || ''; target = target.startsWith('/') ? target.slice(1) : 'xl/' + target;
      const sx = await text(files, target); if (!sx) continue;
      const rows = [];
      for (const row of tags(xml(sx), 'row')) {
        const ri = +row.getAttribute('r') - 1; const arr = [];
        for (const c of tags(row, 'c')) {
          const ref = c.getAttribute('r'), t = c.getAttribute('t');
          const vEl = tags(c, 'v')[0]; let v = vEl ? vEl.textContent : null;
          if (t === 's') v = ss[+v] ?? '';
          else if (t === 'inlineStr') v = tags(c, 't').map(x => x.textContent).join('');
          else if (t === 'b') v = v === '1';
          else if (t === 'str' || t === 'e') v = v ?? '';
          else if (v !== null && v !== '') v = +v;
          arr[ref ? colIdx(ref) : arr.length] = v;
        }
        rows[ri] = arr;
      }
      out[sh.getAttribute('name')] = Array.from(rows, r => r || []);
    }
    return out;
  }

  /* ---------- gravação ---------- */
  const crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u8 => { let c = 0xFFFFFFFF; for (let i = 0; i < u8.length; i++) c = crcTable[(c ^ u8[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(entries) { // entries: [{name, data:Uint8Array}] — armazenado (sem compressão)
    const te = new TextEncoder(); const chunks = []; const central = []; let off = 0;
    for (const e of entries) {
      const nm = te.encode(e.name), crc = crc32(e.data), sz = e.data.length;
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, sz, true); lh.setUint32(22, sz, true); lh.setUint16(26, nm.length, true);
      chunks.push(new Uint8Array(lh.buffer), nm, e.data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, sz, true); ch.setUint32(24, sz, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      central.push(new Uint8Array(ch.buffer), nm);
      off += 30 + nm.length + sz;
    }
    const cdSize = central.reduce((s, c) => s + c.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  const x = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '');
  const colName = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  /** sheets: [{name, title?, subtitle?, headers:[], types:[], rows:[[]]}] */
  function write(sheets) {
    const te = new TextEncoder(); const files = [];
    const safe = []; sheets.forEach(s => { let n = s.name.replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31); while (safe.includes(n)) n = n.slice(0, 29) + '_' + safe.length; safe.push(n); });
    files.push({ name: '[Content_Types].xml', data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`) });
    files.push({ name: '_rels/.rels', data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`) });
    files.push({ name: 'xl/workbook.xml', data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${safe.map((n, i) => `<sheet name="${x(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${sheets.map((s, i) => s.rows.length ? `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${x(safe[i]).replace(/'/g, "''")}'!$A$${s.title ? 3 : 1}:$${colName(s.headers.length - 1)}$${(s.title ? 3 : 1) + s.rows.length}</definedName>` : '').join('')}</definedNames></workbook>`) });
    files.push({ name: 'xl/_rels/workbook.xml.rels', data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`) });
    // estilos: 0 normal, 1 cabeçalho, 2 moeda, 3 título, 4 subtítulo, 5 texto com quebra
    files.push({ name: 'xl/styles.xml', data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;R$&quot;\\ #,##0.00"/></numFmts><fonts count="4"><font><sz val="10"/><name val="Calibri"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF14203A"/><name val="Calibri"/></font><font><i/><sz val="9"/><color rgb="FF6B6F7B"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF14203A"/></patternFill></fill></fills><borders count="2"><border/><border><bottom style="thin"><color rgb="FFE7E0D2"/></bottom></border></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="6"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="164" borderId="1" applyNumberFormat="1" applyBorder="1"/><xf fontId="2" applyFont="1"/><xf fontId="3" applyFont="1"/><xf borderId="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`) });
    sheets.forEach((s, i) => {
      const start = s.title ? 3 : 1; let rowsXml = '';
      if (s.title) rowsXml += `<row r="1"><c r="A1" t="inlineStr" s="3"><is><t>${x(s.title)}</t></is></c></row><row r="2"><c r="A2" t="inlineStr" s="4"><is><t>${x(s.subtitle || '')}</t></is></c></row>`;
      rowsXml += `<row r="${start}" ht="30" customHeight="1">${s.headers.map((h, ci) => `<c r="${colName(ci)}${start}" t="inlineStr" s="1"><is><t>${x(h)}</t></is></c>`).join('')}</row>`;
      s.rows.forEach((r, ri) => {
        const rn = start + 1 + ri;
        rowsXml += `<row r="${rn}">${r.map((v, ci) => {
          if (v === null || v === undefined || v === '') return '';
          const ref = colName(ci) + rn, ty = s.types?.[ci];
          if (typeof v === 'number' && isFinite(v)) return `<c r="${ref}"${ty === 'money' ? ' s="2"' : ' s="5"'}><v>${v}</v></c>`;
          return `<c r="${ref}" t="inlineStr" s="5"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
        }).join('')}</row>`;
      });
      const widths = s.headers.map((h, ci) => { const L = Math.max(h.length, ...s.rows.slice(0, 200).map(r => String(r[ci] ?? '').length)); return Math.min(60, Math.max(10, L * 0.95)); });
      const last = colName(s.headers.length - 1) + (start + s.rows.length);
      files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: te.encode(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="${start}" topLeftCell="A${start + 1}" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, ci) => `<col min="${ci + 1}" max="${ci + 1}" width="${w.toFixed(1)}" customWidth="1"/>`).join('')}</cols><sheetData>${rowsXml}</sheetData>${s.rows.length ? `<autoFilter ref="A${start}:${last}"/>` : ''}</worksheet>`) });
    });
    return zip(files);
  }
  /** descompacta um .zip → [{name, data:Uint8Array}] */
  async function unzip(buf) {
    const files = unzipIndex(buf), out = [];
    for (const [name, f] of Object.entries(files)) { if (name.endsWith('/')) continue; out.push({ name, data: f.method === 0 ? f.raw : await inflate(f.raw) }); }
    return out;
  }
  return { read, write, unzip };
})();

function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
/* =====================================================================
   Gráficos em SVG — leves, sem dependências, com dica ao passar o mouse
   ===================================================================== */
const SERIES = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)'];
function niceScale(min, max, ticks = 4) {
  if (min === max) { max = min + 1; }
  const span = max - min, raw = span / ticks, mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= raw) || raw;
  const lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step;
  const out = []; for (let v = lo; v <= hi + step / 2; v += step) out.push(+v.toFixed(10));
  return { lo, hi, ticks: out };
}
function roundTop(x, y, w, h, r) {
  if (h <= 0) return '';
  r = Math.min(r, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}
/** spec: {labels, series:[{name, values, color?}], kind:'line'|'bar'|'stack', fmt, axisFmt} */
function svgChart(spec, W = 640, H = 240) {
  const { labels, series } = spec, kind = spec.kind || 'line';
  const fmtAx = spec.axisFmt || fmtMoneyShort;
  const n = labels.length, padL = 64, padR = 14, padT = 12, padB = 28;
  const pw = Math.max(40, W - padL - padR), ph = H - padT - padB;
  let vals = [];
  if (kind === 'stack') for (let i = 0; i < n; i++) vals.push(series.reduce((s, se) => s + Math.max(0, num(se.values[i]) || 0), 0));
  else series.forEach(se => se.values.forEach(v => { if (num(v) !== null) vals.push(num(v)); }));
  const sc = niceScale(Math.min(0, ...vals, 0), Math.max(0, ...vals, 1));
  const y = v => padT + ph - ((v - sc.lo) / (sc.hi - sc.lo)) * ph;
  const band = pw / Math.max(1, n);
  const xc = i => padL + band * i + band / 2;
  let g = '';
  sc.ticks.forEach(t => { g += `<line x1="${padL}" x2="${W - padR}" y1="${y(t)}" y2="${y(t)}" class="${t === 0 ? 'axis0' : 'grid'}"/><text x="${padL - 8}" y="${y(t) + 4}" class="tick" text-anchor="end">${esc(fmtAx(t))}</text>`; });
  const every = Math.max(1, Math.ceil(n * 46 / pw));
  labels.forEach((l, i) => { if (i % every === 0 || i === n - 1 && n < 6) g += `<text x="${xc(i)}" y="${H - 8}" class="tick" text-anchor="middle">${esc(l)}</text>`; });
  let marks = '';
  if (kind === 'line') {
    series.forEach((se, si) => {
      const col = se.color || SERIES[si]; let d = '', pen = false;
      se.values.forEach((v, i) => { const nv = num(v); if (nv === null) { pen = false; return; } d += (pen ? 'L' : 'M') + xc(i).toFixed(1) + ',' + y(nv).toFixed(1); pen = true; });
      marks += `<path d="${d}" fill="none" stroke="${col}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      if (n <= 24) se.values.forEach((v, i) => { const nv = num(v); if (nv !== null) marks += `<circle cx="${xc(i)}" cy="${y(nv)}" r="4" fill="${col}" stroke="var(--chart-bg)" stroke-width="2"/>`; });
    });
    marks += `<line class="xhair" x1="0" x2="0" y1="${padT}" y2="${padT + ph}" style="display:none"/>`;
  } else if (kind === 'bar') {
    const ns = series.length, gw = Math.min(band * 0.72, ns * 26), bw = Math.max(3, gw / ns - 2);
    series.forEach((se, si) => se.values.forEach((v, i) => {
      const nv = num(v); if (nv === null) return;
      const x0 = xc(i) - gw / 2 + si * (bw + 2), top = y(Math.max(0, nv)), h = Math.abs(y(nv) - y(0));
      marks += nv >= 0 ? `<path d="${roundTop(x0, top, bw, h, 4)}" fill="${se.color || SERIES[si]}"/>` : `<rect x="${x0}" y="${y(0)}" width="${bw}" height="${h}" fill="${se.color || SERIES[si]}"/>`;
    }));
  } else if (kind === 'stack') {
    const bw = Math.min(band * 0.6, 34);
    for (let i = 0; i < n; i++) {
      let acc = 0; const segs = series.map((se, si) => ({ v: Math.max(0, num(se.values[i]) || 0), si })).filter(s => s.v > 0);
      segs.forEach((s, k) => {
        const yTop = y(acc + s.v), yBot = y(acc); acc += s.v;
        const h = Math.max(0, yBot - yTop - (k ? 2 : 0));
        const col = series[s.si].color || SERIES[s.si];
        marks += k === segs.length - 1 ? `<path d="${roundTop(xc(i) - bw / 2, yTop, bw, h, 4)}" fill="${col}"/>` : `<rect x="${xc(i) - bw / 2}" y="${yTop}" width="${bw}" height="${h}" fill="${col}"/>`;
      });
    }
  }
  const svg = `<svg class="chart" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.title || 'Gráfico')}">${g}${marks}<rect class="hit" x="${padL}" y="${padT}" width="${pw}" height="${ph}" fill="transparent"/></svg>`;
  return { svg, geom: { padL, band, n, xc } };
}
const Tip = {
  el: null,
  show(html, x, y) {
    if (!this.el) { this.el = document.createElement('div'); this.el.className = 'tip'; document.body.appendChild(this.el); }
    this.el.innerHTML = html; this.el.style.display = 'block';
    const r = this.el.getBoundingClientRect();
    let left = x + 14, top = y + 14;
    if (left + r.width > innerWidth - 8) left = x - r.width - 14;
    if (top + r.height > innerHeight - 8) top = y - r.height - 14;
    this.el.style.left = left + 'px'; this.el.style.top = top + 'px';
  },
  hide() { if (this.el) this.el.style.display = 'none'; }
};
function legendHtml(series) {
  if (series.length < 2) return '';
  return `<div class="legend">${series.map((s, i) => `<span><i style="background:${s.color || SERIES[i]}"></i>${esc(s.name)}</span>`).join('')}</div>`;
}
/** monta gráfico interativo num elemento */
function mountChart(el, spec) {
  const fmt = spec.fmt || fmtMoney;
  const has = spec.series.some(s => s.values.some(v => num(v) !== null));
  if (!spec.labels.length || !has) { el.innerHTML = `<div class="chart-empty">${spec.empty || 'Sem dados para o período.'}</div>`; return; }
  const W = Math.max(280, el.clientWidth || 600), H = spec.height || 240;
  const { svg, geom } = svgChart(spec, W, H);
  el.innerHTML = legendHtml(spec.series) + svg + `<button class="link small tbl-toggle" type="button">Ver tabela</button><div class="chart-table" hidden></div>`;
  const s = $('svg', el), hit = $('.hit', s), xh = $('.xhair', s);
  const onMove = ev => {
    const pt = s.getBoundingClientRect(); const sx = (ev.clientX - pt.left) * (W / pt.width);
    const i = Math.max(0, Math.min(geom.n - 1, Math.floor((sx - geom.padL) / geom.band)));
    if (xh) { xh.setAttribute('x1', geom.xc(i)); xh.setAttribute('x2', geom.xc(i)); xh.style.display = ''; }
    const rows = spec.series.map((se, si) => `<div class="tip-row"><i style="background:${se.color || SERIES[si]}"></i><span>${esc(se.name)}</span><b>${num(se.values[i]) === null ? '—' : esc(fmt(se.values[i]))}</b></div>`).join('');
    const total = spec.kind === 'stack' ? `<div class="tip-row total"><span>Total</span><b>${esc(fmt(spec.series.reduce((a, se) => a + (num(se.values[i]) || 0), 0)))}</b></div>` : '';
    Tip.show(`<div class="tip-h">${esc(spec.fullLabels?.[i] || spec.labels[i])}</div>${rows}${total}`, ev.clientX, ev.clientY);
  };
  hit.addEventListener('mousemove', onMove);
  hit.addEventListener('mouseleave', () => { Tip.hide(); if (xh) xh.style.display = 'none'; });
  hit.addEventListener('touchstart', e => onMove(e.touches[0]), { passive: true });
  if (spec.onPick) { hit.style.cursor = 'pointer'; hit.addEventListener('click', ev => { const pt = s.getBoundingClientRect(); const i = Math.max(0, Math.min(geom.n - 1, Math.floor(((ev.clientX - pt.left) * (W / pt.width) - geom.padL) / geom.band))); Tip.hide(); spec.onPick(i); }); }
  $('.tbl-toggle', el).onclick = e => {
    const t = $('.chart-table', el); t.hidden = !t.hidden; e.target.textContent = t.hidden ? 'Ver tabela' : 'Ocultar tabela';
    if (!t.hidden && !t.innerHTML) t.innerHTML = `<table class="mini"><thead><tr><th></th>${spec.series.map(se => `<th>${esc(se.name)}</th>`).join('')}</tr></thead><tbody>${spec.labels.map((l, i) => `<tr ${spec.onPick ? `class="clic" data-pick="${i}"` : ''}><td>${esc(spec.fullLabels?.[i] || l)}</td>${spec.series.map(se => `<td class="r">${num(se.values[i]) === null ? '—' : esc(fmt(se.values[i]))}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (spec.onPick) $$('[data-pick]', t).forEach(r => r.onclick = () => spec.onPick(+r.dataset.pick));
  };
}
/** barras horizontais (ranking) em HTML */
function hbarHtml(items, fmt = fmtMoney, max = 8) {
  if (!items.length) return '<div class="chart-empty">Sem dados.</div>';
  const m = Math.max(...items.map(i => i.value), 1), extra = items.length - max;
  return `<div class="hbars">${items.map((i, k) => `<div class="hbar${i.attr ? ' clic' : ''}${k >= max ? ' hb-x' : ''}" ${k >= max ? 'hidden' : ''} ${i.attr || ''} title="${esc(i.label)}: ${esc(fmt(i.value))}"><span class="hbar-l">${esc(i.label)}</span><span class="hbar-t"><span style="width:${Math.max(1.5, i.value / m * 100)}%;background:${i.color || 'var(--s1)'}"></span></span><span class="hbar-v">${esc(fmt(i.value))}</span></div>`).join('')}${extra > 0 ? `<button type="button" class="link small hb-more" data-n="${extra}">+ ${extra} outros</button>` : ''}</div>`;
}
document.addEventListener('click', ev => {
  const b = ev.target.closest('.hb-more'); if (!b) return;
  const abrir = !b.dataset.o; b.parentNode.querySelectorAll('.hb-x').forEach(x => x.hidden = !abrir);
  b.dataset.o = abrir ? '1' : ''; b.textContent = abrir ? 'Recolher' : `+ ${b.dataset.n} outros`;
});

/** listas com "+N": os itens além do limite ficam escondidos e um botão abre/recolhe.
 *  Uso: `<div data-mxw><ul>${mxItens(htmls, 8)}</ul>${mxBtn(htmls.length, 8, 'alerta(s)')}</div>` */
const mxItens = (arr, max) => arr.map((h, k) => k >= max ? String(h).replace(/^(\s*<[a-z0-9]+)/i, '$1 data-mx hidden') : h).join('');
const mxBtn = (total, max, rot = 'item(ns)') => total > max ? `<button type="button" class="link small mx-more" data-n="${total - max}" data-r="${esc(rot)}">+ ${total - max} ${esc(rot)} · ver todos</button>` : '';
document.addEventListener('click', ev => {
  const b = ev.target.closest('.mx-more'); if (!b) return;
  ev.preventDefault();
  const w = b.closest('[data-mxw]') || b.parentNode, abrir = !b.dataset.o;
  w.querySelectorAll('[data-mx]').forEach(x => x.hidden = !abrir);
  b.dataset.o = abrir ? '1' : ''; b.textContent = abrir ? 'Recolher' : `+ ${b.dataset.n} ${b.dataset.r} · ver todos`;
});

/** barra segmentada (distribuição por status) */
function segBar(parts) {
  const tot = parts.reduce((s, p) => s + p.value, 0);
  if (!tot) return '<div class="chart-empty">Sem registros.</div>';
  return `<div class="segbar">${parts.filter(p => p.value).map(p => `<span ${p.attr || ''} class="${p.attr ? 'clic' : ''}" style="flex:${p.value};background:${p.color}" title="${esc(p.label)}: ${p.value}"></span>`).join('')}</div>
  <div class="seglegend">${parts.filter(p => p.value).map(p => `<span ${p.attr || ''} class="${p.attr ? 'clic' : ''}"><i style="background:${p.color}"></i>${esc(p.label)} <b>${p.value}</b> <em>${fmtPct(p.value / tot)}</em></span>`).join('')}</div>`;
}
/* =====================================================================
   Componentes de interface: ícones, avisos, janelas, formulários, tabelas
   ===================================================================== */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  scale: '<path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 7h18"/><path d="m6 7-3 7a3 3 0 0 0 6 0Z"/><path d="m18 7-3 7a3 3 0 0 0 6 0Z"/>',
  gavel: '<path d="m14 13-7.5 7.5a2.1 2.1 0 0 1-3-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
  stamp: '<path d="M5 21h14"/><path d="M5 17h14v-2a2 2 0 0 0-2-2h-3l-.6-3.2A3.5 3.5 0 1 0 9.6 9.8L9 13H7a2 2 0 0 0-2 2Z"/>',
  landmark: '<path d="M3 21h18"/><path d="M5 21V10M9 21V10M15 21V10M19 21V10"/><path d="M12 3 3 8h18Z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 21v-4h6v4"/><path d="M8 7h.01M12 7h.01M16 7h.01M8 11h.01M12 11h.01M16 11h.01M8 15h.01M16 15h.01"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M17 6l3 3M14 9l2 2"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  sync: '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5"/><path d="M5 3h14"/>',
  printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6Z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  chevR: '<path d="m9 6 6 6-6 6"/>', chevL: '<path d="m15 6-6 6 6 6"/>', chevD: '<path d="m6 9 6 6 6-6"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  whatsapp: '<path d="M3 21l1.7-5A9 9 0 1 1 8 19.4Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2Z"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;

const UI = {
  toast(msg, kind = 'ok', ms = 3800) {
    let host = $('#toasts'); if (!host) { host = document.createElement('div'); host.id = 'toasts'; document.body.appendChild(host); }
    const t = document.createElement('div'); t.className = 'toast ' + kind; t.innerHTML = `${icon(kind === 'ok' ? 'check' : 'alert')}<span>${esc(msg)}</span>`;
    host.appendChild(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, ms);
  },
  syncBadge() {
    const b = $('#syncBadge'); if (!b) return;
    if (!Session.remote) { b.className = 'sync local'; b.innerHTML = `${icon('layers')}<span>Modo local</span>`; b.title = 'Dados guardados apenas neste navegador'; return; }
    const pend = DB.outbox.length;
    if (DB.syncing) { b.className = 'sync busy'; b.innerHTML = `${icon('sync', 'spin')}<span>Sincronizando…</span>`; }
    else if (pend) { b.className = 'sync warn'; b.innerHTML = `${icon('clock')}<span>${pend} pendente(s)</span>`; }
    else { b.className = 'sync ok'; b.innerHTML = `${icon('check')}<span>Sincronizado</span>`; }
    b.title = DB.lastSync ? 'Última sincronização: ' + fmtDateTime(DB.lastSync) : '';
  },
  /* ---------- janela modal ---------- */
  modal({ title, sub = '', body, foot = '', wide = false, onOpen }) {
    if (UI._rev0 === undefined) UI._rev0 = DB.rev;
    UI.closeModal();
    const m = document.createElement('div'); m.className = 'modal-bg'; m.id = 'modal';
    m.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true"><header><div><h3>${esc(title)}</h3>${sub ? `<p>${sub}</p>` : ''}</div><button class="icon-btn" data-close aria-label="Fechar">${icon('x')}</button></header><div class="modal-body">${body}</div>${foot ? `<footer>${foot}</footer>` : ''}</div>`;
    document.body.appendChild(m); document.body.classList.add('noscroll');
    // fecha ao clicar no fundo só se o clique COMEÇOU no fundo: selecionar o texto de um campo e soltar o mouse fora da janela não a fecha mais
    let noFundo = false; m.addEventListener('mousedown', e => { noFundo = e.target === m; });
    m.addEventListener('click', e => { if ((e.target === m && noFundo) || e.target.closest('[data-close]')) UI.closeModal(); });
    setTimeout(() => { const f = $('input:not([type=hidden]):not([type=checkbox]),select,textarea', m); f && f.focus(); }, 30);
    onOpen && onOpen(m); setTimeout(() => { try { AuditCons.selo(); } catch (_) {} }, 0); return m;
  },
  /** resolve quando o modal for fechado */
  /** resolve quando o modal for fechado; 'substituido' se outra janela tomou o lugar dele */
  aguardar(m) { return new Promise(r => { const t = setInterval(() => { if (!m.isConnected) { clearInterval(t); r($('#modal') ? 'substituido' : undefined); } }, 300); }); },
  closeModal() {
    $('#modal')?.remove(); document.body.classList.remove('noscroll');
    // se algo foi gravado enquanto a janela estava aberta, redesenha a tela por trás ao fechar (listas e cards não ficam desatualizados)
    setTimeout(() => { try { AuditCons.selo(); } catch (_) {} if (!$('#modal') && UI._rev0 !== undefined) { const mudou = DB.rev !== UI._rev0; UI._rev0 = undefined; if (mudou) try { App.render(true); } catch (_) {} } }, 0);
  },
  confirm(msg, okLabel = 'Confirmar', danger = true) {
    return new Promise(res => {
      const m = UI.modal({ title: 'Confirmação', body: `<p class="confirm-msg">${msg}</p>`, foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn ${danger ? 'danger' : 'primary'}" id="cfOk">${esc(okLabel)}</button>` });
      $('#cfOk', m).onclick = () => { UI.closeModal(); res(true); };
      m.addEventListener('click', e => { if (e.target.closest('[data-close]') || (e.target === m && !m.isConnected)) res(false); });
      new MutationObserver((_, o) => { if (!m.isConnected) { o.disconnect(); res(false); } }).observe(document.body, { childList: true });
    });
  },
  /* ---------- formulário a partir do esquema ---------- */
  field(f, v, ctx = {}) {
    const id = 'f_' + f.k, req = f.req ? ' required' : '', ro = f.calc ? ' readonly tabindex="-1"' : '';
    const lab = `<label for="${id}">${esc(f.label)}${f.req ? ' <b class="req">*</b>' : ''}${f.calc ? ' <em class="calc">automático</em>' : ''}</label>`;
    const hint = f.hint ? `<small>${esc(f.hint)}</small>` : '';
    const gap = isGap(v) ? ' gap' : '';
    let inp = '';
    if (f.type === 'by') return `<div class="fld"><label>${esc(f.label)}</label><div class="muted" style="padding:8px 0">${ctx.rec ? quemJuntou(v, ctx.rec) : 'você, ao salvar'}</div></div>`;
    if (f.type === 'stamp') return `<div class="fld"><label>${esc(f.label)}</label><div class="muted" style="padding:8px 0">${v ? esc(fmtDateTime(v)) : 'ao salvar'}${ctx.rec?.createdBy ? '' : ''}</div></div>`;
    switch (f.type) {
      case 'long': inp = `<textarea id="${id}" name="${f.k}" rows="3"${req}>${esc(v)}</textarea>`; break;
      case 'select': {
        const opts = f.opts.map((o, i) => `<option value="${esc(o)}" ${String(v ?? '') === o ? 'selected' : ''}>${esc(f.labels?.[i] || o)}</option>`).join('');
        const extra = v && !f.opts.includes(v) ? `<option selected value="${esc(v)}">${esc(v)}</option>` : '';
        inp = `<select id="${id}" name="${f.k}"${req}><option value="">—</option>${opts}${extra}</select>`; break;
      }
      case 'bool': return `<div class="fld check ${f.w === 'full' ? 'full' : ''}"><label class="switch"><input type="checkbox" id="${id}" name="${f.k}" ${v ? 'checked' : ''}><span></span>${esc(f.label)}</label>${hint}</div>`;
      case 'date': inp = isISO(v) || !v ? `<input type="date" id="${id}" name="${f.k}" value="${esc(v || '')}"${req}${ro}>` : `<input type="text" id="${id}" name="${f.k}" value="${esc(v)}" placeholder="dd/mm/aaaa"${req}>`; break;
      case 'time': inp = `<input type="time" id="${id}" name="${f.k}" value="${esc(v || '')}">`; break;
      case 'comp': inp = `<input type="text" id="${id}" name="${f.k}" value="${esc(/^\d{4}-\d{2}$/.test(v || '') ? fmtComp(v) : (v ?? ''))}" placeholder="MM/AAAA" inputmode="numeric"${req}>`; break;
      case 'money': case 'num': inp = `<input type="text" id="${id}" name="${f.k}" inputmode="decimal" value="${esc(num(v) !== null ? (f.type === 'money' ? num(v).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(num(v)).replace('.', ',')) : (v ?? ''))}"${req}${ro}>`; break;
      case 'email': inp = `<input type="email" id="${id}" name="${f.k}" value="${esc(v)}" autocomplete="off"${req}>`; break;
      case 'tel': inp = `<input type="tel" id="${id}" name="${f.k}" value="${esc(v)}">`; break;
      case 'link': inp = `<input type="url" id="${id}" name="${f.k}" value="${esc(v)}" placeholder="https://drive.google.com/…">`; break;
      case 'doc': inp = `<input type="text" id="${id}" name="${f.k}" value="${esc(isGap(v) ? v : fmtDoc(v))}" inputmode="numeric"${req}>`; break;
      case 'cnj': inp = `<input type="text" id="${id}" name="${f.k}" value="${esc(fmtCNJ(v))}" placeholder="0000000-00.0000.0.00.0000" inputmode="numeric"${req}>`; break;
      case 'contrato': {
        const list = DB.where('contratos', c => c.empresaId === ctx.empresaId).sort((a, b) => String(a.codigo).localeCompare(b.codigo));
        inp = `<input list="dl_${id}" id="${id}" name="${f.k}" value="${esc(v)}"${req}><datalist id="dl_${id}">${list.map(c => `<option value="${esc(c.codigo)}">${esc(c.unidade || c.grupo || c.tomador || '')}</option>`).join('')}</datalist>`; break;
      }
      case 'cliente': {
        const list = DB.all('clientes').sort((a, b) => a.nome.localeCompare(b.nome));
        inp = `<select id="${id}" name="${f.k}"><option value="">— nenhum —</option>${list.map(c => `<option value="${c.id}" ${v === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select>`; break;
      }
      case 'clientes': {
        const sel = new Set(v || []); const list = DB.all('clientes').sort((a, b) => a.nome.localeCompare(b.nome));
        inp = `<div class="chips-select" id="${id}" data-name="${f.k}">${list.map(c => `<label class="chip-opt"><input type="checkbox" value="${c.id}" ${sel.has(c.id) ? 'checked' : ''}><span>${esc(c.nome)}</span></label>`).join('') || '<span class="muted small">Nenhum cliente cadastrado ainda.</span>'}<button type="button" class="chip-add" data-newcliente>${icon('plus')} Novo cliente</button></div>`; break;
      }
      default: inp = `<input type="text" id="${id}" name="${f.k}" value="${esc(v)}"${req}${ro}>`;
    }
    return `<div class="fld${f.type === 'long' || f.w === 'full' ? ' full' : ''}${gap}">${lab}${inp}${hint}</div>`;
  },
  form(schema, rec = {}, ctx = {}) { return `<form class="grid-form" novalidate>${schema.fields.map(f => UI.field(f, rec[f.k], { ...ctx, rec: ctx.rec || (rec.id ? rec : null) })).join('')}</form>`; },
  readForm(form, schema, base = {}) {
    const r = { ...base }; const errs = [];
    for (const f of schema.fields) {
      if (f.calc) continue;
      if (f.type === 'clientes') { r[f.k] = $$(`#f_${f.k} input:checked`, form).map(i => i.value); if (f.req && !r[f.k].length) errs.push(f.label); continue; }
      const el = form.elements[f.k]; if (!el) continue;
      let v = f.type === 'bool' ? el.checked : el.value.trim();
      if (f.type === 'money' || f.type === 'num') v = v === '' ? null : (num(v) ?? v);
      else if (f.type === 'date') v = v === '' ? null : (parseDate(v) || v);
      else if (f.type === 'comp') v = v === '' ? null : (parseComp(v) || v);
      else if (f.type === 'doc') v = isGap(v) ? v : onlyDigits(v) || v;
      else if (f.type === 'cnj') v = onlyDigits(v);
      if (f.req && (v === '' || v === null)) errs.push(f.label);
      if (f.type === 'doc' && v && /^\d+$/.test(v) && !(v.length === 11 ? validCPF(v) : v.length === 14 ? validCNPJ(v) : false)) errs.push(f.label + ' (dígito verificador inválido)');
      if (f.type === 'cnj' && v && !validCNJ(v)) errs.push(f.label + ' (número CNJ inválido)');
      r[f.k] = v;
    }
    return { rec: r, errs };
  },
  /** abre o formulário de edição genérico */
  editRecord(coll, rec, { title, ctx = {}, onSaved, extraBase = {}, allowDelete = true, voltar } = {}) {
    const sc = SCHEMAS[coll], isNew = !rec?.id; rec = rec || {};
    const m = UI.modal({
      title: title || (isNew ? 'Novo(a) ' + sc.singular : 'Editar ' + sc.singular), wide: sc.fields.length > 8,
      body: UI.form(sc, rec, ctx),
      foot: `${!isNew && allowDelete ? `<button class="btn ghost danger-text" id="mDel">${icon('trash')} Excluir</button>` : ''}<span class="sp"></span>${voltar ? `<button class="btn ghost" id="mVoltar">${icon('chevL')} Voltar</button>` : `<button class="btn ghost" data-close>Cancelar</button>`}<button class="btn primary" id="mSave">${icon('check')} Salvar</button>`
    });
    if (voltar) { $('#mVoltar', m).onclick = () => voltar(); $('header [data-close]', m)?.addEventListener('click', ev => { ev.stopPropagation(); voltar(); }); }
    const form = $('form', m);
    $('[data-newcliente]', m)?.addEventListener('click', () => {
      const snap = UI.readForm(form, sc, { ...rec, ...extraBase }).rec;
      UI.editRecord('clientes', null, { onSaved: c => { snap.clienteIds = [...(snap.clienteIds || []), c.id]; UI.editRecord(coll, snap, { title, ctx, onSaved, extraBase, allowDelete, voltar }); } });
    });
    $('#mSave', m).onclick = async () => {
      const { rec: r, errs } = UI.readForm(form, sc, { ...rec, ...extraBase });
      if (errs.length) { UI.toast('Verifique: ' + errs.join(', '), 'bad', 5000); return; }
      if (sc.key && r[sc.key]) {
        const dup = DB.where(coll, x => x.id !== r.id && x[sc.key] === r[sc.key] && (!r.empresaId || x.empresaId === r.empresaId));
        if (dup.length) { UI.toast(`Já existe um registro com ${sc.fields.find(f => f.k === sc.key).label} “${r[sc.key]}”.`, 'bad'); return; }
      }
      derive(coll, r);
      const [saved] = await DB.save(coll, r); UI.closeModal(); UI.toast('Salvo com sucesso.');
      onSaved ? onSaved(saved) : App.render();
      if (voltar) voltar();
    };
    $('#mDel', m)?.addEventListener('click', async () => {
      if (!await UI.confirm(`Excluir este(a) ${sc.singular}? Esta ação não pode ser desfeita.`, 'Excluir')) return;
      await DB.remove(coll, rec.id); UI.toast('Registro excluído.'); App.render();
      if (voltar) voltar();
    });
    if (coll === 'empresas' || coll === 'clientes') RFB.attach(m, coll);
    if (coll === 'clientes') CliDocs.attach(m, rec);
    return m;
  },
  /* ---------- célula formatada ---------- */
  cell(f, v) {
    if (v === null || v === undefined || v === '') return '<span class="nil">—</span>';
    if (isGap(v)) return `<span class="gapcell" title="${esc(v)}">${icon('alert')} não identificado</span>`;
    switch (f.type) {
      case 'money': return num(v) === null ? esc(v) : `<span class="mono ${f.k === 'diferenca' && num(v) < 0 ? 'neg' : f.k === 'diferenca' && num(v) > 0 ? 'pos' : ''}">${esc(fmtMoney(v))}</span>`;
      case 'num': return `<span class="mono">${esc(fmtNum(v))}</span>`;
      case 'date': return esc(fmtDate(v));
      case 'stamp': return `<span class="nowrap">${esc(fmtDateTime(v))}</span>`;
      case 'comp': return esc(fmtComp(v));
      case 'doc': return esc(fmtDoc(v));
      case 'cnj': return `<span class="mono">${esc(fmtCNJ(v))}</span>`;
      case 'bool': return v ? icon('check') : '';
      case 'link': return `<a href="${esc(v)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${icon('link')} abrir</a>`;
      case 'contrato': return `<span class="tag">${esc(v)}</span>`;
    }
    if (['status', 'risco', 'impacto', 'aprovado'].includes(f.k) || f.type === 'select' && f.opts === SIM_NAO) return pill(v);
    const s = String(v); return s.length > 90 ? `<span title="${esc(s)}">${esc(s.slice(0, 88))}…</span>` : esc(s);
  }
};
function pill(v) {
  const n = norm(v); let k = 'neutral';
  if (/^(cumprido|concluido|validado|sim|ativo|aprovado)/.test(n)) k = 'good';
  else if (/critico|^nao cumprido|^nao$|^alto/.test(n)) k = 'critical';
  else if (/^parcial|^medio|em andamento|suspens|sobrest/.test(n)) k = 'warning';
  else if (/pendente|nao verificad|analise/.test(n)) k = 'serious';
  else if (/^baixo/.test(n)) k = 'info';
  return `<span class="pill ${k}">${esc(v)}</span>`;
}

/* ---------- Tabela de dados (busca, filtros, ordenação, paginação) ---------- */
const TableState = {};
function dataTable(host, { id, coll, rows, schema, onOpen, filters = [], actions = '', tools = '', sortDefault = null, sortDir = 1, emptyMsg = 'Nenhum registro.', cols }) {
  const st = TableState[id] = TableState[id] || { q: '', sort: sortDefault, dir: sortDir, page: 0, f: {} };
  const fields = cols ? cols.map(k => schema.fields.find(f => f.k === k)) : schema.fields.filter(f => f.list);
  const draw = () => {
    let list = rows.slice();
    if (st.q) { const q = norm(st.q); list = list.filter(r => schema.fields.some(f => norm(r[f.k]).includes(q))); }
    filters.forEach(fl => { const v = st.f[fl.k]; if (v) list = list.filter(r => (fl.get ? fl.get(r) : r[fl.k]) === v); });
    if (st.sort) {
      const f = schema.fields.find(x => x.k === st.sort);
      list.sort((a, b) => {
        let x = a[st.sort], y = b[st.sort];
        if (f && (f.type === 'money' || f.type === 'num')) { x = num(x) ?? -Infinity; y = num(y) ?? -Infinity; return (x - y) * st.dir; }
        return String(x ?? '').localeCompare(String(y ?? ''), 'pt-BR', { numeric: true }) * st.dir;
      });
    }
    host._list = list; // lista filtrada e ordenada (usada na impressão)
    const per = 50, pages = Math.max(1, Math.ceil(list.length / per)); st.page = Math.min(st.page, pages - 1);
    const slice = list.slice(st.page * per, st.page * per + per);
    const moneyF = fields.filter(f => f.type === 'money');
    const totals = moneyF.length ? `<tr class="totals"><td colspan="1">Total (${list.length})</td>${fields.slice(1).map(f => f.type === 'money' ? `<td class="r mono">${esc(fmtMoney(list.reduce((s, r) => s + (num(r[f.k]) || 0), 0)))}</td>` : '<td></td>').join('')}</tr>` : '';
    $('.dt-body', host).innerHTML = slice.length ? `<div class="table-wrap"><table class="dt"><thead><tr>${fields.map(f => `<th data-sort="${f.k}" class="${f.type === 'money' || f.type === 'num' ? 'r' : ''}">${esc(f.label.replace(/ \(R\$\)/, ''))}${st.sort === f.k ? (st.dir > 0 ? ' ▲' : ' ▼') : ''}</th>`).join('')}</tr></thead><tbody>${slice.map(r => `<tr data-id="${r.id}">${fields.map(f => `<td class="${f.type === 'money' || f.type === 'num' ? 'r' : ''} ${f.type === 'long' ? 'wrap' : ''}">${f.cel ? f.cel(r[f.k], r) : UI.cell(f, r[f.k])}</td>`).join('')}</tr>`).join('')}${st.page === pages - 1 ? totals : ''}</tbody></table></div>
      ${pages > 1 ? `<div class="pager"><button class="btn ghost sm" data-pg="-1" ${st.page ? '' : 'disabled'}>${icon('chevL')}</button><span>Página ${st.page + 1} de ${pages} · ${list.length} registros</span><button class="btn ghost sm" data-pg="1" ${st.page < pages - 1 ? '' : 'disabled'}>${icon('chevR')}</button></div>` : `<div class="pager"><span>${list.length} registro(s)</span></div>`}` : `<div class="empty">${icon('list')}<p>${rows.length ? 'Nenhum resultado para o filtro.' : emptyMsg}</p></div>`;
    $$('th[data-sort]', host).forEach(th => th.onclick = () => { st.dir = st.sort === th.dataset.sort ? -st.dir : 1; st.sort = th.dataset.sort; draw(); });
    // abre sempre a versão mais recente do registro (a lista pode ter sido montada antes de uma gravação)
    $$('tr[data-id]', host).forEach(tr => tr.onclick = () => { if (!onOpen) return; const r = rows.find(x => x.id === tr.dataset.id); onOpen((coll && DB.get(coll, tr.dataset.id)) || (r && DB.find(r.id)) || r); });
    $$('[data-pg]', host).forEach(b => b.onclick = () => { st.page += +b.dataset.pg; draw(); });
  };
  host.innerHTML = `<div class="dt-tools"><div class="search">${icon('search')}<input type="search" placeholder="Buscar…" value="${esc(st.q)}"></div>${filters.map(fl => `<select data-filter="${fl.k}"><option value="">${esc(fl.label)}: todos</option>${fl.opts.map(o => `<option ${st.f[fl.k] === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`).join('')}${tools}<span class="sp"></span>${actions}</div><div class="dt-body"></div>`;
  $('.search input', host).oninput = e => { st.q = e.target.value; st.page = 0; draw(); };
  $$('[data-filter]', host).forEach(s => s.onchange = () => { st.f[s.dataset.filter] = s.value; st.page = 0; draw(); });
  draw();
}
/* =====================================================================
   Aplicação: login, estrutura, rotas, painel geral, clientes, agenda,
   acessos e configurações
   ===================================================================== */
const BRAND = {
  logoDark: 'brasao.png', logoLight: 'brasao-claro.png',
  caption: 'Advocacia e Consultoria Jurídica'
};
const escritorio = () => DB.get('config', 'escritorio') || { id: 'escritorio', nome: 'Amorim Firmo', subtitulo: BRAND.caption };
/** nome para cabeçalhos: sem "Advocacia e Consultoria Jurídica", que já vai na legenda */
const nomeMarca = () => String(escritorio().nome || 'Amorim Firmo').replace(/[\s,–—-]*(sociedade de advogados|advocacia)(\s*(e|&)\s*consultoria(\s+jur[ií]dica)?)?\s*$/i, '').trim() || 'Amorim Firmo';
/** OAB sempre no formato "OAB/PB 33.255" */
const oabFmt = (v = escritorio().oab) => { v = String(v || '').trim(); if (!v || /oab/i.test(v)) return v; const d = onlyDigits(v), uf = (v.match(/\b([A-Z]{2})\b/) || [])[1] || ((escritorio().advogados || [])[0]?.uf || 'PB').toUpperCase(); return d ? `OAB/${uf} ${d.length > 3 ? d.slice(0, -3) + '.' + d.slice(-3) : d}` : v; };

const App = {
  pendentes: 0,
  async start() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
    if (!Session.load()) return App.loginScreen();
    await DB.init();
    App.boot();
    // confirma no servidor se este usuário é o desenvolvedor (mostra ou esconde a Gestão do App)
    if (Session.remote && Session.isAdmin) api('whoami').then(w => { const d = !!w.dev; if (d !== (Session.user.dev === true)) { Session.user = { ...Session.user, dev: d }; Session.save(); if (Session.isStaff) { App.shell(); App.render(true); } } }).catch(() => {});
    if (Session.remote) DB.pull().then(() => { if (!Session.isStaff && Portal.ctxs().length !== Portal._n) Portal.shell(); else App.render(true); DB.flush(); }).catch(e => { if (e.code === 'AUTH') App.logout(); else UI.toast('Trabalhando com os dados guardados neste aparelho (sem conexão).', 'warn'); });
  },
  boot() {
    document.body.className = Session.isStaff ? 'staff' : 'client';
    if (!Session.isStaff) { Portal.shell(); return; }
    App.shell(); App._nav = 0; window.onhashchange = () => { App._nav++; App.render(); }; App.render();
    App.checkPendentes();
    Tarefa.iniciar();
    setTimeout(() => AuditCons.aplicarCorrecoes().catch(() => {}), 4000);
    Escritorio.check().then(() => {
      const pend = ls.get('escPend'); if (pend && Session.isDev) { ls.del('escPend'); if (pend.error) UI.toast('Conexão cancelada.', 'warn'); else return Escritorio.receber(pend.code, pend.state); }
      App.render(true);
      DJEN.auto();
    });
    if (!Session.remote) DJEN.auto();
  },
  async checkPendentes() {
    if (!Session.isDev || !Session.remote) return;
    try { const us = await api('users'); App.pendentes = us.filter(u => u.status === 'pendente').length; App.badge(); } catch { }
  },
  badge() { $$('.pend-badge').forEach(b => { b.textContent = App.pendentes; b.hidden = !App.pendentes; }); },
  async logout() { try { google.accounts.id.disableAutoSelect(); } catch { } try { sessionStorage.removeItem('af-ctx'); } catch (_) { } Session.clear(); location.hash = ''; App.loginScreen(); },

  /* ---------------- LOGIN (Google + código por e-mail + autorização) ---------------- */
  loginScreen() {
    document.body.className = 'login';
    const pronto = !!(apiUrl() && CONFIG.GOOGLE_CLIENT_ID);
    document.getElementById('root').innerHTML = `
    <div class="login-wrap">
      <section class="login-brand">
        <div class="lb-inner">
          <img src="${BRAND.logoLight}" alt="Brasão Amorim Firmo" class="lb-logo">
          <div class="caption">${BRAND.caption}</div>
          <p class="lb-tag">Gestão processual, acompanhamento do cliente e auditoria de contratos em um só lugar.</p>
        </div>
        <div class="lb-foot">versão ${APP_VERSAO} · © ${new Date().getFullYear()} Amorim Firmo<br><span class="dev-cred">${devIco(13)} Desenvolvido por <b>${DEV.nome}</b></span></div>
      </section>
      <section class="login-form">
        <div class="lf-card" id="lgCard">
          <img src="${BRAND.logoDark}" alt="" class="lf-logo-m">
          <div class="caption dark lf-cap-m">${BRAND.caption}</div>
          <div id="lgStepGoogle">
            <h1>Acesso restrito</h1>
            <p class="muted">Entre com sua conta Google. No primeiro acesso em cada aparelho, enviamos um código ao seu e-mail para confirmar que ele é seu.</p>
            <div id="gbtn" class="gbtn"></div>
            <p class="note" id="lgStatus">${pronto ? 'Carregando o login do Google…' : 'O login ainda não foi configurado: preencha o ID do cliente Google e a URL do Apps Script no arquivo <b>config.js</b> (veja CONFIGURAR-LOGIN.md).'}</p>
            ${apiUrl() ? `<button class="btn ghost block lg-cli" id="lgSemGoogle">${icon('search')} Sou cliente — consultar meus processos</button>` : ''}
          </div>
          <form id="lgStepEmail" class="stack" hidden>
            <h1>Consulte seus processos</h1>
            <p class="muted">Informe o <b>CPF</b> (ou CNPJ), o <b>telefone com DDD</b> ou o <b>e-mail</b> que você informou ao escritório. Para proteger seus dados, enviamos um código de acesso ao e-mail do seu cadastro.</p>
            <div class="fld"><label for="lgMail">CPF, telefone ou e-mail</label><input id="lgMail" required autocomplete="username" placeholder="000.000.000-00 · (83) 99999-9999 · seu@email.com"></div>
            <button class="btn primary block">${icon('mail')} Receber código no e-mail</button>
            <p class="note" id="lgCliSt"></p>
            <button type="button" class="link small" data-lgback>Sou do escritório — entrar com Google</button>
          </form>
          <form id="lgStepCode" class="stack" hidden>
            <h1 id="lgCodTit">Confirme seu e-mail</h1>
            <p class="muted" id="lgCodTxt"></p>
            <input id="lgCod" inputmode="numeric" maxlength="6" class="code-input" autocomplete="one-time-code" placeholder="000000" aria-label="Código de 6 dígitos">
            <button class="btn primary block" id="lgCodOk">${icon('key')} Confirmar e entrar</button>
            <p class="note" id="lgCodSt">Confira também a caixa de spam.</p>
            <div class="row-btns"><button type="button" class="link small" id="lgReenv">Reenviar código</button><button type="button" class="link small" data-lgback>Usar outra conta</button></div>
          </form>
          <form id="lgStepSenha" class="stack" hidden>
            <h1 id="lgSenTit">Bem-vindo(a) de volta</h1>
            <p class="muted" id="lgSenTxt"></p>
            <div class="fld"><label for="lgSen">Senha</label><div class="pw-wrap"><input id="lgSen" type="password" autocomplete="current-password" required><button type="button" class="pw-eye" data-eye="lgSen" aria-label="Mostrar senha">${icon('eye')}</button></div></div>
            <button class="btn primary block" id="lgSenOk">${icon('key')} Entrar</button>
            <p class="note" id="lgSenSt"></p>
            <div class="row-btns"><button type="button" class="link small" id="lgEsqueci">Esqueci minha senha</button><button type="button" class="link small" data-lgback>Usar outra conta</button></div>
          </form>
          <form id="lgStepNova" class="stack" hidden>
            <h1>Crie sua senha</h1>
            <p class="muted">E-mail confirmado! Agora crie uma senha para os próximos acessos — assim você não precisa mais esperar o código por e-mail.</p>
            <div class="fld"><label for="lgN1">Nova senha</label><div class="pw-wrap"><input id="lgN1" type="password" autocomplete="new-password" required><button type="button" class="pw-eye" data-eye="lgN1" aria-label="Mostrar senha">${icon('eye')}</button></div></div>
            <div class="fld"><label for="lgN2">Repita a senha</label><input id="lgN2" type="password" autocomplete="new-password" required></div>
            <ul class="pw-rules" id="lgRules"><li data-r="len">Pelo menos 8 caracteres</li><li data-r="let">Letras</li><li data-r="num">Números</li><li data-r="eq">As duas senhas iguais</li></ul>
            <button class="btn primary block" id="lgNovaOk">${icon('check')} Salvar senha e entrar</button>
            <p class="note" id="lgNovaSt"></p>
          </form>
          ${apiUrl() ? '' : `<div class="notice">${icon('alert')}<div><b>Servidor ainda não conectado.</b> Enquanto isso, você pode conhecer e usar o app em <b>modo local</b> (dados apenas neste navegador).</div></div>
          <button class="btn ghost block" id="lgLocal">${icon('layers')} Entrar em modo local</button>`}
        </div>
      </section>
    </div>`;
    const L = { email: '', nome: '', foto: '', idToken: null, viaGoogle: true, ref: '', ident: '' };
    const step = s => ['Google', 'Email', 'Code', 'Senha', 'Nova'].forEach(k => $('#lgStep' + k).hidden = k !== s);
    const aparelho = () => ls.get('aparelho', {});
    const entrar = async r => {
      Session.mode = 'remote'; Session.token = r.token; Session.user = { ...r.user, foto: r.user.foto || L.foto }; Session.save();
      const a = aparelho(); a[Session.user.email] = r.token; ls.set('aparelho', a);
      await DB.init(); try { await DB.pull(); } catch (e) { UI.toast(e.message, 'bad'); } App.boot(); UI.toast('Bem-vindo(a)!');
    };
    const pedirConsulta = async () => {
      const st = $('#lgCliSt'); st.textContent = 'Procurando seu cadastro…';
      try {
        const r = await api('consultaPedir', { ident: L.ident, esqueci: !!L.esqueci });
        L.ref = r.ref; L.email = r.destino; L.esqueci = false;
        if (r.status === 'senha') {
          $('#lgSenTit').textContent = r.nome ? `Olá, ${r.nome}!` : 'Bem-vindo(a) de volta';
          $('#lgSenTxt').innerHTML = `Digite a senha de <b>${esc(r.destino)}</b>.`; $('#lgSenSt').textContent = ''; $('#lgSen').value = ''; $('#lgSenOk').disabled = false;
          step('Senha'); $('#lgSen').focus(); st.textContent = ''; return;
        }
        $('#lgCodTit').textContent = r.nome ? `Olá, ${r.nome}!` : 'Confirme seu acesso';
        $('#lgCodTxt').innerHTML = `Enviamos um código de 6 dígitos para o e-mail do seu cadastro, <b>${esc(r.destino)}</b>. Digite-o abaixo para ver seus processos.`;
        $('#lgCod').disabled = false; $('#lgCodOk').disabled = false; $('#lgCodSt').textContent = `O código vale por ${r.validadeMin || 10} minutos; confira também a caixa de spam.`; step('Code'); $('#lgCod').focus(); st.textContent = '';
      } catch (e) { st.textContent = e.message; if (!$('#lgStepEmail').hidden) return; step('Email'); }
    };
    const pedirCodigo = async () => {
      if (L.ref) return pedirConsulta();
      const st = $('#lgCodSt'); st.textContent = 'Enviando o código para o seu e-mail…';
      $('#lgCodTxt').innerHTML = `Enviamos um código de 6 dígitos para <b>${esc(L.email)}</b>. Digite-o abaixo para liberar o acesso.`;
      $('#lgCodTit').textContent = 'Confirme seu e-mail'; $('#lgCod').disabled = false; $('#lgCodOk').disabled = false; step('Code');
      try {
        const r = await api(L.viaGoogle ? 'login' : 'requestCode', { email: L.email, idToken: L.idToken, nome: L.nome, foto: L.foto, aparelho: aparelho()[L.email] || '' });
        if (r.status === 'sessao') return entrar(r);
        if (r.status === 'pendente' || r.status === 'bloqueado') {
          $('#lgCodTit').textContent = r.status === 'pendente' ? 'Aguardando autorização' : 'Acesso bloqueado';
          $('#lgCodTxt').innerHTML = r.status === 'pendente' ? `Este app só pode ser usado com autorização do administrador. Seu pedido de acesso foi registrado para <b>${esc(L.email)}</b> e o administrador foi avisado por e-mail.` : `O acesso de <b>${esc(L.email)}</b> foi bloqueado pelo administrador.`;
          $('#lgCod').disabled = true; $('#lgCodOk').disabled = true; st.textContent = r.status === 'pendente' ? '⏳ Assim que for autorizado, entre novamente.' : '⛔ Fale com o escritório.';
          $('#lgReenv').textContent = 'Verificar de novo'; return;
        }
        st.textContent = `Código enviado. Ele vale por ${r.validadeMin || 10} minutos; confira também a caixa de spam.`; $('#lgCod').focus();
      } catch (e) { st.textContent = e.message; }
    };
    const onGoogle = resp => {
      L.idToken = resp.credential; L.viaGoogle = true;
      try { const p = JSON.parse(decodeURIComponent(escape(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))))); L.email = String(p.email || '').toLowerCase(); L.nome = p.name || ''; L.foto = p.picture || ''; if (!p.email_verified) { $('#lgStatus').textContent = 'Essa conta Google não tem e-mail verificado. Use outra conta.'; return; } } catch { }
      pedirCodigo();
    };
    if (pronto) {
      const ini = () => { try { google.accounts.id.initialize({ client_id: CONFIG.GOOGLE_CLIENT_ID, callback: onGoogle, auto_select: true, ux_mode: 'popup' }); google.accounts.id.renderButton($('#gbtn'), { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', locale: 'pt-BR', width: 280 }); $('#lgStatus').textContent = 'Somente pessoas autorizadas pelo administrador conseguem entrar.'; } catch { $('#lgStatus').textContent = 'Não foi possível carregar o login do Google.'; } };
      if (window.google?.accounts?.id) ini();
      else { const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = ini; s.onerror = () => $('#lgStatus').textContent = 'Não foi possível carregar o login do Google. Verifique a internet e recarregue a página.'; document.head.appendChild(s); }
    }
    $('#lgCod').oninput = e => e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6);
    $('#lgStepCode').onsubmit = async e => {
      e.preventDefault(); const st = $('#lgCodSt'), cod = $('#lgCod').value;
      if (cod.length !== 6) { st.textContent = 'Digite os 6 dígitos do código.'; return; }
      $('#lgCodOk').disabled = true; st.textContent = 'Conferindo…';
      try {
        const r = L.ref ? await api('consultaVerificar', { ref: L.ref, code: cod }) : await api('verifyCode', { email: L.email, code: cod });
        if (r.criarSenha) { L.sessao = r; $('#lgN1').value = $('#lgN2').value = ''; regras(); step('Nova'); $('#lgN1').focus(); return; }
        await entrar(r);
      } catch (err) { st.textContent = err.message; $('#lgCodOk').disabled = false; }
    };
    $('#lgStepSenha').onsubmit = async e => {
      e.preventDefault(); const st = $('#lgSenSt'); $('#lgSenOk').disabled = true; st.textContent = 'Conferindo…';
      try { await entrar(await api('senhaEntrar', { ref: L.ref, senha: $('#lgSen').value })); } catch (err) { st.textContent = err.message; $('#lgSenOk').disabled = false; $('#lgSen').select(); }
    };
    $('#lgEsqueci').onclick = () => { L.esqueci = true; step('Email'); pedirConsulta(); };
    const okSenha = (a, b) => ({ len: a.length >= 8, let: /[A-Za-zÀ-ú]/.test(a), num: /\d/.test(a), eq: !!a && a === b });
    const regras = () => { const o = okSenha($('#lgN1').value, $('#lgN2').value); $$('#lgRules li').forEach(li => li.classList.toggle('ok', o[li.dataset.r])); return Object.values(o).every(Boolean); };
    $('#lgN1').oninput = $('#lgN2').oninput = regras;
    $('#lgStepNova').onsubmit = async e => {
      e.preventDefault(); const st = $('#lgNovaSt');
      if (!regras()) { st.textContent = 'A senha ainda não atende a todos os itens acima.'; return; }
      $('#lgNovaOk').disabled = true; st.textContent = 'Salvando…';
      try { await api('senhaDefinir', { token: L.sessao.token, senha: $('#lgN1').value }); L.sessao.user.temSenha = true; await entrar(L.sessao); UI.toast('Senha criada. Nos próximos acessos, entre com e-mail e senha.', 'ok', 6000); }
      catch (err) { st.textContent = err.message; $('#lgNovaOk').disabled = false; }
    };
    $$('[data-eye]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.eye); i.type = i.type === 'password' ? 'text' : 'password'; });
    $('#lgReenv').onclick = pedirCodigo;
    $$('[data-lgback]').forEach(b => b.onclick = () => { try { google.accounts.id.disableAutoSelect(); } catch { } L.ref = ''; step('Google'); });
    $('#lgSemGoogle') && ($('#lgSemGoogle').onclick = () => step('Email'));
    // link direto da área do cliente (QR code da placa): .../?cliente abre já na tela do cliente
    if ($('#lgSemGoogle') && /[?&#]cliente\b/.test(location.search + location.hash)) step('Email');
    $('#lgStepEmail').onsubmit = e => { e.preventDefault(); L.ident = $('#lgMail').value.trim(); L.viaGoogle = false; L.idToken = null; if (L.ident) pedirConsulta(); };
    // link público (Instagram/Linktree): …/#/consulta abre direto a consulta do cliente
    if (/^#\/?consulta/.test(location.hash) && apiUrl()) step('Email');
    $('#lgLocal') && ($('#lgLocal').onclick = async () => {
      Session.mode = 'local'; Session.token = null; Session.user = { email: 'local', nome: 'Administrador', papel: 'admin' }; Session.save();
      await DB.init(); App.boot();
    });
  },

  /* ---------------- ESTRUTURA: sidebar + topo ---------------- */
  shell() {
    const u = Session.user;
    const foto = u.foto ? `<img class="avatar img" src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : `<span class="avatar">${esc((u.nome || u.email)[0].toUpperCase())}</span>`;
    document.getElementById('root').innerHTML = `
    <div class="app">
      <aside class="side" id="side">
        <button class="icon-btn side-close" id="btnClose" aria-label="Fechar menu">${icon('x')}</button>
        <a class="side-brand" href="#/painel"><img src="${BRAND.logoLight}" alt="Amorim Firmo"><div class="caption">${BRAND.caption}</div></a>
        <div class="side-profile">${foto}<div><b>${esc(u.nome || 'Usuário')}</b><small>${esc(u.email === 'local' ? 'modo local' : u.email)}</small><span class="role">${u.papel === 'admin' ? 'Administrador' : 'Equipe'}</span></div></div>
        <nav class="nav" id="nav"></nav>
        <div class="side-foot">
          <div id="conexSlot"></div>
          ${Session.isDev ? `<a href="#/gestao" class="side-btn" id="lnkGestao">${icon('settings')}<span>Gestão do App</span><em class="pend-badge" hidden>0</em></a>` : ''}
          <button class="side-btn danger" id="btnOut">${icon('logout')}<span>Sair</span></button>
          <div class="side-ver">versão ${APP_VERSAO} — Amorim Firmo<br><span class="dev-cred">${devIco(12)} por ${DEV.nome}</span><br><button class="link tiny" id="btnSobre">Sobre o App</button></div>
        </div>
      </aside>
      <div class="scrim" id="scrim"></div>
      <div class="main">
        <header class="top">
          <button class="menu-btn" id="btnMenu" aria-label="Abrir o menu">${icon('menu')}${u.foto ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : ''}<em class="pend-badge" hidden>0</em></button>
          <img src="${BRAND.logoDark}" class="top-logo" alt="Amorim Firmo">
          <div class="crumbs" id="crumbs"></div>
          <span class="sp"></span>
          <div class="gsearch">${icon('search')}<input id="gq" type="search" placeholder="Buscar processo, cliente, contrato…" autocomplete="off"><div class="gresults" id="gres" hidden></div></div>
          <button id="syncBadge" class="sync" title="Sincronizar agora"></button>
        </header>
        <main id="view" class="view"></main>
      </div>
    </div>`;
    $('#btnOut').onclick = async () => { if (await UI.confirm('Deseja sair do sistema?', 'Sair', false)) App.logout(); };
    $('#btnMenu').onclick = () => document.body.classList.add('side-open');
    $('#btnClose').onclick = $('#scrim').onclick = () => document.body.classList.remove('side-open');
    $('#btnSobre').onclick = () => App.sobre();
    $('#syncBadge').onclick = async () => { if (!Session.remote) return UI.toast('Modo local: os dados ficam apenas neste navegador. Use Gestão do App › Sistema › Backup para guardar uma cópia.', 'warn', 6000); try { await DB.flush(); await DB.pull(); App.render(true); UI.toast('Dados atualizados.'); } catch (e) { UI.toast(e.message, 'bad'); } };
    App.globalSearch(); UI.syncBadge(); App.badge(); Escritorio.badge();
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => $$('[data-chart]').length && App.render(true), 250); });
  },
  sobre() {
    UI.modal({ title: 'Sobre o App', sub: `Amorim Firmo · versão ${APP_VERSAO}`, body: `<div class="about"><img src="${BRAND.logoDark}" alt="" class="about-logo"><div class="caption dark">${BRAND.caption}</div>
      <p>Sistema de gestão do escritório: processos judiciais com acompanhamento pelo cliente e consultoria jurídica com auditoria de contratos, indicadores e relatórios.</p>
      <ul class="plain checks">${FUNCIONALIDADES.map(f => `<li>${icon('check')} ${esc(f)}</li>`).join('')}</ul>
      <p class="muted small">Dados protegidos conforme a LGPD: acesso apenas a pessoas autorizadas, cada cliente vê somente o que lhe diz respeito, e toda alteração fica registrada na trilha de auditoria.</p>
      <div class="dev-box"><span class="eyebrow">Desenvolvimento</span>${devIco(48)}<b>${DEV.nome} ©</b><span class="dev-lema">${DEV.lema}</span><div class="btn-row center"><a class="btn ghost sm" href="https://wa.me/${DEV.wa}" target="_blank" rel="noopener">${icon('whatsapp')} ${DEV.tel}</a><a class="btn ghost sm" href="mailto:${DEV.email}">${icon('mail')} ${DEV.email}</a></div><p class="muted small">Software protegido pela Lei 9.609/1998. Cópia, reprodução ou distribuição sem autorização são proibidas.</p></div></div>` });
  },
  nav(route) {
    const cnt = a => DB.where('processos', p => p.area === a && p.status !== 'Encerrado').length;
    const item = (href, ic, label, badge = '') => `<a href="#${href}" class="${route === href || (href !== '/painel' && route.startsWith(href)) ? 'on' : ''}">${icon(ic)}<span>${label}</span>${badge !== '' ? `<em>${badge}</em>` : ''}</a>`;
    $('#nav').innerHTML = `
      ${item('/painel', 'home', 'Visão geral')}
      <div class="nav-h">Cadastros</div>
      ${item('/clientes', 'users', 'Clientes', DB.all('clientes').length || '')}
      <div class="nav-h">Contencioso · Judicial</div>
      ${item('/judicial/todos', 'layers', 'Todos os processos', DB.where('processos', p => p.status !== 'Encerrado').length || '')}
      ${Object.entries(AREAS).map(([k, a]) => item('/judicial/' + k, a.icon, a.nome, cnt(k) || '')).join('')}
      ${item('/atendimentos', 'briefcase', 'Atendimentos', DB.where('atendimentos', x => x.esfera !== 'administrativo' && !/Ajuizado|Não prosseguiu/.test(x.status || '')).length || '')}
      ${item('/agenda', 'calendar', 'Agenda e prazos', DB.where('prazos', p => !p.concluido && daysUntil(p.data) !== null && daysUntil(p.data) <= 7).length || '')}
      <div class="nav-h">Contencioso · Administrativo</div>
      ${item('/administrativo', 'stamp', 'Demandas', Adm.abertas().length || '')}
      ${item('/adm-atendimentos', 'briefcase', 'Atendimentos', DB.where('atendimentos', x => x.esfera === 'administrativo' && !/Protocolado|Concluído|Não prosseguiu/.test(x.status || '')).length || '')}
      <div class="nav-h">Consultoria jurídica</div>
      ${item('/empresas', 'building', 'Empresas', DB.all('empresas').length || '')}
      ${item('/remessas', 'upload', 'Remessas mensais', Remessa.fila().length || '')}
      ${DB.all('achados').length ? item('/achados', 'alert', 'Achados de auditoria', DB.where('achados', x => achadoAberto(x) && /alto|cr[ií]tico/i.test(x.risco || '')).length || '') : ''}
      ${DB.all('empresas').sort((a, b) => (a.fantasia || a.razao).localeCompare(b.fantasia || b.razao)).map(e => `<a href="#/empresa/${e.id}" class="sub ${route.startsWith('/empresa/' + e.id) ? 'on' : ''}"><span>${esc(e.fantasia || e.razao)}</span></a>`).join('')}
`;
    $('#lnkGestao')?.classList.toggle('on', route.startsWith('/gestao'));
  },
  /** páginas de primeiro nível (menu) não têm "Voltar"; as de detalhe têm */
  TOPO: /^#?\/?(painel|judicial\/[a-z]+|agenda|atendimentos|administrativo|adm-atendimentos|clientes|empresas|achados|remessas|consulta|gestao(\/[a-z]+)?)?$/,
  voltar(parts) {
    if (App._nav > 0) { App._nav -= 2; history.back(); return; }
    const pai = [...parts].reverse().slice(1).find(p => p.href); location.hash = '#' + (pai ? pai.href : '/painel');
  },
  crumbs(parts) {
    const topo = App.TOPO.test(location.hash), h = location.hash, inicio = !h || /^#\/?(painel)?$/.test(h);
    const sec = /^#\/(administrativo|demanda|adm-atendimentos)/.test(h) || (/^#\/atendimento\//.test(h) && DB.get('atendimentos', h.split('/')[2])?.esfera === 'administrativo') ? 'adm' : /^#\/(judicial|processo|agenda|atendimentos?)/.test(h) ? 'jud' : /^#\/(empresa|achados|contrato|remessas)/.test(h) ? 'con' : '';
    if (sec) try { localStorage.setItem('af-painel-aba', sec); } catch (_) {}
    $('#crumbs').innerHTML = (topo ? (inicio ? '' : `<a class="back-btn" href="#/painel" title="Voltar à visão geral">${icon('chevL')}<span>Visão geral</span></a>`) : `<button class="back-btn" id="btnVoltar" title="Voltar à página anterior">${icon('chevL')}<span>Voltar</span></button>`) + parts.map((p, i) => i < parts.length - 1 && p.href ? `<a href="#${p.href}">${esc(p.t)}</a>` : `<b>${esc(p.t)}</b>`).join(`<span class="sep">/</span>`);
    $('#btnVoltar')?.addEventListener('click', () => App.voltar(parts));
  },
  render(keepScroll) {
    if (!Session.isStaff) return Portal.render();
    const route = (location.hash || '#/painel').slice(1).split('?')[0] || '/painel';
    const [, a, b, c] = route.split('/');
    if (a === 'consulta') { history.replaceState(null, '', '#/painel'); return App.render(); } // link do cliente aberto por alguém da equipe
    App.nav(route); document.body.classList.remove('side-open'); Tip.hide();
    const v = $('#view'); const y = scrollY;
    try {
      if (Session.remote && Escritorio.st && !Escritorio.st.conectado && a !== 'gestao') { Escritorio.gate(v); UI.syncBadge(); return; }
      if (a === 'painel' || !a) Views.painel(v);
      else if (a === 'judicial') Judicial.list(v, b || 'todos');
      else if (a === 'processo') Judicial.detail(v, b);
      else if (a === 'agenda') Views.agenda(v);
      else if (a === 'atendimentos') Atend.list(v, 'judicial');
      else if (a === 'adm-atendimentos') Atend.list(v, 'administrativo');
      else if (a === 'administrativo') Adm.list(v);
      else if (a === 'demanda') Adm.detail(v, b);
      else if (a === 'atendimento') Atend.detail(v, b, c || 'caso');
      else if (a === 'achados') Achados.view(v);
      else if (a === 'remessas') Remessa.view(v);
      else if (a === 'empresas') Consult.list(v);
      else if (a === 'empresa') Consult.workspace(v, b, c || 'painel');
      else if (a === 'clientes') Views.clientes(v);
      else if (a === 'gestao' && Session.isDev) Gestao.render(v, b || 'info');
      else Views.painel(v);
    } catch (e) { console.error(e); v.innerHTML = `<div class="empty">${icon('alert')}<p>Erro ao abrir esta tela: ${esc(e.message)}</p></div>`; }
    if (keepScroll) scrollTo(0, y); else scrollTo(0, 0);
    UI.syncBadge();
  },
  globalSearch() {
    const q = $('#gq'), res = $('#gres');
    q.oninput = () => {
      const t = norm(q.value); if (t.length < 2) { res.hidden = true; return; }
      const out = [];
      DB.all('processos').forEach(p => { const cl = clienteNomes(p); if (norm(p.numero + ' ' + fmtCNJ(p.numero) + ' ' + p.classe + ' ' + cl + ' ' + p.parteContraria).includes(t)) out.push({ h: '#/processo/' + p.id, i: AREAS[p.area]?.icon || 'scale', t: fmtCNJ(p.numero), s: cl || p.classe }); });
      DB.all('demandas').forEach(d => { const cl = clienteNomes(d); if (norm(d.tipo + ' ' + d.orgao + ' ' + d.numero + ' ' + cl + ' ' + d.interessados).includes(t)) out.push({ h: '#/demanda/' + d.id, i: 'stamp', t: d.tipo || 'Demanda administrativa', s: [cl, d.orgao].filter(Boolean).join(' · ') }); });
      DB.all('clientes').forEach(c => { if (norm(c.nome + ' ' + c.doc + ' ' + c.email).includes(t)) out.push({ h: '#/clientes?c=' + c.id, i: 'user', t: c.nome, s: fmtDoc(c.doc) }); });
      DB.all('empresas').forEach(e => { if (norm(e.razao + ' ' + e.fantasia + ' ' + e.cnpj).includes(t)) out.push({ h: '#/empresa/' + e.id, i: 'building', t: e.fantasia || e.razao, s: fmtDoc(e.cnpj) }); });
      DB.all('contratos').forEach(c => { if (norm(c.codigo + ' ' + c.unidade + ' ' + c.tomador + ' ' + c.numero + ' ' + c.grupo).includes(t)) out.push({ h: `#/empresa/${c.empresaId}/contratos?k=${c.id}`, i: 'file', t: c.codigo + ' · ' + (c.unidade || c.grupo || ''), s: c.tomador }); });
      res.innerHTML = out.slice(0, 12).map(o => `<a href="${o.h}">${icon(o.i)}<div><b>${esc(o.t)}</b><small>${esc(o.s || '')}</small></div></a>`).join('') || '<div class="muted small pad">Nada encontrado.</div>';
      res.hidden = false;
    };
    q.onblur = () => setTimeout(() => res.hidden = true, 200);
    res.onclick = () => { q.value = ''; res.hidden = true; };
  }
};
const FUNCIONALIDADES = [
  'Processos judiciais por área (Cível, Penal, Administrativo, Previdenciário e Trabalhista)',
  'Validação do número CNJ e identificação automática do tribunal',
  'Cadastro de processos pelos arquivos: a IA lê petições, decisões ou os autos, preenche o cadastro (partes, cliente, vara, classe, valor, movimentações, audiências e prazos) e guarda os arquivos no Drive do escritório por área',
  'Movimentações importadas do DataJud/CNJ, com sincronização diária automática',
  'Agenda de prazos, audiências e compromissos, com alertas',
  'Portal do cliente: acesso próprio e restrito, só aos próprios processos e às movimentações liberadas',
  'Aviso por e-mail ao cliente quando há nova movimentação (opcional por processo)',
  'Consultoria jurídica: empresas, contratos e auditoria em 10 abas (obrigações, mão de obra, materiais, financeiro, medições, indicadores, achados, documentos e aditivos)',
  '“Juntar documentos”: arraste contratos, aditivos e planilhas — o app guarda no Drive, lê com IA, liga ao contrato certo e sugere o preenchimento',
  'Intimações do DJEN pela OAB dos advogados do escritório, consultadas sozinhas todo dia: lançadas nos processos, e os processos ainda não cadastrados aparecem para cadastrar com um clique',
  'Cadastro de empresas e clientes pelo CNPJ, com dados da Receita Federal, ou direto pelos documentos',
  'Importação e exportação no formato da planilha de auditoria (Excel)',
  'Painel com evolução de receitas, custos, tributos, previdência, admissões e desligamentos',
  'Visão 360º do contrato e índice de completude documental',
  'Relatório de auditoria pronto para impressão/PDF com brasão do escritório',
  'Login com Google, código por e-mail e autorização prévia do administrador',
  'Sincronização entre aparelhos e funcionamento sem internet (PWA)',
  'Trilha de auditoria: quem incluiu, alterou ou excluiu cada dado'
];
/* ---------------- TELAS GERAIS ---------------- */
function kpi(label, value, sub = '', tone = '', href = '') {
  const tag = href ? 'a' : 'div';
  return `<${tag} class="kpi ${tone}" ${href ? `href="${href}"` : ''}><span class="kpi-l">${label}</span><span class="kpi-v">${value}</span>${sub ? `<span class="kpi-s">${sub}</span>` : ''}</${tag}>`;
}
const clienteNomes = p => (p.clienteIds || []).map(id => DB.get('clientes', id)?.nome).filter(Boolean).join(', ');
/** saudação do painel: "Bom dia, Dr. Nome" / "Boa tarde, Dra. Nome" (primeiro nome terminado em "a" → Dra.) */
const tratamento = nome => { const n = String(nome || '').trim().split(/\s+/)[0] || ''; return n ? `${saudacao()}, ${/a$/i.test(n) ? 'Dra.' : 'Dr.'} ${n}` : saudacao(); };
const saudacao = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
// vigente: término no futuro, ou sem término mas com status “Vigente” (término a confirmar, aguardando documento)
const contratoAtivo = c => !/encerrad|rescindid|extint/i.test(c.status || '') && !/encerrad/i.test(c.grupo || '') && (isISO(c.fim) ? daysUntil(c.fim) >= 0 : /vigente/i.test(c.status || ''));
const semVigencia = c => !isISO(c.fim) && !/encerrad|rescindid|extint/i.test((c.status || '') + (c.grupo || ''));
const achadoAberto = a => !/conclu|validad|n[aã]o aplic/i.test(a.status || '');

const Views = {
  painel(v) {
    App.crumbs([{ t: 'Visão geral' }]);
    const procs = DB.where('processos', p => p.status !== 'Encerrado');
    const prazos = DB.where('prazos', p => !p.demandaId && !p.concluido && isISO(p.data)).sort((a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || '')));
    const prox7 = prazos.filter(p => daysUntil(p.data) <= 7);
    const atras = prazos.filter(p => daysUntil(p.data) < 0);
    const venc90 = DB.where('contratos', c => isISO(c.fim) && daysUntil(c.fim) >= 0 && daysUntil(c.fim) <= 90);
    const achAlt = DB.where('achados', a => achadoAberto(a) && /alto|cr[ií]tico/i.test(a.risco || ''));
    const movs = DB.where('movimentos', m => !m.demandaId).sort((a, b) => String(b.data).localeCompare(String(a.data))).slice(0, 8);
    const esc0 = escritorio();
    const empresas = DB.all('empresas'), djPend = DJEN.pendentes().length;
    let aba = 'jud'; try { aba = localStorage.getItem('af-painel-aba') || 'jud'; } catch (_) {}
    const admAb = Adm.abertas(), admPz = Adm.prazos().filter(p => daysUntil(p.data) <= 7);
    const jud = `
    <div class="pn-sec jud"><h2>${icon('scale')} Judicial</h2></div>
    <div class="pn-btns"><button class="btn ghost" id="nProc">${icon('plus')} Novo processo</button><button class="btn ghost" id="nProcDocs">${icon('upload')} Processo pelos arquivos</button></div>
    <div class="kpis">
      ${kpi('Processos em andamento', procs.length, Object.entries(AREAS).map(([k, a]) => [a.nome, procs.filter(p => p.area === k).length]).filter(x => x[1]).map(x => x.join(' ')).join(' · ') || 'nenhum', '', '#/judicial/todos')}
      ${kpi('Compromissos em 7 dias', prox7.length, atras.length ? `<b class="t-bad">${atras.length} em atraso</b>` : 'nenhum em atraso', atras.length ? 'bad' : '', '#/agenda')}
      ${kpi('Intimações novas (DJEN)', djPend, djPend ? '<u>revisar e cadastrar</u>' : 'nenhum processo novo', djPend ? 'warn' : '', djPend ? '#/painel?dj=1' : '')}
    </div>
    <section class="card"><header><h2>${icon('scale')} Processos por área</h2></header>${hbarHtml(Object.entries(AREAS).map(([k, a]) => ({ label: a.nome, value: procs.filter(p => p.area === k).length, color: 'var(--s1)' })).filter(x => x.value), v => String(v))}</section>
    <section class="card"><header><h2>${icon('calendar')} Próximos compromissos</h2><a href="#/agenda" class="link">Ver agenda</a></header>
      ${prazos.length ? `<div data-mxw><ul class="agenda-list">${mxItens(prazos.map(Views.agendaItem), 7)}</ul>${mxBtn(prazos.length, 7, 'compromisso(s)')}</div>` : `<div class="empty sm">${icon('calendar')}<p>Nenhum prazo ou audiência cadastrado.</p></div>`}</section>
    ${DJEN.cardHtml()}
    <div>
      <section class="card"><header><h2>${icon('history')} Últimas movimentações</h2></header>
        ${movs.length ? `<ul class="feed">${movs.map(m => { const p = DB.get('processos', m.processoId); return `<li><a href="#/processo/${m.processoId}"><time>${fmtDate(m.data)}</time><div><b>${esc(m.titulo)}</b><small>${esc(p ? fmtCNJ(p.numero) + ' · ' + clienteNomes(p) : '')}</small></div>${m.origem === 'datajud' ? '<span class="badge">DataJud</span>' : ''}</a></li>`; }).join('')}</ul>` : `<div class="empty sm">${icon('history')}<p>As movimentações dos processos aparecerão aqui.</p></div>`}</section>
    </div>`;
    const con = `
    <div class="pn-sec con"><h2>${icon('building')} Consultoria</h2></div>
    <div class="pn-btns"><button class="btn primary" id="nEmp">${icon('building')} Nova empresa</button></div>
    <div class="kpis">
      ${kpi('Empresas em consultoria', empresas.length, esc(empresas.map(e => e.sigla || (e.fantasia || e.razao || '').split(' ')[0]).slice(0, 5).join(' · ')) || 'nenhuma', '', '#/empresas')}
      ${kpi('Contratos auditados', DB.all('contratos').length, `nas ${empresas.length} empresa(s)`, '', '#/empresas')}
      ${kpi('Contratos vencendo (90 dias)', venc90.length, venc90.length ? '<u>ver lista</u>' : 'renovação ou encerramento', venc90.length ? 'warn' : '', venc90.length ? '#/painel?v90=1' : '')}
      ${kpi('Achados de risco alto', achAlt.length, achAlt.length ? 'em aberto · <u>ver e resolver</u>' : 'em aberto nos planos de ação', achAlt.length ? 'bad' : '', '#/achados')}
      ${kpi('Remessas para analisar', Remessa.fila().length, Remessa.fila().length ? '<u>abrir a fila</u>' : 'enviadas pelas empresas', Remessa.fila().length ? 'warn' : '', '#/remessas')}
    </div>
    <section class="card"><header><h2>${icon('alert')} Alertas da consultoria</h2></header>${Views.alertasConsultoria()}</section>`;
    v.innerHTML = `
    <div class="page-h"><div><span class="eyebrow">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span><h1>${esc(tratamento(Session.user.nome))}</h1><p class="muted">Panorama do escritório ${esc(esc0.nome || 'Amorim Firmo')}.</p></div></div>
    <div class="pn-tabs">
      <button type="button" data-aba="${aba === 'con' ? 'jud' : aba}" class="jud ${aba !== 'con' ? 'on' : ''}">${icon('gavel')}<b>Contencioso</b><small>${procs.length} processo(s) · ${admAb.length} demanda(s) administrativa(s)</small></button>
      <button type="button" data-aba="con" class="con ${aba === 'con' ? 'on' : ''}">${icon('building')}<b>Consultoria</b><small>${empresas.length} empresa(s) · ${achAlt.length} achado(s) de risco alto</small></button>
    </div>
    ${aba === 'con' ? '' : `<div class="pn-sub">
      <button type="button" data-aba="jud" class="${aba === 'jud' ? 'on' : ''}">${icon('scale')}<span><b>Judicial</b><small>${procs.length} processo(s) · ${prox7.length} compromisso(s) em 7 dias</small></span></button>
      <button type="button" data-aba="adm" class="${aba === 'adm' ? 'on' : ''}">${icon('stamp')}<span><b>Administrativo</b><small>${admAb.length} demanda(s) · ${admPz.length} prazo(s) em 7 dias</small></span></button>
    </div>`}
    ${aba === 'con' ? con : aba === 'adm' ? Adm.painelHtml() : jud}`;
    $$('[data-aba]', v).forEach(b => b.onclick = () => { try { localStorage.setItem('af-painel-aba', b.dataset.aba); } catch (_) {} App.render(true); });
    $$('a[href="#/painel?dj=1"]', v).forEach(a => a.onclick = ev => { ev.preventDefault(); DJEN.revisarPendentes(); });
    $$('a[href="#/painel?v90=1"]', v).forEach(a => a.onclick = ev => { ev.preventDefault(); Consult.vencLista(null, venc90, null, 90); });
    if (aba === 'adm') Adm.bindPainel(v);
    else if (aba === 'jud') {
      DJEN.bindCard(v);
      $('#nProc').onclick = () => Judicial.edit(null, 'civil');
      $('#nProcDocs').onclick = () => JudDocs.open();
      $$('[data-done]', v).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); Views.toggleDone(b.dataset.done); });
    } else $('#nEmp').onclick = () => Consult.editEmpresa(null);
  },
  alertasConsultoria(empresaId) {
    const items = [];
    DB.where('contratos', c => (!empresaId || c.empresaId === empresaId) && isISO(c.fim)).forEach(c => {
      const d = daysUntil(c.fim), e = DB.get('empresas', c.empresaId);
      if (d >= 0 && d <= 90) items.push({ k: d <= 30 ? 'bad' : 'warn', d, t: `${c.codigo} vence em ${d} dia(s)`, s: `${c.unidade || c.tomador || ''} · ${e ? (e.fantasia || e.razao) : ''}`, h: `#/empresa/${c.empresaId}/contratos?k=${c.id}` });
      else if (d < 0 && d > -120 && !/encerrad/i.test((c.status || '') + (c.grupo || ''))) items.push({ k: 'bad', d, t: `${c.codigo} com vigência expirada há ${-d} dia(s)`, s: 'Confirmar prorrogação, novo contrato ou encerramento', h: `#/empresa/${c.empresaId}/contratos?k=${c.id}` });
    });
    DB.where('achados', a => (!empresaId || a.empresaId === empresaId) && achadoAberto(a) && isISO(a.prazo) && daysUntil(a.prazo) < 0).forEach(a => items.push({ k: 'bad', d: daysUntil(a.prazo), t: `Ação ${a.codigo || ''} com prazo vencido`, s: a.achado, h: `#/empresa/${a.empresaId}/achados` }));
    if (!items.length) return `<div class="empty sm">${icon('check')}<p>Nenhum alerta no momento.</p></div>`;
    items.sort((a, b) => a.d - b.d);
    return `<div data-mxw><ul class="alerts">${mxItens(items.map(i => `<li class="${i.k}"><a href="${i.h}">${icon('alert')}<div><b>${esc(i.t)}</b><small>${esc(String(i.s || '').slice(0, 110))}</small></div></a></li>`), 8)}</ul>${mxBtn(items.length, 8, 'alerta(s)')}</div>`;
  },
  agendaItem(p) {
    const proc = DB.get('processos', p.processoId), dem = !proc && p.demandaId && DB.get('demandas', p.demandaId), d = daysUntil(p.data);
    const when = d === 0 ? 'Hoje' : d === 1 ? 'Amanhã' : d < 0 ? `${-d}d atrás` : `em ${d}d`;
    return `<li class="${p.concluido ? 'done' : d < 0 ? 'late' : d <= 2 ? 'soon' : ''}"><a href="${proc ? '#/processo/' + proc.id : dem ? '#/demanda/' + dem.id : '#/agenda'}"><div class="ag-date"><b>${fmtDate(p.data).slice(0, 5)}</b><small>${esc(p.hora || '')}</small></div><div class="ag-body"><span class="pill ${p.tipo === 'Prazo' || p.tipo === 'Exigência' ? 'serious' : p.tipo === 'Audiência' ? 'info' : 'neutral'}">${esc(p.tipo)}</span> <b>${esc(p.descricao)}</b><small>${proc ? esc(fmtCNJ(proc.numero) + ' · ' + clienteNomes(proc)) : dem ? esc((dem.tipo || 'Demanda administrativa') + ' · ' + clienteNomes(dem)) : ''}</small></div><span class="ag-when">${p.concluido ? 'concluído' : when}</span><button class="icon-btn sm" data-done="${p.id}" title="${p.concluido ? 'Reabrir' : 'Marcar como concluído'}">${icon('check')}</button></a></li>`;
  },
  async toggleDone(id) { const p = DB.get('prazos', id); if (!p) return; p.concluido = !p.concluido; await DB.save('prazos', p); App.render(true); },
  agenda(v) {
    App.crumbs([{ t: 'Contencioso' }, { t: 'Agenda e prazos' }]);
    const st = Views._ag = Views._ag || { show: 'abertos', tipo: '' };
    let list = DB.all('prazos').filter(p => isISO(p.data));
    if (st.show === 'abertos') list = list.filter(p => !p.concluido); else if (st.show === 'concluidos') list = list.filter(p => p.concluido);
    if (st.tipo) list = list.filter(p => p.tipo === st.tipo);
    list.sort((a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || '')) * (st.show === 'concluidos' ? -1 : 1));
    const groups = {}; list.forEach(p => { const k = p.data.slice(0, 7); (groups[k] = groups[k] || []).push(p); });
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Contencioso</span><h1>Agenda e prazos</h1><p class="muted">Prazos processuais, audiências, exigências e compromissos dos processos judiciais e das demandas administrativas.</p></div><div class="actions"><button class="btn primary" id="nAg">${icon('plus')} Novo compromisso</button></div></div>
    <div class="seg-tabs">${[['abertos', 'Em aberto'], ['concluidos', 'Concluídos'], ['todos', 'Todos']].map(([k, l]) => `<button class="${st.show === k ? 'on' : ''}" data-show="${k}">${l}</button>`).join('')}<select id="agTipo"><option value="">Todos os tipos</option>${SCHEMAS.prazos.fields[0].opts.map(o => `<option ${st.tipo === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div>
    ${Object.keys(groups).length ? Object.entries(groups).map(([k, arr]) => `<section class="card"><header><h2>${MESES[+k.slice(5) - 1].replace(/^./, c => c.toUpperCase())} de ${k.slice(0, 4)}</h2><span class="muted small">${arr.length} compromisso(s)</span></header><ul class="agenda-list">${arr.map(Views.agendaItem).join('')}</ul></section>`).join('') : `<div class="empty">${icon('calendar')}<p>Nenhum compromisso ${st.show === 'abertos' ? 'em aberto' : ''}.</p></div>`}`;
    $$('[data-show]', v).forEach(b => b.onclick = () => { st.show = b.dataset.show; App.render(); });
    $('#agTipo').onchange = e => { st.tipo = e.target.value; App.render(); };
    $$('[data-done]', v).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); Views.toggleDone(b.dataset.done); });
    $('#nAg').onclick = () => Judicial.editPrazo(null, null);
  },
  clientes(v) {
    App.crumbs([{ t: 'Cadastros' }, { t: 'Clientes' }]);
    const rows = DB.all('clientes').map(c => ({ ...c, _proc: DB.where('processos', p => (p.clienteIds || []).includes(c.id)).length }));
    const sc = { fields: [...SCHEMAS.clientes.fields, F('_proc', 'Processos', 'num')] };
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Cadastros</span><h1>Clientes</h1><p class="muted">Pessoas e empresas atendidas. O e-mail cadastrado é usado para o acesso ao portal do cliente.</p></div><div class="actions"><button class="btn primary" id="nCli">${icon('plus')} Novo cliente</button></div></div><section class="card flush" id="tbl"></section>`;
    dataTable($('#tbl'), { id: 'clientes', coll: 'clientes', rows, schema: sc, cols: ['nome', 'tipo', 'doc', 'email', 'telefone', '_proc'], onOpen: c => Views.clienteDetail(c.id), emptyMsg: 'Cadastre o primeiro cliente.' });
    $('#nCli').onclick = () => UI.editRecord('clientes', null);
    const q = new URLSearchParams(location.hash.split('?')[1] || ''); if (q.get('c')) Views.clienteDetail(q.get('c'));
  },
  clienteDetail(id) {
    const c = DB.get('clientes', id); if (!c) return;
    const procs = DB.where('processos', p => (p.clienteIds || []).includes(id));
    const emps = DB.where('empresas', e => e.clienteId === id);
    const dems = DB.where('demandas', d => (d.clienteIds || []).includes(id));
    const ats = DB.where('atendimentos', a => Atend.ids(a).includes(id) && !a.processoId && !a.demandaId && !/Não prosseguiu/.test(a.status || ''));
    const m = UI.modal({
      title: c.nome, sub: `${esc(c.tipo || '')} ${c.doc ? '· ' + esc(fmtDoc(c.doc)) : ''}`, wide: true,
      body: `<div class="detail-grid"><div><span class="lbl">E-mail</span>${esc(c.email || '—')}</div><div><span class="lbl">Telefone</span>${esc(c.telefone || '—')}</div><div class="full"><span class="lbl">Endereço</span>${esc(c.endereco || '—')}</div></div>
      ${CliDocs.html(c)}
      <h4 class="sec">Processos (${procs.length})</h4>${procs.length ? `<ul class="plain">${procs.map(p => `<li><a href="#/processo/${p.id}" data-close>${icon(AREAS[p.area]?.icon || 'scale')} <span class="mono">${esc(fmtCNJ(p.numero))}</span> · ${esc(p.classe || AREAS[p.area]?.nome || '')} ${pill(p.status || 'Ativo')}</a></li>`).join('')}</ul>` : '<p class="muted small">Nenhum processo vinculado.</p>'}
      <h4 class="sec">Demandas administrativas (${dems.length})</h4>${dems.length ? `<ul class="plain">${dems.map(d => `<li><a href="#/demanda/${d.id}" data-close>${icon('stamp')} ${esc(d.tipo || 'Demanda')}${d.orgao ? ' · ' + esc(d.orgao) : ''} ${Adm.st(d)}</a></li>`).join('')}</ul>` : '<p class="muted small">Nenhuma demanda administrativa.</p>'}
      ${ats.length ? `<h4 class="sec">Atendimentos em andamento</h4><ul class="plain">${ats.map(a => `<li><a href="#/atendimento/${a.id}" data-close>${icon('briefcase')} ${esc(a.assunto || '')} <span class="muted small">· ${a.esfera === 'administrativo' ? 'administrativo' : 'judicial'} · ${esc(a.status || '')}</span></a></li>`).join('')}</ul>` : ''}
      ${emps.length ? `<h4 class="sec">Consultoria</h4><ul class="plain">${emps.map(e => `<li><a href="#/empresa/${e.id}" data-close>${icon('building')} ${esc(e.razao)}</a></li>`).join('')}</ul>` : ''}
      <div class="notice soft">${icon('key')}<div><b>Portal do cliente.</b> ${c.email ? `Ao conceder acesso, ${esc(c.email)} poderá entrar com código enviado por e-mail e ver apenas os próprios processos (somente as movimentações marcadas como visíveis).` : 'Cadastre um e-mail para conceder acesso.'}</div></div>`,
      foot: `<button class="btn ghost" id="cEdit">${icon('edit')} Editar</button><button class="btn ghost" id="cPrev">${icon('eye')} Ver como o cliente</button><button class="btn ghost" id="cAt">${icon('briefcase')} Novo atendimento</button><span class="sp"></span>${c.email ? `<button class="btn primary" id="cAcc">${icon('key')} Conceder acesso ao portal</button>` : ''}`
    });
    $('#cEdit', m).onclick = () => UI.editRecord('clientes', c);
    $('#cPrev', m).onclick = () => { UI.closeModal(); Portal.preview(id); };
    $('#cAcc', m)?.addEventListener('click', () => Views.grantAccess(c));
    $('#cAt', m).onclick = () => Atend.novo(c.id);
  },
  async grantAccess(c) {
    if (!Session.remote) return UI.toast('Disponível após conectar o servidor (Apps Script). No modo local, use “Ver como o cliente”.', 'warn', 6000);
    try { await api('userSave', { user: { email: c.email.toLowerCase(), nome: c.nome, papel: 'cliente', clienteId: c.id, status: 'autorizado' }, invite: true, appUrl: location.origin + location.pathname }); UI.closeModal(); UI.toast('Acesso concedido. O cliente recebeu um e-mail com as instruções.'); }
    catch (e) { UI.toast(e.message, 'bad'); }
  },
};

/* =====================================================================
   GESTÃO DO APP (administrador) — como no Custódia Digital
   abas: Informações · Usuários · Sistema · Auditoria
   ===================================================================== */
const Gestao = {
  users: null, log: null,
  render(v, tab) {
    App.crumbs([{ t: 'Gestão do App' }]);
    const tabs = [['info', 'Informações', 'chart'], ['usuarios', 'Usuários', 'users'], ['sistema', 'Sistema', 'settings'], ['auditoria', 'Auditoria', 'history']];
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Administração</span><h1>Gestão do App</h1><p class="muted">Informações do sistema, autorização de acessos, conexões e trilha de auditoria.</p></div></div>
      <div class="tabs">${tabs.map(([k, l, i]) => `<a href="#/gestao/${k}" class="${tab === k ? 'on' : ''}">${icon(i)}<span>${l}</span>${k === 'usuarios' ? '<em class="pend-badge" hidden>0</em>' : ''}</a>`).join('')}</div>
      <div id="gBody"></div>`;
    App.badge();
    Gestao[tab] ? Gestao[tab]($('#gBody')) : Gestao.info($('#gBody'));
  },
  info(el) {
    const n = c => DB.all(c).length;
    const audit = AUDIT.reduce((s, c) => s + n(c), 0);
    el.innerHTML = `<div class="grid2">
      <section class="card"><header><h2>${icon('file')} Dados do app</h2></header>
        <dl class="dl"><dt>Nome</dt><dd>Amorim Firmo — ${BRAND.caption}</dd><dt>Versão</dt><dd>${APP_VERSAO} (${VERSOES[0].data})</dd>
        <dt>Endereço</dt><dd>${esc(location.origin + location.pathname)}</dd>
        <dt>Armazenamento</dt><dd>${Session.remote ? 'Servidor Google (Apps Script + Planilha + Drive), sincronizado entre aparelhos' : 'Modo local — somente neste navegador'}</dd>
        <dt>Login</dt><dd>${CONFIG.GOOGLE_CLIENT_ID ? 'Google + código por e-mail + autorização' : 'não configurado (config.js)'}</dd></dl></section>
      <section class="card"><header><h2>${icon('chart')} Métricas do sistema</h2></header>
        <div class="metrics">${[['Processos', n('processos')], ['Movimentações', n('movimentos')], ['Compromissos', n('prazos')], ['Clientes', n('clientes')], ['Empresas', n('empresas')], ['Contratos', n('contratos')], ['Registros de auditoria', audit], ['Usuários', Gestao.users ? Gestao.users.filter(u => u.status === 'autorizado').length : '—']].map(([l, v]) => `<div><b>${fmtNum(v)}</b><span>${l}</span></div>`).join('')}</div></section>
    </div>
    <section class="card"><header><h2>${icon('list')} Funcionalidades do app</h2></header><ul class="plain checks cols2">${FUNCIONALIDADES.map(f => `<li>${icon('check')} ${esc(f)}</li>`).join('')}</ul></section>
    <section class="card"><header><h2>${icon('history')} Histórico de versões</h2></header>${VERSOES.map(vv => `<div class="ver"><b>${vv.numero}</b> <span class="muted small">${vv.data}</span><ul>${vv.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</section>`;
  },
  async usuarios(el) {
    if (!Session.remote) { el.innerHTML = `<section class="card"><div class="empty">${icon('key')}<p>A autorização de usuários funciona com o servidor conectado (veja CONFIGURAR-LOGIN.md). No modo local só existe o administrador deste navegador.</p></div></section>`; return; }
    el.innerHTML = `<section class="card"><div class="empty sm">${icon('sync', 'spin')}<p>Carregando usuários…</p></div></section>`;
    try { Gestao.users = await api('users'); } catch (e) { el.innerHTML = `<section class="card"><div class="empty">${icon('alert')}<p>${esc(e.message)}</p></div></section>`; return; }
    const us = Gestao.users; App.pendentes = us.filter(u => u.status === 'pendente').length; App.badge();
    const papel = { admin: 'Administrador', equipe: 'Equipe', cliente: 'Cliente' };
    const cliOpts = sel => `<option value="">— cliente —</option>${DB.all('clientes').sort((a, b) => a.nome.localeCompare(b.nome)).map(c => `<option value="${c.id}" ${sel === c.id ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}`;
    const linha = (u, acoes) => `<div class="u-row"><span class="avatar sm">${u.foto ? `<img src="${esc(u.foto)}" alt="" referrerpolicy="no-referrer">` : esc((u.nome || u.email)[0].toUpperCase())}</span><div class="u-who"><b>${esc(u.pessoa || (u.papel === 'cliente' ? u.email : u.nome) || u.email)}</b><small>${esc(u.email)}${u.papel ? ' · ' + papel[u.papel] : ''}${u.clienteId ? ' · ' + esc(String(u.clienteId).split(',').map(x => { const [id, pf] = x.split(':'); const n = DB.get('clientes', id)?.nome; return n ? n + (u.papel === 'cliente' ? ' · ' + ({ func: 'Funcionário', ger: 'Gerente', dir: 'Diretoria' }[pf || 'func']) : '') : ''; }).filter(Boolean).join(' + ')) : ''}</small><small>${u.status === 'pendente' ? 'pediu acesso em ' + fmtDateTime(u.criado) : u.ultimoAcesso ? 'último acesso ' + fmtDateTime(u.ultimoAcesso) : 'ainda não entrou'}${u.papel === 'cliente' && u.status === 'autorizado' ? (u.temSenha ? ' · <b class="t-ok">senha criada</b>' : ' · sem senha (entra com código)') : ''}</small></div><div class="u-act">${acoes}</div></div>`;
    const pend = us.filter(u => u.status === 'pendente'), ok = us.filter(u => u.status === 'autorizado'), bloq = us.filter(u => u.status === 'bloqueado');
    el.innerHTML = `
      <section class="card"><header><h2>⏳ Pedidos de acesso <span class="count">${pend.length}</span></h2></header>
        <p class="muted small">Só entra no app quem você autorizar. Quem tenta entrar sem autorização vira um pedido aqui, e você recebe um e-mail avisando.</p>
        ${pend.length ? pend.map(u => linha(u, `<select data-papel="${esc(u.email)}"><option value="equipe">Equipe</option><option value="cliente">Cliente</option><option value="admin">Administrador</option></select><select data-cli="${esc(u.email)}" hidden>${cliOpts('')}</select><button class="btn primary sm" data-ok="${esc(u.email)}">Autorizar</button><button class="btn ghost sm" data-rm="${esc(u.email)}">Recusar</button>`)).join('') : '<p class="muted small">Nenhum pedido no momento.</p>'}</section>
      <section class="card"><header><h2>✅ Autorizados <span class="count">${ok.length}</span></h2></header>
        ${ok.map(u => linha(u, `${u.papel === 'cliente' && u.temSenha ? `<button class="btn ghost sm" data-zs="${esc(u.email)}" title="No próximo acesso a pessoa recebe código por e-mail e cria uma senha nova">${icon('key')} Zerar senha</button>` : ''}<button class="btn ghost sm" data-ed="${esc(u.email)}">${icon('edit')} Editar</button>${u.email === Session.user.email ? '' : `<button class="btn ghost sm" data-bl="${esc(u.email)}">Bloquear</button>`}`)).join('') || '<p class="muted small">Nenhum.</p>'}</section>
      ${bloq.length ? `<section class="card"><header><h2>⛔ Bloqueados <span class="count">${bloq.length}</span></h2></header>${bloq.map(u => linha(u, `<button class="btn ghost sm" data-ed="${esc(u.email)}">Reativar</button><button class="btn ghost sm danger-text" data-rm="${esc(u.email)}">Remover</button>`)).join('')}</section>` : ''}
      <section class="card"><header><h2>➕ Autorizar antes de a pessoa entrar</h2></header>
        <form class="grid-form" id="uNovo"><div class="fld"><label>E-mail</label><input name="email" type="email" required placeholder="e-mail (conta Google ou e-mail do cliente)"></div><div class="fld"><label>Nome</label><input name="nome"></div>
        <div class="fld"><label>Perfil</label><select name="papel"><option value="equipe">Equipe do escritório</option><option value="cliente">Cliente (portal)</option><option value="admin">Administrador</option></select></div>
        <div class="fld" id="uNovoCli" hidden><label>Cliente vinculado</label><select name="clienteId">${cliOpts('')}</select></div>
        <div class="fld check full"><label class="switch"><input type="checkbox" name="invite" checked><span></span>Enviar e-mail de convite com o link do app</label></div></form>
        <div class="right"><button class="btn primary" id="uAdd">${icon('plus')} Autorizar</button></div>
        <p class="muted small">Administradores: e-mails da propriedade <b>DONOS</b> do Apps Script sempre têm acesso. Clientes veem só os próprios processos e, se a empresa estiver vinculada, o painel da consultoria.</p></section>`;
    const salvar = async (user, invite) => { try { await api('userSave', { user, invite, appUrl: location.origin + location.pathname }); UI.toast('Acesso atualizado: ' + user.email); Gestao.usuarios(el); } catch (e) { UI.toast(e.message, 'bad'); } };
    $$('[data-zs]', el).forEach(b => b.onclick = async () => { if (!confirm(`Zerar a senha de ${b.dataset.zs}?\nNo próximo acesso, a pessoa recebe um código por e-mail e cria uma senha nova.`)) return; try { await api('senhaZerar', { email: b.dataset.zs }); UI.toast('Senha zerada.', 'ok'); App.render(true); } catch (e) { UI.toast(e.message, 'bad'); } });
    $$('[data-papel]', el).forEach(s => s.onchange = () => { $(`[data-cli="${s.dataset.papel}"]`, el).hidden = s.value !== 'cliente'; });
    $$('[data-ok]', el).forEach(b => b.onclick = () => { const em = b.dataset.ok, p = $(`[data-papel="${em}"]`, el).value, c = $(`[data-cli="${em}"]`, el).value; if (p === 'cliente' && !c) return UI.toast('Escolha o cliente vinculado.', 'bad'); const u = us.find(x => x.email === em); salvar({ ...u, papel: p, clienteId: p === 'cliente' ? c : '', status: 'autorizado' }, true); });
    $$('[data-bl]', el).forEach(b => b.onclick = async () => { if (await UI.confirm('Bloquear o acesso de ' + b.dataset.bl + '?', 'Bloquear')) salvar({ ...us.find(x => x.email === b.dataset.bl), status: 'bloqueado' }); });
    $$('[data-rm]', el).forEach(b => b.onclick = async () => { if (!await UI.confirm('Remover ' + b.dataset.rm + ' da lista?', 'Remover')) return; try { await api('userRemove', { email: b.dataset.rm }); Gestao.usuarios(el); } catch (e) { UI.toast(e.message, 'bad'); } });
    $$('[data-ed]', el).forEach(b => b.onclick = () => {
      const u = us.find(x => x.email === b.dataset.ed);
      const m = UI.modal({ title: 'Editar acesso', sub: esc(u.email), body: `<form class="grid-form"><div class="fld"><label>Nome</label><input name="nome" value="${esc(u.nome || '')}"></div><div class="fld"><label>Perfil</label><select name="papel">${Object.entries(papel).map(([k, l]) => `<option value="${k}" ${u.papel === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div><div class="fld full"><label>Cliente vinculado (perfil Cliente)</label><select name="clienteId">${cliOpts(u.clienteId)}</select></div></form>`, foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="uOk">Salvar</button>` });
      $('#uOk', m).onclick = () => { const f = $('form', m); UI.closeModal(); salvar({ ...u, nome: f.nome.value.trim(), papel: f.papel.value, clienteId: f.clienteId.value, status: 'autorizado' }); };
    });
    const fn = $('#uNovo'); fn.papel.onchange = () => $('#uNovoCli').hidden = fn.papel.value !== 'cliente';
    $('#uAdd').onclick = () => { const em = fn.email.value.trim().toLowerCase(); if (!em) return UI.toast('Informe o e-mail.', 'bad'); if (fn.papel.value === 'cliente' && !fn.clienteId.value) return UI.toast('Escolha o cliente vinculado.', 'bad'); salvar({ email: em, nome: fn.nome.value.trim(), papel: fn.papel.value, clienteId: fn.papel.value === 'cliente' ? fn.clienteId.value : '', status: 'autorizado' }, fn.invite.checked); };
  },
  sistema(el) {
    const e = escritorio();
    const linkCli = location.origin + location.pathname + '#/consulta';
    el.innerHTML = `<section class="card link-cli"><header><h2>${icon('search')} Link de consulta para os clientes</h2></header>
      <p class="muted small">Coloque este link no Instagram, no Linktree, no WhatsApp ou no cartão de visitas. O cliente informa o CPF, o telefone ou o e-mail do cadastro, recebe um código no e-mail cadastrado e vê só os próprios processos (apenas as movimentações marcadas como visíveis). O cadastro do cliente precisa ter e-mail.</p>
      <div class="btn-row"><input class="input mono" id="lkCli" value="${esc(linkCli)}" readonly><button class="btn primary sm" id="lkCopy">${icon('link')} Copiar</button><a class="btn ghost sm" href="${esc(linkCli)}" target="_blank" rel="noopener">${icon('eye')} Abrir</a></div></section>
      <div class="grid2">
      <section class="card"><header><h2>${icon('link')} Conexões</h2></header>
        <div class="conn"><span class="dot ${apiUrl() ? 'ok' : 'off'}"></span><div><b>Servidor (Google Apps Script)</b><small>${apiUrl() ? esc(apiUrl().slice(0, 60)) + '…' : 'não configurado — preencha APPS_SCRIPT_URL no config.js'}</small></div>${apiUrl() ? `<button class="btn ghost sm" id="tstSrv">Testar</button>` : ''}</div>
        <div class="conn"><span class="dot ${CONFIG.GOOGLE_CLIENT_ID ? 'ok' : 'off'}"></span><div><b>Login com Google</b><small>${CONFIG.GOOGLE_CLIENT_ID ? 'Client ID configurado' : 'não configurado — preencha GOOGLE_CLIENT_ID no config.js'}</small></div></div>
        <div class="conn"><span class="dot ${Session.remote ? 'ok' : 'off'}"></span><div><b>DataJud / CNJ (movimentações)</b><small>${Session.remote ? 'consulta pelo servidor; sincronização diária automática' : 'disponível com o servidor conectado'}</small></div></div>

        <div class="conn"><span class="dot ${Session.remote ? 'ok' : 'off'}"></span><div><b>E-mails (códigos, convites e avisos)</b><small>${Session.remote ? 'enviados pela conta Google dona do Apps Script' : 'disponível com o servidor conectado'}</small></div></div>

        ${CONFIG.APPS_SCRIPT_URL ? '' : `<p class="muted small">Para testar sem editar o config.js: <button class="link" id="cfgSrv">informar URL do servidor neste aparelho</button></p>`}
      </section>
      <section class="card"><header><h2>${icon('briefcase')} Conexão com o escritório (Drive e IA)</h2></header>${Escritorio.cardHtml()}</section>
      <section class="card"><header><h2>${icon('users')} Advogados do escritório (intimações no DJEN)</h2></header>${DJEN.advHtml()}</section>
      <section class="card"><header><h2>${icon('building')} Dados do escritório</h2></header>
        <p class="muted small">Usados no portal do cliente e no cabeçalho/assinatura dos relatórios.</p>
        <form id="cfgEsc" class="grid-form">
          <div class="fld full"><label>Nome do escritório</label><input name="nome" value="${esc(e.nome || 'Amorim Firmo')}"></div>
          <div class="fld"><label>Advogado responsável</label><input name="advogado" value="${esc(e.advogado || '')}"></div>
          <div class="fld"><label>Inscrição OAB</label><input name="oab" value="${esc(e.oab || '')}" placeholder="OAB/PE 00.000"></div>
          <div class="fld"><label>E-mail</label><input name="email" value="${esc(e.email || '')}"></div>
          <div class="fld"><label>WhatsApp (com DDD)</label><input name="whatsapp" value="${esc(e.whatsapp || '')}" placeholder="81999999999"></div>
          <div class="fld full"><label>Endereço</label><input name="endereco" value="${esc(e.endereco || '')}"></div>
          <div class="fld check full"><label class="switch"><input type="checkbox" name="djVisivel" ${e.djVisivel !== false ? 'checked' : ''}><span></span>Movimentações vindas do DataJud já ficam visíveis ao cliente</label></div>
        </form><div class="right"><button class="btn primary" id="cfgSave">${icon('check')} Salvar</button></div></section>
    </div>
    <section class="card"><header><h2>${icon('layers')} Backup</h2></header>
      <p class="muted small">${Session.remote ? 'Os dados já ficam guardados na planilha do servidor. O backup em arquivo é uma cópia extra.' : 'No modo local, faça backups regulares: os dados existem só neste navegador.'}</p>
      <div class="btn-row"><button class="btn ghost" id="bkExp">${icon('download')} Baixar backup (.json)</button><label class="btn ghost">${icon('upload')} Restaurar backup<input type="file" accept=".json" id="bkImp" hidden></label></div></section>`;
    Escritorio.bindCard(el); DJEN.bindAdv(el);
    $('#tstSrv') && ($('#tstSrv').onclick = async () => { try { const r = await api('ping'); UI.toast('Servidor respondeu: ' + (r.versao || 'ok')); } catch (err) { UI.toast(err.message, 'bad'); } });
    $('#cfgSrv') && ($('#cfgSrv').onclick = () => {
      const m = UI.modal({ title: 'Endereço do servidor', body: `<div class="fld full"><label>URL do Apps Script (termina em /exec)</label><input id="srvUrl" value="${esc(apiUrl())}"></div>`, foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="srvOk">Salvar</button>` });
      $('#srvOk', m).onclick = () => { ls.set('apiUrl', $('#srvUrl').value.trim()); UI.closeModal(); UI.toast('Salvo. Saia e entre novamente para usar o servidor.'); };
    });
    $('#cfgSave').onclick = async () => {
      const f = $('#cfgEsc'); const r = { ...e, id: 'escritorio' };
      ['nome', 'advogado', 'oab', 'email', 'whatsapp', 'endereco'].forEach(k => r[k] = f[k].value.trim()); r.djVisivel = f.djVisivel.checked;
      await DB.save('config', r); UI.toast('Dados do escritório salvos.');
    };
    $('#bkExp').onclick = () => { const o = { app: 'amorim-firmo', versao: APP_VERSAO, gerado: new Date().toISOString() }; COLLS.forEach(c => o[c] = DB.all(c)); download(new Blob([JSON.stringify(o)], { type: 'application/json' }), `backup-amorim-firmo-${todayISO()}.json`); };
    $('#bkImp').onchange = async ev => {
      const file = ev.target.files[0]; if (!file) return;
      try {
        const o = JSON.parse(await file.text()); if (o.app !== 'amorim-firmo') throw new Error('Arquivo de backup inválido.');
        if (!await UI.confirm('Restaurar este backup? Registros com o mesmo identificador serão substituídos.', 'Restaurar', false)) return;
        for (const c of COLLS) if (o[c]?.length) await DB.save(c, o[c]);
        UI.toast('Backup restaurado.'); App.render();
      } catch (err) { UI.toast(err.message, 'bad'); }
    };
    $('#lkCopy', el)?.addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#lkCli', el).value); UI.toast('Link copiado.'); } catch { $('#lkCli', el).select(); UI.toast('Selecione e copie o link (Ctrl+C).', 'warn'); } });
  },
  /** Auditoria em 3 níveis: locais de acesso (escritório e cada empresa) → usuários → movimentações */
  async auditoria(el) {
    if (!Session.remote) { el.innerHTML = `<section class="card"><div class="empty">${icon('history')}<p>A trilha de auditoria é registrada no servidor. Conecte o Apps Script para ativá-la.</p></div></section>`; return; }
    el.innerHTML = `<section class="card"><div class="empty sm">${icon('sync', 'spin')}<p>Carregando…</p></div></section>`;
    let log, users;
    try { [log, users] = await Promise.all([api('log'), Gestao.users ? Promise.resolve(Gestao.users) : api('users')]); }
    catch (e) { el.innerHTML = `<section class="card"><div class="empty">${icon('alert')}<p>${esc(e.message)}</p></div></section>`; return; }
    // "uso do app" repetido em menos de 10 min para a mesma pessoa conta uma vez só
    const visto = {};
    log = log.filter(l => { if (l[2] !== 'uso do app') return true; const k = l[1], t = new Date(l[0]).getTime(); if (visto[k] && Math.abs(visto[k] - t) < 6e5) return false; visto[k] = t; return true; });
    const ehAcesso = l => /^(entrar|uso do app)/.test(l[2] || '');
    const porEmail = {}; log.forEach(l => (porEmail[l[1]] = porEmail[l[1]] || []).push(l));
    const U = {}; (users || []).forEach(u => U[u.email] = u);
    const nomeCli = id => { const e = DB.all('empresas').find(x => x.clienteId === id); return e ? (e.fantasia || e.razao) : (DB.get('clientes', id)?.nome || 'Empresa'); };
    // locais: escritório + uma por empresa cliente (quem atende várias aparece em cada uma)
    const locais = [{ id: 'esc', nome: 'Escritório ' + (escritorio().nome || 'Amorim Firmo'), sub: 'Equipe do escritório', ico: 'scale', emails: [] }];
    const loc = id => locais.find(x => x.id === id) || (locais.push({ id, nome: nomeCli(id), sub: 'Portal do cliente', ico: 'building', emails: [] }), locais[locais.length - 1]);
    const outros = { id: 'out', nome: 'Outros', sub: 'Usuários sem acesso atual', ico: 'users', emails: [] };
    const emails = [...new Set([...Object.keys(porEmail), ...(users || []).filter(u => u.status === 'autorizado').map(u => u.email)])];
    emails.forEach(em => {
      const u = U[em];
      if (!u) return outros.emails.push(em);
      if (u.papel !== 'cliente') return loc('esc').emails.push(em);
      const ids = String(u.clienteId || '').split(/[,;\s]+/).filter(Boolean).map(x => x.split(':')[0]);
      if (!ids.length) return outros.emails.push(em);
      ids.forEach(id => loc(id).emails.push(em));
    });
    if (outros.emails.length) locais.push(outros);
    const ultimo = ems => ems.map(e => porEmail[e]?.[0]?.[0]).filter(Boolean).sort().pop();
    const quando = d => d ? fmtDateTime(d) : 'sem registro';
    const st = { loc: null, em: null, tipo: '' };
    const nav = (...partes) => `<nav class="aud-nav">${partes.map((p, i) => i < partes.length - 1 ? `<button class="link" data-go="${i}">${esc(p)}</button> ${icon('chevR')} ` : `<b>${esc(p)}</b>`).join('')}</nav>`;
    const draw = () => {
      let h;
      if (!st.loc) {
        h = `<div class="aud-grid">${locais.map(L => { const n = L.emails.reduce((s, e) => s + (porEmail[e]?.length || 0), 0); return `<button class="aud-card" data-loc="${L.id}">${icon(L.ico)}<b>${esc(L.nome)}</b><span class="muted small">${esc(L.sub)}</span><span class="aud-num">${L.emails.length} usuário(s) · ${n} registro(s)</span><span class="muted small">Última atividade: ${esc(quando(ultimo(L.emails)))}</span></button>`; }).join('')}</div>`;
        h = nav('Locais de acesso') + h;
      } else if (!st.em) {
        const L = locais.find(x => x.id === st.loc);
        const ems = [...L.emails].sort((a, b) => String(ultimo([b]) || '').localeCompare(String(ultimo([a]) || '')));
        h = nav('Locais de acesso', L.nome) + `<div class="aud-grid">${ems.map(e => { const ls = porEmail[e] || [], u = U[e]; return `<button class="aud-card" data-em="${esc(e)}">${icon('user')}<b>${esc(u?.nome || e)}</b><span class="muted small">${esc(e)}${u && u.papel !== 'cliente' ? ' · ' + esc(u.papel) : ''}</span><span class="aud-num">${ls.filter(ehAcesso).length} acesso(s) · ${ls.filter(l => !ehAcesso(l)).length} alteração(ões)</span><span class="muted small">Última atividade: ${esc(quando(ls[0]?.[0]))}</span></button>`; }).join('') || '<p class="muted">Nenhum usuário.</p>'}</div>`;
      } else {
        const L = locais.find(x => x.id === st.loc), u = U[st.em];
        const ls = (porEmail[st.em] || []).filter(l => !st.tipo || (st.tipo === 'acesso' ? ehAcesso(l) : !ehAcesso(l)));
        h = nav('Locais de acesso', L.nome, u?.nome || st.em) + `<div class="aud-bar"><select id="audTipo" class="input sm" style="width:auto"><option value="">Tudo</option><option value="acesso"${st.tipo === 'acesso' ? ' selected' : ''}>Só acessos (entradas e uso)</option><option value="alt"${st.tipo === 'alt' ? ' selected' : ''}>Só alterações</option></select><span class="muted small">${ls.length} registro(s)</span></div>
          <div class="table-wrap"><table class="dt"><thead><tr><th>Quando</th><th>Ação</th><th>Onde</th><th>Registros</th></tr></thead><tbody>${ls.map(l => `<tr><td>${esc(fmtDateTime(l[0]))}</td><td>${pill(l[2])}</td><td>${esc(SCHEMAS[l[3]]?.titulo || l[3])}</td><td>${esc(l[4])}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">Nenhuma movimentação registrada.</td></tr>'}</tbody></table></div>`;
      }
      el.innerHTML = `<section class="card"><header class="pad" style="padding:0 0 10px"><h2>${icon('history')} Trilha de auditoria</h2><span class="muted small">últimos ${log.length} registros</span></header>${h}</section>`;
      el.querySelectorAll('[data-loc]').forEach(b => b.onclick = () => { st.loc = b.dataset.loc; draw(); });
      el.querySelectorAll('[data-em]').forEach(b => b.onclick = () => { st.em = b.dataset.em; st.tipo = ''; draw(); });
      el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const i = +b.dataset.go; if (i === 0) { st.loc = null; st.em = null; } else st.em = null; draw(); });
      const t = $('#audTipo', el); if (t) t.onchange = () => { st.tipo = t.value; draw(); };
    };
    draw();
  }
};
/* =====================================================================
   JUDICIAL — processos por área, movimentações, agenda, DataJud
   ===================================================================== */
const Judicial = {
  list(v, area) {
    const all = area === 'todos';
    const A = AREAS[area];
    App.crumbs([{ t: 'Judicial', href: '/judicial/todos' }, { t: all ? 'Todos os processos' : A?.nome || area }]);
    const procsA = DB.where('processos', p => all || p.area === area);
    const cnt = { pf: 0, pj: 0, nd: 0 }; procsA.forEach(p => cnt[Judicial.pessoa(p)]++);
    let pes = Judicial._pes || 'pf'; if (pes === 'nd' && !cnt.nd) pes = Judicial._pes = 'pf';
    const procs = procsA.filter(p => Judicial.pessoa(p) === pes), procsT = procs;
    const PES = { pf: ['Pessoas físicas', 'user'], pj: ['Pessoas jurídicas', 'briefcase'], nd: ['Cliente a definir', 'alert'] };
    const lastMov = id => DB.where('movimentos', m => m.processoId === id).sort((a, b) => String(b.data).localeCompare(String(a.data)))[0];
    const rowsT = procs.map(p => { const m = lastMov(p.id), pa = Parceria.de(p); return { ...p, _parc: pa ? Parceria.rotulo(pa) : '', _cli: clienteNomes(p) || '⚠ cliente a definir', _area: AREAS[p.area]?.nome, _ult: m?.data || null, _ultT: m?.titulo || '', _prox: DB.where('prazos', x => x.processoId === p.id && !x.concluido && isISO(x.data) && daysUntil(x.data) >= 0).sort((a, b) => a.data.localeCompare(b.data))[0]?.data || null }; });
    const sc = { fields: [F('numero', 'Número', 'cnj'), F('_cli', 'Cliente(s)'), F('_area', 'Área'), F('classe', 'Classe'), F('orgao', 'Órgão julgador'), F('status', 'Situação', 'select', { opts: [] }), F('_ult', 'Última movimentação', 'date'), F('_prox', 'Próximo compromisso', 'date'), F('parteContraria', 'Parte contrária'), F('assunto', 'Assunto'), F('_parc', 'Parceiro')] };
    const rows = rowsT.filter(r => !r._parc), rowsP = rowsT.filter(r => r._parc);
    const ativos = procs.filter(p => p.status !== 'Encerrado' && p.status !== 'Arquivado provisoriamente');
    const valor = procs.reduce((s, p) => s + (num(p.valorCausa) || 0), 0), comValor = procs.filter(p => num(p.valorCausa) > 0).length;
    const semMov30 = ativos.filter(p => { const m = lastMov(p.id); return !m || daysUntil(m.data) < -30; }).length;
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Judicial</span><h1>${icon(A?.icon || 'layers', 'h-ic')} ${all ? 'Todos os processos' : 'Direito ' + (A.nome === 'Cível' ? 'Civil' : A.nome)}</h1><p class="muted">Processos próprios do escritório, com movimentações e acesso do cliente pelo portal.</p></div>
      <div class="actions"><button class="btn ghost" id="nProc">${icon('plus')} Novo processo</button><button class="btn primary" id="nProcDocs">${icon('upload')} Cadastrar pelos arquivos</button></div></div>
      <div class="kpis sm">${kpi('Em andamento', ativos.length)}${kpi('Total cadastrados', procs.length)}${kpi('Valor das causas', fmtMoneyShort(valor), comValor < procs.length ? `em ${comValor} de ${procs.length} processos · <button class="link" id="kVal">informar os demais</button>` : '')}${kpi('Sem movimentação há 30+ dias', semMov30, 'merecem consulta', semMov30 ? 'warn' : '')}</div>
      <div class="pes-cards">${Object.entries(PES).filter(([k]) => k !== 'nd' || cnt.nd).map(([k, [t, ic]]) => `<button type="button" class="pes-card ${k} ${pes === k ? 'on' : ''}" data-pes="${k}">${icon(ic)}<span><b>${t}</b><small>${cnt[k]} processo(s)</small></span></button>`).join('')}</div>
      ${DJEN.pendentes().length ? `<div class="notice">${icon('mail')}<div><b>${DJEN.pendentes().length} processo(s) com intimação no DJEN em nome dos advogados do escritório ainda não cadastrados.</b> <button class="link" id="djPendJ">Revisar e cadastrar</button></div></div>` : ''}
      ${DJEN.cadastrados().length ? `<p class="muted small right"><button class="link" id="djDesfJ">${icon('list')} Processos cadastrados pela OAB (${DJEN.cadastrados().length}) — devolver para a revisão</button></p>` : ''}
      <section class="card flush" id="tbl"></section>
      <div class="parc-h"><h2>${icon('users')} Processos em parceria <small class="muted">${rowsP.length}</small></h2><span class="btn-row"><button class="btn ghost sm" id="pRepP">${icon('edit')} Alterar representação</button><button class="btn ghost sm" id="pParc">${icon('users')} Parceiros</button></span></div>
      ${rowsP.length ? '<section class="card flush" id="tblP"></section>' : `<p class="muted small">${Parceria.lista().length ? 'Nenhum processo desta relação tem advogado parceiro intimado junto com os nossos.' : 'Toque em “Parceiros” e marque os advogados/escritórios parceiros (pela OAB intimada junto com os nossos): os processos deles passam a aparecer aqui.'}</p>`}`;
    $$('[data-pes]', v).forEach(b => b.onclick = () => { Judicial._pes = b.dataset.pes; App.render(true); });
    $('#djPendJ')?.addEventListener('click', () => DJEN.revisarPendentes());
    $('#djDesfJ')?.addEventListener('click', () => DJEN.gerenciarCadastrados());
    $('#kVal')?.addEventListener('click', () => Judicial.completarValores(procs));
    dataTable($('#tbl'), {
      id: 'proc-' + area, rows, schema: sc, cols: all ? ['numero', '_cli', '_area', 'classe', 'status', '_ult', '_prox'] : ['numero', '_cli', 'classe', 'orgao', 'status', '_ult', '_prox'],
      filters: [{ k: 'status', label: 'Situação', opts: SCHEMAS.processos.fields.find(f => f.k === 'status').opts }],
      tools: `<button class="icon-btn tool-print" id="pRel" title="Imprimir a relação de processos (com os filtros e a busca aplicados)">${icon('printer')}</button><button class="btn ghost sm" id="pRep" title="Marcar processos desta relação como em parceria">${icon('users')} Alterar representação</button>`,
      onOpen: p => location.hash = '#/processo/' + p.id, emptyMsg: 'Nenhum processo cadastrado nesta área.'
    });
    if (rowsP.length) dataTable($('#tblP'), {
      id: 'procP-' + area, rows: rowsP, schema: sc, cols: all ? ['numero', '_cli', '_parc', '_area', 'status', '_ult', '_prox'] : ['numero', '_cli', '_parc', 'classe', 'status', '_ult', '_prox'],
      filters: [{ k: '_parc', label: 'Parceiro', opts: [...new Set(rowsP.map(r => r._parc))].sort() }], onOpen: p => location.hash = '#/processo/' + p.id, emptyMsg: 'Nenhum processo em parceria.'
    });
    $('#pParc').onclick = () => Parceria.gerenciar();
    const nomeRel = (all ? 'Todos os processos' : (A?.nome || area)) + ' · ' + PES[pes][0];
    $('#pRep')?.addEventListener('click', () => Parceria.alterar(rows.map(r => DB.get('processos', r.id)).filter(Boolean), 'Processos do escritório — ' + nomeRel));
    $('#pRepP').onclick = () => Parceria.alterar(rowsP.map(r => DB.get('processos', r.id)).filter(Boolean), 'Processos em parceria — ' + nomeRel);
    $('#pRel').onclick = () => { const st = TableState['proc-' + area] || {}; Report.processos($('#tbl')._list || rows, { area: all ? null : area, situacao: st.f?.status || '', busca: st.q || '' }); };
    $('#nProc').onclick = () => Judicial.edit(null, all ? 'civil' : area);
    $('#nProcDocs').onclick = () => JudDocs.open();
  },
  /** pessoa física (pf), jurídica (pj) ou cliente a definir (nd), pelo tipo do cliente (ou CNPJ) */
  pessoa(p) {
    const cs = (p.clienteIds || []).map(id => DB.get('clientes', id)).filter(Boolean);
    if (!cs.length) return 'nd';
    return cs.some(c => c.tipo === 'Pessoa jurídica' || (!c.tipo && onlyDigits(c.doc).length === 14)) ? 'pj' : 'pf';
  },
  edit(p, area) {
    p = p || { area, status: 'Ativo', clienteIds: [] };
    const m = UI.editRecord('processos', p, {
      title: p.id ? 'Editar processo' : 'Novo processo',
      onSaved: saved => {
        if (!saved.tribunal) { const t = tribunalAlias(saved.numero); if (t) { saved.tribunal = t.toUpperCase(); DB.save('processos', saved); } }
        location.hash = '#/processo/' + saved.id; App.render();
      }
    });
    const n = $('#f_numero', m), t = $('#f_tribunal', m);
    n.addEventListener('input', () => {
      const d = onlyDigits(n.value); if (d.length === 20) { n.value = fmtCNJ(d); const a = tribunalAlias(d); if (a && !t.value) t.value = a.toUpperCase(); n.classList.toggle('invalid', !validCNJ(d)); }
    });
  },
  detail(v, id) {
    const p = DB.get('processos', id);
    if (!p) { v.innerHTML = `<div class="empty">${icon('alert')}<p>Processo não encontrado.</p></div>`; return; }
    const A = AREAS[p.area] || { nome: '', icon: 'scale' };
    App.crumbs([{ t: 'Judicial', href: '/judicial/todos' }, { t: A.nome, href: '/judicial/' + p.area }, { t: fmtCNJ(p.numero) }]);
    const movs = DB.where('movimentos', m => m.processoId === id).sort((a, b) => String(b.data).localeCompare(String(a.data)) || String(b.createdAt).localeCompare(String(a.createdAt)));
    const prazos = DB.where('prazos', x => x.processoId === id).sort((a, b) => String(a.data).localeCompare(String(b.data)));
    const clientes = (p.clienteIds || []).map(c => DB.get('clientes', c)).filter(Boolean);
    const visiveis = movs.filter(m => m.visivelCliente).length;
    v.innerHTML = `
    <div class="proc-h">
      <div>
        <div class="proc-tags">${pill(A.nome)} ${pill(p.status || 'Ativo')} ${p.fase ? `<span class="tag">${esc(p.fase)}</span>` : ''} ${p.transito ? `<span class="pill tj">${icon('scale')} Transitado em julgado em ${esc(fmtDate(p.transito))}</span>` : ''} ${p.segredo ? '<span class="pill critical">Segredo de justiça</span>' : ''} ${p.tribunal ? `<span class="tag">${esc(p.tribunal)}</span>` : ''} ${Parceria.de(p) ? `<span class="pill info">${icon('users')} Em parceria com ${esc(Parceria.rotulo(Parceria.de(p)))}</span>` : ''} <label class="rep-sel">${icon('users')} Representação <select class="input sm" id="pRepSel">${Parceria.opcoes(p.partes, Parceria.valor(p))}</select></label></div>
        <h1 class="mono proc-num">${esc(fmtCNJ(p.numero))} ${validCNJ(p.numero) ? '' : `<span class="pill serious" title="Dígito verificador não confere">verificar número</span>`}</h1>
        <p class="proc-sub">${esc(p.classe || 'Classe não informada')}${p.assunto ? ' · ' + esc(p.assunto) : ''}</p>
        <p class="proc-parts"><b>${esc(clientes.map(c => c.nome).join(', ') || 'Cliente não vinculado')}</b> <span class="muted">(${esc(p.polo || 'polo não informado')})</span> <span class="vs">×</span> ${esc(p.parteContraria || '—')}</p>
      </div>
      <div class="actions wrap">
        <button class="btn ghost" id="pEdit">${icon('edit')} Editar</button>
        <button class="btn ghost" id="pPrev">${icon('eye')} Ver como o cliente</button>
        <button class="btn ghost" id="pDocs">${icon('upload')} Juntar arquivos</button>
        <button class="btn primary" id="pSync">${icon('sync')} Buscar movimentações (DataJud)</button>
      </div>
    </div>
    ${Judicial.partesHtml(p)}
<section class="card dados-card"><header><h2>${icon('file')} Dados do processo</h2></header>
          <dl class="dl cols">
            <dt>Cliente(s)</dt><dd>${clientes.map(c => `<a href="#/clientes?c=${c.id}">${esc(c.nome)}</a>`).join(', ') || '—'}</dd>
            <dt>Órgão julgador</dt><dd>${esc(p.orgao || '—')}</dd><dt>Comarca</dt><dd>${esc(p.comarca || '—')}</dd>
            <dt>Distribuição</dt><dd>${esc(fmtDate(p.distribuicao) || '—')}</dd><dt>Valor da causa</dt><dd>${esc(fmtMoney(p.valorCausa) || '—')}</dd>
            <dt>Fase</dt><dd>${esc(p.fase || '—')}</dd>${p.transito ? `<dt>Trânsito em julgado</dt><dd>${esc(fmtDate(p.transito))} (fase de conhecimento)</dd>` : ''}<dt>Responsável</dt><dd>${esc(p.responsavel || '—')}</dd><dt>Honorários</dt><dd>${esc(p.honorarios || '—')}</dd>
            <dt>E-mail do cliente</dt><dd>${clientes.length ? clientes.map(c => c.email ? esc(c.email) : '<span class="t-warn">não informado</span>').join(', ') : '—'} ${clientes.length ? `<button class="link small" id="pMail">${clientes.some(c => c.email) ? 'alterar' : 'informar'}</button>` : ''}</dd>
            <dt>Aviso ao cliente</dt><dd>${p.notificarCliente ? (clientes.some(c => c.email) ? 'por e-mail a cada movimentação' : '<span class="t-warn">ligado, mas sem e-mail do cliente</span>') : 'desativado'} ${clientes.length ? `<button class="link small" id="pMail2">${p.notificarCliente ? 'configurar' : 'ativar'}</button>` : ''}</dd>
          </dl>
          ${p.obs ? `<div class="note-box"><span class="lbl">Anotações internas</span>${esc(p.obs)}</div>` : ''}
        </section>
    <div class="grid-main">
      <section class="card">
        <header><h2>${icon('history')} Movimentações</h2><div class="hdr-actions"><span class="muted small">${visiveis} de ${movs.length} visíveis ao cliente</span><button class="btn ghost sm" id="mAdd">${icon('plus')} Lançar</button></div></header>
        ${p.ultimaSync ? `<p class="muted small">Última consulta ao DataJud: ${esc(fmtDateTime(p.ultimaSync))}</p>` : ''}
        ${movs.length ? `<ol class="timeline">${movs.map(m => `<li class="${m.visivelCliente ? '' : 'hidden-mov'}"><span class="tl-dot"></span><div class="tl-head"><time>${esc(fmtDate(m.data))}</time>${m.origem === 'datajud' ? '<span class="badge">DataJud</span>' : m.origem === 'djen' ? '<span class="badge djen">DJEN</span>' : m.origem === 'documento' ? '<span class="badge soft">Documento</span>' : '<span class="badge soft">Escritório</span>'}<span class="sp"></span><button class="icon-btn sm" data-vis="${m.id}" title="${m.visivelCliente ? 'Visível ao cliente — clique para ocultar' : 'Oculto do cliente — clique para mostrar'}">${icon(m.visivelCliente ? 'eye' : 'eyeOff')}</button><button class="icon-btn sm" data-mov="${m.id}" title="Editar">${icon('edit')}</button></div><b class="tl-t">${esc(m.titulo)}</b>${Judicial.textoMov(m)}${m.link ? `<a class="link small" href="${esc(m.link)}" target="_blank" rel="noopener">${icon('link')} abrir publicação</a>` : ''}${m.explicacao ? `<p class="explain">${icon('user')} <span>${esc(m.explicacao)}</span></p>` : ''}</li>`).join('')}</ol>` : `<div class="empty sm">${icon('history')}<p>Nenhuma movimentação. Lance manualmente ou busque no DataJud.</p></div>`}
      </section>
      <div class="col">

        <section class="card"><header><h2>${icon('file')} Arquivos</h2>${p.pastaLink ? `<a class="link small" href="${esc(p.pastaLink)}" target="_blank" rel="noopener">${icon('link')} Pasta no Drive</a>` : ''}</header>
          ${(p.arquivos || []).length ? `<ul class="plain files">${p.arquivos.map(a => `<li>${icon('file')} ${a.link ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.nome)}</a>` : esc(a.nome)}${a.tipo ? ` <span class="muted small">· ${esc(a.tipo)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="muted small">Nenhum arquivo. Use “Juntar arquivos” para guardar petições, decisões e documentos na pasta do processo no Drive do escritório.</p>'}</section>
        <section class="card"><header><h2>${icon('calendar')} Agenda</h2><button class="btn ghost sm" id="aAdd">${icon('plus')} Novo</button></header>
          ${prazos.length ? `<ul class="agenda-list compact">${prazos.map(Views.agendaItem).join('')}</ul>` : '<p class="muted small">Nenhum prazo ou audiência.</p>'}</section>
      </div>
    </div>`;
    $('#pEdit').onclick = () => Judicial.edit(p);
    $('#pRepSel').onchange = async ev => { await Parceria.definir(p, ev.target.value); UI.toast('Representação alterada.', 'ok'); App.render(true); };
    ['#pMail', '#pMail2'].forEach(k => $(k)?.addEventListener('click', () => Judicial.emailCliente(p)));
    $$('[data-ptcli]', v).forEach(b => b.onclick = () => Judicial.tornarCliente(p, +b.dataset.ptcli));
    $('#pPrev').onclick = () => { if (!clientes.length) return UI.toast('Vincule um cliente ao processo.', 'warn'); Portal.preview(clientes[0].id, p.id); };
    $('#pSync').onclick = () => Judicial.datajud(p);
    $('#pDocs').onclick = () => JudDocs.open(p);
    $('#mAdd').onclick = () => Judicial.editMov(null, p);
    $('#aAdd').onclick = () => Judicial.editPrazo(null, p.id);
    $$('[data-mov]', v).forEach(b => b.onclick = () => Judicial.editMov(DB.get('movimentos', b.dataset.mov), p));
    $$('[data-vis]', v).forEach(b => b.onclick = async () => { const m = DB.get('movimentos', b.dataset.vis); m.visivelCliente = !m.visivelCliente; await DB.save('movimentos', m); App.render(true); });
    $$('[data-done]', v).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); Views.toggleDone(b.dataset.done); });
  },
  editMov(m, p) { UI.editRecord('movimentos', m || { data: todayISO(), visivelCliente: true, origem: 'manual' }, { extraBase: { processoId: p.id }, title: m ? 'Editar movimentação' : 'Lançar movimentação' }); },
  editPrazo(x, processoId) {
    const sc = processoId ? SCHEMAS.prazos : { ...SCHEMAS.prazos, fields: [F('processoId', 'Processo', 'select', { opts: DB.all('processos').map(p => p.id), labels: DB.all('processos').map(p => fmtCNJ(p.numero) + ' · ' + clienteNomes(p)) }), ...SCHEMAS.prazos.fields] };
    const old = SCHEMAS.prazos; SCHEMAS.prazos = sc;
    UI.editRecord('prazos', x || { tipo: 'Prazo', data: todayISO(), visivelCliente: false }, { extraBase: processoId ? { processoId } : {} });
    SCHEMAS.prazos = old; // o formulário já guardou o esquema usado
  },
  async datajud(p) {
    if (!validCNJ(p.numero)) return UI.toast('Confira o número do processo: o dígito verificador não confere.', 'bad');
    if (!Session.remote) return UI.toast('A consulta ao DataJud é feita pelo servidor. Conecte o Apps Script (veja CONFIGURAR-LOGIN.md).', 'warn', 6000);
    const b = $('#pSync'); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Consultando…';
    try {
      const r = await api('datajud', { numero: onlyDigits(p.numero) });
      const novos = Judicial.mergeDatajud(p, r);
      await DB.save('processos', p);
      if (novos.length) await DB.save('movimentos', novos);
      UI.toast(novos.length ? `${novos.length} movimentação(ões) nova(s) importada(s).` : (r.encontrado ? 'Nenhuma movimentação nova.' : 'Processo ainda não disponível no DataJud (a base do CNJ pode levar alguns dias para atualizar).'), novos.length ? 'ok' : 'warn', 6000);
      App.render(true);
    } catch (e) { UI.toast(e.message, 'bad'); b.disabled = false; b.innerHTML = icon('sync') + ' Buscar movimentações (DataJud)'; }
  },
  /** texto da movimentação: nas decisões publicadas, só a parte dispositiva (a íntegra fica em "ler inteiro teor") */
  recolher: `<button type="button" class="link small tl-rec" onclick="const d=this.closest('details');d.open=false;d.scrollIntoView({block:'nearest',behavior:'smooth'})">▲ recolher</button>`,
  /** completar o valor da causa dos processos que não têm (o DJEN e o DataJud não informam esse dado) */
  completarValores(procs) {
    const l = procs.filter(p => !(num(p.valorCausa) > 0));
    const m = UI.modal({ title: 'Valor da causa', sub: `${l.length} processo(s) sem valor informado`, wide: true,
      body: `<p class="muted small">O DJEN e o DataJud não informam o valor da causa. Digite os valores que souber (os vazios ficam como estão) — ou use “Juntar arquivos” com a petição inicial no processo, que a IA preenche sozinha.</p>
        <div class="table-wrap"><table class="dt"><thead><tr><th>Processo</th><th>Cliente</th><th>Classe</th><th style="width:170px">Valor da causa (R$)</th></tr></thead><tbody>
        ${l.map((p, i) => `<tr><td class="mono">${esc(fmtCNJ(p.numero))}</td><td>${esc(clienteNomes(p) || '—')}</td><td>${esc(p.classe || '')}</td><td><input class="input sm" data-vc="${i}" inputmode="decimal" placeholder="0,00"></td></tr>`).join('')}</tbody></table></div>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="vcOk">${icon('check')} Salvar valores</button>` });
    $('#vcOk', m).onclick = async () => {
      const mud = $$('[data-vc]', m).map(x => [l[+x.dataset.vc], num(x.value)]).filter(([, v]) => v > 0).map(([p, v]) => ({ ...p, valorCausa: v }));
      if (mud.length) await DB.save('processos', mud);
      UI.closeModal(); UI.toast(`${mud.length} valor(es) salvo(s).`); App.render(true);
    };
  },
  textoMov(m) {
    const t = m.descricao || ''; if (!t) return '';
    if (DJEN.ehDecisao(m.titulo)) {
      const d = DJEN.dispositivo(t);
      if (d.resumido) return `<p class="dispositivo"><span class="disp-tag">Dispositivo</span>${esc(d.texto)}</p><details class="tl-more full"><summary><span class="link small">ler inteiro teor</span></summary><p class="pre">${esc(t)}</p>${Judicial.recolher}</details>`;
    }
    return t.length > 420 ? `<details class="tl-more"><summary><span class="tl-prev">${esc(t.slice(0, 300))}… </span><span class="link small">ler tudo</span></summary><p class="pre">${esc(t)}</p>${Judicial.recolher}</details>` : `<p>${esc(t)}</p>`;
  },
  /** e-mail do(s) cliente(s) e aviso automático de andamento */
  emailCliente(p) {
    const cls = (p.clienteIds || []).map(i => DB.get('clientes', i)).filter(Boolean);
    const m = UI.modal({ title: 'E-mail do cliente', sub: fmtCNJ(p.numero),
      body: `<p class="muted small">É por este e-mail que o cliente recebe o aviso de cada nova movimentação visível para ele e, se você quiser, o acesso ao portal para acompanhar o processo.</p>
        ${cls.map((c, i) => `<div class="fld"><label>${esc(c.nome)}</label><input class="input" type="email" data-em="${i}" value="${esc(c.email || '')}" placeholder="nome@exemplo.com"></div>`).join('')}
        <label class="switch" style="margin-top:10px"><input type="checkbox" id="emAviso" ${p.notificarCliente || !cls.some(c => c.email) ? 'checked' : ''}><span></span>Avisar o cliente por e-mail a cada nova movimentação deste processo</label>
        <label class="switch"><input type="checkbox" id="emPortal"><span></span>Dar acesso ao portal do cliente (ele recebe um convite por e-mail)</label>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="emOk">${icon('check')} Salvar</button>` });
    $('#emOk', m).onclick = async () => {
      const mails = $$('[data-em]', m).map(x => x.value.trim().toLowerCase());
      const ruim = mails.find(e => e && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)); if (ruim) return UI.toast('E-mail inválido: ' + ruim, 'bad');
      const aviso = $('#emAviso', m).checked, portal = $('#emPortal', m).checked;
      const mud = cls.map((c, i) => ({ ...c, email: mails[i] })).filter((c, i) => c.email !== (cls[i].email || ''));
      if (mud.length) await DB.save('clientes', mud);
      if (!!p.notificarCliente !== aviso) await DB.save('processos', { ...p, notificarCliente: aviso });
      UI.closeModal();
      if (portal) for (const c of cls.map((c, i) => ({ ...c, email: mails[i] })).filter(c => c.email)) await Views.grantAccess(c);
      else UI.toast('Salvo.' + (aviso && !mails.some(Boolean) ? ' Atenção: sem e-mail, o aviso não tem para onde ir.' : ''), aviso && !mails.some(Boolean) ? 'warn' : 'ok');
      App.render(true);
    };
  },
  partesHtml(p) {
    // quem é cliente vem dos clientes vinculados ao processo (o que for escolhido em Editar vale aqui também)
    const nomesCli = new Set((p.clienteIds || []).map(i => DB.get('clientes', i)).filter(Boolean).map(c => norm(c.nome)));
    const ps = (p.partes || []).map((x, i) => ({ ...x, i, papel: x.papel || DJEN.papelDe(x.nome), nome: DJEN.limparNome(x.nome) })).filter(x => !DJEN.ehAdvDoEscritorio(x.nome)); if (!ps.length) return '';
    ps.forEach(x => x.cliente = nomesCli.size ? nomesCli.has(norm(x.nome)) : false);
    const grupo = (pl, tit) => { const l = ps.filter(x => (x.polo || '') === pl); return l.length ? `<div class="pt-grupo"><h4>${tit}</h4>${l.map(x => `<div class="pt-item"><div class="pt-linha"><div><b>${esc(x.nome)}</b>${x.cliente ? ' <span class="pill good">cliente</span>' : ''}${x.papel ? ` <small class="muted">${esc(x.papel)}</small>` : ''}${x.doc ? ` <small class="muted mono">${esc(fmtDoc(x.doc))}</small>` : ''}</div>${x.cliente ? '' : `<button class="btn ghost xs" data-ptcli="${x.i}" title="Tornar esta parte o cliente do escritório neste processo">${icon('user')} é o cliente</button>`}</div>${(x.advogados || []).length ? `<small class="pt-adv">${icon('user')} ${x.advogados.map(a => esc(a.nome) + (a.oab ? ` <span class="muted">(OAB ${esc(a.oab)}${a.uf ? '/' + esc(a.uf) : ''})</span>` : '') + (a.escritorio ? ' <span class="badge soft">escritório</span>' : '')).join(' · ')}</small>` : ''}</div>`).join('')}</div>` : ''; };
    return `<section class="card partes-card"><header><h2>${icon('users')} Partes</h2></header><div class="pt-cols">${grupo('Ativo', 'Polo ativo')}${grupo('Passivo', 'Polo passivo')}${grupo('Terceiro', 'Terceiros interessados')}${grupo('', 'Polo não informado')}</div></section>`;
  },
  /** troca o cliente do processo pela parte escolhida: vincula (ou cria) o cliente, acerta o polo e a parte contrária */
  async tornarCliente(p, idx) {
    const pt = (p.partes || [])[idx]; if (!pt) return;
    const nome = DJEN.limparNome(pt.nome);
    const antigos = (p.clienteIds || []).map(i => DB.get('clientes', i)).filter(Boolean);
    const msg = antigos.length ? `Trocar o cliente deste processo de <b>${esc(antigos.map(c => c.nome).join(', '))}</b> para <b>${esc(nome)}</b>?` : `Definir <b>${esc(nome)}</b> como cliente deste processo?`;
    if (!await UI.confirm(msg, 'Confirmar', false)) return;
    let c = DB.all('clientes').find(x => norm(x.nome) === norm(nome));
    if (!c) { c = { id: uid('cl'), tipo: DJEN.PJ.test(nome) ? 'Pessoa jurídica' : 'Pessoa física', nome, obs: `Cadastrado pelo processo ${fmtCNJ(p.numero)}. Completar CPF/CNPJ e contato.` }; await DB.save('clientes', c); }
    p.partes = p.partes.map((x, i) => ({ ...x, cliente: i === idx }));
    p.clienteIds = [c.id];
    if (pt.polo === 'Ativo' || pt.polo === 'Passivo') {
      p.polo = DJEN.poloCliente(pt.polo, p.area);
      p.parteContraria = p.partes.filter(x => x.polo && x.polo !== pt.polo && x.polo !== 'Terceiro' && !DJEN.ehAdvDoEscritorio(DJEN.limparNome(x.nome))).map(x => DJEN.limparNome(x.nome)).join('; ');
    }
    await DB.save('processos', p);
    // o cliente trocado, se foi criado automaticamente e não tem outro processo nem acesso ao portal, sai do cadastro
    const sobra = antigos.filter(a => a.id !== c.id && /^Cadastrado (automaticamente )?pelo processo/.test(a.obs || '') && !a.email && !DB.all('processos').some(x => (x.clienteIds || []).includes(a.id)));
    if (sobra.length) await DB.remove('clientes', sobra.map(a => a.id));
    UI.toast(`Cliente do processo: ${nome}.${sobra.length ? ` O cadastro de ${sobra.map(a => a.nome).join(', ')}, criado por engano, foi removido.` : ''}`, 'ok', 7000);
    App.render(true);
  },
  mergeDatajud(p, r) {
    p.ultimaSync = new Date().toISOString();
    if (!r.encontrado) return [];
    ['classe', 'orgao', 'assunto'].forEach(k => { if (!p[k] && r[k]) p[k] = r[k]; });
    if (!p.distribuicao && r.ajuizamento) p.distribuicao = parseDate(r.ajuizamento);
    if (!p.tribunal && r.tribunal) p.tribunal = r.tribunal;
    const tj = !p.transito && (r.movimentos || []).filter(m => /tr[âa]nsit[oa] em julgado/i.test(m.titulo + ' ' + (m.descricao || ''))).sort((a, b) => a.data.localeCompare(b.data))[0];
    if (tj) { p.transito = tj.data; setTimeout(() => UI.toast(`A fase de conhecimento transitou em julgado em ${fmtDate(tj.data)}.`, 'ok', 7000), 400); }
    const vis = escritorio().djVisivel !== false;
    const have = new Set(DB.where('movimentos', m => m.processoId === p.id).map(m => m.chave || (m.data + '|' + norm(m.titulo))));
    const novos = [];
    (r.movimentos || []).forEach(m => {
      const k = m.chave; if (have.has(k)) return; have.add(k);
      novos.push({ id: uid('mo'), processoId: p.id, data: m.data, titulo: m.titulo, descricao: m.descricao || '', origem: 'datajud', chave: k, visivelCliente: vis });
    });
    return novos;
  }
};

/* =====================================================================
   PARCERIAS — processos em que um advogado parceiro é intimado junto com os nossos
   ===================================================================== */
const Parceria = {
  lista: () => escritorio().parceiros || [],
  uf: u => String(u || '').toUpperCase(),
  igual(x, a) { return (onlyDigits(x.oab) && onlyDigits(x.oab) === onlyDigits(a.oab) && (!x.uf || !a.uf || Parceria.uf(x.uf) === Parceria.uf(a.uf))) || (!onlyDigits(a.oab) && x.nome && a.nome && norm(x.nome) === norm(a.nome)); },
  /** advogados que representam a mesma parte que os nossos (não os nossos) */
  coAdvs(p) { return (p.partes || []).flatMap(pt => (pt.advogados || []).some(a => DJEN.meuAdv(a)) ? (pt.advogados || []).filter(a => !DJEN.meuAdv(a)) : []); },
  /** parceiro do processo (ou null); ignorarNao = mesmo se marcado "não é parceria" */
  de(p, ignorarNao) {
    if (!p || (!ignorarNao && p.parceria === 'nao')) return null;
    const L = Parceria.lista(); if (!L.length) return null;
    if (p.parceiroId) { const x = L.find(x => x.id === p.parceiroId); if (x) return x; }
    for (const a of Parceria.coAdvs(p)) { const x = L.find(x => Parceria.igual(x, a)); if (x) return x; }
    return null;
  },
  /** opções de representação: próprio, parceiros cadastrados e advogados de fora na mesma parte (viram parceiros se escolhidos) */
  opcoes(partes, atual) {
    const co = Parceria.coAdvs({ partes }), L = Parceria.lista();
    const novos = co.filter((a, k) => !L.some(x => Parceria.igual(x, a)) && co.findIndex(b => Parceria.igual(b, a)) === k);
    const opt = (v, t) => `<option value="${esc(v)}" ${atual === v ? 'selected' : ''}>${esc(t)}</option>`;
    return opt('proprio', 'Próprio (só o escritório)') + L.map(x => opt('p:' + x.id, 'Em parceria com ' + Parceria.rotulo(x))).join('')
      + novos.map(a => opt('c:' + JSON.stringify({ nome: a.nome || '', oab: onlyDigits(a.oab), uf: Parceria.uf(a.uf) }), `Em parceria com ${DJEN.titulo ? DJEN.titulo(a.nome || '') : a.nome} (OAB ${onlyDigits(a.oab) || '—'}/${Parceria.uf(a.uf) || '—'})`)).join('');
  },
  valor: p => { const x = Parceria.de(p); return x ? 'p:' + x.id : 'proprio'; },
  /** grava a representação escolhida num processo já cadastrado */
  async definir(p, v) {
    const q = { ...p }; await Parceria.aplicar(q, v);
    if (v === 'proprio') q.parceiroId = ''; else q.parceria = '';
    await DB.save('processos', q);
  },
  /** alterar a representação de vários processos de uma vez */
  alterar(procs, titulo) {
    const L = procs.slice().sort((a, b) => String(clienteNomes(a) || '').localeCompare(String(clienteNomes(b) || '')));
    if (!L.length) return UI.toast('Nenhum processo nesta relação.');
    const m = UI.modal({ title: 'Alterar representação', sub: titulo + ' · escolha “Próprio” ou o parceiro e salve', wide: true,
      body: `<div class="table-wrap tw-fixa"><table class="dt"><thead><tr><th>Processo</th><th>Cliente(s)</th><th>Classe</th><th>Representação</th></tr></thead><tbody>
        ${L.map((p, i) => `<tr><td class="mono">${esc(fmtCNJ(p.numero))}</td><td>${esc(clienteNomes(p) || '—')}</td><td><small>${esc(p.classe || '')}</small></td><td><select class="input sm" data-rep="${i}" data-ini="${esc(Parceria.valor(p))}">${Parceria.opcoes(p.partes, Parceria.valor(p))}</select></td></tr>`).join('')}
        </tbody></table></div>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="repOk">${icon('check')} Salvar alterações</button>` });
    $('#repOk', m).onclick = async () => {
      const mud = $$('[data-rep]', m).filter(s => s.value !== s.dataset.ini);
      for (const s of mud) await Parceria.definir(DB.get('processos', L[+s.dataset.rep].id), s.value);
      UI.closeModal(); UI.toast(mud.length ? `Representação alterada em ${mud.length} processo(s).` : 'Nada foi alterado.', 'ok'); App.render(true);
    };
  },
  /** seletor de representação na revisão do DJEN (q = processo pendente) */
  select(q, i) {
    const { partes } = DJEN.analisar(DJEN.intsDe(q)), det = Parceria.de({ partes }), co = Parceria.coAdvs({ partes });
    return `<select class="input sm" data-djrep="${i}"><option value="" ${det ? '' : 'selected'}>Selecionar representação…</option>${Parceria.opcoes(partes, det ? 'p:' + det.id : '')}</select>${det ? '<small class="muted">parceiro já cadastrado</small>' : co.length ? `<small class="muted">${co.length} advogado(s) de fora na mesma parte</small>` : ''}`;
  },
  /** aplica a escolha da revisão ao processo novo */
  async aplicar(proc, v) {
    if (!v) return;
    if (v === 'proprio') { proc.parceria = 'nao'; return; }
    if (v.startsWith('p:')) { proc.parceiroId = v.slice(2); return; }
    if (v.startsWith('c:')) {
      const a = JSON.parse(v.slice(2)), L = Parceria.lista();
      let x = L.find(x => Parceria.igual(x, a));
      if (!x) { x = { id: uid('pa'), nome: DJEN.titulo ? DJEN.titulo(a.nome) : a.nome, oab: a.oab, uf: a.uf, escritorio: '' }; await DB.save('config', { ...escritorio(), id: 'escritorio', parceiros: [...L, x] }); }
      proc.parceiroId = x.id;
    }
  },
  rotulo: x => x.escritorio || x.nome || `OAB ${x.oab}/${Parceria.uf(x.uf)}`,
  candidatos() {
    const m = {};
    DB.all('processos').forEach(p => Parceria.coAdvs(p).forEach(a => {
      const k = onlyDigits(a.oab) ? onlyDigits(a.oab) + '/' + Parceria.uf(a.uf) : 'n:' + norm(a.nome);
      const c = m[k] = m[k] || { nome: a.nome || '', oab: onlyDigits(a.oab), uf: Parceria.uf(a.uf), procs: new Set() };
      c.procs.add(p.id); if (!c.nome && a.nome) c.nome = a.nome;
    }));
    return Object.values(m).filter(c => !Parceria.lista().some(x => Parceria.igual(x, c))).sort((a, b) => b.procs.size - a.procs.size || a.nome.localeCompare(b.nome));
  },
  async salvar(lista) { await DB.save('config', { ...escritorio(), id: 'escritorio', parceiros: lista }); App.render(true); Parceria.gerenciar(); },
  gerenciar() {
    const L = Parceria.lista(), cand = Parceria.candidatos();
    const n = x => DB.all('processos').filter(p => Parceria.de(p) === x || (Parceria.de(p) && Parceria.igual(Parceria.de(p), x))).length;
    const ufs = UF_TR.slice(1).map(u => u === 'dft' ? 'DF' : u.toUpperCase()).sort();
    const m = UI.modal({ title: 'Advogados e escritórios parceiros', wide: true,
      sub: 'Processo em que um parceiro é intimado junto com os nossos advogados (na mesma parte) vai para a relação “Processos em parceria”.',
      body: `<h4 class="sec">Parceiros (${L.length})</h4>
        ${L.length ? `<div class="parc-l">${L.map((x, i) => `<div class="parc-i"><div><b>${esc(x.nome || 'Advogado(a)')}</b><small class="muted">OAB ${esc(x.oab || '—')}/${esc(Parceria.uf(x.uf) || '—')} · ${n(x)} processo(s)</small></div><input class="input sm" data-pe="${i}" placeholder="Nome do escritório (opcional)" value="${esc(x.escritorio || '')}"><button class="icon-btn" data-pr="${i}" title="Deixar de ser parceiro">${icon('x')}</button></div>`).join('')}</div>` : '<p class="muted small">Nenhum parceiro marcado ainda.</p>'}
        <h4 class="sec">Intimados junto com os nossos advogados</h4>
        ${cand.length ? `<div class="parc-l">${cand.map((c, i) => `<div class="parc-i"><div><b>${esc(c.nome || 'Sem nome')}</b><small class="muted">OAB ${esc(c.oab || '—')}/${esc(c.uf || '—')} · ${c.procs.size} processo(s) com vocês</small></div><span></span><button class="btn ghost sm" data-pc="${i}">${icon('check')} É parceiro</button></div>`).join('')}</div>` : '<p class="muted small">Nenhum outro advogado aparece na mesma parte que os nossos nas intimações já recebidas.</p>'}
        <h4 class="sec">Incluir pela OAB</h4>
        <form class="adv-form" id="parcF"><input name="oab" placeholder="Nº da OAB" inputmode="numeric"><select name="uf">${ufs.map(u => `<option ${u === 'PB' ? 'selected' : ''}>${u}</option>`).join('')}</select><input name="esc" placeholder="Escritório (opcional)"><button class="btn primary sm">${icon('plus')} Incluir</button></form>`
    });
    $$('[data-pc]', m).forEach(b => b.onclick = () => { const c = cand[+b.dataset.pc]; Parceria.salvar([...L, { id: uid('pa'), nome: DJEN.titulo ? DJEN.titulo(c.nome) : c.nome, oab: c.oab, uf: c.uf, escritorio: '' }]); });
    $$('[data-pr]', m).forEach(b => b.onclick = () => Parceria.salvar(L.filter((_, i) => i !== +b.dataset.pr)));
    $$('[data-pe]', m).forEach(inp => inp.onchange = () => Parceria.salvar(L.map((x, i) => i === +inp.dataset.pe ? { ...x, escritorio: inp.value.trim() } : x)));
    $('#parcF', m).onsubmit = ev => {
      ev.preventDefault(); const f = ev.target, oab = onlyDigits(f.oab.value);
      if (!oab) return UI.toast('Informe o número da OAB.', 'bad');
      if (L.some(x => Parceria.igual(x, { oab, uf: f.uf.value }))) return UI.toast('Essa OAB já é parceira.', 'warn');
      const c = Parceria.candidatos().find(c => c.oab === oab && c.uf === f.uf.value);
      Parceria.salvar([...L, { id: uid('pa'), nome: c ? c.nome : '', oab, uf: f.uf.value, escritorio: f.esc.value.trim() }]);
    };
  }
};
/* =====================================================================
   CONSULTORIA JURÍDICA — empresas, auditoria de contratos, painel,
   importação/exportação Excel
   ===================================================================== */
const TABS = [
  ['painel', 'Painel', 'chart'], ['contratos', 'Contratos', 'file'], ['obrigacoes', 'Obrigações', 'check'], ['maoDeObra', 'Mão de obra', 'users'],
  ['materiais', 'Materiais', 'layers'], ['financeiro', 'Financeiro', 'briefcase'], ['medicoes', 'Medições', 'list'], ['indicadores', 'Indicadores', 'chart'],
  ['achados', 'Achados e plano de ação', 'alert'], ['supervenientes', 'Custos supervenientes', 'briefcase'], ['documentos', 'Documentos', 'file'], ['aditivos', 'Aditivos', 'edit'], ['remessas', 'Remessas mensais', 'upload'], ['portal', 'Portal da empresa', 'key']
];
const empRecs = (c, eid) => DB.where(c, r => r.empresaId === eid);
const tomadorBase0 = c => String(c.tomador || '').split(/ [–-] /)[0].replace(/\(ver unidade\)/i, '').trim() || 'Não informado';
/* Municípios que aparecem como tomadores ("Município de X", "Prefeitura Municipal de X"): a
 * prefeitura, as secretarias e os fundos municipais da mesma cidade contam como um só tomador. */
const RE_CIDADE = /(?:munic[ií]pio|prefeitura(?:\s+municipal)?)\s+d[eoa]s?\s+([A-ZÀ-Ú][A-Za-zÀ-ú' ]+?)(?:\s*(?:[\/(,–-]|\bE[SP]\b|$))/i;
const raizCnpj = c => onlyDigits(c.cnpjTomador).padStart(8, '0').slice(0, 8);
/* Municípios que aparecem como tomadores ("Município de X", "Prefeitura Municipal de X"): a
 * prefeitura, as secretarias e os fundos da mesma cidade contam como um só tomador — pelo nome
 * da cidade no texto ou pela raiz do CNPJ (as secretarias usam o CNPJ do município). */
const cidadeDe = c => { const m = String(c.tomador || '').match(RE_CIDADE); return m && m[1].trim().length > 2 ? m[1].trim().replace(/\s+/g, ' ') : ''; };
let _cidT = { k: '' };
const cidadesTomador = () => {
  const cs = DB.all('contratos'), key = DB.rev + '|' + cs.length + '|' + DB.lastSync;
  if (_cidT.k === key) return _cidT.v;
  const cid = new Set(), porRaiz = {}, cont = {}, ufc = {};
  cs.forEach(c => { const x = cidadeDe(c); if (x) { cid.add(x); if (onlyDigits(c.cnpjTomador).length >= 8) { const r = raizCnpj(c); (cont[r] = cont[r] || {})[x] = (cont[r][x] || 0) + 1; }
    const u = DocComum.ufDe([c.tomador, c.unidade, c.grupo].join(' ')); if (u) (ufc[x] = ufc[x] || {})[u] = (ufc[x][u] || 0) + 1; } });
  // a raiz do CNPJ fica com a cidade da maioria dos contratos (um CNPJ errado num contrato não muda o grupo dos outros)
  Object.entries(cont).forEach(([r, o]) => { porRaiz[r] = Object.entries(o).sort((a, b) => b[1] - a[1])[0][0]; });
  const uf = { Camaragibe: 'PE', Moreno: 'PE', Goiana: 'PE', Recife: 'PE', 'Serra Talhada': 'PE', 'Jaboatão dos Guararapes': 'PE', Igarassu: 'PE', Ipojuca: 'PE', Olinda: 'PE', Paulista: 'PE' }; // conhecidas, caso o cadastro não traga a UF
  Object.entries(ufc).forEach(([x, o]) => { uf[x] = Object.entries(o).sort((a, b) => b[1] - a[1])[0][0]; });
  _cidT = { k: key, v: { lista: [...cid], porRaiz, uf } };
  return _cidT.v;
};
/** município sempre com a UF logo depois do nome: "Município de Vila Velha/ES" */
const comUF = (txt, c) => {
  const t = String(txt || ''), m = t.match(RE_CIDADE); if (!m) return t;
  const cid = m[1].trim().replace(/\s+/g, ' '), uf = cidadesTomador().uf[cid] || (c ? DocComum.ufContrato(c) : '');
  if (!uf || new RegExp(cid.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[\\/–-]\\s*[A-Z]{2}\\b').test(t)) return t;
  return t.replace(cid, cid + '/' + uf);
};
const tomadorBase = c => {
  const C = cidadesTomador(), txt = norm([c.tomador, c.unidade, c.grupo, c.objeto].filter(Boolean).join(' '));
  const M = x => 'Município de ' + x + (C.uf[x] ? '/' + C.uf[x] : ''); // município sempre com /UF
  const propria = cidadeDe(c); if (propria) return M(propria); // a cidade escrita no tomador vale mais que o CNPJ
  if (onlyDigits(c.cnpjTomador).length >= 8 && C.porRaiz[raizCnpj(c)]) return M(C.porRaiz[raizCnpj(c)]);
  const cid = C.lista.find(x => new RegExp('\\b' + norm(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(txt));
  if (cid && /munic|prefeit|secretaria|fundo|camara|autarquia|sem[a-z]{1,5}\b|\bpm[a-z]{1,3}\b/.test(txt)) return M(cid);
  return tomadorBase0(c);
};

// leitura do período: abre/recolhe a lista de contratos pendentes
document.addEventListener('click', ev => {
  const ab = ev.target.closest('[data-insab]'), fe = ev.target.closest('[data-insfe]'); if (!ab && !fe) return;
  ev.preventDefault(); ev.stopPropagation();
  if (ab) { const d = ab.nextElementSibling; d.hidden = false; ab.hidden = true; }
  else { const d = fe.closest('.ins-d'); d.hidden = true; d.previousElementSibling.hidden = false; }
}, true);
const Consult = {
  list(v) {
    App.crumbs([{ t: 'Consultoria jurídica' }, { t: 'Empresas' }]);
    const emps = DB.all('empresas').sort((a, b) => (a.fantasia || a.razao).localeCompare(b.fantasia || b.razao));
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Consultoria jurídica</span><h1>Empresas</h1><p class="muted">Empresas atendidas na gestão e auditoria de contratos.</p></div><div class="actions"><button class="btn ghost" id="nEmp">${icon('plus')} Nova empresa</button><button class="btn primary" id="nEmpDocs">${icon('upload')} Cadastrar pelos documentos</button></div></div>
    ${emps.length ? `<div class="emp-grid">${emps.map(e => {
      const cs = empRecs('contratos', e.id), at = cs.filter(contratoAtivo), ach = empRecs('achados', e.id).filter(achadoAberto);
      const cart = at.reduce((s, c) => s + (num(c.valorMensal) || 0), 0);
      return `<a class="emp-card" href="#/empresa/${e.id}"><div class="emp-ini">${esc((e.fantasia || e.razao).slice(0, 2).toUpperCase())}</div><div class="emp-body"><b>${esc(e.fantasia || e.razao)}</b><small>${esc(e.razao)}${e.cnpj ? ' · ' + esc(fmtDoc(e.cnpj)) : ''}</small>
        <div class="emp-stats"><span><b>${cs.length}</b> contratos</span><span><b>${at.length}</b> vigentes</span><span><b>${ach.length}</b> achados abertos</span>${cart ? `<span><b>${fmtMoneyShort(cart)}</b>/mês</span>` : ''}</div></div>${icon('chevR')}</a>`;
    }).join('')}</div>` : `<div class="empty big">${icon('building')}<h3>Nenhuma empresa cadastrada</h3><p>Digite o CNPJ (os dados vêm da Receita Federal) ou simplesmente arraste a pasta com os contratos e a planilha — o app identifica a empresa e cadastra tudo.</p><div class="btn-row center"><button class="btn ghost" id="nEmp2">${icon('plus')} Cadastrar pelo CNPJ</button><button class="btn primary" id="nEmpDocs2">${icon('upload')} Cadastrar pelos documentos</button></div></div>`}`;
    $('#nEmp').onclick = () => Consult.editEmpresa(null);
    $('#nEmp2') && ($('#nEmp2').onclick = () => Consult.editEmpresa(null));
    $('#nEmpDocs').onclick = () => Docs.open(null);
    $('#nEmpDocs2') && ($('#nEmpDocs2').onclick = () => Docs.open(null));
  },
  editEmpresa(e) {
    const rec = e ? { ...e } : {};
    UI.editRecord('empresas', rec, { onSaved: async s => { if (s.emailPortal) await Consult.clientePortal(s); location.hash = '#/empresa/' + s.id; App.render(); } });
    // logo da empresa (aparece na abertura do portal): escolhido aqui e gravado ao salvar
    const f = $('#modal form'); if (!f) return;
    const box = document.createElement('div'); box.className = 'fld full logo-fld';
    const desenha = () => { box.innerHTML = `<label>Logo da empresa</label><div class="logo-row"><div class="logo-prev">${rec.logo ? `<img src="${esc(rec.logo)}" alt="">` : `<span>${esc(rec.sigla || (rec.fantasia || rec.razao || '?').slice(0, 2).toUpperCase())}</span>`}</div><button type="button" class="btn ghost sm" id="lgEsc">${icon('image')} ${rec.logo ? 'Trocar logo' : 'Escolher logo'}</button>${rec.logo ? `<button type="button" class="link small danger-text" id="lgRem">remover</button>` : ''}<small class="muted">Aparece na abertura do portal da empresa. Grava ao salvar.</small></div>`;
      $('#lgEsc', box).onclick = () => ConnSplash.lerLogo(url => { rec.logo = url; desenha(); });
      $('#lgRem', box)?.addEventListener('click', () => { rec.logo = ''; desenha(); }); };
    desenha(); f.prepend(box);
  },
  emailsPortal: e => [...new Set(String(e.emailPortal || '').toLowerCase().split(/[\s,;]+/).filter(x => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)))],
  /** a própria empresa é o cliente do portal: cria/atualiza o cliente pessoa jurídica e liga à empresa */
  async clientePortal(e) {
    const cnpj = onlyDigits(e.cnpj), atual = DB.get('clientes', e.clienteId);
    let c = atual && atual.tipo === 'Pessoa jurídica' && (!cnpj || onlyDigits(atual.doc) === cnpj) ? atual : (cnpj && DB.where('clientes', x => onlyDigits(x.doc) === cnpj)[0]) || null;
    const dados = { nome: e.razao || e.fantasia, tipo: 'Pessoa jurídica', doc: e.cnpj || '', email: Consult.emailsPortal(e)[0] || '', telefone: e.telefone || '', endereco: e.endereco || '', origem: 'consultoria' };
    [c] = await DB.save('clientes', c ? { ...c, ...dados, nome: c.nome || dados.nome } : dados);
    if (e.clienteId !== c.id) await DB.save('empresas', { ...DB.get('empresas', e.id), clienteId: c.id });
    return c;
  },
  /* ---------------- ACESSOS AO PORTAL (perfis por empresa) ---------------- */
  PERFIS: [['func', 'Funcionário'], ['ger', 'Gerente / Administrador'], ['dir', 'Diretoria']],
  async portalTab(host, e) {
    const pubN = empRecs('achados', e.id).filter(a => a.visivelEmpresa === 'Sim').length, totN = empRecs('achados', e.id).length;
    const achBox = `<section class="card"><header><h2>${icon('alert')} Plano de ação no portal</h2><button class="btn ghost sm" id="ppPub">${icon('eye')} Escolher o que publicar</button></header><p class="muted small"><b>${pubN}</b> de ${totN} achados visíveis à empresa. O gerente vê todos os publicados; o funcionário, só os atribuídos a ele; a diretoria, só os números.</p></section>`;
    if (!Session.remote) { host.innerHTML = `<section class="card"><header><h2>${icon('key')} Acessos ao portal</h2><button class="btn ghost sm" id="ppVer">${icon('eye')} Ver como a empresa</button></header><p class="muted">Os acessos ao portal ficam no servidor. No modo local, use “Ver como a empresa”.</p></section>` + achBox; $('#ppPub', host).onclick = () => Consult.publicar(e); $('#ppVer', host).onclick = async () => Portal.preview((await Consult.clientePortal(DB.get('empresas', e.id))).id); return; }
    host.innerHTML = `<section class="card"><p class="muted">Carregando acessos…</p></section>`;
    let us = [], ped = [];
    try { [us, ped] = await Promise.all([api('users'), api('pedidosEquipe', { empresaId: e.id })]); } catch (err) { host.innerHTML = `<section class="card"><p class="muted">${esc(err.message)}</p></section>`; return; }
    const cid = e.clienteId, entr = u => String(u.clienteId || '').split(/[,;\s]+/).find(x => x.split(':')[0] === cid);
    const ms = cid ? us.filter(u => u.papel === 'cliente' && entr(u)).map(u => ({ ...u, perfil: (entr(u).split(':')[1] || 'func') })) : [];
    const outras = u => String(u.clienteId || '').split(/[,;\s]+/).filter(x => x && x.split(':')[0] !== cid).map(x => { const [id, pf] = x.split(':'), em = DB.where('empresas', z => z.clienteId === id)[0]; return (em ? em.fantasia || em.razao : DB.get('clientes', id)?.nome || '') + ' · ' + ({ func: 'Funcionário', ger: 'Gerente', dir: 'Diretoria' }[pf || 'func']); }).filter(z => !z.startsWith(' ·')).join('; ');
    const nomesEmp = new Set([...DB.all('clientes').map(c => norm(c.nome || '')), ...DB.all('empresas').flatMap(z => [norm(z.razao || ''), norm(z.fantasia || '')])]);
    const nomeP = u => Perfis.nomePessoa(u.pessoa) || (u.nome && !nomesEmp.has(norm(u.nome)) ? Perfis.nomePessoa(u.nome) : '');
    const opt = sel => Consult.PERFIS.map(([k, l]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${l}</option>`).join('');
    host.innerHTML = `<section class="card"><header><h2>${icon('key')} Acessos ao portal <small class="muted">${ms.length}</small></h2><button class="btn ghost sm" id="ppVer">${icon('eye')} Ver como a empresa</button></header>
        <p class="muted small"><b>Funcionário</b>: contratos (lista), pendências atribuídas e remessa. <b>Gerente</b>: contratos (lista), plano de ação, revisa e envia a remessa, pede acessos de funcionários. <b>Diretoria</b>: painel com carteira, receita, custos e margem (só consulta).</p>
        ${ms.length ? `<div class="table-wrap"><table class="dt"><thead><tr><th>Pessoa</th><th>Perfil nesta empresa</th><th>Situação</th><th></th></tr></thead><tbody>${ms.map(u => `<tr><td>${Perfis.pessoaHtml(nomeP(u), u.email, u.telefone)}${outras(u) ? `<small class="muted" style="display:block">Também acessa: ${esc(outras(u))}</small>` : ''}</td><td><select class="input sm" data-pf="${esc(u.email)}">${opt(u.perfil)}</select></td><td><small>${u.status !== 'autorizado' ? esc(u.status) : u.ultimoAcesso ? 'último acesso ' + fmtDateTime(u.ultimoAcesso) : 'convidado, ainda não entrou'}${u.temSenha ? ' · senha criada' : ''}</small></td><td class="right nowrap"><button class="link small" data-conv="${esc(u.email)}">reenviar convite</button>${u.temSenha ? ` · <button class="link small" data-zs="${esc(u.email)}">zerar senha</button>` : ''} · <button class="link small danger-text" data-rmv="${esc(u.email)}">remover</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Ninguém tem acesso ainda.</p>'}</section>
      ${ped.length ? `<section class="card"><header><h2>⏳ Pedidos do gerente <small class="muted">${ped.length}</small></h2></header>${ped.map(p => `<div class="u-row"><div class="u-who"><b>${p.tipo === 'remover' ? 'Remover' : 'Incluir como funcionário'}: ${esc(p.nome || p.email)}</b><small>${esc(p.email)}${p.telefone ? ' / ' + esc(p.telefone) : ''} · pedido por ${esc(p.por)} em ${fmtDateTime(p.em)}</small></div><div class="u-act"><button class="btn primary sm" data-apr="${p.id}">Aprovar</button><button class="btn ghost sm" data-rec="${p.id}">Recusar</button></div></div>`).join('')}</section>` : ''}
      <section class="card"><header><h2>${icon('plus')} Adicionar acesso</h2></header><form class="grid-form" id="ppF"><div class="fld"><label>Nome completo</label><input name="nome" autocomplete="off"></div><div class="fld"><label>E-mail</label><input name="email" type="email" required></div><div class="fld"><label>WhatsApp</label><input name="tel" inputmode="tel" placeholder="83 99999.9999"></div><div class="fld"><label>Perfil</label><select name="pf">${opt('func')}</select></div><p class="muted small full">Nome e WhatsApp são opcionais aqui; a própria pessoa pode completar ou corrigir em “Meus dados”, no portal.</p><div class="fld right" style="align-self:end"><button class="btn primary" id="ppAdd">${icon('mail')} Liberar e enviar convite</button></div></form></section>
      ${achBox}`;
    const salvar = async (user, invite, btn, msg) => {
      const h0 = btn?.innerHTML; if (btn) { btn.disabled = true; btn.innerHTML = `${icon('sync', 'spin')} Enviando…`; }
      try { await api('userSave', { user, invite, appUrl: location.origin + location.pathname }); UI.toast(msg, 'ok', 6000); Consult.portalTab(host, e); }
      catch (err) { if (btn) { btn.disabled = false; btn.innerHTML = h0; } UI.toast(err.message, 'bad', 7000); }
    };
    const garanteCli = async () => (await Consult.clientePortal(DB.get('empresas', e.id))).id;
    $('#ppVer', host).onclick = async () => Portal.preview(await garanteCli());
    $('#ppF', host).onsubmit = async ev => { ev.preventDefault(); const f = ev.target, c = await garanteCli(); salvar({ email: f.email.value.trim().toLowerCase(), pessoaNome: f.nome.value.trim(), pessoaTel: f.tel.value.trim(), papel: 'cliente', clienteId: c + ':' + f.pf.value, status: 'autorizado' }, true, $('#ppAdd', host), `Acesso liberado e convite enviado para ${f.email.value.trim()}.`); };
    $$('[data-pf]', host).forEach(s => s.onchange = () => salvar({ email: s.dataset.pf, papel: 'cliente', clienteId: cid + ':' + s.value, status: 'autorizado' }, false, null, 'Perfil alterado. Vale a partir do próximo acesso da pessoa.'));
    $$('[data-conv]', host).forEach(b => b.onclick = () => salvar({ email: b.dataset.conv, papel: 'cliente', clienteId: cid + ':' + ms.find(u => u.email === b.dataset.conv).perfil, status: 'autorizado' }, true, b, 'Convite reenviado.'));
    $$('[data-zs]', host).forEach(b => b.onclick = async () => { if (!confirm(`Zerar a senha de ${b.dataset.zs}?`)) return; try { await api('senhaZerar', { email: b.dataset.zs }); UI.toast('Senha zerada.', 'ok'); Consult.portalTab(host, e); } catch (err) { UI.toast(err.message, 'bad'); } });
    $$('[data-rmv]', host).forEach(b => b.onclick = () => confirm(`Remover o acesso de ${b.dataset.rmv} a esta empresa? As outras empresas dele não mudam.`) && salvar({ email: b.dataset.rmv, papel: 'cliente', clienteId: '', removerCliente: cid, status: 'autorizado' }, false, b, 'Acesso removido.'));
    $$('[data-apr]', host).forEach(b => b.onclick = async () => { const p = ped.find(x => x.id === b.dataset.apr), c = await garanteCli(); b.disabled = true;
      try { await api('userSave', p.tipo === 'remover' ? { user: { email: p.email, papel: 'cliente', clienteId: '', removerCliente: c, status: 'autorizado' } } : { user: { email: p.email, pessoaNome: p.nome || '', pessoaTel: p.telefone || '', papel: 'cliente', clienteId: c + ':func', status: 'autorizado' }, invite: true, appUrl: location.origin + location.pathname });
        await api('pedidoResolver', { id: p.id, aprovado: true }); UI.toast(p.tipo === 'remover' ? 'Acesso removido.' : 'Aprovado e convite enviado.', 'ok'); Consult.portalTab(host, e); } catch (err) { b.disabled = false; UI.toast(err.message, 'bad'); } });
    $$('[data-rec]', host).forEach(b => b.onclick = async () => { try { await api('pedidoResolver', { id: b.dataset.rec, aprovado: false }); UI.toast('Pedido recusado.'); Consult.portalTab(host, e); } catch (err) { UI.toast(err.message, 'bad'); } });
    $('#ppPub', host).onclick = () => Consult.publicar(e);
  },
  /** escolher quais achados aparecem no portal da empresa */
  publicar(e) {
    const as = empRecs('achados', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    if (!as.length) return UI.toast('Esta empresa não tem achados.');
    const m = UI.modal({ title: 'Publicar achados no portal', sub: esc(e.fantasia || e.razao) + ' · marque o que a empresa pode ver', wide: true,
      body: `<div class="btn-row"><button class="link small" id="pbTodos">marcar todos</button><button class="link small" id="pbAb">só os em aberto</button><button class="link small" id="pbNen">desmarcar todos</button></div>
        <div class="rm-dv">${as.map(a => `<label class="chk"><input type="checkbox" data-pb="${a.id}" ${a.visivelEmpresa === 'Sim' ? 'checked' : ''}><span class="pill ${/alto|crít/i.test(a.risco || '') ? 'bad' : /médio/i.test(a.risco || '') ? 'warn' : 'muted'}">${esc(a.risco || '—')}</span><span><b>${esc(a.codigo || '')}</b> ${esc(a.contrato || '')} — ${esc(String(a.achado || '').slice(0, 160))} <small class="muted">(${esc(a.status || 'Pendente')})</small></span></label>`).join('')}</div>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="pbOk">${icon('check')} Salvar</button>` });
    const cx = () => $$('[data-pb]', m);
    $('#pbTodos', m).onclick = () => cx().forEach(c => c.checked = true);
    $('#pbNen', m).onclick = () => cx().forEach(c => c.checked = false);
    $('#pbAb', m).onclick = () => cx().forEach(c => c.checked = achadoAberto(DB.get('achados', c.dataset.pb)));
    $('#pbOk', m).onclick = async () => { const mud = cx().map(c => ({ a: DB.get('achados', c.dataset.pb), v: c.checked ? 'Sim' : 'Não' })).filter(x => (x.a.visivelEmpresa || 'Não') !== x.v).map(x => ({ ...x.a, visivelEmpresa: x.v }));
      if (mud.length) await DB.save('achados', mud); UI.closeModal(); UI.toast(`${mud.length} achado(s) atualizado(s).`, 'ok'); App.render(true); };
  },
  async habilitarPortal(e, btn) {
    const mails = Consult.emailsPortal(e);
    if (!mails.length) { UI.toast('Informe ao menos um e-mail de acesso ao portal no cadastro da empresa.', 'warn'); return Consult.editEmpresa(e); }
    const c = await Consult.clientePortal(e);
    if (!Session.remote) { UI.toast('Empresa ligada ao portal. No modo local, use “Ver como o cliente” para testar.', 'ok', 6000); return App.render(true); }
    const ja = DB.get('empresas', e.id).portalEmails || [], novos = mails.filter(x => !ja.includes(x));
    const enviar = novos.length ? novos : (confirm('Todos os e-mails já foram convidados. Reenviar o convite para todos?\n\n' + mails.join('\n')) ? mails : []);
    if (!enviar.length) return;
    const html0 = btn?.innerHTML; if (btn) { btn.disabled = true; btn.classList.add('busy'); }
    const prog = (i) => { if (btn) btn.innerHTML = `${icon('sync', 'spin')} Enviando convite${enviar.length > 1 ? ` ${i}/${enviar.length}` : ''}…`; };
    try { let i = 0; for (const m of enviar) { prog(++i); await api('userSave', { user: { email: m, papel: 'cliente', clienteId: c.id, status: 'autorizado' }, invite: true, appUrl: location.origin + location.pathname }); }
      await DB.save('empresas', { ...DB.get('empresas', e.id), portalConvite: new Date().toISOString(), portalEmails: [...new Set([...ja, ...enviar])] });
      App.render(true);
      UI.modal({ title: 'Portal habilitado', sub: esc(e.fantasia || e.razao), body: `<div class="notice ok">${icon('check')}<div>Convite enviado para:<br><b>${enviar.map(esc).join('<br>')}</b></div></div><p class="muted">Cada pessoa abre o link do app, toca em <b>“Sou cliente — consultar meus processos”</b>, informa o próprio e-mail e digita o código que chega por e-mail.</p>`, foot: '<span class="sp"></span><button class="btn primary" data-close>Entendi</button>' });
    } catch (err) { if (btn) { btn.disabled = false; btn.classList.remove('busy'); btn.innerHTML = html0; } UI.toast('Não foi possível enviar o convite: ' + err.message, 'bad', 7000); }
  },


  workspace(v, eid, tab) {
    const e = DB.get('empresas', eid);
    if (!e) { v.innerHTML = `<div class="empty">${icon('alert')}<p>Empresa não encontrada.</p></div>`; return; }
    const T = TABS.find(t => t[0] === tab) || TABS[0];
    if (tab === 'relatorios') { history.replaceState(null, '', '#/empresa/' + e.id + '/painel'); setTimeout(() => Report.dialog(e), 300); } // a aba Relatórios saiu: o relatório se emite só pela janela
    App.crumbs([{ t: 'Consultoria', href: '/empresas' }, { t: e.fantasia || e.razao, href: '/empresa/' + eid }, { t: T[1] }]);
    const count = c => empRecs(c, eid).length;
    const portalBtn = `<button class="btn ghost" id="wPortal" title="Quem acessa o portal desta empresa e com qual perfil">${icon('key')} Acessos ao portal</button>`;
    v.innerHTML = `<div class="ws-h"><div class="emp-ini lg">${esc((e.fantasia || e.razao).slice(0, 2).toUpperCase())}</div><div><span class="eyebrow">Consultoria jurídica</span><h1>${esc(e.fantasia || e.razao)}</h1><p class="muted">${esc(e.razao)}${e.cnpj ? ' · CNPJ ' + esc(fmtDoc(e.cnpj)) : ''}${e.segmento ? ' · ' + esc(e.segmento) : ''}</p></div>
      <div class="actions wrap"><button class="btn ghost" id="wEdit">${icon('edit')} Empresa</button>${portalBtn}<button class="btn ghost" id="wExp">${icon('download')} Exportar Excel</button><button class="btn ghost" id="wRep">${icon('printer')} Relatório de auditoria</button><button class="btn primary" id="wDocs">${icon('upload')} Juntar documentos</button></div></div>
      <div class="tabs scroll">${TABS.map(([k, l, i]) => `<a href="#/empresa/${eid}/${k}" class="${k === T[0] ? 'on' : ''}">${l}${SCHEMAS[k] ? `<em>${count(k)}</em>` : ''}</a>`).join('')}</div>
      <div id="wsBody"></div>`;
    $('#wEdit').onclick = () => Consult.editEmpresa(e);
    $('#wPortal').onclick = () => location.hash = '#/empresa/' + e.id + '/portal';
    $('#wDocs').onclick = () => Docs.open(e);
    $('#wExp').onclick = () => Consult.exportar(e);
    $('#wRep').onclick = () => Report.dialog(e);
    const body = $('#wsBody');
    if (T[0] === 'painel') Consult.painel(body, e);
    else if (T[0] === 'remessas') Remessa.tab(body, e);
    else if (T[0] === 'portal') Consult.portalTab(body, e);
    else Consult.tabela(body, e, T[0]);
  },

  tabela(host, e, coll) {
    const sc = SCHEMAS[coll], rows = empRecs(coll, e.id);
    const ctx = { empresaId: e.id };
    const filters = [];
    if (sc.fields.find(f => f.k === 'contrato')) filters.push({ k: 'contrato', label: 'Contrato', opts: [...new Set(rows.map(r => r.contrato).filter(Boolean))].sort() });
    const stF = sc.fields.find(f => (f.k === 'status' || f.k === 'risco') && f.type === 'select'); if (stF) filters.push({ k: stF.k, label: stF.label.split(' (')[0], opts: [...new Set(rows.map(r => r[stF.k]).filter(Boolean))] });
    const gaps = rows.reduce((s, r) => s + sc.fields.filter(f => isGap(r[f.k])).length, 0);
    host.innerHTML = `${coll === 'indicadores' ? `<div class="notice soft">${icon('chart')}<div>Lance mês a mês a receita, custos, folha, tributos (INSS, FGTS, ISS, federais) e a movimentação de pessoal. Esses dados alimentam os gráficos do <b>Painel</b> e do relatório.</div></div>` : ''}
      ${gaps ? `<div class="notice warn">${icon('alert')}<div><b>${gaps} campo(s) “não identificado no contrato”</b> nesta aba — lacunas documentais que reduzem o índice de completude. Clique no registro para completar quando o documento for obtido.</div></div>` : ''}
      ${coll === 'documentos' ? DocComum.avisoHtml(e) + Consult.conferenciaHtml(e) : ''}<section class="card flush" id="dt"></section>`;
    if (coll === 'documentos') Consult.bindConferencia(host, e);
    $$('[data-dcom]', host).forEach(b => b.onclick = () => DocComum.definir(e, DB.get('documentos', b.dataset.dcom)));
    $$('[data-dgver]', host).forEach(b => b.onclick = () => DocGeral.ver(e, DB.get('documentos', b.dataset.dgver)));
    const open = r => coll === 'contratos' ? Consult.contrato360(e, r) : UI.editRecord(coll, r, { ctx });
    dataTable($('#dt'), { id: coll + e.id, rows, schema: sc, filters, sortDefault: coll === 'documentos' ? 'createdAt' : sc.key || (sc.fields.some(f => f.k === 'contrato') ? 'contrato' : null), sortDir: coll === 'documentos' ? -1 : 1, onOpen: open, actions: `<button class="btn primary sm" id="dtNew">${icon('plus')} Novo</button>`, emptyMsg: `Nenhum registro em ${sc.titulo}. Use “Novo” ou importe a planilha.` });
    $('#dtNew').onclick = () => {
      const base = {}; if (coll === 'contratos' && e.sigla) { const n = rows.map(r => +(String(r.codigo).match(/(\d+)$/) || [0, 0])[1]).reduce((a, b) => Math.max(a, b), 0) + 1; base.codigo = `${e.sigla}-${String(n).padStart(3, '0')}`; }
      if (coll === 'achados') base.status = 'Pendente';
      UI.editRecord(coll, base, { ctx, extraBase: { empresaId: e.id } });
    };
    const k = new URLSearchParams(location.hash.split('?')[1] || '').get('k');
    if (k && coll === 'contratos') { const r = DB.get('contratos', k); r && Consult.contrato360(e, r); }
  },

  /* visão 360º do contrato: tudo que se relaciona a ele */
  /** tipo "canônico" de um documento, para casar inventário × peças do compilado */
  tipoDoc: t => /aditivo|apostil/i.test(t || '') ? 'aditivo' : /refer[eê]ncia|\bTR\b/i.test(t || '') ? 'tr' : /edital/i.test(t || '') ? 'edital' : /planilha/i.test(t || '') ? 'planilha' : /anexo/i.test(t || '') ? 'anexo' : /contrato/i.test(t || '') ? 'contrato' : 'outro',
  /** compilado (com link) que já contém a peça deste documento do inventário */
  cobertoPor(d, l) { if (d.link) return null; const k = Consult.tipoDoc(d.tipo || d.arquivo); return l.find(x => x.link && (x.pecas || []).some(p => Consult.tipoDoc(p.tipo) === k)) || null; },
  /** o que um PDF contém: várias peças num arquivo só (aditivo + contrato + TR + anexos) */
  conteudoDoc(e, c, d) {
    const T = ['Termo aditivo', 'Contrato', 'Termo de referência', 'Edital', 'Planilha de custos', 'Anexo', 'Outro'];
    const at = d.pecas || [], pega = t => at.find(x => x.tipo === t);
    const m = UI.modal({ title: 'O que este PDF contém?', sub: esc(d.arquivo || ''), body: `<p class="muted small">Marque as peças que estão neste arquivo e, se souber, a página em que cada uma começa. Assim o app sabe, por exemplo, que o contrato principal está aqui mesmo que o PDF comece pelo aditivo.</p>
      <table class="mini pecas-t"><thead><tr><th></th><th>Peça</th><th>Página inicial</th><th>Página final</th></tr></thead><tbody>${T.map((t, i) => { const x = pega(t) || {}; return `<tr><td><input type="checkbox" data-pc="${i}" ${pega(t) ? 'checked' : ''}></td><td>${t}</td><td><input class="input sm" type="number" min="1" data-pi="${i}" value="${esc(x.paginaInicial || '')}"></td><td><input class="input sm" type="number" min="1" data-pf="${i}" value="${esc(x.paginaFinal || '')}"></td></tr>`; }).join('')}</tbody></table>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="pcOk">${icon('check')} Salvar</button>` });
    $$('[data-pi],[data-pf]', m).forEach(x => x.oninput = () => { const i = x.dataset.pi ?? x.dataset.pf; if (x.value) $(`[data-pc="${i}"]`, m).checked = true; });
    $('#pcOk', m).onclick = async () => {
      const pecas = T.map((t, i) => $(`[data-pc="${i}"]`, m).checked ? { tipo: t, paginaInicial: +$(`[data-pi="${i}"]`, m).value || null, paginaFinal: +$(`[data-pf="${i}"]`, m).value || null } : null).filter(Boolean)
        .sort((a, b) => (a.paginaInicial || 999) - (b.paginaInicial || 999));
      await DB.save('documentos', { ...d, pecas, tipo: pecas.length > 1 ? 'PDF compilado' : (pecas[0]?.tipo || d.tipo) });
      UI.toast('Conteúdo do PDF registrado.'); Consult.contrato360(e, DB.get('contratos', c.id) || c);
    };
  },
  /** legenda discreta: o que falta na documentação deste contrato */
  diagArquivos(e, c, l) {
    const eAd = d => (d.pecas || []).length ? (d.pecas || []).some(x => /aditivo|apostil/i.test(x.tipo || '')) : /aditivo|apostil/i.test((d.tipo || '') + ' ' + (d.arquivo || ''));
    const temPeca = (d, re) => (d.pecas || []).some(x => re.test(x.tipo || ''));
    const eCt = d => temPeca(d, /^contrato/i) || (!eAd(d) && /contrato/i.test(d.tipo || ''));
    const lk = l.filter(d => d.link && !DocComum.ehComum(d)), ctOk = lk.some(eCt), adOk = lk.some(eAd), semLink = l.filter(d => !d.link && !Consult.cobertoPor(d, l)), cobertos = l.filter(d => Consult.cobertoPor(d, l));
    const temAditivo = adOk || l.some(eAd) || (c.aditivos && !isGap(c.aditivos) && /aditivo/i.test(c.aditivos));
    const msgs = [];
    if (!l.length) msgs.push('Nenhum documento deste contrato no app: junte o contrato principal e, se houver, os aditivos.');
    else if (!ctOk) msgs.push(lk.length ? `<b>Falta o contrato principal</b> no Drive — ${adOk ? 'só há termo(s) aditivo(s)' : 'os arquivos juntados não foram reconhecidos como contrato'}. Sem ele não dá para conferir objeto, cláusulas e valores originais: obtenha o PDF com o tomador e junte aqui.` : '<b>Falta o contrato principal</b> no Drive: junte o PDF do contrato original.');
    if (ctOk && temAditivo && !adOk) msgs.push('O cadastro registra aditivo, mas o PDF do aditivo não está no Drive.');
    if (semLink.length) msgs.push(`${semLink.length} documento(s) do inventário da auditoria ainda sem arquivo no Drive — clique no botão tracejado para escolher o PDF (do RAR descompactado) e anexá-lo.`);
    const ach = DB.where('achados', a => a.empresaId === e.id && a.contrato === c.codigo && achadoAberto(a) && /contrato[- ]base|contrato (principal|original)|n[aã]o (foi )?identificad[oa] (o )?contrato|pdf leg[ií]vel/i.test(a.achado || ''));
    if (cobertos.length) msgs.push(`${cobertos.length} documento(s) do inventário (${esc(cobertos.map(d => d.arquivo || d.tipo).join('; ').slice(0, 120))}) estão dentro do PDF compilado.`);
    if (ach.length && !ctOk && msgs.length) msgs.push(`Relacionado ao(s) achado(s) em aberto ${esc(ach.map(a => a.codigo).join(', '))}.`);
    const pgCt = lk.flatMap(d => (d.pecas || []).filter(x => /^contrato/i.test(x.tipo || '')).map(x => x.paginaInicial)).filter(Boolean)[0];
    if (ctOk && ach.length) msgs.push(`O contrato principal está no Drive${pgCt ? ` (a partir da pág. ${pgCt})` : ''}, então o achado ${esc(ach.map(a => a.codigo).join(', '))} pode ser concluído: <button type="button" class="link small" data-achok="${ach.map(a => a.id).join(',')}">concluir com esta evidência</button>.`);
    if (ctOk && !semLink.length) msgs.unshift('Documentação no Drive: contrato principal' + (adOk ? ' e aditivo(s)' : '') + ' presentes.');
    if (!msgs.length) msgs.push('Sem pendências de documentação.');
    return `<p class="arq-leg">${icon(ctOk && !semLink.length ? 'check' : 'alert')}<span>${msgs.join(' ')}</span></p>`;
  },
  /** arquivos do contrato no Drive do escritório (contrato, aditivos, termos…) */
  /** nº de contrato normalizado a partir de um texto (ex.: "Contrato n° 045-2026 …" → "45/2026") */
  numCt(t) { const m = String(t || '').match(/(?:n[º°o.]?\s*)?\b(\d{1,4})\s*[-./]\s*(20\d{2})\b/i); return m ? (+m[1]) + '/' + m[2] : ''; },
  /** o que a conferência tem a mostrar: PDFs no contrato errado, cadastro a revisar, arquivos sem contrato */
  confPend(e) {
    const cods = new Set(empRecs('contratos', e.id).map(c => c.codigo));
    // CCT, ata e edital valem para vários contratos: não são "arquivo sem contrato"
    const soltos = empRecs('documentos', e.id).filter(d => d.link && !DocComum.ehComum(d) && !d.valePara && (!d.contrato || !cods.has(d.contrato)));
    const vn = Vinculos.conflitos(e).reduce((s, x) => s + x.outros.length, 0), ic = Consult.inconsistencias(e).length;
    return { soltos, vn, ic, total: soltos.length + vn + ic };
  },
  /** conferência documentos × cadastro (fica na aba Documentos) */
  conferenciaHtml(e) {
    const P = Consult.confPend(e), soltos = P.soltos;
    return `<details class="card" id="cfCard"${P.total ? ' open' : ''}><summary><h2>${icon('list')} Conferência: documentos × cadastro</h2>
      <span class="muted small">${P.total ? `<b class="t-warn">${P.total} item(ns) a revisar</b>` : 'nada a revisar'}</span></summary>
      <div class="cf-leg small"><p><b>Para que serve:</b> confere se o que está no sistema bate com os documentos.</p><ul>
        <li><b>Pasta do Drive</b> — cole o link da pasta com os PDFs: o app mostra os contratos que estão na pasta e ainda não estão cadastrados.</li>
        <li><b>Cadastro a revisar</b> — CNPJ de outra cidade, número de contrato repetido no mesmo órgão e dados diferentes dos PDFs (só nos contratos que não vieram da planilha de controle).</li>
        <li><b>Arquivos sem contrato</b> — PDFs juntados que não estão ligados a nenhum contrato cadastrado.</li></ul></div>
      <div class="btn-row"><input class="input" id="cfPasta" placeholder="https://drive.google.com/drive/folders/…" value="${esc(e.pastaContratos || '')}" style="flex:1;min-width:240px"><button class="btn ghost" id="cfOk">${icon('search')} Conferir a pasta</button></div>
      <div id="cfRes"></div>${Vinculos.avisoHtml(e)}${Consult.inconsHtml(e)}
      ${soltos.length ? `<h4 class="sec">${soltos.length} arquivo(s) sem contrato no sistema</h4><ul class="plain files">${soltos.map(d => `<li>${icon('file')} <a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.arquivo || d.tipo || 'documento')}</a>${d.contrato ? ` <small class="muted">ligado a “${esc(d.contrato)}”, que não existe no cadastro</small>` : ''}</li>`).join('')}</ul>` : ''}</details>`;
  },
  bindConferencia(host, e) {
    $('#vnRep', host)?.addEventListener('click', () => Vinculos.abrir(e, () => App.render(true)));
    $('#icRev', host)?.addEventListener('click', () => Consult.inconsAbrir(e));
    const b = $('#cfOk', host); if (b) b.onclick = () => Consult.conferir(e);
  },
  /** cadastro x documentos: CNPJ de outra cidade, contratos com o mesmo número, dados diferentes do que a IA leu nos PDFs */
  inconsistencias(e) {
    const cs = empRecs('contratos', e.id), C = cidadesTomador(), out = [], ativo = c => !/encerrad|rescindid|extint/i.test(c.status || '');
    cs.forEach(c => {
      const pr = cidadeDe(c), rc = onlyDigits(c.cnpjTomador).length >= 8 ? C.porRaiz[raizCnpj(c)] : '';
      if (pr && rc && norm(pr) !== norm(rc)) out.push({ c, k: 'cnpj', txt: `O tomador é de <b>${esc(pr)}</b>, mas o CNPJ tomador (${esc(fmtDoc(c.cnpjTomador))}) é o de <b>${esc(rc)}</b> — por isso ele aparecia no grupo de ${esc(rc)}.`, acao: 'Apagar o CNPJ tomador (preencha o correto depois)', fix: { cnpjTomador: '' }, marcado: true });
      const a = c.auditoria; if (!a || a.manual || a.alerta || c.controle) return; // vigência e valor da planilha de controle são mais novos que o documento lido
      const vg = a.vigencia || {}, vl = a.valores || {};
      if (isISO(vg.fim) && isISO(c.fim) && vg.fim !== c.fim) out.push({ c, k: 'fim', txt: `Término no cadastro <b>${fmtDate(c.fim)}</b>, nos documentos <b>${fmtDate(vg.fim)}</b>.`, acao: `Usar o dos documentos (${fmtDate(vg.fim)})`, fix: { fim: vg.fim } });
      if (isISO(vg.inicio) && isISO(c.inicio) && vg.inicio !== c.inicio) out.push({ c, k: 'ini', txt: `Início no cadastro <b>${fmtDate(c.inicio)}</b>, nos documentos <b>${fmtDate(vg.inicio)}</b>.`, acao: `Usar o dos documentos (${fmtDate(vg.inicio)})`, fix: { inicio: vg.inicio } });
      const m1 = num(c.valorMensal), m2 = num(vl.mensal);
      if (m1 && m2 && Math.abs(m1 - m2) / Math.max(m1, m2) > 0.01) out.push({ c, k: 'val', txt: `Valor mensal no cadastro <b>${fmtMoney(m1)}</b>, nos documentos <b>${fmtMoney(m2)}</b> (valor inicial; aditivos e reajustes podem explicar a diferença).`, acao: `Usar o dos documentos (${fmtMoney(m2)})`, fix: { valorMensal: m2 } });
    });
    const porNum = {}; cs.filter(ativo).forEach(c => { const n = Consult.numCt(c.numero); if (n) { const k = n + '|' + norm(c.tomador || '').replace(/[^a-z0-9]+/g, ' ').trim(); (porNum[k] = porNum[k] || []).push(c); } }); // mesmo número no mesmo órgão
    Object.entries(porNum).filter(([, l]) => l.length > 1).forEach(([k, l]) => { const n = k.split('|')[0]; out.push({ c: l[0], k: 'dup', txt: `O número <b>${esc(n)}</b> está em ${l.length} contratos do mesmo órgão: ${l.map(x => esc(x.codigo)).join(', ')} (${esc(l[0].tomador || '')}). Se forem o mesmo contrato, exclua o repetido.`, acao: '' }); });
    return out;
  },
  inconsHtml(e) {
    const l = Consult.inconsistencias(e); if (!l.length) return '';
    const n = k => l.filter(x => x.k === k).length;
    return `<div class="notice warn">${icon('alert')}<div><b>Cadastro a revisar (${l.length}):</b> ${[n('cnpj') && `${n('cnpj')} com CNPJ de outra cidade`, n('dup') && `${n('dup')} número(s) repetido(s)`, (n('fim') + n('ini') + n('val')) && `${n('fim') + n('ini') + n('val')} dado(s) diferentes do que está nos PDFs`].filter(Boolean).join(' · ')}. <button type="button" class="btn ghost sm" id="icRev">${icon('edit')} Revisar</button></div></div>`;
  },
  inconsAbrir(e) {
    const l = Consult.inconsistencias(e); if (!l.length) return UI.toast('Nenhuma inconsistência no cadastro.', 'ok');
    const m = UI.modal({ title: 'Cadastro a revisar', sub: esc(e.fantasia || e.razao), wide: true, body: `<p class="muted small">Comparação do cadastro com a cidade do tomador, com os outros contratos e com o que a IA leu nos PDFs. Marque o que deve ser corrigido; o que não for marcado fica como está.</p>
      <div class="table-wrap"><table class="dt"><thead><tr><th>Contrato</th><th>O que foi encontrado</th><th>Corrigir</th></tr></thead><tbody>${l.map((x, i) => `<tr><td><button type="button" class="link" data-ab="${esc(x.c.id)}">${esc(x.c.codigo)}</button><br><small class="muted">${esc(x.c.numero || '')}</small></td><td class="wrap">${x.txt}</td><td>${x.fix ? `<label class="switch small"><input type="checkbox" data-i="${i}"${x.marcado ? ' checked' : ''}><span></span>${esc(x.acao)}</label>` : '<small class="muted">conferir à mão</small>'}</td></tr>`).join('')}</tbody></table></div>`,
      foot: `<button class="btn ghost" data-close>Fechar</button><button class="btn primary" id="icOk">${icon('check')} Aplicar as marcadas</button>` });
    $$('[data-ab]', m).forEach(b => b.onclick = () => { UI.closeModal(); Consult.contrato360(e, DB.get('contratos', b.dataset.ab)); });
    $('#icOk', m).onclick = async () => {
      const sel = $$('input[data-i]:checked', m).map(i => l[+i.dataset.i]); if (!sel.length) return UI.toast('Nada marcado.', 'warn');
      const por = {}; sel.forEach(x => por[x.c.id] = { ...(por[x.c.id] || DB.get('contratos', x.c.id)), ...x.fix });
      for (const r of Object.values(por)) await DB.save('contratos', r);
      UI.closeModal(); UI.toast(`${sel.length} correção(ões) aplicadas em ${Object.keys(por).length} contrato(s).`, 'ok'); App.render(true);
    };
  },
  /** compara a pasta do Drive com os contratos cadastrados e mostra o resultado no quadro */
  async conferir(e, silencioso) {
    const b = $('#cfOk'), out = $('#cfRes'), link = ($('#cfPasta')?.value || e.pastaContratos || '').trim();
    if (!link) { if (!silencioso) UI.toast('Cole o link da pasta.', 'warn'); return null; }
    if (b) { b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} Lendo a pasta…`; }
    let falta = null;
    try {
      const r = await apiT('listarPasta', { pasta: link }, 120000);
      const cur = DB.get('empresas', e.id); if (cur && cur.pastaContratos !== link) await DB.save('empresas', { ...cur, pastaContratos: link });
      const cs = empRecs('contratos', e.id), noSis = new Set(); cs.forEach(c => Docs.numsDe(c).forEach(n => noSis.add(n)));
      const porNum = {}; r.arquivos.forEach(a => { const n = Consult.numCt(a.nome) || '(sem nº no nome) ' + a.nome; (porNum[n] = porNum[n] || []).push(a); });
      const nums = Object.keys(porNum), tem = nums.filter(n => noSis.has(n)); falta = nums.filter(n => !noSis.has(n));
      if (out) out.innerHTML = `<div class="notice ${falta.length ? 'warn' : 'soft'}">${icon(falta.length ? 'alert' : 'check')}<div>Pasta <b>${esc(r.pasta)}</b>: ${r.arquivos.length} PDF(s), <b>${nums.length} contrato(s)</b> diferentes. No sistema: <b>${tem.length}</b>. ${falta.length ? `Faltam <b>${falta.length}</b>:` : 'Nenhum faltando.'}
        ${falta.length ? `<ul class="plain files">${falta.sort().map(n => `<li>${icon('file')} <b>${esc(n)}</b> — ${porNum[n].map(a => `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.nome)}</a>`).join(', ')}</li>`).join('')}</ul><p class="small">Para incluir: baixe esses PDFs e arraste em <b>Juntar documentos</b> — o app lê e cria os contratos.</p>` : ''}
        ${(() => { const g = {}; cs.filter(c => [...Docs.numsDe(c)].some(n => porNum[n])).forEach(c => { const t = tomadorBase(c); g[t] = (g[t] || 0) + 1; }); const grp = Object.entries(g).sort((a, b) => b[1] - a[1])[0]?.[0]; if (!grp) return ''; const fora = cs.filter(c => tomadorBase(c) === grp && ![...Docs.numsDe(c)].some(n => porNum[n]) && !/encerrad|rescindid|extint/i.test(c.status || '')); return fora.length ? `<p class="small"><b>${fora.length} contrato(s) de ${esc(grp)} no sistema que não estão na pasta:</b> ${fora.map(c => `${esc(c.codigo)}${c.numero ? ' (' + esc(c.numero) + ')' : ''}`).join(', ')} — confira se são deste tomador ou se falta o PDF na pasta.</p>` : ''; })()}
        ${nums.length < r.arquivos.length ? `<p class="small muted">${r.arquivos.length - nums.length} arquivo(s) repetem o número de outro (ex.: o mesmo contrato salvo duas vezes).</p>` : ''}</div></div>`;
    } catch (er) { if (!silencioso) UI.toast(er.message, 'bad', 9000); }
    if (b) { b.disabled = false; b.innerHTML = `${icon('search')} Conferir`; }
    return falta;
  },
  /** logo depois de juntar documentos: verifica vínculos e confere com a pasta, mostrando o resultado */
  async posJuntada(e) {
    const semAb = DocComum.semAbrangencia(e).filter(d => Date.now() - new Date(d.createdAt || 0) < 36e5 && !(d.tabela || []).length && !d.geral && !/controle de contratos/i.test(d.tipo || ''));
    if (semAb.length) setTimeout(() => { UI.toast(`${semAb.length} documento(s) comum(ns) juntado(s) (ex.: convenção coletiva). Defina para quais contratos vale.`, 'warn', 9000); (DocComum._auto ||= {})[semAb[0].id] = 1; DocComum.definir(e, semAb[0]); }, 1500);
    const k = Vinculos.conflitos(e), n = k.reduce((s, x) => s + x.outros.length, 0);
    const falta = e.pastaContratos && Session.remote ? await Consult.conferir(DB.get('empresas', e.id) || e, true) : null;
    if (n || (falta && falta.length)) { UI.toast(`Conferência automática: ${[n && `${n} PDF(s) em contrato de outro número`, falta && falta.length && `${falta.length} contrato(s) da pasta ainda fora do sistema`].filter(Boolean).join(' · ')} — veja a Conferência na aba Documentos.`, 'warn', 10000); }
    else UI.toast(`Conferência automática: vínculos conferidos${falta ? ' e pasta do Drive completa' : ''}.`, 'ok', 5000);
  },
  arquivosHtml(e, c, dc) {
    const ord = d => /aditivo/i.test(d.tipo || d.arquivo || '') ? 1 : /contrato/i.test(d.tipo || '') ? 0 : 2;
    const l = dc.slice().sort((a, b) => ord(a) - ord(b) || String(a.arquivo || '').localeCompare(String(b.arquivo || ''), 'pt-BR', { numeric: true }));
    const comLink = l.filter(d => d.link), sem = l.filter(d => !d.link && !Consult.cobertoPor(d, l));
    return `<div class="arq-bar"><span class="lbl">${icon('file')} Arquivos no Drive</span>
      ${comLink.map(d => `<span class="arq-w"><a class="arq" href="${esc(d.link)}" target="_blank" rel="noopener" title="${esc(d.arquivo || '')}${d.contrato !== c.codigo ? ' — documento comum (vale para ' + esc(DocComum.rotulo(d)) + ')' : ''}">${icon('link')}<span><b>${d.contrato !== c.codigo ? '<i class="dc-tag">comum</i> ' : ''}${(d.pecas || []).length > 1 ? 'PDF compilado' : esc((d.pecas || [])[0]?.tipo || d.tipo || 'Documento')}${d.numero ? ' ' + esc(d.numero) : ''}</b><small>${(d.pecas || []).length > 1 ? esc(d.pecas.map(x => x.tipo + (x.paginaInicial ? ' (p. ' + x.paginaInicial + (x.paginaFinal && x.paginaFinal !== x.paginaInicial ? '–' + x.paginaFinal : '') + ')' : '')).join(' · ')) : esc(d.arquivo || 'abrir no Drive')}</small></span></a><button type="button" class="arq-ed" data-dcont="${d.id}" title="Dizer o que este PDF contém (contrato, aditivo, termo de referência, anexos…)">${icon('edit')}</button></span>`).join('')}
      ${!comLink.length ? `<span class="muted small">${sem.length ? `${sem.length} documento(s) no inventário, ainda sem arquivo no Drive.` : 'Nenhum arquivo juntado a este contrato.'}</span> <button class="btn ghost xs" id="cJunt">${icon('upload')} Juntar o contrato</button>` : ''}
      ${sem.map(d => `<button type="button" class="arq falta" data-djunt="${d.id}" title="Este documento está no inventário da auditoria, mas o arquivo não está no Drive. Clique para escolher o PDF e anexá-lo.">${icon('upload')}<span><b>${esc(d.tipo || 'Documento')} — sem arquivo</b><small>${esc(d.arquivo || 'escolher o PDF')}</small></span></button>`).join('')}<input type="file" id="cDocF" hidden accept=".pdf,image/*"></div>${Consult.diagArquivos(e, c, l)}`;
  },
  /** postos contratados, com o total mensal (salário-base × quantidade e custo previsto) */
  moPostos(L) {
    const m = v => num(v) !== null ? fmtMoney(v) : '—', n = v => num(v) !== null ? fmtNum(v) : '—';
    const q = L.reduce((s, r) => s + (num(r.qtdContratada) || 0), 0), sal = L.reduce((s, r) => s + (num(r.salario) || 0) * (num(r.qtdContratada) || 0), 0), prev = L.reduce((s, r) => s + (num(r.custoPrevisto) || 0), 0);
    return `<h4 class="sec">Mão de obra — postos contratados <span class="count">${L.length}</span></h4>${L.length ? `<div class="table-wrap"><table class="mini"><thead><tr><th>Posto/função</th><th class="r">Qtd. contratada</th><th class="r">Salário-base (unitário)</th><th class="r">Salário-base × qtd.</th><th class="r">Custo previsto</th><th>Divergência/risco</th></tr></thead><tbody>
      ${L.map(r => `<tr data-rel="maoDeObra:${r.id}"><td>${esc(r.posto || '')}</td><td class="r">${n(r.qtdContratada)}</td><td class="r">${m(r.salario)}</td><td class="r">${num(r.salario) !== null && num(r.qtdContratada) !== null ? fmtMoney(num(r.salario) * num(r.qtdContratada)) : '—'}</td><td class="r">${m(r.custoPrevisto)}</td><td>${r.divergencia && !isGap(r.divergencia) ? esc(r.divergencia) : '—'}</td></tr>`).join('')}
      </tbody><tfoot><tr style="font-weight:700;border-top:2px solid var(--line-strong)"><td>Total mensal</td><td class="r">${fmtNum(q)}</td><td class="r"></td><td class="r">${sal ? fmtMoney(sal) : '—'}</td><td class="r">${prev ? fmtMoney(prev) : '—'}</td><td></td></tr></tfoot></table></div>` : '<p class="muted small">Nenhum posto cadastrado.</p>'}`;
  },
  /** linhas mensais vindas dos relatórios do DP (folha e benefícios), em ordem de competência */
  moMensal(L) {
    if (!L.length) return '';
    L = L.slice().sort((a, b) => String(a.competencia).localeCompare(String(b.competencia)));
    const m = v => num(v) !== null ? fmtMoney(v) : '—', n = v => num(v) !== null ? fmtNum(v) : '—';
    return `<h4 class="sec">Mão de obra — custo mês a mês (Departamento Pessoal) <span class="count">${L.length}</span></h4>
      <p class="muted small" style="margin:-4px 0 8px">Uma linha por competência, com os dados dos relatórios do DP (folha de pagamento, vale-alimentação, cesta básica, vale-transporte e férias). A folha bruta só aparece nos meses em que o relatório da folha a informa. Clique na linha para ver a evidência completa.</p>
      <div class="table-wrap"><table class="mini"><thead><tr><th>Competência</th><th class="r">Postos contratados</th><th class="r">Empregados na folha</th><th class="r">Folha bruta</th><th class="r">Folha líquida</th><th class="r">Benefícios</th><th class="r">Férias</th><th class="r">Salários previstos</th><th>Divergência</th></tr></thead><tbody>
      ${L.map(r => `<tr data-rel="maoDeObra:${r.id}"><td><b>${esc(fmtComp(r.competencia))}</b></td><td class="r">${n(r.qtdContratada)}</td><td class="r">${n(r.qtdAlocada)}</td><td class="r">${m(r.custoApurado)}</td><td class="r">${m(r.liquido)}</td><td class="r">${m(r.beneficios)}</td><td class="r">${m(r.encargos)}</td><td class="r">${m(r.custoPrevisto)}</td><td>${r.divergencia ? esc(r.divergencia) : '—'}</td></tr>`).join('')}
      </tbody></table></div>`;
  },
  /** filtro dos relatórios: '' = todos; 'UF:XX' = contratos do estado; senão, o tomador (tomadorBase) */
  noGrupo: (c, g) => !g || (g.startsWith('UF:') ? DocComum.ufContrato(c) === g.slice(3) : tomadorBase(c) === g),
  grupoOpts(e) { const cs = empRecs('contratos', e.id), ufs = [...new Set(cs.map(DocComum.ufContrato).filter(Boolean))].sort(); return `${ufs.length > 1 ? `<optgroup label="Por estado">${ufs.map(u => `<option value="UF:${u}">Contratos em ${u} (${cs.filter(c => DocComum.ufContrato(c) === u).length})</option>`).join('')}</optgroup>` : ''}<optgroup label="Por tomador">${[...new Set(cs.map(tomadorBase))].sort().map(g => `<option>${esc(g)}</option>`).join('')}</optgroup>`; },
  /** renovação e repactuação por CCT/ano (dados da planilha de controle) no contrato */
  controleHtml(c) {
    if (!c.controle && !(c.repact || []).length) return c.retro ? `<h4 class="sec">Repactuação e retroativos</h4>${TabelaCt.html(c)}` : '';
    const R = Controle.renov(c), anos = [...new Set([...Controle.ANOS(), ...(c.repact || []).map(r => +r.ano)])].sort();
    return `<h4 class="sec">Renovação e repactuação <small class="muted">· planilha de controle${c.controle?.em ? ' de ' + fmtDateTime(c.controle.em) : ''}</small></h4>
      <div class="ct-box">${R ? `<div><span class="pill ${R.cls}">${esc(R.rot)}</span> <small class="muted">${isISO(c.fim) ? `vigência atual até ${fmtDate(c.fim)}` : ''}${isISO(c.vigTotalFim) ? ` · vigência total até ${fmtDate(c.vigTotalFim)}` : ''}${R.prev ? ` · pedir renovação até ${fmtDate(R.prev)}` : ''}${isISO(c.renovEnvio) ? ` · pedido enviado em ${fmtDate(c.renovEnvio)}` : ''}</small></div>` : ''}
      <div class="table-wrap"><table class="mini"><thead><tr><th>CCT</th><th>Situação</th><th>Instrumento</th><th>Data</th><th class="r">Retroativo</th><th>Registro na planilha</th></tr></thead><tbody>${anos.map(a => { const r = Controle.rp(c, a); return `<tr><td>${a}</td><td>${Controle.pill(r)}</td><td>${r ? esc(r.instrumento || '—') : '—'}</td><td>${r && r.data ? esc(fmtDate(r.data)) : '—'}</td><td class="r">${r && r.retroativo ? esc(fmtMoney(r.retroativo)) : '—'}</td><td class="small muted">${r ? esc(r.texto.slice(0, 160)) : ''}</td></tr>`; }).join('')}</tbody></table></div>
      ${c.sindicato || c.mesBase || c.contatos ? `<small class="muted">${[c.sindicato && 'Sindicato: ' + c.sindicato, c.mesBase && 'mês-base: ' + c.mesBase, c.contatos && 'contatos: ' + c.contatos].filter(Boolean).map(esc).join(' · ')}</small>` : ''}</div>${TabelaCt.html(c)}`;
  },
  contrato360(e, c) {
    const volta = () => Consult.contrato360(e, DB.get('contratos', c.id) || c);
    const rel = coll => DB.where(coll, r => r.empresaId === e.id && r.contrato === c.codigo);
    const ob = rel('obrigacoes'), mo = rel('maoDeObra'), fi = rel('financeiro'), ac = rel('achados'), dc = DocComum.doContrato(c), ad = rel('aditivos'), me = rel('medicoes'), ma = rel('materiais');
    const fimV = AuditCons.vig(c).fim, d = isISO(fimV) ? daysUntil(fimV) : null;
    const postos = mo.reduce((s, r) => s + (num(r.qtdContratada) || 0), 0), custoPrev = mo.reduce((s, r) => s + (num(r.custoPrevisto) || 0), 0);
    const FC = SCHEMAS.contratos.fields.filter(f => !f.extra), filled = FC.filter(f => c[f.k] !== null && c[f.k] !== undefined && c[f.k] !== '' && !isGap(c[f.k])).length;
    const compl = filled / FC.length;
    const mini = (titulo, coll, list, cols) => `<h4 class="sec">${titulo} <span class="count">${list.length}</span></h4>${list.length ? `<div data-mxw><div class="table-wrap"><table class="mini"><thead><tr>${cols.map(k => `<th>${esc(SCHEMAS[coll].fields.find(f => f.k === k).label.replace(/ \(R\$\)/, ''))}</th>`).join('')}</tr></thead><tbody>${mxItens(list.map(r => `<tr data-rel="${coll}:${r.id}">${cols.map(k => `<td>${UI.cell(SCHEMAS[coll].fields.find(f => f.k === k), r[k])}</td>`).join('')}</tr>`), 30)}</tbody></table></div>${mxBtn(list.length, 30, 'registro(s)')}</div>` : '<p class="muted small">Nenhum registro.</p>'}`;
    const m = UI.modal({
      title: `${c.codigo} · ${c.unidade || c.grupo || ''}`, sub: esc(c.tomador || ''), wide: true,
      body: `<div class="kpis xs ac-kp">${AuditCons.vigKpi(c)}${AuditCons.reajKpi(c)}${(X => kpi('Valor mensal', X.v !== null ? fmtMoneyShort(X.v) : '—', X.v === null ? 'não identificado' : '').replace(/<\/div>\s*$/, AuditCons.fonteHtml(X) + '</div>'))(AuditCons.valor(c))}${(pa => kpi('Postos contratados', postos || pa || '—', custoPrev ? 'custo previsto ' + fmtMoneyShort(custoPrev) : !postos && pa ? 'segundo o contrato (IA)' : ''))((c.auditoria?.postos || []).reduce((s, p) => s + (num(p.quantidade) || 0), 0))}${kpi('Completude do cadastro', fmtPct(compl), filled + ' de ' + SCHEMAS.contratos.fields.length + ' campos', compl < .6 ? 'warn' : '')}</div>${AuditCons.barraHtml(c)}
      ${Consult.arquivosHtml(e, c, dc)}
      ${Consult.controleHtml(c)}
      <div class="detail-grid">${SCHEMAS.contratos.fields.filter(f => !['codigo'].includes(f.k)).map(f => `<div class="${f.type === 'long' ? 'full' : ''}"><span class="lbl">${esc(f.label)}</span>${f.type === 'long' && c[f.k] && !isGap(c[f.k]) ? esc(c[f.k]) : UI.cell(f, c[f.k])}</div>`).join('')}</div>
      ${mini('Achados e plano de ação', 'achados', ac, ['codigo', 'area', 'achado', 'risco', 'status'])}
      ${Superv.html(e, c)}
      ${mini('Obrigações', 'obrigacoes', ob, ['clausula', 'grupo', 'obrigacao', 'status'])}
      ${Consult.moPostos(mo.filter(r => r.origem !== 'folhaDP'))}
      ${Consult.moMensal(mo.filter(r => r.origem === 'folhaDP'))}
      ${mini('Financeiro', 'financeiro', fi, ['tipo', 'grupo', 'descricao', 'previsto', 'realizado'])}
      ${me.length ? mini('Medições', 'medicoes', me, ['competencia', 'numero', 'valorMedido', 'valorFaturado', 'glosa']) : ''}
      ${ma.length ? mini('Materiais', 'materiais', ma, ['item', 'qtdPrevista', 'qtdEntregue', 'valorTotal']) : ''}
      ${mini('Documentos', 'documentos', dc, ['tipo', 'arquivo', 'paginas', 'legibilidade'])}
      ${ad.length ? mini('Aditivos', 'aditivos', ad, ['nome', 'datas', 'valor']) : ''}`,
      foot: `<button class="btn ghost danger-text" id="cDel">${icon('trash')} Excluir</button><span class="sp"></span><button class="btn ghost" id="svRel">${icon('printer')} Relatório do contrato</button><button class="btn ghost" id="cAch">${icon('alert')} Registrar achado</button><button class="btn primary" id="cEd">${icon('edit')} Editar contrato</button>`
    });
    AuditCons.bindCard(m, e, c, volta);
    $('#cEd', m).onclick = () => UI.editRecord('contratos', c, { ctx: { empresaId: e.id }, voltar: volta });
    $('#cJunt', m)?.addEventListener('click', () => { UI.closeModal(); Docs.open(e); });
    $$('[data-dcont]', m).forEach(b => b.onclick = () => Consult.conteudoDoc(e, c, DB.get('documentos', b.dataset.dcont)));
    Superv.bind(m, e, c);
    $$('[data-achok]', m).forEach(b => b.onclick = async () => {
      const dcs = DocComum.doContrato(c).filter(d => d.link && d.contrato === c.codigo);
      const ct = dcs.find(d => (d.pecas || []).some(p => Consult.tipoDoc(p.tipo) === 'contrato')) || dcs.find(d => Consult.tipoDoc(d.tipo) === 'contrato');
      const pc = (ct?.pecas || []).find(p => Consult.tipoDoc(p.tipo) === 'contrato');
      const ev = `Contrato-base localizado no Drive do escritório: ${ct?.arquivo || 'arquivo do contrato'}${pc?.paginaInicial ? `, págs. ${pc.paginaInicial}${pc.paginaFinal ? '–' + pc.paginaFinal : ''}` : ''}.`;
      if (!await UI.confirm(`Concluir ${b.dataset.achok.split(',').length} achado(s) com a evidência:<br><i>${esc(ev)}</i>`, 'Concluir', false)) return;
      await DB.save('achados', b.dataset.achok.split(',').map(id => ({ ...DB.get('achados', id), status: 'Concluído', evidenciaConclusao: ev, dataValidacao: todayISO() })));
      UI.toast('Achado concluído.'); Consult.contrato360(e, DB.get('contratos', c.id) || c);
    });
    // anexar o arquivo a um documento do inventário que ainda não está no Drive
    let alvo = null; const fArq = $('#cDocF', m);
    $$('[data-djunt]', m).forEach(b => b.onclick = () => { alvo = DB.get('documentos', b.dataset.djunt); fArq.value = ''; fArq.click(); });
    fArq && (fArq.onchange = async () => {
      const f = fArq.files[0]; if (!f || !alvo) return;
      if (!Session.remote) return UI.toast('Anexar arquivos exige o servidor conectado.', 'warn');
      const b = $(`[data-djunt="${alvo.id}"]`, m); b.disabled = true; b.querySelector('b').textContent = 'Enviando ao Drive…';
      try {
        const up = await juntarELer({ empresaKey: e.id, empresa: e.fantasia || e.razao, nome: f.name, mime: f.type || 'application/pdf', base64: await Docs.b64(f), ler: false });
        await DB.save('documentos', { ...alvo, link: up.url, arquivo: alvo.arquivo || f.name, arquivoDrive: f.name });
        UI.toast('Arquivo anexado. Já pode abrir pelo botão.'); Consult.contrato360(e, DB.get('contratos', c.id) || c);
      } catch (err) { UI.toast('Não consegui anexar: ' + err.message, 'bad', 7000); b.disabled = false; b.querySelector('b').textContent = (alvo.tipo || 'Documento') + ' — sem arquivo'; }
    });
    $('#cAch', m).onclick = () => UI.editRecord('achados', { contrato: c.codigo, status: 'Pendente' }, { ctx: { empresaId: e.id }, extraBase: { empresaId: e.id }, voltar: volta });
    $('#cDel', m).onclick = async () => { if (!await UI.confirm(`Excluir o contrato ${c.codigo}? Os registros das outras abas são mantidos.`, 'Excluir')) return; await DB.remove('contratos', c.id); UI.closeModal(); App.render(); };
    $$('[data-rel]', m).forEach(tr => tr.onclick = () => { const [coll, id] = tr.dataset.rel.split(':'); UI.editRecord(coll, DB.get(coll, id), { ctx: { empresaId: e.id }, voltar: volta }); });
  },

  /* ---------------- PAINEL / DASHBOARD ---------------- */
  /** grupo (opcional): só os contratos daquele tomador — e as obrigações, achados e mão de obra deles */
  stats(e, de, ate, grupo) {
    const cs = empRecs('contratos', e.id).filter(c => Consult.noGrupo(c, grupo)), at = cs.filter(contratoAtivo), cods = new Set(cs.map(c => c.codigo)), doGrupo = r => !grupo || cods.has(r.contrato);
    const comVal = at.filter(c => num(c.valorMensal) !== null);
    const venc = cs.filter(c => isISO(c.fim) && daysUntil(c.fim) >= 0 && daysUntil(c.fim) <= 90);
    const expir = cs.filter(c => isISO(c.fim) && daysUntil(c.fim) < 0 && !/encerrad/i.test((c.status || '') + (c.grupo || '')));
    const fields = SCHEMAS.contratos.fields.filter(f => !f.extra);
    const compl = cs.length ? cs.reduce((s, c) => s + fields.filter(f => c[f.k] !== null && c[f.k] !== undefined && c[f.k] !== '' && !isGap(c[f.k])).length, 0) / (cs.length * fields.length) : null;
    const ob = empRecs('obrigacoes', e.id).filter(doGrupo), ach = empRecs('achados', e.id).filter(doGrupo), mo = AuditCons.moEfetivo(cs, empRecs('maoDeObra', e.id).filter(doGrupo));
    const obSt = s => ob.filter(o => norm(o.status).startsWith(s)).length;
    const obVerif = ob.filter(o => o.status && !/n[aã]o verificad|n[aã]o aplic/i.test(o.status));
    const conf = obVerif.length ? ob.filter(o => /^cumprido/i.test(o.status || '')).length / obVerif.length : null;
    let ind = empRecs('indicadores', e.id).filter(i => /^\d{4}-\d{2}$/.test(i.competencia || '')).sort((a, b) => a.competencia.localeCompare(b.competencia));
    if (de) ind = ind.filter(i => i.competencia >= de); if (ate) ind = ind.filter(i => i.competencia <= ate);
    return {
      cs, at, comVal, carteira: comVal.reduce((s, c) => s + num(c.valorMensal), 0), venc, expir, compl, ob, ach, mo, conf,
      obDist: [['Cumprido', 'cumprido', 'var(--good)'], ['Parcialmente cumprido', 'parcial', 'var(--warning)'], ['Não cumprido', 'nao cumprido', 'var(--critical)'], ['Não verificado', 'nao verificado', 'var(--muted-mark)']].map(([l, k, c]) => ({ label: l, value: obSt(k), color: c })).concat([{ label: 'Sem status', value: ob.filter(o => !o.status).length, color: 'var(--line-strong)' }]),
      achAbertos: ach.filter(achadoAberto), ind, cct: at.map(c => ({ c, K: AuditCons.cct(c) })).filter(x => x.K && x.K.imp !== null),
      postos: mo.reduce((s, r) => s + (num(r.qtdContratada) || 0), 0), alocados: mo.reduce((s, r) => s + (num(r.qtdAlocada) || 0), 0),
      custoPrev: mo.reduce((s, r) => s + (num(r.custoPrevisto) || 0), 0), custoAp: mo.reduce((s, r) => s + (num(r.custoApurado) || 0), 0)
    };
  },
  insights(S) {
    const out = [], I = S.ind;
    if (I.length >= 2) {
      const a = I[I.length - 2], b = I[I.length - 1], var_ = (x, y) => num(x) && num(y) !== null ? (num(y) - num(x)) / Math.abs(num(x)) : null;
      const vr = var_(a.receita, b.receita), vc = var_(a.custo, b.custo);
      if (vr !== null) out.push(`A receita ${vr >= 0 ? 'subiu' : 'caiu'} ${fmtPct(Math.abs(vr))} em ${fmtComp(b.competencia)} frente a ${fmtComp(a.competencia)}.`);
      if (vc !== null) out.push(`Os custos ${vc >= 0 ? 'subiram' : 'caíram'} ${fmtPct(Math.abs(vc))} no mesmo período${vr !== null && vc > vr ? ' — acima da variação da receita, o que pressiona a margem' : ''}.`);
    }
    const rec = I.reduce((s, i) => s + (num(i.receita) || 0), 0), cus = I.reduce((s, i) => s + (num(i.custo) || 0), 0);
    const trib = I.reduce((s, i) => s + ['inss', 'fgts', 'iss', 'federais', 'outrosTributos'].reduce((t, k) => t + (num(i[k]) || 0), 0), 0);
    if (rec) { out.push(`Margem bruta acumulada no período: ${fmtPct((rec - cus) / rec)}; carga de tributos e encargos sobre a receita: ${fmtPct(trib / rec)}.`); }
    const adm = I.reduce((s, i) => s + (num(i.admissoes) || 0), 0), des = I.reduce((s, i) => s + (num(i.desligamentos) || 0), 0);
    const hc = I.filter(i => num(i.headcount) !== null); const hcm = hc.length ? hc.reduce((s, i) => s + num(i.headcount), 0) / hc.length : 0;
    if (adm || des) out.push(`Foram ${fmtNum(adm)} admissões e ${fmtNum(des)} desligamentos${hcm ? `; rotatividade média de ${fmtPct(((adm + des) / 2) / hcm / Math.max(1, I.length))} ao mês` : ''}.`);
    // cada alerta leva a lista dos contratos (nº e órgão) que precisam de solução
    const item = c => { const a = c.auditoria?.identificacao || {}, org = a.orgao || tomadorBase(c), un = a.unidade || c.unidade || ''; return `${c.codigo}${c.numero ? ' (' + (a.numeroContrato || c.numero) + ')' : ''} — ${org}${un && un !== org ? ' · ' + un : ''}`; };
    const comLista = (t, l) => Object.assign(new String(t), { lista: l });
    const expir = S.expir.filter(c => !c.controle); // os da planilha de controle entram no alerta de renovação
    if (expir.length) out.push(comLista(`${expir.length} contrato(s) com vigência expirada sem registro de prorrogação ou encerramento.`, expir.map(c => item(c) + ` · venceu em ${fmtDate(c.fim)}`)));
    { const pd = S.cs.map(c => ({ c, p: AuditCons.docPend(c) })).filter(x => x.p && !x.p.juntado), g = {}; pd.forEach(x => (g[x.p.doc] = g[x.p.doc] || []).push(x.c));
      if (pd.length) out.push(comLista(`${pd.length} contrato(s) com vigência dependente de documento pendente de juntada: ${Object.entries(g).map(([d, l]) => `${d} (${l.length})`).join('; ')}.`, Object.entries(g).flatMap(([d, l]) => l.map(c => item(c) + ' · falta: ' + d)))); }
    { const sc = S.cs.filter(c => !DocComum.doContrato(c).some(d => !DocComum.ehComum(d))); // nem o termo de contrato foi juntado
      if (sc.length) out.push(comLista(`${sc.length} contrato(s) sem o termo de contrato juntado — vigência, valores e sindicato vêm só da planilha${sc.some(c => !isISO(c.fim) && !contratoAtivo(c)) ? '; os sem vigência informada não entram na contagem de vigentes' : ''}.`, sc.map(c => item(c) + ' · falta: termo de contrato' + (isISO(c.fim) ? '' : ' · vigência não informada')))); }
    { const ap = S.cct.filter(x => x.K.pedida !== 'sim' && x.K.imp > 0);
      if (ap.length) out.push(comLista(`${ap.length} contrato(s) com repactuação pela nova convenção coletiva ainda não pedida: impacto estimado de ${fmtMoney(ap.reduce((s, x) => s + x.K.imp, 0))}/mês.`, ap.map(x => item(x.c) + ` · +${fmtMoney(x.K.imp)}/mês`))); }
    out.push(...Controle.insights(S.cs, item, comLista));
    if (S.compl !== null && S.compl < .7) out.push(`O cadastro contratual tem completude de ${fmtPct(S.compl)}: há lacunas documentais (valores, CCT, fiscal, reajuste) que limitam a auditoria.`);
    const alto = S.achAbertos.filter(a => /alto|cr[ií]tico/i.test(a.risco || '')).length;
    if (alto) { const ls = S.achAbertos.filter(a => /alto|cr[ií]tico/i.test(a.risco || '')), pc = {}; S.cs.forEach(c => pc[c.codigo] = c);
      out.push(comLista(`${alto} achado(s) de risco alto/crítico aguardam providência.`, ls.map(a => (pc[a.contrato] ? item(pc[a.contrato]) : (a.contrato || 'sem contrato')) + ' · ' + String(a.achado || '').slice(0, 110)))); }
    return out;
  },
  /** um item da leitura do período + a lista de contratos pendentes logo abaixo, em letra menor */
  insHtml: (i, recolher) => {
    const l = i.lista || []; if (!l.length) return esc(String(i));
    const ul = `<ul class="ins-l">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    // no relatório a lista vem aberta; na tela, só aparece ao clicar (e tem botão para recolher)
    return recolher ? `${esc(String(i))} <button type="button" class="ins-ab" data-insab>Ver os ${l.length} contrato(s)</button><div class="ins-d" hidden>${ul}<button type="button" class="ins-ab" data-insfe>${icon('chevL')} Recolher</button></div>` : esc(String(i)) + ul;
  },
  painel(host, e) {
    const st = Consult._per = Consult._per || { p: '12' };
    const allInd = empRecs('indicadores', e.id).map(i => i.competencia).filter(c => /^\d{4}-\d{2}$/.test(c || '')).sort();
    let de = null; if (st.p !== 'all' && allInd.length) { const last = allInd[allInd.length - 1]; const d = new Date(last + '-01T12:00:00'); d.setMonth(d.getMonth() - (+st.p - 1)); de = d.toISOString().slice(0, 7); }
    const S = Consult.stats(e, de);
    const porTom = {}; S.cs.forEach(c => { const t = tomadorBase(c); porTom[t] = (porTom[t] || 0) + 1; });
    const venc12 = []; for (let i = 0; i < 12; i++) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + i); const k = d.toISOString().slice(0, 7); venc12.push({ k, n: S.cs.filter(c => isISO(c.fim) && c.fim.slice(0, 7) === k).length }); }
    const achRisco = RISCOS.map((r, i) => ({ label: r, attr: `data-ach-r="${esc(r)}"`, value: S.achAbertos.filter(a => norm(a.risco) === norm(r)).length, color: ['var(--info)', 'var(--warning)', 'var(--serious)', 'var(--critical)'][i] }));
    const achArea = {}; S.achAbertos.forEach(a => achArea[a.area || 'Sem área'] = (achArea[a.area || 'Sem área'] || 0) + 1);
    const ins = Consult.insights(S), cfP = Consult.confPend(e);
    const vazia = !S.cs.length && !empRecs('documentos', e.id).length;
    host.innerHTML = `${vazia ? `<div class="drop-hero">${icon('upload')}<div><b>Comece juntando os documentos da empresa</b><span>Arraste a pasta com os contratos, aditivos e a planilha de auditoria: o app guarda no Drive, lê com IA, liga cada arquivo ao contrato e monta o painel.</span></div><button class="btn primary" id="heroDocs">${icon('upload')} Juntar documentos</button></div>` : ''}
    <div class="kpis">
      ${kpi('Contratos vigentes', `${S.at.length}<small>/${S.cs.length}</small>`, `${S.venc.length} vencem em 90 dias · ${S.cs.filter(semVigencia).length} sem data de término${(n => n ? ` (${n} vigente(s) com término a confirmar)` : '')(S.at.filter(c => !isISO(c.fim)).length)}`, S.venc.length ? 'warn' : '', `#/empresa/${e.id}/contratos`)}
      ${kpi('Carteira mensal', S.carteira ? fmtMoneyShort(S.carteira) : '—', S.at.length ? `valor conhecido em ${S.comVal.length} de ${S.at.length} vigentes` : '')}
      ${Controle.kpisHtml(S.cs)}
      ${S.cct.length ? (t => kpi('Repactuação pela CCT', `${t >= 0 ? '+' : ''}${fmtMoneyShort(t)}<small>/mês</small>`, `${S.cct.length} contrato(s) · ${S.cct.filter(x => x.K.pedida !== 'sim' && x.K.imp > 0).length} a pedir · carteira atualizada ${fmtMoneyShort(S.carteira + t)}`, S.cct.some(x => x.K.pedida !== 'sim' && x.K.imp > 0) ? 'warn' : ''))(S.cct.reduce((s, x) => s + x.K.imp, 0)) : ''}
      ${kpi('Completude documental', fmtPct(S.compl), 'campos do cadastro preenchidos', S.compl !== null && S.compl < .7 ? 'warn' : '')}
      ${kpi('Conformidade das obrigações', fmtPct(S.conf), `${S.ob.length} obrigações mapeadas`, S.conf !== null && S.conf < .8 ? 'warn' : '', `#/empresa/${e.id}/obrigacoes`)}
      ${kpi('Achados em aberto', S.achAbertos.length, `${achRisco[2].value + achRisco[3].value} de risco alto/crítico`, achRisco[2].value + achRisco[3].value ? 'bad' : '', `#/empresa/${e.id}/achados`)}
      ${kpi('Postos contratados', fmtNum(S.postos), S.custoPrev ? 'custo previsto ' + fmtMoneyShort(S.custoPrev) + '/mês' : '', '', `#/empresa/${e.id}/maoDeObra`)}
    </div>
    ${ins.length || cfP.total ? `<section class="card insight"><header><h2>${icon('sparkle')} Leitura do período</h2><span class="muted small">gerada automaticamente a partir dos dados</span></header><ul>${ins.map(i => `<li>${Consult.insHtml(i, true)}</li>`).join('')}${cfP.total ? `<li>${cfP.total} item(ns) da conferência documentos × cadastro a revisar. <a class="ins-ab" href="#/empresa/${e.id}/documentos">Ver em Documentos</a></li>` : ''}</ul></section>` : ''}
    <div class="seg-tabs"><span class="muted small">Indicadores econômico-financeiros:</span>${[['6', '6 meses'], ['12', '12 meses'], ['24', '24 meses'], ['all', 'Tudo']].map(([k, l]) => `<button class="${st.p === k ? 'on' : ''}" data-per="${k}">${l}</button>`).join('')}<span class="sp"></span><a class="link small" href="#/empresa/${e.id}/indicadores">${icon('edit')} Lançar indicadores</a></div>
    <div class="grid2">
      <section class="card"><header><h2>Receitas × custos</h2></header><div data-chart="rc"></div></section>
      <section class="card"><header><h2>Tributos e encargos (inclui previdência)</h2></header><div data-chart="tr"></div></section>
      <section class="card"><header><h2>Admissões × desligamentos</h2></header><div data-chart="ad"></div></section>
      <section class="card"><header><h2>Funcionários ativos</h2></header><div data-chart="hc"></div></section>
      <section class="card"><header><h2>Margem bruta (%)</h2></header><div data-chart="mg"></div></section>
      <section class="card"><header><h2>Carga tributária sobre a receita (%)</h2></header><div data-chart="ct"></div></section>
    </div>
    <div class="grid2">
      <section class="card"><header><h2>Contratos por tomador</h2></header>${hbarHtml(Object.entries(porTom).map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value), v => v + (v > 1 ? ' contratos' : ' contrato'), 8)}</section>
      <section class="card"><header><h2>Vencimentos nos próximos 12 meses</h2><button class="link small" type="button" id="vcTodos">Ver todos</button></header><div data-chart="vc"></div></section>
      <section class="card"><header><h2>Achados em aberto por risco</h2><a class="link small" href="#/achados" id="achTodos">Resolver</a></header><p class="muted small">Toque num risco ou numa área para ver a lista.</p>${segBar(achRisco)}<h4 class="sec">Por área</h4>${hbarHtml(Object.entries(achArea).map(([label, value]) => ({ label, value, color: 'var(--s2)', attr: `data-ach-a="${esc(label)}"` })).sort((a, b) => b.value - a.value), v => String(v), 6)}</section>
      <section class="card"><header><h2>Situação das obrigações</h2></header>${segBar(S.obDist)}<h4 class="sec">Alertas</h4>${Views.alertasConsultoria(e.id)}</section>
    </div>`;
    $('#heroDocs', host)?.addEventListener('click', () => Docs.open(e));
    if (!AuditCons._fins?.[e.id]) { (AuditCons._fins ||= {})[e.id] = 1; AuditCons.completarFins(e).then(n => { if (n) { UI.toast(`${n} contrato(s) com término calculado (início + prazo).`, 'ok'); App.render(); } }).catch(() => {}); }
    const verAch = f => { Achados.st = { risco: 'todos', status: 'abertos', emp: e.id, area: '', busca: '', ...f }; Achados._rolar = 1; location.hash = '#/achados'; };
    $$('[data-ach-r]', host).forEach(x => x.onclick = () => verAch({ risco: x.dataset.achR }));
    $$('[data-ach-a]', host).forEach(x => x.onclick = () => verAch({ area: x.dataset.achA }));
    $('#achTodos', host).onclick = ev => { ev.preventDefault(); verAch({}); };
    $('#vcTodos', host).onclick = () => Consult.vencLista(e, S.cs, null);
    $$('[data-per]', host).forEach(b => b.onclick = () => { st.p = b.dataset.per; App.render(true); });
    const I = S.ind, L = I.map(i => fmtCompShort(i.competencia)), FL = I.map(i => fmtComp(i.competencia));
    const g = k => I.map(i => num(i[k]));
    const empty = `Sem indicadores mensais. <a href="#/empresa/${e.id}/indicadores">Lançar indicadores</a> ou importe a aba “Indicadores mensais”.`;
    const C = k => $(`[data-chart="${k}"]`, host);
    mountChart(C('rc'), { labels: L, fullLabels: FL, kind: 'line', series: [{ name: 'Receita', values: g('receita') }, { name: 'Custo total', values: g('custo') }, { name: 'Folha', values: g('folha') }], empty });
    mountChart(C('tr'), { labels: L, fullLabels: FL, kind: 'stack', series: [{ name: 'INSS', values: g('inss') }, { name: 'FGTS', values: g('fgts') }, { name: 'ISS', values: g('iss') }, { name: 'PIS/COFINS/IRPJ/CSLL', values: g('federais') }, { name: 'Outros', values: g('outrosTributos') }], empty });
    mountChart(C('ad'), { labels: L, fullLabels: FL, kind: 'bar', series: [{ name: 'Admissões', values: g('admissoes'), color: 'var(--s3)' }, { name: 'Desligamentos', values: g('desligamentos'), color: 'var(--s5)' }], fmt: fmtNum, axisFmt: v => fmtNum(v), empty });
    mountChart(C('hc'), { labels: L, fullLabels: FL, kind: 'line', series: [{ name: 'Funcionários', values: g('headcount') }], fmt: fmtNum, axisFmt: v => fmtNum(v), empty });
    const pct = v => fmtPct(v), ax = v => NUM.format(Math.round(v * 100)) + '%';
    mountChart(C('mg'), { labels: L, fullLabels: FL, kind: 'line', series: [{ name: 'Margem bruta', values: I.map(i => num(i.receita) ? (num(i.receita) - (num(i.custo) || 0)) / num(i.receita) : null), color: 'var(--s3)' }], fmt: pct, axisFmt: ax, empty });
    mountChart(C('ct'), { labels: L, fullLabels: FL, kind: 'line', series: [{ name: 'Carga tributária', values: I.map(i => num(i.receita) ? ['inss', 'fgts', 'iss', 'federais', 'outrosTributos'].reduce((s, k) => s + (num(i[k]) || 0), 0) / num(i.receita) : null), color: 'var(--s4)' }], fmt: pct, axisFmt: ax, empty });
    mountChart(C('vc'), { labels: venc12.map(x => fmtCompShort(x.k)), fullLabels: venc12.map(x => fmtComp(x.k)), kind: 'bar', series: [{ name: 'Contratos vencendo', values: venc12.some(x => x.n) ? venc12.map(x => x.n) : venc12.map(() => null) }], fmt: v => fmtNum(v) + ' contrato(s)', axisFmt: v => fmtNum(v), empty: 'Nenhum contrato com data de término cadastrada nos próximos 12 meses.', onPick: i => Consult.vencLista(e, S.cs, venc12[i].k) });
  },

  /** lista dos contratos que vencem num mês (k = 'AAAA-MM') ou nos próximos 12 meses (k = null) */
  vencLista(e, cs, k, nDias) {
    const ini = todayISO().slice(0, 7), d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 11); const fimP = d.toISOString().slice(0, 7);
    const l = nDias ? cs.slice().sort((a, b) => a.fim.localeCompare(b.fim)) : cs.filter(c => isISO(c.fim) && (k ? c.fim.slice(0, 7) === k : c.fim.slice(0, 7) >= ini && c.fim.slice(0, 7) <= fimP)).sort((a, b) => a.fim.localeCompare(b.fim));
    const dias = c => { const n = daysUntil(c.fim); return n < 0 ? `<span class="bad">venceu há ${-n} dia(s)</span>` : n === 0 ? '<b>vence hoje</b>' : `faltam ${n} dia(s)`; };
    const m = UI.modal({ title: nDias ? `Contratos vencendo nos próximos ${nDias} dias` : k ? 'Contratos que vencem em ' + fmtComp(k) : 'Vencimentos nos próximos 12 meses', sub: `${l.length} contrato(s) · toque para abrir a ficha`, wide: true,
      body: l.length ? `<div class="venc-l">${l.map(c => `<button type="button" class="venc-i" data-vc="${c.id}"><span><b>${esc(c.codigo || '')}</b> ${esc(c.tomador || '')}${e ? '' : `<small class="muted">${esc((x => x?.fantasia || x?.razao || '')(DB.get('empresas', c.empresaId)))}</small>`}<small class="muted">${esc([c.unidade, c.numero && 'nº ' + c.numero].filter(Boolean).join(' · '))}</small></span><span class="r">${fmtDate(c.fim)}<small>${dias(c)}</small></span></button>`).join('')}</div>` : '<div class="empty"><p>Nenhum contrato.</p></div>' });
    $$('[data-vc]', m).forEach(b => b.onclick = () => { UI.closeModal(); const c = DB.get('contratos', b.dataset.vc); Consult.contrato360(e || DB.get('empresas', c.empresaId), c); });
  },

  /* ---------------- IMPORTAÇÃO DA PLANILHA ---------------- */
  async importar(e, file, quieto) {
    e = DB.get('empresas', e.id) || e; // pode ter mudado na planilha anterior (vínculos do DP)
    let book; try { book = await XLSX.read(await file.arrayBuffer()); } catch (err) { UI.toast('Não consegui ler a planilha: ' + err.message, 'bad'); return; }
    const tdp = BenefDP.tipo(book); if (tdp) return BenefDP.importar(e, book, file, tdp);
    if (FolhaDP.reconhece(book)) return FolhaDP.importar(e, book, file);
    const plan = [];
    for (const coll of AUDIT) {
      const sc = SCHEMAS[coll];
      const sheetName = Object.keys(book).find(n => norm(n) === norm(sc.sheet)) || Object.keys(book).find(n => norm(n).startsWith(norm(sc.sheet).slice(0, 8)));
      if (!sheetName) { plan.push({ coll, sheetName: null, rows: [] }); continue; }
      const rows = book[sheetName];
      let hi = -1, best = 0;
      for (let i = 0; i < Math.min(10, rows.length); i++) { const hits = (rows[i] || []).filter(c => sc.fields.some(f => norm(f.label) === norm(c))).length; if (hits > best) { best = hits; hi = i; } }
      if (hi < 0) { plan.push({ coll, sheetName, rows: [] }); continue; }
      const map = (rows[hi] || []).map(h => sc.fields.find(f => norm(f.label) === norm(h)) || null);
      const recs = rows.slice(hi + 1).filter(r => r && r.some(c => c !== null && c !== undefined && c !== '')).map(r => {
        const o = { empresaId: e.id };
        map.forEach((f, ci) => {
          if (!f) return; let v = r[ci]; if (v === undefined || v === null || v === '') return;
          if (typeof v === 'string') v = v.trim();
          if (f.type === 'money' || f.type === 'num') v = num(v) ?? v;
          else if (f.type === 'date') v = parseDate(v) || v;
          else if (f.type === 'comp') v = parseComp(v) || v;
          else if (f.type === 'doc') v = isGap(v) ? v : (onlyDigits(v) || v);
          else if (f.type === 'bool') v = /^s|^true|^1/i.test(String(v));
          o[f.k] = typeof v === 'string' ? v : v;
        });
        return derive(coll, o);
      });
      plan.push({ coll, sheetName, rows: recs, matched: map.filter(Boolean).length });
    }
    const found = plan.filter(p => p.rows.length);
    if (!found.length) { if (quieto) return 'nao'; UI.toast('Nenhuma aba reconhecida. Os nomes das colunas devem seguir o modelo da planilha de auditoria.', 'bad', 6000); return; }
    const m = UI.modal({
      title: 'Importar planilha', sub: esc(file.name), wide: true,
      body: `<p class="muted">Abas reconhecidas e quantidade de linhas. Escolha, para cada aba, se os dados substituem os já cadastrados nesta empresa ou se são acrescentados.</p>
      <div class="table-wrap"><table class="dt"><thead><tr><th>Aba do app</th><th>Aba da planilha</th><th class="r">Linhas</th><th class="r">Colunas reconhecidas</th><th class="r">Já cadastrados</th><th>Ação</th></tr></thead><tbody>
      ${plan.map(p => `<tr><td><b>${esc(SCHEMAS[p.coll].titulo)}</b></td><td>${esc(p.sheetName || '—')}</td><td class="r">${p.rows.length}</td><td class="r">${p.rows.length ? `${p.matched}/${SCHEMAS[p.coll].fields.length}` : ''}</td><td class="r">${empRecs(p.coll, e.id).length}</td><td>${p.rows.length ? `<select data-mode="${p.coll}"><option value="replace">Substituir</option><option value="append">Acrescentar</option><option value="skip">Ignorar</option></select>` : '<span class="muted small">vazia</span>'}</td></tr>`).join('')}
      </tbody></table></div>
      <label class="switch"><input type="checkbox" id="impPh" checked><span></span>Criar no cadastro os contratos citados nas demais abas (inventário, aditivos, financeiro…) que ainda não estão cadastrados</label>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="impOk">${icon('upload')} Importar</button>`
    });
    $('#impOk', m).onclick = async () => {
      const b = $('#impOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Importando…';
      let total = 0;
      for (const p of found) {
        const mode = $(`[data-mode="${p.coll}"]`, m).value; if (mode === 'skip') continue;
        if (mode === 'replace') { const ids = empRecs(p.coll, e.id).map(r => r.id); if (ids.length) await DB.remove(p.coll, ids); }
        await DB.save(p.coll, p.rows); total += p.rows.length;
      }
      if ($('#impPh', m).checked) {
        const have = new Set(empRecs('contratos', e.id).map(c => c.codigo)); const ph = {};
        ['documentos', 'aditivos', 'financeiro', 'obrigacoes', 'maoDeObra', 'achados', 'medicoes', 'materiais'].forEach(coll => empRecs(coll, e.id).forEach(r => {
          if (!r.contrato || have.has(r.contrato)) return;
          const x = ph[r.contrato] = ph[r.contrato] || { empresaId: e.id, codigo: r.contrato, status: 'Cadastro incompleto — gerado a partir das demais abas' };
          if (!x.tomador && r.tomador) x.tomador = r.tomador; if (!x.grupo && (r.grupo || r.centroCusto)) x.grupo = r.grupo || r.centroCusto;
          if (!x.unidade && x.grupo) x.unidade = x.grupo;
        }));
        const list = Object.values(ph); if (list.length) { await DB.save('contratos', list); total += list.length; }
      }
      UI.closeModal(); UI.toast(`Importação concluída: ${fmtNum(total)} registros.`); App.render();
    };
    return UI.aguardar(m);
  },
  /* ---------------- EXPORTAÇÃO ---------------- */
  exportar(e) {
    const sheets = AUDIT.map(coll => {
      const sc = SCHEMAS[coll], rows = empRecs(coll, e.id).sort((a, b) => String(a.contrato || a.codigo || a.competencia || '').localeCompare(String(b.contrato || b.codigo || b.competencia || ''), 'pt-BR', { numeric: true }));
      return {
        name: sc.sheet, title: sc.sheet.toUpperCase(), subtitle: `${e.razao} — exportado em ${fmtDateTime(new Date())} · Amorim Firmo Advocacia e Consultoria Jurídica`,
        headers: sc.fields.map(f => f.label), types: sc.fields.map(f => f.type),
        rows: rows.map(r => sc.fields.map(f => { const v = r[f.k]; if (v === null || v === undefined) return ''; if (f.type === 'date') return fmtDate(v); if (f.type === 'comp') return fmtComp(v); if (f.type === 'doc') return isGap(v) ? v : fmtDoc(v); if (f.type === 'bool') return v ? 'Sim' : 'Não'; if (f.type === 'money' || f.type === 'num') return num(v) ?? v; return v; }))
      };
    });
    download(XLSX.write(sheets), `Auditoria_${(e.fantasia || e.razao).replace(/[^\w]+/g, '_')}_${todayISO()}.xlsx`);
    UI.toast('Planilha gerada.');
  }
};

/* =====================================================================
   PAINEL DE ACHADOS — o que cada achado significa e como resolver
   ===================================================================== */
const Achados = {
  view(v, q = {}) {
    App.crumbs([{ t: 'Consultoria jurídica' }, { t: 'Achados de auditoria' }]);
    const st = Achados.st = Achados.st || { risco: 'alto', status: 'abertos', emp: '', area: '', busca: '' };
    if (q.risco) st.risco = q.risco;
    const emps = DB.all('empresas'), nomeE = id => { const e = DB.get('empresas', id); return e ? (e.fantasia || e.razao) : '—'; };
    const todos = DB.all('achados');
    const filtra = a => (st.risco === 'todos' || (st.risco === 'alto' ? /alto|cr[ií]tico/i.test(a.risco || '') : norm(a.risco) === norm(st.risco)))
      && (st.status === 'todos' || (st.status === 'abertos' ? achadoAberto(a) : !achadoAberto(a)))
      && (!st.emp || a.empresaId === st.emp) && (!st.area || (a.area || 'Sem área') === st.area)
      && (!st.busca || norm([a.codigo, a.contrato, a.achado, a.criterio, a.causa, a.recomendacao, a.responsavel].join(' ')).includes(norm(st.busca)));
    const l = todos.filter(filtra).sort((a, b) => Achados.peso(b) - Achados.peso(a) || String(a.prazo || '9').localeCompare(String(b.prazo || '9')));
    const abertosAlto = todos.filter(a => achadoAberto(a) && /alto|cr[ií]tico/i.test(a.risco || ''));
    const venc = abertosAlto.filter(a => a.prazo && daysUntil(a.prazo) < 0).length, semResp = abertosAlto.filter(a => !a.responsavel).length;
    const valor = abertosAlto.reduce((s, a) => s + (num(a.valor) || 0), 0);
    const areas = [...new Set(todos.map(a => a.area || 'Sem área'))].sort();
    const porArea = {}; l.forEach(a => { const k = a.area || 'Sem área'; porArea[k] = (porArea[k] || 0) + 1; });
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Consultoria jurídica</span><h1>${icon('alert', 'h-ic')} Achados de auditoria</h1>
        <p class="muted">Achado é uma irregularidade ou risco encontrado na auditoria dos contratos — por exemplo, obrigação trabalhista ou fiscal sem comprovação, contrato vencido, valor divergente. Cada um traz o critério violado, a causa, o risco e a ação corretiva recomendada. Resolver é: executar a recomendação, guardar a evidência e marcar como concluído.</p></div></div>
      <div class="kpis sm">${kpi('Alto/crítico em aberto', abertosAlto.length, 'exigem ação', abertosAlto.length ? 'bad' : '')}${kpi('Com prazo vencido', venc, 'entre os de risco alto', venc ? 'warn' : '')}${kpi('Sem responsável', semResp, 'defina quem resolve', semResp ? 'warn' : '')}${kpi('Valor envolvido', valor ? fmtMoneyShort(valor) : '—', 'nos de risco alto em aberto')}</div>
      <section class="card ach-guia"><header><h2>${icon('list')} Como resolver, em 4 passos</h2></header><ol>
        <li><b>Entenda</b> — leia a constatação e o critério (cláusula, lei ou norma que não foi cumprida).</li>
        <li><b>Atribua</b> — defina o responsável na empresa e um prazo realista; marque “Em andamento”.</li>
        <li><b>Corrija</b> — execute a recomendação (cobrar documento, regularizar recolhimento, aditar contrato, notificar o tomador…).</li>
        <li><b>Comprove e conclua</b> — registre a evidência (guia paga, certidão, aditivo assinado) e conclua. O achado sai do painel e entra no relatório como resolvido.</li></ol></section>
      <div class="dt-tools ach-f"><div class="search">${icon('search')}<input id="acB" type="search" placeholder="Buscar no achado, contrato, recomendação…" value="${esc(st.busca)}"></div>
        <select id="acR"><option value="alto" ${st.risco === 'alto' ? 'selected' : ''}>Risco alto e crítico</option>${RISCOS.map(r => `<option value="${r}" ${st.risco === r ? 'selected' : ''}>Risco ${r.toLowerCase()}</option>`).join('')}<option value="todos" ${st.risco === 'todos' ? 'selected' : ''}>Todos os riscos</option></select>
        <select id="acS"><option value="abertos" ${st.status === 'abertos' ? 'selected' : ''}>Em aberto</option><option value="fechados" ${st.status === 'fechados' ? 'selected' : ''}>Resolvidos</option><option value="todos" ${st.status === 'todos' ? 'selected' : ''}>Todos</option></select>
        ${emps.length > 1 ? `<select id="acE"><option value="">Todas as empresas</option>${emps.map(e => `<option value="${e.id}" ${st.emp === e.id ? 'selected' : ''}>${esc(e.fantasia || e.razao)}</option>`).join('')}</select>` : ''}
        <select id="acA"><option value="">Todas as áreas</option>${areas.map(x => `<option ${st.area === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></div>
      ${Object.keys(porArea).length > 1 ? `<div class="ach-areas">${Object.entries(porArea).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<button class="chip ${st.area === k ? 'on' : ''}" data-ar="${esc(k)}">${esc(k)} <b>${n}</b></button>`).join('')}</div>` : ''}
      <p class="muted small">${l.length} achado(s)</p>
      <div class="ach-list">${l.map(a => Achados.card(a, nomeE(a.empresaId), emps.length > 1)).join('') || `<div class="empty">${icon('check')}<p>Nenhum achado com estes filtros.</p></div>`}</div>`;
    if (Achados._rolar) { Achados._rolar = 0; setTimeout(() => $('.ach-f', v)?.scrollIntoView({ block: 'start' }), 60); }
    const re = () => Achados.view(v);
    $('#acB').oninput = e => { st.busca = e.target.value; clearTimeout(Achados._t); Achados._t = setTimeout(() => { re(); const i = $('#acB'); i.focus(); i.setSelectionRange(i.value.length, i.value.length); }, 350); };
    $('#acR').onchange = e => { st.risco = e.target.value; re(); }; $('#acS').onchange = e => { st.status = e.target.value; re(); };
    $('#acE')?.addEventListener('change', e => { st.emp = e.target.value; re(); }); $('#acA').onchange = e => { st.area = e.target.value; re(); };
    $$('[data-ar]').forEach(b => b.onclick = () => { st.area = st.area === b.dataset.ar ? '' : b.dataset.ar; re(); });
    $$('[data-ac]').forEach(b => b.onclick = () => Achados.acao(b.dataset.ac, b.dataset.id, re));
  },
  peso: a => ({ 'crítico': 4, critico: 4, alto: 3, 'médio': 2, medio: 2, baixo: 1 }[norm(a.risco)] || 0),
  card(a, emp, mostraEmp) {
    const d = a.prazo ? daysUntil(a.prazo) : null, aberto = achadoAberto(a);
    const c = a.contrato && DB.where('contratos', x => x.empresaId === a.empresaId && x.codigo === a.contrato)[0];
    return `<article class="ach ${norm(a.risco)} ${aberto ? '' : 'fechado'}">
      <header><span class="pill ${/cr[ií]t/i.test(a.risco) ? 'critical' : /alto/i.test(a.risco) ? 'serious' : /m[eé]dio/i.test(a.risco) ? 'warn' : 'neutral'}">Risco ${esc((a.risco || '—').toLowerCase())}</span>
        <b class="mono">${esc(a.codigo || '')}</b>${a.area ? `<span class="tag">${esc(a.area)}</span>` : ''}${mostraEmp ? `<span class="muted small">${esc(emp)}</span>` : ''}
        <span class="sp"></span><span class="pill ${aberto ? (/andamento/i.test(a.status) ? 'info' : 'neutral') : 'good'}">${esc(a.status || 'Pendente')}</span></header>
      <p class="ach-t">${esc(a.achado || '')}</p>
      <dl class="dl cols ach-dl">
        ${a.criterio ? `<dt>Critério</dt><dd>${esc(a.criterio)}</dd>` : ''}${a.causa ? `<dt>Causa provável</dt><dd>${esc(a.causa)}</dd>` : ''}
        ${c || a.contrato ? `<dt>Contrato</dt><dd>${c ? `<button class="link" data-ac="contrato" data-id="${a.id}">${esc(a.contrato)} · ${esc(tomadorBase(c) || c.objeto || '')}</button>` : esc(a.contrato)}</dd>` : ''}${a.periodo ? `<dt>Período</dt><dd>${esc(a.periodo)}</dd>` : ''}
        ${num(a.valor) ? `<dt>Valor envolvido</dt><dd>${esc(fmtMoney(a.valor))}</dd>` : ''}
        <dt>Responsável</dt><dd>${a.responsavel ? esc(a.responsavel) : '<span class="t-warn">não definido</span>'}</dd>
        <dt>Prazo</dt><dd>${a.prazo ? `${esc(fmtDate(a.prazo))}${aberto && d !== null ? (d < 0 ? ` <b class="t-bad">vencido há ${-d} dia(s)</b>` : d <= 7 ? ` <b class="t-warn">em ${d} dia(s)</b>` : '') : ''}` : '<span class="t-warn">sem prazo</span>'}</dd>
        ${a.evidenciaConclusao ? `<dt>Evidência</dt><dd>${esc(a.evidenciaConclusao)}${a.dataValidacao ? ' · ' + esc(fmtDate(a.dataValidacao)) : ''}</dd>` : ''}</dl>
      ${a.recomendacao ? `<div class="ach-rec">${icon('check')}<div><span>O que fazer</span>${esc(a.recomendacao)}</div></div>` : ''}
      <footer>${aberto ? `${/andamento/i.test(a.status) ? '' : `<button class="btn ghost sm" data-ac="andamento" data-id="${a.id}">${icon('clock')} Em andamento</button>`}<button class="btn ghost sm" data-ac="atribuir" data-id="${a.id}">${icon('user')} Responsável e prazo</button><button class="btn primary sm" data-ac="concluir" data-id="${a.id}">${icon('check')} Concluir com evidência</button>` : `<button class="btn ghost sm" data-ac="reabrir" data-id="${a.id}">Reabrir</button>`}<span class="sp"></span><button class="btn ghost sm" data-ac="editar" data-id="${a.id}">${icon('edit')} Editar</button></footer></article>`;
  },
  acao(tipo, id, re) {
    const a = DB.get('achados', id); if (!a) return;
    const e = DB.get('empresas', a.empresaId);
    const salvar = async (campos, msg) => { await DB.save('achados', { ...a, ...campos }); UI.toast(msg); re(); };
    if (tipo === 'andamento') return salvar({ status: 'Em andamento' }, 'Achado em andamento.');
    if (tipo === 'reabrir') return salvar({ status: 'Pendente', dataValidacao: '' }, 'Achado reaberto.');
    if (tipo === 'editar') return UI.editRecord('achados', a, { ctx: { empresaId: a.empresaId }, onSaved: re });
    if (tipo === 'contrato') { const c = DB.where('contratos', x => x.empresaId === a.empresaId && x.codigo === a.contrato)[0]; return c && e && Consult.contrato360(e, c); }
    if (tipo === 'atribuir') {
      const m = UI.modal({ title: 'Responsável e prazo', sub: esc(a.codigo || ''), body: `<form class="grid-form" id="atf"><div class="fld full"><label>Responsável (na empresa ou no escritório)</label><input name="r" value="${esc(a.responsavel || '')}" placeholder="Ex.: Setor de RH da JSP — Maria"></div><div class="fld"><label>Prazo</label><input type="date" name="p" value="${esc(a.prazo || '')}"></div></form>`,
        foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="atOk">${icon('check')} Salvar</button>` });
      $('#atOk', m).onclick = () => { const f = $('#atf', m); UI.closeModal(); salvar({ responsavel: f.r.value.trim(), prazo: f.p.value, status: achadoAberto(a) && !/andamento/i.test(a.status) ? 'Em andamento' : a.status }, 'Responsável e prazo definidos.'); };
      return;
    }
    if (tipo === 'concluir') {
      const m = UI.modal({ title: 'Concluir achado', sub: esc(a.codigo || ''), body: `<p class="muted small">${esc(a.achado || '')}</p><form class="grid-form" id="cof"><div class="fld full"><label>Evidência de conclusão *</label><input name="ev" value="${esc(a.evidenciaConclusao || '')}" placeholder="Ex.: guia do FGTS de 03/2025 paga em 10/04 (anexada); aditivo nº 2 assinado"></div><div class="fld"><label>Data</label><input type="date" name="dt" value="${todayISO()}"></div></form>`,
        foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="coOk">${icon('check')} Concluir</button>` });
      $('#coOk', m).onclick = () => { const f = $('#cof', m); if (!f.ev.value.trim()) return UI.toast('Registre a evidência — é o que comprova a correção no relatório.', 'bad'); UI.closeModal(); salvar({ status: 'Concluído', evidenciaConclusao: f.ev.value.trim(), dataValidacao: f.dt.value }, 'Achado concluído.'); };
    }
  }
};
/* =====================================================================
   RELATÓRIO DE AUDITORIA — pronto para imprimir ou salvar em PDF
   ===================================================================== */
const Report = {
  SECOES: [['sumario', 'Sumário executivo e leitura do período'], ['carteira', 'Carteira de contratos'], ['controle', 'Vigência, renovação e repactuação por CCT (planilha de controle)'], ['indicadores', 'Indicadores econômico-financeiros (gráficos)'], ['obrigacoes', 'Conformidade das obrigações'], ['maodeobra', 'Mão de obra'], ['achados', 'Achados e plano de ação'], ['documentos', 'Cobertura documental e limitações'], ['consultiva', 'Auditoria consultiva (IA): relatório geral, quadro comparativo e fichas individuais']],
  /** HTML da IA: só as marcações simples (sem scripts, estilos ou atributos) */
  limpaHtml(h) { const ok = /^(h2|h3|h4|p|ul|ol|li|b|strong|i|em|br|u|small|table|thead|tbody|tr|th|td)$/i; return String(h || '').replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<\/?([a-z0-9]+)[^>]*>/gi, (t, n) => ok.test(n) ? t.replace(/^<(\/?)([a-z0-9]+)[^>]*>$/i, '<$1$2>') : ''); },
  /** histórico dos relatórios emitidos (fica no fim da janela do relatório) */
  hist: e => (DB.get('config', 'rel:' + e.id)?.itens || []).slice().reverse(),
  async registrar(e, reg) {
    const key = 'rel:' + e.id, cur = DB.get('config', key) || { id: key, itens: [] };
    cur.itens = [...(cur.itens || []).filter(x => x.id !== reg.id), reg].slice(-80); await DB.save('config', cur);
  },
  /** retrato do momento da emissão: abrangência, leitura pela IA, seções e números principais */
  meta(e, o, rotGrupo) {
    const S = Consult.stats(e, o.de, o.ate, o.grupo), cs = S.cs, an = c => c.auditoria && !c.auditoria.manual;
    const feitos = cs.filter(an), semDoc = cs.filter(c => !an(c) && !AuditCons.arquivos(e, c).length).length, naoAn = cs.length - feitos.length - semDoc;
    const consult = o.secs.has('consultiva');
    const ia = !consult ? { k: 'sem', rot: 'Sem leitura por IA', det: 'seção da auditoria consultiva desmarcada' }
      : !feitos.length ? { k: 'sem', rot: 'Sem leitura por IA', det: 'nenhum contrato analisado' }
      : feitos.length === cs.length ? { k: 'completa', rot: 'Leitura por IA completa', det: `${cs.length} de ${cs.length} contratos` }
      : { k: 'parcial', rot: 'Leitura por IA parcial', det: `${feitos.length} de ${cs.length} contratos${semDoc ? ` · ${semDoc} sem documento` : ''}${naoAn ? ` · ${naoAn} não analisado(s)` : ''}` };
    const ult = feitos.map(c => String(c.auditoria.em || '').slice(0, 10)).filter(isISO).sort().pop() || '';
    const semTermo = cs.filter(c => !DocComum.doContrato(c).some(d => !DocComum.ehComum(d))).length;
    const fora = Report.SECOES.filter(([k]) => !o.secs.has(k)).map(([, l]) => l.split(/[:(]/)[0].trim());
    return { abr: `${rotGrupo || 'Todos os contratos da empresa'} · ${cs.length} contrato(s)`, ia, iaUlt: ult,
      secoes: fora.length ? `${o.secs.size} de ${Report.SECOES.length} (sem ${fora.join(', ')})` : 'todas',
      periodo: o.de ? fmtComp(o.de) + ' a ' + fmtComp(o.ate || o.de) : 'todo o histórico',
      retrato: `${S.at.length} vigente(s) de ${cs.length} · ${S.carteira ? fmtMoneyShort(S.carteira) + '/mês' : 'carteira não informada'} · ${S.achAbertos.length} achado(s) em aberto${semTermo ? ` · ${semTermo} sem termo de contrato juntado` : ''}`,
      params: { titulo: o.titulo, de: o.de || '', ate: o.ate || '', grupo: o.grupo || '', secs: [...o.secs] } };
  },
  histHtml(e) {
    const H = Report.hist(e);
    const linha = h => { const M = h.meta, cls = M ? { completa: 'ok', parcial: 'warn', sem: '' }[M.ia.k] : '';
      return `<li class="rh-i"><div class="rh-top">${icon('file')} <b>${esc(h.titulo || 'Relatório')}</b> <span class="muted small">— ${esc(fmtDateTime(h.em))} · ${esc(h.por || '')}${h.atualizado && h.atualizado !== h.em ? ` · salvo em ${esc(fmtDateTime(h.atualizado))}` : ''}</span></div>
        ${M ? `<div class="rh-meta small"><span class="pill ${cls}">${esc(M.ia.rot)}</span> <span class="muted">${esc(M.ia.det)}${M.iaUlt ? ' · leitura mais recente em ' + esc(fmtDate(M.iaUlt)) : ''}</span>${M.parecerIA ? ' <span class="pill ok">com parecer conclusivo da IA</span>' : ''}<br>
          <b>Abrangência:</b> ${esc(M.abr)} · <b>Seções:</b> ${esc(M.secoes)} · <b>Período:</b> ${esc(M.periodo)}<br><b>Retrato na emissão:</b> ${esc(M.retrato)}</div>`
        : `<div class="rh-meta small muted">Emitido antes do histórico detalhado — sem dados de abrangência e leitura por IA.${h.periodo ? ' Período ' + esc(h.periodo) + '.' : ''}</div>`}
        <div class="rh-act">${h.url ? `<a class="link small" href="${esc(h.url)}" target="_blank" rel="noopener">${icon('external')} Drive</a>` : ''}${h.driveId || h.html ? `<button type="button" class="link small" data-reled="${esc(h.id || '')}">${icon('edit')} Abrir e continuar editando</button>` : '<span class="muted small">gerado, mas não salvo</span>'}${M ? `<button type="button" class="link small" data-regen="${esc(h.id)}">${icon('sync')} Gerar de novo com os mesmos parâmetros</button>` : ''}</div></li>`; };
    return `<hr class="rh-sep"><div class="fld full"><label>${icon('history')} Histórico de relatórios emitidos</label>${H.length ? `<ul class="plain rel-hist">${H.map(linha).join('')}</ul>` : '<p class="muted small">Nenhum relatório emitido ainda.</p>'}</div>`;
  },
  /** caixinha ao clicar em Gerar: com ou sem parecer conclusivo da IA (true / false / null = fechou) */
  perguntaIA(host) {
    return new Promise(res => {
      const ov = document.createElement('div'); ov.className = 'pia-ov';
      ov.innerHTML = `<div class="pia" role="dialog" aria-modal="true"><button class="pia-x" type="button" aria-label="Fechar">${icon('x')}</button><h3>Parecer conclusivo</h3>
        <p>Incluir no fim do relatório um <b>parecer conclusivo redigido pela IA</b>?</p>
        <ul><li>A IA usa só o que o sistema apurou nos contratos escolhidos: conferências (✓ e divergências), documentos faltantes, CCT e repactuação, riscos e providências.</li>
        <li>Estrutura: escopo · auditoria documental · CCT e repactuação · execução · financeiro · obrigações trabalhistas, previdenciárias e tributárias · conclusão e prioridades.</li>
        <li>Leva cerca de 1 minuto. O texto pode ser revisado no editor antes de salvar. O que estiver em “Parecer / considerações do consultor” entra como orientação para a IA e também vai para o relatório.</li></ul>
        <div class="pia-b"><button class="btn ghost" type="button" data-n>Não, só o relatório</button><button class="btn primary" type="button" data-s>✨ Sim, com parecer da IA</button></div></div>`;
      const fim = v => { ov.remove(); res(v); };
      ov.querySelector('[data-s]').onclick = () => fim(true); ov.querySelector('[data-n]').onclick = () => fim(false); ov.querySelector('.pia-x').onclick = () => fim(null);
      ov.addEventListener('click', ev => { if (ev.target === ov) fim(null); });
      document.body.appendChild(ov); ov.querySelector('[data-s]').focus();
    });
  },
  dialog(e, g0, P) {
    const comps = empRecs('indicadores', e.id).map(i => i.competencia).filter(c => /^\d{4}-\d{2}$/.test(c || '')).sort();
    const esc0 = escritorio(), hist = Report.hist(e);
    const de0 = P ? (P.de ? fmtComp(P.de) : '') : (comps[0] ? fmtComp(comps[0]) : ''), ate0 = P ? (P.ate ? fmtComp(P.ate) : '') : (comps.length ? fmtComp(comps[comps.length - 1]) : '');
    const m = UI.modal({
      title: 'Relatório de auditoria', sub: esc(e.razao), wide: true, body: `<form class="grid-form" id="rf">
      <div class="fld full"><label>Título</label><input name="titulo" value="${esc(P?.titulo || 'Relatório de Auditoria Contratual')}"></div>
      <div class="fld"><label>Período dos indicadores — de</label><input name="de" placeholder="MM/AAAA" value="${esc(de0)}"></div>
      <div class="fld"><label>até</label><input name="ate" placeholder="MM/AAAA" value="${esc(ate0)}"></div>
      <div class="fld"><label>Responsável técnico</label><input name="resp" value="${esc(esc0.advogado || Session.user.nome || '')}"></div>
      <div class="fld"><label>OAB</label><input name="oab" value="${esc(esc0.oab || '')}"></div>
      <div class="fld full"><label>Contratos do relatório (todas as seções e a planilha comparativa)</label><select name="grupo"><option value="">Todos os contratos da empresa</option>${Consult.grupoOpts(e)}</select></div>
      <div class="fld full"><label>Seções</label><div class="chips-select">${Report.SECOES.map(([k, l]) => `<label class="chip-opt"><input type="checkbox" name="sec" value="${k}" ${!P || P.secs.includes(k) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div></div>
      ${AuditCons.loteHtml(e)}
      <div class="fld full"><label>Parecer / considerações do consultor</label><textarea name="parecer" rows="5" placeholder="Conclusões, recomendações prioritárias e próximos passos…"></textarea></div>
      <div class="fld check full"><label class="switch"><input type="checkbox" name="conf" checked><span></span>Marcar como confidencial (rodapé)</label></div>
      ${Report.histHtml(e)}</form>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn ghost" id="rXls">${icon('download')} Planilha comparativa (Excel)</button><button class="btn primary" id="rOk">${icon('printer')} Gerar</button>`
    });
    const g = P ? P.grupo : g0;
    { const sg = $('#rf select[name=grupo]', m); if (g && sg && [...sg.options].some(o => o.value === g)) sg.value = g; }
    AuditCons.bindLote(m, e);
    { const sg = $('#rf select[name=grupo]', m); if (sg && g) sg.dispatchEvent(new Event('change', { bubbles: true })); }
    const doGrupo = () => { const gv = $('#rf').grupo.value; return empRecs('contratos', e.id).filter(c => Consult.noGrupo(c, gv)).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true })); };
    $('#rXls', m).onclick = () => AuditCons.planilha(e, doGrupo());
    $$('[data-reled]', m).forEach(b => b.onclick = async () => {
      const h = hist.find(x => x.id === b.dataset.reled); if (!h) return;
      if (h.html) { UI.closeModal(); return Report.editar(e, h.html, h); }
      b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} Abrindo…`;
      try { const r = await api('baixar', { fileId: h.driveId }); UI.closeModal(); Report.editar(e, new TextDecoder().decode(Uint8Array.from(atob(r.base64), c => c.charCodeAt(0))), h); }
      catch (err) { UI.toast('Não foi possível abrir: ' + err.message, 'bad'); b.disabled = false; b.innerHTML = `${icon('edit')} Abrir e continuar editando`; }
    });
    $$('[data-regen]', m).forEach(b => b.onclick = () => { const h = hist.find(x => x.id === b.dataset.regen); if (!h?.meta) return; UI.closeModal(); setTimeout(() => Report.dialog(e, '', h.meta.params), 50); });
    $('#rOk', m).onclick = async () => {
      const f = $('#rf'); const o = { titulo: f.titulo.value, de: parseComp(f.de.value), ate: parseComp(f.ate.value), resp: f.resp.value, oab: f.oab.value, parecer: f.parecer.value, conf: f.conf.checked, grupo: f.grupo.value, secs: new Set($$('input[name=sec]:checked', f).map(i => i.value)) };
      const rot = o.grupo ? f.grupo.selectedOptions[0]?.textContent.replace(/\s*\(\d+\)\s*$/, '') : '';
      const quer = await Report.perguntaIA(m); if (quer === null) return; // fechou a caixinha: volta à janela
      if (quer) {
        const bt = $('#rOk', m), b0 = bt.innerHTML; bt.disabled = true; bt.innerHTML = `${icon('sync', 'spin')} Redigindo o parecer com a IA… (cerca de 1 minuto)`;
        try {
          const cs = empRecs('contratos', e.id).filter(c => Consult.noGrupo(c, o.grupo)).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
          const esc0 = escritorio(), r = await apiT('redigir', { tipo: 'parecer', dados: { resumo: AuditCons.resumoParecer(e, cs, rot), escritorio: nomeMarca(), advogado: o.resp, oab: o.oab, instrucoes: o.parecer || '' } }, 340000);
          o.parecerIA = String(r.html || '').trim();
        } catch (err) {
          bt.disabled = false; bt.innerHTML = b0;
          if (!await UI.confirm(`A IA não conseguiu redigir o parecer agora (${esc(err.message)}). Gerar o relatório sem o parecer da IA?`, 'Gerar sem o parecer', false)) return;
        }
      }
      const agora = new Date().toISOString(), reg = { id: uid('rl'), titulo: o.titulo, periodo: o.de ? fmtComp(o.de) + ' a ' + fmtComp(o.ate) : '', em: agora, por: Session.user.nome || Session.user.email, meta: { ...Report.meta(e, o, rot), parecerIA: !!o.parecerIA } };
      const html = Report.build(e, o);
      UI.closeModal();
      try { await Report.registrar(e, reg); } catch (err) { /* o histórico não impede o relatório */ }
      Report.editar(e, html, reg);
    };
  },
  build(e, o) {
    const S = Consult.stats(e, o.de, o.ate, o.grupo), I = S.ind, esc0 = escritorio(), cods = new Set(S.cs.map(c => c.codigo));
    const porCod = {}; empRecs('contratos', e.id).forEach(c => porCod[c.codigo] = c);
    const ct = cod => porCod[cod] ? AuditCons.ctCols(porCod[cod]) : [v(cod), '—'];
    const L = I.map(i => fmtCompShort(i.competencia)), g = k => I.map(i => num(i[k]));
    const chart = (title, spec) => `<figure class="r-fig"><figcaption>${esc(title)}</figcaption>${spec.series.some(s => s.values.some(v => num(v) !== null)) ? legendHtml(spec.series) + svgChart(spec, 680, 220).svg : '<p class="r-muted">Sem dados no período.</p>'}</figure>`;
    const tbl = (heads, rows, cls = '') => `<table class="r-t ${cls}"><thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const v = x => x === null || x === undefined || x === '' ? '—' : isGap(x) ? '<i class="r-gap">não identificado</i>' : esc(x);
    const per = o.de ? `${fmtComp(o.de)} a ${fmtComp(o.ate || o.de)}` : 'todo o histórico';
    let n = 0; const H = t => `<h2><span>${++n}.</span> ${esc(t)}</h2>`;
    const sec = [];
    if (o.secs.has('sumario')) {
      const ins = Consult.insights(S);
      sec.push(`<section>${H('Sumário executivo')}
      <div class="r-kpis"><div><b>${S.at.length}/${S.cs.length}</b><span>contratos vigentes${(n => n ? ` (${n} sem vigência informada)` : '')(S.cs.filter(c => !isISO(c.fim) && !contratoAtivo(c)).length)}</span></div><div><b>${S.carteira ? fmtMoneyShort(S.carteira) : '—'}</b><span>carteira mensal conhecida</span></div><div><b>${fmtPct(S.compl)}</b><span>completude documental</span></div><div><b>${fmtPct(S.conf)}</b><span>conformidade das obrigações</span></div><div><b>${S.achAbertos.length}</b><span>achados em aberto</span></div><div><b>${S.venc.length}</b><span>contratos vencendo em 90 dias</span></div>${S.cct.length ? `<div><b>${fmtMoneyShort(S.cct.reduce((s, x) => s + x.K.imp, 0))}</b><span>repactuação estimada pela CCT (por mês)</span></div>` : ''}</div>
      ${ins.length ? `<h3>Leitura do período</h3><ul>${ins.map(i => `<li>${Consult.insHtml(i)}</li>`).join('')}</ul>` : ''}</section>`);
    }
    if (o.secs.has('carteira')) sec.push(`<section>${H('Carteira de contratos')}<p>${S.cs.length} contrato(s) cadastrados; ${S.at.length} vigentes; ${S.cs.filter(semVigencia).length} sem data de término identificada; ${S.expir.length} com vigência expirada sem registro de prorrogação.</p>
      ${tbl(['ID', 'Tomador / unidade', 'Nº', 'Início', 'Término', 'Valor mensal', 'Status'], S.cs.slice().sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true })).map(c => [esc(c.codigo), `${v(tomadorBase(c))}<br><small>${v(c.unidade || c.grupo)}</small>${AuditCons.fonteHtml(AuditCons.conf(c, 'unidade'))}`, v(c.numero) + AuditCons.fonteHtml(AuditCons.conf(c, 'numero')), ...(V => [v(fmtDate(V.ini)) + AuditCons.fonteHtml(AuditCons.vigCampos(c).ini), v(fmtDate(V.fim)) + AuditCons.fonteHtml(AuditCons.vigCampos(c).fim)])(AuditCons.vig(c)), (X => X.v !== null ? esc(fmtMoney(X.v)) + AuditCons.fonteHtml(X) : v(c.valorMensal))(AuditCons.valor(c)), v(AuditCons.situacao(c))]), 'small')}<p class="r-muted">Os dados são os da planilha de controle ou do cadastro, conferidos com os documentos lidos pela IA: <span class="conf-ok">✓</span> confere com o documento; <span style="color:#b4233c">⚠ em vermelho</span>, diverge do documento citado; entre parênteses, a fonte quando ainda não há documento juntado.</p></section>`);
    if (o.secs.has('controle')) sec.push(...Controle.relatorio(S.cs, H, tbl, AuditCons.ctCols));
    if (o.secs.has('indicadores')) {
      const T = I.map(i => ['inss', 'fgts', 'iss', 'federais', 'outrosTributos'].reduce((s, k) => s + (num(i[k]) || 0), 0));
      sec.push(`<section>${H('Indicadores econômico-financeiros')}<p>Período analisado: ${esc(per)}.${o.grupo ? ' Os indicadores mensais são da empresa como um todo (todos os tomadores), não só dos contratos deste relatório.' : ''}</p>
      ${chart('Receitas × custos (R$)', { labels: L, kind: 'line', series: [{ name: 'Receita', values: g('receita') }, { name: 'Custo total', values: g('custo') }, { name: 'Folha', values: g('folha') }] })}
      ${chart('Tributos e encargos, inclusive previdência (R$)', { labels: L, kind: 'stack', series: [{ name: 'INSS', values: g('inss') }, { name: 'FGTS', values: g('fgts') }, { name: 'ISS', values: g('iss') }, { name: 'PIS/COFINS/IRPJ/CSLL', values: g('federais') }, { name: 'Outros', values: g('outrosTributos') }] })}
      ${chart('Admissões × desligamentos', { labels: L, kind: 'bar', axisFmt: x => fmtNum(x), series: [{ name: 'Admissões', values: g('admissoes'), color: 'var(--s3)' }, { name: 'Desligamentos', values: g('desligamentos'), color: 'var(--s5)' }] })}
      ${I.length ? tbl(['Competência', 'Receita', 'Custo', 'Margem', 'Folha', 'Tributos/encargos', 'Carga s/ receita', 'Func.', 'Adm.', 'Desl.'], I.map((i, k) => [fmtComp(i.competencia), esc(fmtMoney(i.receita)), esc(fmtMoney(i.custo)), num(i.receita) ? fmtPct((num(i.receita) - (num(i.custo) || 0)) / num(i.receita)) : '—', esc(fmtMoney(i.folha)), esc(fmtMoney(T[k])), num(i.receita) ? fmtPct(T[k] / num(i.receita)) : '—', v(fmtNum(i.headcount)), v(fmtNum(i.admissoes)), v(fmtNum(i.desligamentos))]), 'small num') : ''}</section>`);
    }
    if (o.secs.has('obrigacoes')) sec.push(`<section>${H('Conformidade das obrigações contratuais')}<p>${S.ob.length} obrigações mapeadas. ${S.obDist.filter(x => x.value).map(x => `${x.label}: ${x.value}`).join(' · ')}.</p>
      ${S.ob.length ? tbl(['Contrato', 'Órgão / unidade', 'Cláusula', 'Grupo', 'Obrigação', 'Status', 'Verificação'], S.ob.slice(0, 120).map(r => [...ct(r.contrato), v(r.clausula), v(r.grupo), v(String(r.obrigacao || '').slice(0, 160)), v(r.status || 'sem status'), v(r.verificado)]), 'small') : ''}</section>`);
    if (o.secs.has('maodeobra')) {
      const byC = {}; S.mo.forEach(r => { const k = r.contrato; byC[k] = byC[k] || { p: 0, a: 0, temA: false, prev: 0, ap: 0, div: new Set() }; byC[k].p += num(r.qtdContratada) || 0; if (r._txt) byC[k].txt = r._txt; byC[k].a += num(r.qtdAlocada) || 0; if (num(r.qtdAlocada) !== null) byC[k].temA = true; byC[k].prev += num(r.custoPrevisto) || 0; byC[k].ap += num(r.custoApurado) || 0; if (r.divergencia) byC[k].div.add(r.divergencia); });
      sec.push(`<section>${H('Mão de obra')}<p>${fmtNum(S.postos)} postos contratados; ${fmtNum(S.alocados)} com alocação comprovada.${S.mo.some(r => r._doc) ? ' <small class="fonte">(onde não há postos cadastrados, os postos vêm do contrato juntado; quando o anexo traz posto/mês, a quantidade foi dividida pelos meses da vigência)</small>' : ''} Custo previsto mensal: ${esc(fmtMoney(S.custoPrev))}${S.custoAp ? `; custo apurado: ${esc(fmtMoney(S.custoAp))}` : ''}.</p>
      ${Object.keys(byC).length ? tbl(['Contrato', 'Órgão / unidade', 'Postos', 'Alocados', 'Custo previsto', 'Custo apurado', 'Divergências'], Object.entries(byC).sort().map(([k, x]) => [...ct(k), (x.txt || fmtNum(x.p)) + (porCod[k] ? AuditCons.fonteHtml(AuditCons.conf(porCod[k], 'postos')) : ''), x.temA ? fmtNum(x.a) : '—', esc(fmtMoney(x.prev)), x.ap ? esc(fmtMoney(x.ap)) : '—', esc([...x.div].join('; '))]), 'small') : ''}</section>`);
    }
    if (o.secs.has('achados')) {
      const ord = a => ({ 'critico': 0, 'alto': 1, 'medio': 2, 'baixo': 3 })[norm(a.risco)] ?? 4;
      const list = S.ach.slice().sort((a, b) => ord(a) - ord(b));
      sec.push(`<section>${H('Achados e plano de ação')}<p>${S.ach.length} achado(s) registrados, ${S.achAbertos.length} em aberto.</p>
      ${list.length ? tbl(['ID', 'Contrato', 'Órgão / unidade', 'Área', 'Achado', 'Risco', 'Recomendação', 'Prazo', 'Status'], list.slice(0, 150).map(a => [v(a.codigo), ...ct(a.contrato), v(a.area), v(a.achado) + AuditCons.achadoNota(porCod[a.contrato], a.achado), `<span class="r-risk ${norm(a.risco).replace(/\W/g, '')}">${v(a.risco)}</span>`, v(a.recomendacao), v(fmtDate(a.prazo)), v(a.status)]), 'small') + AuditCons.legHtml() : ''}</section>`);
    }
    if (o.secs.has('documentos')) {
      const docs = empRecs('documentos', e.id).filter(d => !o.grupo || cods.has(d.contrato)), ads = empRecs('aditivos', e.id).filter(d => !o.grupo || cods.has(d.contrato));
      const leg = {}; docs.forEach(d => leg[d.legibilidade || 'Não informado'] = (leg[d.legibilidade || 'Não informado'] || 0) + 1);
      sec.push(`<section>${H('Cobertura documental e limitações')}<p>${docs.length} documento(s) inventariados e ${ads.length} aditivo(s) identificados. ${Object.entries(leg).map(([k, x]) => `${k}: ${x}`).join(' · ')}.</p>
      <p>Os campos marcados como <i class="r-gap">não identificado</i> correspondem a informações não localizadas nos documentos analisados e devem ser confirmadas junto ao tomador ou à área responsável. As conclusões deste relatório limitam-se aos documentos e dados disponibilizados até a data de emissão.</p></section>`);
    }
    if (o.secs.has('consultiva')) sec.push(AuditCons.relatorio(e, S.cs.slice().sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true })), H, tbl, o.grupo));
    if (o.parecer) sec.push(`<section>${H(o.parecerIA ? 'Considerações do consultor' : 'Parecer do consultor')}<div class="r-parecer">${esc(o.parecer).replace(/\n/g, '<br>')}</div></section>`);
    if (o.parecerIA) sec.push(`<section>${H('Parecer conclusivo')}<p class="r-muted"><i>Minuta redigida pela IA a partir dos dados apurados pelo sistema em ${esc(fmtDate(new Date().toISOString().slice(0, 10)))} — revisar antes de entregar ao cliente.</i></p><div class="r-pia">${Report.limpaHtml(o.parecerIA)}</div></section>`);
    return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(o.titulo)} — ${esc(e.razao)}</title><style>${Report.CSS}${(() => { const q = t => '"' + String(t).replace(/["\\]/g, '') + '"'; const leg = (o.secs.has('consultiva') || o.secs.has('achados')) ? q(AuditCons.RISCO_LEG) + ' "\\A" ' : ''; return `@page{@bottom-left{content:${leg}${q(nomeMarca() + ' · ' + BRAND.caption + (o.conf ? ' · Documento confidencial — uso restrito ao cliente' : ''))};white-space:pre-wrap;font:6.5pt Arial,sans-serif;color:#7a7e88;vertical-align:top;padding-top:3mm}@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7pt Arial,sans-serif;color:#8a8e98;vertical-align:top;padding-top:3mm;width:22mm}}@media print{footer{display:none}}`; })()}</style></head><body>
    <div class="cover"><img src="${new URL(BRAND.logoDark, location.href)}" alt=""><div class="cap">${BRAND.caption}</div><div class="rule"></div><h1>${esc(o.titulo)}</h1><p class="emp">${esc(e.razao)}${e.cnpj ? '<br>CNPJ ' + esc(fmtDoc(e.cnpj)) : ''}${o.grupo ? `<br><b>${o.grupo.startsWith('UF:') ? 'Contratos em ' + esc(o.grupo.slice(3)) : 'Contratos com ' + esc(o.grupo)}</b>` : ''}</p><p class="meta">Período dos indicadores: ${esc(per)}<br>Emitido em ${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</p></div>
    <main>${sec.join('')}
    <div class="sign"><div class="line"></div><b>${esc(o.resp || '')}</b><span>${esc(o.oab || '')}</span><span>${esc(nomeMarca())} — ${BRAND.caption}</span></div></main>
    <footer>${(o.secs.has('consultiva') || o.secs.has('achados')) ? `<div class="f-leg">${esc(AuditCons.RISCO_LEG)}</div>` : ''}${esc(nomeMarca())} · ${BRAND.caption}${o.conf ? ' · Documento confidencial — uso restrito ao cliente' : ''}</footer></body></html>`;
  },
  /** editor do relatório (tipo Word): texto livre, gráficos e tabelas protegidos; salva no Drive da empresa */
  editar(e, html, reg) {
    reg = { ...reg }; let sujo = false;
    const ov = document.createElement('div'); ov.className = 'report-ov rel-ed';
    const B = (cmd, ic, t, val) => `<button type="button" class="ed-b" data-cmd="${cmd}" ${val ? `data-val="${val}"` : ''} title="${t}">${ic}</button>`;
    ov.innerHTML = `<div class="report-bar"><b>${icon('edit')} ${esc(reg.titulo || 'Relatório')}</b><span class="ed-st" id="edSt">${reg.driveId ? 'salvo no Drive' : 'ainda não salvo'}</span><span class="sp"></span>
        <button class="btn primary" id="edSave">${icon('check')} Salvar</button><button class="btn ghost light" id="edPrint">${icon('printer')} Imprimir / salvar PDF</button><button class="icon-btn light" id="edClose" title="Fechar">${icon('x')}</button></div>
      <div class="ed-tools">${B('undo', '↶', 'Desfazer')}${B('redo', '↷', 'Refazer')}<i></i>${B('formatBlock', 'Título', 'Título de seção', 'h2')}${B('formatBlock', 'Subtítulo', 'Subtítulo', 'h3')}${B('formatBlock', 'Texto', 'Texto normal', 'p')}<i></i>${B('bold', '<b>N</b>', 'Negrito')}${B('italic', '<i>I</i>', 'Itálico')}${B('underline', '<u>S</u>', 'Sublinhado')}<i></i>${B('insertUnorderedList', '• Lista', 'Lista com marcadores')}${B('insertOrderedList', '1. Lista', 'Lista numerada')}<i></i>${B('justifyLeft', '⯇', 'Alinhar à esquerda')}${B('justifyCenter', '≡', 'Centralizar')}${B('justifyFull', '☰', 'Justificar')}<i></i><button type="button" class="ed-b ed-obs" id="edObs" title="Inserir um parágrafo de observação onde está o cursor">＋ Observação</button><button type="button" class="ed-b" id="edPar" title="Inserir um parágrafo novo onde está o cursor">＋ Parágrafo</button></div>
      <iframe title="Editor do relatório"></iframe>`;
    document.body.appendChild(ov); document.body.classList.add('noscroll');
    const fr = $('iframe', ov), st = $('#edSt', ov);
    const marca = t => { sujo = t; st.textContent = t ? 'alterações não salvas' : (reg.driveId ? 'salvo no Drive' : 'salvo neste aparelho'); st.classList.toggle('sujo', t); };
    fr.onload = () => {
      const d = fr.contentDocument;
      const css = d.createElement('style'); css.id = 'edCss';
      css.textContent = `body{outline:none}[contenteditable=false]{cursor:default}.r-obs{border-left:4px solid #b08a3e;background:#fbf6ea;padding:8px 12px;margin:10px 0;border-radius:6px}@media screen{body{caret-color:#16213a}[contenteditable=false]:hover{outline:1px dashed #c9a45c;outline-offset:2px}}`;
      d.head.appendChild(css);
      d.body.contentEditable = 'true'; d.body.spellcheck = true;
      d.querySelectorAll('svg, figure, table, img, .r-fig').forEach(x => x.setAttribute('contenteditable', 'false'));
      d.addEventListener('input', () => marca(true));
    };
    fr.srcdoc = html;
    const doc = () => fr.contentDocument, foco = () => { fr.contentWindow.focus(); };
    $$('[data-cmd]', ov).forEach(b => b.onmousedown = ev => { ev.preventDefault(); foco(); doc().execCommand(b.dataset.cmd, false, b.dataset.val || null); marca(true); });
    /** insere um bloco novo logo depois do parágrafo/título onde está o cursor e já seleciona o texto para digitar */
    const inserir = h => {
      foco(); const d = doc(), sel = d.getSelection(); let n = sel.rangeCount ? sel.getRangeAt(0).startContainer : d.body.lastChild;
      while (n && n.parentNode && n.parentNode !== d.body && !/^(P|H[1-6]|LI|DIV|SECTION|FIGURE|TABLE|UL|OL)$/.test(n.nodeName)) n = n.parentNode;
      if (n && n.nodeName === 'LI') n = n.closest('ul,ol') || n;
      const t = d.createElement('template'); t.innerHTML = h; const el = t.content.firstElementChild;
      if (n && n.parentNode) n.parentNode.insertBefore(el, n.nextSibling); else d.body.appendChild(el);
      const alvo = el.querySelector('[data-txt]') || el, r = d.createRange(); r.selectNodeContents(alvo); sel.removeAllRanges(); sel.addRange(r); marca(true);
    };
    $('#edObs', ov).onmousedown = ev => { ev.preventDefault(); inserir('<div class="r-obs"><b>Observação:</b> <span data-txt>escreva aqui…</span></div>'); };
    $('#edPar', ov).onmousedown = ev => { ev.preventDefault(); inserir('<p>Novo parágrafo…</p>'); };
    /** HTML final: sem os atributos de edição */
    const limpo = () => { const c = doc().documentElement.cloneNode(true); c.querySelector('#edCss')?.remove(); c.querySelector('body').removeAttribute('contenteditable'); c.querySelector('body').removeAttribute('spellcheck'); c.querySelectorAll('[contenteditable]').forEach(x => x.removeAttribute('contenteditable')); return '<!doctype html>\n' + c.outerHTML; };
    const salvar = async () => {
      const b = $('#edSave', ov), h0 = b.innerHTML; b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} Salvando…`;
      try {
        const html2 = limpo(), agora = new Date().toISOString(), nome = `${(reg.em || agora).slice(0, 10)} · ${reg.titulo || 'Relatório'} · ${e.fantasia || e.razao}.html`;
        if (Session.remote && Escritorio.conectado) { const r = await api('relatorioSalvar', { empresaKey: e.id, empresa: e.fantasia || e.razao, nome, html: html2, fileId: reg.driveId || '' }); if (!r?.id) throw new Error('o Drive não confirmou a gravação'); reg.driveId = r.id; reg.url = r.url; delete reg.html; }
        else reg.html = html2; // sem o Drive do escritório (modo local): fica guardado no app
        const key = 'rel:' + e.id, cur = DB.get('config', key) || { id: key, itens: [] };
        reg.id = reg.id || uid('rl'); reg.em = reg.em || agora; reg.atualizado = agora; reg.por = Session.user.nome || Session.user.email;
        cur.itens = [...(cur.itens || []).filter(x => x.id !== reg.id), reg].slice(-80);
        await DB.save('config', cur); marca(false);
        UI.toast(reg.driveId ? 'Relatório salvo na pasta da empresa no Drive.' : 'Relatório salvo.', 'ok');
      } catch (err) { UI.toast('Não foi possível salvar: ' + err.message, 'bad', 7000); }
      b.disabled = false; b.innerHTML = h0;
    };
    $('#edSave', ov).onclick = salvar;
    $('#edPrint', ov).onclick = () => { const d = doc(); d.body.contentEditable = 'false'; fr.contentWindow.print(); setTimeout(() => d.body.contentEditable = 'true', 500); };
    $('#edClose', ov).onclick = async () => {
      if (sujo && !await UI.confirm('Há alterações não salvas. Fechar mesmo assim?', 'Fechar sem salvar')) return;
      ov.remove(); document.body.classList.remove('noscroll'); if (location.hash.includes('/relatorios')) App.render(true);
    };
  },
  open(e, o) { Report.mostrar(Report.build(e, o), o.titulo, `Relatorio_${(e.fantasia || e.razao).replace(/[^\w]+/g, '_')}_${todayISO()}.html`); },
  mostrar(html, titulo, arquivo) {
    const ov = document.createElement('div'); ov.className = 'report-ov';
    ov.innerHTML = `<div class="report-bar"><b>${icon('printer')} ${esc(titulo)}</b><span class="sp"></span><button class="btn primary" id="rPrint">${icon('printer')} Imprimir / salvar PDF</button><button class="btn ghost light" id="rHtml">${icon('download')} Baixar HTML</button><button class="icon-btn light" id="rClose">${icon('x')}</button></div><iframe title="Relatório"></iframe>`;
    document.body.appendChild(ov); document.body.classList.add('noscroll');
    const fr = $('iframe', ov); fr.srcdoc = html;
    $('#rPrint').onclick = () => fr.contentWindow.print();
    $('#rHtml').onclick = () => download(new Blob([html], { type: 'text/html' }), arquivo);
    $('#rClose').onclick = () => { ov.remove(); document.body.classList.remove('noscroll'); };
  },
  /* ---------- Relação de processos do escritório ---------- */
  processos(lista, { area, situacao, busca }) {
    const E = escritorio(), A = area ? AREAS[area] : null, agora = new Date();
    const titulo = A ? 'Direito ' + (A.nome === 'Cível' ? 'Civil' : A.nome) : 'Todos os processos';
    const ultMov = p => DB.where('movimentos', m => m.processoId === p.id).sort((a, b) => String(b.data).localeCompare(String(a.data)))[0];
    const proxComp = p => DB.where('prazos', z => z.processoId === p.id && !z.concluido && String(z.data) >= todayISO()).sort((a, b) => String(a.data).localeCompare(String(b.data)))[0];
    const ordem = Object.keys(AREAS);
    const ps = lista.slice().sort((a, b) => ordem.indexOf(a.area) - ordem.indexOf(b.area) || String(a.numero).localeCompare(String(b.numero)));
    const valor = ps.reduce((s, p) => s + (num(p.valorCausa) || 0), 0), comValor = ps.filter(p => num(p.valorCausa) > 0).length;
    const ativos = ps.filter(p => (p.status || 'Ativo') === 'Ativo').length, tj = ps.filter(p => p.transito).length;
    const clientesN = new Set(ps.flatMap(p => p.clienteIds || [])).size;
    const porArea = ordem.map(k => [k, ps.filter(p => p.area === k).length]).filter(([, n]) => n);
    const filtros = [situacao && 'Situação: ' + situacao, busca && `Busca: “${busca}”`].filter(Boolean).join(' · ');
    const contato = [E.endereco, E.email, E.whatsapp && 'WhatsApp ' + E.whatsapp].filter(Boolean).map(esc).join('<span class="dot">·</span>');
    const linha = (p, i) => {
      const u = ultMov(p), z = proxComp(p), cli = (p.clienteIds || []).map(id => DB.get('clientes', id)?.nome).filter(Boolean).join(', ');
      return `<tr><td class="n">${i + 1}</td>
        <td><b class="cnj">${esc(fmtCNJ(p.numero))}</b><small>${esc([p.tribunal, p.orgao].filter(Boolean).join(' · '))}</small>${p.distribuicao ? `<small>Distribuído em ${esc(fmtDate(p.distribuicao))}</small>` : ''}</td>
        <td><b class="cli">${cli ? esc(cli) : '<i class="gap">cliente a definir</i>'}</b>${p.polo ? ` <small class="polo">${esc(p.polo)}</small>` : ''}${p.parteContraria ? `<small class="vs">× ${esc(p.parteContraria)}</small>` : ''}</td>
        <td>${esc(p.classe || '—')}${p.assunto ? `<small>${esc(p.assunto)}</small>` : ''}</td>
        <td class="r">${num(p.valorCausa) > 0 ? esc(fmtMoney(p.valorCausa)) : '—'}</td>
        <td><span class="st st-${norm(p.status || 'Ativo').replace(/\s+/g, '-')}">${esc(p.status || 'Ativo')}</span>${p.fase ? `<small>${esc(p.fase)}</small>` : ''}${p.transito ? `<small class="tj">Trânsito em ${esc(fmtDate(p.transito))}</small>` : ''}</td>
        <td>${u ? `<b class="d">${esc(fmtDate(u.data))}</b><small>${esc(String(u.titulo || '').replace(/ \((DJEN|DataJud)\)$/, '').slice(0, 70))}</small>` : '—'}${z ? `<small class="prox">Próximo: ${esc(z.tipo || '')} em ${esc(fmtDate(z.data))}</small>` : ''}</td></tr>`;
    };
    let i = 0;
    const grupos = A ? `<tbody>${ps.map(p => linha(p, i++)).join('')}</tbody>` : porArea.map(([k, n]) => `<tbody><tr class="grp"><td colspan="7">${esc(AREAS[k].nome)} <span>${n} processo(s)</span></td></tr>${ps.filter(p => p.area === k).map(p => linha(p, i++)).join('')}</tbody>`).join('');
    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Relação de processos — ${esc(E.nome || 'Amorim Firmo')}</title>
      <link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
      <style>${Report.CSS_REL}@page{@bottom-left{content:"${String(nomeMarca()).replace(/["\\]/g, '')} — ${BRAND.caption} · Documento interno, protegido pelo sigilo profissional (Lei 8.906/94, art. 7º, II)";font:7pt Manrope,Arial,sans-serif;color:#8a8e98}}</style></head><body><div class="folha">
      <header class="cab">
        <div class="marca"><img src="${new URL(BRAND.logoDark, location.href)}" alt="">
          <div><div class="nome">${esc(nomeMarca().toUpperCase())}</div><div class="leg">${esc(BRAND.caption)}</div>
          ${E.advogado ? `<div class="resp">${esc(E.advogado)}${E.oab ? ` <span class="dot">·</span> ${esc(oabFmt(E.oab))}` : ''}</div>` : ''}${contato ? `<div class="cont">${contato}</div>` : ''}</div></div>
        <div class="doc"><div class="tipo">Relação de processos</div><h1>${esc(titulo)}</h1>${filtros ? `<div class="filt">${filtros}</div>` : ''}
          <div class="emit">Emitido em ${agora.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}, às ${agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}<br>por ${esc(Session.user?.nome || Session.user?.email || '')}</div></div>
      </header>
      <div class="filete"></div>
      <section class="kpis">
        <div><b>${ps.length}</b><span>processo(s) relacionados</span></div>
        <div><b>${ativos}</b><span>em andamento</span></div>
        <div><b>${clientesN}</b><span>cliente(s)</span></div>
        <div><b>${valor ? esc(fmtMoneyShort(valor)) : '—'}</b><span>valor das causas${comValor < ps.length ? ` · informado em ${comValor} de ${ps.length}` : ''}</span></div>
        <div><b>${tj}</b><span>com trânsito em julgado</span></div>
      </section>
      ${!A && porArea.length > 1 ? `<div class="areas">${porArea.map(([k, n]) => `<span><i style="width:${Math.max(4, Math.round(n / ps.length * 100))}%"></i>${esc(AREAS[k].nome)} <b>${n}</b></span>`).join('')}</div>` : ''}
      <table class="rel"><thead><tr><th class="n">#</th><th style="width:25%">Processo / juízo</th><th style="width:22%">Cliente × parte contrária</th><th style="width:15%">Classe / assunto</th><th class="r">Valor da causa</th><th>Situação</th><th style="width:15%">Última movimentação</th></tr></thead>${grupos}</table>
      ${ps.length ? '' : '<p class="vazio">Nenhum processo com os filtros aplicados.</p>'}
      <p class="nota">Fontes: cadastro do escritório, DataJud (CNJ) e Diário de Justiça Eletrônico Nacional (DJEN). Valores da causa conforme informados no cadastro.</p>
      <footer><span>${esc(nomeMarca())} — ${esc(BRAND.caption)}</span><span>Documento interno · informação sigilosa protegida pelo sigilo profissional (Lei 8.906/94, art. 7º, II)</span></footer>
      </div></body></html>`;
    Report.mostrar(html, 'Relação de processos — ' + titulo, `Relacao_processos_${A ? area + '_' : ''}${todayISO()}.html`);
  },
  CSS_REL: `@page{size:A4 portrait;margin:13mm 12mm 16mm;@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Manrope,Arial,sans-serif;color:#8a8e98}}
  *{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{margin:0;font:8pt/1.4 Manrope,'Helvetica Neue',Arial,sans-serif;color:#1d2433}
  .cab{display:flex;justify-content:space-between;align-items:flex-end;gap:6mm;padding-bottom:4mm}
  .marca{display:flex;align-items:center;gap:4mm}.marca img{width:20mm;height:auto}
  .nome{font:600 18pt/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.16em;color:#121c33}
  .leg{font:600 6.4pt Manrope,Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#a07c43;margin:1.6mm 0 2.6mm}
  .resp{font-weight:600;font-size:8pt;color:#121c33}.cont{font-size:7.2pt;max-width:95mm;color:#5d6270;margin-top:.6mm}.dot{color:#b08a4e;margin:0 1.6mm}
  .doc{text-align:right;max-width:70mm}.tipo{font:700 7pt Manrope,Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#a07c43}
  .doc h1{font:600 17pt/1.1 'Cormorant Garamond',Georgia,serif;color:#121c33;margin:1mm 0 1.2mm}.filt{font-size:8pt;color:#121c33;margin-bottom:1mm}.emit{font-size:7.6pt;color:#6b6f7b}
  .filete{height:3px;border-top:1.2pt solid #b08a4e;border-bottom:.5pt solid #b08a4e;margin-bottom:4.5mm}
  .kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:3mm;margin-bottom:3.5mm}
  .kpis div{border:1px solid #e7e0d2;border-left:2.5pt solid #b08a4e;border-radius:1.6mm;padding:2.2mm 2.6mm;background:#fcfaf5}
  .kpis b{display:block;font:600 13.5pt/1.1 'Cormorant Garamond',Georgia,serif;color:#121c33}.kpis span{font-size:6.8pt;line-height:1.3;display:block;color:#6b6f7b}
  .areas{display:flex;flex-wrap:wrap;gap:2mm 6mm;margin:0 0 4mm;font-size:7.8pt;color:#4a4f5c}.areas span{display:inline-flex;align-items:center;gap:1.6mm}.areas i{display:inline-block;height:2mm;min-width:3mm;max-width:22mm;background:#121c33;border-radius:1mm}.areas b{color:#121c33}
  table.rel{width:100%;border-collapse:collapse}
  .rel thead th{background:#121c33;color:#fff;font:700 6.3pt Manrope,Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-align:left;padding:2.2mm 2mm;border-bottom:1.5pt solid #b08a4e}
  .rel td{padding:1.8mm 1.6mm;border-bottom:.5pt solid #e7e0d2;vertical-align:top}.rel tr{page-break-inside:avoid}
  .rel tbody tr:nth-child(even):not(.grp) td{background:#fbf9f4}
  .rel small{display:block;color:#6b6f7b;font-size:6.9pt;margin-top:.5mm}.rel .cnj{font-variant-numeric:tabular-nums;letter-spacing:.01em;white-space:nowrap}
  .rel .n{width:7mm;color:#a07c43;font-weight:700;text-align:center}.rel .r{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}.rel .c{text-align:center;white-space:nowrap}
  .rel .d{font-weight:600}.rel .cli{font-weight:600;color:#121c33}.rel small.polo{display:inline;margin:0}.rel .vs{color:#4a4f5c}.rel .gap{color:#a86a12}.rel .tj{color:#6a4fb3}.rel .prox{color:#1d7a63}
  .grp td{background:#f3ede0!important;font:600 11pt 'Cormorant Garamond',Georgia,serif;color:#121c33;letter-spacing:.04em;padding:2.2mm 2.4mm;border-bottom:.8pt solid #b08a4e}.grp span{font:600 7.2pt Manrope,Arial,sans-serif;color:#a07c43;letter-spacing:.12em;text-transform:uppercase;margin-left:3mm}
  .st{display:inline-block;padding:.3mm 2mm;border-radius:5mm;font-weight:700;font-size:7.2pt;background:#e5f2ec;color:#1d7a63}.st-encerrado,.st-arquivado-provisoriamente{background:#ecebe8;color:#5d6270}.st-suspenso,.st-sobrestado{background:#fbf0dc;color:#9a6b1e}
  .vazio{text-align:center;color:#6b6f7b;padding:10mm}.nota{font-size:7pt;color:#8a8e98;margin-top:3mm}
  @media print{footer{display:none!important}}
  footer{display:flex;justify-content:space-between;font-size:7pt;color:#8a8e98;border-top:.5pt solid #e7e0d2;padding-top:1.4mm}
  @media screen{body{background:#e9e6df;padding:8mm 0}.folha{background:#fff;max-width:210mm;margin:0 auto;padding:13mm 12mm 6mm;box-shadow:0 2px 16px rgba(0,0,0,.09)}footer{position:static;margin-top:5mm}}`,
  CSS: `.r-ficha{page-break-before:always}.r-ficha h3{margin-top:0}.ac-ficha h4{margin:4mm 0 1.5mm;font-size:10.5pt;text-transform:uppercase;letter-spacing:.3pt}.ac-ficha table th{width:26%;text-align:left;vertical-align:top}.ac-res{background:#f7f3ea;padding:3mm;border-left:1mm solid #b08a3e}@page{size:A4;margin:18mm 16mm 26mm}*{box-sizing:border-box}body{font-family:Georgia,'Times New Roman',serif;color:#1d2433;font-size:10.5pt;line-height:1.5;margin:0;
  --s1:#2f6bb3;--s2:#c98a1e;--s3:#1d9a7c;--s4:#7056c9;--s5:#c4485e;--chart-bg:#fff}
  .cover{height:240mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;page-break-after:always}
  .cover img{width:62mm}.cap{font:600 9pt 'Helvetica Neue',Arial,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#9a7741;margin-top:4mm}
  .rule{width:40mm;height:1px;background:#b08a4e;margin:14mm 0 10mm}.cover h1{font-weight:400;font-size:24pt;margin:0 0 6mm;color:#14203a}.emp{font-size:13pt;margin:0 0 10mm}.meta{font:9.5pt Arial,sans-serif;color:#6b6f7b}
  main{font-family:'Helvetica Neue',Arial,sans-serif;font-size:9.5pt}h2{font-family:Georgia,serif;font-weight:400;color:#14203a;font-size:15pt;border-bottom:1px solid #d9c49a;padding-bottom:2mm;margin:9mm 0 4mm;page-break-after:avoid}
  h2 span{color:#b08a4e;margin-right:2mm}h3{font-size:10.5pt;color:#14203a;margin:5mm 0 2mm}section{page-break-inside:auto}
  .r-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin:3mm 0 5mm}.r-kpis div{border:1px solid #e7e0d2;border-left:3px solid #b08a4e;padding:3mm 4mm;border-radius:2mm}.r-kpis b{display:block;font:400 16pt Georgia,serif;color:#14203a}.r-kpis span{color:#6b6f7b;font-size:8.5pt}
  .r-t{width:100%;border-collapse:collapse;margin:2mm 0 4mm}.r-t th{background:#14203a;color:#fff;font-weight:600;text-align:left;padding:1.6mm 2mm;font-size:8pt}.r-t td{border-bottom:1px solid #ece6da;padding:1.5mm 2mm;vertical-align:top}.r-t.small{font-size:7.8pt}.r-t.num td:not(:first-child){text-align:right;font-variant-numeric:tabular-nums}.r-t tr{page-break-inside:avoid}
  .pill{display:inline-block;border-radius:2mm;padding:0 1.6mm;font-size:8pt;font-weight:700}.pill.ok{background:#e4f2e8;color:#1f6b3a}.pill.warn{background:#fdf0d8;color:#8a5a0b}.pill.bad{background:#fbe3e6;color:#b4233c}.r-leg{background:#f7f3ea;border-left:1mm solid #b08a3e;padding:2.5mm 3.5mm;margin:3mm 0;font-size:9pt;line-height:1.45;page-break-inside:avoid}.r-leg p{margin:0 0 1.5mm}.r-leg b.t{display:block;margin-bottom:1mm;color:#14203a;font-size:9.5pt}.r-leg .fonte{display:block}.fonte{display:block;font-size:7.5pt;color:#8a8f99;font-style:italic;line-height:1.25;margin-top:1px}.diverge{display:block;font-size:7.5pt;color:#b4233c;line-height:1.25;margin-top:1px}.conf-ok{color:#1f8a4c;font-weight:700;margin-left:1mm;font-size:8pt}.r-gap{color:#9a6b1e}.r-muted{color:#6b6f7b;font-style:italic}.r-risk.alto,.r-risk.critico{color:#b4233c;font-weight:700}.r-risk.medio{color:#a86a12;font-weight:600}
  figure{margin:3mm 0 6mm;page-break-inside:avoid}figcaption{font-weight:600;color:#14203a;margin-bottom:1mm}svg{width:100%;height:auto}.grid{stroke:#eee9df}.axis0{stroke:#b9b3a6}.tick{font:9px Arial,sans-serif;fill:#6b6f7b}.xhair,.hit{display:none}
  .legend{display:flex;gap:4mm;flex-wrap:wrap;font-size:8pt;color:#4a4f5c;margin-bottom:1mm}.legend i{display:inline-block;width:3mm;height:3mm;border-radius:1mm;margin-right:1.2mm;vertical-align:-.3mm}
  .r-parecer{border-left:3px solid #b08a4e;padding:2mm 5mm;background:#faf7f0}.r-pia h3{font-size:11pt;margin:4mm 0 1.5mm;color:#13203f}.r-pia p,.r-pia li{text-align:justify}.r-pia ol,.r-pia ul{margin:1mm 0 2mm 6mm}
  .sign{margin:18mm auto 0;width:80mm;text-align:center;display:flex;flex-direction:column;gap:.6mm;page-break-inside:avoid}.sign .line{border-top:1px solid #1d2433;margin-bottom:2mm}.sign span{color:#6b6f7b;font-size:8.5pt}
  footer{position:fixed;bottom:-16mm;left:0;right:0;text-align:center;font:7.5pt Arial,sans-serif;color:#8a8e98}footer .f-leg{font-size:6.6pt;line-height:1.3;color:#6b6f7b;border-top:1px solid #e7e0d2;padding-top:1mm;margin-bottom:.8mm;text-align:left}
  .r-leg{font:7pt Arial,sans-serif;color:#6b6f7b;margin:-2mm 0 4mm;line-height:1.35}.ins-l{font-size:8pt;color:#4a4f5c;margin:.6mm 0 1.6mm;padding-left:5mm;list-style:circle}.ins-l li{margin:.2mm 0}.r-t th,.r-t td{overflow-wrap:break-word;word-break:normal}.r-t.cmp{table-layout:fixed}.r-t.cmp th:nth-child(1){width:9%}.r-t.cmp th:nth-child(2){width:15%}.r-t.cmp th:nth-child(3){width:12%}.r-t.cmp th:nth-child(4){width:11%}.r-t.cmp th:nth-child(5){width:11%}.r-t.cmp th:nth-child(6){width:10%}.r-t.cmp th:nth-child(7){width:6%}.r-t.cmp th:nth-child(8){width:17%}.cmp th:nth-child(9){width:9%}.cmp td{font-size:7pt;line-height:1.3}.cmp td .nw{white-space:nowrap}.cmp td small{font-size:6.3pt}.r-t.cmp{table-layout:fixed;width:100%}.r-t.cmp th{font-size:6.5pt;line-height:1.2;vertical-align:bottom;hyphens:none;word-break:normal}.r-t.cmp td,.r-t.cmp th{padding:1.4mm 1.2mm}.nw{white-space:nowrap}
  @media screen{body{background:#e9e6df}.cover,main{background:#fff;max-width:210mm;margin:8mm auto;padding:16mm;box-shadow:0 2px 14px rgba(0,0,0,.08)}.cover{height:auto;min-height:250mm}footer{position:static;padding:4mm 0 10mm}}`
};
/* =====================================================================
   PORTAL DO CLIENTE — acesso próprio e restrito
   ===================================================================== */
const Portal = {
  st: { tab: 'processos', proc: null },
  shell() {
    const u = Session.user;
    document.getElementById('root').innerHTML = `<div class="portal" id="portal"></div>`;
    window.onhashchange = null;
    Portal.acesso();
    Portal._n = Portal.ctxs().length;
    Portal.render();
    const k = Portal.ctx(), cs = Portal.ctxs(); if (k) ConnSplash.show(k.e || null, k.c?.nome || Session.user.nome); else if (cs.length > 1) ConnSplash.multi(cs.map(x => x.e || { razao: x.c?.nome || '' }));
  },
  /* ---- usuário com acesso a mais de uma empresa: escolhe em qual vai trabalhar ---- */
  // empresas liberadas: as da sessão + as que o servidor enviou (o servidor já filtra pelo acesso atual; assim um acesso novo aparece sem precisar sair e entrar)
  cids() {
    const ids = String(Session.user?.clienteId || '').split(/[,;\s]+/).filter(String).map(x => x.split(':')[0]);
    if (Session.user?.papel === 'cliente') DB.all('clientes').forEach(c => { if (!ids.includes(c.id)) ids.push(c.id); });
    return ids;
  },
  ctxs() {
    const out = [];
    Portal.cids().forEach(id => {
      const emps = DB.where('empresas', e => e.clienteId === id).sort((a, b) => (a.fantasia || a.razao).localeCompare(b.fantasia || b.razao));
      emps.forEach(e => out.push({ key: 'e:' + e.id, cid: id, e }));
      if (!emps.length) { const c = DB.get('clientes', id); if (c) out.push({ key: 'c:' + id, cid: id, c }); }
    });
    return out;
  },
  ctx() {
    const cs = Portal.ctxs(); if (cs.length === 1) return cs[0];
    let k = ''; try { k = sessionStorage.getItem('af-ctx') || ''; } catch (_) {}
    return cs.find(x => x.key === k) || null;
  },
  escolher(key) {
    try { sessionStorage.setItem('af-ctx', key); } catch (_) {}
    const k = Portal.ctx(); Portal.st = { tab: k?.e ? Perfis.abas(Perfis.de(k.e))[0][0] : 'processos', proc: null }; Remessa.pst = {};
    scrollTo(0, 0); Portal.render(); if (k) ConnSplash.show(k.e || null, k.c?.nome || Session.user.nome);
  },
  trocar() { try { sessionStorage.removeItem('af-ctx'); } catch (_) {} Portal.st = { tab: 'processos', proc: null }; Portal.render(); scrollTo(0, 0); },
  picker(root) {
    const cs = Portal.ctxs(), u = Session.user, pe = u.pessoa || {}, esc0 = escritorio();
    root.innerHTML = `<header class="p-top"><img src="${BRAND.logoDark}" alt="Amorim Firmo" class="p-logo"><div class="p-brand"><b>${esc(esc0.nome || 'Amorim Firmo')}</b><span class="caption dark">${BRAND.caption}</span></div><span class="sp"></span><button class="btn ghost sm" id="pkOut">${icon('logout')} Sair</button></header>
      <div class="p-hero"><span class="eyebrow">Área do cliente</span><h1>Olá${pe.nome ? ', ' + esc(pe.nome.split(' ')[0]) : ''}!</h1><p>Seu acesso está liberado para ${cs.length} empresas. Escolha em qual você vai trabalhar agora — dá para trocar depois pelo menu.</p></div>
      <main class="p-main"><div class="emp-cards pk-cards">${cs.map(k => { const e = k.e;
        if (!e) return `<button class="emp-card pk" data-ctx="${k.key}"><div class="pk-logo"><span>${esc((k.c.nome || '?').slice(0, 2).toUpperCase())}</span></div><b>${esc(k.c.nome)}</b><small class="muted">Meus processos</small></button>`;
        const comp = Remessa.compPadrao(), r = Remessa.get(e.id, comp), ab = empRecs('achados', e.id).filter(achadoAberto).length, nc = empRecs('contratos', e.id).length;
        return `<button class="emp-card pk" data-ctx="${k.key}"><div class="pk-logo">${e.logo ? `<img src="${esc(e.logo)}" alt="">` : `<span>${esc(e.sigla || (e.fantasia || e.razao).slice(0, 2).toUpperCase())}</span>`}</div><b>${esc(e.fantasia || e.razao)}</b><em class="pf-tag ${Perfis.real(e)}">${esc(Perfis.CURTO[Perfis.real(e)])}</em><small class="muted">${e.cnpj ? 'CNPJ ' + esc(fmtDoc(e.cnpj)) : esc(e.razao || '')}</small>
          <div class="pk-meta"><span>${nc} contrato(s)</span><span>${ab} ação(ões) em aberto</span></div>${Perfis.de(e) === 'dir' ? '' : `<div class="pk-rm">Remessa ${fmtComp(comp)}: ${Remessa.pill(r || { status: 'aberta' })}</div>`}</button>`; }).join('')}</div></main>
      <footer class="p-foot">Acesso exclusivo e confidencial · ${esc(esc0.nome || 'Amorim Firmo')}<br><span class="dev-cred">${devIco(13)} Tecnologia ${DEV.nome} ©</span></footer>`;
    $$('[data-ctx]', root).forEach(b => b.onclick = () => Portal.escolher(b.dataset.ctx));
    $('#pkOut', root).onclick = () => App.logout();
  },
  render() {
    const root = $('#portal'), cs = Portal.ctxs(), k = Portal.ctx();
    if (!k && cs.length > 1) return Portal.picker(root);
    const x = k || cs[0];
    if (x?.e) Remessa.pst = { ...(Remessa.pst || {}), emp: x.e.id };
    Portal.draw(root, x ? x.cid : Portal.cids()[0], false);
  },
  preview(clienteId, procId) {
    const ov = document.createElement('div'); ov.className = 'portal-preview';
    ov.innerHTML = `<div class="pv-bar">${icon('eye')} <span>Pré-visualização do portal</span><span class="sp"></span><label class="pv-pf">Ver como <select id="pvPf"><option value="func">Funcionário</option><option value="ger" selected>Gerente</option><option value="dir">Diretoria</option></select></label><button class="btn ghost light sm" id="pvClose">${icon('x')} Fechar</button></div><div class="portal" id="pvBody"></div>`;
    document.body.appendChild(ov); document.body.classList.add('noscroll');
    $('#pvClose').onclick = () => { ov.remove(); document.body.classList.remove('noscroll'); };
    Portal.prevPerfil = 'ger'; Portal.st = { tab: 'processos', proc: procId || null };
    Portal.draw($('#pvBody'), clienteId, true);
    $('#pvPf').onchange = ev => { Portal.prevPerfil = ev.target.value; Portal.st = { tab: Perfis.abas(ev.target.value)[0][0], proc: null }; Portal.draw($('#pvBody'), clienteId, true); };
  },
  ini: n => `<span class="p-ava">${esc(((n || '?').split(/\s+/).filter(w => w.length > 2).map(w => w[0]).slice(0, 2).join('') || (n || '?')[0]).toUpperCase())}</span>`,
  /** painel lateral do usuário do portal */
  menu(root, o) {
    const u = o.preview ? { email: o.cli.email || '' } : Session.user, st = Portal.st, pe = Portal.pessoa(o.preview, o.cli), ac = (!o.preview && Session.user.acesso) || { em: new Date().toISOString(), local: Portal.localFuso() };
    const e0 = o.emps[0];
    const rm = o.emps.map(e => { const comp = Remessa.compPadrao(), r = Remessa.get(e.id, comp); return { e, comp, r, pz: Remessa.prazo(e, comp) }; });
    const ov = document.createElement('div'); ov.className = 'p-drawer-ov';
    ov.innerHTML = `<aside class="p-drawer" role="dialog" aria-label="Meu menu">
      <div class="pd-h"><div class="pd-emp">${e0?.logo ? `<img src="${esc(e0.logo)}" alt="">` : `<span class="pd-emp-i">${esc(e0?.sigla || (e0?.fantasia || e0?.razao || o.cli.nome || '?').slice(0, 2))}</span>`}<div><b>${esc(e0 ? e0.fantasia || e0.razao : o.cli.nome || '')}</b><small>${e0?.cnpj ? 'CNPJ ' + esc(fmtDoc(e0.cnpj)) : ''}</small>${e0 ? `<em class="pf-tag ${Perfis.de(e0, o.preview)}">${esc(Perfis.CURTO[Perfis.de(e0, o.preview)])}</em>` : ''}</div></div><button class="icon-btn" data-x aria-label="Fechar">${icon('x')}</button></div>
      <div class="pd-user">${Portal.ini(pe.nome || u.email)}<div><b>${pe.nome ? esc(pe.nome) : '<button class="link small" data-perfil2>Complete seu perfil</button>'}</b>${pe.cargo ? `<small>${esc(pe.cargo)}</small>` : ''}<small>${esc(u.email || '')}</small><small class="pd-acc">${icon('clock')} ${esc(ac.local ? ac.local + ' · ' : '')}${fmtDate(ac.em)} às ${new Date(ac.em).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</small></div></div>
      <nav class="pd-nav">${o.tabs.map(([k, l]) => `<button data-go="${k}" class="${st.tab === k ? 'on' : ''}">${icon(Perfis.ICON[k] || 'file')}<span>${l}</span>${k === 'remessa' && rm[0] ? `<em class="pill ${Remessa.ST[rm[0].r?.status || 'aberta'][1]}">${rm[0].r?.status && rm[0].r.status !== 'aberta' ? Remessa.ST[rm[0].r.status][0].split(' ·')[0] : 'até ' + fmtDate(rm[0].pz).slice(0, 5)}</em>` : ''}</button>`).join('')}
</nav>
      ${!o.preview && Portal.ctxs().length > 1 ? `<nav class="pd-nav"><button data-trocar>${icon('building')}<span>Trocar de empresa</span><em class="pill muted">${Portal.ctxs().length}</em></button></nav>` : ''}
      ${!o.preview && e0 && Perfis.possiveis(e0).length > 1 ? `<div class="pd-sec">Atuar como</div><div class="pd-pf">${Perfis.possiveis(e0).map(k => `<button data-atuar="${k}" class="${Perfis.de(e0) === k ? 'on' : ''}">${esc(Perfis.CURTO[k])}${k === Perfis.real(e0) ? ' <small>(seu perfil)</small>' : ''}</button>`).join('')}</div>` : ''}
      <div class="pd-sec">Minha conta</div>
      <nav class="pd-nav"><button data-perfil>${icon('user')}<span>Meus dados</span></button><button data-senha>${icon('key')}<span>${o.preview || Session.user?.temSenha !== false ? 'Alterar senha' : 'Criar senha'}</span></button>
        ${window.__afInstall ? `<button data-inst>${icon('download')}<span>Instalar o app no celular</span></button>` : /iphone|ipad/i.test(navigator.userAgent) ? `<div class="pd-hint">${icon('download')} Para instalar: toque em <b>Compartilhar</b> › <b>Adicionar à Tela de Início</b>.</div>` : ''}</nav>
      <div class="pd-sec">Escritório</div>
      <div class="pd-fale">${o.wa ? `<a class="btn ghost sm" href="https://wa.me/55${o.wa}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp</a>` : ''}${o.esc0.email ? `<a class="btn ghost sm" href="mailto:${esc(o.esc0.email)}">${icon('mail')} E-mail</a>` : ''}</div>
      <div class="pd-foot">${o.preview ? '<small class="muted">Pré-visualização: perfil, senha e sair ficam disponíveis só para o cliente.</small>' : `<button class="btn ghost block" data-sair>${icon('logout')} Sair</button>`}<small class="muted">Versão ${esc(APP_VERSAO)}</small></div>
    </aside>`;
    (o.preview ? root.closest('.portal-preview') || document.body : document.body).appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('on'));
    const fechar = () => { ov.classList.remove('on'); setTimeout(() => ov.remove(), 250); };
    let noFundo = false; ov.onmousedown = ev => { noFundo = ev.target === ov; };
    ov.onclick = ev => { if ((ev.target === ov && noFundo) || ev.target.closest('[data-x]')) fechar(); };
    $$('[data-go]', ov).forEach(b => b.onclick = () => { st.tab = b.dataset.go; st.proc = null; fechar(); o.redraw(); scrollTo(0, 0); });
    $('[data-relat]', ov)?.addEventListener('click', () => { fechar(); Report.open(o.emps[0], { titulo: 'Relatório de Auditoria Contratual', secs: new Set(Report.SECOES.map(s => s[0])), resp: o.esc0.advogado, oab: o.esc0.oab, conf: true }); });
    $('[data-sair]', ov)?.addEventListener('click', () => { ov.remove(); App.logout(); });
    $('[data-trocar]', ov)?.addEventListener('click', () => { ov.remove(); Portal.trocar(); });
    $$('[data-atuar]', ov).forEach(b => b.onclick = () => { ov.remove(); Perfis.atuarComo(e0, b.dataset.atuar); });
    $('[data-inst]', ov)?.addEventListener('click', async () => { const p = window.__afInstall; window.__afInstall = null; fechar(); try { p.prompt(); await p.userChoice; } catch (_) {} });
    const soCliente = () => { UI.toast('Disponível só para o cliente (fora da pré-visualização).', 'warn'); return o.preview; };
    $$('[data-perfil],[data-perfil2]', ov).forEach(b => b.onclick = () => { if (soCliente()) return; fechar(); Portal.perfil(o.redraw); });
    $('[data-senha]', ov).onclick = () => { if (soCliente()) return; fechar(); Portal.senha(); };
  },
  /** dados pessoais do usuário (funcionário da empresa) — não confundir com o cadastro da empresa */
  pessoa: (preview, cli) => preview ? {} : (Session.user?.pessoa || {}),
  localFuso: () => '', // a cidade vem da consulta por IP; o fuso horário não diz a cidade com segurança
  /** registra o acesso (data/hora e cidade aproximada) ao abrir o portal */
  async acesso() {
    try { if (sessionStorage.getItem('af-acc')) return; sessionStorage.setItem('af-acc', '1'); } catch (_) {}
    Session.user = { ...Session.user, acesso: { em: new Date().toISOString(), local: Portal.localFuso() } }; Session.save();
    try { const ct = new AbortController(), t = setTimeout(() => ct.abort(), 4000), j = await (await fetch('https://ipapi.co/json/', { signal: ct.signal })).json(); clearTimeout(t);
      if (j.city) { Session.user.acesso.local = j.city + (j.region_code ? '/' + j.region_code : ''); Session.save(); } } catch (_) {}
  },
  perfil(redraw) {
    const u = Session.user, pe = u.pessoa || {};
    const m = UI.modal({ title: 'Meus dados', sub: 'Seus dados pessoais — o cadastro da empresa é mantido pelo escritório.', body: `<form class="grid-form" id="pfF">
      <div class="fld full"><label>Nome completo</label><input name="nome" value="${esc(pe.nome || '')}" required autocomplete="name"></div>
      <div class="fld"><label>Cargo / função na empresa</label><input name="cargo" value="${esc(pe.cargo || '')}" placeholder="Ex.: Gerente financeiro"></div>
      <div class="fld"><label>Telefone / WhatsApp</label><input name="tel" inputmode="tel" autocomplete="tel" value="${esc(pe.telefone || u.telefone || '')}" placeholder="(81) 99999-9999"></div>
      <div class="fld full"><label>Endereço</label><input name="end" autocomplete="street-address" value="${esc(pe.endereco || '')}" placeholder="Rua, número, bairro, cidade/UF"></div>
      <div class="fld full"><label>E-mail de acesso</label><input value="${esc(u.email)}" disabled><small class="muted">Para trocar o e-mail, fale com o escritório.</small></div></form>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="pfOk">${icon('check')} Salvar</button>` });
    $('#pfOk', m).onclick = async () => { const f = $('#pfF', m), b = $('#pfOk', m); if (!f.nome.value.trim()) return UI.toast('Informe seu nome completo.', 'warn'); b.disabled = true;
      try { const r = await api('perfilSalvar', { nome: f.nome.value, cargo: f.cargo.value, telefone: f.tel.value, endereco: f.end.value }); Session.user = { ...Session.user, nome: r.nome || Session.user.nome, telefone: r.telefone, pessoa: r }; Session.save(); UI.closeModal(); UI.toast('Dados salvos.', 'ok'); redraw(); } catch (e) { b.disabled = false; UI.toast(e.message, 'bad'); } };
  },
  senha() {
    const tem = Session.user?.temSenha !== false;
    const m = UI.modal({ title: tem ? 'Alterar senha' : 'Criar senha', body: `<form class="stack" id="psF">${tem ? '<div class="fld"><label>Senha atual</label><input name="a" type="password" autocomplete="current-password" required></div>' : ''}<div class="fld"><label>Nova senha</label><input name="n1" type="password" autocomplete="new-password" required></div><div class="fld"><label>Repita a nova senha</label><input name="n2" type="password" autocomplete="new-password" required></div><ul class="pw-rules"><li data-r="len">Pelo menos 8 caracteres</li><li data-r="let">Letras</li><li data-r="num">Números</li><li data-r="eq">As duas senhas iguais</li></ul><p class="note" id="psSt"></p></form>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="psOk">${icon('key')} Salvar senha</button>` });
    const f = $('#psF', m), chk = () => { const a = f.n1.value, b = f.n2.value, o = { len: a.length >= 8, let: /[A-Za-zÀ-ú]/.test(a), num: /\d/.test(a), eq: !!a && a === b }; $$('.pw-rules li', m).forEach(li => li.classList.toggle('ok', o[li.dataset.r])); return Object.values(o).every(Boolean); };
    f.n1.oninput = f.n2.oninput = chk;
    $('#psOk', m).onclick = async () => { const st = $('#psSt', m); if (!chk()) return st.textContent = 'A nova senha ainda não atende a todos os itens.';
      $('#psOk', m).disabled = true; st.textContent = 'Salvando…';
      try { await api('senhaDefinir', { atual: f.a?.value || '', senha: f.n1.value }); Session.user = { ...Session.user, temSenha: true }; Session.save(); UI.closeModal(); UI.toast('Senha alterada.', 'ok'); } catch (e) { st.textContent = e.message; $('#psOk', m).disabled = false; } };
  },
  draw(root, clienteId, preview) {
    const st = Portal.st, cli = DB.get('clientes', clienteId) || { nome: Session.user?.nome || '' };
    const esc0 = escritorio();
    const procs = DB.where('processos', p => (p.clienteIds || []).includes(clienteId));
    const kx = !preview && Portal.ctx(), emps = DB.where('empresas', e => e.clienteId === clienteId && (!kx?.e || e.id === kx.e.id));
    const dems = DB.where('demandas', d => (d.clienteIds || []).includes(clienteId));
    const vis = id => DB.where('movimentos', m => (m.processoId || m.demandaId) === id && m.visivelCliente).sort((a, b) => String(b.data).localeCompare(String(a.data)));
    const ag = DB.where('prazos', x => (procs.some(p => p.id === x.processoId) || dems.some(d => d.id === x.demandaId)) && x.visivelCliente && !x.concluido && isISO(x.data) && daysUntil(x.data) >= 0).sort((a, b) => a.data.localeCompare(b.data));
    const e0 = emps[0], pf = e0 ? Perfis.de(e0, preview) : null;
    const tabs = [...(procs.length || dems.length || !emps.length ? [['processos', procs.length && dems.length ? 'Processos e procedimentos' : dems.length ? 'Meus procedimentos' : 'Meus processos'], ['agenda', 'Agenda']] : []), ...(e0 ? Perfis.abas(pf) : []), ['contato', 'Fale com o escritório']];
    if (!tabs.some(t => t[0] === st.tab)) { st.tab = tabs[0][0]; st.proc = null; }
    const wa = onlyDigits(esc0.whatsapp);
    let body = '';
    if (st.tab === 'processos' && st.proc && DB.get('demandas', st.proc)) {
      const d = DB.get('demandas', st.proc), ms = vis(d.id);
      body = `<button class="link" data-back>${icon('chevL')} Voltar</button>
      <section class="card p-proc"><div class="proc-tags">${pill(ADM_GRUPO(d.tipo))} ${pill(d.status || 'Em preparação')}</div><h2>${esc(d.tipo || 'Procedimento administrativo')}</h2><p class="muted">${esc(d.orgao || '')}${d.numero ? ' · protocolo ' + esc(d.numero) : ''}</p>
        <dl class="dl cols"><dt>Órgão / cartório</dt><dd>${esc(d.orgao || '—')}</dd><dt>Protocolo</dt><dd>${esc(d.numero || '—')}${d.dataProtocolo ? ' em ' + esc(fmtDate(d.dataProtocolo)) : ''}</dd><dt>Advogado</dt><dd>${esc(d.responsavel || esc0.advogado || '—')}</dd><dt>Situação</dt><dd>${esc(d.status || '—')}</dd></dl></section>
      <section class="card"><header><h2>Andamento do procedimento</h2></header>${ms.length ? `<ol class="timeline client">${ms.map(m => `<li><span class="tl-dot"></span><time>${esc(fmtDate(m.data))}</time><b class="tl-t">${esc(m.titulo)}</b>${m.explicacao ? `<p class="explain">${esc(m.explicacao)}</p>` : m.descricao ? `<p>${esc(m.descricao)}</p>` : ''}</li>`).join('')}</ol>` : '<p class="muted">Ainda não há andamentos disponíveis.</p>'}</section>`;
    } else if (st.tab === 'processos' && st.proc) {
      const p = DB.get('processos', st.proc); const ms = vis(p.id);
      body = `<button class="link" data-back>${icon('chevL')} Meus processos</button>
      <section class="card p-proc"><div class="proc-tags">${pill(AREAS[p.area]?.nome || '')} ${pill(p.status || 'Ativo')} ${p.transito ? `<span class="pill tj">Transitado em julgado em ${esc(fmtDate(p.transito))}</span>` : ''}</div><h2 class="mono">${esc(fmtCNJ(p.numero))}</h2><p class="muted">${esc(p.classe || '')}${p.orgao ? ' · ' + esc(p.orgao) : ''}${p.comarca ? ' · ' + esc(p.comarca) : ''}</p>
        <dl class="dl cols"><dt>Parte contrária</dt><dd>${esc(p.parteContraria || '—')}</dd><dt>Fase</dt><dd>${esc(p.fase || '—')}</dd><dt>Advogado</dt><dd>${esc(p.responsavel || esc0.advogado || '—')}</dd><dt>Tribunal</dt><dd>${esc(p.tribunal || '—')}</dd></dl></section>
      <section class="card"><header><h2>Andamento do processo</h2></header>${ms.length ? `<ol class="timeline client">${ms.map(m => `<li><span class="tl-dot"></span><time>${esc(fmtDate(m.data))}</time><b class="tl-t">${esc(m.titulo)}</b>${m.explicacao ? `<p class="explain">${esc(m.explicacao)}</p>` : m.descricao ? `<p>${esc(DJEN.ehDecisao(m.titulo) ? DJEN.dispositivo(m.descricao).texto : m.descricao)}</p>` : ''}</li>`).join('')}</ol>` : '<p class="muted">Ainda não há movimentações disponíveis.</p>'}</section>`;
    } else if (st.tab === 'processos') {
      body = procs.length || dems.length ? `<div class="p-cards">${procs.map(p => { const m = vis(p.id)[0]; return `<button class="p-card" data-proc="${p.id}"><div class="p-card-h">${icon(AREAS[p.area]?.icon || 'scale')}<span>${esc(AREAS[p.area]?.nome || '')}</span>${pill(p.status || 'Ativo')}</div><b class="mono">${esc(fmtCNJ(p.numero))}</b><small>${esc(p.classe || '')}</small><div class="p-last">${m ? `<time>${esc(fmtDate(m.data))}</time> ${esc(m.titulo)}` : 'Sem movimentações ainda'}</div><span class="p-more">Ver andamento ${icon('chevR')}</span></button>`; }).join('')}${dems.map(d => { const m = vis(d.id)[0]; return `<button class="p-card" data-proc="${d.id}"><div class="p-card-h">${icon('stamp')}<span>${esc(ADM_GRUPO(d.tipo))}</span>${pill(d.status || 'Em preparação')}</div><b>${esc(d.tipo || 'Procedimento administrativo')}</b><small>${esc(d.orgao || '')}</small><div class="p-last">${m ? `<time>${esc(fmtDate(m.data))}</time> ${esc(m.titulo)}` : 'Sem andamentos ainda'}</div><span class="p-more">Ver andamento ${icon('chevR')}</span></button>`; }).join('')}</div>` : `<div class="empty">${icon('scale')}<p>Nenhum processo vinculado ao seu cadastro.</p></div>`;
    } else if (st.tab === 'agenda') {
      body = ag.length ? `<section class="card"><ul class="agenda-list">${ag.map(x => { const p = DB.get('processos', x.processoId); return `<li><div class="ag-date"><b>${fmtDate(x.data).slice(0, 5)}</b><small>${esc(x.hora || '')}</small></div><div class="ag-body"><span class="pill info">${esc(x.tipo)}</span> <b>${esc(x.descricao)}</b><small>${esc(x.local || '')} · ${esc(p ? fmtCNJ(p.numero) : DB.get('demandas', x.demandaId)?.tipo || '')}</small></div></li>`; }).join('')}</ul></section>` : `<div class="empty">${icon('calendar')}<p>Nenhum compromisso agendado.</p></div>`;
    } else if (st.tab === 'remessa') {
      body = '<div id="pRem"></div>';
    } else if (['contratos', 'plano', 'equipe', 'diretoria'].includes(st.tab)) {
      body = '<div id="pPf"></div>';
    } else if (st.tab === 'consultoria') {
      body = emps.map(e => { const S = Consult.stats(e), ins = Consult.insights(S); return `<section class="card"><header><h2>${icon('building')} ${esc(e.fantasia || e.razao)}</h2></header>
        <div class="kpis sm">${kpi('Contratos vigentes', `${S.at.length}/${S.cs.length}`)}${kpi('Completude documental', fmtPct(S.compl))}${kpi('Conformidade', fmtPct(S.conf))}${kpi('Ações em aberto', S.achAbertos.length)}</div>
        ${ins.length ? `<ul class="ins">${ins.map(i => `<li>${Consult.insHtml(i, true)}</li>`).join('')}</ul>` : ''}
        <h4 class="sec">Plano de ação em aberto</h4>${S.achAbertos.length ? `<div data-mxw><div class="table-wrap"><table class="mini"><thead><tr><th>Contrato</th><th>Achado</th><th>Risco</th><th>Recomendação</th><th>Prazo</th><th>Status</th></tr></thead><tbody>${mxItens(S.achAbertos.map(a => `<tr><td>${esc(a.contrato || '')}</td><td>${esc(a.achado || '')}</td><td>${pill(a.risco || '—')}</td><td>${esc(a.recomendacao || '')}</td><td>${esc(fmtDate(a.prazo))}</td><td>${pill(a.status || '')}</td></tr>`), 15)}</tbody></table></div>${mxBtn(S.achAbertos.length, 15, 'ação(ões)')}</div>` : '<p class="muted small">Nenhuma ação pendente.</p>'}
        <div class="right"><button class="btn primary" data-rep="${e.id}">${icon('printer')} Relatório completo</button></div></section>`; }).join('');
    } else {
      body = `<section class="card contact"><img src="${BRAND.logoDark}" alt="" class="about-logo"><div class="caption dark">${BRAND.caption}</div>
        <p>${esc(esc0.nome || 'Amorim Firmo')}</p>
        <div class="btn-row center">${wa ? `<a class="btn primary" href="https://wa.me/55${wa}" target="_blank" rel="noopener">${icon('whatsapp')} WhatsApp</a>` : ''}${esc0.email ? `<a class="btn ghost" href="mailto:${esc(esc0.email)}">${icon('mail')} ${esc(esc0.email)}</a>` : ''}</div>
        ${esc0.endereco ? `<p class="muted small">${esc(esc0.endereco)}</p>` : ''}</section>`;
    }
    root.innerHTML = `<header class="p-top"><button class="p-me" id="pMe" title="Meu menu"><span>${icon('menu')}</span>${Portal.ini(Portal.pessoa(preview, cli).nome || cli.nome)}</button><img src="${BRAND.logoDark}" alt="Amorim Firmo" class="p-logo"><div class="p-brand"><b>${esc(esc0.nome || 'Amorim Firmo')}</b><span class="caption dark">${BRAND.caption}</span></div><span class="sp"></span><button class="btn ghost sm p-home" id="pHome" title="${!preview && Portal.ctxs().length > 1 ? 'Voltar à escolha da empresa' : 'Voltar ao início'}">${icon('home')}<span>Início</span></button></header>
      <div class="p-hero"><span class="eyebrow">Área do cliente</span><h1>Olá${(n => n ? ', ' + esc(n.split(' ')[0]) : '')(Portal.pessoa(preview, cli).nome || (e0 ? '' : cli.nome))}!</h1><p>${e0 ? `${esc(e0.fantasia || e0.razao)} · <b>${esc(Perfis.NOMES[pf])}</b>. ${pf === 'dir' ? 'Visão estratégica da carteira de contratos.' : pf === 'ger' ? 'Contratos, plano de ação, remessa mensal e equipe.' : 'Seus contratos, pendências e a remessa mensal.'}` : `Acompanhe aqui o andamento dos seus ${procs.length && dems.length ? 'processos e procedimentos' : dems.length ? 'procedimentos' : 'processos'}. As informações são atualizadas pelo escritório.`}</p></div>
      ${!preview && e0 && pf !== Perfis.real(e0) ? `<div class="pf-band">${icon('users')} Você está atuando como <b>${esc(Perfis.NOMES[pf])}</b> (seu perfil: ${esc(Perfis.NOMES[Perfis.real(e0)])}). <button class="link small" id="pfVolta">Voltar ao meu perfil</button></div>` : ''}
      <nav class="p-tabs">${tabs.map(([k, l]) => `<button class="${st.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</nav>
      <main class="p-main">${body}</main>
      <footer class="p-foot">Acesso exclusivo e confidencial · ${esc(esc0.nome || 'Amorim Firmo')}<br><span class="dev-cred">${devIco(13)} Tecnologia ${DEV.nome} ©</span></footer>`;
    const redraw = () => Portal.draw(root, clienteId, preview);
    $$('[data-tab]', root).forEach(b => b.onclick = () => { st.tab = b.dataset.tab; st.proc = null; redraw(); });
    $$('[data-proc]', root).forEach(b => b.onclick = () => { st.proc = b.dataset.proc; redraw(); root.scrollTop = 0; scrollTo(0, 0); });
    $$('[data-back]', root).forEach(b => b.onclick = () => { st.proc = null; redraw(); });
    $$('[data-rep]', root).forEach(b => b.onclick = () => Report.open(DB.get('empresas', b.dataset.rep), { titulo: 'Relatório de Auditoria Contratual', secs: new Set(Report.SECOES.map(s => s[0])), resp: esc0.advogado, oab: esc0.oab, conf: true }));
    // Início: quem tem várias empresas volta aos cartões de escolha; quem tem uma só volta à primeira aba do seu perfil
    $('#pHome', root).onclick = () => { if (!preview && Portal.ctxs().length > 1) return Portal.trocar(); st.tab = tabs[0][0]; st.proc = null; redraw(); scrollTo(0, 0); };
    $('#pMe', root).onclick = () => Portal.menu(root, { cli, emps, procs, tabs, preview, redraw, wa, esc0 });
    $('#pfVolta', root)?.addEventListener('click', () => Perfis.atuarComo(e0, Perfis.real(e0)));
    if ($('#pRem', root)) Remessa.portal($('#pRem', root), emps, redraw);
    const pp = $('#pPf', root);
    if (pp) { if (st.tab === 'contratos') Perfis.contratos(pp, e0); else if (st.tab === 'plano') Perfis.plano(pp, e0, pf, preview, redraw); else if (st.tab === 'equipe') Perfis.equipe(pp, e0, preview); else if (st.tab === 'diretoria') Diretoria.render(pp, e0); }
  }
};

/* ---------------- INÍCIO (após a splash) ---------------- */
window.addEventListener('DOMContentLoaded', async () => {
  if (window.__afPopup) return; // janela de retorno do login do Google
  const splash = document.getElementById('splash'); const t0 = performance.now();
  if (!dominioOk()) { // cópia publicada fora dos endereços autorizados
    splash?.remove(); document.body.className = 'blocked';
    document.getElementById('root').innerHTML = `<div class="dom-lock"><div class="dl-card"><img src="brasao.png" alt="" class="dl-logo"><h1>Aplicativo protegido</h1><p>Este endereço (<b>${esc(location.hostname)}</b>) não está autorizado a executar o aplicativo do escritório Amorim Firmo.</p><p class="muted">Cópia, reprodução ou distribuição não autorizada é proibida (Lei 9.609/1998 e Lei 9.610/1998).</p><p class="dl-dev">${devIco(16)} © ${new Date().getFullYear()} ${DEV.nome} · <a href="mailto:${DEV.email}">${DEV.email}</a> · <a href="https://wa.me/${DEV.wa}" target="_blank" rel="noopener">${DEV.tel}</a></p></div></div>`;
    return;
  }
  try { await App.start(); } catch (e) { console.error(e); App.loginScreen(); }
  const wait = Math.max(0, 2300 - (performance.now() - t0));
  setTimeout(() => { splash?.classList.add('out'); setTimeout(() => splash?.remove(), 900); }, wait);
});
/* =====================================================================
   JUNTAR DOCUMENTOS — arraste a pasta com contratos, aditivos e planilha;
   o app guarda no Drive, lê com IA, liga ao contrato certo e preenche.
   ===================================================================== */
const Docs = {
  fila: [],
  STOP: new Set(['contrato', 'contratos', 'de', 'da', 'do', 'das', 'dos', 'e', 'n', 'no', 'na', 'ct', 'pdf', 'termo', 'aditivo', 'aditivos', 'copia', 'final', 'assinado', 'scan', 'digitalizado', '1', '2', '3']),
  ABREV: { gab: 'gabinete', sec: 'secretaria', adm: 'administracao', pg: 'procuradoria geral', proc: 'procuradoria', fin: 'financas', com: 'comunicacao', agr: 'agricultura', pol: 'politica', ab: 'abastecimento', tur: 'turismo', saude: 'saude', educ: 'educacao', seduc: 'educacao' },

  lote: 0,
  open(e) {
    Docs.fila = []; Docs.lote++; Docs._ini = 0; Docs.filtro = 'todos'; // uma nova juntada encerra a conferência que tenha ficado pendente
    const m = UI.modal({
      title: e ? 'Juntar documentos' : 'Nova empresa a partir dos documentos', sub: e ? esc(e.fantasia || e.razao) : 'Arraste os contratos e a planilha: o app identifica a empresa contratada, busca o CNPJ na Receita e cadastra tudo', wide: true,
      body: `<div class="drop" id="drop">${icon('upload')}<b>Arraste aqui a pasta ou os arquivos</b><span>Contratos, termos aditivos, termos de referência (PDF), a planilha de auditoria (.xlsx) ou um .zip com tudo</span>
        <div class="btn-row center"><label class="btn ghost sm">Escolher arquivos<input type="file" multiple hidden id="dFiles" accept=".pdf,.xlsx,.zip,.png,.jpg,.jpeg"></label><label class="btn ghost sm">Escolher pasta<input type="file" hidden id="dDir" webkitdirectory multiple></label></div></div>
        <p class="muted small" id="dRar">Arquivos .rar não podem ser lidos pelo navegador: descompacte antes (no Windows: botão direito › Extrair tudo) e arraste a pasta.</p>
        <div id="dList"></div>
        ${e ? `<div class="dg-box"><b>Esses documentos são:</b>
          <label class="dg-op"><input type="radio" name="dTipo" value="esp" checked> <span><b>De contratos específicos</b> <small class="muted">contrato, aditivo, apostilamento, OS… — o app identifica o contrato de cada arquivo</small></span></label>
          <label class="dg-op"><input type="radio" name="dTipo" value="geral"> <span><b>Gerais, valem para vários contratos</b> <small class="muted">CCT, tabela/planilha de repactuação, ata de registro de preços, edital, decreto, ofício-circular…</small></span></label>
          <div id="dGeral" hidden><p class="muted small">Abrangência — depois da leitura, o app mostra os contratos que ficarão vinculados, para você conferir:</p>${DocGeral.cfgHtml(e, { modo: 'ia' })}</div></div>` : ''}
        <div class="dopts">
          <label class="switch"><input type="checkbox" id="dDrive" ${Escritorio.conectado ? 'checked' : 'disabled'}><span></span>Guardar os arquivos no Google Drive do escritório${Escritorio.st?.conta ? ' (' + esc(Escritorio.st.conta) + ')' : ''}</label>
          <label class="switch"><input type="checkbox" id="dIA" ${Escritorio.conectado && Escritorio.st.ia ? 'checked' : 'disabled'}><span></span>Ler o conteúdo dos PDFs com IA (chave do escritório) e sugerir o preenchimento</label>
          ${!Session.remote ? '<p class="muted small">No modo local, o app só cadastra os documentos e os liga aos contratos.</p>' : !Escritorio.conectado ? '<p class="muted small">Conecte a conta do escritório (Gestão do App › Sistema) para guardar no Drive e ler com IA.</p>' : !Escritorio.st.ia ? '<p class="muted small">Para a leitura por IA, cadastre a chave do Gemini do escritório em Gestão do App › Sistema.</p>' : ''}
        </div>`,
      foot: `<span class="muted small" id="dCount"></span><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="dGo" disabled>${icon('sparkle')} Processar</button>`
    });
    const add = async files => {
      for (const f of files) {
        const ext = (f.name.split('.').pop() || '').toLowerCase();
        if (ext === 'zip') { try { for (const z of await XLSX.unzip(await f.arrayBuffer())) { const nm = z.name.split('/').pop(); const ex = nm.split('.').pop().toLowerCase(); if (['pdf', 'xlsx', 'png', 'jpg', 'jpeg'].includes(ex) && !nm.startsWith('.')) Docs.fila.push({ file: new File([z.data], nm, { type: ex === 'pdf' ? 'application/pdf' : ex === 'xlsx' ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' : 'image/' + (ex === 'jpg' ? 'jpeg' : ex) }), path: z.name, st: 'na fila' }); } } catch (err) { UI.toast('Não consegui abrir ' + f.name + ': ' + err.message, 'bad'); } continue; }
        if (ext === 'rar') { UI.toast(`${f.name}: descompacte o .rar antes de enviar.`, 'warn', 6000); continue; }
        if (!['pdf', 'xlsx', 'png', 'jpg', 'jpeg'].includes(ext) || f.name.startsWith('.') || f.name.startsWith('~$')) continue;
        if (Docs.fila.some(x => x.file.name === f.name && x.file.size === f.size)) continue;
        Docs.fila.push({ file: f, path: f.webkitRelativePath || f.name, st: 'na fila' });
      }
      Docs.drawList();
    };
    const walk = (entry, out) => new Promise(res => {
      if (entry.isFile) entry.file(f => { out.push(f); res(); }, res);
      else if (entry.isDirectory) { const rd = entry.createReader(); const all = []; const next = () => rd.readEntries(async es => { if (!es.length) { for (const x of all) await walk(x, out); res(); } else { all.push(...es); next(); } }, res); next(); }
      else res();
    });
    const dz = $('#drop', m);
    ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e2 => { e2.preventDefault(); dz.classList.add('over'); }));
    dz.addEventListener('dragleave', () => dz.classList.remove('over'));
    dz.addEventListener('drop', async e2 => {
      e2.preventDefault(); dz.classList.remove('over');
      const items = [...(e2.dataTransfer.items || [])].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean);
      if (items.length) { const out = []; for (const it of items) await walk(it, out); add(out); } else add([...e2.dataTransfer.files]);
    });
    $('#dFiles', m).onchange = ev => add([...ev.target.files]);
    $('#dDir', m).onchange = ev => add([...ev.target.files]);
    $$('[name="dTipo"]', m).forEach(r => r.onchange = () => { $('#dGeral', m).hidden = r.value !== 'geral' || !r.checked; });
    if (e) DocGeral.bindCfg(m);
    $('#dGo', m).onclick = () => Docs.processar(e, { drive: $('#dDrive', m).checked, ia: $('#dIA', m).checked, geral: e && $('[name="dTipo"]:checked', m)?.value === 'geral' ? DocGeral.lerCfg(m) : null });
  },
  drawList() {
    const L = $('#dList'); if (!L) return;
    const kb = n => n > 1048576 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
    const F = Docs.filtro || 'todos', ve = x => F === 'todos' || Docs.estado(x) === F;
    L.innerHTML = Docs.fila.length ? `<ul class="dfiles">${Docs.fila.map((x, i) => !ve(x) ? '' : `<li class="${x.cls || ''}"${x.cls === 'busy' ? ' data-atual' : ''}>${icon(x.file.name.toLowerCase().endsWith('.xlsx') ? 'list' : 'file')}<div><b>${esc(x.file.name)}</b><small>${kb(x.file.size)}${x.match ? ' · ' + esc(x.match) : ''}</small></div><span class="dst">${x.cls === 'busy' ? icon('sync', 'spin') : x.cls === 'ok' ? icon('check') : x.cls === 'err' ? icon('alert') : ''} ${esc(x.st)}</span>${x.cls || Docs._ini ? '' : `<button class="icon-btn sm" data-rmf="${i}">${icon('x')}</button>`}</li>`).join('')}</ul>` : '';
    $$('[data-rmf]', L).forEach(b => b.onclick = () => { Docs.fila.splice(+b.dataset.rmf, 1); Docs.drawList(); });
    if (Docs._ini) { Docs.prog(); if (F === 'todos') { const at = $('[data-atual]', L), ul = $('.dfiles', L); if (at && ul) ul.scrollTop = at.offsetTop - ul.offsetTop - 60; } }
    const n = Docs.fila.length; $('#dCount') && ($('#dCount').textContent = n ? `${n} arquivo(s)` : '');
    $('#dGo') && ($('#dGo').disabled = !n);
  },
  /** situação de um arquivo na fila: lido | meio (guardado, IA pendente) | erro | agora | espera */
  estado(x) { return x.cls === 'busy' ? 'agora' : x.k || (x.cls === 'ok' ? 'lido' : x.cls === 'err' ? 'erro' : x.cls ? 'lido' : 'espera'); },
  /** painel de progresso da juntada (topo da janela) e percentual na aba do navegador */
  prog() {
    const L = $('#dList'); if (!L) return;
    let P = $('#dProg'); if (!P) { L.insertAdjacentHTML('beforebegin', '<div class="dprog" id="dProg"></div>'); P = $('#dProg'); }
    const n = Docs.fila.length, c = { lido: 0, meio: 0, erro: 0, agora: 0, espera: 0 }; Docs.fila.forEach(x => c[Docs.estado(x)]++);
    const feitos = c.lido + c.meio + c.erro, pct = n ? Math.floor(feitos / n * 100) : 0, fim = feitos === n;
    const ms = feitos ? (Date.now() - Docs._ini) / feitos * (n - feitos) : 0, m = Math.round(ms / 60000);
    const resta = !feitos || fim ? '' : m < 1 ? 'menos de 1 min restante' : m < 60 ? `≈ ${m} min restantes` : `≈ ${Math.floor(m / 60)} h ${m % 60} min restantes`;
    const atual = Docs.fila.find(x => x.cls === 'busy'), F = Docs.filtro || 'todos', w = k => (c[k] / (n || 1) * 100).toFixed(2) + '%', N = v => v.toLocaleString('pt-BR');
    const chip = (k, rot, cor, v) => `<button type="button" class="dp-chip${F === k ? ' on' : ''}" data-dpf="${k}">${cor ? `<i style="background:${cor}"></i>` : ''}${rot} ${N(v)}</button>`;
    P.innerHTML = `<div class="dp-t"><b>${fim ? `Concluído: ${N(n)} arquivo(s)` : `Processando ${N(Math.min(feitos + 1, n))} de ${N(n)} arquivo(s) — ${pct}%`}</b><span class="muted small">iniciado às ${new Date(Docs._ini).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}${resta ? ' · ' + resta : ''}</span></div>
      <div class="dp-bar"><i style="width:${w('lido')};background:var(--good,#1f8a4c)"></i><i style="width:${w('meio')};background:#c9a227"></i><i style="width:${w('erro')};background:#b4233c"></i></div>
      <div class="dp-cnt">${chip('todos', 'Todos', '', n)}${chip('lido', 'Guardados e lidos', '#1f8a4c', c.lido)}${chip('meio', 'Só guardados (IA pendente)', '#c9a227', c.meio)}${chip('erro', 'Com erro', '#b4233c', c.erro)}${chip('espera', 'Aguardando', '#9aa3ad', c.espera + c.agora)}</div>
      ${atual ? `<div class="dp-now">Agora: <b>${esc(atual.file.name)}</b> — ${esc(atual.st || '')}</div>` : ''}`;
    $$('[data-dpf]', P).forEach(b => b.onclick = () => { Docs.filtro = b.dataset.dpf === 'espera' ? 'espera' : b.dataset.dpf; Docs.drawList(); });
    document.title = fim ? Docs._tit : `(${pct}%) Lendo documentos — ${Docs._tit}`;
  },
  b64(file) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = () => rej(r.error); r.readAsDataURL(file); }); },

  aviso(e, r, cod) {
    const n = Docs.numDoc(r.nome, r.ia), c = cod && empRecs('contratos', e.id).find(x => x.codigo === cod); if (!n || !c) return '';
    const ns = [...Docs.numsDe(c)].filter(x => x !== n);
    return Docs.numsDe(c).size && !Docs.numsDe(c).has(n) && !/aditivo|apostil/i.test(r.ia?.tipo || r.nome) ? `${icon('alert')} Atenção: este documento é do contrato nº ${esc(n)}, mas ${esc(cod)} é o contrato nº ${esc(ns.join(', '))}. Confira — o certo pode ser “Criar novo contrato”.` : '';
  },
  /* ---------- casar arquivo ↔ contrato ---------- */
  tokens(s) {
    return norm(String(s || '').replace(/\.[a-z0-9]+$/i, '').replace(/\(\d+\)/g, ' ').replace(/[_\-–.,;/°º]+/g, ' ')).split(' ').filter(t => t && !Docs.STOP.has(t)).flatMap(t => (Docs.ABREV[t] || t).split(' '));
  },
  /** números de contrato (forma "45/2026") já ligados a um contrato: cadastro, auditoria e PDFs do próprio contrato */
  numsDe(c) {
    const s = new Set(), add = t => { const n = Consult.numCt(t); n && s.add(n); };
    add(c.numero); add(c.auditoria?.identificacao?.numeroContrato);
    empRecs('documentos', c.empresaId).filter(d => d.contrato === c.codigo && /contrato/i.test(d.tipo || '') && !/aditivo|apostil|minuta|anu[eê]ncia|ata/i.test(d.tipo || '')).forEach(d => add(d.numero || d.arquivo));
    return s;
  },
  /** número do contrato que o documento cita (lido pela IA ou no nome do arquivo) */
  numDoc: (nome, ia) => Consult.numCt(ia?.numeroContrato) || Consult.numCt(nome),
  match(e, nome, ia) {
    const cs = empRecs('contratos', e.id); if (!cs.length) return null;
    // 0) o número do contrato manda: se o documento cita um número, só pode ir para o contrato com esse número
    const n = Docs.numDoc(nome, ia), conflita = c => n && Docs.numsDe(c).size && !Docs.numsDe(c).has(n);
    if (n) { const c = cs.find(x => Docs.numsDe(x).has(n)); if (c) return { c, por: 'número do contrato (' + n + ')' }; }
    const base = norm(nome.replace(/\(\d+\)/g, '').replace(/\.[a-z0-9]+$/i, ''));
    // 1) nome do arquivo citado nas evidências/inventário
    for (const coll of ['documentos', 'aditivos', 'maoDeObra', 'obrigacoes']) {
      const hit = empRecs(coll, e.id).find(r => r.contrato && [r.arquivo, r.nome, r.evidencia, r.caminho].some(v => v && norm(String(v).replace(/\(\d+\)/g, '')).includes(base)));
      if (hit) { const c = cs.find(x => x.codigo === hit.contrato); if (c && !conflita(c)) return { c, por: 'nome do arquivo citado na planilha' }; }
    }
    // 2) número do contrato em outro formato (ex.: 633_2025)
    const nums = [ia?.numeroContrato, ...(nome.match(/\d{2,5}[_\/.-]\d{4}/g) || [])].filter(Boolean).map(v => onlyDigits(v));
    for (const d of nums) { const c = cs.find(x => x.numero && onlyDigits(x.numero) === d); if (c) return { c, por: 'número do contrato' }; }
    // 3) semelhança entre nome/unidade e o cadastro
    const ft = new Set([...Docs.tokens(nome), ...Docs.tokens(ia?.unidade)]);
    let best = null, bs = 0;
    // semelhança só vale para contrato ainda sem número; nunca junta um contrato de nº X a um contrato de nº Y
    cs.filter(c => !conflita(c)).forEach(c => {
      const txt = [c.unidade, c.grupo, c.tomador].join(' '), ct = Docs.tokens(txt);
      const acr = norm(c.unidade || '').split(' ').filter(w => w.length > 2).map(w => w[0]).join('');
      let s = 0; ft.forEach(t => { if (t.length >= 2 && t === acr) s += 3; else if (ct.includes(t)) s += t.length > 3 ? 2 : 1; else if (t.length >= 3 && ct.some(w => w.startsWith(t))) s += 1.5; });
      s = s / Math.max(3, ct.length) * 3 + s * 0.2;
      if (s > bs) { bs = s; best = c; }
    });
    return bs >= 1.6 ? { c: best, por: 'semelhança de nome/unidade' } : null;
  },

  /* ---------- processamento ---------- */
  async processar(e, opt) {
    const go = $('#dGo'); go.disabled = true; go.innerHTML = icon('sync', 'spin') + ' Processando…';
    Docs._ini = Date.now(); Docs._tit = Docs._tit || document.title.replace(/^\(\d+%\) Lendo documentos — /, ''); Docs.filtro = 'todos'; Docs.fila.forEach(x => { delete x.k; }); ['#drop', '#dRar'].forEach(q => { const el = $(q); if (el) el.hidden = true; });
    $$('[data-rmf]').forEach(b => b.remove());
    const planilhas = [], res = [];
    // progresso visível para o resto do escritório (selo no canto da tela de quem estiver no app)
    const tch = 'juntada:' + (e ? e.id : '_nova') + ':' + Tarefa.disp(), tb = { empresa: e ? (e.fantasia || e.razao) : 'nova empresa', titulo: e ? 'Juntada de documentos' : 'Cadastro de empresa pelos documentos', n: Docs.fila.length, i: 0, unid: 'arquivo(s)' };
    Tarefa.api('pegar', tch, tb, true).catch(() => {});
    let ti = -1, tok = 0;
    for (const x of Docs.fila) {
      ti++; Tarefa.api('atualizar', tch, { ...tb, i: ti, ok: tok, cod: x.file.name, onde: x.file.name.toLowerCase().endsWith('.xlsx') ? 'planilha' : 'guardando no Drive e lendo com IA' }).catch(() => {});
      const set = (st, cls) => { x.st = st; x.cls = cls; Docs.drawList(); if (cls === 'ok') tok++; };
      if (x.file.name.toLowerCase().endsWith('.xlsx')) { planilhas.push(x.file); set('planilha — será importada', 'ok'); continue; }
      const r = { nome: x.file.name, path: x.path, size: x.file.size };
      try {
        if (opt.drive) {
          if (x.file.size > 30 * 1048576) throw new Error('arquivo acima de 30 MB');
          const ler = opt.ia && /pdf|image/.test(x.file.type || 'pdf');
          set(ler ? 'guardando no Drive do escritório e lendo com IA…' : 'guardando no Drive do escritório…', 'busy');
          const leitura = ler ? await PdfLeve.preparar(x.file, { inicio: 30, fim: 10 }) : null; r.leitura = leitura;
          const up = await juntarELer({ empresaKey: e ? e.id : '_classificar', empresa: e ? (e.fantasia || e.razao) : '_A classificar', nome: x.file.name, mime: x.file.type || 'application/pdf', base64: await Docs.b64(x.file), ler, leitura }, t => set(t, 'busy'));
          r.link = up.url; r.fileId = up.id; r.ia = up.ia || null; if (up.iaErro) r.iaErro = up.iaErro;
        }
        x.k = r.iaErro ? (r.link ? 'meio' : 'erro') : 'lido';
        set(r.iaErro ? (r.link ? 'guardado no Drive' : 'pronto') + ' (IA: ' + r.iaErro.slice(0, 60) + ')' : r.ia ? (r.link ? 'guardado e lido' : 'lido') : r.link ? 'guardado no Drive' : 'pronto', r.iaErro ? 'err' : 'ok');
      } catch (err) { r.erro = err.message; x.k = 'erro'; set('erro: ' + err.message, 'err'); }
      res.push(r);
    }
    Tarefa.api('soltar', tch, { ...tb, i: tb.n, ok: tok }).catch(() => {});
    Docs.prog(); Docs._ini = 0; document.title = Docs._tit || document.title;
    UI.closeModal();
    if (!e) return Docs.novaEmpresa(res, planilhas);
    if (opt.geral) res.forEach(r => r._geral = opt.geral);
    Docs.finalizar(e, res, planilhas);
  },
  async finalizar(e, res, planilhas) {
    const nao = [], lote = Docs.lote;
    for (const p of planilhas) {
      if (Docs.lote !== lote) return; // outra juntada começou: esta para aqui
      if (await Controle.importar(e, p)) { await new Promise(ok => { const t = setInterval(() => { if (!$('#modal')) { clearInterval(t); ok(); } }, 500); }); continue; } // planilha de controle de contratos
      const r = await Consult.importar(e, p, true);
      if (r === 'nao') nao.push(p.name);
      if (r === 'substituido') return; // o usuário saiu da conferência para outra tela: não reabre as próximas
    }
    if (nao.length) UI.toast(`${nao.length === 1 ? 'Planilha não reconhecida' : nao.length + ' planilhas não reconhecidas'}: ${nao.join(', ')}. O app reconhece a planilha de auditoria e os relatórios do DP (folha de pagamento, vale-alimentação, cesta básica, vale-transporte e férias).`, 'bad', 9000);
    if (res.length) Docs.revisar(e, res.filter(r => !r.erro), res.filter(r => r.erro));
    else location.hash = '#/empresa/' + e.id;
  },
  /* identifica a empresa contratada nos documentos e cadastra (com dados da Receita) */
  async novaEmpresa(res, planilhas) {
    const votos = {};
    res.forEach(r => { const c = onlyDigits(r.ia?.cnpjContratada); const k = validCNPJ(c) ? c : ''; const nm = r.ia?.contratada; if (k || nm) { const v = votos[k || norm(nm)] = votos[k || norm(nm)] || { cnpj: k, nome: nm || '', n: 0 }; v.n++; if (!v.nome && nm) v.nome = nm; } });
    for (const p of planilhas) { // planilha de auditoria: coluna "Responsável interno"
      try { const book = await XLSX.read(await p.arrayBuffer()); for (const rows of Object.values(book)) { const hi = rows.findIndex(r => (r || []).some(c => norm(c) === 'responsavel interno')); if (hi < 0) continue; const ci = rows[hi].findIndex(c => norm(c) === 'responsavel interno'); rows.slice(hi + 1).forEach(r => { const nm = r?.[ci]; if (nm && typeof nm === 'string' && nm.length > 5 && !isGap(nm)) { const v = votos[norm(nm)] = votos[norm(nm)] || { cnpj: '', nome: nm, n: 0 }; v.n++; } }); } } catch { }
    }
    const best = Object.values(votos).sort((a, b) => (b.cnpj ? 1 : 0) - (a.cnpj ? 1 : 0) || b.n - a.n)[0] || { cnpj: '', nome: '' };
    const existente = DB.all('empresas').find(x => (best.cnpj && onlyDigits(x.cnpj) === best.cnpj) || (best.nome && norm(x.razao) === norm(best.nome)));
    const seguir = async emp => {
      const ids = res.filter(r => r.fileId).map(r => r.fileId);
      if (ids.length && Escritorio.conectado) { try { await api('mover', { ids, empresaKey: emp.id, empresa: emp.fantasia || emp.razao }); } catch (err) { UI.toast('Arquivos ficaram na pasta “_A classificar”: ' + err.message, 'warn'); } }
      location.hash = '#/empresa/' + emp.id; App.render();
      Docs.finalizar(emp, res, planilhas);
    };
    if (existente) {
      if (await UI.confirm(`Os documentos são da empresa <b>${esc(existente.razao)}</b>, que já está cadastrada. Juntar a ela?`, 'Juntar', false)) return seguir(existente);
    }
    UI.toast(best.nome || best.cnpj ? `Empresa identificada nos documentos: ${String(best.nome || fmtDoc(best.cnpj)).replace(/\.$/, '')}. Confira e salve.` : 'Não identifiquei a empresa nos documentos: informe o CNPJ.', best.nome || best.cnpj ? 'ok' : 'warn', 6000);
    const m = UI.editRecord('empresas', { cnpj: best.cnpj, razao: best.nome || '', sigla: best.nome ? RFB.siglaDe(best.nome) : '' }, { title: 'Confirmar empresa', onSaved: seguir });
    if (best.cnpj) setTimeout(() => $('.rfb-btn', m)?.click(), 50);
  },

  /* ---------- revisão: o que será preenchido ---------- */
  ESTRUT: ['numero', 'cnpjTomador', 'inicio', 'fim', 'valorMensal', 'valorAnual'],
  temAditivo(c) { return (c.aditivos && !isGap(c.aditivos) && /aditivo|prorroga/i.test(c.aditivos)) || empRecs('aditivos', c.empresaId).some(a => a.contrato === c.codigo); },
  CAMPOS: [['tomador', 'tomador'], ['cnpjTomador', 'cnpjTomador'], ['unidade', 'unidade'], ['objeto', 'objeto'], ['numero', 'numeroContrato'], ['inicio', 'inicio'], ['fim', 'fim'], ['prazo', 'prazo'], ['valorMensal', 'valorMensal'], ['valorAnual', 'valorAnual'], ['reajuste', 'reajuste'], ['cct', 'cct'], ['fiscal', 'fiscal']],
  revisar(e, res, erros) {
    // casa cada arquivo com um contrato (depois da importação da planilha, se houver)
    res.forEach(r => {
      const mt = Docs.match(e, r.nome, r.ia); r.contrato = mt?.c?.codigo || ''; r.por = mt?.por || ''; r.sugestao = '';
      // achado só por semelhança de nome: para PDF de contrato, a dúvida cai no lado seguro (criar novo), com a sugestão à vista
      if (mt && /^semelhan/.test(mt.por) && !/aditivo|apostil/i.test((r.ia && r.ia.tipo) || r.nome)) { r.sugestao = r.contrato; r.contrato = ''; r.por = ''; }
      else if (mt && /^semelhan/.test(mt.por)) r.incerto = true;
    });
    const cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    const vazio = v => v === null || v === undefined || v === '' || isGap(v);
    const igual = (f, a, b) => { if (f.type === 'money') return Math.abs((num(a) || 0) - (num(b) || 0)) < 0.01; if (f.type === 'date') return parseDate(a) === parseDate(b); if (f.type === 'doc') return onlyDigits(a) === onlyDigits(b); return norm(a) === norm(b); };
    const card = (r, i) => {
      // convenção coletiva, ata de registro de preços, edital: não é contrato — nunca cria contrato novo; a abrangência é definida depois
      if (r._geral && !r._comum) { r._comum = true; r.contrato = ''; r.sugestao = ''; if (TabelaCt.eh(r.ia)) { r._tabela = true; r.ia.tipo = 'Controle de contratos (tabela)'; } }
      if (TabelaCt.eh(r.ia) && !r._comum) { r._comum = r._tabela = true; r.ia.tipo = 'Controle de contratos (tabela)'; r.contrato = ''; r.sugestao = ''; }
      if (r.ia && (/\bcct\b|conven[cç][aã]o[- _]coletiva|acordo[- _]coletivo/i.test(r.nome) || DocComum.ehComum({ tipo: r.ia.tipo, arquivo: r.nome })) && !r._comum) {
        r._comum = true; if (/^contrato/i.test(r.ia.tipo || '') && /\bcct\b|conven/i.test(r.nome)) r.ia.tipo = 'Convenção coletiva de trabalho'; r.contrato = ''; r.sugestao = ''; }
      const c = cs.find(x => x.codigo === r.contrato), ia = r.ia || {};
      const ehAditivo = /aditivo/i.test(ia.tipo || r.nome);
      const linhas = r.ia ? Docs.CAMPOS.map(([k, ik]) => {
        const f = SCHEMAS.contratos.fields.find(x => x.k === k); let nv = ia[ik];
        if (nv === null || nv === undefined || nv === '') return '';
        if (f.type === 'date') nv = parseDate(nv) || nv; if (f.type === 'money') nv = num(nv) ?? nv;
        const at = c ? c[k] : null;
        if (!vazio(at) && igual(f, at, nv)) return '';
        const conflito = !vazio(at);
        if (ehAditivo && conflito && !['fim', 'prazo', 'valorMensal', 'valorAnual'].includes(k)) return '';
        if (!ehAditivo && conflito && c && Docs.temAditivo(c) && ['inicio', 'fim', 'prazo'].includes(k)) return ''; // vigência original já alterada por aditivo
        const estrut = Docs.ESTRUT.includes(k);
        const tag = !conflito ? '' : ehAditivo ? 'alteração do aditivo' : estrut ? 'divergência' : 'redação diferente';
        return `<tr class="${conflito && estrut && !ehAditivo ? 'conf' : ''}"><td><label class="switch sm"><input type="checkbox" data-f="${i}:${k}" ${conflito && !ehAditivo ? '' : 'checked'}><span></span></label></td><td>${esc(f.label.replace(/ \(R\$\)/, ''))}</td><td>${UI.cell(f, at)}</td><td><b>${UI.cell(f, nv)}</b>${tag ? `<em class="divg ${estrut ? '' : 'soft'}">${tag}</em>` : ''}</td></tr>`;
      }).join('') : '';
      const nPostos = c ? empRecs('maoDeObra', e.id).filter(x => x.contrato === c.codigo).length : 0;
      const postos = (ia.postos || []).filter(p => p && p.posto);
      const obr = (ia.obrigacoes || []).filter(o => o && o.obrigacao);
      return `<section class="rev" data-i="${i}">
        <header>${icon(ehAditivo ? 'edit' : 'file')}<div><b>${esc(r.nome)}</b><small>${esc(ia.tipo || 'Documento')}${ia.numeroAditivo ? ' · ' + esc(ia.numeroAditivo) : ''}${ia.paginas ? ' · ' + ia.paginas + ' pág.' : ''}${r.link ? ` · <a href="${esc(r.link)}" target="_blank" rel="noopener">abrir no Drive</a>` : ''}</small></div>
          <select data-c="${i}"><option value="__novo">+ Criar novo contrato</option><option value="__nenhum" ${r._comum ? 'selected' : ''}>Só registrar o documento (sem contrato)</option>${cs.map(x => `<option value="${esc(x.codigo)}" ${x.codigo === r.contrato ? 'selected' : ''}>${esc(x.codigo)} · ${esc((x.unidade || x.grupo || '').slice(0, 50))}${x.codigo === r.sugestao ? ' (sugestão incerta)' : ''}</option>`).join('')}</select></header>
        <p class="small t-warn" data-w="${i}">${Docs.aviso(e, r, r.contrato)}</p>
        ${r._geral && !r._tabela ? `<div class="notice soft">${icon('list')}<div><b>Documento geral.</b> Depois de aplicar, o app mostra os contratos que ficarão vinculados a ele (abrangência: ${esc((DocGeral.MODOS.find(x => x[0] === r._geral.modo) || [, ''])[1]).toLowerCase()}), para você conferir.</div></div>` : ''}
        ${r._tabela ? `<div class="notice soft">${icon('list')}<div><b>Tabela com ${r.ia.tabelaContratos.length} contratos.</b> Não é de um contrato só: depois de aplicar, o app abre a conferência da tabela para ligar o documento a cada contrato e lançar o valor repactuado, os retroativos e os pagamentos.</div></div>` : ''}
        ${r.sugestao ? `<p class="small t-warn">${icon('alert')} <b>Ligação incerta:</b> o único contrato parecido é ${esc(r.sugestao)}, mas só pelo nome${Docs.numDoc(r.nome, r.ia) ? ` (o PDF é o nº ${esc(Docs.numDoc(r.nome, r.ia))})` : ''}. Por segurança vai como <b>contrato novo</b>; escolha ${esc(r.sugestao)} no seletor só se tiver certeza.</p>` : r.incerto ? `<p class="small t-warn">${icon('alert')} <b>Ligação incerta</b> (só por semelhança de nome): confira se ${esc(r.contrato)} é mesmo o contrato deste documento.</p>` : ''}
        <p class="muted small">${r.contrato ? `Ligado a <b>${esc(r.contrato)}</b> por ${esc(r.por)}.` : r.sugestao ? '' : 'Não encontrei um contrato correspondente — escolha um ou crie um novo.'}${r.iaErro && r.fileId ? ` <button type="button" class="btn ghost xs" data-reler="${i}">${icon('sync')} Ler de novo com a IA</button>` : ''}${r.iaErro ? ` <span class="t-bad">A IA não conseguiu ler: ${esc(r.iaErro)}</span>` : ''}</p>
        ${linhas ? `<table class="mini revt"><thead><tr><th></th><th>Campo</th><th>No cadastro</th><th>No documento</th></tr></thead><tbody>${linhas}</tbody></table>` : (r.ia ? '<p class="muted small">Os dados do documento conferem com o cadastro.</p>' : '')}
        ${ia.alteracoes ? `<p class="small"><b>O que o documento altera:</b> ${esc(ia.alteracoes)}</p>` : ''}
        ${postos.length ? `<label class="switch"><input type="checkbox" data-postos="${i}" ${nPostos ? '' : 'checked'}><span></span>Lançar ${postos.length} posto(s) em Mão de obra ${nPostos ? `<em class="divg">já há ${nPostos} lançados — marcar substitui</em>` : ''}</label><div class="muted small pl">${postos.slice(0, 8).map(p => `${esc(p.posto)} (${fmtNum(p.quantidade) || '?'})${num(p.custoMensalTotal) !== null ? ' ' + fmtMoneyShort(p.custoMensalTotal) : ''}`).join(' · ')}${postos.length > 8 ? ' …' : ''}</div>` : ''}
        ${obr.length ? `<label class="switch"><input type="checkbox" data-obr="${i}" ${c && empRecs('obrigacoes', e.id).some(o => o.contrato === c.codigo && o.origem === 'ia') ? '' : 'checked'}><span></span>Lançar ${obr.length} obrigação(ões) contratual(is) na matriz de obrigações</label>` : ''}
        ${ia.observacoes ? `<div class="notice soft">${icon('sparkle')}<div><b>Pontos de atenção apontados pela IA:</b> ${esc(ia.observacoes)}</div></div>` : ''}
      </section>`;
    };
    const m = UI.modal({
      title: 'Revisar e aplicar', sub: `${res.length} documento(s) processado(s)${erros.length ? ` · ${erros.length} com erro` : ''}`, wide: true,
      body: `${erros.length ? `<div class="notice">${icon('alert')}<div>${erros.map(r => `<b>${esc(r.nome)}</b>: ${esc(r.erro)}`).join('<br>')}</div></div>` : ''}
        <p class="muted small">Campos vazios ou “não identificado” no cadastro já vêm marcados. <b>Divergências</b> entre o cadastro e o documento vêm desmarcadas — confira antes de aplicar; o app pode registrá-las como achados de auditoria.</p>
        ${res.map(card).join('')}
        <label class="switch"><input type="checkbox" id="rvAch" checked><span></span>Registrar as divergências não aplicadas como achados no plano de ação (risco médio)</label>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="rvOk">${icon('check')} Aplicar</button>`
    });
    $$('select[data-c]', m).forEach(sl => sl.addEventListener('change', () => { const i = +sl.dataset.c, w = $(`[data-w="${i}"]`, m); if (w) w.innerHTML = /^__/.test(sl.value) ? '' : Docs.aviso(e, res[i], sl.value); }));
    $$('[data-reler]', m).forEach(b => b.onclick = async () => {
      const r = res[+b.dataset.reler]; b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Lendo…';
      try { r.ia = await apiT('reler', { fileId: r.fileId, nome: r.nome, leitura: r.leitura || null }, 340000); delete r.iaErro; UI.toast('Documento lido pela IA.'); }
      catch (err) { r.iaErro = /demorou/.test(err.message) ? 'a IA demorou demais — tente de novo em alguns minutos' : err.message; UI.toast('IA: ' + r.iaErro, 'warn', 7000); }
      Docs.revisar(e, res, erros);
    });
    $('#rvOk', m).onclick = async () => {
      const b = $('#rvOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Aplicando…';
      const saves = { contratos: [], documentos: [], maoDeObra: [], obrigacoes: [], achados: [], aditivos: [] }, remover = [];
      let seq = cs.map(x => +(String(x.codigo).match(/(\d+)$/) || [0, 0])[1]).reduce((a, n) => Math.max(a, n), 0);
      const work = {};
      let achSeq = empRecs('achados', e.id).filter(a => /^DOC-/.test(a.codigo || '')).length;
      res.forEach((r, i) => {
        const ia = r.ia || {}; let sel = $(`[data-c="${i}"]`, m).value, c = null;
        if (sel === '__novo') { seq++; c = { id: uid('co'), empresaId: e.id, codigo: `${e.sigla || 'CT'}-${String(seq).padStart(3, '0')}`, status: 'Cadastrado a partir de documento' }; work[c.codigo] = c; }
        else if (sel !== '__nenhum') c = work[sel] = work[sel] || clone(cs.find(x => x.codigo === sel));
        if (c) {
          Docs.CAMPOS.forEach(([k, ik]) => {
            const chk = $(`[data-f="${i}:${k}"]`, m); if (!chk) return;
            const f = SCHEMAS.contratos.fields.find(x => x.k === k); let nv = ia[ik];
            if (f.type === 'date') nv = parseDate(nv) || nv; if (f.type === 'money') nv = num(nv) ?? nv; if (f.type === 'doc') nv = onlyDigits(nv) || nv;
            if (chk.checked) c[k] = nv;
            else if ($('#rvAch', m).checked && !vazio(c[k]) && Docs.ESTRUT.includes(k) && !(Docs.temAditivo(c) && ['inicio', 'fim', 'prazo'].includes(k))) saves.achados.push({ empresaId: e.id, codigo: `DOC-${String(++achSeq).padStart(3, '0')}`, contrato: c.codigo, area: 'Documental', achado: `Divergência entre o cadastro e o documento “${r.nome}” no campo ${f.label.replace(/ \(R\$\)/, '')}: cadastro “${fmtDate(c[k]) && f.type === 'date' ? fmtDate(c[k]) : f.type === 'money' ? fmtMoney(c[k]) : c[k]}”, documento “${f.type === 'date' ? fmtDate(nv) : f.type === 'money' ? fmtMoney(nv) : nv}”.`, criterio: r.nome, risco: 'Médio', recomendacao: 'Confirmar o valor vigente com o tomador e corrigir o cadastro.', status: 'Pendente' });
          });
          if (/aditivo/i.test(ia.tipo || r.nome)) {
            const linha = `${ia.numeroAditivo || 'Termo aditivo'}${ia.alteracoes ? ': ' + ia.alteracoes : ''}`;
            if (!String(c.aditivos || '').includes(linha.slice(0, 40))) c.aditivos = [c.aditivos && !isGap(c.aditivos) ? c.aditivos : '', linha].filter(Boolean).join('\n');
            saves.aditivos.push({ empresaId: e.id, contrato: c.codigo, numero: ia.numeroAditivo || '', nome: r.nome, datas: [ia.inicio, ia.fim].filter(Boolean).map(fmtDate).join('; '), valor: num(ia.valorGlobal) ?? num(ia.valorAnual) ?? null, tipoValor: num(ia.valorGlobal) !== null ? 'global' : num(ia.valorAnual) !== null ? 'anual' : '', trecho: ia.alteracoes || '', providencia: 'Lido por IA — conferir no documento' });
          }
          if (!/^Sim/i.test(c.documentos || '')) c.documentos = 'Sim – documento(s) anexado(s) no app';
          if (!c.tomador && ia.tomador) c.tomador = ia.tomador;
          saves.contratos.push(c);
          const pc = $(`[data-postos="${i}"]`, m);
          if (pc?.checked) {
            empRecs('maoDeObra', e.id).filter(x => x.contrato === c.codigo).forEach(x => remover.push(['maoDeObra', x.id]));
            (ia.postos || []).filter(p => p && p.posto).forEach(p => saves.maoDeObra.push(derive('maoDeObra', { empresaId: e.id, contrato: c.codigo, posto: p.posto, qtdContratada: num(p.quantidade), salario: num(p.salario), custoPrevisto: num(p.custoMensalTotal), cct: ia.cct || '', evidencia: r.nome + (r.link ? ' — ' + r.link : '') })));
          }
          if ($(`[data-obr="${i}"]`, m)?.checked) (ia.obrigacoes || []).filter(o => o && o.obrigacao).forEach(o => saves.obrigacoes.push({ empresaId: e.id, contrato: c.codigo, clausula: o.clausula || '', grupo: o.grupo || '', obrigacao: o.obrigacao, frequencia: o.frequencia || '', responsavel: o.responsavel || 'Contratada', evidencia: r.nome, status: 'Não verificado', origem: 'ia' }));
        }
        const docAnt = empRecs('documentos', e.id).find(d => norm(String(d.arquivo || '').replace(/\(\d+\)/g, '')) === norm(r.nome.replace(/\(\d+\)/g, '')));
        saves.documentos.push(Object.assign(docAnt ? clone(docAnt) : { empresaId: e.id }, { contrato: c?.codigo || docAnt?.contrato || '', tomador: c?.tomador || ia.tomador || '', tipo: ia.tipo || (/aditivo/i.test(r.nome) ? 'Termo aditivo' : 'Documento'), numero: ia.numeroContrato || docAnt?.numero || '', arquivo: r.nome, link: r.link || docAnt?.link || '', caminho: r.path, paginas: ia.paginas || docAnt?.paginas || null, pecas: (ia.pecas || []).filter(x => x && x.tipo).length ? ia.pecas.filter(x => x && x.tipo) : (docAnt?.pecas || []), legibilidade: r.ia ? 'Lido por IA (' + (ia.legibilidade || 'ok') + ')' : (docAnt?.legibilidade || 'Não lido'), limitacao: r.ia ? 'Dados extraídos por IA — conferir no documento' : (docAnt?.limitacao || '') }));
      });
      const uniq = {}; saves.contratos.forEach(c => uniq[c.id] = c); saves.contratos = Object.values(uniq);
      const rmBy = {}; remover.forEach(([coll, id]) => (rmBy[coll] = rmBy[coll] || []).push(id));
      for (const [coll, ids] of Object.entries(rmBy)) await DB.remove(coll, ids);
      for (const [coll, list] of Object.entries(saves)) if (list.length) await DB.save(coll, list);
      UI.closeModal();
      UI.toast(`Aplicado: ${saves.contratos.length} contrato(s), ${saves.documentos.length} documento(s), ${saves.maoDeObra.length} posto(s), ${saves.obrigacoes.length} obrigação(ões), ${saves.achados.length} achado(s).`, 'ok', 7000);
      App.render();
      // documentos gerais e tabelas: um a um, a tela de contratos vinculados
      const fila = res.filter(r => (r._tabela || r._geral) && $(`[data-c="${res.indexOf(r)}"]`, m)?.value === '__nenhum');
      const prox = async () => {
        const r = fila.shift(); if (!r) return setTimeout(() => Consult.posJuntada(e), 400);
        const d = empRecs('documentos', e.id).filter(x => x.arquivo === r.nome).sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0]; if (!d) return prox();
        const linhas = r._tabela ? r.ia.tabelaContratos.filter(l => l && l.numero) : null;
        await DB.save('documentos', { ...d, ...(linhas ? { tabela: linhas } : {}), ...(r._geral ? { geral: r._geral } : {}), tomador: r.ia?.tomador || d.tomador || '' });
        const nd = DB.get('documentos', d.id) || d, cfg = r._geral || { modo: 'ia' };
        if (linhas && cfg.modo === 'ia' && !(cfg.empresas || []).length) return TabelaCt.conciliar(e, nd, linhas, prox);
        if (DocComum.ehCCT(nd) && cfg.modo === 'ia' && !(cfg.empresas || []).length) return DocComum.assistente(e, nd); // CCT: o assistente lê categoria, funções e base territorial
        DocGeral.abrir(e, nd, cfg, prox);
      };
      setTimeout(prox, 300);
    };
  }
};

/* =====================================================================
   REPARO DE VÍNCULOS: PDFs de contrato ligados a um contrato de outro número
   (ex.: o 154/2026 juntado ao GT-037, que é o 047/2026). Cria o contrato certo
   (ou usa o que já tem o número), move o PDF e o que veio dele (postos,
   obrigações, aditivos) e refaz a auditoria dos envolvidos.
   ===================================================================== */
const Vinculos = {
  ehContrato: d => /contrato/i.test(d.tipo || '') && !/aditivo|apostil|minuta|anu[eê]ncia|\bata\b|distrato|rescis/i.test(d.tipo || ''),
  conflitos(e) {
    const out = [];
    empRecs('contratos', e.id).forEach(c => {
      const ds = empRecs('documentos', e.id).filter(d => d.contrato === c.codigo && Vinculos.ehContrato(d)).map(d => ({ d, n: Consult.numCt(d.numero) || Consult.numCt(d.arquivo) })).filter(x => x.n)
        .sort((a, b) => String(a.d.createdAt || '').localeCompare(String(b.d.createdAt || '')));
      const cad = Consult.numCt(c.numero), nums = [...new Set([...ds.map(x => x.n), ...(cad ? [cad] : [])])]; if (nums.length < 2 || !ds.length) return;
      // o número próprio: o do cadastro (se nenhum PDF o tem, ou se o PDF dele não chegou junto com os de outro número); senão, o do PDF mais antigo
      const comCad = ds.filter(x => x.n === cad);
      const proprio = cad && (!comCad.length || comCad.some(x => !ds.some(y => y.n !== cad && String(y.d.createdAt).slice(0, 16) === String(x.d.createdAt).slice(0, 16)))) ? cad : ds[0].n;
      out.push({ c, proprio, outros: ds.filter(x => x.n !== proprio) });
    });
    return out;
  },
  avisoHtml(e) {
    const k = Vinculos.conflitos(e); if (!k.length) return '';
    const n = k.reduce((s, x) => s + x.outros.length, 0);
    return `<div class="notice warn">${icon('alert')}<div><b>${n} PDF(s) de contrato ligados ao contrato errado</b> (${k.map(x => esc(x.c.codigo)).join(', ')}): o número do PDF é diferente do número do contrato. <button type="button" class="btn primary sm" id="vnRep">${icon('check')} Revisar e corrigir</button></div></div>`;
  },
  abrir(e, volta) {
    const k = Vinculos.conflitos(e), cs = empRecs('contratos', e.id);
    if (!k.length) return UI.toast('Nenhum PDF de contrato ligado ao contrato errado.', 'ok');
    const linhas = []; k.forEach(x => x.outros.forEach(o => linhas.push({ ...o, c: x.c, proprio: x.proprio })));
    const m = UI.modal({ title: 'Corrigir PDFs ligados ao contrato errado', sub: 'O número do contrato escrito no PDF manda', wide: true, body: `
      <p class="muted small">Cada linha é um PDF de contrato cujo número não é o do contrato a que foi ligado. Ao aplicar, o PDF vai para o contrato certo (novo ou existente) junto com os postos, obrigações e aditivos que vieram dele; as divergências que ele gerou no contrato errado são apagadas e a auditoria consultiva dos envolvidos é refeita.</p>
      <table class="mini"><thead><tr><th>PDF</th><th>Nº no PDF</th><th>Ligado a</th><th>Fazer</th></tr></thead><tbody>${linhas.map((l, i) => { const alvo = cs.find(c => c.codigo !== l.c.codigo && Docs.numsDe(c).has(l.n));
        return `<tr><td>${l.d.link ? `<a href="${esc(l.d.link)}" target="_blank" rel="noopener">${esc(l.d.arquivo || 'PDF')}</a>` : esc(l.d.arquivo || 'PDF')}<br><small class="muted">juntado ${esc(fmtDateTime(l.d.createdAt))}</small></td><td><b>${esc(l.n)}</b></td><td>${esc(l.c.codigo)}<br><small class="muted">que é o nº ${esc(l.proprio)}</small></td>
          <td><select data-vn="${i}">${alvo ? `<option value="${esc(alvo.codigo)}" selected>Mover para ${esc(alvo.codigo)} (nº ${esc(l.n)})</option>` : ''}<option value="__novo" ${alvo ? '' : 'selected'}>Criar contrato novo nº ${esc(l.n)}</option><option value="__manter">Manter onde está</option></select></td></tr>`; }).join('')}</tbody></table>
      <label class="switch"><input type="checkbox" id="vnAud" checked><span></span>Depois, rodar a auditoria consultiva (IA) nos contratos novos e nos corrigidos</label>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="vnOk">${icon('check')} Aplicar</button>` });
    $('#vnOk', m).onclick = async () => {
      const b = $('#vnOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Corrigindo…';
      const sig = e.sigla || 'CT'; let seq = Math.max(0, ...empRecs('contratos', e.id).map(c => +(String(c.codigo).match(/(\d+)$/) || [0, 0])[1]));
      const novos = {}, tocados = new Set(), saves = { contratos: {}, documentos: [], maoDeObra: [], obrigacoes: [], aditivos: [] }, apagar = [];
      const getC = cod => saves.contratos[cod] || (saves.contratos[cod] = clone(empRecs('contratos', e.id).find(c => c.codigo === cod)));
      linhas.forEach((l, i) => {
        const v = $(`[data-vn="${i}"]`, m).value; if (v === '__manter') return;
        let alvo;
        if (v === '__novo') { alvo = novos[l.n]; if (!alvo) { seq++; alvo = novos[l.n] = { id: uid('co'), empresaId: e.id, codigo: `${sig}-${String(seq).padStart(3, '0')}`, numero: l.n, status: 'Cadastrado a partir de documento', documentos: 'Sim – documento(s) anexado(s) no app' }; saves.contratos[alvo.codigo] = alvo; } }
        else alvo = getC(v);
        const old = getC(l.c.codigo), arq = norm(l.d.arquivo || '').slice(0, 60);
        saves.documentos.push({ ...l.d, contrato: alvo.codigo, tomador: alvo.tomador || '' });
        const doArq = t => arq && norm(t || '').includes(arq);
        empRecs('maoDeObra', e.id).filter(x => x.contrato === old.codigo && doArq(x.evidencia)).forEach(x => saves.maoDeObra.push({ ...x, contrato: alvo.codigo }));
        empRecs('obrigacoes', e.id).filter(x => x.contrato === old.codigo && doArq(x.evidencia)).forEach(x => saves.obrigacoes.push({ ...x, contrato: alvo.codigo }));
        empRecs('aditivos', e.id).filter(x => x.contrato === old.codigo && doArq(x.nome)).forEach(x => saves.aditivos.push({ ...x, contrato: alvo.codigo }));
        empRecs('achados', e.id).filter(x => x.contrato === old.codigo && /^DOC-/.test(x.codigo || '') && doArq(x.achado)).forEach(x => apagar.push(['achados', x.id]));
        if (Consult.numCt(old.numero) === l.n || !old.numero) old.numero = l.proprio;
        delete old.auditoria; tocados.add(old.codigo); tocados.add(alvo.codigo);
      });
      for (const [coll, l] of Object.entries(saves)) { const arr = coll === 'contratos' ? Object.values(l) : l; if (arr.length) await DB.save(coll, arr); }
      for (const [coll, id] of apagar) await DB.remove(coll, id);
      UI.closeModal();
      UI.toast(`Corrigido: ${Object.keys(novos).length} contrato(s) novo(s), ${saves.documentos.length} PDF(s) religados${apagar.length ? `, ${apagar.length} divergência(s) indevida(s) apagadas` : ''}.`, 'ok', 8000);
      const aud = $('#vnAud', m).checked, fila = [...tocados].map(cod => empRecs('contratos', e.id).find(c => c.codigo === cod)).filter(Boolean);
      volta && volta();
      // a auditoria roda no quadro "Auditoria consultiva (IA)" da janela Relatório de auditoria, com a barra de progresso
      if (aud && fila.length) setTimeout(() => { Report.dialog(e); AuditCons.rodar($('#modal'), e, fila, 'Auditoria dos contratos corrigidos'); }, 300);
      return;
    };
  }
};

/* ---------- documento comum a vários contratos (CCT, ata de registro de preços, edital…) ----------
 * O documento continua ligado a um contrato (campo "contrato"), e "valePara" estende a outros:
 * { tipo: 'tomador', grupo: 'Município de X' } ou { tipo: 'lista', contratos: ['GT-001', …] }. */
const DocComum = {
  ehComum: d => (d.tabela || []).length > 1 || /conven[cç][aã]o coletiva|\bcct\b|acordo coletivo|diss[ií]dio|ata de registro|\barp\b|\bedital\b|controle de contratos/i.test((d.tipo || '') + ' ' + (d.arquivo || '')),
  vale(d, c) {
    const v = d.valePara;
    // abrangência definida (tomador ou lista): vale só para esses — inclusive o contrato a que o arquivo foi juntado
    if (!v || v.tipo === 'so') return d.contrato === c.codigo;
    if (d.empresaId !== c.empresaId) return false;
    if (v.tipo === 'tomador') return tomadorBase(c) === v.grupo;
    if (v.tipo === 'lista') return (v.contratos || []).includes(c.codigo);
    return false;
  },
  /** documentos do contrato, incluindo os comuns que valem para ele */
  doContrato: c => DB.where('documentos', d => d.empresaId === c.empresaId && DocComum.vale(d, c)),
  rotulo(d) { const v = d.valePara; return !v ? '' : v.tipo === 'so' ? 'só o contrato ' + (d.contrato || '—') : v.tipo === 'tomador' ? `todos os contratos com ${v.grupo}` : `${(v.contratos || []).length} contrato(s)`; },
  /** comuns (pela classificação) que ainda valem para um contrato só */
  semAbrangencia: e => empRecs('documentos', e.id).filter(d => DocComum.ehComum(d) && !d.valePara),
  ehCCT: d => /\bcct\b|conven[cç][aã]o[- _]coletiva|acordo[- _]coletivo/i.test((d.tipo || '') + ' ' + (d.arquivo || '')),
  fileId: d => d.fileId || (String(d.link || '').match(/\/d\/([\w-]{20,})/) || [])[1],
  /** lê a CCT com a IA (categoria, base territorial, funções e pisos) e guarda no documento */
  async lerCCT(d) {
    const fid = DocComum.fileId(d); if (!fid) throw new Error('o documento não tem arquivo no Drive');
    const info = await apiT('lerCCT', { fileId: fid, nome: d.arquivo || d.tipo }, 240000);
    const cur = DB.get('documentos', d.id) || d, nv = { ...cur, cctInfo: { ...info, lidoEm: new Date().toISOString() } };
    if (info.ehCCT !== false && /^contrato/i.test(cur.tipo || '')) nv.tipo = 'Convenção coletiva de trabalho';
    if (info.numero && !cur.numero) nv.numero = info.numero;
    await DB.save('documentos', nv); return nv;
  },
  UFS: { AC: 'acre', AL: 'alagoas', AP: 'amapa', AM: 'amazonas', BA: 'bahia', CE: 'ceara', DF: 'distrito federal', ES: 'espirito santo', GO: 'goias', MA: 'maranhao', MT: 'mato grosso', MS: 'mato grosso do sul', MG: 'minas gerais', PA: 'para', PB: 'paraiba', PR: 'parana', PE: 'pernambuco', PI: 'piaui', RJ: 'rio de janeiro', RN: 'rio grande do norte', RS: 'rio grande do sul', RO: 'rondonia', RR: 'roraima', SC: 'santa catarina', SP: 'sao paulo', SE: 'sergipe', TO: 'tocantins' },
  /** sigla do estado num texto ("…/ES", "Municipal ES", "Espírito Santo"); livre=true aceita "de ES" em minúsculas */
  ufDe(t, livre) {
    t = String(t || ''); const ks = Object.keys(DocComum.UFS);
    const m = t.match(new RegExp('(?<!\\p{L})(' + ks.join('|') + ')(?!\\p{L})', livre ? 'iu' : 'u')); // letras acentuadas contam como letra: o "BA" de "PARAÍBA" não é Bahia
    if (m) return m[1].toUpperCase();
    const n = norm(t); return Object.entries(DocComum.UFS).sort((a, b) => b[1].length - a[1].length).find(([, nome]) => new RegExp('\\b' + nome + '\\b').test(n))?.[0] || '';
  },
  /** função da CCT que mais se parece com a do contrato (mais palavras em comum; com piso, em caso de empate) */
  melhor(fCCT, w) {
    let best = null, bs = 0;
    fCCT.forEach(x => { const n = [...x.w].filter(k => w.has(k)).length; if (n < Math.min(2, x.w.size, w.size)) return; const sc = n * 10 - Math.abs(x.w.size - w.size) + (num(x.f.piso) ? 1 : 0); if (sc > bs) { bs = sc; best = x; } });
    return best;
  },
  /** todas as funções da CCT: as da lista com piso + as citadas só dentro das atividades */
  funcoesDe(info) {
    const l = (info.funcoes || []).filter(f => f && f.funcao), vistos = new Set(l.map(f => norm(f.funcao)));
    (info.atividades || []).forEach(a => (a.funcoes || []).forEach(n => { const nome = typeof n === 'string' ? n : n && n.funcao; if (nome && !vistos.has(norm(nome))) { vistos.add(norm(nome)); l.push({ funcao: nome, atividade: a.atividade, piso: typeof n === 'object' ? n.piso : null }); } }));
    return l;
  },
  /** funções da CCT agrupadas por atividade, com o piso vigente */
  funcoesHtml(info) {
    const fs = DocComum.funcoesDe(info), g = {};
    fs.forEach(f => { const a = f.atividade || (info.atividades || []).find(x => (x.funcoes || []).some(n => norm(n) === norm(f.funcao)))?.atividade || 'Outras'; (g[a] = g[a] || []).push(f); });
    return `<div class="dc-fl">${Object.entries(g).map(([a, l]) => `<div><b>${esc(a)}</b><ul>${l.map(f => `<li>${esc(f.funcao)}${f.jornada ? ' <small class="muted">' + esc(f.jornada) + '</small>' : ''} — <b>${num(f.piso) ? esc(fmtMoney(f.piso)) : 'sem piso'}</b></li>`).join('')}</ul></div>`).join('')}</div>`;
  },
  /** estado do contrato: pelo texto do cadastro; se não houver, pelos outros contratos da mesma cidade */
  ufContrato(c) {
    const txt = x => [x.tomador, x.unidade, x.grupo, x.auditoria?.identificacao?.orgao].join(' ');
    const u = DocComum.ufDe(txt(c)); if (u) return u;
    const g = tomadorBase(c), gu = g.match(/^Munic[ií]pio de .+\/([A-Z]{2})$/); if (gu) return gu[1]; if (!/^Munic[ií]pio de /.test(g)) return '';
    const cont = {}; DB.where('contratos', x => x.id !== c.id && tomadorBase(x) === g).forEach(x => { const k = DocComum.ufDe(txt(x)); if (k) cont[k] = (cont[k] || 0) + 1; });
    return Object.entries(cont).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
  },
  /** sinônimos de funções (para casar a função do contrato com a da CCT) */
  _fn(t) {
    let x = norm(t).replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
    x = x.replace(/\basg\b/g, 'auxiliar servicos gerais').replace(/\bservente\b/g, 'auxiliar servicos gerais limpeza').replace(/\bauxiliar de limpeza\b/g, 'auxiliar servicos gerais limpeza');
    return new Set(x.split(' ').filter(w => w.length > 3 && !/^(com|sem|para|horas|semanais|diurno|noturno|insalubridade|segunda|domingo|inclusive|feriados|de|das|dos)$/.test(w)));
  },
  /** a CCT cobre este contrato? { ok: true|false|null, motivo, cobertas, fora } */
  cobre(info, c) {
    if (!info) return { ok: null, motivo: '' };
    const a = c.auditoria || {}, cidade = ((tomadorBase(c).match(/^Munic[ií]pio de (.+)$/) || [])[1] || '').replace(/\/[A-Z]{2}$/, '');
    const base = (info.baseTerritorial || []).map(norm).join(' | '), ufC = DocComum.ufContrato(c);
    // base só com o estado ("ES", "Espírito Santo", "Espírito Santo (ES)") = o estado todo
    const soEstado = x => { let r = norm(x); const u = DocComum.ufDe(x, true); if (!u) return false; r = r.replace(new RegExp('\\b(' + u.toLowerCase() + '|' + DocComum.UFS[u] + ')\\b', 'g'), ' '); return !r.replace(/\b(estado|do|de|da|em|no|na|todo|o|abrangencia|territorial)\b/g, ' ').replace(/[^a-z]/g, ''); };
    const estadoTodo = /todo o estado|estado (do|de|da)|todos os municipios/.test(base) || ((info.baseTerritorial || []).length > 0 && info.baseTerritorial.every(soEstado)), ufB = DocComum.ufDe((info.baseTerritorial || []).join(' '), true);
    if (estadoTodo && !base.includes(norm(cidade || '#'))) {
      if (!ufC) return { ok: null, motivo: 'CCT de todo o estado — não identifiquei o estado deste contrato; confira', cobertas: [], fora: [] };
      if (ufB && ufB !== ufC) return { ok: false, motivo: `contrato em ${ufC}, CCT de ${ufB}`, cobertas: [], fora: [] };
    } else if (base && cidade && !base.includes(norm(cidade))) return { ok: false, motivo: `${cidade} fora da base territorial da CCT`, cobertas: [], fora: [] };
    else if (base && !cidade && ufB && ufC && ufB !== ufC) return { ok: false, motivo: `contrato em ${ufC}, CCT de ${ufB}`, cobertas: [], fora: [] };
    const fCCT = DocComum.funcoesDe(info).map(f => ({ f, w: DocComum._fn(f.funcao) }));
    const postos = (a.postos || []).map(p => p.funcao).concat(DB.where('maoDeObra', m => m.empresaId === c.empresaId && m.contrato === c.codigo && !m.competencia).map(m => m.posto)).filter(Boolean);
    const cobertas = [], fora = [];
    [...new Set(postos)].forEach(p => { const w = DocComum._fn(p); const hit = DocComum.melhor(fCCT, w); (hit ? cobertas : fora).push(p); });
    const kw = (info.palavrasChave || []).concat(info.categoria || '', (info.atividades || []).map(x => x.atividade)).map(norm).join(' ');
    const obj = norm([c.objeto, a.identificacao?.objeto, c.unidade].filter(Boolean).join(' '));
    const objOk = ['limpeza', 'conservacao', 'asseio', 'higieniza', 'portaria', 'vigilancia', 'recepcao', 'copeira', 'jardinagem', 'manutencao'].some(k => kw.includes(k) && obj.includes(k));
    const pisoDe = p => { const w = DocComum._fn(p), h = DocComum.melhor(fCCT, w); return h && num(h.f.piso) ? ` (${h.f.funcao}: piso ${fmtMoney(h.f.piso)})` : ''; };
    if (cobertas.length) return { ok: true, motivo: `funções cobertas: ${cobertas.slice(0, 3).map(p => p + pisoDe(p)).join('; ')}${cobertas.length > 3 ? '…' : ''}${fora.length ? ` · fora da CCT: ${fora.slice(0, 2).join(', ')}` : ''}`, cobertas, fora };
    if (postos.length) return { ok: false, motivo: `nenhuma função do contrato consta na CCT (${postos.slice(0, 2).join(', ')})`, cobertas, fora };
    const atv = (info.atividades || []).find(x => { const n = norm(x.atividade).split(/[^a-z]+/).filter(w => w.length > 4); return n.some(w => obj.includes(w.slice(0, 6))); });
    if (atv) return { ok: true, motivo: `objeto do contrato é da atividade “${atv.atividade}” da CCT (postos ainda não lidos)`, cobertas, fora };
    return objOk ? { ok: true, motivo: 'objeto do contrato é da categoria da CCT (postos ainda não lidos)', cobertas, fora } : { ok: null, motivo: 'sem postos nem objeto para conferir', cobertas, fora };
  },
  abrir(e, d, volta) {
    const cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    const grupos = [...new Set(cs.map(tomadorBase))].sort(), v = d.valePara || {}, dono = cs.find(c => c.codigo === d.contrato);
    const sug = v.grupo || (dono ? tomadorBase(dono) : grupos[0]), info = d.cctInfo, cct = DocComum.ehCCT(d);
    const sugere = info && (!v.tipo || DocComum._sug?.[d.id]); if (DocComum._sug) delete DocComum._sug[d.id];
    const av = info ? Object.fromEntries(cs.map(c => [c.codigo, DocComum.cobre(info, c)])) : {};
    const marcado = c => sugere ? av[c.codigo]?.ok === true : v.tipo === 'lista' ? (v.contratos || []).includes(c.codigo) : c.codigo === d.contrato;
    const ordem = info ? cs.slice().sort((a, b) => ((av[b.codigo]?.ok === true) - (av[a.codigo]?.ok === true))) : cs;
    const m = UI.modal({ title: 'Vale para quais contratos?', sub: esc(d.arquivo || d.tipo || 'documento'), wide: true, body: `<form id="dcF" class="dc-f">
      ${cct ? (info ? `<div class="notice soft">${icon('file')}<div><b>${esc(info.categoria || 'Convenção coletiva')}</b>${info.numero ? ' · ' + esc(info.numero) : ''}${info.dataBase ? ' · data-base ' + esc(isISO(info.dataBase) ? fmtDate(info.dataBase) : info.dataBase) : ''}<br><small>Base territorial: ${esc((info.baseTerritorial || []).join(', ') || 'não identificada')}${info.vigencia ? ' · vigência ' + esc(info.vigencia) : ''}</small>
          ${(info.atividades || []).length ? `<div class="dc-atv"><small><b>Atividades abrangidas:</b></small> ${info.atividades.map(x => `<span class="dc-chip">${esc(x.atividade)} <i>${(x.funcoes || []).length}</i></span>`).join('')}</div>` : ''}
          ${DocComum.funcoesDe(info).length ? `<button type="button" class="ins-ab" id="dcFv">Ver as ${DocComum.funcoesDe(info).length} funções da CCT</button><div id="dcFl" hidden>${DocComum.funcoesHtml(info)}</div>` : ''}
          ${info.tabelaUsada ? `<br><small class="muted">Tabela usada: ${esc(info.tabelaUsada)}</small>` : ''}${info.colunasPiso ? `<br><small class="muted">Valores da tabela: ${esc(info.colunasPiso)}</small>` : ''}${info.reajusteProximo ? `<br><small class="t-warn">Reajuste previsto na CCT: ${esc(info.reajusteProximo)}</small>` : ''}
          <br><small>O app marcou só os contratos da categoria e da base territorial da CCT — confira e salve. <button type="button" class="ins-ab" id="dcRel">Ler de novo com a IA</button></small></div></div>`
        : `<div class="notice warn">${icon('sparkle')}<div>A IA ainda não leu esta convenção. <button type="button" class="btn primary sm" id="dcLer">${icon('sparkle')} Ler a CCT com a IA</button><br><small>Ela identifica a categoria profissional, a base territorial e as funções com piso, e o app marca só os contratos da categoria.</small></div></div>`) : `<p class="muted small">Ata de registro de preços ou edital normalmente valem para vários contratos. Os contratos marcados passam a usar este documento na auditoria consultiva.</p>`}
      <label class="radio"><input type="radio" name="t" value="so" ${v.tipo === 'so' && !sugere ? 'checked' : ''}> Só o contrato ${esc(d.contrato || '—')}</label>
      <label class="radio"><input type="radio" name="t" value="tomador" ${!sugere && (v.tipo === 'tomador' || !v.tipo) ? 'checked' : ''}> Todos os contratos com <select name="g" class="input" style="width:auto;display:inline-block">${grupos.map(g => `<option ${g === sug ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select> <small class="muted" id="dcN"></small></label>
      <label class="radio"><input type="radio" name="t" value="lista" ${sugere || v.tipo === 'lista' ? 'checked' : ''}> ${info ? 'Só os contratos da categoria (sugeridos pela leitura da CCT)' : 'Escolher os contratos'}</label>
      <div class="dc-l${info ? ' dc-l1' : ''}" id="dcL">${ordem.map(c => { const x = av[c.codigo]; return `<label class="chk"><input type="checkbox" value="${esc(c.codigo)}" ${marcado(c) ? 'checked' : ''}> <span><b>${esc(c.codigo)}</b> ${esc(c.numero || '')} <small class="muted">${esc(tomadorBase(c))}${c.unidade ? ' · ' + esc(c.unidade) : ''}</small>${x && x.motivo ? `<br><small class="${x.ok === true ? 't-ok' : x.ok === false ? 't-warn' : 'muted'}">${x.ok === true ? '✓' : x.ok === false ? '✗' : '?'} ${esc(x.motivo)}</small>` : ''}</span></label>`; }).join('')}</div>
      ${cct ? `<label class="chk" style="margin-top:10px"><input type="checkbox" id="dcAud" checked> <span>Depois de salvar, rodar a auditoria consultiva nos contratos marcados (refina o impacto da CCT pela planilha de custos de cada um)</span></label>` : ''}</form>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="dcOk">${icon('check')} Salvar</button>` });
    const f = $('#dcF', m), upd = () => { const t = f.t.value; $('#dcL', m).hidden = t !== 'lista'; $('#dcN', m).textContent = `(${cs.filter(c => tomadorBase(c) === f.g.value).length} contratos)`; };
    f.addEventListener('change', upd); upd();
    $('#dcFv', m)?.addEventListener('click', ev => { const l = $('#dcFl', m); l.hidden = !l.hidden; ev.currentTarget.textContent = l.hidden ? `Ver as ${DocComum.funcoesDe(info).length} funções da CCT` : 'Recolher a lista de funções'; });
    $('#dcRel', m)?.addEventListener('click', ev => { const b = ev.currentTarget; b.outerHTML = `<button type="button" class="btn primary sm" id="dcLer">${icon('sparkle')} Ler a CCT com a IA</button>`; bindLer(); $('#dcLer', m).click(); });
    const bindLer = () => $('#dcLer', m)?.addEventListener('click', async ev => {
      const b = ev.currentTarget; b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} Lendo a CCT… (até 3 min)`;
      try { const nv = await DocComum.lerCCT(DB.get('documentos', d.id) || d); (DocComum._sug ||= {})[d.id] = 1; DocComum.abrir(e, nv, volta); }
      catch (er) { UI.toast('IA: ' + er.message, 'bad', 9000); b.disabled = false; b.innerHTML = `${icon('sparkle')} Tentar de novo`; }
    }); bindLer();
    $('#dcOk', m).onclick = async () => {
      const t = f.t.value, cur = DB.get('documentos', d.id) || d;
      const vp = t === 'tomador' ? { tipo: 'tomador', grupo: f.g.value } : t === 'lista' ? { tipo: 'lista', contratos: $$('#dcL input:checked', m).map(i => i.value) } : { tipo: 'so' };
      const antes = cs.filter(c => DocComum.vale(cur, c)).map(c => c.codigo);
      const nv = { ...cur, valePara: { ...vp, em: new Date().toISOString() } }; await DB.save('documentos', nv);
      const alvo = cs.filter(c => DocComum.vale(nv, c)), aud = $('#dcAud', m)?.checked;
      // contratos desvinculados: apaga da ficha os dados da CCT lidos com este documento
      const sairam = cs.filter(c => antes.includes(c.codigo) && !alvo.includes(c));
      if (cct) { const limpar = sairam.map(c => DB.get('contratos', c.id) || c).filter(c => c.auditoria?.cct); if (limpar.length) await DB.save('contratos', limpar.map(c => { const au = { ...c.auditoria }; delete au.cct; return { ...c, auditoria: au, cct: /^CCT /.test(c.cct || '') ? '' : c.cct }; })); }
      if (sairam.length) UI.toast(`Desvinculado de ${sairam.length} contrato(s): ${sairam.map(c => c.codigo).slice(0, 8).join(', ')}${sairam.length > 8 ? '…' : ''}.`, 'ok', 8000);
      UI.closeModal();
      if (aud && alvo.length) { setTimeout(() => { Report.dialog(e); AuditCons.rodar($('#modal'), e, alvo, 'Auditoria com a convenção coletiva'); }, 300); UI.toast(`Convenção ligada a ${alvo.length} contrato(s). A estimativa do impacto já aparece; a auditoria refina contrato a contrato.`, 'ok', 8000); }
      else { UI.toast(`Documento vale para ${alvo.length} contrato(s).`, 'ok', 6000); volta ? volta() : App.render(true); }
    };
    // CCT juntada agora e ainda não lida: lê sozinha ao abrir
    if (cct && !info && DocComum._auto?.[d.id]) { delete DocComum._auto[d.id]; $('#dcLer', m)?.click(); }
  },
  /* ---------- assistente da convenção coletiva: 1. Leitura → 2. Contratos → 3. Impacto → 4. Auditoria ---------- */
  assistente(e, d, etapa) {
    const W = DocComum._W && DocComum._W.d.id === d.id ? DocComum._W : (DocComum._W = { e, d, etapa: 1, res: {} });
    W.e = e; W.d = DB.get('documentos', d.id) || d;
    if (etapa) W.etapa = etapa; else if (AuditCons._rodando && W.fila) W.etapa = 4;
    if (!W.sel && W.d.valePara?.tipo === 'lista' && !DocComum._sug?.[W.d.id]) W.sel = W.d.valePara.contratos.slice();
    if (W.etapa > 2 && !W.sel) W.etapa = 2;
    const info = W.d.cctInfo, cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    const nSel = () => (W.sel || []).length, imp = W.imp || 0;
    const passos = [['1. Leitura', info ? `${(info.categoria || 'CCT').split(' ').slice(-3).join(' ')} · ${(info.baseTerritorial || []).join(', ').slice(0, 30)}` : ''], ['2. Contratos', W.sel ? `${nSel()} marcados` : ''], ['3. Impacto preliminar', W.imp !== undefined ? fmtMoneyShort(imp) + '/mês' : ''], ['4. Auditoria', W.fila ? (W.fim ? 'concluída' : 'em andamento') : 'refina pela planilha']];
    const topo = `<div class="wz">${passos.map(([t, sub], i) => { const k = i + 1 < W.etapa || (i === 3 && W.fim) ? 'ok' : i + 1 === W.etapa ? 'now' : ''; return `<div class="${k}"><b>${t}${k === 'ok' ? ' ✓' : ''}</b><small>${esc(sub || '')}</small></div>`; }).join('')}</div>`;
    let body = '', foot = '';
    if (W.etapa === 1 && !info) {
      body = `<div class="wz-c"><div class="wz-spin"></div><h3>Lendo a convenção coletiva com a IA</h3><p class="muted">${esc(W.d.arquivo || '')} · até 3 minutos</p></div>
        <div class="wz-sub"><div>◌ Categoria profissional e sindicatos</div><div>◌ Base territorial e vigência</div><div>◌ Funções e pisos salariais (tabela que vale para órgãos públicos)</div><div>◌ Benefícios e regra de reajuste</div></div>
        <p class="muted small" style="text-align:center">Pode fechar: ao reabrir o documento, o assistente continua daqui.</p>`;
      foot = `<button class="btn ghost" data-close>Fechar</button>`;
    } else if (W.etapa === 1) {
      const atv = (info.atividades || []).map(x => `<span class="dc-chip">${esc(x.atividade)} <i>${(x.funcoes || []).length}</i></span>`).join(' ');
      body = `<table class="wz-t"><tbody>
        <tr><th>Categoria</th><td>${esc(info.categoria || '—')}</td></tr>
        <tr><th>Registro / vigência</th><td>${esc([info.numero, info.vigencia, info.dataBase && 'data-base ' + (isISO(info.dataBase) ? fmtDate(info.dataBase) : info.dataBase)].filter(Boolean).join(' · ') || '—')}</td></tr>
        <tr><th>Sindicatos</th><td>${esc([info.sindicatoLaboral, info.sindicatoPatronal].filter(Boolean).join(' × ') || '—')}</td></tr>
        <tr><th>Base territorial</th><td>${esc((info.baseTerritorial || []).join(', ') || '—')}</td></tr>
        <tr><th>Atividades</th><td>${atv || '—'} <button type="button" class="ins-ab" id="wzFv">ver as ${DocComum.funcoesDe(info).length} funções</button><div id="wzFl" hidden>${DocComum.funcoesHtml(info)}</div></td></tr>
        ${info.tabelaUsada || info.colunasPiso ? `<tr><th>Tabela usada</th><td>${esc([info.tabelaUsada, info.colunasPiso].filter(Boolean).join(' · '))}</td></tr>` : ''}
        ${info.reajusteProximo ? `<tr><th>Próximo reajuste</th><td class="t-warn">${esc(info.reajusteProximo)}</td></tr>` : ''}</tbody></table>`;
      foot = `<button class="btn ghost" id="wzRel">${icon('sparkle')} Ler de novo</button><button class="btn primary" id="wzNx">Continuar: conferir os contratos →</button>`;
    } else if (W.etapa === 2) {
      const av = Object.fromEntries(cs.map(c => [c.codigo, DocComum.cobre(info, c)]));
      if (!W.sel) { const v = W.d.valePara; W.sel = v && v.tipo === 'lista' && !DocComum._sug?.[W.d.id] ? v.contratos.slice() : cs.filter(c => av[c.codigo].ok === true).map(c => c.codigo); }
      const ordem = cs.slice().sort((a, b) => (av[b.codigo].ok === true) - (av[a.codigo].ok === true) || (av[b.codigo].ok === null) - (av[a.codigo].ok === null));
      const naoBate = W.sel.filter(cod => av[cod] && av[cod].ok === false);
      body = `${naoBate.length ? `<div class="notice warn">${icon('alert')}<div><b>${naoBate.length} contrato(s) marcados antes não batem com a CCT:</b> ${esc(naoBate.join(', '))}. <button type="button" class="btn ghost sm" id="wzDes">Desmarcar esses</button></div></div>` : ''}<p class="muted small" style="margin-top:0">O app marcou os contratos da categoria e da base territorial da convenção. Confira — o motivo está embaixo de cada um.</p>
        <div class="dc-l dc-l1" id="wzL">${ordem.map(c => { const x = av[c.codigo]; return `<label class="chk"><input type="checkbox" value="${esc(c.codigo)}" ${W.sel.includes(c.codigo) ? 'checked' : ''}> <span><b>${esc(c.codigo)}</b> ${esc(c.numero || '')} <small class="muted">${esc(tomadorBase(c))}${c.unidade ? ' · ' + esc(c.unidade) : ''}</small>${x.motivo ? `<br><small class="${x.ok === true ? 't-ok' : x.ok === false ? 't-warn' : 'muted'}">${x.ok === true ? '✓' : x.ok === false ? '✗' : '?'} ${esc(x.motivo)}</small>` : ''}</span></label>`; }).join('')}</div>`;
      foot = `<button class="btn ghost" id="wzBk">← Voltar</button><button class="btn primary" id="wzNx">Continuar: ver o impacto →</button>`;
    } else if (W.etapa === 3) {
      const L = W.sel.map(cod => cs.find(c => c.codigo === cod)).filter(Boolean).map(c => ({ c, K: AuditCons.cctPrelim(c, W.d) })), com = L.filter(x => x.K && x.K.imp !== null);
      W.imp = com.reduce((t, x) => t + x.K.imp, 0);
      body = `<div class="table-wrap"><table class="mini wz-imp"><thead><tr><th>Contrato</th><th>Órgão / unidade</th><th>Funções cobertas (piso)</th><th class="r">Impacto/mês</th></tr></thead><tbody>
        ${L.sort((a, b) => (b.K?.imp || 0) - (a.K?.imp || 0)).map(({ c, K }) => `<tr><td><b>${esc(c.codigo)}</b><br><small>${esc(c.numero || '')}</small></td><td>${esc(tomadorBase(c))}${c.unidade ? '<br><small>' + esc(c.unidade) + '</small>' : ''}</td><td>${K && K.postos.filter(p => p.pisoCCT).length ? K.postos.filter(p => p.pisoCCT).map(p => `${esc(p.funcao)} <small class="muted">(${esc(fmtMoney(p.pisoCCT))})</small>`).join('<br>') : '<span class="muted">postos ainda não lidos</span>'}</td><td class="r">${K && K.imp !== null ? `<b>${K.imp >= 0 ? '+' : ''}${esc(fmtMoney(K.imp))}</b>` : '<i class="muted">a auditoria calcula</i>'}</td></tr>`).join('')}
        <tr class="tot"><td colspan="3"><b>Total (${L.length} contratos)</b> <small class="muted">— estimativa preliminar: (piso − salário) × quantidade × ${String(AuditCons.FATOR_CCT).replace('.', ',')}</small></td><td class="r"><b>+${esc(fmtMoney(W.imp))}</b></td></tr></tbody></table></div>`;
      const desde = String(W.d.valePara?.em || ''), feitos = W.sel.filter(cod => { const c = cs.find(x => x.codigo === cod); return c && c.auditoria && !c.auditoria.manual && String(c.auditoria.em || '') > desde; });
      if (feitos.length) body += `<div class="notice soft">${icon('check')}<div><b>${feitos.length} de ${W.sel.length} contrato(s) já foram analisados com esta CCT</b> (numa rodada anterior). A auditoria continua só dos ${W.sel.length - feitos.length} que faltam. <label class="chk" style="display:inline-flex;gap:6px;margin-left:6px"><input type="checkbox" id="wzRef" style="width:auto"> refazer todos</label></div></div>`;
      foot = `<button class="btn ghost" id="wzBk">← Voltar</button><button class="btn ghost" id="wzSv">Salvar sem auditar</button><button class="btn primary" id="wzNx">${icon('sparkle')} Continuar: rodar a auditoria →</button>`;
    } else if (W.etapa === 4) {
      const atual = !W.fim && (W.fila || []).find(x => !W.res[x]);
      const linhas = (W.fila || []).map(cod => { const r = W.res[cod], c = cs.find(x => x.codigo === cod), K = c && AuditCons.cct(c);
        const sit = r && r.antes ? '<span class="t-ok">✓ já analisado (rodada anterior)</span>' : !r ? (cod === atual && AuditCons._rodando ? '<span class="muted">◌ analisando…</span>' : '<span class="muted">○ na fila</span>') : r.erro ? `<span class="t-warn">✗ ${esc(r.erro)}</span>` : !K ? '<span class="muted">— CCT não aplicável a este contrato</span>' : K.prelim || K.imp === null ? '<span class="t-warn">⚠ sem planilha de custos — fica a estimativa</span>' : '<span class="t-ok">✓ analisado pela planilha</span>';
        return `<tr><td><b>${esc(cod)}</b> <small class="muted">${esc(c ? tomadorBase(c).replace('Município de ', '') + (c.unidade ? ' · ' + c.unidade : '') : '')}</small></td><td>${sit}</td><td class="r">${r && K && K.imp !== null ? esc(fmtMoney(K.imp)) : '—'}</td></tr>`; }).join('');
      body = `<div id="acProg">${AuditCons._rodando ? AuditCons._prog || '' : ''}</div><div class="table-wrap" style="margin-top:10px"><table class="mini"><thead><tr><th>Contrato</th><th>Situação</th><th class="r">Impacto/mês</th></tr></thead><tbody>${linhas}</tbody></table></div>
        <p class="muted small">Pode minimizar: a análise continua e um selo no canto da tela mostra o andamento.</p>`;
      foot = W.fim ? `<button class="btn primary" id="wzNx">Ver o resultado →</button>` : `<button class="btn ghost" id="wzStop">Parar</button><button class="btn primary" data-close>Minimizar e continuar usando o app</button>`;
    } else {
      const L = (W.fila || []).map(cod => cs.find(c => c.codigo === cod)).filter(Boolean).map(c => ({ c, K: AuditCons.cct(c) }));
      const tot = L.reduce((t, x) => t + (x.K?.imp || 0), 0), ap = L.filter(x => x.K && x.K.pedida !== 'sim' && x.K.imp > 0).length, sem = L.filter(x => x.K && (x.K.prelim || x.K.imp === null)).length, err = Object.values(W.res).filter(r => r.erro).length;
      const S = Consult.stats(e);
      const fe = (W.fila || []).filter(cod => W.res[cod]).length;
      body = `<div class="wz-ok"><div class="ic">${W.parado ? '⏸' : '✓'}</div><div><h3>${W.parado ? 'Auditoria interrompida' : 'Auditoria com a CCT concluída'}</h3><p class="muted">${W.parado ? `${fe} de ${L.length} contrato(s) analisados — reabra o assistente para continuar dos que faltam · ` : `${L.length} contrato(s) · `}${err} com erro · ${sem} sem planilha de custos (ficou a estimativa)</p></div></div>
        <div class="wz-kp"><div><b>+${fmtMoneyShort(tot)}</b><span>repactuação por mês (${ap} contrato(s) a pedir)</span></div><div><b>${fmtMoneyShort(S.carteira + S.cct.reduce((t, x) => t + x.K.imp, 0))}</b><span>carteira mensal atualizada</span></div><div><b>${S.carteira ? (tot / S.carteira * 100).toFixed(1).replace('.', ',') + '%' : '—'}</b><span>sobre a carteira</span></div></div>
        <p class="small">O painel, a leitura do período e o relatório já estão atualizados.</p>`;
      foot = `${err ? '<button class="btn ghost" id="wzErr">Ver os contratos com erro</button>' : ''}<button class="btn ghost" id="wzPn">Ver o painel</button><button class="btn primary" id="wzRp">Gerar o relatório</button>`;
    }
    const m = UI.modal({ title: 'Convenção coletiva — assistente', sub: esc((W.d.arquivo || '') + (info?.numero ? ' · ' + info.numero : '')), wide: true, body: topo + body, foot });
    const ir = n => DocComum.assistente(e, W.d, n);
    $('#wzFv', m)?.addEventListener('click', ev => { const l = $('#wzFl', m); l.hidden = !l.hidden; ev.currentTarget.textContent = l.hidden ? 'ver as funções' : 'recolher'; });
    $('#wzBk', m)?.addEventListener('click', () => { if (W.etapa === 2) W.sel = $$('#wzL input:checked', m).map(i => i.value); ir(W.etapa - 1); });
    $('#wzRel', m)?.addEventListener('click', () => { W.d = { ...W.d, cctInfo: null }; W.sel = null; DocComum._sug = { ...(DocComum._sug || {}), [W.d.id]: 1 }; DocComum._lerNoAssistente(e, W); });
    $('#wzStop', m)?.addEventListener('click', () => AuditCons.parar());
    $('#wzDes', m)?.addEventListener('click', () => { const nb = new Set(W.sel.filter(cod => DocComum.cobre(info, cs.find(c => c.codigo === cod) || {}).ok === false)); W.sel = $$('#wzL input:checked', m).map(i => i.value).filter(v => !nb.has(v)); ir(2); });
    $('#wzPn', m)?.addEventListener('click', () => { UI.closeModal(); location.hash = `#/empresa/${e.id}/painel`; });
    $('#wzRp', m)?.addEventListener('click', () => Report.dialog(e));
    $('#wzErr', m)?.addEventListener('click', () => { UI.closeModal(); const c = cs.find(x => W.res[x.codigo]?.erro); c && Consult.contrato360(e, c); });
    $('#wzSv', m)?.addEventListener('click', () => { UI.closeModal(); UI.toast(`Convenção ligada a ${nSel()} contrato(s). Impacto preliminar: ${fmtMoney(W.imp)}/mês. Para refinar, rode a auditoria depois.`, 'ok', 9000); DocComum._W = null; App.render(true); });
    $('#wzNx', m)?.addEventListener('click', async () => {
      if (W.etapa === 1) return ir(2);
      if (W.etapa === 2) { W.sel = $$('#wzL input:checked', m).map(i => i.value); if (!W.sel.length) return UI.toast('Marque ao menos um contrato.', 'warn'); await DocComum._salvar(e, W); return ir(3); }
      if (W.etapa === 3) {
        // retomada: contratos já analisados depois de ligar esta CCT não entram de novo (salvo se pedir para refazer)
        const desde = String(W.d.valePara?.em || ''), refazer = $('#wzRef', m)?.checked;
        const feitos = W.sel.filter(cod => { const c = cs.find(x => x.codigo === cod); return c && c.auditoria && !c.auditoria.manual && String(c.auditoria.em || '') > desde; });
        W.fila = refazer ? W.sel.slice() : W.sel.filter(cod => !feitos.includes(cod)); W.res = {}; W.fim = false;
        if (!refazer) feitos.forEach(cod => W.res[cod] = { ok: true, antes: true });
        if (!W.fila.length) { W.fila = W.sel.slice(); W.fim = true; return ir(5); }
        W.fila = refazer ? W.fila : W.sel.slice(); ir(4);
        const fila = W.fila.filter(cod => !W.res[cod]?.antes).map(cod => DB.get('contratos', (cs.find(c => c.codigo === cod) || {}).id)).filter(Boolean);
        AuditCons.rodar(null, e, fila, 'Auditoria com a CCT', { abrir: () => DocComum.assistente(e, W.d), onItem: (c, ok, er) => { W.res[c.codigo] = ok ? { ok: true } : { erro: er }; if ($('#modal .wz')) DocComum.assistente(e, W.d, 4); }, onFim: R => { W.fim = true; W.parado = !!AuditCons._parar && R.ok + R.erro.length < fila.length; if ($('#modal .wz')) { R.fechado = true; DocComum.assistente(e, W.d, 5); } } });
        return; }
      if (W.etapa === 4) return ir(5);
    });
    if (W.etapa === 1 && !info && !W.lendo) DocComum._lerNoAssistente(e, W);
  },
  async _lerNoAssistente(e, W) {
    W.lendo = true; if (!$('#modal .wz') || W.d.cctInfo) DocComum.assistente(e, W.d, 1);
    try { const nv = await DocComum.lerCCT(DB.get('documentos', W.d.id) || W.d); W.d = nv; W.sel = null; }
    catch (er) { UI.toast('IA: ' + er.message, 'bad', 9000); }
    W.lendo = false; if ($('#modal .wz')) DocComum.assistente(e, W.d, 1); else if (W.d.cctInfo) UI.toast('Convenção lida pela IA — clique em “Definir abrangência” na aba Documentos para continuar o assistente.', 'ok', 9000);
  },
  /** grava a abrangência (lista) e limpa a CCT das fichas dos contratos desvinculados */
  async _salvar(e, W) {
    const cs = empRecs('contratos', e.id), cur = DB.get('documentos', W.d.id) || W.d, antes = cs.filter(c => DocComum.vale(cur, c)).map(c => c.codigo);
    // mesma seleção de antes: mantém a data do vínculo (assim a auditoria continua dos que faltam)
    const igual = cur.valePara?.tipo === 'lista' && cur.valePara.em && [...cur.valePara.contratos].sort().join() === [...W.sel].sort().join();
    if (igual) { W.d = cur; return; }
    const nv = { ...cur, valePara: { tipo: 'lista', contratos: W.sel.slice(), em: new Date().toISOString() } }; await DB.save('documentos', nv); W.d = nv;
    if (DocComum._sug) delete DocComum._sug[nv.id];
    const sairam = cs.filter(c => antes.includes(c.codigo) && !W.sel.includes(c.codigo));
    const limpar = sairam.map(c => DB.get('contratos', c.id) || c).filter(c => c.auditoria?.cct);
    if (limpar.length) await DB.save('contratos', limpar.map(c => { const au = { ...c.auditoria }; delete au.cct; return { ...c, auditoria: au, cct: /^CCT /.test(c.cct || '') ? '' : c.cct }; }));
    if (sairam.length) UI.toast(`Desvinculada de ${sairam.length} contrato(s): ${sairam.map(c => c.codigo).slice(0, 8).join(', ')}${sairam.length > 8 ? '…' : ''}.`, 'ok', 7000);
  },
  /** abre o caminho certo: assistente para convenção coletiva; janela simples para ata/edital */
  definir(e, d) { return DocComum.ehCCT(d) ? DocComum.assistente(e, d) : DocComum.abrir(e, d); },
  /** aviso na aba Documentos */
  avisoHtml(e) {
    const sem = DocComum.semAbrangencia(e), com = empRecs('documentos', e.id).filter(d => d.valePara);
    if (!sem.length && !com.length) return '';
    return `<div class="notice ${sem.length ? 'warn' : 'soft'}">${icon(sem.length ? 'alert' : 'file')}<div><b>Documentos comuns a vários contratos</b> (convenção coletiva, tabela de repactuação, ata, edital…):<ul class="plain dc-av">${[...sem, ...com].map(d => `<li>${icon('file')} ${esc(d.arquivo || d.tipo || 'documento')} — <span class="${d.valePara ? '' : 't-warn'}">${d.valePara ? 'vale para ' + esc(DocComum.rotulo(d)) : 'ligado só ao ' + esc(d.contrato || '—')}</span> <button type="button" class="link small" data-dgver="${esc(d.id)}">${d.valePara ? 'Ver / alterar vinculados' : 'Definir vinculados'}</button></li>`).join('')}</ul></div></div>`;
  }
};

/* =====================================================================
   DOCUMENTO GERAL (vale para vários contratos/tomadores/estados/empresas):
   a abrangência é escolhida na juntada e a tela “Contratos vinculados”
   mostra quais contratos ficam ligados e por quê (dá para marcar/desmarcar).
   cfg = { modo: 'ia' | 'empresa' | 'uf' | 'tomador', uf, tomadores: [], empresas: [ids] }
   ===================================================================== */
const DocGeral = {
  MODOS: [['ia', 'Deixar a IA identificar pelo conteúdo'], ['empresa', 'Todos os contratos da empresa'], ['uf', 'Um estado'], ['tomador', 'Um ou mais tomadores']],
  ufs: e => [...new Set(empRecs('contratos', e.id).map(c => DocComum.ufContrato(c)).filter(Boolean))].sort(),
  tomadores: e => [...new Set(empRecs('contratos', e.id).map(c => tomadorBase(c)))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
  /** controles de abrangência (na juntada e na tela de vinculados) */
  cfgHtml(e, cfg = {}) {
    const modo = cfg.modo || 'ia', outras = DB.all('empresas').filter(x => x.id !== e.id && !x.arquivada).sort((a, b) => String(a.fantasia || a.razao).localeCompare(String(b.fantasia || b.razao), 'pt-BR'));
    return `<div class="dg-cfg">${DocGeral.MODOS.map(([k, l]) => `<label class="dg-op"><input type="radio" name="dgModo" value="${k}" ${modo === k ? 'checked' : ''}> ${esc(l)}</label>`).join('')}
      <div class="dg-sub" data-dgs="uf" ${modo === 'uf' ? '' : 'hidden'}><select id="dgUf">${DocGeral.ufs(e).map(u => `<option ${cfg.uf === u ? 'selected' : ''}>${u}</option>`).join('')}</select></div>
      <div class="dg-sub dg-tom" data-dgs="tomador" ${modo === 'tomador' ? '' : 'hidden'}>${DocGeral.tomadores(e).map(t => `<label><input type="checkbox" data-dgt="${esc(t)}" ${(cfg.tomadores || []).includes(t) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</div>
      ${outras.length ? `<details class="dg-emp" ${(cfg.empresas || []).length ? 'open' : ''}><summary>Também para outras empresas do escritório${(cfg.empresas || []).length ? ` (${cfg.empresas.length})` : ''}</summary>${outras.map(x => `<label><input type="checkbox" data-dge="${esc(x.id)}" ${(cfg.empresas || []).includes(x.id) ? 'checked' : ''}> ${esc(x.fantasia || x.razao)}</label>`).join('')}</details>` : ''}</div>`;
  },
  bindCfg(host, onChange) {
    $$('[name="dgModo"]', host).forEach(r => r.onchange = () => { $$('[data-dgs]', host).forEach(x => x.hidden = x.dataset.dgs !== r.value); onChange && onChange(); });
    $$('#dgUf, [data-dgt], [data-dge]', host).forEach(x => x.onchange = () => onChange && onChange());
  },
  lerCfg(host) {
    return { modo: $('[name="dgModo"]:checked', host)?.value || 'ia', uf: $('#dgUf', host)?.value || '', tomadores: $$('[data-dgt]:checked', host).map(x => x.dataset.dgt), empresas: $$('[data-dge]:checked', host).map(x => x.dataset.dge) };
  },
  /** por que cada contrato entra (ou não) */
  avaliar(e, d, cfg) {
    const emps = [e, ...(cfg.empresas || []).map(id => DB.get('empresas', id)).filter(Boolean)], out = [];
    const ativo = c => !/encerrad|rescindid|extint/i.test(c.status || '');
    const tab = (d.tabela || []).length > 1 ? TabelaCt.casar(e, TabelaCt.juntar(d.tabela)) : null;
    const ufD = DocComum.ufDe([d.tomador, d.arquivo].join(' ')), wD = TabelaCt.toks(String(d.tomador || '').replace(/v[aá]rios [oó]rg[aã]os.*/i, ''));
    emps.forEach(x => {
      const copia = x.id === e.id ? d : empRecs('documentos', x.id).find(y => y.origemDoc === d.id);
      empRecs('contratos', x.id).forEach(c => {
        let ok = false, motivo = '';
        if (cfg.modo === 'empresa') { ok = ativo(c); motivo = ok ? 'todos os contratos da empresa' : 'contrato encerrado'; }
        else if (cfg.modo === 'uf') { const u = DocComum.ufContrato(c); ok = !!u && u === cfg.uf; motivo = u ? `contrato em ${u}` : 'estado do contrato não identificado'; }
        else if (cfg.modo === 'tomador') { ok = (cfg.tomadores || []).includes(tomadorBase(c)); motivo = ok ? 'tomador escolhido' : 'outro tomador'; }
        else if (d.cctInfo) { const k = DocComum.cobre(d.cctInfo, c); ok = k.ok === true; motivo = k.motivo || (k.cobertas || []).length ? (k.motivo || `CCT cobre ${(k.cobertas || []).slice(0, 3).map(f => f.funcao || f).join(', ')}`) : (k.ok === false ? 'fora da categoria/base territorial da CCT' : 'a CCT não diz se cobre este contrato'); }
        else if (tab && x.id === e.id) { const r = tab.find(t => t.c && t.c.id === c.id); ok = !!r; motivo = r ? `linha da tabela: ${r.x.orgao} ${r.x.numero}` : 'não está na tabela'; }
        else if (ufD || wD.size) { const t = TabelaCt.toks([c.tomador, c.unidade].join(' ')), u = DocComum.ufContrato(c), com = [...wD].filter(z => t.has(z)); ok = (!ufD || u === ufD) && (!wD.size || com.length > 0); motivo = ok ? `órgão/estado citado no documento${com.length ? ': ' + com.slice(0, 3).join(', ') : ufD ? ': ' + ufD : ''}` : ufD && u && u !== ufD ? `documento de ${ufD}, contrato em ${u}` : 'órgão diferente do citado no documento'; }
        else motivo = 'a IA não identificou órgão nem estado no documento — marque à mão';
        const ja = copia?.valePara?.tipo === 'lista' ? copia.valePara.contratos.includes(c.codigo) : null;
        out.push({ e: x, c, ok: ja === null ? ok : ja, sug: ok, motivo, ja });
      });
    });
    return out;
  },
  /** tela “Contratos vinculados” */
  abrir(e, d, cfg, depois) {
    d = DB.get('documentos', d.id) || d; cfg = cfg || d.geral || { modo: 'ia' };
    const L = DocGeral.avaliar(e, d, cfg), grp = {};
    L.forEach((l, i) => { const k1 = l.e.fantasia || l.e.razao, k2 = DocComum.ufContrato(l.c) || '—', k3 = tomadorBase(l.c); ((grp[k1] ||= {})[k2] ||= {})[k3] ||= []; grp[k1][k2][k3].push(i); });
    const ord = (a, b) => String(L[a].c.codigo).localeCompare(String(L[b].c.codigo), 'pt-BR', { numeric: true });
    const lin = i => { const l = L[i]; return `<label class="dg-ct ${l.ok ? 'on' : ''}"><input type="checkbox" data-dgc="${i}" ${l.ok ? 'checked' : ''}><b>${esc(l.c.codigo)}</b> <span>${esc(l.c.numero || '').slice(0, 22)} · ${esc((l.c.unidade || l.c.objeto || '').slice(0, 60))}</span><small class="${l.sug ? '' : 'muted'}">${l.ja !== null && l.ja !== l.sug ? (l.ja ? 'já vinculado · ' : 'desvinculado à mão · ') : ''}${esc(l.motivo)}</small></label>`; };
    const body = `<div class="dg-top"><div><b>${esc(d.arquivo || d.tipo || 'documento')}</b><small class="muted">${esc(d.tipo || '')}</small></div><span class="muted small" id="dgN"></span></div>
      <details class="dg-abr"><summary>Abrangência: <b>${esc((DocGeral.MODOS.find(m => m[0] === cfg.modo) || [, ''])[1])}${cfg.modo === 'uf' ? ' — ' + esc(cfg.uf) : cfg.modo === 'tomador' ? ' — ' + (cfg.tomadores || []).length + ' tomador(es)' : ''}</b>${(cfg.empresas || []).length ? ` · + ${cfg.empresas.length} empresa(s)` : ''} <span class="link small">alterar</span></summary>${DocGeral.cfgHtml(e, cfg)}<button class="btn ghost sm" id="dgRe">${icon('sync')} Recalcular</button></details>
      <div class="btn-row"><button class="link small" id="dgTodos">marcar todos</button> · <button class="link small" id="dgNenhum">desmarcar todos</button> · <button class="link small" id="dgSug">voltar à sugestão</button></div>
      <div class="dg-lista">${Object.entries(grp).map(([emp, ufs]) => `<h4 class="sec">${esc(emp)}</h4>${Object.entries(ufs).sort().map(([uf, toms]) => `<div class="dg-uf"><b class="dg-ufl">${esc(uf)}</b>${Object.entries(toms).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR')).map(([t, is]) => `<div class="dg-tm"><div class="dg-tml">${esc(t)}</div>${is.sort(ord).map(lin).join('')}</div>`).join('')}</div>`).join('')}`).join('')}</div>`;
    const m = UI.modal({ title: 'Contratos vinculados', sub: 'O documento aparece em “Arquivos no Drive” de cada contrato marcado', wide: true, body,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="dgOk">${icon('check')} Vincular</button>` });
    const conta = () => { const n = $$('[data-dgc]:checked', m).length; $('#dgN', m).textContent = `${n} de ${L.length} contrato(s) marcados`; $$('[data-dgc]', m).forEach(x => x.closest('.dg-ct').classList.toggle('on', x.checked)); };
    $$('[data-dgc]', m).forEach(x => x.onchange = conta); conta();
    $('#dgTodos', m).onclick = () => { $$('[data-dgc]', m).forEach(x => x.checked = true); conta(); };
    $('#dgNenhum', m).onclick = () => { $$('[data-dgc]', m).forEach(x => x.checked = false); conta(); };
    $('#dgSug', m).onclick = () => { $$('[data-dgc]', m).forEach(x => x.checked = L[+x.dataset.dgc].sug); conta(); };
    DocGeral.bindCfg(m);
    $('#dgRe', m).onclick = () => { const nc = DocGeral.lerCfg(m); UI.closeModal(); DocGeral.abrir(e, { ...d, valePara: null }, nc, depois); };
    $('#dgOk', m).onclick = async () => {
      const sel = $$('[data-dgc]:checked', m).map(x => L[+x.dataset.dgc]), em = new Date().toISOString(), por = {};
      [e.id, ...(cfg.empresas || [])].forEach(id => por[id] = []); sel.forEach(l => (por[l.e.id] ||= []).push(l.c.codigo));
      const salvar = [];
      Object.entries(por).forEach(([id, cods]) => {
        if (id === e.id) return salvar.push({ ...d, contrato: d.contrato && cods.includes(d.contrato) ? d.contrato : '', geral: cfg, valePara: { tipo: 'lista', contratos: cods, em } });
        const cp = empRecs('documentos', id).find(y => y.origemDoc === d.id);
        if (!cp && !cods.length) return;
        const base = cp || { empresaId: id, origemDoc: d.id, arquivo: d.arquivo, link: d.link, fileId: d.fileId, tipo: d.tipo, numero: d.numero, tomador: d.tomador, paginas: d.paginas, pecas: d.pecas, cctInfo: d.cctInfo, legibilidade: d.legibilidade };
        salvar.push({ ...base, contrato: '', geral: cfg, valePara: { tipo: 'lista', contratos: cods, em } });
      });
      await DB.save('documentos', salvar);
      UI.closeModal(); UI.toast(`Documento vinculado a ${sel.length} contrato(s)${Object.keys(por).length > 1 ? ` em ${Object.values(por).filter(x => x.length).length} empresa(s)` : ''}.`, 'ok', 7000); App.render(true);
      const nd = DB.get('documentos', d.id);
      if (DocComum.ehCCT(nd) && nd.cctInfo && por[e.id].length) setTimeout(() => DocComum.assistente(e, nd, 3), 300); // CCT: segue para o impacto nos custos
      else depois && depois();
    };
  },
  /** botão “Ver / alterar vinculados” na aba Documentos */
  ver(e, d) {
    if ((d.tabela || []).length > 1 || /controle de contratos/i.test(d.tipo || '')) return TabelaCt.abrir(e, d);
    if (DocComum.ehCCT(d) && !d.cctInfo) return DocComum.assistente(e, d); // a CCT ainda não foi lida: o assistente lê e sugere
    return DocGeral.abrir(e, d);
  }
};
const quemJuntou = (v, r) => { const em = v || r?.updatedBy || ''; if (!em || em === 'local') return '<span class="muted">—</span>'; const nm = Session.user?.email === em && Session.user.nome ? Session.user.nome : em.split('@')[0]; return `<span title="${esc(em)}">${esc(nm)}</span>`; };
/* =====================================================================
   CONSULTA DE CNPJ (dados públicos da Receita Federal via BrasilAPI)
   ===================================================================== */
const RFB = {
  async lookup(cnpj) {
    const d = onlyDigits(cnpj);
    if (!validCNPJ(d)) throw new Error('CNPJ inválido (confira os dígitos).');
    let j = null;
    try { const r = await fetch('https://brasilapi.com.br/api/cnpj/v1/' + d); if (r.status === 404) throw new Error('CNPJ não encontrado na base da Receita.'); if (r.ok) j = RFB.deBrasilApi(await r.json()); } catch (e) { if (/não encontrado/.test(e.message)) throw e; }
    if (!j && Session.remote) { try { j = RFB.deBrasilApi(await api('cnpj', { cnpj: d })); } catch { } }
    if (!j) { try { const r = await fetch('https://open.cnpja.com/office/' + d); if (r.ok) j = RFB.deCnpja(await r.json()); } catch { } }
    if (!j) throw new Error('Consulta indisponível no momento. Tente de novo em instantes.');
    j.cnpj = d; return j;
  },
  cap: s => String(s || '').toLowerCase().replace(/(^|\s|\/|-)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(De|Da|Do|Das|Dos|E)\b/g, w => w.toLowerCase()).replace(/\b(Ltda|Me|Epp|Eireli|S\/a|Sa)\b/gi, w => w.toUpperCase()),
  deBrasilApi(o) {
    const end = [[o.descricao_tipo_de_logradouro, o.logradouro].filter(Boolean).join(' '), o.numero, o.complemento, o.bairro, [o.municipio, o.uf].filter(Boolean).join('/'), o.cep ? 'CEP ' + String(o.cep).replace(/(\d{5})(\d{3})/, '$1-$2') : ''].filter(x => x && String(x).trim()).join(', ');
    const tel = String(o.ddd_telefone_1 || '').replace(/\D/g, '');
    return {
      razao: o.razao_social || '', fantasia: o.nome_fantasia || '', segmento: [o.cnae_fiscal, o.cnae_fiscal_descricao].filter(Boolean).join(' — '),
      situacao: o.descricao_situacao_cadastral || '', abertura: parseDate(o.data_inicio_atividade), porte: o.porte || o.descricao_porte || '',
      capital: num(o.capital_social), endereco: RFB.cap(end).replace(/Cep /, 'CEP ').replace(/\/([a-z]{2})\b/gi, (m, u) => '/' + u.toUpperCase()), telefone: tel ? tel.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3') : '', email: (o.email || '').toLowerCase(),
      socios: (o.qsa || []).map(s => `${RFB.cap(s.nome_socio || s.nome)}${s.qualificacao_socio ? ' — ' + s.qualificacao_socio : ''}`).join('\n'), natureza: o.natureza_juridica || ''
    };
  },
  deCnpja(o) {
    const a = o.address || {};
    return {
      razao: o.company?.name || '', fantasia: o.alias || '', segmento: [o.mainActivity?.id, o.mainActivity?.text].filter(Boolean).join(' — '),
      situacao: o.status?.text || '', abertura: parseDate(o.founded), porte: o.company?.size?.text || '', capital: num(o.company?.equity),
      endereco: [a.street, a.number, a.details, a.district, [a.city, a.state].filter(Boolean).join('/'), a.zip ? 'CEP ' + a.zip : ''].filter(Boolean).join(', '),
      telefone: o.phones?.[0] ? `(${o.phones[0].area}) ${o.phones[0].number}` : '', email: o.emails?.[0]?.address || '',
      socios: (o.company?.members || []).map(m => `${m.person?.name}${m.role?.text ? ' — ' + m.role.text : ''}`).join('\n')
    };
  },
  siglaDe(razao) {
    const ws = norm(razao).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter(w => w.length > 1 && !['de', 'da', 'do', 'das', 'dos', 'e', 'ltda', 'me', 'epp', 'sa', 'eireli', 'servicos', 'comercio'].includes(w));
    const first = ws[0] || 'CT';
    return (first.length <= 4 ? first : ws.slice(0, 3).map(w => w[0]).join('')).toUpperCase();
  },
  /** adiciona o botão "Buscar na Receita" ao formulário */
  attach(m, coll) {
    const fk = coll === 'empresas' ? 'cnpj' : 'doc';
    const inp = $('#f_' + fk, m); if (!inp) return;
    const fld = inp.closest('.fld');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost sm rfb-btn'; b.innerHTML = icon('search') + ' Buscar na Receita';
    fld.appendChild(b);
    const set = (k, v, force) => { const el = $('#f_' + k, m); if (!el || v === null || v === undefined || v === '') return; if (!force && el.value && !isGap(el.value)) return; el.value = k === 'abertura' ? (parseDate(v) || '') : k === 'capital' ? num(v).toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : v; el.classList.add('filled'); };
    const run = async () => {
      if (coll === 'clientes' && onlyDigits(inp.value).length !== 14) return UI.toast('A consulta à Receita funciona para CNPJ (pessoa jurídica).', 'warn');
      b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Consultando…';
      try {
        const j = await RFB.lookup(inp.value); inp.value = fmtDoc(j.cnpj);
        if (coll === 'empresas') { ['razao', 'fantasia', 'segmento', 'situacao', 'abertura', 'porte', 'capital', 'endereco', 'telefone', 'email', 'socios'].forEach(k => set(k, j[k], true)); if (!$('#f_sigla', m).value) $('#f_sigla', m).value = RFB.siglaDe(j.fantasia || j.razao); }
        else { set('nome', j.razao, true); set('endereco', j.endereco); set('telefone', j.telefone); set('email', j.email); const t = $('#f_tipo', m); if (t) t.value = 'Pessoa jurídica'; }
        UI.toast(`Dados da Receita carregados${j.situacao ? ' · situação: ' + j.situacao : ''}.`, /ativa/i.test(j.situacao || 'ativa') ? 'ok' : 'warn', 5000);
      } catch (e) { UI.toast(e.message, 'bad', 5000); }
      finally { b.disabled = false; b.innerHTML = icon('search') + ' Buscar na Receita'; }
    };
    b.onclick = run;
    inp.addEventListener('input', () => { if (onlyDigits(inp.value).length === 14 && validCNPJ(inp.value) && !$(coll === 'empresas' ? '#f_razao' : '#f_nome', m).value) run(); });
  }
};
/* =====================================================================
   CONEXÃO COM O ESCRITÓRIO — como a conexão com a repartição do
   Custódia Digital. O administrador conecta UMA VEZ a conta Google do
   escritório; depois disso todos os usuários habilitados já entram
   conectados. Arquivos vão para o Drive do escritório e a IA usa a chave
   do escritório, embora todo o código fique na conta da efstech.
   ===================================================================== */
const Escritorio = {
  st: null, erro: null,
  get conectado() { return !!this.st?.conectado; },
  redirectUri: () => location.origin + location.pathname,
  async check() {
    if (!Session.remote || !Session.isStaff) return;
    try { Escritorio.st = await api('escStatus'); Escritorio.erro = null; }
    catch (e) { Escritorio.erro = e.message; if (/desconhecida/i.test(e.message)) Escritorio.st = { conectado: false, desatualizado: true }; }
    Escritorio.badge();
  },
  /** login do Google (janela) com a conta do escritório → código → servidor guarda a autorização */
  conectar() {
    if (!CONFIG.GOOGLE_CLIENT_ID) return UI.toast('Preencha o GOOGLE_CLIENT_ID no config.js.', 'bad');
    const state = 'afesc' + Math.random().toString(36).slice(2);
    ls.set('escState', state);
    const p = new URLSearchParams({ client_id: CONFIG.GOOGLE_CLIENT_ID, redirect_uri: Escritorio.redirectUri(), response_type: 'code', scope: 'https://www.googleapis.com/auth/drive.file', access_type: 'offline', prompt: 'consent select_account', include_granted_scopes: 'true', state });
    const url = 'https://accounts.google.com/o/oauth2/v2/auth?' + p;
    const w = window.open(url, 'afesc', 'width=520,height=680');
    if (!w) { location.href = url; return; } // janela bloqueada: segue na mesma aba
    UI.toast('Entre com a conta Google do escritório na janela que abriu.', 'ok', 6000);
  },
  /** chamado quando a janela do Google volta com o código */
  async receber(code, state) {
    if (!code || state !== ls.get('escState')) return UI.toast('Conexão cancelada ou expirada. Tente de novo.', 'warn');
    ls.del('escState');
    try { Escritorio.st = await api('escConectar', { code, redirectUri: Escritorio.redirectUri() }); UI.toast('Conta do escritório conectada: ' + Escritorio.st.conta + '. Todos os usuários habilitados já estão conectados.', 'ok', 7000); }
    catch (e) { UI.toast(e.message, 'bad', 9000); }
    Escritorio.badge(); App.render();
  },
  /** sidebar: “Conectado ao escritório ●” (como o status da repartição no Custódia) */
  badge() {
    const h = $('#conexSlot'); if (!h) return;
    if (!Session.remote) { h.innerHTML = ''; return; }
    const s = Escritorio.st || {};
    h.innerHTML = `<div class="drive-card ${s.conectado ? 'on' : ''}"><div class="drive-row"><span class="dot ${s.conectado ? 'ok' : 'off'}"></span><div><b>${s.conectado ? 'Conectado ao escritório' : 'Escritório não conectado'}</b><small>${s.conectado ? esc(s.conta) + (s.ia ? ' · IA ativa' : '') : Escritorio.erro ? 'sem resposta do servidor' : 'Drive e IA indisponíveis'}</small></div></div>${s.conectado && s.pasta ? `<a class="side-btn mini" href="${esc(s.pasta)}" target="_blank" rel="noopener">${icon('link')} Pasta no Drive</a>` : ''}${!s.conectado && Session.isAdmin ? `<button class="side-btn mini" id="escSideBtn">Conectar</button>` : ''}</div>`;
    $('#escSideBtn')?.addEventListener('click', Escritorio.conectar);
  },
  /** tela de bloqueio enquanto o escritório não estiver conectado */
  gate(v) {
    App.crumbs([{ t: 'Conectar ao escritório' }]);
    const adm = Session.isDev, des = Escritorio.st?.desatualizado;
    v.innerHTML = `<div class="gate"><img src="${BRAND.logoDark}" alt="" class="gate-logo"><div class="caption dark">${BRAND.caption}</div>
      <h1>Conectar ao escritório</h1>
      ${des ? `<div class="notice">${icon('alert')}<div>O servidor (Apps Script) ainda está na versão anterior. Cole o novo <b>Codigo.gs</b> e publique uma <b>Nova versão</b> da implantação.</div></div>` : ''}
      ${adm ? `<p>Para começar, conecte a <b>conta Google do escritório</b>. Os documentos que a equipe juntar serão guardados no Google Drive dessa conta, e a leitura por IA usará a chave dela — o app só guarda os cadastros.</p>
        <ol class="steps left"><li>Clique em <b>Conectar conta do escritório</b>.</li><li>Na janela do Google, entre com <b>a conta do escritório</b> (ex.: amorimfirmo.adv@gmail.com) e clique em <b>Continuar / Permitir</b>.</li><li>Pronto: daqui em diante todos os usuários habilitados entram já conectados.</li></ol>
        <button class="btn primary big" id="gateBtn" ${des ? 'disabled' : ''}>${icon('link')} Conectar conta do escritório</button>
        <p class="muted small">O app só terá acesso aos arquivos que ele mesmo criar no Drive (permissão “drive.file”). Dá para desconectar a qualquer momento em Gestão do App › Sistema.</p>`
      : `<p>O administrador ainda não conectou a conta do escritório. Assim que ele conectar, você terá acesso automaticamente — basta recarregar esta página.</p><button class="btn ghost" id="gateRe">${icon('sync')} Verificar de novo</button>`}
    </div>`;
    $('#gateBtn')?.addEventListener('click', Escritorio.conectar);
    $('#gateRe')?.addEventListener('click', async () => { await Escritorio.check(); App.render(); });
  },
  /** cartão em Gestão do App › Sistema */
  cardHtml() {
    if (!Session.remote) return `<p class="muted small">Disponível com o servidor conectado.</p>`;
    const s = Escritorio.st || {};
    return `<p class="muted small">Como a repartição no Custódia Digital: tudo o que a equipe junta vai para o <b>Google Drive da conta do escritório</b> e a IA usa a <b>chave do escritório</b>. O código e os cadastros ficam no app (efstech).</p>
      <div class="conn"><span class="dot ${s.conectado ? 'ok' : 'off'}"></span><div><b>Google Drive do escritório</b><small>${s.conectado ? esc(s.conta) + (s.pasta ? ` · <a href="${esc(s.pasta)}" target="_blank" rel="noopener">abrir pasta</a>` : '') : 'não conectado'}</small></div><button class="btn ghost sm" id="escCon">${s.conectado ? 'Trocar conta' : 'Conectar'}</button>${s.conectado ? `<button class="btn ghost sm danger-text" id="escDes">Desconectar</button>` : ''}</div>
      <div class="conn"><span class="dot ${s.ia ? 'ok' : 'off'}"></span><div><b>IA para leitura de documentos (Gemini)</b><small>${s.ia ? 'chave do escritório configurada (' + esc(s.iaMascara) + ')' + (s.iaModelo ? ' · modelo ' + esc(s.iaModelo) + ' (escolhido automaticamente)' : '') : 'sem chave — os documentos são guardados, mas não lidos'}</small></div><button class="btn ghost sm" id="escIA">Configurar</button></div>`;
  },
  bindCard(el) {
    $('#escCon', el)?.addEventListener('click', Escritorio.conectar);
    $('#escDes', el)?.addEventListener('click', async () => {
      if (!await UI.confirm('Desconectar a conta do escritório? A equipe deixa de conseguir juntar documentos até conectar de novo. Os arquivos já guardados continuam no Drive do escritório.', 'Desconectar')) return;
      try { Escritorio.st = await api('escDesconectar'); Escritorio.badge(); App.render(); } catch (e) { UI.toast(e.message, 'bad'); }
    });
    $('#escIA', el)?.addEventListener('click', () => {
      const conta = Escritorio.st?.conta;
      const m = UI.modal({ title: 'Chave do Gemini do escritório', body: `<ol class="steps"><li>Abra o <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> entrando com a conta do escritório${conta ? ` (<b>${esc(conta)}</b>)` : ''} — a cota e o custo da IA ficam nessa conta.</li><li>Clique em <b>Create API key</b> e copie a chave.</li><li>Cole abaixo e clique em Testar e salvar.</li></ol>
        <div class="fld full"><label>Chave</label><input id="iaK" type="password" autocomplete="off" placeholder="AIza…"></div>
        <div class="notice soft">${icon('alert')}<div><b>Sigilo dos contratos:</b> no plano gratuito do Gemini, o Google pode usar o conteúdo enviado para melhorar os produtos dele. Para documentos de clientes, ative o faturamento no projeto da chave (AI Studio › Billing) — custa centavos por documento e o conteúdo deixa de ser usado pelo Google.</div></div>
        <p class="muted small">A chave fica guardada no servidor, nunca no navegador.</p>`, foot: `<button class="btn ghost danger-text" id="iaDel">Remover chave</button><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="iaOk">Testar e salvar</button>` });
      $('#iaOk', m).onclick = async () => { const b = $('#iaOk', m); b.disabled = true; b.textContent = 'Testando…'; try { Escritorio.st = await apiT('iaChave', { chave: $('#iaK').value.trim() }, 120000); UI.closeModal(); UI.toast('Chave do Gemini do escritório salva e testada' + (Escritorio.st.iaModelo ? ' · modelo ' + Escritorio.st.iaModelo : '') + '.'); App.render(true); Escritorio.badge(); } catch (err) { UI.toast(err.message, 'bad', 6000); b.disabled = false; b.textContent = 'Testar e salvar'; } };
      $('#iaDel', m).onclick = async () => { try { Escritorio.st = await api('iaChave', { chave: '' }); UI.closeModal(); App.render(true); Escritorio.badge(); } catch (err) { UI.toast(err.message, 'bad'); } };
    });
  }
};

/* retorno do login do Google (janela ou mesma aba) */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.get('state') || !/^afesc/.test(q.get('state'))) return;
  const msg = { afesc: true, code: q.get('code'), state: q.get('state'), error: q.get('error') };
  history.replaceState(null, '', location.pathname + location.hash);
  if (window.opener && window.opener !== window) { try { window.opener.postMessage(msg, location.origin); } catch { } document.documentElement.innerHTML = '<p style="font:16px sans-serif;padding:40px;text-align:center">Conta conectada. Pode fechar esta janela.</p>'; setTimeout(() => window.close(), 300); window.__afPopup = true; }
  else ls.set('escPend', msg);
})();
window.addEventListener('message', e => { if (e.origin === location.origin && e.data?.afesc) { if (e.data.error) UI.toast('Conexão cancelada.', 'warn'); else Escritorio.receber(e.data.code, e.data.state); } });
/* =====================================================================
   CADASTRAR PROCESSOS PELOS ARQUIVOS — arraste petições, decisões ou a
   cópia dos autos: a IA lê, o app preenche o cadastro do processo (você
   confere) e guarda os arquivos no Drive do escritório em
   Judicial (processos) / Área / Processo.
   ===================================================================== */
const JudDocs = {
  fila: [],
  POLOS: SCHEMAS.processos.fields.find(f => f.k === 'polo').opts,
  FASES: SCHEMAS.processos.fields.find(f => f.k === 'fase').opts,
  ATIVO: /autor|requerente|reclamante|exequente|impetrante|querelante|assistente|vitima|vítima/i,

  open(alvo) {
    JudDocs.fila = []; JudDocs.alvo = alvo || null;
    const remoto = Session.remote && Escritorio.conectado, ia = remoto && Escritorio.st.ia;
    const m = UI.modal({
      title: alvo ? 'Juntar arquivos ao processo' : 'Cadastrar processos pelos arquivos', sub: alvo ? esc(fmtCNJ(alvo.numero)) : 'Petições, decisões, sentenças, atas, intimações ou a cópia integral dos autos (PDF)', wide: true,
      body: `<div class="drop" id="drop">${icon('upload')}<b>Arraste aqui os arquivos ou a pasta</b><span>${alvo ? 'Os arquivos vão para a pasta deste processo no Drive do escritório; a IA aponta movimentações e prazos novos.' : 'Pode juntar arquivos de vários processos de uma vez: o app separa por número do processo, preenche o cadastro para você conferir e organiza tudo no Drive por área.'}</span>
        <div class="btn-row center"><label class="btn ghost sm">Escolher arquivos<input type="file" multiple hidden id="dFiles" accept=".pdf,.png,.jpg,.jpeg,.zip"></label><label class="btn ghost sm">Escolher pasta<input type="file" hidden id="dDir" webkitdirectory multiple></label></div></div>
        <div id="dList"></div>
        <div class="dopts">
          <label class="switch"><input type="checkbox" id="jDrive" ${remoto ? 'checked' : 'disabled'}><span></span>Guardar no Google Drive do escritório (Judicial › Área › Processo)</label>
          <label class="switch"><input type="checkbox" id="jIA" ${ia ? 'checked' : 'disabled'}><span></span>Ler com IA e preencher o cadastro (número, partes, vara, classe, valor, movimentações, audiências e prazos)</label>
          ${!Session.remote ? '<p class="muted small">No modo local, o app só identifica o número do processo pelo nome do arquivo.</p>' : !Escritorio.conectado ? '<p class="muted small">Conecte a conta do escritório (Gestão do App › Sistema) para guardar no Drive e ler com IA.</p>' : !ia ? '<p class="muted small">Cadastre a chave do Gemini do escritório (Gestão do App › Sistema) para a leitura por IA.</p>' : ''}
        </div>`,
      foot: `<span class="muted small" id="dCount"></span><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="dGo" disabled>${icon('sparkle')} Processar</button>`
    });
    const add = async files => {
      for (const f of files) {
        const ext = (f.name.split('.').pop() || '').toLowerCase();
        if (ext === 'zip') { try { for (const z of await XLSX.unzip(await f.arrayBuffer())) { const nm = z.name.split('/').pop(), ex = nm.split('.').pop().toLowerCase(); if (['pdf', 'png', 'jpg', 'jpeg'].includes(ex) && !nm.startsWith('.')) Docs.fila.push({ file: new File([z.data], nm, { type: ex === 'pdf' ? 'application/pdf' : 'image/' + (ex === 'jpg' ? 'jpeg' : ex) }), path: z.name, st: 'na fila' }); } } catch (err) { UI.toast('Não consegui abrir ' + f.name, 'bad'); } continue; }
        if (ext === 'rar') { UI.toast(`${f.name}: descompacte o .rar antes.`, 'warn'); continue; }
        if (!['pdf', 'png', 'jpg', 'jpeg'].includes(ext) || f.name.startsWith('.')) continue;
        if (Docs.fila.some(x => x.file.name === f.name && x.file.size === f.size)) continue;
        Docs.fila.push({ file: f, path: f.webkitRelativePath || f.name, st: 'na fila' });
      }
      Docs.drawList();
    };
    Docs.fila = [];
    const walk = (entry, out) => new Promise(res => {
      if (entry.isFile) entry.file(f => { out.push(f); res(); }, res);
      else if (entry.isDirectory) { const rd = entry.createReader(), all = []; const next = () => rd.readEntries(async es => { if (!es.length) { for (const x of all) await walk(x, out); res(); } else { all.push(...es); next(); } }, res); next(); }
      else res();
    });
    const dz = $('#drop', m);
    ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('over'); }));
    dz.addEventListener('dragleave', () => dz.classList.remove('over'));
    dz.addEventListener('drop', async e => { e.preventDefault(); dz.classList.remove('over'); const it = [...(e.dataTransfer.items || [])].map(i => i.webkitGetAsEntry && i.webkitGetAsEntry()).filter(Boolean); if (it.length) { const out = []; for (const x of it) await walk(x, out); add(out); } else add([...e.dataTransfer.files]); });
    $('#dFiles', m).onchange = ev => add([...ev.target.files]);
    $('#dDir', m).onchange = ev => add([...ev.target.files]);
    $('#dGo', m).onclick = () => JudDocs.processar({ drive: $('#jDrive', m).checked, ia: $('#jIA', m).checked });
  },

  async processar(opt) {
    const go = $('#dGo'); go.disabled = true; go.innerHTML = icon('sync', 'spin') + ' Processando…';
    $$('[data-rmf]').forEach(b => b.remove());
    const e0 = escritorio(), alvo = JudDocs.alvo, res = [];
    const destinoAlvo = alvo ? { tipo: 'processo', area: alvo.area, key: alvo.id, nome: JudDocs.nomePasta(alvo) } : null;
    for (const x of Docs.fila) {
      const set = (st, cls) => { x.st = st; x.cls = cls; Docs.drawList(); };
      const r = { nome: x.file.name, path: x.path };
      try {
        if (opt.drive) {
          if (x.file.size > 30 * 1048576) throw new Error('arquivo acima de 30 MB');
          let leitura = null;
          if (opt.ia) { set('preparando a leitura…', 'busy'); leitura = await PdfLeve.preparar(x.file, { modo: 'processo', inicio: 25, fim: 15 }); r.leitura = leitura; }
          set(opt.ia ? 'guardando no Drive e lendo com IA…' : 'guardando no Drive…', 'busy');
          const up = await juntarELer({ modo: 'processo', destino: destinoAlvo, nome: x.file.name, mime: x.file.type || 'application/pdf', base64: await Docs.b64(x.file), ler: opt.ia, leitura, contexto: { escritorio: e0.nome || 'Amorim Firmo', advogado: e0.advogado || '', oab: e0.oab || '' } }, t => set(t, 'busy'));
          r.link = up.url; r.fileId = up.id; r.ia = up.ia || null; if (up.iaErro) r.iaErro = up.iaErro; if (up.pasta) r.pasta = up.pasta;
        }
        r.num = onlyDigits(r.ia?.numero || ''); if (r.num.length !== 20) { const mm = x.file.name.match(/\d{7}[-.\s_]?\d{2}[-.\s_]?\d{4}[-.\s_]?\d[-.\s_]?\d{2}[-.\s_]?\d{4}/); r.num = mm ? onlyDigits(mm[0]) : ''; }
        set(r.iaErro ? (r.link ? 'guardado' : 'pronto') + ' (IA: ' + r.iaErro.slice(0, 50) + ')' : r.ia ? 'lido' + (r.num ? ' · ' + fmtCNJ(r.num) : '') : r.link ? 'guardado' : 'pronto', r.iaErro ? 'err' : 'ok');
      } catch (err) { r.erro = err.message; set('erro: ' + err.message, 'err'); }
      res.push(r);
    }
    const ok = res.filter(r => !r.erro), erros = res.filter(r => r.erro);
    if (erros.length) UI.toast(erros.map(r => r.nome + ': ' + r.erro).join(' · '), 'bad', 8000);
    if (!ok.length) return;
    UI.closeModal();
    // agrupa por processo
    let grupos;
    if (alvo) grupos = [{ num: onlyDigits(alvo.numero), arquivos: ok, alvo }];
    else {
      const map = {}; ok.filter(r => r.num).forEach(r => (map[r.num] = map[r.num] || []).push(r));
      let sem = ok.filter(r => !r.num);
      grupos = Object.entries(map).map(([num, arquivos]) => ({ num, arquivos }));
      // arquivo sem número (procuração, documento pessoal…): vai para o processo com as mesmas partes
      const nomesDo = arqs => new Set(arqs.flatMap(a => (a.ia?.partes || []).map(p => norm(p.nome))).filter(Boolean));
      sem = sem.filter(r => {
        const meus = (r.ia?.partes || []).map(p => norm(p.nome)).filter(Boolean);
        const alvoG = grupos.length === 1 ? grupos[0] : grupos.find(g => meus.some(n => nomesDo(g.arquivos).has(n)));
        if (alvoG) { alvoG.arquivos.push(r); return false; } return true;
      });
      if (sem.length) grupos.push({ num: '', arquivos: sem });
      grupos.forEach(g => g.alvo = g.num ? DB.all('processos').find(p => onlyDigits(p.numero) === g.num) || null : null);
    }
    JudDocs.grupos = grupos; JudDocs.revisar(0);
  },

  /** junta as leituras de vários arquivos do mesmo processo (a primeira informação encontrada vale) */
  fundir(arqs) {
    const ia = {}; const lidos = arqs.map(a => a.ia).filter(Boolean);
    const ordem = ['Petição inicial', 'Cópia integral dos autos', 'Denúncia', 'Inquérito', 'Sentença', 'Acórdão', 'Decisão'];
    lidos.sort((a, b) => (ordem.indexOf(a.tipoDocumento) + 1 || 99) - (ordem.indexOf(b.tipoDocumento) + 1 || 99));
    ['numero', 'tribunal', 'orgao', 'comarca', 'classe', 'assunto', 'area', 'valorCausa', 'distribuicao', 'fase', 'resumo', 'pedidos'].forEach(k => { const v = lidos.map(l => l[k]).find(v => v !== null && v !== undefined && v !== ''); if (v !== undefined) ia[k] = v; });
    ia.segredo = lidos.some(l => l.segredo === true);
    const partes = []; let cIdx = null;
    lidos.forEach(l => (l.partes || []).forEach((p, i) => {
      if (!p || !p.nome) return;
      let j = partes.findIndex(x => (p.doc && onlyDigits(x.doc) === onlyDigits(p.doc)) || norm(x.nome) === norm(p.nome));
      if (j < 0) { partes.push({ ...p }); j = partes.length - 1; } else Object.keys(p).forEach(k => { if (!partes[j][k] && p[k]) partes[j][k] = p[k]; });
      if (l.clienteIndice === i && cIdx === null) cIdx = j;
    }));
    ia.partes = partes; ia.clienteIndice = cIdx;
    const seen = new Set(); ia.movimentacoes = [];
    lidos.forEach(l => (l.movimentacoes || []).forEach(mv => { const d = parseDate(mv.data), k = d + '|' + norm(mv.titulo); if (!d || !mv.titulo || seen.has(k)) return; seen.add(k); ia.movimentacoes.push({ ...mv, data: d }); }));
    ia.movimentacoes.sort((a, b) => a.data.localeCompare(b.data));
    const seen2 = new Set(); ia.compromissos = [];
    lidos.forEach(l => (l.compromissos || []).forEach(c => { const d = parseDate(c.data), k = d + '|' + norm(c.descricao); if (!d || seen2.has(k) || daysUntil(d) < 0) return; seen2.add(k); ia.compromissos.push({ ...c, data: d }); }));
    ia.tipos = [...new Set(lidos.map(l => l.tipoDocumento).filter(Boolean))];
    // peças principais (data + resumo) viram movimentações da linha do tempo
    const seen3 = new Set(); ia.pecas = [];
    lidos.forEach(l => (l.pecas || []).forEach(pc => { const d = parseDate(pc.data); if (!pc.tipo) return; const k = (d || '') + '|' + norm(pc.tipo); if (seen3.has(k)) return; seen3.add(k); ia.pecas.push({ ...pc, data: d }); }));
    ia.pecas.sort((a, b) => String(a.data || '9').localeCompare(String(b.data || '9')));
    ia.pecas.filter(pc => pc.data).forEach(pc => {
      const titulo = pc.tipo + (pc.instancia && !/1/.test(pc.instancia) ? ` (${pc.instancia})` : ''), k = pc.data + '|' + norm(titulo);
      if (!ia.movimentacoes.some(mv => mv.data === pc.data && (norm(mv.titulo).includes(norm(pc.tipo).split(' ')[0]) || norm(pc.tipo).includes(norm(mv.titulo))))) ia.movimentacoes.push({ data: pc.data, titulo, descricao: pc.resumo || '' });
    });
    // trânsito em julgado da fase de conhecimento
    const tj = lidos.map(l => l.transitoEmJulgado).filter(t => t && t.ocorreu && (!t.fase || /conhec/i.test(t.fase))).map(t => ({ ...t, data: parseDate(t.data) })).sort((a, b) => String(a.data || '9').localeCompare(String(b.data || '9')))[0];
    if (tj) { ia.transito = tj; if (tj.data && !ia.movimentacoes.some(mv => /tr[âa]nsit/i.test(mv.titulo))) ia.movimentacoes.push({ data: tj.data, titulo: 'Trânsito em julgado da fase de conhecimento', descricao: tj.fonte || '' }); }
    ia.movimentacoes.sort((a, b) => a.data.localeCompare(b.data));
    ia.lidasPecas = arqs.flatMap(a => a.leitura?.pecas || []);
    return ia;
  },
  nomePasta: p => `${fmtCNJ(p.numero) || 'Sem número'}${clienteNomes(p) ? ' — ' + clienteNomes(p).slice(0, 60) : ''}`,
  acharCliente(pt) { return DB.all('clientes').find(c => (pt.doc && onlyDigits(c.doc) === onlyDigits(pt.doc) && onlyDigits(pt.doc).length >= 11) || norm(c.nome) === norm(pt.nome)) || null; },
  poloOpt(polo) { return JudDocs.POLOS.find(o => norm(o) === norm(polo)) || (JudDocs.ATIVO.test(polo || '') ? 'Autor' : polo ? 'Réu' : ''); },

  /** uma tela de revisão por processo (Processo 1 de N) */
  revisar(i) {
    const g = JudDocs.grupos[i]; if (!g) { App.render(); return; }
    const ia = JudDocs.fundir(g.arquivos), alvo = g.alvo, n = JudDocs.grupos.length;
    const base = alvo ? clone(alvo) : { status: 'Ativo', clienteIds: [] };
    const vazio = v => v === null || v === undefined || v === '';
    const pre = {
      numero: g.num || onlyDigits(ia.numero), area: AREAS[ia.area] ? ia.area : null, classe: ia.classe, assunto: ia.assunto, orgao: ia.orgao, comarca: ia.comarca,
      tribunal: ia.tribunal || (tribunalAlias(g.num || ia.numero) || '').toUpperCase(), distribuicao: parseDate(ia.distribuicao), valorCausa: num(ia.valorCausa),
      fase: JudDocs.FASES.find(f => norm(f) === norm(ia.fase)) || null, segredo: ia.segredo || undefined, transito: ia.transito?.data || null
    };
    Object.entries(pre).forEach(([k, v]) => { if (vazio(base[k]) && !vazio(v)) base[k] = v; });
    if (!base.area) base.area = 'civil';
    if (!alvo && ia.resumo) base.obs = `Resumo (lido pela IA): ${ia.resumo}${ia.pedidos ? '\nPedidos/imputação: ' + ia.pedidos : ''}`;
    // partes e cliente sugerido
    const partes = ia.partes || [];
    let cIdx = ia.clienteIndice;
    if (cIdx === null || cIdx === undefined) { const k = partes.findIndex(p => JudDocs.acharCliente(p)); cIdx = k >= 0 ? k : null; }
    if (cIdx !== null && partes[cIdx]) {
      const pc = partes[cIdx], cl = JudDocs.acharCliente(pc);
      if (cl && !base.clienteIds.includes(cl.id)) base.clienteIds = [...base.clienteIds, cl.id];
      if (vazio(base.polo)) base.polo = JudDocs.poloOpt(pc.polo);
      if (vazio(base.parteContraria)) { const ativoCli = JudDocs.ATIVO.test(pc.polo || ''); base.parteContraria = partes.filter((p, j) => j !== cIdx && (JudDocs.ATIVO.test(p.polo || '') !== ativoCli)).map(p => p.nome).join('; ') || null; }
    }
    const movExist = alvo ? new Set(DB.where('movimentos', mv => mv.processoId === alvo.id).map(mv => mv.data + '|' + norm(mv.titulo))) : new Set();
    const movs = (ia.movimentacoes || []).filter(mv => !movExist.has(mv.data + '|' + norm(mv.titulo)));
    const comps = ia.compromissos || [];
    const lidos = g.arquivos.filter(a => a.ia).length;
    const m = UI.modal({
      title: alvo ? 'Atualizar processo' : 'Novo processo', sub: `${n > 1 ? `Processo ${i + 1} de ${n} · ` : ''}${g.arquivos.length} arquivo(s)${lidos ? ` · ${lidos} lido(s) pela IA` : ''}`, wide: true,
      body: `<div class="jd-files">${g.arquivos.map(a => `<span class="tag">${icon('file')} ${a.link ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.nome)}</a>` : esc(a.nome)}${a.ia?.tipoDocumento ? ' · ' + esc(a.ia.tipoDocumento) : ''}</span>`).join('')}</div>
        ${alvo ? `<div class="notice soft">${icon('check')}<div>Processo <b>${esc(fmtCNJ(alvo.numero))}</b> já cadastrado: os arquivos serão juntados a ele e só os campos vazios serão completados.</div></div>` : ''}
        ${ia.transito ? `<div class="notice tj">${icon('scale')}<div><b>A fase de conhecimento transitou em julgado${ia.transito.data ? ' em ' + fmtDate(ia.transito.data) : ''}.</b> ${esc(ia.transito.fonte || '')} — o campo “Trânsito em julgado” já está preenchido abaixo.</div></div>` : ''}
        ${ia.lidasPecas.length ? `<details class="jd-pecas"><summary>${icon('list')} ${ia.lidasPecas.length} peça(s) principal(is) identificada(s) e lida(s) pela IA</summary><div>${ia.lidasPecas.map(pc => `<span class="tag">${esc(pc.tipo)} · págs. ${pc.de}–${pc.ate}</span>`).join(' ')}</div></details>` : ''}
        ${g.arquivos.some(a => a.iaErro) ? `<div class="notice">${icon('alert')}<div>A IA não leu: ${g.arquivos.filter(a => a.iaErro).map(a => `<b>${esc(a.nome)}</b> (${esc(a.iaErro)})`).join('; ')}. Complete à mão o que faltar.${Session.remote && g.arquivos.some(a => a.iaErro && a.fileId) ? `<div class="btn-row" style="margin-top:8px"><button class="btn primary sm" id="jdReler">${icon('sparkle')} Ler de novo com a IA</button></div>` : ''}</div></div>` : ''}
        ${partes.length ? `<h4 class="sec">Partes encontradas — quem é o cliente do escritório?</h4><div class="jd-partes">${partes.map((p, j) => { const cl = JudDocs.acharCliente(p); return `<label class="jd-parte"><input type="radio" name="jdCli" value="${j}" ${j === cIdx ? 'checked' : ''}><div><b>${esc(p.nome)}</b><small>${esc(p.polo || '')}${p.doc ? ' · ' + esc(fmtDoc(p.doc)) : ''}${(p.advogados || []).length ? ' · adv.: ' + esc(p.advogados.join(', ')) : ''}</small></div>${cl ? '<span class="pill good">já é cliente</span>' : '<span class="pill neutral">novo</span>'}</label>`; }).join('')}<label class="jd-parte"><input type="radio" name="jdCli" value="-1" ${cIdx === null ? 'checked' : ''}><div><b>Nenhuma destas / escolher abaixo</b></div></label></div>
          <label class="switch"><input type="checkbox" id="jdNovoCli" checked><span></span>Cadastrar a parte escolhida como cliente, se ainda não for</label>` : ''}
        <h4 class="sec">Dados do processo ${lidos ? '<span class="muted small">— preenchidos pela IA; confira</span>' : ''}</h4>
        ${UI.form(SCHEMAS.processos, base)}
        ${movs.length ? `<label class="switch"><input type="checkbox" id="jdMov" checked><span></span>Lançar ${movs.length} movimentação(ões) encontradas nos documentos</label><div class="muted small pl">${movs.slice(-6).map(mv => `${fmtDate(mv.data)} — ${esc(mv.titulo)}`).join(' · ')}${movs.length > 6 ? ' …' : ''}</div>` : ''}
        ${comps.length ? `<label class="switch"><input type="checkbox" id="jdComp" checked><span></span>Lançar na agenda ${comps.length} compromisso(s): ${comps.map(c => `${esc(c.tipo || 'Prazo')} em ${fmtDate(c.data)}${c.hora ? ' ' + esc(c.hora) : ''}`).join(', ')}</label>` : ''}
        ${Session.remote ? `<label class="switch"><input type="checkbox" id="jdDJ" checked><span></span>Buscar também as movimentações no DataJud/CNJ</label>` : ''}`,
      foot: `${n > 1 ? `<button class="btn ghost" id="jdPular">Pular este</button>` : ''}<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="jdOk">${icon('check')} ${alvo ? 'Atualizar' : 'Cadastrar'}${n > 1 && i < n - 1 ? ' e ir para o próximo' : ''}</button>`
    });
    const form = $('form', m);
    $('[data-newcliente]', m)?.remove(); // o cliente novo vem da escolha da parte acima
    // escolher a parte atualiza polo / parte contrária / chips
    $$('input[name=jdCli]', m).forEach(rd => rd.onchange = () => {
      const j = +rd.value, pc = partes[j]; if (!pc) return;
      const cl = JudDocs.acharCliente(pc); if (cl) { const ch = $(`#f_clienteIds input[value="${cl.id}"]`, m); if (ch) ch.checked = true; }
      if (form.polo) form.polo.value = JudDocs.poloOpt(pc.polo);
      const ativoCli = JudDocs.ATIVO.test(pc.polo || ''); if (form.parteContraria) form.parteContraria.value = partes.filter((p, k) => k !== j && JudDocs.ATIVO.test(p.polo || '') !== ativoCli).map(p => p.nome).join('; ');
    });
    $('#f_numero', m)?.addEventListener('input', ev => { const d = onlyDigits(ev.target.value); if (d.length === 20) { ev.target.value = fmtCNJ(d); ev.target.classList.toggle('invalid', !validCNJ(d)); const t = $('#f_tribunal', m); if (t && !t.value) t.value = (tribunalAlias(d) || '').toUpperCase(); } });
    $('#jdPular', m)?.addEventListener('click', () => JudDocs.revisar(i + 1));
    $('#jdReler', m)?.addEventListener('click', async ev => {
      const b = ev.currentTarget; b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Lendo… (pode levar até 2 minutos)';
      const e0 = escritorio();
      for (const a of g.arquivos.filter(a => a.iaErro && a.fileId)) {
        try { a.ia = await apiT('reler', { fileId: a.fileId, nome: a.nome, modo: 'processo', leitura: a.leitura || null, contexto: { escritorio: e0.nome || 'Amorim Firmo', advogado: e0.advogado || '', oab: e0.oab || '' } }); delete a.iaErro; }
        catch (err) { a.iaErro = err.message; }
      }
      const ok = g.arquivos.every(a => !a.iaErro);
      UI.toast(ok ? 'Arquivo lido pela IA.' : 'A IA ainda não conseguiu ler. Tente de novo em alguns minutos.', ok ? 'ok' : 'warn', 6000);
      if (!g.num) { const n2 = onlyDigits(JudDocs.fundir(g.arquivos).numero || ''); if (n2.length === 20) { g.num = n2; g.alvo = DB.all('processos').find(p => onlyDigits(p.numero) === n2) || null; } }
      JudDocs.revisar(i);
    });
    $('#jdOk', m).onclick = async () => {
      const b = $('#jdOk', m);
      const j = +($('input[name=jdCli]:checked', m)?.value ?? -1), pc = partes[j];
      let novoCli = null;
      if (pc && $('#jdNovoCli', m)?.checked && !JudDocs.acharCliente(pc)) novoCli = { id: uid('cl'), tipo: pc.tipo === 'Pessoa jurídica' || onlyDigits(pc.doc).length === 14 ? 'Pessoa jurídica' : 'Pessoa física', nome: pc.nome, doc: onlyDigits(pc.doc) || '', email: pc.email || '', telefone: pc.telefone || '', endereco: pc.endereco || '' };
      const { rec, errs } = UI.readForm(form, SCHEMAS.processos, base);
      const errs2 = errs.filter(x => !(novoCli && /Cliente/.test(x)));
      if (errs2.length) { UI.toast('Verifique: ' + errs2.join(', '), 'bad', 6000); return; }
      if (!alvo && rec.numero && DB.all('processos').some(p => onlyDigits(p.numero) === onlyDigits(rec.numero))) { UI.toast('Já existe um processo com esse número.', 'bad'); return; }
      b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Salvando…';
      if (novoCli) { await DB.save('clientes', novoCli); rec.clienteIds = [...new Set([...(rec.clienteIds || []), novoCli.id])]; }
      if (partes.length) rec.partes = DJEN.fundirPartes(rec.partes, partes.map((pt, k) => ({ nome: pt.nome, polo: JudDocs.ATIVO.test(pt.polo || '') ? 'Ativo' : pt.polo ? 'Passivo' : '', papel: pt.polo || '', doc: onlyDigits(pt.doc) || '', advogados: (pt.advogados || []).map(a => ({ nome: String(a.nome || a) })), cliente: k === j })));
      if (!rec.tribunal) { const t = tribunalAlias(rec.numero); if (t) rec.tribunal = t.toUpperCase(); }
      const [p] = await DB.save('processos', rec);
      // arquivos: move para Judicial / Área / Processo e registra no processo
      const ids = g.arquivos.filter(a => a.fileId).map(a => a.fileId);
      let pasta = g.arquivos.find(a => a.pasta)?.pasta || p.pastaLink || '';
      if (ids.length && Session.remote) { try { const r = await api('mover', { ids, destino: { tipo: 'processo', area: p.area, key: p.id, nome: JudDocs.nomePasta(p) } }); pasta = r.pasta || pasta; } catch (err) { UI.toast('Os arquivos ficaram em “_A classificar”: ' + err.message, 'warn'); } }
      const arqAnt = (p.arquivos || []).filter(a => !g.arquivos.some(x => x.nome === a.nome));
      p.arquivos = [...arqAnt, ...g.arquivos.map(a => ({ nome: a.nome, link: a.link || '', tipo: a.ia?.tipoDocumento || '', data: todayISO() }))];
      if (pasta) p.pastaLink = pasta;
      await DB.save('processos', p);
      const vis = escritorio().djVisivel !== false;
      if ($('#jdMov', m)?.checked) await DB.save('movimentos', movs.map(mv => ({ processoId: p.id, data: mv.data, titulo: mv.titulo, descricao: mv.descricao || '', origem: 'documento', visivelCliente: vis })));
      if ($('#jdComp', m)?.checked) await DB.save('prazos', comps.map(c => ({ processoId: p.id, tipo: SCHEMAS.prazos.fields[0].opts.find(o => norm(o) === norm(c.tipo)) || 'Prazo', data: c.data, hora: c.hora || '', descricao: c.descricao || c.tipo || 'Compromisso', local: c.local || '', concluido: false, visivelCliente: /audi|per[ií]cia|julgamento/i.test(c.tipo || '') })));
      if ($('#jdDJ', m)?.checked && validCNJ(p.numero)) { try { const r = await api('datajud', { numero: onlyDigits(p.numero) }); const novos = Judicial.mergeDatajud(p, r); await DB.save('processos', p); if (novos.length) await DB.save('movimentos', novos); } catch { } }
      UI.closeModal(); UI.toast(`${alvo ? 'Processo atualizado' : 'Processo cadastrado'}: ${fmtCNJ(p.numero) || 'sem número'}.`);
      if (i < n - 1) JudDocs.revisar(i + 1); else { location.hash = '#/processo/' + p.id; App.render(); }
    };
  }
};
/* =====================================================================
   LEITURA LEVE DE PDF — mesma ideia do app Meus Concursos: o arquivo
   completo vai para o Drive, mas a IA recebe só o que importa, extraído
   aqui no navegador com o pdf.js.
   • Processos: identifica as PEÇAS PRINCIPAIS (pelo índice/marcadores do
     PDF do PJe/eproc ou pelo rodapé "Num. … - Pág. 1" e pelo título da
     peça) e manda só elas, rotuladas.
   • Contratos: primeiras e últimas páginas.
   • PDF digitalizado: imagens JPEG leves das páginas principais.
   ===================================================================== */
const PECAS = [ // ordem importa: as mais específicas primeiro
  ['Certidão de trânsito em julgado', /tr[âa]nsit[oa] em julgado/i, 'fim'],
  ['Impugnação ao cumprimento de sentença', /impugna[çc][ãa]o ao cumprimento/i],
  ['Cumprimento de sentença', /cumprimento (definitivo |provis[óo]rio )?de senten[çc]a/i],
  ['Contrarrazões', /contrarraz[õo]es|contra-raz[õo]es/i],
  ['Embargos de declaração', /embargos de declara[çc][ãa]o/i],
  ['Recurso especial / extraordinário', /recurso (especial|extraordin[áa]rio)/i],
  ['Agravo', /\bagravo\b/i],
  ['Apelação', /\bapela[çc][ãa]o\b|recurso ordin[áa]rio|recurso inominado/i],
  ['Acórdão', /\bac[óo]rd[ãa]o\b/i, 'fim'],
  ['Decisão monocrática', /decis[ãa]o monocr[áa]tica/i, 'fim'],
  ['Réplica', /r[ée]plica|impugna[çc][ãa]o [àa] contesta[çc][ãa]o/i],
  ['Petição inicial', /peti[çc][ãa]o inicial|exordial|reclama[çc][ãa]o trabalhista|den[úu]ncia|queixa-crime/i],
  ['Contestação', /contesta[çc][ãa]o|defesa pr[ée]via|resposta [àa] acusa[çc][ãa]o/i],
  ['Decisão saneadora', /saneador|saneamento|despacho saneador/i, 'fim'],
  ['Audiência de instrução', /termo de audi[êe]ncia|ata de audi[êe]ncia|audi[êe]ncia de instru[çc][ãa]o/i],
  ['Alegações finais', /alega[çc][õo]es finais|memoriais/i],
  ['Sentença', /\bsenten[çc]a\b/i, 'fim'],
  ['Alvará', /\balvar[áa]\b/i],
  ['Termo de compromisso / guarda', /termo de (compromisso|guarda)/i]
];
const PdfLeve = {
  VER: '3.11.174',
  carregar() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (PdfLeve._p) return PdfLeve._p;
    PdfLeve._p = new Promise((ok, falha) => {
      const s = document.createElement('script');
      s.src = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PdfLeve.VER}/pdf.min.js`;
      s.onload = () => { let n = 0; const iv = setInterval(() => { if (window.pdfjsLib) { clearInterval(iv); try { if (!/mjs$/.test(window.pdfjsLib.GlobalWorkerOptions.workerSrc || '')) window.pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PdfLeve.VER}/pdf.worker.min.js`; } catch { } ok(window.pdfjsLib); } else if (++n > 50) { clearInterval(iv); falha(new Error('pdf.js indisponível')); } }, 100); };
      s.onerror = () => { PdfLeve._p = null; falha(new Error('pdf.js indisponível')); };
      document.head.appendChild(s);
    });
    return PdfLeve._p;
  },
  faixa(N, ini, fim) { const out = []; for (let i = 1; i <= N; i++) if (i <= ini || i > N - fim) out.push(i); return out; },
  classificar(t) { const s = String(t || ''); for (const [nome, re, foco] of PECAS) if (re.test(s)) return { tipo: nome, foco: foco || 'inicio' }; return null; },
  async textoPagina(pdf, i) {
    const c = await (await pdf.getPage(i)).getTextContent();
    return c.items.map(it => (it.str || '') + (it.hasEOL ? '\n' : ' ')).join('').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  },
  /** índice (marcadores) do PDF → [{pagina, titulo}] */
  async indice(pdf) {
    try {
      const out = [], ol = await pdf.getOutline(); if (!ol) return out;
      const visitar = async itens => { for (const it of itens || []) { try { let d = it.dest; if (typeof d === 'string') d = await pdf.getDestination(d); if (Array.isArray(d) && d[0]) { const pi = typeof d[0] === 'number' ? d[0] : await pdf.getPageIndex(d[0]); out.push({ pagina: pi + 1, titulo: it.title || '' }); } } catch { } await visitar(it.items); } };
      await visitar(ol);
      return out.sort((a, b) => a.pagina - b.pagina);
    } catch { return []; }
  },
  /** divide os autos em peças: [{tipo, foco, de, ate, titulo}] */
  pecas(N, inicios) {
    const lista = inicios.filter((x, i, a) => i === 0 || x.pagina !== a[i - 1].pagina);
    return lista.map((x, i) => ({ ...x, de: x.pagina, ate: (lista[i + 1]?.pagina || N + 1) - 1 }));
  },
  /** páginas a mandar de cada peça: começo e, nas decisões, o fim (dispositivo) */
  paginasDaPeca(p) {
    const n = p.ate - p.de + 1, out = new Set();
    for (let k = 0; k < Math.min(3, n); k++) out.add(p.de + k);
    const fim = p.foco === 'fim' ? 3 : 1; for (let k = 0; k < Math.min(fim, n); k++) out.add(p.ate - k);
    return [...out].sort((a, b) => a - b);
  },
  async render(pdf, i) {
    const pg = await pdf.getPage(i), v1 = pg.getViewport({ scale: 1 });
    const vp = pg.getViewport({ scale: Math.min(1.6, 1300 / v1.width) });
    const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
    const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
    await pg.render({ canvasContext: ctx, viewport: vp }).promise;
    return cv.toDataURL('image/jpeg', 0.6).split(',')[1];
  },
  /**
   * Prepara o que a IA vai ler. Devolve {texto|imagens, paginas, usadas, pecas?} ou null
   * (aí o servidor manda o PDF original). o.modo: 'processo' | 'contrato'
   */
  async preparar(file, o = {}) {
    if (!/pdf/i.test(file.type || file.name)) return null;
    try {
      const pdfjs = await PdfLeve.carregar();
      const pdf = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
      const N = pdf.numPages;
      if (o.modo === 'processo' && N > 12) { const r = await PdfLeve.porPecas(pdf, N); if (r) return r; }
      return await PdfLeve.porPaginas(pdf, N, o);
    } catch (e) { console.warn('Leitura leve indisponível:', e.message); return null; }
  },
  async porPaginas(pdf, N, o) {
    const ini = o.inicio ?? 25, fim = o.fim ?? 15, maxChars = o.maxChars ?? 90000;
    const pags = PdfLeve.faixa(N, ini, fim), partes = []; let comTexto = 0;
    for (const i of pags) { const t = await PdfLeve.textoPagina(pdf, i); if (t.replace(/\s/g, '').length > 150) comTexto++; partes.push(`[página ${i} de ${N}]\n${t}`); }
    if (comTexto >= Math.max(1, pags.length * 0.5)) {
      let texto = partes.join('\n\n');
      if (texto.length > maxChars) texto = texto.slice(0, Math.round(maxChars * 0.65)) + '\n\n[…trecho omitido…]\n\n' + texto.slice(-Math.round(maxChars * 0.35));
      return { texto, paginas: N, usadas: pags.length };
    }
    const ip = PdfLeve.faixa(N, o.imgInicio ?? 10, o.imgFim ?? 6), imagens = [];
    for (const i of ip) imagens.push(await PdfLeve.render(pdf, i));
    return { imagens, paginas: N, usadas: ip.length };
  },
  /** autos do processo: só as peças principais */
  async porPecas(pdf, N) {
    // 1) índice do PDF (PJe/eproc) — funciona até em PDF digitalizado
    let inicios = (await PdfLeve.indice(pdf)).map(x => ({ pagina: x.pagina, titulo: x.titulo, ...(PdfLeve.classificar(x.titulo) || {}) }));
    // 2) sem índice: texto de todas as páginas; começo de peça = rodapé "Pág. 1" ou título no topo
    const textos = {}; let comTexto = 0;
    if (!inicios.length || inicios.every(x => !x.tipo)) {
      inicios = []; const marca = {};
      for (let i = 1; i <= N; i++) {
        const t = await PdfLeve.textoPagina(pdf, i); textos[i] = t;
        if (t.replace(/\s/g, '').length > 150) comTexto++;
        marca[i] = /Num\.?\s*\d+\s*-\s*P[áa]g\.?\s*1(?!\d)/i.test(t); // rodapé do PJe: 1ª página de cada documento
      }
      const comMarca = Object.values(marca).filter(Boolean).length > 1;
      for (let i = 1; i <= N; i++) {
        const topo = textos[i].slice(0, 450), c = PdfLeve.classificar(topo);
        const linhas = topo.split('\n').map(l => l.trim()).filter(l => l.length > 4);
        if (i === 1 || (comMarca ? marca[i] : c)) inicios.push({ pagina: i, titulo: (linhas.find(l => PdfLeve.classificar(l)) || linhas[0] || '').slice(0, 90), ...(c || {}) });
      }
      if (comTexto < N * 0.3) return null; // digitalizado e sem índice: usa o modo por páginas (imagens)
    }
    const pecas = PdfLeve.pecas(N, inicios.length ? inicios : [{ pagina: 1, titulo: '' }]);
    const principais = pecas.filter(p => p.tipo);
    if (!principais.length) return null;
    const sumario = principais.map(p => `- ${p.tipo} (págs. ${p.de}–${p.ate})${p.titulo && norm(p.titulo) !== norm(p.tipo) ? ' — ' + p.titulo : ''}`).join('\n');
    const temTexto = Object.keys(textos).length ? comTexto >= N * 0.3 : (await PdfLeve.textoPagina(pdf, principais[0].de)).replace(/\s/g, '').length > 150;
    if (temTexto) {
      const orcamento = 100000, porPeca = Math.max(3500, Math.min(10000, Math.floor(orcamento / (principais.length + 1))));
      const blocos = [];
      const capa = (textos[1] ?? await PdfLeve.textoPagina(pdf, 1)).slice(0, 4000);
      blocos.push(`=== CAPA / PRIMEIRA PÁGINA ===\n${capa}`);
      for (const p of principais) {
        const pags = PdfLeve.paginasDaPeca(p); let t = '';
        for (const i of pags) t += `[pág. ${i}]\n${textos[i] ?? await PdfLeve.textoPagina(pdf, i)}\n`;
        if (t.length > porPeca) t = p.foco === 'fim' ? t.slice(0, Math.round(porPeca * 0.4)) + '\n[…]\n' + t.slice(-Math.round(porPeca * 0.6)) : t.slice(0, porPeca);
        blocos.push(`=== PEÇA: ${p.tipo.toUpperCase()} (págs. ${p.de}–${p.ate}) ===\n${t}`);
      }
      const usadas = new Set([1, ...principais.flatMap(PdfLeve.paginasDaPeca)]).size;
      return { texto: `SUMÁRIO DAS PEÇAS PRINCIPAIS IDENTIFICADAS (${principais.length} de ${pecas.length} documentos dos autos):\n${sumario}\n\n${blocos.join('\n\n')}`, paginas: N, usadas, pecas: principais.map(p => ({ tipo: p.tipo, de: p.de, ate: p.ate })) };
    }
    // digitalizado com índice: imagens da 1ª página de cada peça (e do fim das decisões)
    const pags = [...new Set([1, ...principais.flatMap(p => p.foco === 'fim' ? [p.de, p.ate] : [p.de])])].sort((a, b) => a - b).slice(0, 24);
    const imagens = []; for (const i of pags) imagens.push(await PdfLeve.render(pdf, i));
    return { imagens, sumario, paginas: N, usadas: pags.length, pecas: principais.map(p => ({ tipo: p.tipo, de: p.de, ate: p.ate })) };
  }
};
/** chamada ao servidor com tempo-limite (como no Meus Concursos): não deixa botão preso */
function apiT(action, payload, ms = 300000) {
  return Promise.race([api(action, payload), new Promise((_, falha) => setTimeout(() => falha(new Error('o servidor demorou demais para responder — tente de novo')), ms))]);
}

/**
 * Guarda o arquivo no Drive do escritório e, numa segunda chamada, pede a leitura à IA.
 * Assim o arquivo nunca se perde por demora da IA: se a leitura falhar, fica guardado e dá para “Ler de novo”.
 */
async function juntarELer(p, aviso) {
  const up = await apiT('juntar', { ...p, ler: false, leitura: null }, 240000);
  if (!p.ler) return up;
  aviso && aviso('guardado no Drive; lendo com a IA…');
  try { up.ia = await apiT('reler', { fileId: up.id, nome: p.nome, modo: p.modo, leitura: p.leitura || null, contexto: p.contexto }, 340000); }
  catch (e) { up.iaErro = /demorou/.test(e.message) ? 'a IA demorou demais (documento grande ou IA do Google ocupada) — use “Ler de novo” em alguns minutos' : e.message; }
  return up;
}
/* =====================================================================
   DJEN — Diário de Justiça Eletrônico Nacional (API pública do CNJ)
   Com o cadastro dos advogados do escritório (nome, OAB, UF), o app
   consulta uma vez por dia as intimações publicadas em nome deles:
   • lança cada intimação no processo já cadastrado;
   • lista os processos ainda não cadastrados para você cadastrar
     (com os andamentos do DataJud) ou ignorar.
   A consulta sai do navegador (Brasil); se não der, tenta pelo servidor.
   ===================================================================== */
const DJEN = {
  API: 'https://comunicaapi.pje.jus.br/api/v1/comunicacao',
  rodando: false,
  /** "1. HAPVIDA ASSISTENCIA MEDICA S.A. (AGRAVANTE)" → nome "HAPVIDA ASSISTENCIA MEDICA S.A.", papel "Agravante" */
  limparNome: n => String(n || '').replace(/^\s*\d+\s*[.)-]\s*/, '').replace(/\s*\(([^()]{3,40})\)\s*$/, '').trim(),
  papelDe: n => { const m = String(n || '').match(/\(([^()]{3,40})\)\s*$/); return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : ''; },
  ehAdvDoEscritorio: nome => (escritorio().advogados || []).some(a => a.nome && norm(a.nome) === norm(nome)),
  estado() { return DB.get('config', 'djen') || { id: 'djen', pendentes: [], ignorados: [] }; },
  pendentes() { const existe = new Set(DB.all('processos').map(p => onlyDigits(p.numero))); return (DJEN.estado().pendentes || []).filter(q => !existe.has(q.numero)); },
  advogados() { return (escritorio().advogados || []).filter(a => a.ativo !== false && onlyDigits(a.oab) && a.uf).map(a => ({ ...a })); },
  titulo: n => String(n || '').toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase()).replace(/\b(De|Da|Do|Das|Dos|E)\b/g, w => w.toLowerCase()),
  dataISO(d) { const x = new Date(d); x.setMinutes(x.getMinutes() - x.getTimezoneOffset()); return x.toISOString().slice(0, 10); },
  limpar: t => String(t || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').replace(/\n\s*\n\s*\n+/g, '\n\n').trim(),
  /** aceita variações de nomes de campos da API */
  norm(it) {
    const g = (...ks) => { for (const k of ks) if (it[k] !== undefined && it[k] !== null && it[k] !== '') return it[k]; return ''; };
    const num = onlyDigits(g('numero_processo', 'numeroProcesso', 'numeroprocessocommascara', 'numero_processo_com_mascara'));
    const dest = (it.destinatarios || []).map(d => ({ nome: DJEN.limparNome(d.nome), papel: DJEN.papelDe(d.nome), polo: d.polo === 'A' ? 'Ativo' : d.polo === 'P' ? 'Passivo' : d.polo === 'T' ? 'Terceiro' : (d.polo || '') }));
    const advs = (it.destinatarioadvogados || it.destinatarioAdvogados || []).map(d => { const a = d.advogado || d; return { nome: a.nome || '', oab: onlyDigits(a.numero_oab || a.numeroOab || ''), uf: a.uf_oab || a.ufOab || '' }; });
    return {
      id: String(g('id', 'hash')), hash: g('hash'), numero: num.length === 20 ? num : '', data: parseDate(g('data_disponibilizacao', 'datadisponibilizacao', 'dataDisponibilizacao')) || '',
      tribunal: g('siglaTribunal', 'sigla_tribunal'), orgao: g('nomeOrgao', 'nome_orgao'), classe: g('nomeClasse', 'nome_classe'),
      tipo: g('tipoComunicacao', 'tipo_comunicacao') || 'Intimação', tipoDoc: g('tipoDocumento', 'tipo_documento'), texto: DJEN.limpar(g('texto')), link: g('link'), destinatarios: dest, advogados: advs
    };
  },
  /** uma página da API. O DJEN limita ~20 consultas/min (429) e responde 500 ("sistema muito ocupado")
   *  quando a página contém certos registros defeituosos — aí a página é lida em blocos menores. */
  async pagina(params, progresso) {
    const qs = new URLSearchParams(params).toString();
    for (let t = 0; ; t++) {
      let r;
      try { r = await fetch(DJEN.API + '?' + qs, { headers: { Accept: 'application/json' }, cache: 'no-store' }); }
      catch (e) {
        // falha de rede/CORS no navegador: reserva pelo servidor
        if (!Session.remote) throw new Error('não consegui acessar o DJEN (' + e.message + ')');
        return await apiT('djen', { params }, 120000);
      }
      if (r.ok) return await r.json();
      if (r.status === 429 && t < 3) { progresso && progresso('limite de consultas por minuto do DJEN — aguardando…'); await sleep(20000); continue; }
      if (r.status >= 500 && t < 1) { await sleep(4000); continue; }
      const e = new Error(r.status === 429 ? 'o DJEN limitou as consultas por agora' : r.status >= 500 ? 'o DJEN está instável agora' : 'o DJEN respondeu ' + r.status);
      e.status = r.status; throw e;
    }
  },
  /** intimações de um advogado, da mais nova para a mais antiga, até a data "de" (sem "de": todo o histórico) */
  async buscar(adv, de, progresso) {
    const out = [], nome = adv.nome || 'OAB ' + adv.oab + '/' + String(adv.uf).toUpperCase();
    const base = { numeroOab: onlyDigits(adv.oab), ufOab: String(adv.uf).toUpperCase() };
    let falhas = 0, seguidas = 0;
    for (let pag = 1; pag <= 60; pag++) {
      progresso && progresso(`${nome}: página ${pag}${out.length ? ` · ${out.length} intimações` : ''}…`);
      let itens = [], fim = false;
      try {
        const j = await DJEN.pagina({ ...base, itensPorPagina: 100, pagina: pag }, progresso);
        itens = (j.items || j.itens || j.content || []).map(DJEN.norm); fim = itens.length < 100; seguidas = 0;
      } catch (e) {
        if (!(e.status >= 500)) throw e;
        // página com registro defeituoso: lê em blocos de 5 e pula só o bloco que falhar
        let ruins = 0;
        for (let k = 20 * (pag - 1) + 1; k <= 20 * pag; k++) {
          progresso && progresso(`${nome}: página ${pag} em partes (${k - 20 * (pag - 1)}/20)…`);
          await sleep(3200);
          try {
            const j = await DJEN.pagina({ ...base, itensPorPagina: 5, pagina: k }, progresso);
            const l = (j.items || j.itens || j.content || []).map(DJEN.norm); itens.push(...l);
            if (l.length < 5) { fim = true; break; }
          } catch (e2) { if (!(e2.status >= 500)) throw e2; ruins++; }
        }
        falhas += ruins;
        if (ruins === 20) { if (++seguidas >= 2) throw new Error('o DJEN está instável agora'); } else seguidas = 0;
      }
      const dentro = de ? itens.filter(x => !x.data || x.data >= de) : itens;
      out.push(...dentro.map(x => ({ ...x, advogadoBusca: adv.nome || adv.oab })));
      if (fim || (de && dentro.length < itens.length)) break;
      await sleep(3200); // a API aceita ~20 consultas por minuto
    }
    out.falhas = falhas;
    return out;
  },
  areaPorTribunal(numero, classe) {
    const p = cnjParts(numero), c = norm(classe);
    if (p?.j === '5') return 'trabalhista';
    if (/penal|crime|criminal|habeas|inquerito|denuncia|queixa|execucao da pena|termo circunstanciado/.test(c)) return 'penal';
    if (/previd|inss|beneficio|aposentadoria|auxilio/.test(c)) return 'previdenciario';
    if (/mandado de seguranca|improbidade|execucao fiscal|acao popular|servidor/.test(c)) return 'administrativo';
    if (p?.j === '4' && /previd|beneficio/.test(c)) return 'previdenciario';
    return 'civil';
  },
  /**
   * Sincroniza: lança intimações nos processos cadastrados e atualiza a lista
   * de processos encontrados ainda não cadastrados. manual=true ignora o "já rodou hoje".
   */
  async sincronizar({ manual = false, progresso } = {}) {
    if (DJEN.rodando) return null;
    const advs = DJEN.advogados(); if (!advs.length) { if (manual) UI.toast('Cadastre os advogados do escritório (Gestão do App › Sistema).', 'warn'); return null; }
    const st = DJEN.estado(), hoje = todayISO();
    if (!manual && st.ultima === hoje) return null;
    DJEN.rodando = true; DJEN.badge();
    try {
      const de = st.ultima ? DJEN.dataISO(new Date(new Date(st.ultima + 'T12:00:00').getTime() - 2 * 864e5)) : DJEN.dataISO(Date.now() - (manual ? 365 : 90) * 864e5);
      let itens = [], falhas = 0;
      const refazer = !st.textosCompletos && (DB.all('movimentos').some(m => m.origem === 'djen' && (m.descricao || '').length >= 5990) || (st.pendentes || []).some(q => q.intimacoes.some(i => (i.texto || '').length >= 5990)));
      for (const a of advs) {
        // advogado recém-cadastrado: todo o histórico disponível no DJEN; depois, só o que é novo
        // 1ª consulta do advogado (ou textos antigos cortados em 6 mil caracteres): todo o histórico; depois, só o novo
        const res = await DJEN.buscar(a, a.consultado && !refazer ? de : null, progresso);
        itens.push(...res); falhas += res.falhas || 0;
        if (!a.nome) { const n = res.flatMap(x => x.advogados).find(x => onlyDigits(x.oab) === onlyDigits(a.oab) && x.nome); if (n) a.nome = DJEN.titulo(n.nome); }
        a.consultado = hoje;
      }
      { const lista = (escritorio().advogados || []).map(x => { const a = advs.find(y => y.id === x.id); return a ? { ...x, nome: x.nome || a.nome || '', consultado: a.consultado } : x; }); await DB.save('config', { ...escritorio(), id: 'escritorio', advogados: lista }); }
      const vistos = new Set(); itens = itens.filter(x => x.numero && x.id && !vistos.has(x.id) && vistos.add(x.id));
      const procs = DB.all('processos'), porNum = {}; procs.forEach(p => porNum[onlyDigits(p.numero)] = p);
      const movPorChave = {}; DB.all('movimentos').filter(m => m.chave).forEach(m => movPorChave[m.chave] = m); const temMov = new Set(Object.keys(movPorChave)), corrigidos = [];
      const novasMov = [], porProc = {}, pend = {}; (st.pendentes || []).forEach(x => pend[x.numero] = x);
      const ign = new Set(st.ignorados || []);
      for (const x of itens) {
        const p = porNum[x.numero];
        if (p) {
          (porProc[p.id] = porProc[p.id] || []).push({ dest: x.destinatarios, advs: x.advogados });
          const chave = 'djen:' + x.id;
          if (temMov.has(chave)) { const mv = movPorChave[chave]; if (mv && (mv.descricao || '').length >= 5990 && x.texto.length > (mv.descricao || '').length) corrigidos.push({ ...mv, descricao: x.texto.slice(0, DJEN.MAXTXT) }); continue; }
          temMov.add(chave);
          novasMov.push({ processoId: p.id, data: x.data, titulo: `${x.tipo}${x.tipoDoc ? ' — ' + x.tipoDoc : ''} (DJEN)`, descricao: x.texto.slice(0, DJEN.MAXTXT), origem: 'djen', chave, visivelCliente: false, link: x.link || '' });
        } else if (!ign.has(x.numero)) {
          const q = pend[x.numero] = pend[x.numero] || { numero: x.numero, tribunal: x.tribunal, orgao: x.orgao, classe: x.classe, partes: [], intimacoes: [], advogado: x.advogadoBusca };
          const ja = q.intimacoes.find(i => i.id === x.id); if (ja && (ja.texto || '').length < x.texto.length) ja.texto = x.texto.slice(0, DJEN.MAXTXT);
          if (!ja) q.intimacoes.push({ id: x.id, data: x.data, tipo: x.tipo, tipoDoc: x.tipoDoc, texto: x.texto.slice(0, DJEN.MAXTXT), link: x.link, dest: x.destinatarios, advs: x.advogados });
          x.destinatarios.forEach(d => { if (d.nome && !q.partes.some(pp => norm(pp.nome) === norm(d.nome))) q.partes.push(d); });
          q.ultima = [q.ultima, x.data].filter(Boolean).sort().pop();
          if (!q.orgao && x.orgao) q.orgao = x.orgao; if (!q.classe && x.classe) q.classe = x.classe;
        }
      }
      if (novasMov.length) await DB.save('movimentos', novasMov);
      if (corrigidos.length) await DB.save('movimentos', corrigidos); // textos que antes ficavam cortados em 6 mil caracteres
      // partes e advogados dos processos já cadastrados; cliente automático se ainda não houver
      const procAt = [];
      for (const [pid, ints] of Object.entries(porProc)) { const p = DB.get('processos', pid); if (p && await DJEN.aplicarPartes(p, ints)) procAt.push(p); }
      if (procAt.length) await DB.save('processos', procAt);
      const pendentes = Object.values(pend).filter(q => !porNum[q.numero]).sort((a, b) => String(b.ultima).localeCompare(String(a.ultima)));
      const r = { falhas, intimacoes: itens.length, novasMov: novasMov.length, processosNovos: pendentes.length - (st.pendentes || []).filter(q => !porNum[q.numero]).length };
      await DB.save('config', { ...st, id: 'djen', ultima: hoje, ultimaExec: new Date().toISOString(), por: Session.user.email, pendentes, erro: '', resumo: r, textosCompletos: true });
      if (novasMov.length || r.processosNovos > 0) UI.toast(`DJEN: ${novasMov.length} intimação(ões) nova(s) lançada(s)${r.processosNovos > 0 ? ` · ${r.processosNovos} processo(s) novo(s) encontrado(s) pela OAB` : ''}.`, 'ok', 8000);
      else if (manual) UI.toast(`DJEN consultado: ${itens.length} intimação(ões) no período, nada novo.`);
      return r;
    } catch (e) {
      await DB.save('config', { ...st, id: 'djen', ultimaExec: new Date().toISOString(), erro: e.message });
      if (manual) UI.toast('DJEN: ' + e.message, 'bad', 8000);
      return null;
    } finally { DJEN.rodando = false; DJEN.badge(); if (manual || !$('#modal')) App.render(true); }
  },
  /** roda sozinho uma vez por dia (o primeiro da equipe que abrir o app) */
  auto() {
    if (!Session.isStaff) return;
    setTimeout(() => DJEN.manutencao(), 5000);
    if (DJEN.advogados().length && (DJEN.estado().ultima !== todayISO() || !DJEN.estado().textosCompletos)) setTimeout(() => DJEN.sincronizar(), 8000);
  },
  MAXTXT: 30000,
  /** nome do advogado a partir do que ficou gravado (nome ou só o nº da OAB) */
  nomeAdv(v) { if (!/^\d+$/.test(String(v || '').trim())) return v || ''; const a = (escritorio().advogados || []).find(x => onlyDigits(x.oab) === String(v).trim()); return a?.nome || v; },
  /** junta processos duplicados (mesmo número) e corrige o responsável gravado só com a OAB */
  async manutencao() {
    if (DJEN._mant) return; DJEN._mant = true;
    try {
      const grupos = {}; DB.all('processos').forEach(p => { const n = onlyDigits(p.numero); if (n.length === 20) (grupos[n] = grupos[n] || []).push(p); });
      const salvarP = [], salvarM = [], removerM = [], removerP = [], salvarZ = [], removerZ = [];
      for (const l of Object.values(grupos)) {
        if (l.length < 2) continue;
        const peso = p => (p.clienteIds || []).length * 100 + (p.arquivos || []).length * 10 + Object.values(p).filter(v => v !== '' && v != null).length;
        l.sort((a, b) => peso(b) - peso(a) || String(a.criadoEm || a.atualizadoEm || '').localeCompare(String(b.criadoEm || b.atualizadoEm || '')));
        const [fica, ...sai] = l;
        for (const o of sai) {
          Object.keys(o).forEach(k => { if (['id', 'criadoEm', 'atualizadoEm', 'por'].includes(k)) return; const v = fica[k]; if ((v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)) && o[k] != null && o[k] !== '') fica[k] = o[k]; });
          if ((o.partes || []).length) fica.partes = DJEN.fundirPartes(fica.partes, o.partes);
          if ((o.arquivos || []).length) fica.arquivos = [...(fica.arquivos || []), ...o.arquivos.filter(a => !(fica.arquivos || []).some(b => b.nome === a.nome))];
          const minhas = DB.where('movimentos', m => m.processoId === fica.id), chave = m => m.chave || (m.data + '|' + norm(m.titulo));
          const tem = new Set(minhas.map(chave));
          DB.where('movimentos', m => m.processoId === o.id).forEach(m => { if (tem.has(chave(m))) removerM.push(m.id); else { tem.add(chave(m)); salvarM.push({ ...m, processoId: fica.id }); } });
          DB.where('prazos', z => z.processoId === o.id).forEach(z => { const dup = DB.where('prazos', y => y.processoId === fica.id && y.data === z.data && norm(y.descricao) === norm(z.descricao)).length; if (dup) removerZ.push(z.id); else salvarZ.push({ ...z, processoId: fica.id }); });
          removerP.push(o.id);
        }
        salvarP.push(fica);
      }
      DB.all('processos').forEach(p => {
        if (removerP.includes(p.id)) return;
        let mudou = false; const n = DJEN.nomeAdv(p.responsavel); if (n !== (p.responsavel || '')) { p.responsavel = n; mudou = true; }
        if ((p.partes || []).length) {
          const limpas = p.partes.filter(x => !DJEN.ehAdvDoEscritorio(DJEN.limparNome(x.nome))).map(x => ({ ...x, papel: x.papel || DJEN.papelDe(x.nome), nome: DJEN.limparNome(x.nome) }));
          if (JSON.stringify(limpas) !== JSON.stringify(p.partes)) { p.partes = limpas; mudou = true; }
          const lc = (p.parteContraria || '').split(/;\s*/).filter(n => n && !DJEN.ehAdvDoEscritorio(DJEN.limparNome(n))).map(DJEN.limparNome).join('; ');
          if (lc !== (p.parteContraria || '')) { p.parteContraria = lc; mudou = true; }
        }
        const pc = (p.partes || []).find(x => x.cliente);
        if (pc && pc.polo) {
          if (!p.polo) { p.polo = DJEN.poloCliente(pc.polo, p.area); mudou = true; }
          if (!p.parteContraria) { const pcs = p.partes.filter(x => x.polo && x.polo !== pc.polo && x.polo !== 'Terceiro').map(x => x.nome).join('; '); if (pcs) { p.parteContraria = pcs; mudou = true; } }
        }
        if (mudou && !salvarP.includes(p)) salvarP.push(p);
      });
      if (salvarM.length) await DB.save('movimentos', salvarM);
      if (removerM.length) await DB.remove('movimentos', removerM);
      if (salvarZ.length) await DB.save('prazos', salvarZ);
      if (removerZ.length) await DB.remove('prazos', removerZ);
      if (salvarP.length) await DB.save('processos', salvarP);
      if (removerP.length) { await DB.remove('processos', removerP); UI.toast(`${removerP.length} processo(s) duplicado(s) foram unificados.`, 'ok', 6000); App.render(true); }
    } finally { DJEN._mant = false; }
  },
  /**
   * Parte dispositiva de uma decisão publicada: o trecho a partir de "Ante o exposto", "Isto posto",
   * "Dispositivo", "Acordam"… até o fim. Textos curtos voltam inteiros.
   */
  dispositivo(t) {
    t = String(t || '').trim();
    if (t.length <= 1400) return { texto: t, resumido: false };
    const fortes = /(ante o exposto|diante do exposto|pelo exposto|por todo o exposto|em face do exposto|face ao exposto|do exposto|ante o acima|diante do acima|isto posto|isso posto|posto isso|posto isto|em raz[aã]o do exposto|por essas raz[oõ]es|por estas raz[oõ]es|com essas considera[cç][oõ]es|com estas considera[cç][oõ]es|pelos fundamentos expostos|\bac[oó]rd[aã]m\b|\bacorda[m]?\s+(os|a|o)\b)/gi;
    const fracos = /(\bdecido\b|\bdecide-se\b|\bresolvo\b|\bdetermino\b|\bdefiro\b|\bindefiro\b|\bjulgo\b|\bhomologo\b|\bconcedo\b|\bnego\b|\bdou provimento\b|\bnego provimento\b|\bconhe[cç]o\b)/gi;
    const ultimo = re => { let m, pos = -1; re.lastIndex = 0; while ((m = re.exec(t))) pos = m.index; return pos; };
    let pos = Math.max(ultimo(fortes), ultimo(/\bDISPOSITIVO\b/g)); // título da seção, em maiúsculas
    if (pos < t.length * 0.25) { const f = ultimo(fracos); if (f > pos) pos = f; }
    if (pos < 0) return { texto: '… ' + t.slice(-1000).replace(/^\S*\s/, ''), resumido: true };
    let d = t.slice(pos);
    if (d.length > 3500) d = d.slice(0, 3500).replace(/\s\S*$/, '') + ' …';
    return { texto: d, resumido: true };
  },
  ehDecisao: titulo => /senten|decis|ac[oó]rd[aã]o|monocr|voto|julgamento/i.test(titulo || ''), // despachos ficam inteiros
  badge() { $$('[data-djen-st]').forEach(el => el.innerHTML = DJEN.rodando ? `${icon('sync', 'spin')} consultando o DJEN…` : DJEN.status()); },
  status() { const s = DJEN.estado(); return s.ultimaExec ? `última consulta ${fmtDateTime(s.ultimaExec)}${!s.erro && s.resumo?.falhas ? ` · <span class="muted">${s.resumo.falhas} bloco(s) com defeito no próprio DJEN foram pulados</span>` : ''}${s.erro ? ` · <span class="t-bad">${esc(s.erro)}</span>` : ''}` : 'ainda não consultado'; },

  /* ---------- cartão do painel / judicial ---------- */
  cardHtml() {
    if (!DJEN.advogados().length) return Session.isDev ? `<section class="card djen-card"><header><h2>${icon('mail')} Intimações pela OAB (DJEN)</h2></header><p class="muted small">Cadastre os advogados do escritório em <a href="#/gestao/sistema">Gestão do App › Sistema</a> e o app passa a buscar sozinho, todo dia, as intimações e os processos em que eles atuam.</p></section>` : '';
    const s = DJEN.estado(), existe = new Set(DB.all('processos').map(p => onlyDigits(p.numero))), pend = (s.pendentes || []).filter(q => !existe.has(q.numero));
    const recentes = DB.where('movimentos', m => m.origem === 'djen').sort((a, b) => String(b.data).localeCompare(String(a.data))).slice(0, 5);
    return `<section class="card djen-card"><header><h2>${icon('mail')} Intimações pela OAB (DJEN)</h2><span class="muted small" data-djen-st>${DJEN.rodando ? icon('sync', 'spin') + ' consultando…' : DJEN.status()}</span></header>
      ${pend.length ? `<div class="notice">${icon('alert')}<div><b>${pend.length} processo(s) com intimação em nome dos advogados do escritório ainda não estão cadastrados.</b><div class="btn-row" style="margin-top:8px"><button class="btn primary sm" id="djPend">${icon('list')} Revisar e cadastrar</button></div></div></div>` : ''}
      ${recentes.length ? `<ul class="feed">${recentes.map(m => { const p = DB.get('processos', m.processoId); return `<li><a href="#/processo/${m.processoId}"><time>${fmtDate(m.data)}</time><div><b>${esc(m.titulo)}</b><small>${esc(p ? fmtCNJ(p.numero) + ' · ' + (clienteNomes(p) || p.classe || '') : '')}</small></div></a></li>`; }).join('')}</ul>` : '<p class="muted small">Nenhuma intimação lançada ainda.</p>'}
      <div class="right btn-row">${DJEN.cadastrados().length ? `<button class="btn ghost sm" id="djDesf">${icon('list')} Processos cadastrados pela OAB (${DJEN.cadastrados().length})</button>` : ''}<button class="btn ghost sm" id="djAgora">${icon('sync')} Consultar agora</button></div></section>`;
  },
  bindCard(root) {
    $('#djPend', root)?.addEventListener('click', () => DJEN.revisarPendentes());
    $('#djAgora', root)?.addEventListener('click', () => DJEN.sincronizar({ manual: true }));
    $('#djDesf', root)?.addEventListener('click', () => DJEN.gerenciarCadastrados());
  },
  /* ---------- partes, advogados e cliente ---------- */
  PJ: /\b(ltda|s\.?\s?\/?a\.?|eireli|\bme\b|epp|cia|companhia|banco|instituto|associa[cç][aã]o|cooperativa|funda[cç][aã]o|sindicato|munic[ií]pio|estado d|uni[aã]o|inss|caixa econ|empresa|com[eé]rcio|servi[cç]os|engenharia|construtora|ind[uú]stria|condom[ií]nio|igreja|partido|minist[eé]rio|secretaria|prefeitura|c[aâ]mara)\b/i,
  intsDe(q) { return (q.intimacoes || []).some(i => i.dest) ? q.intimacoes : [{ dest: q.partes || [], advs: [] }]; },
  meuAdv(a) { return DJEN.advogados().some(x => onlyDigits(x.oab) === onlyDigits(a.oab) && String(x.uf).toUpperCase() === String(a.uf || '').toUpperCase()) || DJEN.advogados().some(x => a.nome && norm(x.nome) === norm(a.nome)); },
  /** lê as intimações: partes por polo, advogados de cada polo e votos de lado (intimações que só intimam um polo) */
  analisar(ints) {
    const partes = [], votos = { Ativo: 0, Passivo: 0 };
    const achar = nome => partes.find(p => norm(p.nome) === norm(nome));
    for (const i of ints) {
      const dest = (i.dest || []).filter(d => d.nome);
      dest.forEach(d => { const p = achar(d.nome); if (!p) partes.push({ nome: d.nome, polo: d.polo || '', papel: d.papel || '', advogados: [] }); else if (!p.polo && d.polo) p.polo = d.polo; });
      const polos = [...new Set(dest.map(d => d.polo || '?'))];
      if (polos.length !== 1 || !['Ativo', 'Passivo'].includes(polos[0])) continue;
      votos[polos[0]]++;
      dest.forEach(d => { const p = achar(d.nome); (i.advs || []).forEach(a => { if (a.nome && !p.advogados.some(x => norm(x.nome) === norm(a.nome))) p.advogados.push({ nome: a.nome, oab: a.oab || '', uf: a.uf || '', escritorio: DJEN.meuAdv(a) }); }); });
    }
    // os próprios advogados do escritório não são partes (ex.: execução de honorários aparece com o nome do advogado)
    const meus = new Set(DJEN.advogados().map(a => norm(a.nome)).filter(Boolean));
    return { partes: partes.filter(p => !meus.has(norm(p.nome))), votos };
  },
  clienteDe: pt => DB.all('clientes').find(c => norm(c.nome) === norm(pt.nome)) || null,
  /** sugestão de cliente: 1º parte que já é cliente cadastrado; 2º sinal forte das intimações (só um polo intimado, ≥2 vezes, nenhuma do outro) com uma única parte nesse polo */
  sugerir(partes, votos) {
    const k = partes.findIndex(p => DJEN.clienteDe(p)); if (k >= 0) return { i: k, por: 'já é cliente' };
    const forte = votos.Ativo >= 2 && !votos.Passivo ? 'Ativo' : votos.Passivo >= 2 && !votos.Ativo ? 'Passivo' : null;
    const l = forte ? partes.map((p, i) => [p, i]).filter(([p]) => p.polo === forte) : [];
    return l.length === 1 ? { i: l[0][1], por: 'sugestão pelas intimações' } : null;
  },
  /** seletor "quem é o cliente" na revisão */
  clienteSelect(q, i) {
    const { partes, votos } = DJEN.analisar(DJEN.intsDe(q)), sug = DJEN.sugerir(partes, votos);
    if (!partes.length) return '<small class="muted">sem partes na intimação</small>';
    return `<select class="input sm" data-djcli="${i}"><option value="">Definir depois</option>${partes.map((p, k) => `<option value="${esc(p.nome)}" ${sug?.i === k ? 'selected' : ''}>${esc(p.nome.length > 42 ? p.nome.slice(0, 40) + '…' : p.nome)}${p.polo ? ' (' + esc(p.polo.toLowerCase()) + ')' : ''}${DJEN.clienteDe(p) ? ' ✓' : ''}</option>`).join('')}</select>${sug ? `<br><small class="muted">${esc(sug.por)}</small>` : ''}`;
  },
  fundirPartes(atuais, novas) {
    const l = (atuais || []).map(p => ({ ...p, advogados: [...(p.advogados || [])] }));
    for (const n of novas) {
      let p = l.find(x => norm(x.nome) === norm(n.nome));
      if (!p) { l.push({ ...n, advogados: [...(n.advogados || [])] }); continue; }
      ['polo', 'papel', 'doc'].forEach(k => { if (!p[k] && n[k]) p[k] = n[k]; });
      if (n.cliente) p.cliente = true;
      (n.advogados || []).forEach(a => { if (!p.advogados.some(x => norm(x.nome) === norm(a.nome))) p.advogados.push(a); });
    }
    return l;
  },
  poloCliente(lado, area) { const trab = area === 'trabalhista'; return lado === 'Ativo' ? (trab ? 'Reclamante' : 'Autor') : lado === 'Passivo' ? (trab ? 'Reclamado' : 'Réu') : 'Terceiro interessado'; },
  /**
   * Grava as partes no processo. Cliente: escolha = nome da parte escolhida na revisão (cria o cliente se preciso);
   * sem escolha, só vincula se alguma parte JÁ for cliente cadastrado. Devolve true se mudou algo.
   */
  async aplicarPartes(p, ints, escolha) {
    const { partes } = DJEN.analisar(ints);
    if (!partes.length) return false;
    const antes = JSON.stringify([p.partes, p.clienteIds, p.parteContraria, p.polo]);
    p.partes = DJEN.fundirPartes(p.partes, partes);
    if (!(p.clienteIds || []).length) {
      let alvo = escolha ? p.partes.find(x => norm(x.nome) === norm(escolha)) : p.partes.find(x => DJEN.clienteDe(x));
      if (alvo) {
        let c = DJEN.clienteDe(alvo);
        if (!c) { c = { id: uid('cl'), tipo: DJEN.PJ.test(alvo.nome) ? 'Pessoa jurídica' : 'Pessoa física', nome: alvo.nome, obs: `Cadastrado pelo processo ${fmtCNJ(p.numero)} (intimação no DJEN). Completar CPF/CNPJ e contato.` }; await DB.save('clientes', c); }
        alvo.cliente = true; p.clienteIds = [c.id];
      }
    }
    const pc = p.partes.find(x => x.cliente);
    if (pc && pc.polo) {
      if (!p.polo) p.polo = DJEN.poloCliente(pc.polo, p.area);
      if (!p.parteContraria) p.parteContraria = p.partes.filter(x => x.polo && x.polo !== pc.polo && x.polo !== 'Terceiro').map(x => x.nome).join('; ');
    }
    return JSON.stringify([p.partes, p.clienteIds, p.parteContraria, p.polo]) !== antes;
  },
  /* ---------- processos encontrados pela OAB ---------- */
  revisarPendentes() {
    const st = DJEN.estado(), existe = new Set(DB.all('processos').map(p => onlyDigits(p.numero)));
    const pend = (st.pendentes || []).filter(q => !existe.has(q.numero));
    if (!pend.length) return UI.toast('Nenhum processo pendente.');
    const m = UI.modal({
      title: 'Processos encontrados pela OAB', sub: `${pend.length} processo(s) com intimação no DJEN em nome dos advogados do escritório`, wide: true,
      body: `<p class="muted small"><b>Marque só os processos que o escritório acompanha</b> (nenhum vem marcado; a caixa do cabeçalho marca todos). O app cria o processo com tribunal, vara, classe e as partes de cada polo, busca os andamentos no DataJud e lança as intimações. Na coluna “Cliente do escritório”, escolha qual parte é o cliente: partes que já são clientes vêm marcadas (✓); nas demais, o app sugere quando as intimações dão sinal claro. O cliente é vinculado ou criado na hora — e pode ficar para depois. Em “Representação”, diga se o processo é <b>próprio</b> ou <b>em parceria</b> (o app já indica quando um parceiro cadastrado é intimado junto); processos em parceria vão para a relação própria, abaixo dos processos do escritório.</p>
        <div class="table-wrap tw-fixa"><table class="dt"><thead><tr><th><input type="checkbox" id="djTodos" title="Marcar/desmarcar todos"></th><th>Processo</th><th>Tribunal / órgão</th><th>Classe</th><th>Partes</th><th>Cliente do escritório</th><th>Representação</th><th>Última intimação</th></tr></thead><tbody>
        ${pend.map((q, i) => `<tr><td><input type="checkbox" data-dj="${i}"></td><td class="mono">${esc(fmtCNJ(q.numero))}</td><td>${esc(q.tribunal || '')}<br><small class="muted">${esc(q.orgao || '')}</small></td><td>${esc(q.classe || '')}</td><td class="wrap"><small>${q.partes.slice(0, 4).map(p => esc(p.nome) + (p.polo ? ` <em class="muted">(${esc(p.polo)})</em>` : '')).join('<br>')}</small></td><td>${DJEN.clienteSelect(q, i)}</td><td>${Parceria.select(q, i)}</td><td>${esc(fmtDate(q.ultima))}<br><small class="muted">${q.intimacoes.length} intimação(ões)</small></td></tr>`).join('')}
        </tbody></table></div>`,
      foot: `<button class="btn ghost" id="djIgn">Ignorar marcados</button><span class="sp"></span><button class="btn ghost" data-close>Fechar</button><button class="btn primary" id="djCad">${icon('plus')} Cadastrar marcados</button>`
    });
    const marcados = () => $$('[data-dj]:checked', m).map(c => pend[+c.dataset.dj]);
    const conta = () => { const n = marcados().length; $('#djCad', m).innerHTML = `${icon('plus')} Cadastrar ${n} de ${pend.length}`; $('#djCad', m).disabled = !n; $('#djIgn', m).textContent = `Ignorar ${n} marcado(s)`; };
    $('#djTodos', m).onchange = ev => { $$('[data-dj]', m).forEach(c => c.checked = ev.target.checked); conta(); };
    $$('[data-dj]', m).forEach(c => c.onchange = conta); conta();
    $('#djIgn', m).onclick = async () => {
      const sel = marcados(); if (!sel.length) return;
      if (!await UI.confirm(`Ignorar ${sel.length} processo(s)? Eles não voltarão a aparecer nesta lista.`, 'Ignorar', false)) return;
      const nums = new Set(sel.map(q => q.numero));
      await DB.save('config', { ...st, pendentes: pend.filter(q => !nums.has(q.numero)), ignorados: [...new Set([...(st.ignorados || []), ...nums])] });
      UI.toast(`${sel.length} processo(s) ignorado(s).`); App.render(true);
    };
    $('#djCad', m).onclick = async () => {
      const sel = marcados(); if (!sel.length) return;
      if (DJEN.rodando) return UI.toast('Aguarde: a consulta ao DJEN está em andamento.', 'warn');
      const b = $('#djCad', m); b.disabled = true; DJEN.rodando = true;
      const vis = escritorio().djVisivel !== false; let n = 0, semCli = 0, jaTinha = 0;
      try {
      for (const q of sel) {
        b.innerHTML = `${icon('sync', 'spin')} Cadastrando ${++n} de ${sel.length}…`;
        if (DB.all('processos').some(x => onlyDigits(x.numero) === q.numero)) { jaTinha++; continue; } // nunca duplica
        const proc = { numero: q.numero, area: DJEN.areaPorTribunal(q.numero, q.classe), tribunal: q.tribunal || (tribunalAlias(q.numero) || '').toUpperCase(), orgao: q.orgao, classe: q.classe, status: 'Ativo', clienteIds: [], partes: [], responsavel: DJEN.nomeAdv(q.advogado), obs: 'Cadastrado pela consulta à OAB no DJEN.', origemCadastro: 'djen' };
        await DJEN.aplicarPartes(proc, DJEN.intsDe(q), $(`[data-djcli="${pend.indexOf(q)}"]`, m)?.value || '');
        await Parceria.aplicar(proc, $(`[data-djrep="${pend.indexOf(q)}"]`, m)?.value || '');
        if (!proc.clienteIds.length) { semCli++; proc.obs += ' Indicar o cliente.'; }
        const [p] = await DB.save('processos', proc);
        await DB.save('movimentos', q.intimacoes.map(i => ({ processoId: p.id, data: i.data, titulo: `${i.tipo}${i.tipoDoc ? ' — ' + i.tipoDoc : ''} (DJEN)`, descricao: i.texto, origem: 'djen', chave: 'djen:' + i.id, visivelCliente: false, link: i.link || '' })));
        if (Session.remote && validCNJ(q.numero)) { try { const r = await apiT('datajud', { numero: q.numero }, 90000); const novos = Judicial.mergeDatajud(p, r); await DB.save('processos', p); if (novos.length) await DB.save('movimentos', novos.map(x => ({ ...x, visivelCliente: vis }))); } catch { } }
      }
      } finally { DJEN.rodando = false; }
      const nums = new Set(sel.map(q => q.numero));
      await DB.save('config', { ...DJEN.estado(), pendentes: (DJEN.estado().pendentes || []).filter(q => !nums.has(q.numero)) });
      UI.closeModal(); UI.toast(`${sel.length - jaTinha} processo(s) cadastrado(s)${jaTinha ? ` · ${jaTinha} já existia(m) e não foi(ram) duplicado(s)` : ''}${semCli ? ` · ${semCli} ainda sem cliente (indique depois, no processo)` : ', com partes e cliente'}.`, 'ok', 8000);
      location.hash = '#/judicial/todos'; App.render();
    };
  },
  /** processos que entraram pela consulta à OAB */
  cadastrados() { return DB.all('processos').filter(p => p.origemCadastro === 'djen' || /^Cadastrado pela consulta à OAB/.test(p.obs || '')); },
  /** desfazer em lote: devolve à lista de revisão ou remove e ignora */
  gerenciarCadastrados() {
    const l = DJEN.cadastrados().sort((a, b) => String(b.criadoEm || '').localeCompare(String(a.criadoEm || '')));
    if (!l.length) return UI.toast('Nenhum processo cadastrado pela OAB.');
    const m = UI.modal({
      title: 'Processos cadastrados pela OAB', sub: `${l.length} processo(s) entraram pela consulta ao DJEN`, wide: true,
      body: `<p class="muted small">Marque os que <b>não</b> devem ficar na relação do escritório. <b>Devolver para a revisão</b> tira o processo da relação e o põe de volta na lista “Revisar e cadastrar”; <b>Remover e ignorar</b> tira e não mostra mais nas consultas pela OAB. Movimentações e prazos desses processos também saem.</p>
        <div class="table-wrap"><table class="dt"><thead><tr><th><input type="checkbox" id="dcTodos"></th><th>Processo</th><th>Tribunal / órgão</th><th>Classe</th><th>Cliente</th><th>Movimentações</th></tr></thead><tbody>
        ${l.map((p, i) => `<tr><td><input type="checkbox" data-dc="${i}"></td><td class="mono">${esc(fmtCNJ(p.numero))}</td><td>${esc(p.tribunal || '')}<br><small class="muted">${esc(p.orgao || '')}</small></td><td>${esc(p.classe || '')}</td><td>${esc(clienteNomes(p) || '—')}</td><td>${DB.where('movimentos', x => x.processoId === p.id).length}</td></tr>`).join('')}
        </tbody></table></div>`,
      foot: `<button class="btn ghost danger-text" id="dcIgn" disabled>Remover e ignorar</button><span class="sp"></span><button class="btn ghost" data-close>Fechar</button><button class="btn primary" id="dcVolta" disabled>Devolver para a revisão</button>`
    });
    const sel = () => $$('[data-dc]:checked', m).map(c => l[+c.dataset.dc]);
    const conta = () => { const n = sel().length; $('#dcVolta', m).disabled = $('#dcIgn', m).disabled = !n; $('#dcVolta', m).textContent = `Devolver ${n} para a revisão`; $('#dcIgn', m).textContent = `Remover e ignorar ${n}`; };
    $('#dcTodos', m).onchange = ev => { $$('[data-dc]', m).forEach(c => c.checked = ev.target.checked); conta(); };
    $$('[data-dc]', m).forEach(c => c.onchange = conta); conta();
    const tirar = async (ignorar, ps) => {
      if (!ps.length) return;
      const st = DJEN.estado(), pend = [...(st.pendentes || [])], ign = new Set(st.ignorados || []);
      for (const p of ps) {
        const n = onlyDigits(p.numero), movs = DB.where('movimentos', x => x.processoId === p.id);
        if (ignorar) ign.add(n);
        else if (!pend.some(q => q.numero === n)) {
          const ints = movs.filter(x => x.origem === 'djen').map(x => ({ id: String(x.chave || '').replace('djen:', '') || x.id, data: x.data, tipo: (x.titulo || '').split(' — ')[0].replace(' (DJEN)', ''), tipoDoc: ((x.titulo || '').split(' — ')[1] || '').replace(' (DJEN)', ''), texto: x.descricao || '', link: x.link || '', dest: (p.partes || []).filter(y => y.polo).map(y => ({ nome: y.nome, polo: y.polo })), advs: [] }));
          pend.push({ numero: n, tribunal: p.tribunal, orgao: p.orgao, classe: p.classe, partes: (p.partes || []).map(y => ({ nome: y.nome, polo: y.polo })), intimacoes: ints, advogado: p.responsavel, ultima: ints.map(x => x.data).sort().pop() || '' });
        }
        if (movs.length) await DB.remove('movimentos', movs.map(x => x.id));
        const zs = DB.where('prazos', x => x.processoId === p.id); if (zs.length) await DB.remove('prazos', zs.map(x => x.id));
      }
      await DB.remove('processos', ps.map(p => p.id));
      await DB.save('config', { ...st, id: 'djen', pendentes: pend.filter(q => !ign.has(q.numero)), ignorados: [...ign] });
      UI.closeModal(); UI.toast(ignorar ? `${ps.length} processo(s) removido(s) e ignorado(s).` : `${ps.length} processo(s) devolvido(s) para a revisão.`, 'ok', 7000); App.render(true);
    };
    $('#dcVolta', m).onclick = () => tirar(false, sel());
    $('#dcIgn', m).onclick = async () => { const ps = sel(); if (await UI.confirm(`Remover ${ps.length} processo(s) da relação do escritório e não mostrar mais nas consultas pela OAB?`, 'Remover')) tirar(true, ps); };
  },
  /* ---------- cadastro dos advogados (Gestão do App › Sistema) ---------- */
  advHtml() {
    const lista = escritorio().advogados || [];
    return `<p class="muted small">Informe só o <b>número da OAB e a seccional</b>; o nome vem do próprio DJEN. O app consulta <b>uma vez por dia</b>, sozinho, as intimações publicadas no DJEN em nome destes advogados: lança as intimações nos processos e mostra os processos ainda não cadastrados.</p>
      ${lista.length ? `<div class="adv-list">${lista.map((a, i) => `<div class="adv-row"><span class="dot ${a.ativo !== false ? 'ok' : 'off'}"></span><div><b>${esc(a.nome || 'Nome aparece após a primeira consulta')}</b><small>OAB/${esc(String(a.uf || '').toUpperCase())} ${esc(a.oab)}</small></div><button class="btn ghost sm" data-advtg="${i}">${a.ativo !== false ? 'Pausar' : 'Ativar'}</button><button class="icon-btn sm" data-advrm="${i}" title="Remover">${icon('trash')}</button></div>`).join('')}</div>` : '<p class="muted small">Nenhum advogado cadastrado.</p>'}
      <form class="adv-form" id="advForm"><input name="oab" placeholder="Nº da OAB" inputmode="numeric"><select name="uf">${UF_TR.slice(1).map(u => u === 'dft' ? 'DF' : u.toUpperCase()).sort().map(u => `<option ${u === 'PB' ? 'selected' : ''}>${u}</option>`).join('')}</select><button class="btn primary sm">${icon('plus')} Adicionar</button></form>
      <div class="conn"><span class="dot ${DJEN.estado().erro ? 'off' : DJEN.estado().ultimaExec ? 'ok' : 'off'}"></span><div><b>Consulta diária ao DJEN</b><small data-djen-st>${DJEN.status()}</small></div><button class="btn ghost sm" id="advAgora">Consultar agora</button></div>`;
  },
  bindAdv(el) {
    const salvar = async lista => { await DB.save('config', { ...escritorio(), id: 'escritorio', advogados: lista }); Gestao.sistema(el); };
    $('#advForm', el)?.addEventListener('submit', ev => {
      ev.preventDefault(); const f = ev.target, oab = onlyDigits(f.oab.value);
      if (!oab) return UI.toast('Informe o número da OAB.', 'bad');
      const lista = [...(escritorio().advogados || [])];
      if (lista.some(a => onlyDigits(a.oab) === oab && String(a.uf).toUpperCase() === f.uf.value)) return UI.toast('Essa OAB já está cadastrada.', 'warn');
      lista.push({ id: uid('ad'), nome: '', oab, uf: f.uf.value, ativo: true });
      salvar(lista).then(() => { UI.toast(`OAB/${f.uf.value} ${oab} cadastrada. Buscando todas as intimações dele no DJEN — o nome vem de lá.`, 'ok', 7000); $('#advAgora', el)?.click(); });
    });
    $$('[data-advtg]', el).forEach(b => b.onclick = () => { const l = [...escritorio().advogados]; l[+b.dataset.advtg] = { ...l[+b.dataset.advtg], ativo: l[+b.dataset.advtg].ativo === false }; salvar(l); });
    $$('[data-advrm]', el).forEach(b => b.onclick = async () => { if (!await UI.confirm('Remover este advogado da consulta diária?', 'Remover')) return; const l = [...escritorio().advogados]; l.splice(+b.dataset.advrm, 1); salvar(l); });
    $('#advAgora', el)?.addEventListener('click', () => DJEN.sincronizar({ manual: true, progresso: t => $$('[data-djen-st]').forEach(x => x.innerHTML = icon('sync', 'spin') + ' ' + esc(t)) }));
  }
};
/* =====================================================================
   ATENDIMENTOS — do primeiro contato à petição inicial
   1) Cliente e caso  2) Contrato de honorários  3) Procuração  4) Relato e documentos
   5) Petição inicial (IA redige, o advogado revisa no editor)
   ===================================================================== */
const Atend = {
  STATUS: ['Em atendimento', 'Contrato gerado', 'Contrato assinado', 'Inicial em elaboração', 'Inicial pronta', 'Ajuizado', 'Não prosseguiu'],
  STATUS_ADM: ['Em atendimento', 'Contrato gerado', 'Contrato assinado', 'Requerimento em elaboração', 'Requerimento pronto', 'Concluído', 'Não prosseguiu'],
  /** órgãos/cartórios do atendimento administrativo (pode ser mais de um) */
  orgaos: a => (Array.isArray(a.orgaos) && a.orgaos.length ? a.orgaos : a.orgao ? [a.orgao] : []).map(x => String(x || '').trim()).filter(Boolean),
  orgaosTxt: (a, sep = ' e ') => { const l = Atend.orgaos(a); return l.length > 1 ? l.slice(0, -1).join(', ') + sep + l[l.length - 1] : l[0] || ''; },
  /** requerimentos por órgão; o antigo (inicialHtml) vale para o primeiro órgão */
  reqs: a => { const r = { ...(a.reqs || {}) }, o = Atend.orgaos(a); if (a.inicialHtml && o[0] && !r[o[0]]) r[o[0]] = { html: a.inicialHtml, opcoes: a.opcoesInicial || {} }; return r; },
  /** demandas criadas a partir do atendimento */
  demandas: a => DB.where('demandas', d => d.atendimentoId === a.id || d.id === a.demandaId || (a.demandaIds || []).includes(d.id)),
  TABS: [['caso', 'Cliente e caso', 'user'], ['contrato', 'Contrato de honorários', 'file'], ['procuracao', 'Procuração', 'edit'], ['fatos', 'Relato e documentos', 'list'], ['inicial', 'Petição inicial', 'gavel']],
  /** atendimento da esfera administrativa/extrajudicial (cartórios, prefeitura, INSS…) */
  adm: a => a?.esfera === 'administrativo',
  stList: a => Atend.adm(a) ? Atend.STATUS_ADM : Atend.STATUS,
  tabs: a => Atend.adm(a) ? Atend.TABS.map(t => t[0] === 'inicial' ? ['inicial', 'Requerimento', 'stamp'] : t) : Atend.TABS,
  fim: /Ajuizado|Protocolado|Concluído|Não prosseguiu/,
  tom: s => /Ajuizado|Protocolado|Concluído/.test(s) ? 'good' : /Não prosseguiu/.test(s) ? 'neutral' : /assinado|pront/.test(s) ? 'info' : 'warn',
  cli: a => DB.get('clientes', a.clienteId),
  /** todos os clientes do atendimento: o principal e os demais requerentes/autores (ex.: cônjuge) */
  clis: a => [a.clienteId, ...(a.outrosClientes || [])].filter((x, i, l) => x && l.indexOf(x) === i).map(id => DB.get('clientes', id)).filter(Boolean),
  ids: a => Atend.clis(a).map(c => c.id),
  nomes: (a, sep = ' e ') => { const l = Atend.clis(a).map(c => c.nome); return l.length > 1 ? l.slice(0, -1).join(', ') + sep + l[l.length - 1] : l[0] || ''; },
  /** qualificação de todos, na ordem: "FULANO, …; e BELTRANO, …" */
  qualifs(a, html = true) { const l = Atend.clis(a).map(c => Atend.qualif(c, html)); return l.length > 1 ? l.slice(0, -1).join('; ') + '; e ' + l[l.length - 1] : l[0] || ''; },
  assinaturas: (a, papel) => Atend.clis(a).map(c => `<div><span></span><b>${esc(String(c.nome).toUpperCase())}</b>${papel}</div>`).join('') || `<div><span></span><b>${papel.toUpperCase()}</b>${papel}</div>`,

  /* ---------- lista ---------- */
  list(v, esfera = 'judicial') {
    const adm = esfera === 'administrativo', sec = adm ? 'Contencioso administrativo' : 'Judicial';
    App.crumbs([{ t: sec }, { t: 'Atendimentos' }]);
    const l = DB.where('atendimentos', a => Atend.adm(a) === adm).sort((a, b) => String(b.atualizadoEm || b.criadoEm || '').localeCompare(String(a.atualizadoEm || a.criadoEm || '')));
    const abertos = l.filter(a => !Atend.fim.test(a.status || ''));
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">${sec}</span><h1>${icon('briefcase', 'h-ic')} Atendimentos</h1><p class="muted">${adm ? 'Do primeiro contato ao protocolo no órgão ou cartório: contrato de honorários, procuração, relato, documentos e requerimento.' : 'Do primeiro contato com o cliente ao ajuizamento: contrato de honorários, relato dos fatos, documentos e petição inicial.'}</p></div>
      <div class="actions"><button class="btn primary" id="aNovo">${icon('plus')} Novo atendimento</button></div></div>
      <div class="kpis sm">${kpi('Em aberto', abertos.length)}${kpi('Contratos assinados', l.filter(a => a.contratoAssinado).length)}${adm ? kpi('Requerimentos prontos', l.filter(a => a.status === 'Requerimento pronto').length) + kpi('Protocolados', l.filter(a => a.status === 'Protocolado').length) : kpi('Iniciais prontas', l.filter(a => a.status === 'Inicial pronta').length) + kpi('Ajuizados', l.filter(a => a.status === 'Ajuizado').length)}</div>
      <section class="card flush" id="atTbl"></section>`;
    const rows = l.map(a => ({ ...a, _cli: Atend.nomes(a, ' e ') || '—', _area: adm ? (a.tipoAdm || '') : AREAS[a.area]?.nome || '', _pc: adm ? Atend.orgaosTxt(a, '; ') : a.parteContraria, _upd: String(a.atualizadoEm || a.criadoEm || a.updatedAt || '').slice(0, 10) }));
    dataTable($('#atTbl'), {
      id: adm ? 'atendAdm' : 'atend', rows, schema: { fields: [F('_cli', 'Cliente'), F('assunto', adm ? 'Assunto / pedido' : 'Assunto / ação'), F('_area', adm ? 'Tipo de demanda' : 'Área'), F('_pc', adm ? 'Órgão / cartório' : 'Parte contrária'), F('status', 'Situação'), F('_upd', 'Atualizado', 'date')] },
      cols: ['_cli', 'assunto', '_area', '_pc', 'status', '_upd'],
      filters: [{ k: 'status', label: 'Situação', opts: adm ? Atend.STATUS_ADM : Atend.STATUS }],
      onOpen: a => location.hash = '#/atendimento/' + a.id, emptyMsg: 'Nenhum atendimento. Comece por “Novo atendimento” (ou pelo cadastro do cliente).'
    });
    $('#aNovo').onclick = () => Atend.novo(null, esfera);
  },

  /* ---------- novo ---------- */
  novo(clienteId, esfera) {
    const cls = DB.all('clientes').sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    const m = UI.modal({ title: 'Novo atendimento', sub: 'Abra o atendimento; o contrato, a procuração, o relato e a peça vêm nas próximas etapas.', body: `<form class="grid-form" id="anf">
      <div class="fld full"><label>O trabalho do escritório será *</label><div class="esf-sel">
        <label><input type="radio" name="esf" value="judicial" ${esfera !== 'administrativo' ? 'checked' : ''}><span>${icon('scale')}<b>Judicial</b><small>ação perante o Poder Judiciário</small></span></label>
        <label><input type="radio" name="esf" value="administrativo" ${esfera === 'administrativo' ? 'checked' : ''}><span>${icon('stamp')}<b>Administrativo / extrajudicial</b><small>cartório, prefeitura, INSS, Detran, fisco, órgão público</small></span></label></div></div>
      <div class="fld full"><label>Cliente *</label><select name="cli"><option value="">— escolha —</option>${cls.map(c => `<option value="${c.id}" ${c.id === clienteId ? 'selected' : ''}>${esc(c.nome)}${c.doc ? ' · ' + esc(fmtDoc(c.doc)) : ''}</option>`).join('')}<option value="_novo">+ Cadastrar novo cliente…</option></select></div>
      <div class="fld" data-esf="judicial"><label>Área *</label><select name="area">${Object.entries(AREAS).map(([k, a]) => `<option value="${k}">${esc(a.nome)}</option>`).join('')}</select></div>
      <div class="fld" data-esf="judicial"><label>Parte contrária</label><input name="pc" placeholder="Ex.: Hapvida Assistência Médica S.A."></div>
      <div class="fld" data-esf="administrativo"><label>Tipo de demanda *</label><select name="tipoAdm">${Adm.optTipos()}</select></div>
      <div class="fld" data-esf="administrativo"><label>Órgão(s) / cartório(s)</label><input name="orgao" placeholder="Ex.: Prefeitura de João Pessoa; Registro de Imóveis da Zona Sul"><small class="hint">Mais de um? Separe com ponto e vírgula.</small></div>
      <div class="fld full" data-esf="administrativo"><label>Outros interessados</label><input name="interessados" placeholder="Ex.: demais herdeiros, cônjuge, confrontantes"></div>
      <div class="fld full"><label>Assunto / <span data-esf="judicial">ação pretendida</span><span data-esf="administrativo">pedido</span> *</label><input name="assunto" placeholder="Ex.: Negativa de cobertura de internação — obrigação de fazer e danos morais"></div></form>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="anOk">${icon('check')} Abrir atendimento</button>` });
    const f = $('#anf', m), esf = () => $('[name=esf]:checked', f).value;
    const vis = () => { const e = esf(); $$('[data-esf]', f).forEach(x => x.hidden = x.dataset.esf !== e); f.assunto.placeholder = e === 'administrativo' ? 'Ex.: Inventário extrajudicial dos bens deixados por José da Silva' : 'Ex.: Negativa de cobertura de internação — obrigação de fazer e danos morais'; };
    $$('[name=esf]', f).forEach(r => r.onchange = vis); vis();
    f.tipoAdm.onchange = () => { if (!f.assunto.value.trim() && f.tipoAdm.value) f.assunto.value = f.tipoAdm.value; };
    f.cli.onchange = () => { if (f.cli.value === '_novo') { f.cli.value = ''; const e = esf(); UI.editRecord('clientes', null, { onSaved: c => Atend.novo(c.id, e) }); } };
    $('#anOk', m).onclick = async () => {
      const adm = esf() === 'administrativo';
      if (!f.cli.value || !f.assunto.value.trim() || (adm && !f.tipoAdm.value)) return UI.toast(adm ? 'Escolha o cliente, o tipo de demanda e informe o pedido.' : 'Escolha o cliente e informe o assunto.', 'bad');
      const hon = { tipo: adm ? 'fixo' : 'misto', abrangencia: 'primeiro', parcelas: 1, percentual: 30, cidade: 'João Pessoa' };
      const [a] = await DB.save('atendimentos', adm
        ? { esfera: 'administrativo', clienteId: f.cli.value, tipoAdm: f.tipoAdm.value, orgaos: f.orgao.value.split(';').map(x => x.trim()).filter(Boolean), parteContraria: f.interessados.value.trim(), assunto: f.assunto.value.trim(), status: 'Em atendimento', documentos: [], honorarios: hon }
        : { esfera: 'judicial', clienteId: f.cli.value, area: f.area.value, assunto: f.assunto.value.trim(), parteContraria: f.pc.value.trim(), status: 'Em atendimento', documentos: [], honorarios: hon });
      UI.closeModal(); location.hash = '#/atendimento/' + a.id + '/caso';
    };
  },

  /* ---------- detalhe ---------- */
  detail(v, id, tab) {
    const a = DB.get('atendimentos', id);
    if (!a) { v.innerHTML = `<div class="empty">${icon('alert')}<p>Atendimento não encontrado.</p></div>`; return; }
    const c = Atend.cli(a);
    const adm = Atend.adm(a);
    App.crumbs([{ t: adm ? 'Atendimentos administrativos' : 'Atendimentos', href: adm ? '/adm-atendimentos' : '/atendimentos' }, { t: c?.nome || 'Atendimento' }]);
    const feito = { caso: !!(c && a.assunto), contrato: !!a.contratoHtml, procuracao: !!a.procuracaoHtml, fatos: !!(a.relato || (a.documentos || []).length), inicial: adm ? (Atend.demandas(a).length > 0 || /Concluído|Protocolado/.test(a.status || '')) : !!a.inicialHtml };
    v.innerHTML = `<div class="proc-h"><div>
        <div class="proc-tags">${adm ? `<span class="pill neutral">${icon('stamp')} Administrativo</span> ${pill(a.tipoAdm || '')}` : pill(AREAS[a.area]?.nome || '')} <span class="pill ${Atend.tom(a.status)}">${esc(a.status || 'Em atendimento')}</span>${a.processoId ? ` <a class="tag" href="#/processo/${a.processoId}">${icon('link')} processo</a>` : ''}${adm && Atend.demandas(a).length ? ` <a class="tag" href="#/atendimento/${a.id}/inicial">${icon('link')} ${Atend.demandas(a).length} demanda(s)</a>` : ''}</div>
        <h1 class="at-tit">${esc(Atend.nomes(a) || 'Cliente não encontrado')}</h1>
        <p class="proc-sub">${esc(a.assunto || '')}${adm ? (Atend.orgaos(a).length ? ` · ${esc(Atend.orgaosTxt(a, '; '))}` : '') : a.parteContraria ? ` <span class="vs">×</span> ${esc(a.parteContraria)}` : ''}</p></div>
        <div class="actions wrap"><select class="input" id="atSt" title="Situação do atendimento">${Atend.stList(a).map(s => `<option ${s === a.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div></div>
      <nav class="steps">${Atend.tabs(a).map(([k, t, ic], i) => `<a href="#/atendimento/${id}/${k}" class="${k === tab ? 'on' : ''} ${feito[k] ? 'ok' : ''}"><span class="n">${feito[k] ? icon('check') : i + 1}</span>${esc(t)}</a>`).join('')}</nav>
      <div id="atBody"></div>`;
    $('#atSt').onchange = async e => { await DB.save('atendimentos', { ...a, status: e.target.value }); UI.toast('Situação atualizada.'); App.render(true); };
    const host = $('#atBody');
    ({ caso: Atend.tCaso, contrato: Atend.tContrato, procuracao: Atend.tProcuracao, fatos: Atend.tFatos, inicial: adm ? Atend.tRequerimento : Atend.tInicial }[tab] || Atend.tCaso)(host, a, c);
  },
  async salvar(a, campos, msg) { Object.assign(a, campos); await DB.save('atendimentos', a); if (msg) UI.toast(msg); },

  /* ---------- 1. cliente e caso ---------- */
  faltas(c) {
    if (!c) return ['cliente'];
    const pj = c.tipo === 'Pessoa jurídica' || onlyDigits(c.doc).length === 14;
    return (pj ? [['doc', 'CNPJ'], ['endereco', 'endereço da sede'], ['representante', 'representante legal']] : [['doc', 'CPF'], ['rg', 'RG'], ['nacionalidade', 'nacionalidade'], ['estadoCivil', 'estado civil'], ['profissao', 'profissão'], ['endereco', 'endereço']]).filter(([k]) => !c[k]).map(([, l]) => l);
  },
  tCaso(host, a, c) {
    const fal = Atend.faltas(c), adm = Atend.adm(a);
    host.innerHTML = `<div class="grid-main"><section class="card"><header><h2>${icon('briefcase')} O caso</h2></header>
      <form class="grid-form" id="cf">
        <div class="fld"><label>Esfera</label><select name="esfera"><option value="judicial">Judicial</option><option value="administrativo" ${adm ? 'selected' : ''}>Administrativo / extrajudicial</option></select></div>
        ${adm ? `<div class="fld"><label>Tipo de demanda</label><select name="tipoAdm">${Adm.optTipos(a.tipoAdm)}</select></div>
        <div class="fld full"><label>Órgãos / cartórios onde o caso vai tramitar</label><div class="org-list" id="orgL">${(Atend.orgaos(a).length ? Atend.orgaos(a) : ['']).map(o => `<div class="org-row"><input name="org" value="${esc(o)}" placeholder="Ex.: Prefeitura de João Pessoa (SEREM)"><button type="button" class="icon-btn sm" data-orgx title="Remover">${icon('x')}</button></div>`).join('')}</div><button type="button" class="link small" id="orgAdd">${icon('plus')} adicionar órgão ou cartório</button><small class="hint">Ex.: na atualização cadastral do imóvel, a Prefeitura (cadastro/IPTU) e o Registro de Imóveis (averbação na matrícula). Cada órgão terá requerimento e acompanhamento próprios.</small></div>
        <div class="fld"><label>Outros interessados</label><input name="parteContraria" value="${esc(a.parteContraria || '')}"></div>`
        : `<div class="fld"><label>Área</label><select name="area">${Object.entries(AREAS).map(([k, x]) => `<option value="${k}" ${k === a.area ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></div>
        <div class="fld full"><label>Parte contrária</label><input name="parteContraria" value="${esc(a.parteContraria || '')}"></div>`}
        <div class="fld full"><label>Assunto / ${adm ? 'pedido' : 'ação pretendida'}</label><input name="assunto" value="${esc(a.assunto || '')}"></div>
        <div class="fld full"><label>Anotações internas do atendimento</label><textarea name="obs" rows="4" placeholder="Como chegou ao escritório, urgência, combinações…">${esc(a.obs || '')}</textarea></div>
      </form><div class="right"><button class="btn primary" id="cfOk">${icon('check')} Salvar</button></div></section>
      <div class="col"><section class="card"><header><h2>${icon('user')} ${Atend.clis(a).length > 1 ? 'Clientes' : 'Cliente'}</h2></header>
        ${Atend.clis(a).map((x, k) => { const fx = Atend.faltas(x); return `<div class="cli-q"><div class="cli-q-h"><b>${esc(x.nome)}</b>${k ? '' : ' <span class="muted small">principal</span>'}<span class="sp"></span><button class="icon-btn sm" data-cled="${x.id}" title="Editar cadastro">${icon('edit')}</button>${k ? `<button class="icon-btn sm" data-clx="${x.id}" title="Tirar do atendimento">${icon('x')}</button>` : ''}</div>
          <p class="qualif">${Atend.qualif(x)}</p>${fx.length ? `<div class="notice">${icon('alert')}<div>Falta no cadastro: <b>${esc(fx.join(', '))}</b>.</div></div>` : `<p class="muted small">${icon('check')} Qualificação completa.</p>`}</div>`; }).join('') || '<p class="t-bad">Cliente não encontrado.</p>'}
        <div class="cli-add"><label class="small">${icon('users')} Outros clientes / requerentes <span class="muted">(ex.: cônjuge, coproprietário, outro autor)</span></label>
          <div class="btn-row"><select class="input" id="cliAdd"><option value="">— incluir cliente —</option>${DB.all('clientes').filter(x => !Atend.ids(a).includes(x.id)).sort((x, y) => x.nome.localeCompare(y.nome, 'pt-BR')).map(x => `<option value="${x.id}">${esc(x.nome)}${x.doc ? ' · ' + esc(fmtDoc(x.doc)) : ''}</option>`).join('')}<option value="_novo">+ Cadastrar novo cliente…</option></select></div>
          <p class="muted small">Contrato, procuração e ${adm ? 'requerimento' : 'petição'} passam a sair com todos.</p></div>
      </section>
      <section class="card"><header><h2>${icon('list')} Próximos passos</h2></header><ol class="next">
        <li><a href="#/atendimento/${a.id}/contrato">Gerar o contrato de honorários</a></li><li><a href="#/atendimento/${a.id}/procuracao">Gerar a procuração</a></li><li><a href="#/atendimento/${a.id}/fatos">Registrar o relato e juntar os documentos</a></li><li><a href="#/atendimento/${a.id}/inicial">${adm ? 'Redigir o(s) requerimento(s) e concluir — o protocolo é informado depois, em cada demanda' : 'Redigir a petição inicial'}</a></li></ol></section></div></div>`;
    $$('[data-cled]').forEach(b => b.onclick = () => UI.editRecord('clientes', DB.get('clientes', b.dataset.cled), { onSaved: () => App.render(true) }));
    $$('[data-clx]').forEach(b => b.onclick = async () => { await Atend.salvar(a, { outrosClientes: (a.outrosClientes || []).filter(x => x !== b.dataset.clx) }, 'Cliente retirado do atendimento.'); for (const d of Atend.demandas(a)) await DB.save('demandas', { ...d, clienteIds: Atend.ids(a) }); App.render(true); });
    // as demandas e o processo já abertos acompanham a lista de clientes do atendimento
    const sincronizar = async () => { const ids = Atend.ids(a); for (const d of Atend.demandas(a)) await DB.save('demandas', { ...d, clienteIds: ids }); const p = a.processoId && DB.get('processos', a.processoId); if (p) await DB.save('processos', { ...p, clienteIds: [...new Set([...(p.clienteIds || []), ...ids])] }); };
    const incluir = async id => { await Atend.salvar(a, { outrosClientes: [...new Set([...(a.outrosClientes || []), id])] }); await sincronizar(); UI.toast('Cliente incluído (também nas demandas já abertas). Gere de novo o contrato e a procuração para saírem com todos.', 'ok', 6000); App.render(true); };
    $('#cliAdd').onchange = e => { const v = e.target.value; if (!v) return; if (v === '_novo') { e.target.value = ''; UI.editRecord('clientes', { tipo: 'Pessoa física', endereco: c?.endereco || '' }, { onSaved: n => incluir(n.id) }); } else incluir(v); };
    const orgRow = () => `<div class="org-row"><input name="org" placeholder="Ex.: Cartório de Registro de Imóveis da Zona Sul"><button type="button" class="icon-btn sm" data-orgx title="Remover">${icon('x')}</button></div>`;
    $('#orgL')?.addEventListener('click', e => { const b = e.target.closest('[data-orgx]'); if (!b) return; if ($$('.org-row', $('#orgL')).length > 1) b.parentElement.remove(); else b.parentElement.querySelector('input').value = ''; });
    $('#orgAdd')?.addEventListener('click', () => { $('#orgL').insertAdjacentHTML('beforeend', orgRow()); $$('#orgL input').pop().focus(); });
    $('#cf').esfera.onchange = () => { if (!adm && $('#cf').esfera.value === 'administrativo') UI.toast('Clique em Salvar para mostrar os campos do administrativo.', '', 4000); };
    $('#cfOk').onclick = () => {
      const f = $('#cf'), e = f.esfera.value;
      const campos = { esfera: e, parteContraria: f.parteContraria.value.trim(), assunto: f.assunto.value.trim(), obs: f.obs.value, ...(adm ? { tipoAdm: f.tipoAdm.value, orgaos: $$('[name=org]', f).map(x => x.value.trim()).filter(Boolean), orgao: '' } : { area: f.area.value }) };
      if (e === 'administrativo' && !adm && !campos.tipoAdm) campos.tipoAdm = '';
      if (e !== (adm ? 'administrativo' : 'judicial') && !Atend.stList({ esfera: e }).includes(a.status)) campos.status = 'Em atendimento';
      Atend.salvar(a, campos, e !== (adm ? 'administrativo' : 'judicial') ? 'Esfera alterada. Complete os dados do caso.' : 'Salvo.').then(() => App.render(true));
    };
  },
  /** qualificação do cliente para contrato e petição; o que falta vem marcado */
  qualif(c, html = true) {
    const F_ = (v, o) => v ? esc(v) : (html ? `<mark>[COMPLETAR: ${o}]</mark>` : `[COMPLETAR: ${o}]`);
    const nome = `<b>${esc(String(c.nome || '').toUpperCase())}</b>`;
    if (c.tipo === 'Pessoa jurídica' || onlyDigits(c.doc).length === 14)
      return `${nome}, pessoa jurídica de direito privado, inscrita no CNPJ sob o nº ${F_(c.doc && fmtDoc(c.doc), 'CNPJ')}, com sede em ${F_(c.endereco, 'endereço')}${c.email ? ', e-mail ' + esc(c.email) : ''}, neste ato representada por ${F_(c.representante, 'representante legal e qualificação')}`;
    // gênero pela nacionalidade (brasileira/brasileiro); sem ela, mantém a forma neutra (a)
    const g = /a$/i.test(String(c.nacionalidade || '').trim()) ? 'f' : /o$/i.test(String(c.nacionalidade || '').trim()) ? 'm' : '';
    const gv = t => g ? t.replace(/o\(a\)/g, g === 'f' ? 'a' : 'o').replace(/r\(a\)/g, g === 'f' ? 'ra' : 'r') : t;
    const ec = c.estadoCivil ? gv(c.estadoCivil.toLowerCase()) : '';
    return `${nome}, ${F_(c.nacionalidade && c.nacionalidade.toLowerCase(), 'nacionalidade')}, ${F_(ec, 'estado civil')}, ${F_(c.profissao && c.profissao.toLowerCase(), 'profissão')}, ${gv('portador(a)')} do RG nº ${F_(c.rg, 'RG')}, ${gv('inscrito(a)')} no CPF sob o nº ${F_(c.doc && fmtDoc(c.doc), 'CPF')}, residente e ${gv('domiciliado(a)')} em ${F_(c.endereco, 'endereço')}${c.email ? ', e-mail ' + esc(c.email) : ''}${c.telefone ? ', telefone ' + esc(c.telefone) : ''}${c.representante ? ', neste ato representado(a) por ' + esc(c.representante) : ''}`;
  },

  /* ---------- 2. contrato de honorários ---------- */
  tContrato(host, a, c) {
    const h = a.honorarios || {}, adm = Atend.adm(a);
    const objPadrao = adm ? 'atuação administrativa e extrajudicial para ' + (a.assunto || a.tipoAdm || '[COMPLETAR: pedido]').replace(/^./, x => x.toLowerCase()) + (Atend.orgaos(a).length ? ' perante ' + Atend.orgaosTxt(a) : '') + ', incluindo a preparação e o protocolo ' + (Atend.orgaos(a).length > 1 ? 'dos requerimentos, o acompanhamento dos procedimentos' : 'do requerimento, o acompanhamento do procedimento') + ' e o cumprimento de exigências'
      : 'propositura e acompanhamento de ' + (a.assunto || '[COMPLETAR: ação]') + (a.parteContraria ? ' em face de ' + a.parteContraria : '');
    host.innerHTML = `<section class="card"><header><h2>${icon('settings')} Condições dos honorários</h2></header>
      <form class="grid-form" id="hf">
        <div class="fld"><label>Modalidade</label><select name="tipo"><option value="fixo" ${h.tipo === 'fixo' ? 'selected' : ''}>Valor fixo</option><option value="exito" ${h.tipo === 'exito' ? 'selected' : ''}>Só êxito (percentual)</option><option value="misto" ${!h.tipo || h.tipo === 'misto' ? 'selected' : ''}>Fixo + êxito</option></select></div>
        <div class="fld" data-hf="fixo"><label>Valor fixo (R$)</label><input name="valor" inputmode="decimal" value="${esc(h.valor ? NUM.format(h.valor) : '')}" placeholder="0,00"></div>
        <div class="fld" data-hf="fixo"><label>Parcelas</label><input name="parcelas" type="number" min="1" max="48" value="${esc(h.parcelas || 1)}"></div>
        <div class="fld" data-hf="fixo"><label>1º vencimento</label><input name="venc" type="date" value="${esc(h.venc || '')}"></div>
        <div class="fld" data-hf="exito"><label>Êxito (% do proveito econômico)</label><input name="percentual" inputmode="decimal" value="${esc(h.percentual ?? 30)}"></div>
        <div class="fld"><label>Abrangência</label><select name="abrangencia"><option value="primeiro" ${h.abrangencia !== 'todas' ? 'selected' : ''}>${adm ? 'Até a decisão do órgão (recursos com novo ajuste)' : '1º grau (recursos com novo ajuste)'}</option><option value="todas" ${h.abrangencia === 'todas' ? 'selected' : ''}>${adm ? 'Inclui recursos administrativos' : 'Todas as instâncias, até o trânsito'}</option></select></div>
        <div class="fld"><label>Foro (comarca)</label><input name="cidade" value="${esc(h.cidade || 'João Pessoa')}"></div>
        <div class="fld full"><label>Objeto (o que o escritório vai fazer)</label><input name="objeto" value="${esc(h.objeto || objPadrao)}"></div>
      </form>
      <div class="btn-row right"><button class="btn ${a.contratoHtml ? 'ghost' : 'primary'}" id="hGer">${icon('sparkle')} ${a.contratoHtml ? 'Gerar de novo (substitui o texto)' : 'Gerar contrato'}</button></div></section>
      <div id="ctEd"></div>`;
    const f = $('#hf');
    const vis = () => { const t = f.tipo.value; $$('[data-hf=fixo]', f).forEach(x => x.hidden = t === 'exito'); $$('[data-hf=exito]', f).forEach(x => x.hidden = t === 'fixo'); };
    f.tipo.onchange = vis; vis();
    const ler = () => ({ tipo: f.tipo.value, valor: num(f.valor.value) || 0, parcelas: Math.max(1, +f.parcelas.value || 1), venc: f.venc.value, percentual: num(f.percentual.value) || 0, abrangencia: f.abrangencia.value, cidade: f.cidade.value.trim() || 'João Pessoa', objeto: f.objeto.value.trim() });
    $('#hGer').onclick = async () => {
      if (a.contratoHtml && !await UI.confirm('Gerar de novo substitui o texto do contrato, inclusive o que foi editado. Continuar?', 'Gerar de novo', false)) return;
      const hon = ler(); const html = Atend.modeloContrato(a, c, escritorio(), hon);
      await Atend.salvar(a, { honorarios: hon, contratoHtml: html, status: a.status === 'Em atendimento' ? 'Contrato gerado' : a.status }, 'Contrato gerado. Revise o texto abaixo — pode editar à vontade.');
      App.render(true);
    };
    if (a.contratoHtml) Editor.montar($('#ctEd'), { html: a.contratoHtml, titulo: 'Contrato de honorários', salvar: html => Atend.salvar(a, { contratoHtml: html }),
      extra: `<label class="switch"><input type="checkbox" id="ctAss" ${a.contratoAssinado ? 'checked' : ''}><span></span>Contrato assinado</label>`,
      imprimir: html => Timbre.imprimir(html, 'Contrato de honorários — ' + (Atend.nomes(a) || ''), { assinatura: false }) });
    $('#ctAss')?.addEventListener('change', async e => { await Atend.salvar(a, { contratoAssinado: e.target.checked, status: e.target.checked && /Em atendimento|Contrato gerado/.test(a.status) ? 'Contrato assinado' : a.status }, e.target.checked ? 'Contrato marcado como assinado.' : 'Desmarcado.'); App.render(true); });
  },
  modeloContrato(a, c, E, h) {
    const hoje = new Date(), dataExt = hoje.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    const contratado = `<b>${esc(String(E.advogado || '[COMPLETAR: advogado]').toUpperCase())}</b>, advogado(a) inscrito(a) na ${esc(oabFmt(E.oab) || '[COMPLETAR: OAB]')}${E.nome ? `, integrante de ${esc(E.nome)}` : ''}, com escritório profissional em ${E.endereco ? esc(E.endereco) : '<mark>[COMPLETAR: endereço do escritório]</mark>'}${E.email ? ', e-mail ' + esc(E.email) : ''}`;
    const rs = v => `${fmtMoney(v)} (${extenso(v)})`;
    const parc = h.parcelas > 1 ? `em ${h.parcelas} (${extensoN(h.parcelas).replace(/\bum$/, 'uma').replace(/\bdois$/, 'duas')}) parcelas mensais e sucessivas de ${rs(Math.round(h.valor / h.parcelas * 100) / 100)}, vencendo-se a primeira em ${h.venc ? fmtDate(h.venc) : '<mark>[COMPLETAR: data]</mark>'} e as demais no mesmo dia dos meses subsequentes` : `à vista, até ${h.venc ? fmtDate(h.venc) : '<mark>[COMPLETAR: data]</mark>'}`;
    const fixo = `<p><b>a)</b> honorários iniciais no valor de ${h.valor ? rs(h.valor) : '<mark>[COMPLETAR: valor]</mark>'}, pagos ${parc}, por PIX ou transferência bancária em favor do CONTRATADO;</p>`;
    const exito = `<p><b>${h.tipo === 'misto' ? 'b' : 'a'})</b> honorários de êxito correspondentes a ${NUM.format(h.percentual || 0)}% (${extensoN(h.percentual || 0)} por cento) sobre o proveito econômico obtido pelo CONTRATANTE — valor da condenação, do acordo ou do benefício alcançado, inclusive parcelas vencidas e, quando houver, doze vincendas —, devidos no momento do recebimento, a qualquer título.</p>`;
    const adm = Atend.adm(a);
    let n = 0; const C = t => `<h2>CLÁUSULA ${['PRIMEIRA', 'SEGUNDA', 'TERCEIRA', 'QUARTA', 'QUINTA', 'SEXTA', 'SÉTIMA', 'OITAVA', 'NONA', 'DÉCIMA', 'DÉCIMA PRIMEIRA', 'DÉCIMA SEGUNDA'][n++]} — ${t}</h2>`;
    return `<h1>CONTRATO DE PRESTAÇÃO DE SERVIÇOS ADVOCATÍCIOS E HONORÁRIOS</h1>
<p>Pelo presente instrumento particular, de um lado, ${Atend.qualifs(a) || '<mark>[COMPLETAR: cliente]</mark>'}, doravante ${Atend.clis(a).length > 1 ? 'denominados, em conjunto, <b>CONTRATANTE</b>' : 'denominado(a) <b>CONTRATANTE</b>'}; e, de outro, ${contratado}, doravante denominado(a) <b>CONTRATADO</b>, têm entre si justo e contratado o seguinte:</p>
${C('DO OBJETO')}<p>O CONTRATADO prestará ao CONTRATANTE serviços profissionais de advocacia consistentes na ${esc(h.objeto)}, ${adm ? (h.abrangencia === 'todas' ? 'até a conclusão do procedimento na esfera administrativa ou extrajudicial, inclusive recursos administrativos' : 'até a decisão do órgão ou a conclusão do ato perante o cartório') : h.abrangencia === 'todas' ? 'em todas as instâncias, até o trânsito em julgado da fase de conhecimento' : 'em primeiro grau de jurisdição'}.</p>
<p><b>Parágrafo único.</b> Não estão incluídos neste contrato ${adm ? (h.abrangencia === 'todas' ? 'medidas judiciais de qualquer natureza' : 'recursos administrativos e medidas judiciais de qualquer natureza') : h.abrangencia === 'todas' ? 'o cumprimento de sentença em autos apartados, ações autônomas, incidentais ou conexas' : 'recursos aos tribunais, o cumprimento de sentença, ações autônomas, incidentais ou conexas'}, que dependerão de novo ajuste entre as partes.</p>
${C('DOS HONORÁRIOS CONTRATUAIS')}<p>Pelos serviços descritos, o CONTRATANTE pagará ao CONTRATADO:</p>${h.tipo !== 'exito' ? fixo : ''}${h.tipo !== 'fixo' ? exito : ''}
${adm ? '' : `<p><b>Parágrafo primeiro.</b> Os honorários de sucumbência fixados em juízo pertencem exclusivamente ao CONTRATADO (art. 23 da Lei nº 8.906/1994 e art. 85, § 14, do CPC) e não se compensam com os honorários aqui contratados.</p>`}
${h.tipo !== 'fixo' ? `<p><b>Parágrafo ${adm ? 'único' : 'segundo'}.</b> Em caso de acordo, judicial ou extrajudicial, os honorários de êxito incidem sobre o valor acordado. Somados aos de sucumbência, os honorários não ultrapassarão as vantagens obtidas pelo CONTRATANTE (art. 50 do Código de Ética e Disciplina da OAB).</p>` : ''}
${C('DAS DESPESAS')}<p>Custas, taxas, emolumentos, perícias, diligências, deslocamentos, cópias e demais despesas do ${adm ? 'procedimento (inclusive emolumentos de cartório, taxas e tributos incidentes sobre o ato)' : 'processo'} correm por conta do CONTRATANTE, mediante prestação de contas, salvo se deferida a ${adm ? 'gratuidade ou isenção' : 'gratuidade da justiça'}.</p>
${C('DAS OBRIGAÇÕES DO CONTRATANTE')}<p>O CONTRATANTE obriga-se a: (i) fornecer informações verdadeiras e completas e os documentos necessários, nos prazos solicitados; (ii) comunicar ao CONTRATADO qualquer mudança de endereço, telefone ou e-mail; (iii) não celebrar acordo sobre o objeto deste contrato sem a ciência do CONTRATADO; e (iv) manter os pagamentos em dia.</p>${Atend.clis(a).length > 1 ? '<p><b>Parágrafo único.</b> Havendo mais de um CONTRATANTE, todos respondem solidariamente pelas obrigações deste contrato.</p>' : ''}
${C('DAS OBRIGAÇÕES DO CONTRATADO')}<p>O CONTRATADO obriga-se a atuar com zelo e diligência, a manter sigilo sobre as informações recebidas e a informar o CONTRATANTE do andamento da causa, inclusive pelo portal do cliente e por e-mail. A obrigação assumida é de meio, e não de resultado.</p>
${C('DO INADIMPLEMENTO')}<p>O atraso no pagamento de qualquer parcela sujeitará o CONTRATANTE a multa de 2% (dois por cento), juros de 1% (um por cento) ao mês e correção monetária pelo IPCA, e acarretará o vencimento antecipado das demais parcelas.</p>
${C('DA REVOGAÇÃO E DA RENÚNCIA')}<p>O CONTRATANTE poderá revogar o mandato a qualquer tempo, permanecendo devidos os honorários iniciais e, quanto ao êxito, a parte proporcional ao trabalho realizado, calculada sobre o proveito econômico que vier a ser obtido. O CONTRATADO poderá renunciar ao mandato, continuando a representar o CONTRATANTE nos 10 (dez) dias seguintes à notificação, salvo substituição antes desse prazo (art. 5º, § 3º, da Lei nº 8.906/1994 e art. 112 do CPC).</p>
${C('DO TÍTULO EXECUTIVO')}<p>Este contrato constitui título executivo extrajudicial, nos termos do art. 24 da Lei nº 8.906/1994 e do art. 784, XII, do CPC.</p>
${C('DA PROTEÇÃO DE DADOS')}<p>Os dados pessoais do CONTRATANTE serão tratados exclusivamente para a execução deste contrato e para o exercício regular de direitos em processo judicial ou administrativo (art. 7º, V e VI, da Lei nº 13.709/2018 — LGPD), com sigilo e segurança.</p>
${C('DO FORO')}<p>Fica eleito o foro da Comarca de ${esc(h.cidade || 'João Pessoa')} para dirimir quaisquer questões oriundas deste contrato.</p>
<p>E, por estarem assim justos e contratados, firmam o presente instrumento em 2 (duas) vias de igual teor, na presença das testemunhas abaixo.</p>
<p class="local">${esc(h.cidade || 'João Pessoa')}, ${dataExt}.</p>
<div class="assin">${Atend.assinaturas(a, 'Contratante')}<div><span></span><b>${esc(String(E.advogado || 'CONTRATADO').toUpperCase())}</b>${esc(oabFmt(E.oab) || 'Contratado')}</div></div>
<div class="assin test"><div><span></span><b>Testemunha 1</b>Nome:<br>CPF:</div><div><span></span><b>Testemunha 2</b>Nome:<br>CPF:</div></div>`;
  },

  /* ---------- 3. procuração ---------- */
  // poderes especiais: judiciais (art. 105 do CPC) e extrajudiciais (art. 661, § 1º, do CC); [chave, texto, marcado por padrão]
  PODERES_J: [['cit', 'receber citação', 1], ['conf', 'confessar', 1], ['proc', 'reconhecer a procedência do pedido', 1], ['trans', 'transigir', 1], ['desist', 'desistir', 1],
    ['renun', 'renunciar ao direito sobre o qual se funda a ação', 1], ['rec', 'receber, dar quitação e levantar valores, inclusive por alvará, RPV ou precatório', 1],
    ['comp', 'firmar compromisso', 1], ['hipo', 'assinar declaração de hipossuficiência econômica', 1]],
  PODERES_E: [['acordo', 'transigir e celebrar acordos', 1], ['quit', 'receber valores e dar quitação', 1], ['assin', 'assinar contratos, termos, requerimentos e declarações', 1],
    ['renunE', 'renunciar a direitos e desistir de pedidos administrativos', 0], ['alien', 'alienar, onerar ou hipotecar bens', 0]],
  tProcuracao(host, a, c) {
    const p = a.procuracao || {}, E = escritorio();
    const tipo = p.tipo || (Atend.adm(a) ? 'extra' : 'judicia_extra');
    const marc = (lista, chave) => lista.map(([k, , def]) => (p[chave] ? p[chave].includes(k) : def) ? k : null).filter(Boolean);
    const sj = marc(Atend.PODERES_J, 'pj'), se = marc(Atend.PODERES_E, 'pe');
    const outPadrao = `${String(E.advogado || '[COMPLETAR: advogado]').toUpperCase()}, advogado(a) inscrito(a) na ${oabFmt(E.oab) || '[COMPLETAR: OAB]'}`;
    host.innerHTML = `<section class="card"><header><h2>${icon('settings')} Dados da procuração</h2></header>
      <form class="grid-form" id="pf">
        <div class="fld"><label>Tipo</label><select name="tipo">
          <option value="judicia" ${tipo === 'judicia' ? 'selected' : ''}>Ad judicia (para o foro em geral)</option>
          <option value="extra" ${tipo === 'extra' ? 'selected' : ''}>Ad extra / ad negotia (extrajudicial)</option>
          <option value="judicia_extra" ${tipo === 'judicia_extra' ? 'selected' : ''}>Ad judicia et extra (judicial e extrajudicial)</option></select></div>
        <div class="fld"><label>&nbsp;</label><label class="switch"><input type="checkbox" name="esp" ${p.especiais !== false ? 'checked' : ''}><span></span>Com poderes especiais</label></div>
        <div class="fld full" data-pf="j"><label>Poderes especiais judiciais <span class="muted small">(art. 105 do CPC)</span></label><div class="chk-list">${Atend.PODERES_J.map(([k, t]) => `<label class="chk"><input type="checkbox" name="pj" value="${k}" ${sj.includes(k) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</div></div>
        <div class="fld full" data-pf="e"><label>Poderes especiais extrajudiciais <span class="muted small">(art. 661, § 1º, do Código Civil)</span></label><div class="chk-list">${Atend.PODERES_E.map(([k, t]) => `<label class="chk"><input type="checkbox" name="pe" value="${k}" ${se.includes(k) ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</div></div>
        <div class="fld full"><label>Outorgado(s) — um por linha (nome e OAB)</label><textarea name="outorgados" rows="2">${esc(p.outorgados || outPadrao)}</textarea></div>
        <div class="fld full"><label>Finalidade (opcional — deixe em branco para uma procuração geral)</label><input name="fim" value="${esc(p.fim ?? (Atend.adm(a) ? 'especialmente para representar o(a) OUTORGANTE perante ' + (Atend.orgaosTxt(a) || 'os cartórios, órgãos e repartições competentes') + (Atend.orgaos(a).length > 1 ? ' nos procedimentos de ' : ' no procedimento de ') + (a.tipoAdm || a.assunto || '[COMPLETAR]').replace(/^./, x => x.toLowerCase()) + (a.assunto && a.tipoAdm && a.assunto !== a.tipoAdm ? ' (' + a.assunto + ')' : '') : (a.assunto ? 'especialmente para ' + (tipo === 'extra' ? 'atuar em ' : 'propor ') + a.assunto : '') + (a.parteContraria ? ' em face de ' + a.parteContraria : '')))}"></div>
        <div class="fld"><label>Substabelecimento</label><select name="subst"><option value="com" ${p.subst !== 'sem' && p.subst !== 'nao' ? 'selected' : ''}>Pode substabelecer, com ou sem reserva</option><option value="sem" ${p.subst === 'sem' ? 'selected' : ''}>Só com reserva de poderes</option><option value="nao" ${p.subst === 'nao' ? 'selected' : ''}>Vedado substabelecer</option></select></div>
        <div class="fld"><label>Cidade</label><input name="cidade" value="${esc(p.cidade || a.honorarios?.cidade || 'João Pessoa')}"></div>
        ${Atend.clis(a).length > 1 ? `<div class="fld full"><label>Outorgantes (${Atend.clis(a).length} clientes)</label><select name="conj"><option value="1" ${p.conjunta !== false ? 'selected' : ''}>Uma procuração conjunta, com todos os outorgantes</option><option value="0" ${p.conjunta === false ? 'selected' : ''}>Uma procuração para cada cliente</option></select></div>` : ''}
      </form>
      <div class="btn-row right"><button class="btn ${a.procuracaoHtml ? 'ghost' : 'primary'}" id="pGer">${icon('sparkle')} ${a.procuracaoHtml ? 'Gerar de novo (substitui o texto)' : 'Gerar procuração'}</button></div></section>
      <div id="prEd"></div>`;
    const f = $('#pf');
    const vis = () => { const t = f.tipo.value, esp = f.esp.checked; $('[data-pf=j]', f).hidden = !esp || t === 'extra'; $('[data-pf=e]', f).hidden = !esp || t === 'judicia'; };
    f.tipo.onchange = vis; f.esp.onchange = vis; vis();
    const ler = () => ({ tipo: f.tipo.value, especiais: f.esp.checked, pj: $$('[name=pj]:checked', f).map(x => x.value), pe: $$('[name=pe]:checked', f).map(x => x.value),
      outorgados: f.outorgados.value.trim(), fim: f.fim.value.trim(), subst: f.subst.value, cidade: f.cidade.value.trim() || 'João Pessoa', conjunta: f.conj ? f.conj.value === '1' : true });
    $('#pGer').onclick = async () => {
      if (a.procuracaoHtml && !await UI.confirm('Gerar de novo substitui o texto da procuração, inclusive o que foi editado. Continuar?', 'Gerar de novo', false)) return;
      const o = ler();
      await Atend.salvar(a, { procuracao: o, procuracaoHtml: Atend.modeloProcuracao(a, c, E, o) }, 'Procuração gerada. Revise o texto abaixo — pode editar à vontade.');
      App.render(true);
    };
    if (a.procuracaoHtml) Editor.montar($('#prEd'), { html: a.procuracaoHtml, titulo: 'Procuração', salvar: html => Atend.salvar(a, { procuracaoHtml: html }),
      imprimir: html => Timbre.imprimir(html, 'Procuração — ' + (Atend.nomes(a) || '')) });
  },
  modeloProcuracao(a, c, E, o) {
    const cs = Atend.clis(a);
    // concordância: "os OUTORGANTES" na conjunta; "a/o OUTORGANTE" conforme a nacionalidade do cliente
    const conc = (h, l) => { if (l.length > 1) return h.replace(/o\(a\) OUTORGANTE/g, 'os OUTORGANTES'); const n = String(l[0]?.nacionalidade || '').trim(); return /a$/i.test(n) ? h.replace(/o\(a\) OUTORGANTE/g, 'a OUTORGANTE').replace(/defendê-lo\(a\)/g, 'defendê-la') : /o$/i.test(n) ? h.replace(/o\(a\) OUTORGANTE/g, 'o OUTORGANTE').replace(/defendê-lo\(a\)/g, 'defendê-lo') : h; };
    if (cs.length > 1 && o.conjunta === false) return cs.map(x => conc(Atend.modeloProcuracao1(a, [x], E, o), [x])).join('\n<hr class="quebra">\n');
    const l = cs.length ? cs : (c ? [c] : []); return conc(Atend.modeloProcuracao1(a, l, E, o), l);
  },
  modeloProcuracao1(a, cs, E, o) {
    const pl = cs.length > 1, q = cs.map(x => Atend.qualif(x)), qtxt = q.length > 1 ? q.slice(0, -1).join('; ') + '; e ' + q[q.length - 1] : q[0];
    const dataExt = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    const outs = (o.outorgados || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
    const outTxt = (outs.length ? outs.map(s => `<b>${esc(s)}</b>`).join('; ') : '<mark>[COMPLETAR: advogado e OAB]</mark>') +
      `, com escritório profissional em ${E.endereco ? esc(E.endereco) : '<mark>[COMPLETAR: endereço do escritório]</mark>'}${E.email ? ', e-mail ' + esc(E.email) : ''}`;
    const jud = o.tipo !== 'extra', ext = o.tipo !== 'judicia';
    const titulo = { judicia: 'PROCURAÇÃO AD JUDICIA', extra: 'PROCURAÇÃO AD NEGOTIA (EXTRAJUDICIAL)', judicia_extra: 'PROCURAÇÃO AD JUDICIA ET EXTRA' }[o.tipo];
    const pJ = `os poderes da cláusula <i>ad judicia</i>, para o foro em geral, a fim de representar o(a) OUTORGANTE em qualquer juízo, instância ou tribunal, podendo propor as ações competentes e defendê-lo(a) nas contrárias, seguindo umas e outras até final decisão, interpor recursos, requerer, produzir provas e praticar todos os atos do processo, nos termos do art. 105 do Código de Processo Civil`;
    const pE = `poderes para representar o(a) OUTORGANTE perante repartições públicas federais, estaduais e municipais, autarquias, órgãos da administração direta e indireta, cartórios e serventias extrajudiciais, instituições financeiras, empresas públicas e privadas e pessoas físicas, podendo requerer, protocolar, apresentar e retirar documentos, obter certidões, prestar declarações, tomar ciência de atos e decisões, apresentar defesas, impugnações e recursos administrativos e praticar os demais atos necessários ao fiel cumprimento deste mandato`;
    const espJ = o.especiais && jud ? Atend.PODERES_J.filter(([k]) => o.pj.includes(k)).map(([, t]) => t) : [];
    const espE = o.especiais && ext ? Atend.PODERES_E.filter(([k]) => o.pe.includes(k)).map(([, t]) => t) : [];
    const lista = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1] : l[0];
    const sub = { com: 'podendo substabelecer, no todo ou em parte, com ou sem reserva de poderes', sem: 'podendo substabelecer, no todo ou em parte, sempre com reserva de poderes', nao: 'vedado o substabelecimento' }[o.subst];
    return `<h1>${titulo}</h1>
<p><b>${pl ? 'OUTORGANTES' : 'OUTORGANTE'}:</b> ${qtxt || '<mark>[COMPLETAR: outorgante]</mark>'}.</p>
<p><b>OUTORGADO(S):</b> ${outTxt}.</p>
<p><b>PODERES:</b> Pelo presente instrumento particular de mandato, ${pl ? 'os OUTORGANTES nomeiam e constituem' : 'o(a) OUTORGANTE nomeia e constitui'} seu(s) bastante(s) procurador(es) o(s) OUTORGADO(S), a quem confere ${jud ? pJ : ''}${jud && ext ? '; e, ainda, ' : ''}${ext ? pE : ''}${o.fim ? ', ' + esc(o.fim) : ''}.</p>
${espJ.length ? `<p><b>PODERES ESPECIAIS (art. 105 do CPC):</b> Confere, ainda, poderes especiais para ${esc(lista(espJ))}.</p>` : ''}
${espE.length ? `<p><b>PODERES ESPECIAIS EXTRAJUDICIAIS (art. 661, § 1º, do Código Civil):</b> Confere, também, poderes especiais e expressos para ${esc(lista(espE))}${o.fim ? ', no âmbito da finalidade acima' : ''}.</p>` : ''}
<p>Os poderes podem ser exercidos em conjunto ou separadamente pelos outorgados, ${sub}.</p>
<p class="local">${esc(o.cidade || 'João Pessoa')}, ${dataExt}.</p>
<div class="assin">${cs.map(x => `<div><span></span><b>${esc(String(x.nome).toUpperCase())}</b>Outorgante</div>`).join('') || '<div><span></span><b>OUTORGANTE</b>Outorgante</div>'}</div>`;
  },

  /* ---------- 4. relato e documentos ---------- */
  tFatos(host, a, c) {
    const docs = a.documentos || [], an = a.analise;
    host.innerHTML = `<div class="grid-main"><section class="card"><header><h2>${icon('edit')} Relato do cliente</h2><span class="muted small" id="rlSt"></span></header>
        <p class="muted small">Escreva ou cole o relato como o cliente contou (pode ser a conversa do WhatsApp). Não precisa organizar — a IA faz isso.</p>
        <textarea id="rel" class="relato" rows="16" placeholder="Ex.: Em março a cliente teve a filha recém-nascida internada de urgência e o plano negou a cobertura alegando carência…">${esc(a.relato || '')}</textarea>
        <div class="btn-row right">${an ? `<span class="muted small an-ult">${icon('check')} Fatos organizados${a.analiseEm ? ' em ' + esc(Atend.quando(a.analiseEm)) : ''} — <a href="#" id="anVer">ver abaixo</a></span>` : ''}<button class="btn primary" id="rlIA" ${a.relato || docs.length ? '' : 'disabled'}>${icon('sparkle')} ${an ? 'Organizar os fatos de novo' : 'Organizar os fatos com a IA'}</button></div></section>
      <div class="col"><section class="card"><header><h2>${icon('upload')} Documentos (${docs.length})</h2>${a.pastaLink ? `<a class="link small" href="${esc(a.pastaLink)}" target="_blank" rel="noopener">${icon('link')} pasta no Drive</a>` : ''}</header>
        <div class="drop sm" id="atDrop">${icon('upload')}<b>Arraste aqui ou escolha</b><span>PDF, fotos e prints. Vão para o Drive do escritório e a IA resume o que cada um prova.</span><button class="btn ghost sm" id="atPick">Escolher arquivos</button><input type="file" id="atFile" multiple hidden accept=".pdf,image/*,.txt"></div>
        <ul class="at-docs">${docs.map((d, i) => `<li><div><b>Doc. ${i + 1}</b> ${d.link ? `<a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.nome)}</a>` : esc(d.nome)}${d.tipo ? ` <span class="tag">${esc(d.tipo)}</span>` : ''}${d.resumo ? `<small>${esc(d.resumo)}</small>` : d.erro ? `<small class="t-bad">${esc(d.erro)}</small>` : ''}${d.fileId && !d.resumo ? `<button type="button" class="btn ghost sm at-reler" data-dr="${i}">${icon('sparkle')} Ler de novo com a IA</button>` : ''}</div><div class="at-doc-act">${d.fileId && d.resumo ? `<button class="icon-btn sm" data-dr="${i}" title="Ler de novo com a IA">${icon('sync')}</button>` : ''}<button class="icon-btn sm" data-dx="${i}" title="Tirar da lista">${icon('trash')}</button></div></li>`).join('')}</ul>
      </section></div></div>
      ${an ? Atend.analiseHtml(an, Atend.adm(a), a.analiseEm) : ''}`;
    // relato: salva sozinho
    let t; $('#rel').oninput = e => { $('#rlIA').disabled = !e.target.value.trim() && !docs.length; $('#rlSt').textContent = 'editando…'; clearTimeout(t); t = setTimeout(() => Atend.salvar(a, { relato: e.target.value }).then(() => $('#rlSt') && ($('#rlSt').textContent = 'salvo')), 1500); };
    $('#rlIA').onclick = () => Atend.organizar(a, c);
    $('#anVer')?.addEventListener('click', e => { e.preventDefault(); $('.an-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    // documentos
    const dz = $('#atDrop'), inp = $('#atFile');
    $('#atPick').onclick = () => inp.click(); inp.onchange = () => Atend.juntar(a, [...inp.files]);
    dz.ondragover = e => { e.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = () => dz.classList.remove('over');
    dz.ondrop = e => { e.preventDefault(); dz.classList.remove('over'); Atend.juntar(a, [...(e.dataTransfer.files || [])]); };
    $$('[data-dr]').forEach(b => b.onclick = async () => {
      const i = +b.dataset.dr, d = { ...docs[i] }; b.disabled = true; b.innerHTML = `${icon('sync', 'spin')}${b.classList.contains('icon-btn') ? '' : ' A IA está lendo… (pode levar até 4 minutos)'}`;
      try {
        const r = await apiT('reler', { fileId: d.fileId, nome: d.nome, modo: 'atendimento', leitura: null }, 340000);
        Object.assign(d, { tipo: r.tipoDocumento || d.tipo || '', resumo: r.resumo || '', datas: r.datas || [], valores: r.valores || [], pessoas: r.pessoas || [] }); delete d.erro;
        const l = [...(a.documentos || [])]; l[i] = d; await Atend.salvar(a, { documentos: l }, 'Documento lido pela IA.');
      } catch (e) {
        const l = [...(a.documentos || [])]; l[i] = { ...l[i], erro: 'Guardado no Drive; a IA não leu agora (' + (/demorou/.test(e.message) ? 'a IA demorou demais — tente de novo em alguns minutos' : e.message) + ').' };
        await Atend.salvar(a, { documentos: l }); UI.toast('IA: ' + e.message, 'warn', 8000);
      }
      App.render(true);
    });
    $$('[data-dx]').forEach(b => b.onclick = async () => { if (!await UI.confirm('Tirar este documento da lista do atendimento? (O arquivo continua no Drive.)', 'Tirar')) return; const l = [...docs]; l.splice(+b.dataset.dx, 1); await Atend.salvar(a, { documentos: l }); App.render(true); });
  },
  async juntar(a, files) {
    files = files.filter(f => f.size); if (!files.length) return;
    if (!Session.remote) return UI.toast('Juntar documentos exige o servidor conectado.', 'warn');
    const c = Atend.cli(a), l = [...(a.documentos || [])];
    const tt = UI.toast(`Enviando ${files.length} arquivo(s)…`, 'ok', 60000);
    for (const [i, f] of files.entries()) {
      $('#atDrop span') && ($('#atDrop span').textContent = `Enviando e lendo ${i + 1} de ${files.length}: ${f.name}…`);
      const d = { nome: f.name, data: todayISO() };
      try {
        if (f.size > 30 * 1048576) throw new Error('arquivo acima de 30 MB');
        const leitura = await PdfLeve.preparar(f, { inicio: 20, fim: 10 });
        const r = await juntarELer({ modo: 'atendimento', destino: { key: a.id, nome: `${c?.nome || 'Cliente'} — ${a.assunto || ''}`.slice(0, 120) }, nome: f.name, mime: f.type || 'application/octet-stream', base64: await Docs.b64(f), ler: /pdf|image|text/.test(f.type || f.name), leitura });
        d.fileId = r.id; d.link = r.url; if (r.pasta) a.pastaLink = r.pasta;
        if (r.ia) { d.tipo = r.ia.tipoDocumento || ''; d.resumo = r.ia.resumo || ''; d.datas = r.ia.datas || []; d.valores = r.ia.valores || []; d.pessoas = r.ia.pessoas || []; }
        if (r.iaErro) d.erro = 'Guardado no Drive; a IA não leu agora (' + r.iaErro + ').';
      } catch (e) { d.erro = 'Não enviado: ' + e.message; }
      l.push(d);
    }
    tt?.remove?.();
    await Atend.salvar(a, { documentos: l, pastaLink: a.pastaLink || '' }, `${files.length} documento(s) juntado(s).`);
    App.render(true);
  },
  dadosIA(a, c) {
    const E = escritorio();
    return { escritorio: E.nome || 'Amorim Firmo', advogado: E.advogado || '', oab: oabFmt(E.oab) || '', enderecoEscritorio: E.endereco || '', emailEscritorio: E.email || '', telefoneEscritorio: E.whatsapp || '', cliente: Atend.nomes(a) || c?.nome || '', qualificacao: (Atend.clis(a).length > 1 ? `${Atend.clis(a).length} CLIENTES, todos ${Atend.adm(a) ? 'REQUERENTES' : 'AUTORES'} (qualifique cada um): ` : '') + Atend.qualifs(a, false).replace(/<[^>]+>/g, ''), area: Atend.adm(a) ? 'Administrativo / extrajudicial — ' + (a.tipoAdm || '') : AREAS[a.area]?.nome || '', esfera: Atend.adm(a) ? 'administrativo' : 'judicial', tipoDemanda: a.tipoAdm || '', orgao: Atend.orgaosTxt(a) || '', assunto: a.assunto || '', parteContraria: a.parteContraria || '', relato: a.relato || '', documentos: (a.documentos || []).map(d => ({ nome: d.nome, tipo: d.tipo || '', resumo: d.resumo || '' })) };
  },
  async organizar(a, c) {
    const b = $('#rlIA'); b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} A IA está organizando os fatos…`;
    try {
      const r = await apiT('redigir', { tipo: 'fatos', dados: Atend.dadosIA(a, c) }, 340000);
      await Atend.salvar(a, { analise: r, analiseEm: new Date().toISOString(), status: a.status === 'Em atendimento' || /Contrato/.test(a.status) ? a.status : a.status }, 'Fatos organizados. Confira abaixo e siga para ' + (Atend.adm(a) ? 'o requerimento.' : 'a petição inicial.'));
      App.render(true);
      Atend.destacar('.an-card');
    } catch (e) { UI.toast('IA: ' + e.message, 'bad', 8000); b.disabled = false; b.innerHTML = `${icon('sparkle')} ${a.analise ? 'Organizar os fatos de novo' : 'Organizar os fatos com a IA'}`; }
  },
  /** troca [COMPLETAR: …] de dados do escritório/advogado pelo que está cadastrado no sistema */
  dadosEsc(html) {
    const E = escritorio(), t = [
      [/\[COMPLETAR:[^\]]*endere[çc]o[^\]]*\]/gi, E.endereco, /escrit|profission|advog/i],
      [/\[COMPLETAR:[^\]]*e-?mail[^\]]*\]/gi, E.email, /escrit|profission|advog/i],
      [/\[COMPLETAR:[^\]]*(telefone|whatsapp)[^\]]*\]/gi, E.whatsapp, /escrit|profission|advog/i],
      [/(OAB[\s/]*(n[ºo°.]*\s*)?)?\[COMPLETAR:[^\]]*\bOAB\b[^\]]*\]/gi, oabFmt(E.oab), null],
      [/\[COMPLETAR:[^\]]*nome do (advogado|escrit[óo]rio)[^\]]*\]/gi, null, null]];
    return t.reduce((h, [re, v, ctx]) => h.replace(re, m => { if (/nome do advogado/i.test(m)) return E.advogado || m; if (/nome do escrit/i.test(m)) return E.nome || m; return v && (!ctx || ctx.test(m)) ? v : m; }), String(html || ''));
  },
  quando: iso => { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); },
  destacar(sel) { setTimeout(() => { const el = $(sel); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('an-novo'); setTimeout(() => el.classList.remove('an-novo'), 2500); } }, 150); },
  versaoHtml(txt, em, ed) { return `<span class="muted small an-ult">${icon('check')} ${txt}${em ? ' em ' + esc(Atend.quando(em)) : ''}${ed ? ' · última edição em ' + esc(Atend.quando(ed)) : ''} — <a href="#inEd" onclick="event.preventDefault();document.getElementById('inEd').scrollIntoView({behavior:'smooth'})">ver texto</a></span>`; },
  analiseHtml(an, adm, em) {
    const li = l => (l || []).filter(Boolean).map(x => `<li>${esc(typeof x === 'string' ? x : JSON.stringify(x))}</li>`).join('');
    return `<section class="card an-card"><header><h2>${icon('sparkle')} Caso organizado pela IA</h2><span class="muted small">${em ? `versão de <b>${esc(Atend.quando(em))}</b> · ` : ''}confira — a IA pode errar</span></header>
      ${an.acaoSugerida ? `<p><span class="lbl">${adm ? 'Procedimento sugerido' : 'Ação sugerida'}</span><b>${esc(an.acaoSugerida)}</b>${an.competencia ? `<br><small class="muted">${esc(an.competencia)}</small>` : ''}</p>` : ''}
      <div class="an-grid"><div><h4 class="sec">Fatos, em ordem</h4><ol class="an-fatos">${(an.fatos || []).map(f => `<li>${f.data ? `<time>${esc(fmtDate(f.data) || f.data)}</time>` : ''}${esc(f.descricao || '')}${f.prova ? ` <span class="tag">${esc(f.prova)}</span>` : ''}</li>`).join('')}</ol></div>
      <div>${(an.partesContrarias || []).length ? `<h4 class="sec">${adm ? 'Outros interessados' : 'Parte(s) contrária(s)'}</h4><ul>${an.partesContrarias.map(p => `<li><b>${esc(p.nome || '')}</b>${p.doc ? ' · ' + esc(p.doc) : ''}${p.qualificacao ? `<br><small>${esc(p.qualificacao)}</small>` : ''}</li>`).join('')}</ul>` : ''}
        ${(an.pedidos || []).length ? `<h4 class="sec">Pedidos</h4><ul>${li(an.pedidos)}</ul>` : ''}
        ${(an.fundamentos || []).length ? `<h4 class="sec">Fundamentos legais</h4><ul>${li(an.fundamentos)}</ul>` : ''}</div></div>
      <div class="an-grid">${(an.documentosFaltantes || []).length ? `<div class="notice">${icon('file')}<div><b>Pedir ao cliente</b><ul>${li(an.documentosFaltantes)}</ul></div></div>` : ''}
        ${(an.perguntasAoCliente || []).length ? `<div class="notice">${icon('user')}<div><b>Perguntar ao cliente</b><ul>${li(an.perguntasAoCliente)}</ul></div></div>` : ''}
        ${(an.riscos || []).length ? `<div class="notice">${icon('alert')}<div><b>Pontos de atenção</b><ul>${li(an.riscos)}</ul></div></div>` : ''}</div></section>`;
  },

  /* ---------- 5b. requerimento administrativo / extrajudicial ---------- */
  tRequerimento(host, a, c) {
    const an = a.analise || {}, orgs = Atend.orgaos(a), reqs = Atend.reqs(a), dems = Atend.demandas(a);
    if (!orgs.length) { host.innerHTML = `<div class="notice">${icon('alert')}<div>Informe primeiro, em <a href="#/atendimento/${a.id}/caso">Cliente e caso</a>, o órgão ou cartório (ou os órgãos) onde o caso vai tramitar.</div></div>`; return; }
    Atend._ro = Atend._ro || {}; let i = Math.min(Atend._ro[a.id] || 0, orgs.length - 1);
    const org = orgs[i], R = reqs[org] || {}, o = R.opcoes || {};
    const demDe = x => dems.find(d => (d.orgao || '').trim() === x);
    const faltam = orgs.filter(x => !demDe(x));
    const linha = x => { const R2 = reqs[x] || {}, d = demDe(x);
      return `<tr><td><b>${esc(x)}</b></td><td>${R2.html ? (R2.pronto ? `<span class="pill good">pronto</span>` : `<span class="pill info">redigido</span>`) : '<span class="pill neutral">não redigido</span>'}</td>
        <td>${d ? `<a href="#/demanda/${d.id}">${Adm.st(d)}</a>` : '<span class="muted small">—</span>'}</td>
        <td>${d ? (d.numero ? `<span class="mono">${esc(d.numero)}</span>${d.dataProtocolo ? ' <span class="muted small">em ' + esc(fmtDate(d.dataProtocolo)) + '</span>' : ''}` : `<span class="pill serious">protocolo pendente</span>`) : '<span class="muted small">—</span>'}</td></tr>`; };
    host.innerHTML = `<section class="card"><header><h2>${icon('stamp')} Acompanhamento nos órgãos</h2><a class="link small" href="#/atendimento/${a.id}/caso">editar órgãos</a></header>
      <div class="table-wrap"><table class="mini"><thead><tr><th>Órgão / cartório</th><th>Requerimento</th><th>Demanda</th><th>Protocolo</th></tr></thead><tbody>${orgs.map(linha).join('')}</tbody></table></div>
      ${faltam.length ? `<div class="notice soft">${icon('check')}<div><b>Concluir o atendimento.</b> Abre ${faltam.length > 1 ? `uma demanda para cada órgão (${faltam.length})` : 'a demanda'} já com cliente, tipo, interessados e documentos vinculados. O número do protocolo fica <b>pendente</b> e é informado em cada demanda depois que a documentação der entrada no órgão; a pendência não impede nenhuma outra ação no sistema.</div></div>
        <div class="btn-row right"><button class="btn primary" id="rqConc">${icon('check')} Concluir e abrir ${faltam.length > 1 ? 'as demandas' : 'a demanda'}</button></div>`
      : `<p class="muted small">${icon('check')} Atendimento concluído: cada órgão tem a sua demanda. Informe o protocolo e lance andamentos e exigências na tela de cada demanda.</p>`}</section>
    ${orgs.length > 1 ? `<div class="seg-tabs">${orgs.map((x, k) => `<button class="${k === i ? 'on' : ''}" data-ro="${k}">${esc(x)}${(reqs[x] || {}).html ? ' ✓' : ''}</button>`).join('')}</div>` : ''}
    <section class="card"><header><h2>${icon('settings')} Requerimento${orgs.length > 1 ? ' — ' + esc(org) : ''}</h2></header>
      ${!a.analise ? `<div class="notice">${icon('alert')}<div>Ainda não há fatos organizados. A IA pode redigir só com o relato, mas fica melhor se você passar antes por <a href="#/atendimento/${a.id}/fatos">Relato e documentos › Organizar os fatos</a>.</div></div>` : ''}
      <form class="grid-form" id="if">
        <div class="fld full"><label>Endereçamento (autoridade, órgão ou cartório)</label><input name="juizo" value="${esc(o.juizo || '')}" placeholder="Ex.: Ilmo(a). Sr(a). ${/cart|regist|of[ií]cio|notas/i.test(org) ? 'Oficial do ' + org : 'Secretário(a) / responsável — ' + org}"></div>
        ${an.competencia ? `<p class="muted small full" style="grid-column:1/-1;margin:-4px 0 0">Sugestão da IA: ${esc(an.competencia)}</p>` : ''}
        <div class="fld full"><label>Título do requerimento</label><input name="acao" value="${esc(o.acao || an.acaoSugerida || a.tipoAdm || a.assunto || '')}"></div>
        <div class="fld"><label>Valor do bem ou do negócio (R$, se houver)</label><input name="valorCausa" inputmode="decimal" value="${esc(o.valorCausa || (an.valorCausaSugerido ? NUM.format(an.valorCausaSugerido) : ''))}"></div>
        <div class="fld"><label>Cidade</label><input name="cidade" value="${esc(o.cidade || a.honorarios?.cidade || 'João Pessoa')}"></div>
        <div class="fld check full"><label class="switch"><input type="checkbox" name="gratuidade" ${(o.gratuidade ?? an.justicaGratuita) ? 'checked' : ''}><span></span>Requerer gratuidade ou isenção de emolumentos/taxas</label></div>
        <div class="fld full"><label>Prioridade (se houver)</label><input name="prioridade" value="${esc(o.prioridade || '')}" placeholder="Ex.: pessoa idosa (art. 71 da Lei nº 10.741/2003)"></div>
        <div class="fld full"><label>Instruções para a IA</label><textarea name="instrucoes" rows="3" placeholder="Ex.: ${/regist|im[oó]ve/i.test(org) ? 'pedir a averbação da construção na matrícula nº …' : 'pedir a atualização do cadastro imobiliário e do IPTU, com a nova área construída…'}">${esc(o.instrucoes || '')}</textarea></div>
      </form>
      <div class="btn-row right">${R.html ? Atend.versaoHtml('Requerimento redigido pela IA', R.em, R.editadoEm) : ''}<button class="btn ${R.html ? 'ghost' : 'primary'}" id="iGer">${icon('sparkle')} ${R.html ? 'Redigir de novo (substitui o texto)' : 'Redigir o requerimento com a IA'}</button></div></section>
      <div id="inEd"></div>`;
    $$('[data-ro]', host).forEach(b => b.onclick = () => { Atend._ro[a.id] = +b.dataset.ro; App.render(true); });
    const f = $('#if');
    const ler = () => ({ juizo: f.juizo.value.trim(), acao: f.acao.value.trim(), valorCausa: f.valorCausa.value.trim(), cidade: f.cidade.value.trim(), gratuidade: f.gratuidade.checked, prioridade: f.prioridade.value.trim(), instrucoes: f.instrucoes.value.trim() });
    const gravar = async (campos, msg) => { const r = Atend.reqs(a); r[org] = { ...(r[org] || {}), ...campos }; const pr = orgs.every(x => r[x]?.pronto);
      await Atend.salvar(a, { reqs: r, status: /Concluído|Protocolado|Não prosseguiu/.test(a.status || '') ? a.status : pr ? 'Requerimento pronto' : 'Requerimento em elaboração' }, msg); };
    $('#iGer').onclick = async () => {
      if (R.html && !await UI.confirm('Redigir de novo substitui o texto deste requerimento, inclusive o que foi editado. Continuar?', 'Redigir de novo', false)) return;
      const b = $('#iGer'); b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} A IA está redigindo o requerimento… (pode levar 1 ou 2 minutos)`;
      const op = ler(), outros = orgs.filter(x => x !== org);
      const opIA = { ...op, data: new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }), instrucoes: [op.instrucoes, outros.length ? `Este requerimento é dirigido somente a ${org}. O caso tramita em paralelo perante ${outros.join(' e ')}, em requerimento próprio: peça apenas o que compete a ${org} e, se for útil, mencione o procedimento paralelo.` : ''].filter(Boolean).join(' ') };
      try {
        const r = await apiT('redigir', { tipo: 'requerimento', dados: { ...Atend.dadosIA(a, c), orgao: org, fatos: an.fatos || [], reus: an.partesContrarias || [], fundamentos: an.fundamentos || [], pedidos: an.pedidos || [], opcoes: opIA } }, 340000);
        const html = Editor.limpar(Atend.dadosEsc(r.html || ''));
        if (!html) throw new Error('a IA devolveu texto vazio');
        await gravar({ html, opcoes: op, pronto: false, em: new Date().toISOString(), editadoEm: '' }, 'Requerimento redigido. Revise com atenção: trechos [COMPLETAR] estão destacados.');
        App.render(true); Atend.destacar('#inEd .ed-card');
      } catch (e) { UI.toast('IA: ' + e.message, 'bad', 9000); b.disabled = false; b.innerHTML = `${icon('sparkle')} Redigir o requerimento com a IA`; }
    };
    if (R.html) Editor.montar($('#inEd'), { html: R.html, titulo: 'Requerimento' + (orgs.length > 1 ? ' — ' + org : ''), salvar: html => gravar({ html, editadoEm: new Date().toISOString() }), peticao: true,
      extra: `<button class="btn ghost sm" id="inPronta">${icon('check')} ${R.pronto ? 'Pronto' : 'Marcar como pronto'}</button>`,
      imprimir: html => Timbre.imprimir(html, 'Requerimento — ' + org + ' — ' + (Atend.nomes(a) || ''), { peticao: true }) });
    $('#inPronta')?.addEventListener('click', async () => { await gravar({ pronto: true }, 'Requerimento marcado como pronto.'); App.render(true); });
    $('#rqConc')?.addEventListener('click', async () => {
      const base = { tipo: a.tipoAdm || 'Outra demanda extrajudicial', clienteIds: Atend.ids(a), atendimentoId: a.id, interessados: a.parteContraria || (an.partesContrarias || []).map(x => x.nome).join('; '), status: 'Aguardando protocolo', responsavel: escritorio().advogado || '', honorarios: '', arquivos: (a.documentos || []).filter(x => x.link).map(x => ({ nome: x.nome, link: x.link, tipo: x.tipo || '', data: x.data })), obs: 'Originada do atendimento de ' + fmtDate(String(a.criadoEm || a.createdAt || todayISO()).slice(0, 10)) + (a.assunto ? ' — ' + a.assunto : '') + '.' };
      const novas = await DB.save('demandas', faltam.map(x => ({ ...base, orgao: x })));
      await DB.save('movimentos', novas.map(d => ({ demandaId: d.id, data: todayISO(), titulo: 'Documentação em preparação para protocolo', descricao: 'Requerimento e documentos sendo reunidos pelo escritório para dar entrada em ' + d.orgao + '.', origem: 'escritorio', visivelCliente: true })));
      await Atend.salvar(a, { demandaIds: [...new Set([...(a.demandaIds || []), ...(a.demandaId ? [a.demandaId] : []), ...novas.map(d => d.id)])], status: 'Concluído' }, novas.length > 1 ? `${novas.length} demandas abertas. Informe o protocolo de cada uma quando der entrada.` : 'Demanda aberta. Informe o protocolo quando der entrada.');
      App.render(true);
    });
  },

  /* ---------- 5. petição inicial ---------- */
  tInicial(host, a, c) {
    const an = a.analise || {}, o = a.opcoesInicial || {};
    const juizo = o.juizo || (an.competencia ? '' : '');
    host.innerHTML = `<section class="card"><header><h2>${icon('settings')} Dados para a petição</h2></header>
      ${!a.analise ? `<div class="notice">${icon('alert')}<div>Ainda não há fatos organizados. A IA pode redigir só com o relato, mas fica melhor se você passar antes por <a href="#/atendimento/${a.id}/fatos">Relato e documentos › Organizar os fatos</a>.</div></div>` : ''}
      <form class="grid-form" id="if">
        <div class="fld full"><label>Endereçamento (juízo)</label><input name="juizo" value="${esc(juizo)}" placeholder="Ex.: Excelentíssimo(a) Senhor(a) Juiz(a) de Direito da __ Vara Cível da Comarca de João Pessoa/PB"></div>
        ${an.competencia ? `<p class="muted small full" style="grid-column:1/-1;margin:-4px 0 0">Sugestão da IA: ${esc(an.competencia)}</p>` : ''}
        <div class="fld full"><label>Nome da ação</label><input name="acao" value="${esc(o.acao || an.acaoSugerida || a.assunto || '')}"></div>
        <div class="fld"><label>Valor da causa (R$)</label><input name="valorCausa" inputmode="decimal" value="${esc(o.valorCausa || (an.valorCausaSugerido ? NUM.format(an.valorCausaSugerido) : ''))}"></div>
        <div class="fld"><label>Cidade</label><input name="cidade" value="${esc(o.cidade || a.honorarios?.cidade || 'João Pessoa')}"></div>
        <div class="fld check"><label class="switch"><input type="checkbox" name="tutela" ${(o.tutela ?? an.tutelaUrgencia?.cabe) ? 'checked' : ''}><span></span>Pedido de tutela de urgência</label></div>
        <div class="fld check"><label class="switch"><input type="checkbox" name="gratuidade" ${(o.gratuidade ?? an.justicaGratuita) ? 'checked' : ''}><span></span>Requerer justiça gratuita</label></div>
        <div class="fld full"><label>Prioridade de tramitação (se houver)</label><input name="prioridade" value="${esc(o.prioridade || '')}" placeholder="Ex.: idoso (art. 1.048, I, do CPC)"></div>
        <div class="fld full"><label>Instruções para a IA</label><textarea name="instrucoes" rows="3" placeholder="Ex.: dar ênfase à urgência da internação; pedir danos morais de R$ 30.000,00; incluir a Gabriela como litisconsorte…">${esc(o.instrucoes || '')}</textarea></div>
      </form>
      <div class="btn-row right">${a.inicialHtml ? Atend.versaoHtml('Petição redigida pela IA', a.inicialEm, a.inicialEditadoEm) : ''}<button class="btn ${a.inicialHtml ? 'ghost' : 'primary'}" id="iGer">${icon('sparkle')} ${a.inicialHtml ? 'Redigir de novo (substitui o texto)' : 'Redigir a petição inicial com a IA'}</button></div></section>
      <div id="inEd"></div>
      ${a.inicialHtml && !a.processoId ? `<section class="card"><header><h2>${icon('gavel')} Depois do protocolo</h2></header><p class="muted small">Ajuizou? Informe o número e o app cria o processo (cliente, parte contrária, área e documentos já vinculados) e passa a acompanhar as movimentações.</p><div class="btn-row"><input class="input" id="iCnj" placeholder="0000000-00.0000.0.00.0000" style="max-width:280px"><button class="btn primary" id="iAj">${icon('check')} Registrar ajuizamento</button></div></section>` : ''}`;
    const f = $('#if');
    const ler = () => ({ juizo: f.juizo.value.trim(), acao: f.acao.value.trim(), valorCausa: f.valorCausa.value.trim(), cidade: f.cidade.value.trim(), tutela: f.tutela.checked, gratuidade: f.gratuidade.checked, prioridade: f.prioridade.value.trim(), instrucoes: f.instrucoes.value.trim() });
    $('#iGer').onclick = async () => {
      if (a.inicialHtml && !await UI.confirm('Redigir de novo substitui o texto da petição, inclusive o que foi editado. Continuar?', 'Redigir de novo', false)) return;
      const b = $('#iGer'); b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} A IA está redigindo a petição… (pode levar 1 ou 2 minutos)`;
      const op = { ...ler(), data: new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }) };
      try {
        const r = await apiT('redigir', { tipo: 'inicial', dados: { ...Atend.dadosIA(a, c), fatos: an.fatos || [], reus: an.partesContrarias || [], fundamentos: an.fundamentos || [], pedidos: an.pedidos || [], opcoes: op } }, 340000);
        const html = Editor.limpar(Atend.dadosEsc(r.html || ''));
        if (!html) throw new Error('a IA devolveu texto vazio');
        await Atend.salvar(a, { opcoesInicial: ler(), inicialHtml: html, inicialEm: new Date().toISOString(), inicialEditadoEm: '', status: /Ajuizado/.test(a.status) ? a.status : 'Inicial em elaboração' }, 'Petição redigida. Revise com atenção: trechos [COMPLETAR] e [INSERIR PRECEDENTE] estão destacados.');
        App.render(true); Atend.destacar('#inEd .ed-card');
      } catch (e) { UI.toast('IA: ' + e.message, 'bad', 9000); b.disabled = false; b.innerHTML = `${icon('sparkle')} Redigir a petição inicial com a IA`; }
    };
    if (a.inicialHtml) Editor.montar($('#inEd'), { html: a.inicialHtml, titulo: 'Petição inicial', salvar: html => Atend.salvar(a, { inicialHtml: html, inicialEditadoEm: new Date().toISOString() }), peticao: true,
      extra: `<button class="btn ghost sm" id="inPronta">${icon('check')} Marcar como pronta</button>`,
      imprimir: html => Timbre.imprimir(html, 'Petição inicial — ' + (Atend.nomes(a) || ''), { peticao: true }) });
    $('#inPronta')?.addEventListener('click', async () => { await Atend.salvar(a, { status: 'Inicial pronta' }, 'Petição marcada como pronta.'); App.render(true); });
    $('#iAj')?.addEventListener('click', async () => {
      const n = onlyDigits($('#iCnj').value); if (n.length !== 20) return UI.toast('Informe o número CNJ completo (20 dígitos).', 'bad');
      if (!validCNJ(n) && !await UI.confirm('O dígito verificador do número não confere. Registrar assim mesmo?', 'Registrar', false)) return;
      const ex = DB.all('processos').find(p => onlyDigits(p.numero) === n);
      const p = ex || (await DB.save('processos', { numero: n, area: a.area, clienteIds: Atend.ids(a), parteContraria: a.parteContraria || (an.partesContrarias || []).map(x => x.nome).join('; '), classe: (a.opcoesInicial?.acao || a.assunto || '').slice(0, 120), status: 'Ativo', fase: 'Conhecimento', tribunal: (tribunalAlias(n) || '').toUpperCase(), distribuicao: todayISO(), valorCausa: num(a.opcoesInicial?.valorCausa) || '', responsavel: escritorio().advogado || '', arquivos: (a.documentos || []).filter(d => d.link).map(d => ({ nome: d.nome, link: d.link, tipo: d.tipo || '', data: d.data })), pastaLink: a.pastaLink || '', obs: 'Originado do atendimento de ' + fmtDate(String(a.criadoEm || todayISO()).slice(0, 10)) + '.' }))[0];
      await DB.save('movimentos', { processoId: p.id, data: todayISO(), titulo: 'Petição inicial protocolada', descricao: a.opcoesInicial?.acao || '', origem: 'escritorio', visivelCliente: true });
      await Atend.salvar(a, { processoId: p.id, status: 'Ajuizado' }, 'Ajuizamento registrado: o processo foi criado e passa a ser acompanhado.');
      if (Session.remote && validCNJ(n)) { try { const r = await apiT('datajud', { numero: n }, 90000); const novos = Judicial.mergeDatajud(p, r); await DB.save('processos', p); if (novos.length) await DB.save('movimentos', novos); } catch { } }
      location.hash = '#/processo/' + p.id;
    });
  }
};

/* ---------- valores por extenso (contrato) ---------- */
function extensoN(n) {
  n = Math.floor(Math.abs(+n || 0)); if (!n) return 'zero';
  const U = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
  const D = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
  const C = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
  const ate999 = x => { if (x === 100) return 'cem'; const c = Math.floor(x / 100), r = x % 100, p = []; if (c) p.push(C[c]); if (r) p.push(r < 20 ? U[r] : D[Math.floor(r / 10)] + (r % 10 ? ' e ' + U[r % 10] : '')); return p.join(' e '); };
  const g = [[1e9, 'bilhão', 'bilhões'], [1e6, 'milhão', 'milhões'], [1e3, 'mil', 'mil']]; const p = []; let r = n;
  for (const [v, s, pl] of g) { const q = Math.floor(r / v); if (q) { p.push([v === 1e3 && q === 1 ? 'mil' : ate999(q) + ' ' + (q > 1 ? pl : s), q]); r %= v; } }
  if (r) p.push([ate999(r), r, true]);
  if (p.length < 2) return p[0][0];
  const [ut, uq, unid] = p.pop(), lig = uq < 100 || uq % 100 === 0 ? ' e ' : unid && p[p.length - 1][0].endsWith('mil') ? ' ' : ', ';
  return p.map(x => x[0]).join(', ') + lig + ut;
}
function extenso(v) {
  v = Math.round((num(v) || 0) * 100) / 100; const r = Math.floor(v), c = Math.round((v - r) * 100);
  const pr = r ? extensoN(r) + (r % 1e6 === 0 && r >= 1e6 ? ' de reais' : r === 1 ? ' real' : ' reais') : '';
  const pc = c ? extensoN(c) + (c === 1 ? ' centavo' : ' centavos') : '';
  return [pr, pc].filter(Boolean).join(' e ') || 'zero real';
}

/* ---------- editor de texto (contrato e petição) ---------- */
const Editor = {
  limpar(html) {
    const d = document.createElement('div'); d.innerHTML = String(html || '').replace(/```(html)?/g, '');
    d.querySelectorAll('script,style,iframe,object,embed,link,meta').forEach(x => x.remove());
    d.querySelectorAll('*').forEach(x => [...x.attributes].forEach(at => { if (!['class', 'href'].includes(at.name) || (at.name === 'href' && /^\s*javascript/i.test(at.value))) x.removeAttribute(at.name); }));
    // destaca o que falta
    d.innerHTML = d.innerHTML.replace(/\[(COMPLETAR|INSERIR PRECEDENTE|VERIFICAR)([^\]]*)\]/g, m => /<mark>/.test(m) ? m : `<mark>${m}</mark>`).replace(/<mark>(<mark>[^<]*<\/mark>)<\/mark>/g, '$1');
    return d.innerHTML.trim();
  },
  montar(host, { html, titulo, salvar, imprimir, extra = '', peticao = false }) {
    const B = (cmd, ic, t, arg) => `<button type="button" class="ed-b" data-cmd="${cmd}" ${arg ? `data-arg="${arg}"` : ''} title="${t}">${ic}</button>`;
    host.innerHTML = `<section class="card ed-card"><header><h2>${icon('file')} ${esc(titulo)}</h2><span class="muted small" id="edSt">salvo</span></header>
      <div class="ed-bar">${B('bold', '<b>N</b>', 'Negrito (Ctrl+B)')}${B('italic', '<i>I</i>', 'Itálico (Ctrl+I)')}${B('underline', '<u>S</u>', 'Sublinhado (Ctrl+U)')}<span class="ed-sep"></span>
        ${B('formatBlock', 'Título', 'Título', 'H2')}${B('formatBlock', 'Subtítulo', 'Subtítulo', 'H3')}${B('formatBlock', '¶', 'Parágrafo normal', 'P')}<span class="ed-sep"></span>
        ${B('insertOrderedList', '1.', 'Lista numerada')}${B('insertUnorderedList', '•', 'Lista')}${B('justifyFull', '≡', 'Justificar')}${B('justifyCenter', '☰', 'Centralizar')}<span class="ed-sep"></span>
        ${B('removeFormat', '⌫', 'Limpar formatação')}${B('undo', '↶', 'Desfazer')}${B('redo', '↷', 'Refazer')}
        <span class="sp"></span>${extra}<button type="button" class="btn ghost sm" id="edMark" title="Ir ao próximo trecho a completar">${icon('alert')} Próximo [COMPLETAR]</button><button type="button" class="btn primary sm" id="edPrint">${icon('printer')} Imprimir / PDF</button></div>
      <div class="ed-page ${peticao ? 'peticao' : ''}" id="edPg" contenteditable="true" spellcheck="true">${html}</div></section>`;
    const pg = $('#edPg', host), st = $('#edSt', host); let t;
    const gravar = async () => { clearTimeout(t); st.textContent = 'salvando…'; await salvar(Editor.limpar(pg.innerHTML)); st.textContent = 'salvo ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
    pg.addEventListener('input', () => { st.textContent = 'editando…'; clearTimeout(t); t = setTimeout(gravar, 3000); });
    pg.addEventListener('blur', () => { if (st.textContent === 'editando…') gravar(); });
    pg.addEventListener('paste', e => { e.preventDefault(); const txt = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertHTML', false, txt.split(/\n{2,}|\r\n\r\n/).map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('')); });
    $$('.ed-b', host).forEach(b => b.onmousedown = e => { e.preventDefault(); document.execCommand(b.dataset.cmd, false, b.dataset.arg ? '<' + b.dataset.arg + '>' : null); pg.dispatchEvent(new Event('input')); });
    $('#edPrint', host).onclick = async () => { await gravar(); imprimir(Editor.limpar(pg.innerHTML)); };
    let k = -1; $('#edMark', host).onclick = () => { const ms = $$('mark', pg); if (!ms.length) return UI.toast('Nenhum trecho [COMPLETAR] pendente.'); k = (k + 1) % ms.length; ms[k].scrollIntoView({ block: 'center', behavior: 'smooth' }); const r = document.createRange(); r.selectNodeContents(ms[k]); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
  }
};

/* ---------- impressão em papel timbrado ---------- */
const Timbre = {
  imprimir(corpo, titulo, { peticao = false } = {}) {
    const E = escritorio();
    const rod = [E.endereco, E.email, E.whatsapp && 'WhatsApp ' + E.whatsapp].filter(Boolean).join('  ·  ').replace(/["\\]/g, '');
    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(titulo)}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@500;600&display=swap" rel="stylesheet">
      <style>@page{size:A4;margin:12mm 20mm 22mm 30mm;@bottom-center{content:"${rod}";font:7.5pt Manrope,Arial,sans-serif;color:#7d8190}@bottom-right{content:counter(page);font:8pt Manrope,Arial,sans-serif;color:#7d8190}}
      *{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:12pt/1.5 'Times New Roman',Times,serif;color:#111}
      table.pg{width:100%;border-collapse:collapse}table.pg>thead td{padding:0 0 9mm}
      .tb{text-align:center}.tb img{width:15mm}.tb .n{font:600 15pt/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.24em;color:#121c33;margin-top:1.4mm}.tb .l{font:600 6.2pt Manrope,Arial,sans-serif;letter-spacing:.36em;text-transform:uppercase;color:#a07c43;margin-top:1.2mm}.tb .r{width:28mm;height:0;border-top:.6pt solid #b08a4e;margin:3mm auto 0}
      .doc h1{font-size:12.5pt;text-align:center;font-weight:bold;margin:6mm 0 6mm;text-transform:uppercase}.doc h2{font-size:12pt;font-weight:bold;margin:6mm 0 2mm;text-transform:uppercase}.doc h3{font-size:12pt;font-weight:bold;font-style:italic;margin:4mm 0 2mm}
      .doc p{margin:0 0 3mm;text-align:justify}${peticao ? '.doc p{text-indent:25mm}.doc h1+p,.doc p:first-child{text-indent:0}' : ''}.doc li{text-align:justify;margin-bottom:1.5mm}.doc mark{background:#fff3c4}
      .doc .local{text-align:right;margin-top:8mm}.assin{display:flex;flex-wrap:wrap;gap:14mm 14mm;margin-top:16mm;page-break-inside:avoid}.assin div{min-width:60mm}table{border-collapse:collapse;width:100%;margin:2mm 0 4mm;font-size:9.5pt}th,td{border:.3mm solid #c9c2b2;padding:1.2mm 2mm;text-align:left;vertical-align:top}th{background:#f4efe4;width:28%}.ac-ficha h4{margin:5mm 0 2mm;font-size:11pt;text-transform:uppercase;letter-spacing:.3pt}.ac-ficha ul{margin:0 0 3mm 5mm}.r-risk.alto{color:#b4233c;font-weight:700}.r-risk.medio{color:#a86a12;font-weight:600}.r-muted{color:#666}.ac-res{background:#f7f3ea;padding:3mm;border-left:1mm solid #b08a3e}hr.quebra{page-break-before:always;border:0;margin:0;height:0}.assin div{flex:1;text-align:center;font-size:10.5pt;line-height:1.35}.assin span{display:block;border-top:.8pt solid #111;margin-bottom:1.5mm}.assin b{display:block}.assin.test{margin-top:14mm;text-align:left}.assin.test div{text-align:left}
      @media print{.doc mark{background:none}}@media screen{body{background:#e9e6df;padding:8mm 0}table.pg{background:#fff;max-width:210mm;margin:0 auto;box-shadow:0 2px 16px rgba(0,0,0,.09)}table.pg td{padding-left:30mm;padding-right:20mm}table.pg>thead td{padding-top:12mm}table.pg>tbody td{padding-bottom:20mm}}</style></head><body>
      <table class="pg"><thead><tr><td><div class="tb"><img src="${new URL(BRAND.logoDark, location.href)}" alt=""><div class="n">${esc(nomeMarca().toUpperCase())}</div><div class="l">${esc(BRAND.caption)}</div><div class="r"></div></div></td></tr></thead>
      <tbody><tr><td><div class="doc">${corpo}</div></td></tr></tbody></table></body></html>`;
    Report.mostrar(html, titulo, titulo.replace(/[^\wÀ-ú]+/g, '_') + '.html');
  }
};
/* =====================================================================
   CUSTOS SUPERVENIENTES — notas fiscais de gastos extraordinários
   (reembolso, reequilíbrio econômico-financeiro, repactuação) por contrato,
   e o RELATÓRIO DE AUDITORIA DO CONTRATO, com cópia das notas.
   ===================================================================== */
const Superv = {
  ABERTOS: /an[aá]lise|apresentado/i,
  lista: (e, c) => DB.where('supervenientes', r => r.empresaId === e.id && r.contrato === c.codigo).sort((a, b) => String(a.dataEmissao || '').localeCompare(String(b.dataEmissao || ''))),
  tom: s => /pago|^deferido$/i.test(s || '') ? 'good' : /parcial/i.test(s || '') ? 'info' : /indefer/i.test(s || '') ? 'critical' : /apresent/i.test(s || '') ? 'info' : 'warn',

  /** conferências automáticas de cada comprovante */
  alertas(r, c, e) {
    const a = [], d = isISO(r.dataEmissao) ? r.dataEmissao : null;
    if (!num(r.valor)) a.push('sem valor');
    if (!d) a.push('sem data de emissão');
    else { if (isISO(c.inicio) && d < c.inicio) a.push('emitida antes do início do contrato'); if (isISO(c.fim) && d > c.fim) a.push('emitida após o fim da vigência'); }
    const cnpjC = onlyDigits(e.cnpj);
    if (cnpjC && onlyDigits(r.cnpjDestinatario) && onlyDigits(r.cnpjDestinatario).slice(0, 8) !== cnpjC.slice(0, 8)) a.push('destinatário com CNPJ diferente da contratada');
    if (onlyDigits(r.cnpjEmitente) && cnpjC && onlyDigits(r.cnpjEmitente).slice(0, 8) === cnpjC.slice(0, 8)) a.push('emitida pela própria contratada');
    if (num(r.valor) && DB.where('supervenientes', x => x.id !== r.id && x.empresaId === r.empresaId && x.dataEmissao === r.dataEmissao && num(x.valor) === num(r.valor) && onlyDigits(x.cnpjEmitente) === onlyDigits(r.cnpjEmitente) && norm(x.numero) !== norm(r.numero)).length) a.push('outra nota do mesmo emitente, data e valor — conferir se não é compra em dobro');
    if (r.numero && DB.where('supervenientes', x => x.id !== r.id && x.empresaId === r.empresaId && norm(x.numero) === norm(r.numero) && onlyDigits(x.cnpjEmitente) === onlyDigits(r.cnpjEmitente)).length) a.push('possível duplicidade (mesmo número e emitente)');
    if (!r.justificativa) a.push('sem justificativa');
    if (r.iaObs) a.push(r.iaObs);
    return a;
  },
  totais(l) {
    const soma = f => l.reduce((s, r) => s + (num(f(r)) || 0), 0);
    return { pedido: soma(r => r.valor), deferido: soma(r => /deferido|pago/i.test(r.status || '') && !/indefer/i.test(r.status || '') ? (num(r.valorDeferido) ?? num(r.valor)) : 0), pago: soma(r => /pago/i.test(r.status || '') ? (num(r.valorDeferido) ?? num(r.valor)) : 0), analise: soma(r => Superv.ABERTOS.test(r.status || 'Em análise') ? r.valor : 0) };
  },

  /** seção na ficha do contrato */
  html(e, c) {
    const l = Superv.lista(e, c), T = Superv.totais(l);
    return `<h4 class="sec">Custos supervenientes <span class="count">${l.length}</span><span class="sp"></span><button type="button" class="btn primary xs" id="svAdd">${icon('upload')} Juntar notas fiscais</button></h4>
      <p class="muted small">Notas fiscais e comprovantes de gastos extraordinários ou imprevisíveis, não cobertos pelo contrato, para pedir reembolso, reequilíbrio ou repactuação à Administração.</p>
      ${l.length ? `<div class="sv-tot"><span>Documentos <b>${l.length}</b></span><span>Valor total <b>${esc(fmtMoney(T.pedido))}</b></span><span class="x">Pedido <b>${esc(fmtMoney(T.pedido))}</b></span><span>Em análise <b>${esc(fmtMoney(T.analise))}</b></span><span>Deferido <b>${esc(fmtMoney(T.deferido))}</b></span><span>Pago <b>${esc(fmtMoney(T.pago))}</b></span></div>
      <div class="table-wrap"><table class="mini sv-t"><thead><tr><th>Data</th><th>Documento</th><th>Emitente</th><th>Anotação / conferência</th><th class="r">Valor</th><th>Natureza</th><th>Situação</th><th></th></tr></thead><tbody>
      ${l.map(r => { const al = Superv.alertas(r, c, e); return `<tr data-sv="${r.id}"><td>${esc(fmtDate(r.dataEmissao) || '—')}</td><td>${esc(r.tipoDoc || '')} ${esc(r.numero || '')}${r.link ? ` <a href="${esc(r.link)}" target="_blank" rel="noopener" class="link small" onclick="event.stopPropagation()">abrir</a>` : ''}</td><td>${esc(r.emitente || '—')}</td><td class="wrap">${esc([r.anotacao && '✍ ' + r.anotacao, r.descricao].filter(Boolean).join(' · ') || '—')}${al.length ? `<br>${al.map(x => `<span class="sv-al">${icon('alert')} ${esc(x)}</span>`).join(' ')}` : ''}</td><td class="r mono">${esc(fmtMoney(r.valor) || '—')}</td><td><small>${esc((r.natureza || '').split(' (')[0])}</small></td><td><span class="pill ${Superv.tom(r.status)}">${esc(r.status || 'Em análise')}</span></td><td>${icon('edit')}</td></tr>`; }).join('')}
      </tbody></table></div>` : ''}`;
  },
  bind(m, e, c) {
    $('#svAdd', m)?.addEventListener('click', () => Superv.dialog(e, c));
    $('#svRel', m)?.addEventListener('click', () => Superv.relatorioDialog(e, c));
    $$('[data-sv]', m).forEach(tr => tr.onclick = () => UI.editRecord('supervenientes', DB.get('supervenientes', tr.dataset.sv), { ctx: { empresaId: e.id }, voltar: () => Consult.contrato360(e, DB.get('contratos', c.id) || c) }));
  },

  /* ---------- juntar notas ---------- */
  dialog(e, c) {
    const nat = SCHEMAS.supervenientes.fields.find(f => f.k === 'natureza').opts;
    const m = UI.modal({ title: 'Juntar notas fiscais e comprovantes', sub: `${esc(c.codigo)} · ${esc(c.unidade || c.tomador || '')}`, wide: true, body: `
      <div class="drop" id="svDrop">${icon('upload')}<b>Arraste aqui as notas fiscais</b><span>PDF (pode ter várias notas, escaneadas), fotos ou o XML da NF-e. O arquivo vai para o Drive do escritório e a IA separa as notas e lê de cada uma só o essencial: número, data, emitente, valor total e a anotação à mão (local/contrato). Depois você confere e indica o contrato de cada uma.</span><div class="btn-row center"><label class="btn ghost sm">Escolher arquivos<input type="file" id="svF" multiple hidden accept=".pdf,.xml,image/*"></label></div></div>
      <ul class="dfiles" id="svList"></ul>
      <form class="grid-form" id="svf"><div class="fld"><label>Natureza do pedido</label><select name="nat">${nat.map(n => `<option>${esc(n)}</option>`).join('')}</select></div>
      <div class="fld"><label>Situação</label><select name="st">${SCHEMAS.supervenientes.fields.find(f => f.k === 'status').opts.map(n => `<option>${esc(n)}</option>`).join('')}</select></div>
      <div class="fld full"><label>Justificativa (vale para as notas deste envio; dá para ajustar uma a uma depois)</label><textarea name="jus" rows="3" placeholder="Ex.: compras de EPIs e gêneros para cestas básicas exigidas pela CCT 2026, não previstas na planilha de custos…"></textarea></div></form>`,
      foot: `<span class="muted small" id="svN"></span><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="svGo" disabled>${icon('sparkle')} Juntar e ler</button>` });
    let files = [];
    const draw = () => { $('#svList', m).innerHTML = files.map(x => `<li><span>${icon('file')} ${esc(x.f.name)}</span><small class="${x.cls || ''}">${esc(x.st || '')}</small></li>`).join(''); $('#svN', m).textContent = files.length ? files.length + ' arquivo(s)' : ''; $('#svGo', m).disabled = !files.length; };
    const add = fl => { files.push(...[...fl].filter(f => f.size).map(f => ({ f }))); draw(); };
    $('#svF', m).onchange = ev => add(ev.target.files);
    const dz = $('#svDrop', m); dz.ondragover = ev => { ev.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = () => dz.classList.remove('over'); dz.ondrop = ev => { ev.preventDefault(); dz.classList.remove('over'); add(ev.dataTransfer.files); };
    $('#svGo', m).onclick = async () => {
      if (!Session.remote) return UI.toast('Juntar notas exige o servidor conectado.', 'warn');
      const f = $('#svf', m), base = { natureza: f.nat.value, status: f.st.value, justificativa: f.jus.value.trim() };
      $('#svGo', m).disabled = true; const notas = [];
      const contratos = empRecs('contratos', e.id).map(x => ({ codigo: x.codigo, local: [x.tomador, x.unidade].filter(y => y && !isGap(y)).join(' / ') }));
      for (const x of files) {
        const set = (st, cls) => { x.st = st; x.cls = cls; draw(); };
        try {
          if (x.f.size > 30 * 1048576) throw new Error('acima de 30 MB');
          const xml = /\.xml$/i.test(x.f.name) ? await x.f.text() : null, nfe = xml ? Superv.lerXML(xml) : null;
          set('guardando no Drive do escritório…', 'busy');
          const up = await apiT('juntar', { modo: 'nf', empresaKey: e.id, empresa: e.fantasia || e.razao, nome: x.f.name, mime: x.f.type || (xml ? 'text/xml' : 'application/pdf'), base64: await Docs.b64(x.f), ler: false }, 240000);
          const doArq = { fileId: up.id, link: up.url, arquivo: x.f.name, mime: x.f.type || (xml ? 'text/xml' : 'application/pdf') };
          if (nfe) { notas.push({ ...nfe, ...doArq }); set('XML lido', 'ok'); continue; }
          if (xml) throw new Error('XML não reconhecido como NF-e — junte o PDF da nota');
          // páginas como imagem, em lotes, para a IA separar e ler cada nota
          let pags = [];
          if (/pdf/i.test(x.f.type || x.f.name)) {
            const pdfjs = await PdfLeve.carregar(), pdf = await pdfjs.getDocument({ data: new Uint8Array(await x.f.arrayBuffer()) }).promise;
            const N = Math.min(pdf.numPages, 80); if (pdf.numPages > 80) set(`lendo as primeiras 80 de ${pdf.numPages} páginas…`, 'busy');
            for (let p = 1; p <= N; p++) pags.push({ p, get: () => PdfLeve.render(pdf, p) });
          } else pags.push({ p: 1, get: () => Superv.imgJPEG(x.f) });
          let lidas = 0, falhas = 0;
          for (let i = 0; i < pags.length; i += 4) {
            const lote = pags.slice(i, i + 4);
            set(`lendo páginas ${lote[0].p}–${lote[lote.length - 1].p} de ${pags.length} com a IA…`, 'busy');
            try {
              const imagens = []; for (const pg of lote) imagens.push(await pg.get());
              const r = await apiT('lerNotas', { imagens, paginas: lote.map(pg => pg.p), contratos }, 300000);
              (r.notas || []).filter(n => n && (n.numero || n.valorTotal || n.emitente)).forEach(n => { notas.push({ ...n, ...doArq }); lidas++; });
            } catch (err) { falhas++; notas.push({ ...doArq, paginaInicial: lote[0].p, paginaFinal: lote[lote.length - 1].p, observacoes: 'A IA não leu estas páginas (' + err.message + '): preencha à mão.', falhou: true }); }
          }
          set(`${lidas} nota(s) lida(s)${falhas ? ` · ${falhas} lote(s) sem leitura` : ''}`, falhas ? 'err' : 'ok');
        } catch (err) { set('erro: ' + err.message, 'err'); }
      }
      if (!notas.length) return UI.toast('Nenhuma nota para registrar.', 'warn');
      Superv.revisar(e, c, Superv.juntarContinuacoes(notas), base);
    };
  },
  /** nota que continua na página seguinte ("folha 2/2") vem às vezes em duas entradas: junta */
  juntarContinuacoes(l) {
    const out = [];
    for (const n of l) {
      const ant = out[out.length - 1];
      if (ant && n.fileId === ant.fileId && n.numero && norm(n.numero) === norm(ant.numero) && onlyDigits(n.cnpjEmitente) === onlyDigits(ant.cnpjEmitente)) { ant.paginaFinal = Math.max(ant.paginaFinal || 0, n.paginaFinal || n.paginaInicial || 0); ant.valorTotal = ant.valorTotal || n.valorTotal; continue; }
      out.push(n);
    }
    return out;
  },
  imgJPEG(file) {
    return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const k = Math.min(1, 1500 / im.width), cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u); res(cv.toDataURL('image/jpeg', 0.75).split(',')[1]); }; im.onerror = () => rej(new Error('imagem ilegível')); im.src = u; });
  },
  /** contrato sugerido para a nota: o que a IA indicou ou o que casa com o local/anotação */
  sugerir(n, cs, padrao) {
    if (n.contratoSugerido && cs.some(x => x.codigo === n.contratoSugerido)) return n.contratoSugerido;
    const txt = norm([n.anotacao, n.localEntrega, n.municipioDestinatario].filter(Boolean).join(' ')), tk = txt.split(/[^a-z0-9]+/).filter(w => w.length >= 4);
    let best = null, bs = 0;
    for (const x of cs) { const alvo = norm([x.tomador, x.unidade].filter(y => y && !isGap(y)).join(' ')); const sc = tk.filter(w => alvo.includes(w)).length; if (sc > bs) { bs = sc; best = x.codigo; } }
    return best || padrao;
  },
  revisar(e, c, notas, base) {
    const cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    notas.forEach(n => n._ct = Superv.sugerir(n, cs, c.codigo));
    const raiz = onlyDigits(e.cnpj).slice(0, 8);
    const tot = notas.reduce((s, n) => s + (num(n.valorTotal) || 0), 0);
    const m = UI.modal({ title: 'Conferir as notas lidas', sub: `${notas.length} nota(s) · ${esc(fmtMoney(tot))} — indique o contrato de cada uma`, wide: true, body: `
      <p class="muted small">Marque as notas que entram no pedido. O contrato vem sugerido pela anotação à mão ou pelo local de entrega; ajuste se precisar. Depois de salvar, cada nota pode ser corrigida na ficha do contrato.</p>
      <div class="table-wrap"><table class="mini sv-rev"><thead><tr><th><input type="checkbox" id="srT" checked></th><th>Pág.</th><th>Nota</th><th>Emitente</th><th>Destinatário</th><th>Anotação / local</th><th class="r">Valor</th><th>Contrato</th></tr></thead><tbody>
      ${notas.map((n, i) => { const rd = onlyDigits(n.cnpjDestinatario).slice(0, 8); return `<tr class="${n.falhou ? 'falhou' : ''}"><td><input type="checkbox" data-sr="${i}" ${n.falhou ? '' : 'checked'}></td><td>${esc(n.paginaInicial || '')}${n.paginaFinal && n.paginaFinal !== n.paginaInicial ? '–' + esc(n.paginaFinal) : ''}</td>
        <td>${esc(n.tipoDoc || '')} ${esc(n.numero || '—')}<br><small>${esc(fmtDate(n.dataEmissao) || '')}</small></td><td>${esc(n.emitente || '—')}</td>
        <td>${esc(n.destinatario || '—')}${rd && raiz && rd !== raiz ? `<br><span class="sv-al">${icon('alert')} CNPJ diferente da contratada</span>` : ''}</td>
        <td>${esc([n.anotacao && '✍ ' + n.anotacao, n.localEntrega || n.municipioDestinatario].filter(Boolean).join(' · ') || '—')}${n.observacoes ? `<br><small class="t-warn">${esc(n.observacoes)}</small>` : ''}</td>
        <td class="r mono">${esc(fmtMoney(n.valorTotal) || '—')}</td>
        <td><select class="input sm" data-sc="${i}">${cs.map(x => `<option value="${esc(x.codigo)}" ${x.codigo === n._ct ? 'selected' : ''}>${esc(x.codigo)} · ${esc(String(x.unidade && !isGap(x.unidade) ? x.unidade : x.tomador || '').slice(0, 34))}</option>`).join('')}</select></td></tr>`; }).join('')}
      </tbody></table></div>`,
      foot: `<span class="muted small" id="srN"></span><span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="srOk">${icon('check')} Registrar notas marcadas</button>` });
    const conta = () => { const k = $$('[data-sr]:checked', m).length; $('#srN', m).textContent = `${k} de ${notas.length} marcada(s)`; $('#srOk', m).disabled = !k; };
    $('#srT', m).onchange = ev => { $$('[data-sr]', m).forEach(x => x.checked = ev.target.checked); conta(); }; $$('[data-sr]', m).forEach(x => x.onchange = conta); conta();
    $('#srOk', m).onclick = async () => {
      const recs = $$('[data-sr]:checked', m).map(x => { const i = +x.dataset.sr, n = notas[i]; return { ...base, empresaId: e.id, contrato: $(`[data-sc="${i}"]`, m).value, tipoDoc: n.tipoDoc || 'NF-e', numero: n.numero || '', serie: n.serie || '', dataEmissao: parseDate(n.dataEmissao) || '', emitente: n.emitente || '', cnpjEmitente: onlyDigits(n.cnpjEmitente), destinatario: n.destinatario || '', cnpjDestinatario: onlyDigits(n.cnpjDestinatario), localEntrega: '', anotacao: n.anotacao || '', valor: num(n.valorTotal) || '', descricao: '', chave: onlyDigits(n.chaveAcesso), iaObs: n.observacoes || '', link: n.link, fileId: n.fileId, arquivo: n.arquivo, mime: n.mime, paginaInicial: n.paginaInicial || null, paginaFinal: n.paginaFinal || n.paginaInicial || null }; });
      await DB.save('supervenientes', recs);
      const porCt = {}; recs.forEach(r => porCt[r.contrato] = (porCt[r.contrato] || 0) + 1);
      UI.toast(`${recs.length} nota(s) registrada(s): ${Object.entries(porCt).map(([k, v]) => `${k} (${v})`).join(', ')}.`, 'ok', 8000);
      Consult.contrato360(e, DB.get('contratos', c.id) || c);
    };
  },
  /** NF-e (XML) lida no próprio navegador */
  lerXML(txt) {
    try {
      const d = new DOMParser().parseFromString(txt, 'text/xml'), g = (sel, el = d) => el.getElementsByTagName(sel)[0]?.textContent?.trim() || '';
      const inf = d.getElementsByTagName('infNFe')[0]; if (!inf) return null;
      const emit = d.getElementsByTagName('emit')[0], dest = d.getElementsByTagName('dest')[0];
      return { tipoDoc: 'NF-e', numero: g('nNF'), serie: g('serie'), dataEmissao: (g('dhEmi') || g('dEmi')).slice(0, 10), emitente: emit ? g('xNome', emit) : '', cnpjEmitente: emit ? g('CNPJ', emit) || g('CPF', emit) : '', destinatario: dest ? g('xNome', dest) : '', cnpjDestinatario: dest ? g('CNPJ', dest) || g('CPF', dest) : '', valorTotal: num(g('vNF')), chaveAcesso: (inf.getAttribute('Id') || '').replace(/^NFe/, ''), observacoes: null };
    } catch { return null; }
  },

  /* ---------- relatório de auditoria do contrato ---------- */
  relatorioDialog(e, c) {
    const E = escritorio();
    const m = UI.modal({ title: 'Relatório de auditoria do contrato', sub: `${esc(c.codigo)} · ${esc(c.unidade || c.tomador || '')}`, body: `<form class="grid-form" id="rcf">
      <div class="fld full"><label>Parecer / conclusão do auditor</label><textarea name="par" rows="5" placeholder="Conclusões, riscos e recomendações para este contrato…"></textarea></div>
      <div class="fld"><label>Responsável técnico</label><input name="resp" value="${esc(E.advogado || '')}"></div><div class="fld"><label>OAB</label><input name="oab" value="${esc(oabFmt(E.oab))}"></div>
      <div class="fld check full"><label class="switch"><input type="checkbox" name="anexo" checked><span></span>Anexar cópia das notas fiscais e comprovantes (busca os arquivos no Drive)</label></div>
      <div class="fld check full"><label class="switch"><input type="checkbox" name="obr" checked><span></span>Incluir a lista de obrigações contratuais</label></div></form>`,
      foot: `<span class="sp"></span><button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="rcOk">${icon('printer')} Gerar relatório</button>` });
    $('#rcOk', m).onclick = async () => {
      const f = $('#rcf', m), o = { parecer: f.par.value.trim(), resp: f.resp.value.trim(), oab: f.oab.value.trim(), anexo: f.anexo.checked, obr: f.obr.checked };
      const b = $('#rcOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Montando…';
      try { await Superv.relatorio(e, c, o, t => b.innerHTML = icon('sync', 'spin') + ' ' + esc(t)); UI.closeModal(); }
      catch (err) { UI.toast(err.message, 'bad', 7000); b.disabled = false; b.innerHTML = icon('printer') + ' Gerar relatório'; }
    };
  },
  async copias(l, prog) {
    const out = [], cache = {};
    for (const [i, r] of l.entries()) {
      prog && prog(`Preparando cópia ${i + 1} de ${l.length}…`);
      const it = { r, imgs: [], erro: '' };
      try {
        if (!r.fileId) throw new Error('sem arquivo no Drive');
        const f = cache[r.fileId] = cache[r.fileId] || await apiT('baixar', { fileId: r.fileId }, 120000), mime = f.mime || r.mime || '';
        if (/image\//.test(mime)) it.imgs.push(`data:${mime};base64,${f.base64}`);
        else if (/pdf/.test(mime) || /\.pdf$/i.test(r.arquivo || '')) {
          if (!f.pdf) { const pdfjs = await PdfLeve.carregar(); f.pdf = await pdfjs.getDocument({ data: Uint8Array.from(atob(f.base64), ch => ch.charCodeAt(0)) }).promise; }
          const ini = Math.max(1, r.paginaInicial || 1), fim = Math.min(f.pdf.numPages, r.paginaFinal || (r.paginaInicial ? r.paginaInicial : Math.min(3, f.pdf.numPages)));
          for (let p = ini; p <= Math.min(fim, ini + 3); p++) it.imgs.push('data:image/jpeg;base64,' + await PdfLeve.render(f.pdf, p));
          if (r.paginaInicial) it.pags = `pág. ${ini}${fim > ini ? '–' + fim : ''} de ${r.arquivo || 'arquivo'}`;
        } else if (/xml/.test(mime) || /\.xml$/i.test(r.arquivo || '')) it.xml = Superv.lerXML(decodeURIComponent(escape(atob(f.base64))));
      } catch (err) { it.erro = err.message; }
      out.push(it);
    }
    return out;
  },
  async relatorio(e, c, o, prog) {
    const E = escritorio(), rel = coll => DB.where(coll, r => r.empresaId === e.id && r.contrato === c.codigo);
    const ac = rel('achados'), ob = rel('obrigacoes'), mo = rel('maoDeObra'), dc = rel('documentos'), sv = Superv.lista(e, c), T = Superv.totais(sv);
    const v = x => x === null || x === undefined || x === '' ? '—' : isGap(x) ? '<i class="gap">não identificado</i>' : esc(x);
    const dt = (l, k) => `<div><dt>${l}</dt><dd>${k}</dd></div>`;
    const d = isISO(c.fim) ? daysUntil(c.fim) : null;
    const copias = o.anexo && sv.length ? await Superv.copias(sv, prog) : [];
    prog && prog('Montando o relatório…');
    let n = 0; const H = t => `<h2><span>${++n}.</span> ${esc(t)}</h2>`;
    const tbl = (h, rows, cls = '') => `<table class="t ${cls}"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    const diag = Consult.diagArquivos(e, c, dc).replace(/<button[^>]*>.*?<\/button>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').trim();
    const porNat = {}; sv.forEach(r => { const k = (r.natureza || 'Outro'); porNat[k] = (porNat[k] || 0) + (num(r.valor) || 0); });
    const corpo = `
      <div class="capa"><div class="tipo">Relatório de auditoria contratual</div><h1>Contrato ${esc(c.numero && !isGap(c.numero) ? c.numero : c.codigo)}</h1>
        <p class="sub">${esc(c.tomador || '')}${c.unidade && !isGap(c.unidade) && !norm(c.tomador).includes(norm(c.unidade)) ? ' — ' + esc(c.unidade) : ''}</p>
        <p class="meta">Contratada: <b>${esc(e.razao || '')}</b>${e.cnpj ? ' · CNPJ ' + esc(fmtDoc(e.cnpj)) : ''}<br>Identificação interna: ${esc(c.codigo)} · Emitido em ${new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</p></div>
      <div class="kp"><div><b>${c.fim ? esc(fmtDate(c.fim)) : '—'}</b><span>fim da vigência${d !== null ? (d < 0 ? ` · expirada há ${-d} dias` : ` · ${d} dias restantes`) : ''}</span></div><div><b>${num(c.valorMensal) ? esc(fmtMoneyShort(c.valorMensal)) : '—'}</b><span>valor mensal</span></div><div><b>${ac.filter(achadoAberto).length}</b><span>achados em aberto</span></div><div><b>${esc(fmtMoneyShort(T.pedido) || 'R$ 0')}</b><span>custos supervenientes pedidos</span></div></div>
      ${H('Identificação do contrato')}<dl class="dl">${dt('Nº do contrato / processo', v(c.numero))}${dt('Tomador', v(c.tomador))}${dt('CNPJ do tomador', v(c.cnpjTomador && fmtDoc(c.cnpjTomador)))}${dt('Unidade / local', v(c.unidade))}${dt('Início', v(fmtDate(c.inicio)))}${dt('Fim da vigência', v(fmtDate(c.fim)))}${dt('Prazo / prorrogação', v(c.prazo))}${dt('Valor mensal', v(fmtMoney(c.valorMensal)))}${dt('Valor anual estimado', v(fmtMoney(c.valorAnual)))}${dt('Reajuste', v(c.reajuste))}${dt('Convenção coletiva', v(c.cct))}${dt('Fiscal / gestor', v(c.fiscal))}</dl>
      ${c.objeto && !isGap(c.objeto) ? `<p><b>Objeto.</b> ${esc(c.objeto)}</p>` : ''}${c.aditivos && !isGap(c.aditivos) ? `<p><b>Aditivos e alterações.</b> ${esc(c.aditivos)}</p>` : ''}
      ${H('Documentação analisada')}${dc.length ? tbl(['Documento', 'Conteúdo', 'Arquivo'], dc.map(x => [esc(x.tipo || 'Documento') + (x.numero ? ' ' + esc(x.numero) : ''), esc((x.pecas || []).map(p => p.tipo + (p.paginaInicial ? ` (p. ${p.paginaInicial}${p.paginaFinal ? '–' + p.paginaFinal : ''})` : '')).join(' · ') || '—'), (x.link ? `<a href="${esc(x.link)}">${esc(x.arquivo || 'Drive')}</a>` : esc(x.arquivo || '—') + ' <i class="gap">(sem arquivo no Drive)</i>')])) : '<p class="muted">Nenhum documento registrado.</p>'}
      <p class="nota">${esc(diag)}</p>
      ${mo.length ? H('Mão de obra contratada') + tbl(['Posto', 'Qtd.', 'Salário', 'Custo previsto'], mo.map(x => [esc(x.posto || ''), esc(x.qtdContratada ?? ''), esc(fmtMoney(x.salario) || '—'), esc(fmtMoney(x.custoPrevisto) || '—')]), 'num') : ''}
      ${H('Achados e plano de ação')}${ac.length ? tbl(['Código', 'Achado', 'Risco', 'Recomendação', 'Situação'], ac.sort((a, b) => Achados.peso(b) - Achados.peso(a)).map(x => [esc(x.codigo || ''), esc(x.achado || ''), `<b class="rk ${norm(x.risco)}">${esc(x.risco || '')}</b>`, esc(x.recomendacao || '—'), esc(x.status || '') + (x.evidenciaConclusao ? `<br><small>${esc(x.evidenciaConclusao)}</small>` : '')])) : '<p class="muted">Nenhum achado registrado.</p>'}
      ${o.obr && ob.length ? H('Obrigações contratuais') + tbl(['Cláusula', 'Obrigação', 'Situação'], ob.map(x => [esc(x.clausula || ''), esc(x.obrigacao || ''), esc(x.status || '—')])) : ''}
      ${H('Custos supervenientes (reembolso, reequilíbrio e repactuação)')}
      ${sv.length ? `<p>Foram apresentados <b>${sv.length}</b> documento(s) de comprovação de gastos, totalizando <b>${esc(fmtMoney(T.pedido))}</b>: em análise ${esc(fmtMoney(T.analise))}, deferido ${esc(fmtMoney(T.deferido))}, pago ${esc(fmtMoney(T.pago))}.</p>
        ${tbl(['Natureza', 'Documentos', 'Valor'], Object.entries(porNat).map(([k, x]) => [esc(k), String(sv.filter(r => (r.natureza || 'Outro') === k).length), esc(fmtMoney(x))]), 'num')}
        ${tbl(['#', 'Data', 'Documento', 'Emitente', 'Anotação / justificativa', 'Valor', 'Situação', 'Conferência'], sv.map((r, i) => { const al = Superv.alertas(r, c, e); return [`${i + 1}`, esc(fmtDate(r.dataEmissao) || '—'), `${esc(r.tipoDoc || '')} ${esc(r.numero || '')}`, `${esc(r.emitente || '—')}${r.cnpjEmitente ? `<br><small>${esc(fmtDoc(r.cnpjEmitente))}</small>` : ''}`, `${esc([r.anotacao, r.descricao].filter(Boolean).join(' · ') || '—')}${r.justificativa ? `<br><small><i>${esc(r.justificativa)}</i></small>` : ''}`, `<span class="nw">${esc(fmtMoney(r.valor) || '—')}</span>${num(r.valorDeferido) ? `<br><small>deferido ${esc(fmtMoney(r.valorDeferido))}</small>` : ''}`, esc(r.status || 'Em análise') + (r.protocolo ? `<br><small>${esc(r.protocolo)}</small>` : ''), al.length ? `<span class="al">${al.map(esc).join('; ')}</span>` : '<span class="ok">sem apontamentos</span>']; }))}` : '<p class="muted">Nenhum custo superveniente registrado para este contrato.</p>'}
      ${o.parecer ? H('Parecer') + `<div class="parecer">${esc(o.parecer).replace(/\n/g, '<br>')}</div>` : ''}
      <div class="assin1"><span></span><b>${esc(o.resp || '')}</b>${esc(o.oab || '')}<br>${esc(nomeMarca())} — ${esc(BRAND.caption)}</div>
      ${copias.length ? `<section class="anexos"><h2 class="ax">Anexo — cópia dos comprovantes</h2>${copias.map((x, i) => `<figure class="cp"><figcaption>Comprovante ${i + 1} — ${esc(x.r.tipoDoc || '')} ${esc(x.r.numero || '')} · ${esc(x.r.emitente || '')} · ${esc(fmtMoney(x.r.valor) || '')} · ${esc(fmtDate(x.r.dataEmissao) || '')}${x.pags ? ` <i>(${esc(x.pags)})</i>` : ''}${x.erro ? ` <i>(${esc(x.erro)})</i>` : ''}</figcaption>${x.imgs.map(s => `<img src="${s}" alt="">`).join('')}${x.xml ? Superv.danfe(x.xml) : ''}${!x.imgs.length && !x.xml ? `<p class="muted">Cópia indisponível${x.r.link ? ` — <a href="${esc(x.r.link)}">abrir no Drive</a>` : ''}.</p>` : ''}</figure>`).join('')}</section>` : ''}`;
    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Auditoria — ${esc(c.codigo)}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
      <style>${Superv.CSS}@page{@bottom-left{content:"${nomeMarca().replace(/["\\]/g, '')} — ${BRAND.caption} · Relatório de auditoria do contrato ${String(c.codigo).replace(/["\\]/g, '')}";font:7pt Manrope,Arial,sans-serif;color:#8a8e98}}</style></head><body>
      <table class="pg"><thead><tr><td><div class="tb"><img src="${new URL(BRAND.logoDark, location.href)}" alt=""><div><div class="n">${esc(nomeMarca().toUpperCase())}</div><div class="l">${esc(BRAND.caption)}</div></div></div></td></tr></thead><tbody><tr><td>${corpo}</td></tr></tbody></table></body></html>`;
    Report.mostrar(html, 'Relatório de auditoria — ' + c.codigo, `Auditoria_${String(c.codigo).replace(/[^\w-]+/g, '_')}_${todayISO()}.html`);
  },
  danfe(x) {
    return `<div class="danfe"><div class="dh"><b>NF-e nº ${esc(x.numero)}${x.serie ? ' · série ' + esc(x.serie) : ''}</b><span>Emissão ${esc(fmtDate(x.dataEmissao) || '')}</span></div>
      <p><b>Emitente:</b> ${esc(x.emitente)} — ${esc(fmtDoc(x.cnpjEmitente))}<br><b>Destinatário:</b> ${esc(x.destinatario)} — ${esc(fmtDoc(x.cnpjDestinatario))}${x.chaveAcesso ? `<br><b>Chave de acesso:</b> <span class="mono">${esc(x.chaveAcesso.replace(/(\d{4})/g, '$1 ').trim())}</span>` : ''}</p>

      <p class="r"><b>Valor total da nota: ${esc(fmtMoney(x.valorTotal))}</b></p><p class="muted small">Representação simplificada do XML da NF-e, para conferência — não substitui o DANFE.</p></div>`;
  },
  CSS: `@page{size:A4;margin:12mm 14mm 16mm;@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Manrope,Arial,sans-serif;color:#8a8e98}}
  *{box-sizing:border-box}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{margin:0;font:9pt/1.5 Manrope,'Helvetica Neue',Arial,sans-serif;color:#1d2433}
  table.pg{width:100%;border-collapse:collapse}table.pg>thead td{padding:0 0 5mm}
  .tb{display:flex;flex-direction:column;align-items:center;text-align:center;gap:1.5mm;border-bottom:1.2pt solid #b08a4e;padding-bottom:3mm}.tb img{width:13mm}.tb .n{font:600 14pt/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.2em;color:#121c33}.tb .l{font:600 6pt Manrope,Arial,sans-serif;letter-spacing:.32em;text-transform:uppercase;color:#a07c43;margin-top:1.2mm}
  .capa{margin:5mm 0 5mm;text-align:center}.capa .tipo{font:700 7pt Manrope,Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#a07c43}.capa h1{font:600 22pt/1.1 'Cormorant Garamond',Georgia,serif;color:#121c33;margin:1.5mm 0}.capa .sub{font-size:11pt;margin:0 0 2mm;color:#121c33}.capa .meta{font-size:8.5pt;color:#5d6270;margin:0}
  .kp{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-bottom:4mm}.kp div{border:1px solid #e7e0d2;border-left:2.5pt solid #b08a4e;border-radius:1.6mm;padding:2.4mm 3mm;background:#fcfaf5}.kp b{display:block;font:600 14pt/1.1 'Cormorant Garamond',Georgia,serif;color:#121c33}.kp span{font-size:7.4pt;color:#6b6f7b}
  h2{font:600 13pt 'Cormorant Garamond',Georgia,serif;color:#121c33;border-bottom:.6pt solid #d9c49a;padding-bottom:1.2mm;margin:6mm 0 2.5mm;page-break-after:avoid}h2 span{color:#b08a4e;margin-right:1.5mm}
  .dl{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm 5mm;margin:0 0 3mm}.dl dt{font-size:7pt;letter-spacing:.06em;text-transform:uppercase;color:#8a8e98}.dl dd{margin:0;font-weight:500}
  .t{width:100%;border-collapse:collapse;margin:1.5mm 0 3mm;font-size:8pt}.t th{background:#121c33;color:#fff;text-align:left;font-weight:600;padding:1.6mm 2mm;font-size:7pt;letter-spacing:.04em;text-transform:uppercase}.t td{border-bottom:.5pt solid #ece6da;padding:1.5mm 2mm;vertical-align:top}.t tr{page-break-inside:avoid}.t small{color:#6b6f7b}.t.num td:not(:first-child){text-align:right}.nw{white-space:nowrap}
  .gap{color:#9a6b1e}.muted{color:#6b6f7b}.nota{font-size:8pt;color:#5d6270;background:#faf7f0;border-left:2pt solid #b08a4e;padding:2mm 3mm}.al{color:#a8461e;font-size:7.5pt}.ok{color:#1d7a63;font-size:7.5pt}.rk.alto,.rk.critico{color:#b4233c}.rk.medio{color:#a86a12}
  .parecer{border-left:2.5pt solid #b08a4e;background:#faf7f0;padding:3mm 4mm}.assin1{width:85mm;margin:14mm auto 0;text-align:center;font-size:8.5pt;page-break-inside:avoid}.assin1 span{display:block;border-top:.8pt solid #1d2433;margin-bottom:1.5mm}.assin1 b{display:block}
  .anexos{page-break-before:always}h2.ax{margin-top:0}.cp{margin:0 0 6mm;page-break-inside:avoid}.cp figcaption{font-weight:600;color:#121c33;margin-bottom:2mm;font-size:8.5pt}.cp img{display:block;max-width:100%;max-height:235mm;margin:0 auto 3mm;border:.5pt solid #ddd}
  .danfe{border:.8pt solid #121c33;padding:3mm;border-radius:1mm}.danfe .dh{display:flex;justify-content:space-between;border-bottom:.6pt solid #ccc;padding-bottom:1.5mm;margin-bottom:2mm}.danfe .r{text-align:right}.mono{font-family:monospace}
  @media screen{body{background:#e9e6df;padding:8mm 0}table.pg{background:#fff;max-width:210mm;margin:0 auto;box-shadow:0 2px 16px rgba(0,0,0,.09)}table.pg td{padding-left:14mm;padding-right:14mm}table.pg>thead td{padding-top:12mm}table.pg>tbody td{padding-bottom:16mm}}`
};
/* =====================================================================
   FOLHA DE PAGAMENTO (DP) — lê o "Relatório da Folha de Pagamento" do
   Departamento Pessoal e preenche os campos que a auditoria já tem:
   Mão de obra (alocados × contratados, custo da folha) e Obrigações
   (execução com os postos e pagamento dos salários).
   ===================================================================== */
const FolhaDP = {
  MESES: ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],

  /** a planilha é um relatório de folha? (cabeçalho com DEPARTAMENTO + VALOR LÍQUIDO) */
  reconhece(book) {
    return Object.values(book).some(rows => FolhaDP.cabecalho(rows) >= 0);
  },
  cabecalho(rows) {
    for (let i = 0; i < Math.min(20, rows.length); i++) {
      const h = Array.from(rows[i] || [], norm);
      if (h.some(c => c.startsWith('departamento')) && h.some(c => c.includes('liquido'))) return i;
    }
    return -1;
  },

  /** "006/2025", "013_2025", "04014001-24", "4801.4032.2025", 310140082025 → "6/2025" etc. */
  chave(s) {
    s = String(s ?? '').trim(); if (!s || s === '-') return null;
    let m = s.match(/^(.*\d)\s*[\/_.\-]\s*(\d{4}|\d{2})$/);
    if (m) { const b = onlyDigits(m[1]).replace(/^0+/, ''); if (b) return b + '/' + (m[2].length === 2 ? '20' + m[2] : m[2]); }
    const d = onlyDigits(s); m = d.match(/^(\d+?)(20\d\d)$/);
    if (m && d.length >= 6) return m[1].replace(/^0+/, '') + '/' + m[2];
    return null;
  },
  /** chaves de um contrato do app (campo nº contrato/processo pode trazer mais de um número) */
  chavesContrato(c) {
    const out = new Set();
    String(c.numero || '').split(/[,;|\s]+(?:e\s+)?|\s+[–-]\s+/).forEach(t => { const k = FolhaDP.chave(t.replace(/^n[ºo°.]*/i, '')); k && out.add(k); });
    (String(c.numero || '').match(/\d[\d.]*\s*[\/_\-]\s*\d{2,4}/g) || []).forEach(t => { const k = FolhaDP.chave(t); k && out.add(k); });
    return out;
  },
  codDep: d => (String(d || '').match(/^\s*0*(\d+(?:\.\d+)?)/) || [])[1] || null,

  /** competência pela aba: "SETEMBRO_2026", "13º SALÁRIO_1º PARCELA" (+ título "… - 09.2026") */
  competencia(nome, rows) {
    const n = norm(nome), topo = rows.slice(0, 8).flat().filter(x => typeof x === 'string').join(' ');
    const ano = (n.match(/20\d\d/) || topo.match(/20\d\d/) || [new Date().getFullYear()])[0];
    if (/13/.test(n) && /salario|parcela/.test(n)) { const p = /2\s*[ºoa°]?\s*parcela/.test(n) ? 2 : 1; return { comp: `${ano}-${p === 2 ? '12' : '11'}`, decimo: p }; }
    const mi = FolhaDP.MESES.findIndex(m => n.includes(m));
    if (mi >= 0) return { comp: `${ano}-${String(mi + 1).padStart(2, '0')}` };
    const t = topo.match(/(\d{2})[.\/](20\d\d)/); if (t) return { comp: `${t[2]}-${t[1]}` };
    return null;
  },

  /** lê todas as abas mensais → linhas { aba, comp, decimo, contrato, esfera, dep, cod, cct, colab, bruto, liquido, envio, aprovacao, previsao, pago, saldo } */
  ler(book) {
    const linhas = [];
    for (const [nome, rows] of Object.entries(book)) {
      if (/consolidado/.test(norm(nome))) continue;
      const hi = FolhaDP.cabecalho(rows); if (hi < 0) continue;
      const cp = FolhaDP.competencia(nome, rows); if (!cp) continue;
      const h = Array.from(rows[hi] || [], norm), col = f => h.findIndex(f);
      const C = {
        contrato: col(c => c.includes('contrato')), esfera: col(c => c.startsWith('esfera')), dep: col(c => c.startsWith('departamento')), cct: col(c => c === 'cct'),
        colab: col(c => c.includes('colaborador')), bruto: col(c => c.includes('bruto')), liquido: col(c => c.includes('liquido')),
        envio: col(c => c.includes('envio')), aprovacao: col(c => c.includes('aprovacao')), previsao: col(c => c.includes('previsao')),
        pago: col(c => c.includes('pgto realizado') || c.includes('pagamento realizado')), saldo: col(c => c.includes('saldo'))
      };
      const g = (r, k) => C[k] >= 0 ? r[C[k]] : undefined;
      for (const r of rows.slice(hi + 1)) {
        const dep = String(g(r, 'dep') ?? '').trim();
        if (!dep || /^total/i.test(dep) || /^total/i.test(String(g(r, 'contrato') ?? ''))) continue;
        const v = k => { const x = num(g(r, k)); return x === null ? null : x; };
        const dt = k => { const x = g(r, k); return x === undefined || x === null || x === '' ? '' : parseDate(x) || ''; };
        const l = { aba: nome, comp: cp.comp, decimo: cp.decimo || 0, contrato: g(r, 'contrato'), chave: FolhaDP.chave(g(r, 'contrato')), esfera: String(g(r, 'esfera') ?? '').trim(), dep, cod: FolhaDP.codDep(dep), cct: g(r, 'cct'), colab: v('colab'), bruto: v('bruto'), liquido: v('liquido'), envio: dt('envio'), aprovacao: dt('aprovacao'), previsao: dt('previsao'), pago: v('pago'), saldo: v('saldo') };
        if (!(l.liquido || l.bruto || l.colab || l.pago)) continue; // linha zerada
        if (l.decimo && (l.envio || l.aprovacao)) l.comp = (l.envio || l.aprovacao).slice(0, 7); // 13º: mês em que foi processado
        linhas.push(l);
      }
    }
    // abas antigas não trazem o nº do contrato: usa o código do departamento das abas que trazem
    const porCod = {};
    linhas.forEach(l => { if (l.chave && l.cod && !porCod[l.cod]) porCod[l.cod] = l.chave; });
    linhas.forEach(l => { if (!l.chave && l.cod && porCod[l.cod]) l.chave = porCod[l.cod]; });
    return linhas;
  },

  idDe(...p) { let h = 0; const s = p.join('|'); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'fdp' + (h >>> 0).toString(36) + s.length.toString(36); },

  /** 5º dia útil (segunda a sábado, sem feriados) do mês seguinte à competência — CLT art. 459, § 1º */
  limitePgto(comp) {
    const [y, m] = comp.split('-').map(Number); const d = new Date(y, m, 1, 12); let n = 0;
    for (;;) { if (d.getDay() !== 0 && ++n === 5) break; d.setDate(d.getDate() + 1); }
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },

  /** linhas da folha de um contrato → { meses (folha mensal por competência), decimo } */
  resumir(ls) {
    const M = {}, D = [];
    ls.forEach(l => {
      if (l.decimo) { D.push(l); return; }
      const x = M[l.comp] = M[l.comp] || { comp: l.comp, colab: 0, temColab: false, bruto: 0, temBruto: true, liq: 0, pago: 0, saldo: 0, data: '', envio: '', aprovacao: '', cct: '', abas: new Set(), deps: new Set() };
      if (l.colab !== null) { x.colab += l.colab; x.temColab = true; }
      if (l.bruto === null) x.temBruto = false; else x.bruto += l.bruto;
      x.liq += l.liquido || 0; x.pago += l.pago || 0;
      x.saldo += l.saldo !== null ? l.saldo : Math.max(0, (l.liquido || 0) - (l.pago || 0));
      const d = l.previsao || l.aprovacao || ''; if (d > x.data) x.data = d;
      if (l.envio > x.envio) x.envio = l.envio; if (l.aprovacao > x.aprovacao) x.aprovacao = l.aprovacao;
      if (l.cct && l.cct !== '-' && !x.cct) x.cct = String(l.cct);
      x.abas.add(l.aba); x.deps.add(l.dep);
    });
    const meses = Object.values(M).sort((a, b) => a.comp.localeCompare(b.comp));
    meses.forEach(x => { if (!x.temBruto) x.bruto = null; x.limite = FolhaDP.limitePgto(x.comp); x.atraso = !!x.data && x.data > x.limite; });
    return { meses, decimo: D };
  },

  /** registros de Mão de obra (um por competência) e atualização das Obrigações do contrato */
  preencher(e, c, ls) {
    const { meses, decimo } = FolhaDP.resumir(ls);
    const postos = DB.where('maoDeObra', r => r.empresaId === e.id && r.contrato === c.codigo && r.origem !== 'folhaDP');
    const qtd = postos.reduce((s, r) => s + (num(r.qtdContratada) || 0), 0), prev = postos.reduce((s, r) => s + (num(r.salario) || 0) * (num(r.qtdContratada) || 0), 0); // salários-base previstos × postos
    const mo = meses.map(x => {
      const div = [];
      if (qtd && x.temColab && x.colab < qtd) div.push(`${fmtNum(qtd - x.colab)} posto(s) sem empregado na folha (${fmtNum(x.colab)} de ${fmtNum(qtd)})`);
      if (qtd && x.temColab && x.colab > qtd) div.push(`${fmtNum(x.colab - qtd)} empregado(s) além dos postos contratados`);
      if (x.saldo > 0) div.push('saldo de salários a pagar ' + fmtMoney(x.saldo));
      if (x.atraso) div.push(`pagamento após o 5º dia útil (${fmtDate(x.data)}; limite ${fmtDate(x.limite)})`);
      const id = FolhaDP.idDe(e.id, 'mo', c.codigo, x.comp);
      return BenefDP.compor({ ...(DB.get('maoDeObra', id) || {}),
        id, empresaId: e.id, contrato: c.codigo, competencia: x.comp, origem: 'folhaDP',
        posto: BenefDP.POSTO, deps: [...new Set(ls.filter(l => l.comp === x.comp && l.cod).map(l => l.cod))], cct: x.cct ? 'CCT ' + x.cct : '',
        qtdContratada: qtd || null, qtdAlocada: x.temColab ? x.colab : null, custoApurado: x.bruto, bruto: x.bruto, liquido: +x.liq.toFixed(2), custoPrevisto: prev || null,
        divFolha: div.join('; '),
        evFolha: `Relatório da Folha de Pagamento (DP), aba ${[...x.abas].join(', ')} — ${[...x.deps].join(', ')}: líquido ${fmtMoney(x.liq)}, pago ${fmtMoney(x.pago)}${x.envio ? ', enviada à controladoria em ' + fmtDate(x.envio) : ''}${x.aprovacao ? ', aprovada em ' + fmtDate(x.aprovacao) : ''}${x.bruto === null ? ' (o relatório deste mês não traz o valor bruto)' : ''}${prev ? `. Custo previsto = salários-base dos postos contratados (${fmtMoney(prev)})` : ''}`
      });
    });
    // ---------- Obrigações ----------
    const obs = DB.where('obrigacoes', r => r.empresaId === e.id && r.contrato === c.codigo);
    const periodo = meses.length ? `${fmtComp(meses[0].comp)} a ${fmtComp(meses[meses.length - 1].comp)}` : '';
    const ult = [...meses].reverse().find(x => x.temColab);
    const marca = '[Folha DP]';
    const juntar = (antigo, novo) => { const a = String(antigo || '').split('\n').filter(t => !t.startsWith(marca)).join('\n').trim(); return (/n[aã]o verificad|n[aã]o apresentad/i.test(a) || !a ? '' : a + '\n') + marca + ' ' + novo; };
    const upd = [];
    // execução com os postos contratados
    const exec = obs.filter(r => r.grupo === 'Mão de obra' || /dedica[cç][aã]o exclusiva|postos|aloca[cç]|efetivo/i.test(r.obrigacao || ''));
    if (ult && exec.length) {
      const oc = qtd ? ult.colab / qtd : null;
      const st = oc === null ? null : oc >= 0.95 ? 'Cumprido' : oc >= 0.5 ? 'Parcialmente cumprido' : 'Não cumprido';
      const serie = meses.filter(x => x.temColab).map(x => `${fmtComp(x.comp)}: ${fmtNum(x.colab)}`).join(' · ');
      exec.forEach(r => upd.push({ ...r,
        verificado: juntar(r.verificado, `Colaboradores na folha de pagamento por competência (${periodo}): ${serie}.${qtd ? ` Postos contratados: ${fmtNum(qtd)}.` : ' Postos contratados não cadastrados na aba Mão de obra.'}`),
        qtdPrevista: qtd ? String(qtd) : r.qtdPrevista, qtdRealizada: `${fmtNum(ult.colab)} (${fmtComp(ult.comp)})`,
        ...(st ? { status: st, desvio: ult.colab < qtd ? `${fmtNum(qtd - ult.colab)} posto(s) sem empregado na folha em ${fmtComp(ult.comp)}` : '', impacto: st === 'Cumprido' ? r.impacto : (oc < 0.8 ? 'Alto' : 'Médio') } : {}),
        evidencia: r.evidencia || 'Relatório da Folha de Pagamento (DP)'
      }));
    }
    // pagamento dos salários
    if (meses.length) {
      const liq = meses.reduce((s, x) => s + x.liq, 0), pago = meses.reduce((s, x) => s + x.pago, 0), sald = meses.filter(x => x.saldo > 0), atr = meses.filter(x => x.atraso);
      const st = sald.length ? 'Não cumprido' : atr.length ? 'Parcialmente cumprido' : 'Cumprido';
      const desvio = [sald.length && 'saldo a pagar: ' + sald.map(x => `${fmtComp(x.comp)} ${fmtMoney(x.saldo)}`).join(', '), atr.length && 'pago após o 5º dia útil: ' + atr.map(x => `${fmtComp(x.comp)} (${fmtDate(x.data)})`).join(', ')].filter(Boolean).join('; ');
      let ver = `Folha líquida ${periodo}: ${fmtMoney(liq)}; pago ${fmtMoney(pago)}.${decimo.length ? ` 13º salário: ${decimo.map(l => `${l.decimo}ª parcela ${fmtMoney(l.liquido || l.bruto || 0)}${l.saldo ? ' (saldo ' + fmtMoney(l.saldo) + ')' : ''}`).join(', ')}.` : ''} ${meses.some(x => x.data) ? ` Datas de pagamento/aprovação: ${meses.filter(x => x.data).map(x => `${fmtComp(x.comp)} ${fmtDate(x.data)}`).join(' · ')}.` : ''}`;
      ver = ver.replace(/\s+/g, ' ').trim();
      const sal = obs.filter(r => /sal[aá]ri|remunera[cç]|folha de pagamento/i.test(r.obrigacao || ''));
      const base = { verificado: ver, qtdRealizada: `${meses.length} competência(s)`, status: st, desvio, impacto: sald.length ? 'Alto' : atr.length ? 'Médio' : 'Baixo', valorPrevisto: +liq.toFixed(2), valorRealizado: +pago.toFixed(2) };
      if (sal.length) sal.forEach(r => upd.push({ ...r, ...base, verificado: juntar(r.verificado, ver) }));
      else upd.push({ id: FolhaDP.idDe(e.id, 'ob', c.codigo), empresaId: e.id, contrato: c.codigo, clausula: 'CLT, art. 459, § 1º', grupo: 'Trabalhista', obrigacao: 'Pagar os salários dos empregados alocados no contrato até o 5º dia útil do mês seguinte', frequencia: 'Mensal', qtdPrevista: `${meses.length} competência(s)`, unidade: 'folha', responsavel: 'Contratada', evidencia: 'Relatório da Folha de Pagamento (DP), comprovantes de crédito', origem: 'folhaDP', ...base, verificado: marca + ' ' + ver });
    }
    return { mo, ob: upd.map(r => derive('obrigacoes', r)), meses };
  },

  async importar(e, book, file) {
    e = DB.get('empresas', e.id) || e; // pode ter mudado na planilha anterior (vínculos do DP)
    const linhas = FolhaDP.ler(book);
    if (!linhas.length) { UI.toast('Reconheci o relatório de folha, mas não encontrei linhas com valores.', 'bad', 6000); return; }
    const contratos = empRecs('contratos', e.id), mapa = {};
    contratos.forEach(c => FolhaDP.chavesContrato(c).forEach(k => { (mapa[k] = mapa[k] || []).push(c); }));
    const grupos = {};
    linhas.forEach(l => {
      const k = l.cod || l.dep; const g = grupos[k] = grupos[k] || { k, dep: l.dep, esfera: l.esfera, chave: l.chave, numero: l.contrato, linhas: [] };
      g.linhas.push(l); if (!g.chave && l.chave) g.chave = l.chave; if ((!g.numero || g.numero === '-') && l.contrato) g.numero = l.contrato; if (!g.esfera && l.esfera) g.esfera = l.esfera;
    });
    const G = Object.values(grupos).sort((a, b) => (+a.k || 0) - (+b.k || 0));
    G.forEach(g => { const cs = g.chave ? mapa[g.chave] || [] : []; g.auto = cs.length === 1 ? cs[0].id : ''; });
    const comps = [...new Set(linhas.filter(l => !l.decimo).map(l => l.comp))].sort();
    const ok = G.filter(g => g.auto), sem = G.filter(g => !g.auto);
    const opts = sel => `<option value="">— não lançar —</option>${contratos.slice().sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt', { numeric: true })).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.codigo)}${c.numero ? ' · nº ' + esc(c.numero) : ''} — ${esc(c.unidade || c.tomador || '')}</option>`).join('')}`;
    const ult = g => g.linhas.filter(l => !l.decimo).sort((a, b) => b.comp.localeCompare(a.comp))[0] || g.linhas[0];
    const linha = g => { const u = ult(g); return `<tr><td><b>${esc(g.dep)}</b><small class="muted" style="display:block">${esc(g.esfera || '')}${g.numero && g.numero !== '-' ? ' · contrato ' + esc(g.numero) : ''}</small></td><td class="r">${u.colab !== null ? fmtNum(u.colab) : '—'}</td><td class="r">${u.liquido !== null ? fmtMoney(u.liquido) : '—'}</td><td><select data-fdp="${esc(g.k)}">${opts(g.auto)}</select></td></tr>`; };
    const tab = list => `<div class="table-wrap"><table class="dt"><thead><tr><th>Departamento (planilha)</th><th class="r">Colab. (últ.)</th><th class="r">Líquido (últ.)</th><th>Contrato no app</th></tr></thead><tbody>${list.map(linha).join('')}</tbody></table></div>`;
    const m = UI.modal({
      title: 'Folha de pagamento (DP)', sub: esc(file.name), wide: true,
      body: `<p class="muted">Competências: <b>${comps.map(fmtComp).join(', ')}</b>. Cada departamento foi ligado ao contrato pelo <b>nº do contrato</b> (confira e ajuste se preciso). Em cada contrato serão preenchidos:</p>
        <ul class="muted small" style="margin:0 0 10px 18px"><li><b>Mão de obra</b> — uma linha por competência: qtd. alocada (colaboradores na folha) × qtd. contratada (soma dos postos), custo apurado (folha bruta) × custo previsto, CCT, divergências (postos vagos, saldo a pagar, pagamento após o 5º dia útil) e evidência.</li>
        <li><b>Obrigações</b> — a obrigação de execução com os postos recebe o que foi verificado, a quantidade realizada e o status; a de pagamento dos salários recebe valores previsto (líquido) e realizado (pago), desvios e status (é criada se não existir).</li></ul>
        <p class="muted small">Importar de novo atualiza as mesmas linhas, sem duplicar.</p>
        <h4 class="sec">Ligados a contratos do app <span class="count">${ok.length}</span></h4>${ok.length ? tab(ok) : '<p class="muted small">Nenhum departamento corresponde ao nº de um contrato cadastrado nesta empresa.</p>'}
        <details ${ok.length ? '' : 'open'}><summary class="sec">Sem contrato correspondente no app <span class="count">${sem.length}</span> <small class="muted">— contratos não cadastrados, feristas, administrativo…</small></summary>${sem.length ? tab(sem) : ''}</details>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="fdpOk">${icon('upload')} Preencher</button>`
    });
    const conta = () => { const n = new Set($$('[data-fdp]', m).map(s => s.value).filter(Boolean)).size; $('#fdpOk', m).innerHTML = `${icon('upload')} Preencher ${n} contrato(s)`; $('#fdpOk', m).disabled = !n; };
    $$('[data-fdp]', m).forEach(s => s.onchange = conta); conta();
    $('#fdpOk', m).onclick = async () => {
      const b = $('#fdpOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Preenchendo…';
      const porC = {};
      $$('[data-fdp]', m).forEach(s => { if (s.value && grupos[s.dataset.fdp]) (porC[s.value] = porC[s.value] || []).push(...grupos[s.dataset.fdp].linhas); });
      const MO = [], OB = [];
      for (const [cid, ls] of Object.entries(porC)) { const c = DB.get('contratos', cid); if (!c) continue; const r = FolhaDP.preencher(e, c, ls); MO.push(...r.mo); OB.push(...r.ob); }
      // lançamentos da versão anterior (financeiro e mão de obra por departamento) são substituídos
      const velhos = DB.where('financeiro', r => r.empresaId === e.id && r.origem === 'folhaDP').map(r => r.id); if (velhos.length) await DB.remove('financeiro', velhos);
      const novos = new Set(MO.map(r => r.id)), vm = DB.where('maoDeObra', r => r.empresaId === e.id && r.origem === 'folhaDP' && !novos.has(r.id) && !BenefDP.temBenef(r) && Object.keys(porC).some(id => DB.get('contratos', id)?.codigo === r.contrato)).map(r => r.id); if (vm.length) await DB.remove('maoDeObra', vm);
      const deps = { ...(e.dpDeps || {}) }; $$('[data-fdp]', m).forEach(s => { const g = grupos[s.dataset.fdp], c = s.value && DB.get('contratos', s.value); if (g && c && /^\d/.test(g.k)) deps[g.k] = c.codigo; });
      const nums = { ...(e.dpNums || {}) }; G.forEach(g => { if (/^\d/.test(g.k) && g.chave && g.numero && g.numero !== '-') nums[g.k] = String(g.numero); });
      await DB.save('empresas', { ...DB.get('empresas', e.id), dpDeps: deps, dpNums: nums });
      if (MO.length) await DB.save('maoDeObra', MO); if (OB.length) await DB.save('obrigacoes', OB);
      UI.closeModal(); UI.toast(`Folha aplicada em ${Object.keys(porC).length} contrato(s): ${MO.length} linhas de mão de obra e ${OB.length} obrigações preenchidas.`, 'ok', 6000); App.render();
    };
    return UI.aguardar(m);
  }
};
/* =====================================================================
   RELATÓRIOS DO DP — vale-alimentação, cesta básica, vale-transporte e
   férias. Preenchem os campos já existentes: Mão de obra (benefícios,
   encargos/provisões, benefícios comprovados, divergência, evidência)
   e Obrigações (benefícios e férias).
   ===================================================================== */
const BenefDP = {
  POSTO: 'Total do contrato — Departamento Pessoal (folha e benefícios)',
  NOME: { va: 'Vale-alimentação', cesta: 'Cesta básica', vt: 'Vale-transporte', ferias: 'Férias' },
  MESES: ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],

  temBenef: r => ['va', 'vt', 'cesta', 'ferias'].some(k => num(r[k]) !== null && r[k] !== undefined),

  /** monta os campos visíveis da linha de mão de obra a partir das partes (folha + benefícios) */
  compor(r) {
    const v = k => num(r[k]);
    const bs = ['va', 'cesta', 'vt'].filter(k => v(k) !== null);
    r.beneficios = bs.length ? +bs.reduce((s, k) => s + v(k), 0).toFixed(2) : null;
    r.encargos = v('ferias') !== null ? v('ferias') : null;
    const div = [r.divFolha], ev = [r.evFolha];
    const qa = v('qtdAlocada');
    if (v('vaQtd') !== null && qa) { if (v('vaQtd') < qa * 0.95) div.push(`${fmtNum(qa - v('vaQtd'))} empregado(s) da folha sem vale-alimentação (${fmtNum(v('vaQtd'))} de ${fmtNum(qa)})`); }
    if (r.va !== undefined && r.va !== null) ev.push(`Vale-alimentação: ${fmtMoney(r.va)}${v('vaQtd') !== null ? ` para ${fmtNum(v('vaQtd'))} empregado(s)` : ''}${r.vaDia ? ` (valor por dia: ${typeof r.vaDia === 'number' ? fmtMoney(r.vaDia) : r.vaDia})` : ''}`);
    if (r.cesta !== undefined && r.cesta !== null) ev.push(`Cesta básica: ${fmtMoney(r.cesta)}${v('cestaQtd') !== null ? ` para ${fmtNum(v('cestaQtd'))} empregado(s)` : ''}${r.cestaUnit ? ` (cesta ${fmtMoney(r.cestaUnit)})` : ''}`);
    if (r.vt !== undefined && r.vt !== null) ev.push(`Vale-transporte: recarga ${fmtMoney(r.vt)}${v('vtDevido') !== null ? `, devido ${fmtMoney(r.vtDevido)}` : ''}`);
    if (r.ferias !== undefined && r.ferias !== null) ev.push(!num(r.ferias) ? 'Férias: nenhuma paga no mês' : `Férias pagas: ${fmtMoney(r.ferias)}${v('feriasQtd') ? ` para ${fmtNum(v('feriasQtd'))} empregado(s)` : ''}`);
    r.divergencia = div.filter(Boolean).join('; ');
    r.evidencia = ev.filter(Boolean).join(' | ');
    if (bs.length) r.benefComprovados = r.divergencia.includes('sem vale-alimentação') ? 'Parcial' : 'Sim';
    // "Custo total apurado" = folha bruta do relatório da folha (derive() somaria benefícios e férias quando o bruto falta)
    const bruto = r.bruto !== undefined ? num(r.bruto) : (!r.evFolha || /não traz o valor bruto/.test(r.evFolha) ? null : num(r.custoApurado));
    r.bruto = bruto; r.custoApurado = null;
    derive('maoDeObra', r);
    r.custoApurado = bruto;
    r.diferenca = bruto !== null && num(r.custoPrevisto) !== null ? +(bruto - num(r.custoPrevisto)).toFixed(2) : null;
    return r;
  },

  /** que relatório é este? */
  tipo(book) {
    for (const [nome, rows] of Object.entries(book)) {
      if (/^planilha\s*\d/.test(norm(nome))) continue;
      const topo = rows.slice(0, 12).map(r => Array.from(r || [], norm));
      const tit = topo.flat().join(' ');
      for (const h of topo) {
        if (!h.some(c => c.startsWith('departamento'))) continue;
        if (h.some(c => c.includes('recarga')) && h.some(c => c.includes('valor devido'))) return 'vt';
        if (h.some(c => c.includes('qtd ativos')) || /ticket alimenta|vale.alimenta/.test(tit)) return 'va';
        if (h.some(c => c.includes('valores da cesta') || c.includes('qtde ativos'))) return 'cesta';
        if (h.some(c => c === 'totais') || /ferias/.test(tit)) return 'ferias';
      }
      if (/relatorio.{0,4}ferias|ferias - /.test(tit) && !/consolidado/.test(norm(nome))) return 'ferias';
    }
    return null;
  },

  anoDe(book) {
    for (const rows of Object.values(book)) for (const r of rows.slice(0, 10)) for (const c of Array.from(r || [])) { const m = String(c ?? '').match(/\b(20\d\d)\b/); if (m) return m[1]; const n = String(c ?? '').match(/\b\d{2}\.(\d{2})\b/); if (n) return '20' + n[1]; }
    return String(new Date().getFullYear());
  },
  /** competência pelo nome da aba ou título: "VALORES |09.26", "1ª QUINZENA AGOSTO", "MARÇO" + "FÉRIAS 03.26" */
  comp(nome, rows, ano) {
    const n = norm(nome); let m = n.match(/(\d{1,2})\.(\d{2})\b/);
    if (m) return `20${m[2]}-${String(+m[1]).padStart(2, '0')}`;
    const mi = BenefDP.MESES.findIndex(x => n.includes(x));
    if (mi >= 0) { const t = rows.slice(0, 4).flat().map(x => String(x ?? '')).join(' ').match(/(\d{2})\.(\d{2})\b/); const a = t && +t[1] === mi + 1 ? '20' + t[2] : ano; return `${a}-${String(mi + 1).padStart(2, '0')}`; }
    return null;
  },

  ler(book, tipo) {
    const ano = BenefDP.anoDe(book), out = [];
    for (const [nome, rows] of Object.entries(book)) {
      if (/consolidado|^planilha/.test(norm(nome))) continue;
      const comp = BenefDP.comp(nome, rows, ano); if (!comp) continue;
      if (tipo === 'ferias') {
        for (const r of rows) {
          const a = Array.from(r || []); const j = a.findIndex(c => typeof c === 'string' && /^\s*0*\d+(\.\d+)?\s*-/.test(c)); if (j < 0 || j > 2) continue;
          const valor = num(a[j + 2]), qtd = num(a[j + 4]);
          out.push({ aba: nome, comp, dep: a[j].trim(), cod: FolhaDP.codDep(a[j]), valor: valor || 0, qtd: qtd || 0 });
        }
        continue;
      }
      let hi = -1; for (let i = 0; i < Math.min(14, rows.length); i++) if (Array.from(rows[i] || [], norm).some(c => c.startsWith('departamento'))) { hi = i; break; }
      if (hi < 0) continue;
      const hr = Array.from(rows[hi] || []), h = hr.map(norm), col = f => h.findIndex(f);
      const C = { dep: col(c => c.startsWith('departamento')), esf: col(c => c === 'esfera') };
      if (tipo === 'va') { C.unit = col(c => c.includes('valor por dia')); C.qtd = col(c => c.includes('qtd ativos')); C.valor = hr.findIndex(c => typeof c === 'number' && c > 20000); if (C.valor < 0) C.valor = C.qtd + 1; }
      if (tipo === 'cesta') { C.unit = col(c => c.includes('valores da cesta')); C.qtd = col(c => c.includes('qtde ativos')); C.valor = col(c => c === 'valor'); }
      if (tipo === 'vt') { C.valor = col(c => c.includes('recarga')); C.devido = col(c => c.includes('valor devido')); C.econ = col(c => c.includes('economia')); }
      for (const r0 of rows.slice(hi + 1)) {
        const r = Array.from(r0 || []), dep = String(r[C.dep] ?? '').trim();
        if (!/^\s*0*\d+(\.\d+)?\s*-/.test(dep)) continue;
        const g = k => C[k] >= 0 ? r[C[k]] : undefined;
        const valor = num(g('valor')), qtd = num(g('qtd'));
        if (!valor && !qtd && !num(g('devido'))) continue;
        out.push({ aba: nome, comp, dep, cod: FolhaDP.codDep(dep), esfera: String(g('esf') ?? '').trim(), valor: valor || 0, qtd, unit: g('unit') ?? '', devido: num(g('devido')) });
      }
    }
    return out;
  },

  /** nº do contrato de cada departamento, lido das tabelas da própria planilha que trazem "Nº CONTRATO" (ex.: consolidado do VT) */
  numeros(book) {
    const out = {};
    for (const rows of Object.values(book)) {
      let C = null;
      for (const r0 of rows) {
        const r = Array.from(r0 || []), h = r.map(norm);
        const ic = h.findIndex(c => /^n.{0,2}\s*contrato/.test(c)), id = h.findIndex(c => c.startsWith('departamento'));
        if (ic >= 0 && id >= 0) { C = { ic, id }; continue; }
        if (!C) continue;
        const cod = FolhaDP.codDep(r[C.id]), k = FolhaDP.chave(r[C.ic]);
        if (cod && k && !out[cod]) out[cod] = String(r[C.ic]).trim();
      }
    }
    return out;
  },

  /** departamento → contrato: vínculos já usados (folha), nº do contrato no nome, linhas do DP já gravadas */
  mapa(e) {
    const M = { ...(e.dpDeps || {}) };
    DB.where('maoDeObra', r => r.empresaId === e.id && r.origem === 'folhaDP').forEach(r => {
      (r.deps || []).forEach(d => { if (!M[d]) M[d] = r.contrato; });
      const t = String(r.evFolha || r.evidencia || '').match(/—\s(.+?):\s*líquido/); if (t) t[1].split(', ').forEach(d => { const k = FolhaDP.codDep(d); if (k && !M[k]) M[k] = r.contrato; });
    });
    return M;
  },

  async importar(e, book, file, tipo) {
    e = DB.get('empresas', e.id) || e; // pode ter mudado na planilha anterior (vínculos do DP)
    const linhas = BenefDP.ler(book, tipo), nomeT = BenefDP.NOME[tipo];
    if (!linhas.length) { UI.toast(`Reconheci o relatório de ${nomeT.toLowerCase()}, mas não encontrei linhas com valores.`, 'bad', 6000); return; }
    const contratos = empRecs('contratos', e.id), byCod = BenefDP.mapa(e), chaves = {}, nums = { ...(e.dpNums || {}), ...BenefDP.numeros(book) };
    contratos.forEach(c => FolhaDP.chavesContrato(c).forEach(k => (chaves[k] = chaves[k] || []).push(c)));
    const grupos = {};
    linhas.forEach(l => { const k = l.cod || l.dep; const g = grupos[k] = grupos[k] || { k, dep: l.dep, esfera: l.esfera, linhas: [] }; g.linhas.push(l); if (!g.esfera && l.esfera) g.esfera = l.esfera; });
    const G = Object.values(grupos).sort((a, b) => (+a.k || 0) - (+b.k || 0));
    G.forEach(g => {
      const cod = byCod[g.k] && contratos.find(c => c.codigo === byCod[g.k]);
      if (cod) { g.auto = cod.id; return; }
      const nm = g.linhas.map(l => l.dep).join(' ').match(/\d[\d.]*\s*\/\s*\d{2,4}/);
      g.numero = nums[g.k] || (nm ? nm[0] : '');
      const cs = g.numero ? chaves[FolhaDP.chave(g.numero)] || [] : [];
      g.auto = cs.length === 1 ? cs[0].id : '';
    });
    const comps = [...new Set(linhas.map(l => l.comp))].sort();
    const ok = G.filter(g => g.auto), sem = G.filter(g => !g.auto);
    const opts = sel => `<option value="">— não lançar —</option>${contratos.slice().sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt', { numeric: true })).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.codigo)}${c.numero ? ' · nº ' + esc(c.numero) : ''} — ${esc(c.unidade || c.tomador || '')}</option>`).join('')}`;
    const ult = g => g.linhas.slice().sort((a, b) => b.comp.localeCompare(a.comp))[0];
    const linha = g => { const u = ult(g); return `<tr><td><b>${esc(g.dep)}</b>${g.esfera || g.numero ? `<small class="muted" style="display:block">${esc(g.esfera || '')}${g.numero ? `${g.esfera ? ' · ' : ''}contrato ${esc(g.numero)}${g.auto ? '' : ' — não cadastrado no app (ou sem nº no cadastro)'}` : ''}</small>` : ''}</td><td class="r">${u.qtd ? fmtNum(u.qtd) : '—'}</td><td class="r">${fmtMoney(u.valor)}<small class="muted" style="display:block">${fmtComp(u.comp)}</small></td><td><select data-bdp="${esc(g.k)}">${opts(g.auto)}</select></td></tr>`; };
    const tab = list => `<div class="table-wrap"><table class="dt"><thead><tr><th>Departamento (planilha)</th><th class="r">${tipo === 'vt' ? '' : 'Empregados'}</th><th class="r">Valor (últ.)</th><th>Contrato no app</th></tr></thead><tbody>${list.map(linha).join('')}</tbody></table></div>`;
    const destino = tipo === 'ferias' ? '<b>Encargos/provisões</b> (férias pagas no mês) e a obrigação de férias, se houver' : `<b>Benefícios</b> (soma de vale-alimentação, cesta básica e vale-transporte), <b>Benefícios comprovados?</b>${tipo === 'va' ? ', divergência quando há empregados da folha sem vale-alimentação' : ''} e as obrigações de benefícios já cadastradas no contrato`;
    const m = UI.modal({
      title: `${nomeT} (DP)`, sub: esc(file.name), wide: true,
      body: `<p class="muted">Competências: <b>${comps.map(fmtComp).join(', ')}</b>. Os departamentos foram ligados aos contratos pelos vínculos já usados na folha de pagamento e pelo nº do contrato informado na própria planilha. Em cada contrato e competência, a linha do DP em <b>Mão de obra</b> recebe ${destino}. Importar de novo atualiza sem duplicar.</p>
        <h4 class="sec">Ligados a contratos do app <span class="count">${ok.length}</span></h4>${ok.length ? tab(ok) : '<p class="muted small">Nenhum departamento ligado. Importe antes a folha de pagamento (ela cria os vínculos) ou escolha os contratos abaixo.</p>'}
        <details ${ok.length ? '' : 'open'}><summary class="sec">Sem contrato correspondente <span class="count">${sem.length}</span></summary>${sem.length ? tab(sem) : ''}</details>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="bdpOk">${icon('upload')} Preencher</button>`
    });
    const conta = () => { const n = new Set($$('[data-bdp]', m).map(s => s.value).filter(Boolean)).size; $('#bdpOk', m).innerHTML = `${icon('upload')} Preencher ${n} contrato(s)`; $('#bdpOk', m).disabled = !n; };
    $$('[data-bdp]', m).forEach(s => s.onchange = conta); conta();
    $('#bdpOk', m).onclick = async () => {
      const b = $('#bdpOk', m); b.disabled = true; b.innerHTML = icon('sync', 'spin') + ' Preenchendo…';
      const porC = {}, deps = { ...(e.dpDeps || {}) };
      $$('[data-bdp]', m).forEach(s => { const g = grupos[s.dataset.bdp]; if (!s.value || !g) return; (porC[s.value] = porC[s.value] || []).push(...g.linhas); const c = DB.get('contratos', s.value); if (c && /^\d/.test(g.k)) deps[g.k] = c.codigo; });
      const MO = [], OB = [];
      for (const [cid, ls] of Object.entries(porC)) {
        const c = DB.get('contratos', cid); if (!c) continue;
        const porComp = {}; ls.forEach(l => (porComp[l.comp] = porComp[l.comp] || []).push(l));
        for (const [comp, L] of Object.entries(porComp)) {
          const id = FolhaDP.idDe(e.id, 'mo', c.codigo, comp), r = { ...(DB.get('maoDeObra', id) || { id, empresaId: e.id, contrato: c.codigo, competencia: comp, origem: 'folhaDP', posto: BenefDP.POSTO }) };
          const soma = k => L.some(l => num(l[k]) !== null) ? +L.reduce((s, l) => s + (num(l[k]) || 0), 0).toFixed(2) : null;
          const un = [...new Set(L.map(l => l.unit).filter(x => x !== '' && x !== null && x !== undefined))].join(' / ');
          if (tipo === 'va') Object.assign(r, { va: soma('valor'), vaQtd: soma('qtd'), vaDia: un });
          if (tipo === 'cesta') Object.assign(r, { cesta: soma('valor'), cestaQtd: soma('qtd'), cestaUnit: num(un) ?? un });
          if (tipo === 'vt') Object.assign(r, { vt: soma('valor'), vtDevido: soma('devido') });
          if (tipo === 'ferias') Object.assign(r, { ferias: soma('valor'), feriasQtd: soma('qtd') });
          r.posto = BenefDP.POSTO;
          MO.push(BenefDP.compor(r));
        }
      }
      if (MO.length) await DB.save('maoDeObra', MO);
      for (const cid of Object.keys(porC)) { const c = DB.get('contratos', cid); if (c) OB.push(...BenefDP.obrigacoes(e, c)); }
      if (OB.length) await DB.save('obrigacoes', OB);
      await DB.save('empresas', { ...DB.get('empresas', e.id), dpDeps: deps, dpNums: { ...(DB.get('empresas', e.id).dpNums || {}), ...BenefDP.numeros(book) } });
      UI.closeModal(); UI.toast(`Relatório de ${nomeT.toLowerCase()} aplicado em ${Object.keys(porC).length} contrato(s): ${MO.length} linhas de mão de obra e ${OB.length} obrigações.`, 'ok', 6000); App.render();
    };
    return UI.aguardar(m);
  },

  /** obrigações de benefícios e de férias, recalculadas a partir das linhas do DP do contrato */
  obrigacoes(e, c) {
    const L = DB.where('maoDeObra', r => r.empresaId === e.id && r.contrato === c.codigo && r.origem === 'folhaDP').sort((a, b) => String(a.competencia).localeCompare(String(b.competencia)));
    const obs = DB.where('obrigacoes', r => r.empresaId === e.id && r.contrato === c.codigo), out = [], marca = '[Benefícios DP]';
    const juntar = (antigo, novo, mk) => { const a = String(antigo || '').split('\n').filter(t => !t.startsWith(mk)).join('\n').trim(); return (/n[aã]o verificad|n[aã]o apresentad/i.test(a) || !a ? '' : a + '\n') + mk + ' ' + novo; };
    const com = k => L.filter(r => num(r[k]) !== null && r[k] !== undefined);
    const serie = (k, q) => com(k).map(r => `${fmtComp(r.competencia)} ${fmtMoney(r[k])}${q && num(r[q]) !== null ? ` (${fmtNum(r[q])})` : ''}`).join(' · ');
    const B = ['va', 'cesta', 'vt'].filter(k => com(k).length);
    if (B.length) {
      const partes = B.map(k => `${BenefDP.NOME[k]}: ${serie(k, { va: 'vaQtd', cesta: 'cestaQtd' }[k])}`);
      const falta = com('va').filter(r => num(r.qtdAlocada) && num(r.vaQtd) !== null && num(r.vaQtd) < num(r.qtdAlocada) * 0.95);
      const total = +L.reduce((s, r) => s + (num(r.beneficios) || 0), 0).toFixed(2);
      const ver = `${partes.join('. ')}. Total no período: ${fmtMoney(total)}.`;
      const base = { qtdRealizada: `${com(B[0]).length} competência(s)`, valorRealizado: total, ...(com('va').some(r => num(r.qtdAlocada)) ? { status: falta.length ? 'Parcialmente cumprido' : 'Cumprido', desvio: falta.map(r => `${fmtComp(r.competencia)}: ${fmtNum(num(r.qtdAlocada) - num(r.vaQtd))} empregado(s) da folha sem vale-alimentação`).join('; '), impacto: falta.length ? 'Médio' : 'Baixo' } : {}) };
      const alvo = obs.filter(r => r.grupo === 'Benefícios' || /vale|alimenta[cç]|refei[cç]|transporte|cesta|benef[ií]cio/i.test(r.obrigacao || ''));
      if (alvo.length) alvo.forEach(r => out.push(derive('obrigacoes', { ...r, ...base, verificado: juntar(r.verificado, ver, marca) })));
    }
    const F = com('ferias').filter(r => num(r.ferias));
    const fer = obs.filter(r => /f[eé]rias/i.test(r.obrigacao || ''));
    if (fer.length && com('ferias').length) {
      const ver = F.length ? `Férias pagas: ${serie('ferias', 'feriasQtd')}.` : `Nenhuma férias paga nas competências do relatório (${com('ferias').map(r => fmtComp(r.competencia)).join(', ')}).`;
      fer.forEach(r => out.push(derive('obrigacoes', { ...r, verificado: juntar(r.verificado, ver, '[Férias DP]'), valorRealizado: +F.reduce((s, x) => s + num(x.ferias), 0).toFixed(2) })));
    }
    return out;
  }
};
/* =====================================================================
   REMESSA MENSAL — a empresa envia pelo portal, todo mês, os números de
   execução de cada contrato e os documentos; tudo entra numa fila
   "em análise" e só alimenta os dados gerais quando o escritório aprova.
   ===================================================================== */
const Remessa = {
  ST: { aberta: ['Em preenchimento', 'muted'], revisao: ['Com o gerente para revisão', 'info'], enviada: ['Enviada · aguardando análise', 'warn'], analise: ['Em análise', 'info'], pendencia: ['Devolvida com pendência', 'bad'], aprovada: ['Aprovada e lançada', 'ok'] },
  CATS: [['folha', 'Folha de pagamento'], ['beneficios', 'Comprovantes de benefícios (VA/VT…)'], ['fgts', 'Guias e comprovantes FGTS/INSS'], ['nf', 'Notas fiscais / medições'], ['receb', 'Comprovantes de recebimento'], ['ponto', 'Frequência / ponto'], ['aditivo', 'Termo aditivo / apólice de garantia'], ['outros', 'Outros']],
  OBRIG: ['folha', 'fgts', 'nf'],
  id: (eid, comp) => 'rm_' + eid + '_' + comp.replace('-', ''),
  /** competência padrão: o mês anterior (o que acabou de fechar) */
  compPadrao() { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return d.toISOString().slice(0, 7); },
  comps(n = 6) { const out = [], d = new Date(); d.setDate(1); for (let i = 1; i <= n; i++) { const x = new Date(d); x.setMonth(d.getMonth() - i); out.push(x.toISOString().slice(0, 7)); } return out; },
  prazo(e, comp) { const [y, m] = comp.split('-').map(Number), d = new Date(y, m, Math.min(28, +e.diaRemessa || 15)); return d.toISOString().slice(0, 10); },
  get: (eid, comp) => DB.get('remessas', Remessa.id(eid, comp)),
  /** contratos que estavam vigentes na competência */
  contratos(e, comp) {
    const ini = comp + '-01', fim = comp + '-31';
    return empRecs('contratos', e.id).filter(c => !/encerrad|rescindid|em licita/i.test(c.status || '') && (!isISO(c.fim) || c.fim >= ini) && (!isISO(c.inicio) || c.inicio <= fim))
      .sort((a, b) => String(a.codigo).localeCompare(String(b.codigo)));
  },
  postos: c => empRecs('maoDeObra', c.empresaId).filter(m => m.contrato === c.codigo && !m.competencia).reduce((s, m) => s + (num(m.qtdContratada) || 0), 0),
  pill(r) { const [t, k] = Remessa.ST[r?.status || 'aberta']; return `<span class="pill ${k}">${esc(t)}</span>`; },
  /** divergências automáticas de uma remessa */
  divergencias(r) {
    const e = DB.get('empresas', r.empresaId), out = [], semNum = [];
    Remessa.contratos(e, r.competencia).forEach(c => {
      const x = r.contratos?.[c.id] || {}, vm = num(c.valorMensal), fat = num(x.faturado), rec = num(x.recebido), pc = Remessa.postos(c), po = num(x.ocupados);
      const add = (risco, txt, valor) => out.push({ c, risco, txt, valor });
      if (fat === null) { semNum.push(c.codigo); }
      else if (vm && Math.abs(fat - vm) / vm > 0.05) add('Médio', `Faturado (${fmtMoney(fat)}) difere ${fmtPct((fat - vm) / vm)} do valor mensal do contrato (${fmtMoney(vm)}).`, fat - vm);
      if (fat !== null && rec !== null && rec < fat - 0.01) add(rec === 0 ? 'Alto' : 'Médio', `Recebido (${fmtMoney(rec)}) menor que o faturado (${fmtMoney(fat)}): falta receber ${fmtMoney(fat - rec)}.`, fat - rec);
      if (pc && po !== null && po < pc) add('Alto', `Postos ocupados (${po}) abaixo dos contratados (${pc}): risco de glosa.`);
      if (num(x.faltas) > 0) add('Baixo', `${num(x.faltas)} falta(s)/substituição(ões) no mês${x.ocorrencias ? ': ' + x.ocorrencias : '.'}`);
      if (x.aditivo) add('Baixo', 'A empresa informou que recebeu termo aditivo neste mês: cadastrar o aditivo e atualizar vigência/valor.');
      if (x.apolice) add('Baixo', 'A empresa informou nova apólice/endosso de garantia: conferir valor e vigência.');
    });
    if (semNum.length) out.unshift({ c: null, risco: 'Médio', txt: `Faturamento do mês não informado em ${semNum.length} contrato(s): ${semNum.join(', ')}.` });
    Remessa.OBRIG.forEach(k => { if (!(r.arquivos || []).some(a => a.cat === k)) out.push({ c: null, risco: 'Médio', txt: `Documento obrigatório não enviado: ${Remessa.CATS.find(x => x[0] === k)[1]}.` }); });
    return out;
  },
  /** grava a remessa: equipe grava direto; o cliente grava pelo servidor (só a parte dele) */
  async gravar(r) {
    if (Session.isStaff || !Session.remote) { await DB.save('remessas', r); return r; }
    const out = await api('remessaSalvar', { remessa: r });
    DB._applyLocal({ op: 'save', c: 'remessas', records: [out] }); await DB.persist(); return out;
  },
  async subir(e, comp, file, cat, contratoId) {
    const base64 = await Docs.b64(file), nome = `${comp} · ${Remessa.CATS.find(x => x[0] === cat)?.[1] || cat} · ${file.name}`;
    let up = { id: '', url: '' };
    if (Session.remote) up = await api(Session.isStaff ? 'juntar' : 'remessaArquivo', Session.isStaff ? { empresaKey: e.id, empresa: e.fantasia || e.razao, nome, mime: file.type || 'application/pdf', base64 } : { empresaId: e.id, competencia: comp, nome, mime: file.type || 'application/pdf', base64 });
    return { id: uid('ra'), cat, contratoId: contratoId || '', nome: file.name, driveId: up.id || '', url: up.url || '', em: new Date().toISOString(), por: Session.user?.nome || Session.user?.email || '' };
  },

  /* ------------------------- PORTAL (empresa) ------------------------- */
  portal(host, emps, redraw) {
    const st = Remessa.pst = Remessa.pst || {};
    if (!emps.length) { host.innerHTML = '<div class="empty"><p>Nenhuma empresa vinculada.</p></div>'; return; }
    const e = emps.find(x => x.id === st.emp) || emps[0], comp = st.comp || Remessa.compPadrao();
    const r = Remessa.get(e.id, comp) || { id: Remessa.id(e.id, comp), empresaId: e.id, competencia: comp, status: 'aberta', contratos: {}, arquivos: [] };
    const pfR = Perfis.de(e, Session.isStaff), edit = ['aberta', 'pendencia'].includes(r.status || 'aberta') || (r.status === 'revisao' && pfR === 'ger'), cs = Remessa.contratos(e, comp), pz = Remessa.prazo(e, comp), dz = daysUntil(pz);
    const inp = (c, k, ph, money) => `<input class="input" data-rc="${c.id}" data-k="${k}" inputmode="decimal" placeholder="${ph}" value="${esc(r.contratos?.[c.id]?.[k] != null ? (money ? (num(r.contratos[c.id][k]) ?? '').toLocaleString('pt-BR', { minimumFractionDigits: 2 }) : r.contratos[c.id][k]) : '')}" ${edit ? '' : 'disabled'}>`;
    host.innerHTML = `
      <section class="card rm-top">
        <div class="rm-sel">${emps.length > 1 ? `<label>Empresa <select id="rmEmp">${emps.map(x => `<option value="${x.id}" ${x.id === e.id ? 'selected' : ''}>${esc(x.fantasia || x.razao)}</option>`).join('')}</select></label>` : ''}
          <label>Competência <select id="rmComp">${Remessa.comps().map(c => `<option value="${c}" ${c === comp ? 'selected' : ''}>${fmtComp(c)}</option>`).join('')}</select></label></div>
        <div class="rm-st">${Remessa.pill(r)} <span class="muted small">${r.status === 'aberta' || !r.status ? `Enviar até <b>${fmtDate(pz)}</b>${dz < 0 ? ' · <b class="t-bad">atrasada</b>' : dz <= 5 ? ` · faltam ${dz} dia(s)` : ''}` : r.enviadoEm ? 'Enviada em ' + fmtDateTime(r.enviadoEm) : ''}</span></div>
        ${r.status === 'pendencia' && r.analise?.obs ? `<div class="notice warn">${icon('alert')}<div><b>O escritório pediu ajustes:</b><br>${esc(r.analise.obs)}</div></div>` : ''}
        <p class="muted small">Informe os números de cada contrato no mês e anexe os documentos. Ao enviar, tudo vai para a análise do escritório antes de entrar no acompanhamento.</p>
      </section>
      ${cs.length ? cs.map(c => `<section class="card rm-ct"><header><h3><b>${esc(c.codigo || '')}</b> ${esc(c.tomador || '')}</h3><small class="muted">${esc([c.unidade, c.numero && 'nº ' + c.numero, c.valorMensal && 'valor mensal ' + fmtMoney(c.valorMensal)].filter(Boolean).join(' · '))}</small></header>
        <div class="rm-grid">
          <label>Valor faturado no mês (R$)${inp(c, 'faturado', '0,00', 1)}</label>
          <label>Valor recebido do órgão (R$)${inp(c, 'recebido', '0,00', 1)}</label>
          <label>Postos ocupados${Remessa.postos(c) ? ` <small>(contratados: ${Remessa.postos(c)})</small>` : ''}${inp(c, 'ocupados', 'nº')}</label>
          <label>Faltas / substituições${inp(c, 'faltas', 'nº')}</label>
          <label class="full">Ocorrências do mês<input class="input" data-rc="${c.id}" data-k="ocorrencias" placeholder="Ex.: afastamento, atraso de pagamento, notificação do fiscal…" value="${esc(r.contratos?.[c.id]?.ocorrencias || '')}" ${edit ? '' : 'disabled'}></label>
          <label class="chk"><input type="checkbox" data-rc="${c.id}" data-k="aditivo" ${r.contratos?.[c.id]?.aditivo ? 'checked' : ''} ${edit ? '' : 'disabled'}> Recebemos termo aditivo neste mês</label>
          <label class="chk"><input type="checkbox" data-rc="${c.id}" data-k="apolice" ${r.contratos?.[c.id]?.apolice ? 'checked' : ''} ${edit ? '' : 'disabled'}> Recebemos apólice/endosso de garantia</label>
        </div></section>`).join('') : '<div class="empty"><p>Nenhum contrato vigente nesta competência.</p></div>'}
      <section class="card"><header><h3>${icon('upload')} Documentos do mês</h3></header>
        <div class="rm-docs">${Remessa.CATS.map(([k, l]) => { const fs = (r.arquivos || []).filter(a => a.cat === k); return `<div class="rm-doc ${fs.length ? 'ok' : ''}"><div><b>${fs.length ? icon('check') : ''} ${esc(l)}${Remessa.OBRIG.includes(k) ? ' <em>obrigatório</em>' : ''}</b>
          ${fs.map(a => `<small>${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.nome)}</a>` : esc(a.nome)}${edit ? ` <button class="link small" data-rmdel="${a.id}">remover</button>` : ''}</small>`).join('')}</div>
          ${edit ? `<label class="btn ghost sm">${icon('upload')} Anexar<input type="file" multiple hidden data-rmcat="${k}"></label>` : ''}</div>`; }).join('')}</div></section>
      ${edit ? `<section class="card"><label class="full">Observações para o escritório<textarea class="input" id="rmObs" rows="3">${esc(r.obsCliente || '')}</textarea></label>
        <div class="btn-row right"><button class="btn ghost" id="rmSalvar">${icon('check')} Salvar rascunho</button><button class="btn primary" id="rmEnviar">${icon('upload')} ${pfR === 'ger' ? 'Enviar ao escritório' : 'Enviar'}</button></div></section>` : ''}`;
    const coleta = () => {
      $$('[data-rc]', host).forEach(i => { const o = r.contratos[i.dataset.rc] = r.contratos[i.dataset.rc] || {}; o[i.dataset.k] = i.type === 'checkbox' ? i.checked : (/faturado|recebido|ocupados|faltas/.test(i.dataset.k) ? num(i.value) : i.value.trim()); });
      r.obsCliente = $('#rmObs', host)?.value.trim() || '';
    };
    $('#rmEmp', host)?.addEventListener('change', ev => { st.emp = ev.target.value; redraw(); });
    $('#rmComp', host).onchange = ev => { st.comp = ev.target.value; redraw(); };
    $$('[data-rmcat]', host).forEach(inp => inp.onchange = async () => {
      coleta(); const fs = [...inp.files]; if (!fs.length) return;
      UI.toast(`Enviando ${fs.length} arquivo(s)…`);
      try { for (const f of fs) r.arquivos = [...(r.arquivos || []), await Remessa.subir(e, comp, f, inp.dataset.rmcat)]; await Remessa.gravar(r); UI.toast('Arquivo(s) anexado(s).', 'ok'); redraw(); }
      catch (err) { UI.toast('Não foi possível anexar: ' + err.message, 'bad'); }
    });
    $$('[data-rmdel]', host).forEach(b => b.onclick = async () => { coleta(); r.arquivos = r.arquivos.filter(a => a.id !== b.dataset.rmdel); await Remessa.gravar(r); redraw(); });
    $('#rmSalvar', host)?.addEventListener('click', async () => { coleta(); try { await Remessa.gravar(r); UI.toast('Rascunho salvo.', 'ok'); } catch (err) { UI.toast(err.message, 'bad'); } });
    $('#rmEnviar', host)?.addEventListener('click', async () => {
      coleta();
      const falta = Remessa.OBRIG.filter(k => !(r.arquivos || []).some(a => a.cat === k)).map(k => Remessa.CATS.find(x => x[0] === k)[1]);
      if (falta.length && !confirm('Ainda faltam documentos obrigatórios:\n• ' + falta.join('\n• ') + '\n\nEnviar mesmo assim?')) return;
      const ant = r.status;
      r.status = 'enviada'; r.enviadoEm = new Date().toISOString(); r.enviadoPor = Session.user?.nome || Session.user?.email || '';
      try { const out = await Remessa.gravar(r); UI.toast(out?.status === 'revisao' ? 'Remessa enviada ao gerente da empresa para revisão.' : 'Remessa enviada para análise do escritório.', 'ok'); redraw(); } catch (err) { r.status = ant || 'aberta'; UI.toast(err.message, 'bad'); }
    });
  },

  /* ------------------------- ESCRITÓRIO ------------------------- */
  fila: () => DB.where('remessas', r => ['enviada', 'analise'].includes(r.status)),
  /** página geral: todas as empresas × competência */
  view(v) {
    App.crumbs([{ t: 'Consultoria' }, { t: 'Remessas mensais' }]);
    const st = Remessa.vst = Remessa.vst || { comp: Remessa.compPadrao() }, comp = st.comp, emps = DB.all('empresas').sort((a, b) => (a.fantasia || a.razao).localeCompare(b.fantasia || b.razao));
    const fila = Remessa.fila().sort((a, b) => String(a.enviadoEm).localeCompare(String(b.enviadoEm)));
    const linha = r => { const e = DB.get('empresas', r.empresaId); return `<button type="button" class="venc-i" data-rmopen="${r.id}"><span><b>${esc(e ? e.fantasia || e.razao : '—')}</b> · ${fmtComp(r.competencia)}<small class="muted">${(r.arquivos || []).length} arquivo(s) · ${Object.values(r.contratos || {}).filter(x => x.faturado != null).length} contrato(s) com números${r.enviadoEm ? ' · enviada em ' + fmtDateTime(r.enviadoEm) : ''}</small></span><span class="r">${Remessa.pill(r)}</span></button>`; };
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Consultoria jurídica</span><h1>Remessas mensais</h1><p class="muted">O que as empresas enviam pelo portal entra aqui e só alimenta os dados gerais depois de aprovado.</p></div></div>
      <section class="card"><header><h2>${icon('alert')} Fila de análise <small class="muted">${fila.length}</small></h2></header>${fila.length ? `<div class="venc-l">${fila.map(linha).join('')}</div>` : '<p class="muted">Nenhuma remessa aguardando análise.</p>'}</section>
      <section class="card"><header><h2>${icon('calendar')} Situação por empresa</h2><select id="rvComp" class="input sm" style="width:auto">${Remessa.comps(12).map(c => `<option value="${c}" ${c === comp ? 'selected' : ''}>${fmtComp(c)}</option>`).join('')}</select></header>
        <div class="table-wrap"><table class="dt"><thead><tr><th>Empresa</th><th>Prazo</th><th>Situação</th><th>Arquivos</th><th></th></tr></thead><tbody>${emps.map(e => { const r = Remessa.get(e.id, comp), pz = Remessa.prazo(e, comp); return `<tr><td>${esc(e.fantasia || e.razao)}</td><td>${fmtDate(pz)}${!r || ['aberta'].includes(r.status) ? (daysUntil(pz) < 0 ? ' <b class="t-bad">atrasada</b>' : '') : ''}</td><td>${r ? Remessa.pill(r) : '<span class="pill muted">Não iniciada</span>'}</td><td>${r ? (r.arquivos || []).length : 0}</td><td>${r ? `<button class="link small" data-rmopen="${r.id}">abrir</button>` : ''}</td></tr>`; }).join('')}</tbody></table></div></section>`;
    $('#rvComp').onchange = ev => { st.comp = ev.target.value; App.render(true); };
    $$('[data-rmopen]', v).forEach(b => b.onclick = () => Remessa.revisar(DB.get('remessas', b.dataset.rmopen)));
  },
  /** aba "Remessas mensais" da empresa */
  tab(host, e) {
    const rs = empRecs('remessas', e.id).sort((a, b) => b.competencia.localeCompare(a.competencia));
    host.innerHTML = `<section class="card"><header><h2>${icon('upload')} Remessas mensais</h2><span class="muted small">Prazo: dia ${esc(String(e.diaRemessa || 15))} do mês seguinte · ajuste em “Empresa”</span></header>
      ${rs.length ? `<div class="venc-l">${rs.map(r => `<button type="button" class="venc-i" data-rmopen="${r.id}"><span><b>${fmtComp(r.competencia)}</b><small class="muted">${(r.arquivos || []).length} arquivo(s)${r.enviadoEm ? ' · enviada em ' + fmtDateTime(r.enviadoEm) : ''}${r.analise?.em ? ' · analisada em ' + fmtDateTime(r.analise.em) : ''}</small></span><span class="r">${Remessa.pill(r)}</span></button>`).join('')}</div>` : '<p class="muted">A empresa ainda não enviou remessas pelo portal.</p>'}
      <p class="muted small">Para ver como a empresa preenche, use “Pré-visualizar portal” no cadastro do cliente.</p></section>`;
    $$('[data-rmopen]', host).forEach(b => b.onclick = () => Remessa.revisar(DB.get('remessas', b.dataset.rmopen)));
  },
  /** análise de uma remessa: números × contrato, divergências, documentos; aprovar, devolver */
  revisar(r) {
    if (!r) return;
    const e = DB.get('empresas', r.empresaId), cs = Remessa.contratos(e, r.competencia), dv = Remessa.divergencias(r), fecha = r.status === 'aprovada';
    const m = UI.modal({ title: `Remessa ${fmtComp(r.competencia)}`, sub0: '', cls: 'rm-rev', sub: `${esc(e.fantasia || e.razao)} · ${Remessa.ST[r.status || 'aberta'][0]}${r.enviadoEm ? ' · enviada em ' + fmtDateTime(r.enviadoEm) + (r.enviadoPor ? ' por ' + r.enviadoPor : '') : ''}`, wide: true,
      body: `${r.obsCliente ? `<div class="notice">${icon('mail')}<div><b>Observação da empresa:</b> ${esc(r.obsCliente)}</div></div>` : ''}
        <h4 class="sec">Números informados</h4>
        <div class="table-wrap"><table class="dt"><thead><tr><th>Contrato</th><th>Valor mensal</th><th>Faturado</th><th>Recebido</th><th>Postos (contr. / ocup.)</th><th>Faltas</th><th>Ocorrências</th></tr></thead><tbody>
          ${cs.map(c => { const x = r.contratos?.[c.id] || {}; return `<tr><td><b>${esc(c.codigo || '')}</b><small class="muted"> ${esc(c.tomador || '')}</small></td><td>${fmtMoney(c.valorMensal)}</td><td>${x.faturado != null ? fmtMoney(x.faturado) : '—'}</td><td>${x.recebido != null ? fmtMoney(x.recebido) : '—'}</td><td>${Remessa.postos(c) || '—'} / ${x.ocupados ?? '—'}</td><td>${x.faltas ?? '—'}</td><td><small>${esc(x.ocorrencias || '')}${x.aditivo ? ' · <b>aditivo recebido</b>' : ''}${x.apolice ? ' · <b>apólice nova</b>' : ''}</small></td></tr>`; }).join('')}
        </tbody></table></div>
        <h4 class="sec">Divergências encontradas (${dv.length})</h4>
        ${dv.length ? `<div class="rm-dv">${dv.map((d, i) => `<label class="chk"><input type="checkbox" data-dv="${i}" ${d.risco !== 'Baixo' && !fecha ? 'checked' : ''} ${fecha ? 'disabled' : ''}><span class="pill ${d.risco === 'Alto' ? 'bad' : d.risco === 'Médio' ? 'warn' : 'muted'}">${d.risco}</span><span>${d.c ? `<b>${esc(d.c.codigo)}</b> ` : ''}${esc(d.txt)}</span></label>`).join('')}</div><p class="muted small">As marcadas viram achados no plano de ação quando a remessa for aprovada.</p>` : '<p class="muted">Nenhuma divergência automática.</p>'}
        <h4 class="sec">Documentos enviados (${(r.arquivos || []).length})</h4>
        ${(r.arquivos || []).length ? `<ul class="plain">${r.arquivos.map(a => `<li>${icon('file')} <b>${esc(Remessa.CATS.find(x => x[0] === a.cat)?.[1] || a.cat)}</b> — ${a.url ? `<a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.nome)}</a>` : esc(a.nome)}</li>`).join('')}</ul>` : '<p class="muted">Nenhum documento.</p>'}
        ${fecha ? `<div class="notice ok">${icon('check')}<div>Aprovada em ${fmtDateTime(r.analise?.em)} por ${esc(r.analise?.por || '')}: ${r.analise?.lancados || 0} lançamento(s) e ${r.analise?.achados || 0} achado(s) gerados.</div></div>` : `<div class="rm-rev"><label class="full">Observação ao cliente (obrigatória para devolver)<textarea class="input" id="rvObs" rows="3">${esc(r.analise?.obs || '')}</textarea></label></div>`}`,
      foot: fecha ? '<span class="sp"></span><button class="btn ghost" data-close>Fechar</button>' : `${r.status === 'enviada' ? `<button class="btn ghost" id="rvAna">${icon('eye')} Marcar “em análise”</button>` : ''}<span class="sp"></span><button class="btn ghost danger-text" id="rvDev">${icon('x')} Devolver com pendência</button><button class="btn primary" id="rvOk">${icon('check')} Aprovar e lançar</button>` });
    const fim = async (status, extra) => { await DB.save('remessas', { ...r, status, analise: { ...(r.analise || {}), por: Session.user?.nome || Session.user?.email, em: new Date().toISOString(), ...extra } }); UI.closeModal(); App.render(true); };
    $('#rvAna', m)?.addEventListener('click', () => fim('analise', {}).then(() => UI.toast('Remessa marcada como em análise.', 'ok')));
    $('#rvDev', m)?.addEventListener('click', () => { const obs = $('#rvObs', m).value.trim(); if (!obs) return UI.toast('Escreva o que a empresa precisa ajustar.', 'warn'); fim('pendencia', { obs }).then(() => UI.toast('Remessa devolvida à empresa.', 'ok')); });
    $('#rvOk', m)?.addEventListener('click', async () => {
      const marc = $$('[data-dv]', m).filter(x => x.checked).map(x => dv[+x.dataset.dv]), base = { empresaId: e.id };
      const fin = [], mo = [], doc = [], ach = [];
      cs.forEach(c => { const x = r.contratos?.[c.id] || {};
        if (x.faturado != null || x.recebido != null) fin.push({ ...base, contrato: c.codigo, competencia: r.competencia, tipo: 'Receita', grupo: 'Faturamento (remessa)', descricao: `Faturado × recebido em ${fmtComp(r.competencia)} (informado pela empresa)`, previsto: num(x.faturado), realizado: num(x.recebido), pago: num(x.recebido) >= num(x.faturado) ? 'Sim' : num(x.recebido) ? 'Parcial' : 'Não', obs: 'Remessa mensal aprovada', origem: r.id });
        if (x.ocupados != null) mo.push({ ...base, contrato: c.codigo, competencia: r.competencia, posto: 'Total do contrato (remessa)', qtdContratada: Remessa.postos(c) || null, qtdAlocada: num(x.ocupados), divergencia: x.faltas ? `${x.faltas} falta(s)/substituição(ões)${x.ocorrencias ? ': ' + x.ocorrencias : ''}` : (x.ocorrencias || ''), evidencia: 'Remessa mensal ' + fmtComp(r.competencia), origem: r.id });
      });
      (r.arquivos || []).forEach(a => { const c = cs.find(x => x.id === a.contratoId); doc.push({ ...base, contrato: c?.codigo || '', tomador: c?.tomador || '', tipo: Remessa.CATS.find(x => x[0] === a.cat)?.[1] || 'Outro', arquivo: a.nome, link: a.url, origem: 'Portal da empresa – remessa ' + fmtComp(r.competencia), caminho: 'Remessas/' + r.competencia, origemId: r.id }); });
      const n0 = empRecs('achados', e.id).length;
      marc.forEach((d, i) => ach.push({ ...base, codigo: `${e.sigla || 'AC'}-R${r.competencia.replace('-', '')}-${String(i + 1).padStart(2, '0')}`, contrato: d.c?.codigo || '', periodo: fmtComp(r.competencia), area: /Recebido|Faturado|Faturamento/.test(d.txt) ? 'Financeiro' : /Postos|falta/i.test(d.txt) ? 'Trabalhista' : 'Documental', achado: d.txt, criterio: 'Remessa mensal da empresa', risco: d.risco, valor: d.valor ?? null, recomendacao: 'Verificar com a empresa e regularizar', responsavel: 'Gestão contratual da empresa', status: 'Pendente', visivelEmpresa: 'Sim', origem: r.id }));
      for (const [col, recs] of [['financeiro', fin], ['maoDeObra', mo], ['documentos', doc], ['achados', ach]]) if (recs.length) await DB.save(col, recs);
      await fim('aprovada', { lancados: fin.length + mo.length + doc.length, achados: ach.length });
      UI.toast(`Remessa aprovada: ${fin.length + mo.length} lançamento(s), ${doc.length} documento(s) e ${ach.length} achado(s).`, 'ok');
    });
  }
};

/* ------------------------- SPLASH DE CONEXÃO (portal) ------------------------- */
const ConnSplash = {
  logo: e => e?.logo ? `<img src="${esc(e.logo)}" alt="">` : `<span>${esc(e?.sigla || ((e?.fantasia || e?.razao || Session.user?.nome || 'Cliente').split(/\s+/).filter(w => w.length > 2).map(w => w[0]).slice(0, 2).join('') || 'C').toUpperCase())}</span>`,
  show(e, nomeCli) {
    if (document.querySelector('.conn-splash')) return;
    document.getElementById('splash')?.remove(); // a abertura do cliente substitui a abertura padrão
    const esc0 = escritorio(), ov = document.createElement('div'); ov.className = 'conn-splash';
    ov.innerHTML = `<div class="cs-card"><div class="cs-pair"><img src="${BRAND.logoDark}" alt="" class="cs-af"><span class="cs-x">×</span><div class="cs-cli">${ConnSplash.logo(e)}</div></div>
      <div class="cs-t">${esc((esc0.nome || 'Amorim Firmo').split(/ Advocacia| e Consultoria/)[0])} × ${esc(e ? e.fantasia || e.razao : nomeCli || '')}</div><div class="cs-s">Área exclusiva ${e ? 'da empresa' : 'do cliente'}</div>
      <div class="cs-bar"><i></i></div><div class="cs-st">Estabelecendo conexão segura…</div></div><small class="cs-skip">toque para pular</small>`;
    document.body.appendChild(ov);
    const st = $('.cs-st', ov), fora = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 500); };
    setTimeout(() => st.textContent = 'Sincronizando ' + (e ? 'contratos' : 'processos') + '…', 1400);
    setTimeout(() => st.textContent = 'Tudo pronto ✓', 2700);
    const t = setTimeout(fora, 3500); ov.onclick = () => { clearTimeout(t); fora(); };
  }
};
/** abertura para quem tem várias empresas: o cartão percorre os logos e termina na escolha */
ConnSplash.multi = (emps) => {
  if (document.querySelector('.conn-splash')) return;
  document.getElementById('splash')?.remove();
  const esc0 = escritorio(), mostra = emps.slice(0, 5), n = emps.length, passo = Math.min(900, Math.round(2700 / mostra.length));
  const ov = document.createElement('div'); ov.className = 'conn-splash';
  ov.innerHTML = `<div class="cs-card"><div class="cs-pair"><img src="${BRAND.logoDark}" alt="" class="cs-af"><span class="cs-x">×</span><div class="cs-cli cs-slot">${mostra.map((e, i) => `<div class="cs-it" data-i="${i}">${ConnSplash.logo(e)}</div>`).join('')}${n > 5 ? '<div class="cs-it" data-i="5"><span>+' + (n - 5) + '</span></div>' : ''}</div></div>
    <div class="cs-t">${esc((esc0.nome || 'Amorim Firmo').split(/ Advocacia| e Consultoria/)[0])} × suas empresas</div><div class="cs-s">Área exclusiva do cliente</div>
    <div class="cs-dots">${mostra.map(() => '<i></i>').join('')}${n > 5 ? '<i></i>' : ''}</div><div class="cs-st">Estabelecendo conexão segura…</div></div><small class="cs-skip">toque para pular</small>`;
  document.body.appendChild(ov);
  const its = $$('.cs-it', ov), dots = $$('.cs-dots i', ov), st = $('.cs-st', ov), tm = [];
  its.forEach((el, i) => tm.push(setTimeout(() => {
    its.forEach(x => x.classList.remove('on')); el.classList.add('on'); if (i) dots[i - 1].classList.add('ok');
    st.textContent = i < mostra.length ? `Conectando ${mostra[i].fantasia || mostra[i].razao}…` : `Conectando mais ${n - 5} empresa(s)…`;
  }, 500 + i * passo)));
  const fimT = 500 + its.length * passo;
  tm.push(setTimeout(() => { dots.forEach(d => d.classList.add('ok')); st.textContent = `${n} empresas conectadas ✓`; }, fimT));
  const fora = () => { tm.forEach(clearTimeout); ov.classList.add('out'); setTimeout(() => ov.remove(), 500); };
  tm.push(setTimeout(fora, fimT + 900)); ov.onclick = fora;
};
/** logo da empresa (para o splash do portal): reduz a imagem e guarda no cadastro */
/** escolhe uma imagem e devolve o logo reduzido (dataURL) */
ConnSplash.lerLogo = cb => {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => { const s = Math.min(1, 240 / Math.max(img.width, img.height)), cv = document.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); cb(cv.toDataURL('image/png')); };
    img.src = url; };
  inp.click();
};
ConnSplash.escolherLogo = e => {
  const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
  inp.onchange = () => { const f = inp.files[0]; if (!f) return; const img = new Image(), url = URL.createObjectURL(f);
    img.onload = async () => { const s = Math.min(1, 240 / Math.max(img.width, img.height)), cv = document.createElement('canvas'); cv.width = Math.round(img.width * s); cv.height = Math.round(img.height * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      await DB.save('empresas', { ...e, logo: cv.toDataURL('image/png') }); URL.revokeObjectURL(url); UI.toast('Logo da empresa salvo.', 'ok'); App.render(true); };
    img.src = url; };
  inp.click();
};
/* =====================================================================
   PERFIS DA EMPRESA NO PORTAL
   func = Funcionário (operação) · ger = Gerente/Administrador (gestão do
   dia a dia) · dir = Diretoria (visão estratégica, só consulta).
   O servidor já entrega só os dados de cada perfil; aqui ficam as telas.
   ===================================================================== */
/** telefone no formato 83 99999.9999 com o ícone do WhatsApp clicável */
function zapLink(t) { const d = onlyDigits(t).replace(/^55(?=\d{10,11}$)/, ''); const f = d.length === 11 ? `${d.slice(0, 2)} ${d.slice(2, 7)}.${d.slice(7)}` : d.length === 10 ? `${d.slice(0, 2)} ${d.slice(2, 6)}.${d.slice(6)}` : t; return `${esc(f)} <a class="wa-ic" href="https://wa.me/55${d}" target="_blank" rel="noopener" title="Conversar no WhatsApp">${icon('whatsapp')}</a>`; }
const Perfis = {
  NOMES: { func: 'Funcionário', ger: 'Gerente / Administrador', dir: 'Diretoria' },
  CURTO: { func: 'Funcionário', ger: 'Gerente', dir: 'Diretoria' },
  /** perfil do usuário nesta empresa (na pré-visualização, o escolhido na barra) */
  RANK: { func: 1, ger: 2, dir: 3 },
  /** nome da pessoa — nunca o nome de uma empresa (registros antigos gravavam a razão social no lugar) */
  /** “Nome (e-mail / WhatsApp)”; sem nome, só o e-mail e o WhatsApp */
  pessoaHtml(nome, email, tel) { const n = Perfis.nomePessoa(nome), r = `${esc(email)}${tel ? ` / ${zapLink(tel)}` : ''}`; return n ? `<b>${esc(n)}</b> <span class="muted">(${r})</span>` : `<span>${r}</span>`; },
  nomePessoa(n) { if (!n) return ''; const k = norm(n); return DB.all('clientes').some(c => norm(c.nome) === k) || DB.all('empresas').some(e => norm(e.razao) === k || norm(e.fantasia) === k) || /\b(ltda|eireli|s\/?a|me|epp)\b/i.test(n) ? '' : n; },
  /** perfil real do usuário nesta empresa */
  real(e) { return e?.perfilPortal || Perfis.daSessao(e) || 'func'; },
  /** perfil em uso: quem tem perfil mais alto pode atuar num perfil abaixo (ex.: gerente cobrindo férias de funcionário) */
  de(e, preview) {
    if (preview) return Portal.prevPerfil || 'ger';
    const r = Perfis.real(e); let a = ''; try { a = sessionStorage.getItem('af-pf:' + e?.id) || ''; } catch (_) {}
    return a && Perfis.RANK[a] < Perfis.RANK[r] ? a : r;
  },
  /** perfis em que o usuário pode atuar (o dele e os abaixo) */
  possiveis: e => ['dir', 'ger', 'func'].filter(k => Perfis.RANK[k] <= Perfis.RANK[Perfis.real(e)]),
  atuarComo(e, pf) {
    try { if (pf === Perfis.real(e)) sessionStorage.removeItem('af-pf:' + e.id); else sessionStorage.setItem('af-pf:' + e.id, pf); } catch (_) {}
    Portal.st = { tab: Perfis.abas(pf)[0][0], proc: null }; Remessa.pst = { emp: e.id }; Portal.render(); scrollTo(0, 0);
    UI.toast(pf === Perfis.real(e) ? `De volta ao seu perfil: ${Perfis.NOMES[pf]}.` : `Agora você está atuando como ${Perfis.NOMES[pf]}.`, 'ok');
  },
  daSessao(e) { const x = String(Session.user?.clienteId || '').split(/[,;\s]+/).find(s => s.split(':')[0] === e?.clienteId); return x && x.split(':')[1]; },
  abas(pf) {
    if (pf === 'dir') return [['diretoria', 'Painel da Diretoria'], ['contratos', 'Contratos']];
    if (pf === 'ger') return [['contratos', 'Contratos'], ['plano', 'Plano de ação'], ['remessa', 'Remessa mensal'], ['equipe', 'Equipe']];
    return [['contratos', 'Contratos'], ['plano', 'Minhas pendências'], ['remessa', 'Remessa mensal']];
  },
  ICON: { diretoria: 'chart', contratos: 'file', plano: 'alert', equipe: 'users', remessa: 'upload', processos: 'scale', agenda: 'calendar', contato: 'whatsapp' },

  /* ---------------- contratos (lista simples) ---------------- */
  contratos(host, e) {
    const cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    const sit = c => { if (/^(encerrad|rescindid)/i.test(c.status || '')) return '<span class="pill muted">Encerrado</span>'; if (/licita/i.test(c.status || '')) return '<span class="pill muted">Em licitação</span>'; if (!isISO(c.fim)) return '<span class="pill">Vigente</span>'; const d = daysUntil(c.fim); return d < 0 ? '<span class="pill bad">Vencido</span>' : d <= 90 ? `<span class="pill warn">Vence em ${d} dia(s)</span>` : '<span class="pill ok">Vigente</span>'; };
    host.innerHTML = `<section class="card"><header><h2>${icon('file')} Contratos <small class="muted">${cs.length}</small></h2></header>
      ${cs.length ? `<div class="table-wrap"><table class="dt"><thead><tr><th>Contrato</th><th>Órgão / unidade</th><th>Nº</th><th>Início</th><th>Fim</th><th>Situação</th></tr></thead><tbody>${cs.map(c => `<tr><td><b>${esc(c.codigo || '')}</b></td><td>${esc(c.tomador || '')}<small class="muted" style="display:block">${esc(c.unidade || '')}</small></td><td>${esc(c.numero || '—')}</td><td>${fmtDate(c.inicio) || '—'}</td><td>${fmtDate(c.fim) || '—'}</td><td>${sit(c)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">Nenhum contrato cadastrado.</p>'}</section>`;
  },

  /* ---------------- plano de ação (gerente: todos; funcionário: os dele) ---------------- */
  async plano(host, e, pf, preview, redraw) {
    const as = empRecs('achados', e.id).filter(a => preview ? a.visivelEmpresa === 'Sim' && (pf !== 'func' || !!a.responsavelPortal) : (pf !== 'func' || a.responsavelPortal === Session.user?.email))
      .sort((a, b) => (achadoAberto(b) - achadoAberto(a)) || RISCOS.indexOf(b.risco) - RISCOS.indexOf(a.risco));
    let equipe = [];
    if (pf === 'ger' && !preview && Session.remote) { try { equipe = (await api('equipe', { empresaId: e.id })).membros.filter(m => m.status === 'autorizado'); } catch (_) {} }
    const rk = r => `<span class="pill ${/alto|crít/i.test(r || '') ? 'bad' : /médio/i.test(r || '') ? 'warn' : 'muted'}">${esc(r || '—')}</span>`;
    host.innerHTML = `<section class="card"><header><h2>${icon('alert')} ${pf === 'func' ? 'Minhas pendências' : 'Plano de ação'} <small class="muted">${as.filter(achadoAberto).length} em aberto</small></h2></header>
      <p class="muted small">${pf === 'func' ? 'Itens que o gerente da empresa atribuiu a você. Informe a providência tomada; o escritório confere e encerra.' : 'Pontos levantados pela auditoria do escritório. Atribua um responsável e um prazo interno; a providência informada vai para o escritório conferir e encerrar.'}</p>
      ${as.length ? as.map(a => `<article class="pa-item ${achadoAberto(a) ? '' : 'fechado'}" data-ach="${a.id}">
        <div class="pa-h"><b>${esc(a.codigo || '')}</b>${a.contrato ? ` · ${esc(a.contrato)}` : ''} ${rk(a.risco)} <span class="pill ${achadoAberto(a) ? 'info' : 'ok'}">${esc(a.status || 'Pendente')}</span>${a.prazo ? `<small class="muted">prazo do escritório: ${fmtDate(a.prazo)}</small>` : ''}</div>
        <p class="pa-t">${esc(a.achado || '')}</p>${a.recomendacao ? `<p class="pa-r"><b>O que fazer:</b> ${esc(a.recomendacao)}</p>` : ''}
        ${pf === 'ger' ? `<div class="pa-g"><label>Responsável na empresa<select data-resp>${['', ...new Set([...equipe.filter(m => m.perfil === 'func').map(m => m.email), a.responsavelPortal].filter(Boolean))].map(x => `<option value="${esc(x)}" ${x === (a.responsavelPortal || '') ? 'selected' : ''}>${x ? esc((equipe.find(m => m.email === x)?.nome || '') + ' ' + x) : '— eu mesmo —'}</option>`).join('')}</select></label><label>Prazo interno<input type="date" data-prz value="${esc(a.prazoInterno || '')}"></label></div>` : a.prazoInterno ? `<small class="muted">Prazo interno: ${fmtDate(a.prazoInterno)}</small>` : ''}
        ${achadoAberto(a) ? `<label class="pa-p">Providência tomada<textarea rows="2" data-prov placeholder="Ex.: termo aditivo assinado e enviado em 10/12…">${esc(a.providenciaEmpresa || '')}</textarea></label><div class="right"><button class="btn primary sm" data-salvar>${icon('check')} Salvar</button></div>` : a.providenciaEmpresa ? `<p class="pa-r"><b>Providência:</b> ${esc(a.providenciaEmpresa)}</p>` : ''}
        ${a.providenciaEm ? `<small class="muted">Atualizado por ${esc(a.providenciaPor || '')} em ${fmtDateTime(a.providenciaEm)}</small>` : ''}
      </article>`).join('') : `<p class="muted">${pf === 'func' ? 'Nenhuma pendência atribuída a você.' : 'Nenhum item publicado pelo escritório.'}</p>`}</section>`;
    $$('[data-salvar]', host).forEach(b => b.onclick = async () => {
      const art = b.closest('[data-ach]'), id = art.dataset.ach, a = DB.get('achados', id);
      const dados = { id, providencia: $('[data-prov]', art)?.value.trim() ?? undefined, responsavelPortal: $('[data-resp]', art)?.value, prazoInterno: $('[data-prz]', art)?.value };
      b.disabled = true;
      try {
        let x;
        if (preview || !Session.remote) { x = { ...a, providenciaEmpresa: dados.providencia, providenciaEm: new Date().toISOString(), providenciaPor: Session.user?.nome || '', status: a.status === 'Pendente' && dados.providencia ? 'Em andamento' : a.status, ...(pf === 'ger' ? { responsavelPortal: dados.responsavelPortal || '', prazoInterno: dados.prazoInterno || '' } : {}) }; await DB.save('achados', x); }
        else { x = await api('achadoPortal', dados); DB._applyLocal({ op: 'save', c: 'achados', records: [x] }); await DB.persist(); }
        UI.toast('Salvo. O escritório vai conferir.', 'ok'); redraw();
      } catch (err) { b.disabled = false; UI.toast(err.message, 'bad'); }
    });
  },

  /* ---------------- equipe (gerente) ---------------- */
  async equipe(host, e, preview) {
    if (preview || !Session.remote) { host.innerHTML = `<section class="card"><p class="muted">Na pré-visualização a equipe não é carregada. O gerente vê aqui quem tem acesso à empresa e pede ao escritório a inclusão ou a remoção de funcionários.</p></section>`; return; }
    host.innerHTML = `<section class="card"><p class="muted">Carregando a equipe…</p></section>`;
    let d; try { d = await api('equipe', { empresaId: e.id }); } catch (err) { host.innerHTML = `<section class="card"><p class="muted">${esc(err.message)}</p></section>`; return; }
    const desenha = () => {
      host.innerHTML = `<section class="card"><header><h2>${icon('users')} Equipe com acesso <small class="muted">${d.membros.length}</small></h2></header>
        <div class="table-wrap"><table class="dt"><thead><tr><th>Pessoa</th><th>Perfil</th><th>Último acesso</th><th></th></tr></thead><tbody>${d.membros.map(m => `<tr><td>${Perfis.pessoaHtml(m.nome, m.email, m.telefone)}</td><td>${esc(Perfis.CURTO[m.perfil] || m.perfil)}</td><td>${m.ultimoAcesso ? fmtDateTime(m.ultimoAcesso) : 'ainda não entrou'}</td><td>${m.perfil === 'func' && m.email !== Session.user.email ? `<button class="link small" data-rem="${esc(m.email)}">pedir remoção</button>` : ''}</td></tr>`).join('')}</tbody></table></div></section>
        <section class="card"><header><h2>${icon('plus')} Pedir acesso para um funcionário</h2></header><p class="muted small">O escritório aprova o pedido e o funcionário recebe o convite por e-mail.</p>
          <form class="grid-form" id="eqF"><div class="fld"><label>Nome completo</label><input name="nome" required></div><div class="fld"><label>E-mail</label><input name="email" type="email" required></div><div class="fld"><label>WhatsApp</label><input name="tel" inputmode="tel" placeholder="83 99999.9999"></div><div class="fld full right"><button class="btn primary">${icon('upload')} Enviar pedido ao escritório</button></div></form></section>
        ${d.pedidos.length ? `<section class="card"><header><h2>⏳ Pedidos aguardando o escritório</h2></header><ul class="plain">${d.pedidos.map(p => `<li>${p.tipo === 'remover' ? 'Remover' : 'Incluir'} <b>${esc(p.nome || p.email)}</b> (${esc(p.email)}) · ${fmtDateTime(p.em)} <button class="link small" data-cancel="${p.id}">cancelar</button></li>`).join('')}</ul></section>` : ''}`;
      const pedir = async (o, btn) => { if (btn) btn.disabled = true; try { d.pedidos = await api('equipePedido', { empresaId: e.id, ...o }); UI.toast('Pedido enviado ao escritório.', 'ok'); desenha(); } catch (err) { if (btn) btn.disabled = false; UI.toast(err.message, 'bad'); } };
      $('#eqF', host).onsubmit = ev => { ev.preventDefault(); const f = ev.target; pedir({ nome: f.nome.value.trim(), email: f.email.value.trim(), telefone: f.tel.value.trim(), tipo: 'incluir' }, $('button', f)); };
      $$('[data-rem]', host).forEach(b => b.onclick = () => confirm(`Pedir ao escritório a remoção do acesso de ${b.dataset.rem}?`) && pedir({ email: b.dataset.rem, tipo: 'remover' }, b));
      $$('[data-cancel]', host).forEach(b => b.onclick = () => pedir({ cancelar: b.dataset.cancel }, b));
    };
    desenha();
  }
};
/* =====================================================================
   PAINEL DA DIRETORIA (portal da empresa, só consulta)
   Carteira, receita, custos, margem e riscos em dinheiro, calculados com
   o que o escritório apurou (contratos, folha do DP, custos lançados e
   remessas aprovadas).
   ===================================================================== */
const Diretoria = {
  f: { esfera: '', orgao: '' },
  esfera: c => String(c.grupo || '').split(/ [–-] /)[0].trim() || 'Não informada',
  orgao: c => tomadorBase(c),
  mi(v) { v = num(v) || 0; return Math.abs(v) >= 1e6 ? 'R$ ' + NUM.format(+(v / 1e6).toFixed(2)) + ' mi' : Math.abs(v) >= 1e4 ? 'R$ ' + NUM.format(+(v / 1e3).toFixed(1)) + ' mil' : fmtMoney(v); },
  vigente: c => !/^(encerrad|rescindid)|licita/i.test(c.status || '') && (!isISO(c.fim) || daysUntil(c.fim) >= 0),
  /** custo mensal apurado do contrato: a última competência com folha (DP) ou custos lançados */
  custos(e) {
    const mo = empRecs('maoDeObra', e.id).filter(m => /^\d{4}-\d{2}$/.test(m.competencia || '') && (num(m.custoApurado) || num(m.beneficios)));
    const fi = empRecs('financeiro', e.id).filter(f => /^\d{4}-\d{2}$/.test(f.competencia || '') && /^(Custo|Tributo)$/.test(f.tipo || ''));
    const por = {};
    const add = (cod, comp, v) => { const o = por[cod] = por[cod] || {}; o[comp] = (o[comp] || 0) + (v || 0); };
    mo.forEach(m => add(m.contrato, m.competencia, (num(m.custoApurado) || 0) + (num(m.beneficios) || 0)));
    fi.forEach(f => add(f.contrato, f.competencia, num(f.realizado) ?? num(f.previsto) ?? 0));
    const out = {}; let base = '';
    Object.entries(por).forEach(([cod, comps]) => { const k = Object.keys(comps).sort().pop(); out[cod] = { valor: comps[k], comp: k }; if (k > base) base = k; });
    return { por: out, base };
  },
  /** contratado × faturado × recebido por competência (remessas aprovadas) */
  fluxo(e, cs) {
    const fr = empRecs('financeiro', e.id).filter(f => /Faturamento \(remessa\)/.test(f.grupo || '') && /^\d{4}-\d{2}$/.test(f.competencia || ''));
    const comps = [...new Set(fr.map(f => f.competencia))].sort().slice(-6);
    return comps.map(k => ({ k, cont: cs.filter(c => (!isISO(c.inicio) || c.inicio.slice(0, 7) <= k) && (!isISO(c.fim) || c.fim.slice(0, 7) >= k)).reduce((s, c) => s + (num(c.valorMensal) || 0), 0),
      fat: fr.filter(f => f.competencia === k).reduce((s, f) => s + (num(f.previsto) || 0), 0), rec: fr.filter(f => f.competencia === k).reduce((s, f) => s + (num(f.realizado) || 0), 0) }));
  },
  dados(e) {
    const todos = empRecs('contratos', e.id).filter(c => !/licita/i.test(c.status || ''));
    const cs = todos.filter(c => (!Diretoria.f.esfera || Diretoria.esfera(c) === Diretoria.f.esfera) && (!Diretoria.f.orgao || Diretoria.orgao(c) === Diretoria.f.orgao));
    const vig = cs.filter(Diretoria.vigente), C = Diretoria.custos(e);
    const linhas = vig.map(c => { const m = num(c.valorMensal) || 0, k = C.por[c.codigo]; return { c, m, a: num(c.valorAnual) || m * 12, custo: k ? k.valor : null, mg: k && m ? (m - k.valor) / m : null }; }).sort((a, b) => b.m - a.m);
    const comCusto = linhas.filter(l => l.custo !== null), tm = linhas.reduce((s, l) => s + l.m, 0), tmc = comCusto.reduce((s, l) => s + l.m, 0), tc = comCusto.reduce((s, l) => s + l.custo, 0);
    const fl = Diretoria.fluxo(e, cs), aReceber = empRecs('financeiro', e.id).filter(f => /Faturamento \(remessa\)/.test(f.grupo || '')).reduce((s, f) => s + Math.max(0, (num(f.previsto) || 0) - (num(f.realizado) || 0)), 0);
    const base = [C.base, ...fl.map(x => x.k)].filter(Boolean).sort().pop() || '';
    return { todos, cs, vig, linhas, comCusto, tm, tmc, tc, fl, aReceber, base };
  },
  render(host, e) {
    const D = Diretoria.dados(e), F = Diretoria.f, mi = Diretoria.mi;
    const esferas = [...new Set(D.todos.map(Diretoria.esfera))].sort(), orgaos = [...new Set(D.todos.map(Diretoria.orgao))].sort();
    const dd = c => isISO(c.fim) ? daysUntil(c.fim) : 9999;
    const v90 = D.vig.filter(c => dd(c) <= 90), v180 = D.vig.filter(c => dd(c) <= 180), vencidos = D.cs.filter(c => !/^(encerrad|rescindid)/i.test(c.status || '') && isISO(c.fim) && daysUntil(c.fim) < 0);
    const neg = D.linhas.filter(l => l.mg !== null && l.mg < 0), achAlto = empRecs('achados', e.id).filter(a => achadoAberto(a) && /alto|crít/i.test(a.risco || '')).length;
    // receita contratada nos próximos 12 meses
    const d0 = new Date(); d0.setDate(1); const meses = Array.from({ length: 12 }, (_, i) => { const x = new Date(d0); x.setMonth(d0.getMonth() + i); const k = x.toISOString().slice(0, 7); return { k, v: D.vig.filter(c => (!isISO(c.fim) || c.fim.slice(0, 7) >= k) && (!isISO(c.inicio) || c.inicio.slice(0, 7) <= k)).reduce((s, c) => s + (num(c.valorMensal) || 0), 0) }; });
    const mx = Math.max(...meses.map(m => m.v), 1);
    // concentração e esfera
    const soma = key => { const o = {}; D.vig.forEach(c => { const k = key(c); o[k] = (o[k] || 0) + (num(c.valorMensal) || 0); }); return Object.entries(o).sort((a, b) => b[1] - a[1]); };
    const orgS = soma(Diretoria.orgao), top = orgS.slice(0, 5), topP = D.tm ? top.reduce((s, x) => s + x[1], 0) / D.tm : 0, esfS = soma(Diretoria.esfera);
    const hb = (l, v, w, txt) => `<div class="dr-hb"><span title="${esc(l)}">${esc(l)}</span><i style="width:${Math.max(2, w * 100).toFixed(0)}%"></i><b>${txt}</b></div>`;
    // linha contratado × faturado × recebido
    let fluxoSvg = '<p class="muted small">As remessas mensais aprovadas pelo escritório alimentam este gráfico.</p>';
    if (D.fl.length) {
      const W = 520, H = 170, vs = D.fl.flatMap(x => [x.cont, x.fat, x.rec]), hi = Math.max(...vs) * 1.05 || 1, lo = Math.min(...vs) * 0.9;
      const X = i => 40 + i * (W - 60) / Math.max(1, D.fl.length - 1), Y = v => H - 22 - (v - lo) / ((hi - lo) || 1) * (H - 40);
      const pl = k => D.fl.map((x, i) => `${X(i).toFixed(0)},${Y(x[k]).toFixed(0)}`).join(' ');
      fluxoSvg = `<svg viewBox="0 0 ${W} ${H}" class="dr-ln"><polyline points="${pl('cont')}" class="l1"/><polyline points="${pl('fat')}" class="l2"/><polyline points="${pl('rec')}" class="l3"/>${D.fl.map((x, i) => `<text x="${X(i).toFixed(0)}" y="${H - 4}">${fmtCompShort(x.k)}</text>`).join('')}</svg><div class="dr-lgd"><span><i style="background:#9aa3b5"></i>Contratado</span><span><i style="background:var(--s1)"></i>Faturado</span><span><i style="background:#b08a3e"></i>Recebido</span></div>`;
    }
    // linha do tempo
    const gs = D.cs.filter(c => isISO(c.inicio) || isISO(c.fim)).sort((a, b) => String(a.fim || '9999').localeCompare(String(b.fim || '9999')));
    const t0 = Math.min(...gs.map(c => +new Date(c.inicio || c.fim) - (c.inicio ? 0 : 365 * 864e5)), Date.now() - 365 * 864e5), t1 = Math.max(...gs.map(c => +new Date(c.fim || Date.now() + 730 * 864e5)), Date.now() + 365 * 864e5);
    const px = t => ((t - t0) / (t1 - t0) * 100).toFixed(2);
    const gantt = gs.map(c => { const a = c.inicio ? +new Date(c.inicio) : +new Date(c.fim) - 365 * 864e5, b = c.fim ? +new Date(c.fim) : t1, d = dd(c), cl = /^(encerrad|rescindid)/i.test(c.status || '') ? 'enc' : d < 0 ? 'ven' : d <= 30 ? 'r30' : d <= 90 ? 'r90' : 'ok';
      return `<div class="dr-gr"><span class="gl" title="${esc(c.tomador || '')}"><b>${esc(c.codigo || '')}</b> ${esc(Diretoria.orgao(c))}</span><span class="gt"><i class="${cl}" style="left:${px(a)}%;width:${Math.max(0.8, px(b) - px(a))}%"></i><em style="left:${px(Date.now())}%"></em></span><span class="gd">${c.fim ? fmtDate(c.fim).slice(0, 6) + fmtDate(c.fim).slice(8) : '—'}</span></div>`; }).join('');
    const pct = v => v === null ? '—' : fmtPct(v);
    host.innerHTML = `<div class="dr" id="drRoot">
      <div class="dr-top"><div><h2>Visão da carteira</h2><p class="muted small">${D.base ? `Dados apurados até a competência <b>${fmtComp(D.base)}</b>` : 'Ainda sem competências apuradas (folha, custos ou remessas)'} · atualizado em ${fmtDate(todayISO())}</p></div>
        <div class="dr-flt"><select id="drEsf"><option value="">Todas as esferas</option>${esferas.map(x => `<option ${x === F.esfera ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select><select id="drOrg"><option value="">Todos os órgãos</option>${orgaos.map(x => `<option ${x === F.orgao ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select><button class="btn ghost sm" id="drPdf">${icon('printer')} PDF executivo</button><button class="btn ghost sm" id="drXls">${icon('download')} Excel</button></div></div>
      <div class="kpis">
        ${kpi('Contratos vigentes', D.vig.length, `de ${D.cs.length} no cadastro`)}
        ${kpi('Receita mensal contratada', mi(D.tm), `${mi(D.tm * 12)} por ano`, 'ok')}
        ${kpi('Custo mensal apurado', D.comCusto.length ? mi(D.tc) : '—', D.comCusto.length ? `${D.comCusto.length} de ${D.linhas.length} contratos com custo` : 'aguardando folha/custos do mês')}
        ${kpi('Margem bruta', D.comCusto.length && D.tmc ? fmtPct((D.tmc - D.tc) / D.tmc) : '—', D.comCusto.length ? `${mi((D.tmc - D.tc) * 12)} por ano` : 'sem custo apurado', D.tmc && D.tmc - D.tc < 0 ? 'bad' : 'ok')}
        ${kpi('Vencem em 90 dias', v90.length, `${mi(v90.reduce((s, c) => s + (num(c.valorMensal) || 0), 0) * 12)}/ano em jogo`, v90.length ? 'warn' : '')}
        ${kpi('Margem negativa', neg.length, 'contrato(s) dando prejuízo', neg.length ? 'bad' : '')}
      </div>
      <div class="grid2">
        <section class="card"><header><h2>Receita contratada — próximos 12 meses</h2></header><p class="muted small">Soma dos valores mensais dos contratos vigentes em cada mês, pela data de fim atual. A queda mostra receita que depende de prorrogação.</p>
          <div class="dr-bars">${meses.map(m => `<div class="b" title="${fmtCompShort(m.k)}: ${fmtMoney(m.v)}"><i style="height:${(m.v / mx * 100).toFixed(0)}%"></i><span>${fmtCompShort(m.k)}</span></div>`).join('')}</div></section>
        <section class="card"><header><h2>Contratado × faturado × recebido</h2></header>${fluxoSvg}</section>
      </div>
      <div class="grid2">
        <section class="card"><header><h2>Concentração da receita</h2></header><p class="muted small">Os ${top.length} maiores órgãos respondem por <b>${fmtPct(topP)}</b> da receita mensal.</p>${top.map(([l, v]) => hb(l, v, v / (top[0]?.[1] || 1), mi(v * 12) + '/ano')).join('') || '<p class="muted">Sem contratos vigentes.</p>'}</section>
        <section class="card"><header><h2>Receita por esfera</h2></header>${esfS.map(([l, v]) => hb(l, v, D.tm ? v / D.tm : 0, fmtPct(D.tm ? v / D.tm : 0))).join('') || '<p class="muted">—</p>'}</section>
      </div>
      <section class="card"><header><h2>Linha do tempo das vigências</h2></header><p class="muted small"><i class="dr-dot ven"></i>vencido sem prorrogação · <i class="dr-dot r30"></i>até 30 dias · <i class="dr-dot r90"></i>até 90 dias · <i class="dr-dot ok"></i>em dia · linha = hoje</p><div class="dr-gantt">${gantt || '<p class="muted">Sem datas de vigência.</p>'}</div></section>
      <section class="card"><header><h2>Contratos: receita, custo e margem</h2></header>
        <div class="table-wrap"><table class="dt"><thead><tr><th>Contrato</th><th>Esfera</th><th>Fim</th><th class="n">Mensal</th><th class="n">Anual</th><th class="n">Custo mensal</th><th class="n">Margem</th></tr></thead><tbody>
        ${D.linhas.map(l => `<tr><td><b>${esc(l.c.codigo || '')}</b><small class="muted" style="display:block">${esc(l.c.tomador || '')}</small></td><td>${esc(Diretoria.esfera(l.c))}</td><td>${fmtDate(l.c.fim) || '—'}</td><td class="n">${fmtMoney(l.m)}</td><td class="n">${fmtMoney(l.a)}</td><td class="n">${l.custo === null ? '<span class="muted">—</span>' : fmtMoney(l.custo)}</td><td class="n ${l.mg !== null && l.mg < 0 ? 't-bad' : ''}">${pct(l.mg)}</td></tr>`).join('')}
        </tbody><tfoot><tr><td><b>Total</b></td><td></td><td></td><td class="n"><b>${fmtMoney(D.tm)}</b></td><td class="n"><b>${fmtMoney(D.linhas.reduce((s, l) => s + l.a, 0))}</b></td><td class="n"><b>${D.comCusto.length ? fmtMoney(D.tc) : '—'}</b></td><td class="n"><b>${D.comCusto.length && D.tmc ? fmtPct((D.tmc - D.tc) / D.tmc) : '—'}</b></td></tr></tfoot></table></div>
        ${D.linhas.length > D.comCusto.length ? `<p class="muted small">“—” no custo: contrato ainda sem folha ou custos apurados pelo escritório.</p>` : ''}</section>
      <section class="card"><header><h2>Riscos em dinheiro</h2></header><div class="dr-risk">
        <div><b>${mi(D.aReceber)}</b><span>faturado e ainda não recebido (remessas aprovadas)</span></div>
        <div><b>${v180.length}</b><span>contratos vencem em 180 dias · ${mi(v180.reduce((s, c) => s + (num(c.valorMensal) || 0), 0) * 12)}/ano</span></div>
        <div><b>${vencidos.length}</b><span>contratos com vigência vencida sem termo de prorrogação</span></div>
        <div><b>${achAlto}</b><span>pontos de risco alto em aberto no plano de ação</span></div>
      </div></section></div>`;
    $('#drEsf', host).onchange = ev => { F.esfera = ev.target.value; Diretoria.render(host, e); };
    $('#drOrg', host).onchange = ev => { F.orgao = ev.target.value; Diretoria.render(host, e); };
    $('#drPdf', host).onclick = () => Diretoria.pdf(host, e);
    $('#drXls', host).onclick = () => {
      const sub = `${e.razao || e.fantasia} — painel da diretoria em ${fmtDateTime(new Date())}`;
      download(XLSX.write([
        { name: 'Contratos', title: 'CONTRATOS — RECEITA, CUSTO E MARGEM', subtitle: sub, headers: ['Contrato', 'Órgão', 'Esfera', 'Início', 'Fim', 'Mensal (R$)', 'Anual (R$)', 'Custo mensal (R$)', 'Margem (%)'], types: ['text', 'text', 'text', 'text', 'text', 'money', 'money', 'money', 'num'],
          rows: D.linhas.map(l => [l.c.codigo, l.c.tomador, Diretoria.esfera(l.c), fmtDate(l.c.inicio), fmtDate(l.c.fim), l.m, l.a, l.custo ?? '', l.mg === null ? '' : +(l.mg * 100).toFixed(1)]) },
        { name: 'Receita mensal', title: 'CONTRATADO × FATURADO × RECEBIDO', subtitle: sub, headers: ['Competência', 'Contratado (R$)', 'Faturado (R$)', 'Recebido (R$)'], types: ['text', 'money', 'money', 'money'], rows: D.fl.map(x => [fmtComp(x.k), x.cont, x.fat, x.rec]) },
        { name: 'Próximos 12 meses', title: 'RECEITA CONTRATADA — PRÓXIMOS 12 MESES', subtitle: sub, headers: ['Mês', 'Receita contratada (R$)'], types: ['text', 'money'], rows: meses.map(m => [fmtComp(m.k), m.v]) }
      ]), `Diretoria_${(e.fantasia || e.razao).replace(/[^\w]+/g, '_')}_${todayISO()}.xlsx`);
    };
  },
  /** PDF executivo: abre o painel numa janela de impressão (salvar como PDF) */
  pdf(host, e) {
    const w = window.open('', '_blank'); if (!w) return UI.toast('Permita a abertura de janelas para gerar o PDF.', 'warn');
    const css = [...document.querySelectorAll('style')].map(s => s.textContent).join('\n');
    w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Painel da Diretoria — ${esc(e.fantasia || e.razao)}</title><style>${css}
      body{background:#fff!important;padding:18px}.dr-flt,.no-print{display:none!important}.card{break-inside:avoid;box-shadow:none!important}@page{size:A4;margin:12mm}</style></head>
      <body class="client"><div class="pdf-h"><img src="${BRAND.logoDark}" alt="" style="height:54px"><div><b style="font:700 20px var(--serif)">${esc(e.fantasia || e.razao)}</b><div class="muted small">Painel executivo da diretoria · ${fmtDateTime(new Date())} · ${esc(escritorio().nome || 'Amorim Firmo')}</div></div></div>${$('#drRoot', host).outerHTML}</body></html>`);
    w.document.close(); setTimeout(() => { w.focus(); w.print(); }, 600);
  }
};
/* =====================================================================
   CONTENCIOSO ADMINISTRATIVO — demandas extrajudiciais
   (cartórios de notas, registro civil, registro de imóveis, prefeitura,
   INSS, Detran, fisco, órgãos públicos). Reaproveita andamentos
   (movimentos.demandaId) e prazos/exigências (prazos.demandaId).
   ===================================================================== */
const Adm = {
  optTipos(sel) {
    const g = {}; ADM_TIPOS.forEach(([t, o]) => (g[o] = g[o] || []).push(t));
    return `<option value="">— escolha —</option>` + Object.entries(g).map(([o, ts]) => `<optgroup label="${esc(o)}">${ts.map(t => `<option ${t === sel ? 'selected' : ''}>${esc(t)}</option>`).join('')}</optgroup>`).join('');
  },
  tom: s => /Deferido|Concluído/.test(s || '') ? 'good' : /Indeferido/.test(s || '') ? 'critical' : /exigência|recurso/i.test(s || '') ? 'serious' : /Aguardando/.test(s || '') ? 'warn' : /Arquivado/.test(s || '') ? 'neutral' : 'info',
  st: d => `<span class="pill ${Adm.tom(d.status)}">${esc(d.status || 'Em preparação')}</span>`,
  abertas: () => DB.where('demandas', admAberta),
  /** prazos/exigências em aberto das demandas */
  prazos: () => DB.where('prazos', p => p.demandaId && !p.concluido && isISO(p.data)).sort((a, b) => (a.data + (a.hora || '')).localeCompare(b.data + (b.hora || ''))),

  /* ---------- lista ---------- */
  list(v) {
    App.crumbs([{ t: 'Contencioso administrativo' }, { t: 'Demandas' }]);
    const l = DB.all('demandas');
    const rows = l.map(d => ({ ...d, _cli: clienteNomes(d) || '—', _grupo: ADM_GRUPO(d.tipo), _st: d.status || 'Em preparação' }));
    v.innerHTML = `<div class="page-h"><div><span class="eyebrow">Contencioso administrativo</span><h1>${icon('stamp', 'h-ic')} Demandas administrativas</h1><p class="muted">Procedimentos extrajudiciais e administrativos: cartórios, prefeitura, INSS, Detran, fisco e demais órgãos públicos.</p></div>
      <div class="actions"><button class="btn ghost" id="dAt">${icon('briefcase')} Novo atendimento</button><button class="btn primary" id="dNova">${icon('plus')} Nova demanda</button></div></div>
      ${Adm.kpis()}
      <section class="card flush" id="dTbl"></section>`;
    dataTable($('#dTbl'), {
      id: 'demandas', rows, schema: { fields: [F('_cli', 'Cliente'), F('tipo', 'Tipo de demanda'), F('_grupo', 'Órgão (grupo)'), F('orgao', 'Órgão / cartório'), F('numero', 'Protocolo'), F('_st', 'Situação'), F('dataProtocolo', 'Protocolado em', 'date')] },
      cols: ['_cli', 'tipo', 'orgao', 'numero', '_st', 'dataProtocolo'],
      filters: [{ k: '_st', label: 'Situação', opts: ADM_STATUS }, { k: '_grupo', label: 'Órgão', opts: [...new Set(ADM_TIPOS.map(t => t[1]))] }],
      onOpen: d => location.hash = '#/demanda/' + d.id, emptyMsg: 'Nenhuma demanda administrativa. Cadastre direto (“Nova demanda”) ou comece por um atendimento.'
    });
    $('#dNova').onclick = () => Adm.edit(null);
    $('#dAt').onclick = () => Atend.novo(null, 'administrativo');
  },
  kpis() {
    const ab = Adm.abertas(), pz = Adm.prazos(), p7 = pz.filter(p => daysUntil(p.data) <= 7), atr = pz.filter(p => daysUntil(p.data) < 0);
    const exig = ab.filter(d => d.status === 'Com exigência');
    return `<div class="kpis">
      ${kpi('Demandas em andamento', ab.length, [...new Set(ab.map(d => ADM_GRUPO(d.tipo)))].map(g => `${g} ${ab.filter(d => ADM_GRUPO(d.tipo) === g).length}`).join(' · ') || 'nenhuma', '', '#/administrativo')}
      ${kpi('Com exigência', exig.length, exig.length ? 'cumprir para não perder o protocolo' : 'nenhuma pendente', exig.length ? 'warn' : '', '#/administrativo')}
      ${kpi('Prazos em 7 dias', p7.length, atr.length ? `<b class="t-bad">${atr.length} em atraso</b>` : 'nenhum em atraso', atr.length ? 'bad' : '', '#/agenda')}
      ${(n => kpi('Aguardando protocolo', n, n ? 'informar o nº após dar entrada' : 'nenhuma pendente', n ? 'warn' : '', '#/administrativo'))(ab.filter(d => !d.numero).length)}
      ${kpi('Concluídas / deferidas', DB.where('demandas', d => /Deferido|Concluído/.test(d.status || '')).length, 'desde o início')}
    </div>`;
  },

  /* ---------- cadastro ---------- */
  edit(d, base = {}) {
    const rec = d || { status: 'Em preparação', responsavel: escritorio().advogado || '', ...base };
    const m = UI.editRecord('demandas', rec, { title: d ? 'Editar demanda administrativa' : 'Nova demanda administrativa', onSaved: s => { location.hash = '#/demanda/' + s.id; App.render(); } });
    const t = $('#f_tipo', m); if (t) t.innerHTML = Adm.optTipos(rec.tipo);
    return m;
  },

  /* ---------- detalhe ---------- */
  detail(v, id) {
    const d = DB.get('demandas', id);
    if (!d) { v.innerHTML = `<div class="empty">${icon('alert')}<p>Demanda não encontrada.</p></div>`; return; }
    App.crumbs([{ t: 'Contencioso administrativo', href: '/administrativo' }, { t: d.tipo || 'Demanda' }]);
    const movs = DB.where('movimentos', m => m.demandaId === id).sort((a, b) => String(b.data).localeCompare(String(a.data)) || String(b.createdAt).localeCompare(String(a.createdAt)));
    const prazos = DB.where('prazos', x => x.demandaId === id).sort((a, b) => String(a.data).localeCompare(String(b.data)));
    const clientes = (d.clienteIds || []).map(c => DB.get('clientes', c)).filter(Boolean);
    const at = DB.get('atendimentos', d.atendimentoId) || DB.all('atendimentos').find(a => a.demandaId === id || (a.demandaIds || []).includes(id));
    const rel = at ? Atend.demandas(at).filter(x => x.id !== id) : [];
    const pend = !d.numero && !/Deferido|Indeferido|Concluído|Arquivado/.test(d.status || '');
    v.innerHTML = `
    <div class="proc-h"><div>
        <div class="proc-tags">${pill(ADM_GRUPO(d.tipo))} ${Adm.st(d)} ${at ? `<a class="tag" href="#/atendimento/${at.id}">${icon('link')} atendimento</a>` : ''}</div>
        <h1 class="at-tit">${esc(d.tipo || 'Demanda administrativa')}</h1>
        <p class="proc-sub">${esc(d.orgao || 'Órgão não informado')}${d.numero ? ` · protocolo <span class="mono">${esc(d.numero)}</span>` : ''}</p>
        <p class="proc-parts"><b>${esc(clientes.map(c => c.nome).join(', ') || 'Cliente não vinculado')}</b>${d.interessados ? ` <span class="muted">· ${esc(d.interessados)}</span>` : ''}</p></div>
      <div class="actions wrap">
        <select class="input" id="dSt" title="Situação" style="width:auto">${ADM_STATUS.map(s => `<option ${s === (d.status || 'Em preparação') ? 'selected' : ''}>${s}</option>`).join('')}</select>
        <button class="btn ghost" id="dEdit">${icon('edit')} Editar</button>
        <button class="btn ghost" id="dPrev">${icon('eye')} Ver como o cliente</button>
      </div></div>
    ${pend ? `<section class="card prot-pend"><header><h2>${icon('clock')} Protocolo pendente</h2></header>
      <p class="muted small">Quando a documentação der entrada em ${esc(d.orgao || 'o órgão')}, informe o número e a data. Enquanto isso, a demanda segue normalmente: dá para lançar andamentos, prazos e exigências.</p>
      <div class="btn-row"><input class="input" id="dProt" placeholder="Nº do protocolo" style="max-width:240px"><input class="input" id="dProtD" type="date" value="${todayISO()}" style="max-width:170px"><button class="btn primary" id="dProtOk">${icon('check')} Registrar protocolo</button></div></section>` : ''}
    <section class="card dados-card"><header><h2>${icon('file')} Dados da demanda</h2></header>
      <dl class="dl cols">
        <dt>Cliente(s)</dt><dd>${clientes.map(c => `<a href="#/clientes?c=${c.id}">${esc(c.nome)}</a>`).join(', ') || '—'}</dd>
        <dt>Órgão / cartório</dt><dd>${esc(d.orgao || '—')}</dd>
        <dt>Protocolo</dt><dd>${esc(d.numero || '—')}${d.dataProtocolo ? ' em ' + esc(fmtDate(d.dataProtocolo)) : ''}</dd>
        <dt>Emolumentos e custas</dt><dd>${esc(fmtMoney(d.custas) || '—')}</dd>
        <dt>Responsável</dt><dd>${esc(d.responsavel || '—')}</dd><dt>Honorários</dt><dd>${esc(d.honorarios || '—')}</dd>
        <dt>Aviso ao cliente</dt><dd>${d.notificarCliente ? (clientes.some(c => c.email) ? 'por e-mail a cada andamento' : '<span class="t-warn">ligado, mas sem e-mail do cliente</span>') : 'desativado'}</dd>
      </dl>
      ${d.obs ? `<div class="note-box"><span class="lbl">Anotações internas</span>${esc(d.obs)}</div>` : ''}
    </section>
    <div class="grid-main">
      <section class="card">
        <header><h2>${icon('history')} Andamentos</h2><div class="hdr-actions"><span class="muted small">${movs.filter(m => m.visivelCliente).length} de ${movs.length} visíveis ao cliente</span><button class="btn ghost sm" id="mAdd">${icon('plus')} Lançar</button></div></header>
        ${movs.length ? `<ol class="timeline">${movs.map(m => `<li class="${m.visivelCliente ? '' : 'hidden-mov'}"><span class="tl-dot"></span><div class="tl-head"><time>${esc(fmtDate(m.data))}</time><span class="badge soft">Escritório</span><span class="sp"></span><button class="icon-btn sm" data-vis="${m.id}" title="${m.visivelCliente ? 'Visível ao cliente — clique para ocultar' : 'Oculto do cliente — clique para mostrar'}">${icon(m.visivelCliente ? 'eye' : 'eyeOff')}</button><button class="icon-btn sm" data-mov="${m.id}" title="Editar">${icon('edit')}</button></div><b class="tl-t">${esc(m.titulo)}</b>${m.descricao ? `<p>${esc(m.descricao)}</p>` : ''}${m.explicacao ? `<p class="explain">${icon('user')} <span>${esc(m.explicacao)}</span></p>` : ''}</li>`).join('')}</ol>` : `<div class="empty sm">${icon('history')}<p>Nenhum andamento. Registre protocolo, exigências, notas devolutivas, decisões e a conclusão.</p></div>`}
      </section>
      <div class="col">
        <section class="card"><header><h2>${icon('calendar')} Prazos e exigências</h2><button class="btn ghost sm" id="aAdd">${icon('plus')} Novo</button></header>
          ${prazos.length ? `<ul class="agenda-list compact">${prazos.map(Views.agendaItem).join('')}</ul>` : '<p class="muted small">Nenhum prazo ou exigência. Lance aqui o prazo para cumprir nota devolutiva, recorrer ou retirar o documento.</p>'}</section>
        ${rel.length ? `<section class="card"><header><h2>${icon('link')} Procedimentos relacionados</h2></header><p class="muted small">Mesmo caso, em outros órgãos.</p><ul class="plain">${rel.map(x => `<li><a href="#/demanda/${x.id}">${icon('stamp')} ${esc(x.orgao || x.tipo || 'Demanda')}</a> ${Adm.st(x)}${x.numero ? ` <span class="muted small mono">${esc(x.numero)}</span>` : ' <span class="muted small">protocolo pendente</span>'}</li>`).join('')}</ul></section>` : ''}
        ${Adm.docsHtml(d, at, clientes)}
      </div>
    </div>`;
    $('#dSt').onchange = async e => {
      const st = e.target.value; await DB.save('demandas', { ...d, status: st });
      await DB.save('movimentos', { demandaId: d.id, data: todayISO(), titulo: 'Situação: ' + st, origem: 'escritorio', visivelCliente: true });
      UI.toast('Situação atualizada e registrada nos andamentos.'); App.render(true);
    };
    $('#dEdit').onclick = () => Adm.edit(d);
    $('#dProtOk')?.addEventListener('click', async () => {
      const n = $('#dProt').value.trim(), dt = $('#dProtD').value || todayISO(); if (!n) return UI.toast('Informe o número do protocolo.', 'bad');
      await DB.save('demandas', { ...d, numero: n, dataProtocolo: dt, status: /Em preparação|Aguardando protocolo/.test(d.status || '') || !d.status ? 'Protocolado' : d.status });
      await DB.save('movimentos', { demandaId: d.id, data: dt, titulo: 'Requerimento protocolado sob o nº ' + n, descricao: d.orgao || '', origem: 'escritorio', visivelCliente: true });
      UI.toast('Protocolo registrado.'); App.render(true);
    });
    $('#dPrev').onclick = () => { if (!clientes.length) return UI.toast('Vincule um cliente à demanda.', 'warn'); Portal.preview(clientes[0].id, d.id); };
    $('#mAdd').onclick = () => Adm.editMov(null, d);
    $('#aAdd').onclick = () => Adm.editPrazo(null, d.id);
    $$('[data-mov]', v).forEach(b => b.onclick = () => Adm.editMov(DB.get('movimentos', b.dataset.mov), d));
    $$('[data-vis]', v).forEach(b => b.onclick = async () => { const m = DB.get('movimentos', b.dataset.vis); m.visivelCliente = !m.visivelCliente; await DB.save('movimentos', m); App.render(true); });
    $$('[data-done]', v).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); Views.toggleDone(b.dataset.done); });
  },
  /** documentos lidos ao vivo: pessoais (cadastro do cliente) e do caso (atendimento + os juntados à demanda) */
  docsHtml(d, at, clientes) {
    const item = x => `<li>${icon('file')} ${x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(x.tipo || x.nome)}</a>` : `<span>${esc(x.tipo || x.nome)}</span> <small class="t-warn">sem arquivo no Drive</small>`}${x.tipo ? ` <small class="muted">${esc(x.nome)}</small>` : ''}</li>`;
    const pess = clientes.flatMap(c => (c.documentos || []).map(x => ({ ...x, tipo: (clientes.length > 1 ? c.nome.split(' ')[0] + ' — ' : '') + (x.tipo || '') })));
    const caso = [], vistos = new Set();
    [...((at && at.documentos) || []), ...(d.arquivos || [])].forEach(x => { const k = String(x.link || x.fileId || x.nome).replace(/[?#].*$/, '').replace(/\/(view|edit).*$/, ''); if (!vistos.has(k)) { vistos.add(k); caso.push(x); } });
    const pasta = (at && at.pastaLink) ? ` <a class="link small" href="${esc(at.pastaLink)}" target="_blank" rel="noopener">${icon('link')} pasta</a>` : '';
    return `<section class="card"><header><h2>${icon('file')} Documentos</h2></header>
      <h4 class="sec">Documentos pessoais (${pess.length})${clientes[0]?.pastaDocs ? ` <a class="link small" href="${esc(clientes[0].pastaDocs)}" target="_blank" rel="noopener">${icon('link')} pasta</a>` : ''}</h4>
      ${pess.length ? `<ul class="plain files">${pess.map(item).join('')}</ul>` : `<p class="muted small">Nenhum. Junte RG, CPF e comprovante de residência no cadastro do cliente (Clientes › Editar).</p>`}
      <h4 class="sec">Documentos do caso (${caso.length})${pasta}</h4>
      ${caso.length ? `<ul class="plain files">${caso.map(item).join('')}</ul>` : '<p class="muted small">Nenhum documento do caso.</p>'}
      ${at ? `<p class="muted small"><a href="#/atendimento/${at.id}/fatos">${icon('plus')} juntar documentos do caso</a></p>` : ''}</section>`;
  },
  editMov(m, d) { UI.editRecord('movimentos', m || { data: todayISO(), visivelCliente: true, origem: 'escritorio' }, { extraBase: { demandaId: d.id }, title: m ? 'Editar andamento' : 'Lançar andamento' }); },
  editPrazo(x, demandaId) { UI.editRecord('prazos', x || { tipo: 'Exigência', data: todayISO(), visivelCliente: false }, { extraBase: { demandaId }, title: x ? 'Editar prazo' : 'Novo prazo ou exigência' }); },

  /* ---------- visão geral (aba Administrativo do Contencioso) ---------- */
  painelHtml() {
    const ab = Adm.abertas(), pz = Adm.prazos();
    const movs = DB.where('movimentos', m => m.demandaId).sort((a, b) => String(b.data).localeCompare(String(a.data))).slice(0, 8);
    const ats = DB.where('atendimentos', a => a.esfera === 'administrativo' && !/Protocolado|Concluído|Não prosseguiu/.test(a.status || ''));
    const grupos = [...new Set(ADM_TIPOS.map(t => t[1]))].map(g => ({ label: g, value: ab.filter(d => ADM_GRUPO(d.tipo) === g).length, color: 'var(--s2)' })).filter(x => x.value);
    return `
    <div class="pn-sec adm"><h2>${icon('stamp')} Administrativo</h2></div>
    <div class="pn-btns"><button class="btn ghost" id="nDem">${icon('plus')} Nova demanda</button><button class="btn ghost" id="nAtAdm">${icon('briefcase')} Novo atendimento</button>${ats.length ? `<a class="btn ghost" href="#/adm-atendimentos">${icon('list')} ${ats.length} atendimento(s) em aberto</a>` : ''}</div>
    ${Adm.kpis()}
    <section class="card"><header><h2>${icon('stamp')} Demandas por órgão</h2><a href="#/administrativo" class="link">Ver todas</a></header>${grupos.length ? hbarHtml(grupos, v => String(v)) : `<div class="empty sm">${icon('stamp')}<p>Nenhuma demanda em andamento.</p></div>`}</section>
    <section class="card"><header><h2>${icon('calendar')} Prazos e exigências</h2><a href="#/agenda" class="link">Ver agenda</a></header>
      ${pz.length ? `<div data-mxw><ul class="agenda-list">${mxItens(pz.map(Views.agendaItem), 7)}</ul>${mxBtn(pz.length, 7, 'prazo(s)')}</div>` : `<div class="empty sm">${icon('calendar')}<p>Nenhum prazo ou exigência em aberto.</p></div>`}</section>
    <section class="card"><header><h2>${icon('history')} Últimos andamentos</h2></header>
      ${movs.length ? `<ul class="feed">${movs.map(m => { const d = DB.get('demandas', m.demandaId); return `<li><a href="#/demanda/${m.demandaId}"><time>${fmtDate(m.data)}</time><div><b>${esc(m.titulo)}</b><small>${esc(d ? (d.tipo || '') + ' · ' + clienteNomes(d) : '')}</small></div></a></li>`; }).join('')}</ul>` : `<div class="empty sm">${icon('history')}<p>Os andamentos das demandas aparecerão aqui.</p></div>`}</section>`;
  },
  bindPainel(v) {
    $('#nDem', v).onclick = () => Adm.edit(null);
    $('#nAtAdm', v).onclick = () => Atend.novo(null, 'administrativo');
    $$('[data-done]', v).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); Views.toggleDone(b.dataset.done); });
  }
};
/* =====================================================================
   DOCUMENTOS PESSOAIS DO CLIENTE (RG, CPF, CNH, comprovante, certidões)
   Juntados no cadastro: vão para a pasta do cliente no Drive do escritório
   e a IA lê para completar nome, CPF, RG e endereço.
   ===================================================================== */
const CliDocs = {
  attach(m, rec) {
    const form = $('form', m); if (!form) return;
    if (!rec.id) rec.id = uid('cl');                         // pasta do cliente já existe antes de salvar
    rec.documentos = [...(rec.documentos || [])];
    form.insertAdjacentHTML('afterend', `<section class="cli-docs"><h4 class="sec">${icon('file')} Documentos pessoais <span class="muted small" id="cdN"></span>${rec.pastaDocs ? ` <a class="link small" href="${esc(rec.pastaDocs)}" target="_blank" rel="noopener">${icon('link')} pasta no Drive</a>` : ''}</h4>
      <div class="drop sm" id="cdDrop">${icon('upload')}<b>Arraste aqui ou escolha</b><span>RG, CPF, CNH, comprovante de residência, certidões — PDF ou foto. Vão para o Drive do escritório e a IA completa nome, CPF, RG e endereço.</span><button type="button" class="btn ghost sm" id="cdPick">Escolher arquivos</button><input type="file" id="cdFile" multiple hidden accept=".pdf,image/*"></div>
      <div id="cdSug"></div><ul class="at-docs" id="cdList"></ul></section>`);
    const lista = () => {
      $('#cdN', m).textContent = rec.documentos.length ? `(${rec.documentos.length})` : '';
      $('#cdList', m).innerHTML = rec.documentos.map((d, i) => `<li><div><b>${esc(d.tipo || 'Documento')}</b> ${d.link ? `<a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.nome)}</a>` : esc(d.nome)}${d.resumo ? `<small>${esc(d.resumo)}</small>` : d.erro ? `<small class="t-bad">${esc(d.erro)}</small>` : ''}${d.fileId && !d.resumo ? `<button type="button" class="btn ghost sm at-reler" data-cdr="${i}">${icon('sparkle')} Ler de novo com a IA</button>` : ''}</div><div class="at-doc-act">${d.fileId && d.resumo ? `<button type="button" class="icon-btn sm" data-cdr="${i}" title="Ler de novo e completar o cadastro">${icon('sync')}</button>` : ''}<button type="button" class="icon-btn sm" data-cdx="${i}" title="Tirar da lista (o arquivo continua no Drive)">${icon('trash')}</button></div></li>`).join('');
      $$('[data-cdx]', m).forEach(b => b.onclick = async () => { rec.documentos.splice(+b.dataset.cdx, 1); await gravar(); lista(); });
      $$('[data-cdr]', m).forEach(b => b.onclick = () => reler(+b.dataset.cdr, b));
    };
    // cliente já cadastrado: guarda a lista na hora (sem depender do "Salvar")
    const gravar = async () => { const cur = DB.get('clientes', rec.id); if (cur) await DB.save('clientes', { ...cur, documentos: rec.documentos, pastaDocs: rec.pastaDocs || cur.pastaDocs || '' }); };
    const ler = ia => ({ tipo: ia.tipoDocumento || '', resumo: ia.resumo || '', dados: { nome: ia.nome || '', cpf: ia.cpf || '', rg: ia.rg || '', orgao: ia.orgaoExpedidor || '', endereco: ia.endereco || '', nascimento: ia.dataNascimento || '' } });
    const sugs = [];
    const aplicar = (d) => {
      const x = d.dados || {}, comprov = /comprovante/i.test(d.tipo || '');
      const campos = [
        ['nome', 'Nome', comprov ? '' : x.nome],
        ['doc', 'CPF', onlyDigits(x.cpf).length === 11 ? fmtDoc(onlyDigits(x.cpf)) : ''],
        ['rg', 'RG', x.rg ? [x.rg, x.orgao].filter(Boolean).join(' ') : ''],
        ['endereco', 'Endereço', x.endereco]];
      const novos = [];
      campos.forEach(([k, lbl, v]) => {
        const el = $('#f_' + k, m); if (!el || !v) return;
        const igual = a => String(a || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        if (!el.value.trim()) { el.value = v; el.classList.add('ia-fill'); novos.push(lbl); }
        else if (igual(el.value) !== igual(v) && !(k === 'rg' && igual(el.value).includes(igual(x.rg)))) sugs.push({ k, lbl, v, de: d.tipo || d.nome });
      });
      return novos;
    };
    const sugHtml = () => {
      const u = sugs.filter((s, i) => sugs.findIndex(t => t.k === s.k && t.v === s.v) === i);
      $('#cdSug', m).innerHTML = u.length ? `<div class="notice soft">${icon('sparkle')}<div><b>A IA leu valores diferentes do cadastro.</b> Confira e use se estiverem certos:<ul class="cd-sug">${u.map((s, i) => `<li><span>${esc(s.lbl)}: <b>${esc(s.v)}</b> <small class="muted">(${esc(s.de)})</small></span><button type="button" class="btn ghost sm" data-cdu="${i}">Usar</button></li>`).join('')}</ul></div></div>` : '';
      $$('[data-cdu]', m).forEach(b => b.onclick = () => { const s = u[+b.dataset.cdu]; const el = $('#f_' + s.k, m); el.value = s.v; el.classList.add('ia-fill'); sugs.splice(sugs.findIndex(t => t.k === s.k && t.v === s.v), 1); sugHtml(); });
    };
    const avisar = novos => novos.length ? UI.toast('Preenchido pela IA: ' + novos.join(', ') + '. Confira e clique em Salvar.', 'ok', 6000) : null;
    const reler = async (i, b) => {
      const d = rec.documentos[i]; b.disabled = true; b.innerHTML = icon('sync', 'spin') + (b.classList.contains('icon-btn') ? '' : ' Lendo…');
      try { const ia = await apiT('reler', { fileId: d.fileId, nome: d.nome, modo: 'pessoal', leitura: null }, 340000); Object.assign(d, ler(ia)); delete d.erro; await gravar(); avisar(aplicar(d)); sugHtml(); }
      catch (e) { d.erro = 'Guardado no Drive; a IA não leu agora (' + e.message + ').'; UI.toast('IA: ' + e.message, 'warn', 7000); }
      lista();
    };
    const juntar = async files => {
      files = files.filter(f => f.size); if (!files.length) return;
      if (!Session.remote) return UI.toast('Juntar documentos exige o servidor conectado.', 'warn');
      const span = $('#cdDrop span', m), txt = span.textContent, novos = [];
      for (const [i, f] of files.entries()) {
        span.textContent = `Enviando e lendo ${i + 1} de ${files.length}: ${f.name}…`;
        const d = { nome: f.name, data: todayISO() };
        try {
          if (f.size > 30 * 1048576) throw new Error('arquivo acima de 30 MB');
          const nome = ($('#f_nome', m)?.value || rec.nome || 'Cliente').trim();
          const r = await juntarELer({ modo: 'pessoal', destino: { key: rec.id, nome: nome.slice(0, 100) }, nome: f.name, mime: f.type || 'application/octet-stream', base64: await Docs.b64(f), ler: /pdf|image/.test(f.type || f.name), leitura: await PdfLeve.preparar(f, { inicio: 6, fim: 2 }) }, s => span.textContent = `${f.name}: ${s}`);
          d.fileId = r.id; d.link = r.url; if (r.pasta) rec.pastaDocs = r.pasta;
          if (r.ia) { Object.assign(d, ler(r.ia)); novos.push(...aplicar(d)); }
          if (r.iaErro) d.erro = 'Guardado no Drive; a IA não leu agora (' + r.iaErro + ').';
        } catch (e) { d.erro = 'Não enviado: ' + e.message; }
        rec.documentos.push(d); lista();
      }
      span.textContent = txt; await gravar(); sugHtml(); avisar([...new Set(novos)]);
    };
    const dz = $('#cdDrop', m), inp = $('#cdFile', m);
    $('#cdPick', m).onclick = () => inp.click(); inp.onchange = () => { juntar([...inp.files]); inp.value = ''; };
    dz.ondragover = e => { e.preventDefault(); dz.classList.add('over'); }; dz.ondragleave = () => dz.classList.remove('over');
    dz.ondrop = e => { e.preventDefault(); dz.classList.remove('over'); juntar([...(e.dataTransfer.files || [])]); };
    lista();
  },
  /** lista para o detalhe do cliente */
  html(c) {
    const l = c.documentos || [];
    return `<h4 class="sec">Documentos pessoais (${l.length})${c.pastaDocs ? ` <a class="link small" href="${esc(c.pastaDocs)}" target="_blank" rel="noopener">${icon('link')} pasta no Drive</a>` : ''}</h4>${l.length ? `<ul class="plain">${l.map(d => `<li>${icon('file')} ${d.link ? `<a href="${esc(d.link)}" target="_blank" rel="noopener">${esc(d.tipo || d.nome)}</a>` : esc(d.tipo || d.nome)}${d.tipo ? ` <span class="muted small">${esc(d.nome)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="muted small">Nenhum documento. Junte RG, CPF e comprovante de residência em “Editar”.</p>'}`;
  }
};
/* =====================================================================
   AUDITORIA CONSULTIVA (IA) DOS CONTRATOS
   Ficha individual por contrato (lida dos PDFs: contrato, aditivos,
   apostilamentos, TR, planilhas), card de vigência e reajustes na ficha
   do contrato, análise em lote, quadro comparativo e planilha.
   ===================================================================== */
const AuditCons = {
  ITENS: [['reajuste', 'Reajuste'], ['repactuacao', 'Repactuação / apostilamento'], ['revisao', 'Revisão'], ['reequilibrio', 'Reequilíbrio econômico-financeiro']],
  NI: 'Não identificado',
  /** arquivos do contrato no Drive (inventário documental ligado ao contrato) */
  arquivos(e, c) {
    const vistos = new Set();
    // CCT vinculada de outra categoria (ex.: limpeza num contrato de cozinheiras) não vai para a leitura da IA
    return DocComum.doContrato({ ...c, empresaId: c.empresaId || e.id }).filter(d => !(d.cctInfo && c.sindicato && Controle.mesmoSind(c, d.cctInfo) === false)).map(d => ({ fileId: d.fileId || (String(d.link || '').match(/\/d\/([\w-]{20,})/) || [])[1], nome: d.arquivo || d.tipo || 'documento' }))
      .filter(a => a.fileId && !vistos.has(a.fileId) && vistos.add(a.fileId));
  },
  /** resumo em texto de tudo o que o sistema apurou, para a IA redigir o parecer conclusivo (sem PDFs) */
  resumoParecer(e, cs, rot) {
    const tx = h => String(h || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    const cf = X => !X ? '' : X.diverge ? ' [DIVERGE: ' + tx(X.diverge.txt || '') + ']' : X.ok ? ' [confere com o documento]' : X.nota ? ' [' + X.nota + ']' : '';
    const cut = (t, n = 500) => { t = typeof t === 'string' ? t : t ? JSON.stringify(t) : ''; return t.length > n ? t.slice(0, n) + '…' : t; };
    const regs = (col, c, f = () => true) => empRecs(col, e.id).filter(r => r.contrato === c.codigo && f(r)).length;
    const L = cs.map(c => {
      const a = c.auditoria || {}, id = a.identificacao || {}, G = AuditCons.vigCampos(c), X = AuditCons.valor(c), P = AuditCons.postosDoc(c), Pn = AuditCons.docPend(c), D = Controle.cctDoc(c), px = Controle.proxima ? Controle.proxima(c) : null;
      const docs = DocComum.doContrato(c).map(d => d.tipo ? `${d.tipo}${d.arquivo ? ' (' + d.arquivo + ')' : ''}` : d.arquivo).filter(Boolean);
      const l = [`### ${c.codigo} — Contrato nº ${c.numero || '?'} — ${tomadorBase(c)}${c.unidade ? ' — ' + c.unidade : ''}`,
        `Objeto: ${cut(id.objeto || c.objeto || 'não informado', 220)}${id.modalidade ? ' | Origem: ' + cut(id.modalidade, 160) : ''}`,
        `Situação (planilha/cadastro): ${c.status || '—'} | Análise da IA nos PDFs: ${c.auditoria && !a.manual ? 'feita em ' + String(a.em || '').slice(0, 10) : 'NÃO FEITA'}`,
        `Vigência atual (planilha): início ${c.inicio ? fmtDate(c.inicio) : 'não informado'}${cf(G.ini)} · término ${c.fim ? fmtDate(c.fim) : 'não informado'}${cf(G.fim)} · vigência total até ${c.vigTotalFim ? fmtDate(c.vigTotalFim) : 'não informada'}${cf(AuditCons.conf(c, 'vigTotal'))}${G.V?.marco?.rot ? ' · o contrato conta a vigência a partir da ' + G.V.marco.rot : ''}`,
        `Valor mensal (planilha): ${X.v !== null ? fmtMoney(X.v) : 'não informado'}${cf(X)} · global/anual: ${num(c.valorAnual) !== null ? fmtMoney(c.valorAnual) : num(a.valores?.global) !== null ? fmtMoney(a.valores.global) + ' (contrato)' : 'não informado'} · faturamento mensal: ${(F => F ? fmtMoney(F.v) + ' (' + (F.nota || 'sistema') + ')' : 'não informado')(AuditCons.fat(c))}`,
        `Postos: ${P ? P.txt + ' (' + P.nota + ')' : 'não identificados'}`,
        `Sindicato/categoria (planilha): ${c.sindicato || 'não informado'}${cf(AuditCons.confCCT(c, 'sindicato'))} · mês-base: ${c.mesBase || '—'}${cf(AuditCons.confCCT(c, 'mesBase'))} · CCT aplicável juntada: ${D ? (D.cctInfo.numero || D.arquivo) + ' (data-base ' + (D.cctInfo.dataBase ? fmtDate(D.cctInfo.dataBase) : '?') + ')' : 'NÃO JUNTADA'}`,
        `Repactuação por CCT (planilha): ${(c.repact || []).map(r => `${r.ano}: ${r.situacao || ''}${r.instrumento ? ' — ' + r.instrumento : ''}${r.situacao === 'Concedido' ? cf(AuditCons.confInstr(c, r.instrumento)) : ''}`).join(' | ') || 'sem registro'}${px && px.ano ? ` · próxima: CCT ${px.ano}${px.data ? ' a partir de ' + fmtDate(px.data) : ''}${px.ate ? ', pedir até ' + fmtDate(px.ate) : ''}${(px.andam || []).length ? ', em andamento: ' + px.andam.map(x => typeof x === 'object' ? [x.ano, x.situacao, x.data && fmtDate(x.data)].filter(Boolean).join(' ') : x).join(', ') : ''}` : ''}`,
        `Documentos juntados: ${docs.length ? cut(docs.join('; '), 700) : 'NENHUM'}${Pn ? ' · pendente: ' + Pn.doc : ''}`,
        `Registros de execução no sistema: folha/remessa ${regs('maoDeObra', c, r => num(r.qtdAlocada) !== null || num(r.custoApurado) !== null)} · lançamentos financeiros ${regs('financeiro', c)} · medições ${regs('medicoes', c)} · obrigações controladas ${regs('obrigacoes', c)}`];
      if (a.alerta) l.push('ALERTA da IA: ' + cut(a.alerta, 300));
      if (c.auditoria && !a.manual) {
        if (a.custos) l.push('Custos/tributos segundo a IA: ' + cut(a.custos, 600));
        ['faturamento', 'retencoesGlosas', 'garantia', 'penalidades'].forEach(k => a[k] && l.push(`${k}: ${cut(a[k], 260)}`));
        if (a.viabilidade) l.push('Viabilidade (IA): ' + cut(a.viabilidade, 300));
        (a.riscos || []).forEach(r => l.push(`Risco ${r.nivel || ''}: ${cut(r.descricao, 260)} → providência: ${cut(r.providencia, 200)}${AuditCons.achadoNota ? tx(AuditCons.achadoNota(c, r.descricao)) : ''}`));
        (a.oportunidades || []).forEach(o => l.push(`Oportunidade: ${cut(o.descricao, 220)}${o.fundamento ? ' — ' + cut(o.fundamento, 160) : ''}${(t => t ? ' [DIVERGE: ' + t + ']' : '')(AuditCons.opDiv(c, o))}`));
        if ((a.documentosFaltantes || []).length) l.push('Documentos que a IA pediu: ' + cut((a.documentosFaltantes || []).map(x => typeof x === 'string' ? x : x.documento || x.descricao || JSON.stringify(x)).join('; '), 400));
      }
      return l.join('\n');
    });
    const ccts = [...new Set(cs.map(c => Controle.cctDoc(c)).filter(Boolean))].map(d => { const I = d.cctInfo; return `CCT ${I.numero || d.arquivo}: ${[I.categoria, I.sindicatoLaboral && 'laboral ' + I.sindicatoLaboral, I.sindicatoPatronal && 'patronal ' + I.sindicatoPatronal, I.baseTerritorial && 'abrangência ' + [].concat(I.baseTerritorial).join(', '), I.dataBase && 'data-base ' + fmtDate(I.dataBase), I.vigencia && 'vigência ' + (typeof I.vigencia === 'string' ? I.vigencia : JSON.stringify(I.vigencia))].filter(Boolean).join(' · ')}`; });
    const soma = cs.reduce((t, c) => t + (AuditCons.valor(c).v || 0), 0);
    return `EMPRESA AUDITADA (contratada): ${e.razao}${e.cnpj ? ' — CNPJ ' + fmtDoc(e.cnpj) : ''}\nESCOPO: ${rot || 'todos os contratos da empresa'} — ${cs.length} contrato(s) · soma dos valores mensais informados: ${fmtMoney(soma)}\nDATA DA AUDITORIA: ${fmtDate(new Date().toISOString().slice(0, 10))}\nLEGENDA: [confere com o documento] = a planilha bate com o PDF; [DIVERGE: …] = a planilha/cadastro diverge do PDF; [fonte: …] = informação só da planilha, falta o documento.\n\nCONVENÇÕES COLETIVAS JUNTADAS E APLICÁVEIS:\n${ccts.join('\n') || 'nenhuma'}\n\nCONTRATOS:\n${L.join('\n\n')}`;
  },
  /** oportunidade de repactuação baseada numa CCT de outra categoria: legenda vermelha */
  opDiv(c, o) {
    if (!/\bcct\b|conven[cç][aã]o coletiva|repactua/i.test([o.descricao, o.fundamento].join(' ')) || Controle.cctDoc(c)) return '';
    const out = DocComum.doContrato(c).find(d => d.cctInfo && Controle.mesmoSind(c, d.cctInfo) === false); if (!out) return '';
    return `esta informação diverge: a CCT ${out.cctInfo.numero || out.arquivo || ''} usada pela IA não é da categoria deste contrato (${c.sindicato}) — juntar a CCT da categoria e refazer a análise`;
  },
  sn: v => { const t = String(v || '').trim(); return /^sim/i.test(t) ? 'sim' : /^n[ãa]o\b(?! ident)/i.test(t) && !/identific/i.test(t) ? 'nao' : 'ni'; },
  pillSN: v => { const k = AuditCons.sn(v); return `<span class="ac-sn ${k}">${k === 'sim' ? 'Sim' : k === 'nao' ? 'Não' : 'Não identificado'}</span>`; },
  t: x => x === null || x === undefined || x === '' ? AuditCons.NI : String(x),
  /** marco do início da vigência que o contrato estipula e se está comprovado nos arquivos */
  marco(c) {
    const vg = c.auditoria?.vigencia || {}, t = norm([vg.marco, vg.marcoRef, vg.marcoDocumento].join(' ')), docs = DocComum.doContrato(c).map(d => norm((d.tipo || '') + ' ' + (d.arquivo || ''))).join(' | ');
    const k = /publica/.test(t) ? 'publicacao' : /ordem de servi/.test(t) ? 'os' : /data fixa/.test(t) ? 'data' : /assinatura/.test(t) ? 'assinatura' : '';
    const doc = vg.marcoDocumento && !/^n[aã]o identificad/i.test(vg.marcoDocumento) ? vg.marcoDocumento : k === 'publicacao' ? 'Extrato de publicação do contrato' : k === 'os' ? 'Ordem de Serviço' : '';
    const comp = AuditCons.sn(vg.marcoComprovado) === 'sim' || (k === 'publicacao' && /extrato|publicac/.test(docs)) || (k === 'os' && /ordem de servi/.test(docs)) || k === 'data';
    return { k, doc, comp, ref: vg.marcoRef || '', rot: { publicacao: 'publicação', os: 'ordem de serviço', data: 'data fixa', assinatura: 'assinatura' }[k] || '' };
  },
  /** vigência ATUAL: a planilha/cadastro manda (dado vivo); o documento comprova. Sem documento hábil, vem com a fonte;
   *  quando o documento juntado diz outra coisa, vem a divergência. { ini, fim, fonte, nota, diverge, pend, marco } */
  vig(c) {
    const a = c.auditoria || {}, vg = a.vigencia || {}, dI = isISO(vg.inicio) ? vg.inicio : '', dF = isISO(vg.fim) ? vg.fim : '', M = AuditCons.marco(c);
    const plan = !!c.controle, src = plan ? 'planilha' : 'cadastro', low = t => String(t || '').charAt(0).toLowerCase() + String(t || '').slice(1);
    const V = { prorr: vg.prorrogavel, det: vg.prorrogacoes, ref: vg.ref, marco: M, nota: '', diverge: null, pend: null, fonte: 'documento' };
    const semDocMarco = M.k && !M.comp && M.doc && ['publicacao', 'os'].includes(M.k);
    if (!isISO(c.fim) || (!plan && dF)) { // sem cadastro/planilha: o que o documento diz
      Object.assign(V, { ini: dI || c.inicio, fim: dF || c.fim, fonte: dF ? 'documento' : 'cadastro' });
      if (!dF && semDocMarco) V.pend = M.doc;
      return V;
    }
    Object.assign(V, { ini: c.inicio, fim: c.fim, fonte: src });
    const temDoc = DocComum.doContrato(c).some(d => !DocComum.ehComum(d) && d.link);
    if (!dF) {
      if (semDocMarco) { V.nota = `fonte: ${src} — juntar ${low(M.doc)}`; V.pend = M.doc; }
      else if (plan) V.nota = temDoc ? (a.vigencia ? 'fonte: planilha — o documento juntado não informa a vigência' : 'fonte: planilha — documentos ainda não analisados') : 'fonte: planilha — contrato não juntado';
      return V;
    }
    if (dF === c.fim && (!dI || dI === c.inicio)) { V.fonte = 'documento'; V.ok = true; V.okTit = AuditCons.okT(c, vg.ref); return V; }
    if (c.fim > dF && (new Date(c.fim) - new Date(dF)) / 864e5 > 200) { V.diverge = { o: 'vigência', txt: AuditCons.dv(c, vg.ref, `vigência até ${fmtDate(dF)}`, 'se houve prorrogação, juntar o termo aditivo') }; V.pend = 'Termo aditivo de prorrogação de prazo'; return V; }
    if (semDocMarco) { V.nota = `fonte: ${src} — juntar ${low(M.doc)}`; V.pend = M.doc; return V; }
    V.diverge = { o: 'vigência', ini: dI, fim: dF, ref: vg.ref || '', txt: AuditCons.dv(c, vg.ref, `${dI ? fmtDate(dI) : '?'} a ${fmtDate(dF)}`) };
    return V;
  },
  /** conferência separada do INÍCIO e do TÉRMINO: { ini: X, fim: X } para fonteHtml (✓ verde / vermelho / nota cinza) */
  vigCampos(c) {
    const V = AuditCons.vig(c), a = c.auditoria || {}, vg = a.vigencia || {}, M = V.marco || {};
    const dI = isISO(vg.inicio) ? vg.inicio : '', dF = isISO(vg.fim) ? vg.fim : '', X = o => Object.assign({ ok: false, okTit: '', diverge: null, nota: '' }, o);
    if (!c.auditoria || a.manual || V.fonte === 'cadastro' && !isISO(c.fim)) return { ini: null, fim: X({ nota: V.nota }), V };
    const semDocMarco = M.k && !M.comp && M.doc && ['publicacao', 'os'].includes(M.k);
    const refI = M.ref || vg.ref, rotM = M.rot && M.k !== 'data' ? `o contrato conta a vigência a partir da ${M.rot}` : '';
    let ini = null, fim = null;
    // início: só confere quando o documento prova a data (assinatura, OS ou publicação juntada, data fixa)
    if (semDocMarco && !dI) ini = X({ nota: V.nota || `fonte: planilha — juntar ${String(M.doc).charAt(0).toLowerCase() + String(M.doc).slice(1)}` });
    else if (dI && isISO(c.inicio)) ini = dI === c.inicio ? X({ ok: true, okTit: AuditCons.okT(c, refI) }) : X({ diverge: { txt: AuditCons.dv(c, refI, fmtDate(dI), rotM) } });
    // término
    if (dF && isISO(c.fim)) {
      if (dF === c.fim) fim = X({ ok: true, okTit: AuditCons.okT(c, vg.ref) });
      else if (c.fim > dF && (new Date(c.fim) - new Date(dF)) / 864e5 > 200) fim = X({ diverge: { txt: AuditCons.dv(c, vg.ref, fmtDate(dF), 'se houve prorrogação, juntar o termo aditivo') } });
      else fim = X({ diverge: { txt: AuditCons.dv(c, vg.ref, fmtDate(dF)) } });
    } else if (!ini && V.nota) fim = X({ nota: V.nota });
    return { ini, fim, V };
  },
  /** meses do período a que o "valor total" se refere (vigência do documento; senão a atual; senão 12) */
  meses(c) {
    const vg = c.auditoria?.vigencia || {}, par = [[vg.inicio, vg.fim], [c.inicio, c.fim]].find(([i, f]) => isISO(i) && isISO(f) && f > i);
    if (!par) return { n: 12, txt: '12 meses (vigência não informada)' };
    const n = Math.max(1, Math.round(((new Date(par[1]) - new Date(par[0])) / 864e5 + 1) / 30.44));
    return { n, txt: `${n} ${n === 1 ? 'mês' : 'meses'} de vigência (${fmtDate(par[0])} a ${fmtDate(par[1])})` };
  },
  /** postos do contrato lidos pela IA; o Anexo I costuma trazer posto/mês (72 = 6 postos × 12 meses) */
  postosDoc(c) {
    const a = c.auditoria || {}, P = (a.postos || []).filter(p => p && num(p.quantidade));
    if (!P.length) return null;
    const M = AuditCons.meses(c), g = num(a.valores?.global), mens = AuditCons.valor(c).v;
    const tot = P.reduce((s, p) => s + num(p.quantidade) * (num(p.salario) || 0), 0), soma = P.reduce((s, p) => s + num(p.quantidade), 0);
    // quantidade × preço unitário = valor total do período → a quantidade está em posto/mês
    // é posto/mês se: quantidade × preço unitário = valor total do período; ou o mensal dividido pela quantidade dá menos que um salário mínimo por posto
    // e dividido por (quantidade ÷ meses) dá um custo de posto plausível (ex.: 24 em R$ 10.272,98/mês → 2 postos de R$ 5.136,49)
    const pm = M.n > 1 && ((tot > 0 && ((g && Math.abs(tot - g) / g < .02) || (mens && Math.abs(tot - mens * M.n) / (mens * M.n) < .02)))
      || (mens > 0 && mens / soma < 1500 && mens / (soma / M.n) >= 1500 && mens / (soma / M.n) <= 40000));
    const L = P.map(p => { const q = num(p.quantidade), r = pm ? q / M.n : q; return { funcao: p.funcao || 'posto', q: Math.round(r * 100) / 100, qDoc: q, unit: num(p.salario) }; });
    const postos = L.reduce((s, x) => s + x.q, 0), inteiro = Math.abs(postos - Math.round(postos)) < .01;
    // posto/mês que não fecha número inteiro (ex.: 2 postos/mês em 12 meses): não inventa fração de posto
    return { L, postos: inteiro ? Math.round(postos) : null, txt: inteiro ? fmtNum(Math.round(postos)) : `${fmtNum(soma)} posto-mês`, pm,
      nota: pm ? (inteiro ? `do contrato: ${fmtNum(soma)} postos/mês ÷ ${M.txt}` : `o contrato prevê ${fmtNum(soma)} postos/mês em ${M.txt} — não corresponde a postos fixos (pode ser posto eventual); conferir o Anexo I`) : 'do contrato' };
  },
  /** mão de obra do relatório: sem postos cadastrados, usa os postos lidos do contrato (convertidos de posto/mês) */
  moEfetivo(cs, mo) {
    const real0 = r => num(r.qtdAlocada) !== null || num(r.custoApurado) !== null; // linha com dado apurado (folha/remessa)
    const out = mo.filter(r => real0(r) || !cs.some(c => c.codigo === r.contrato));
    cs.forEach(c => {
      const plan = mo.filter(r => r.contrato === c.codigo && !real0(r)), real = mo.filter(r => r.contrato === c.codigo && num(r.qtdAlocada) !== null);
      const semAloc = real.length ? '' : 'alocação não comprovada — juntar folha ou remessa';
      const P = plan.reduce((s, r) => s + (num(r.qtdContratada) || 0), 0) ? null : AuditCons.postosDoc(c);
      if (P) { const v = AuditCons.valor(c).v; P.L.forEach((x, i) => out.push({ contrato: c.codigo, posto: x.funcao, qtdContratada: P.postos === null ? null : x.q, _txt: i ? '' : P.txt, qtdAlocada: null, custoPrevisto: i ? null : v, divergencia: [i ? '' : 'postos ' + P.nota, i ? '' : semAloc].filter(Boolean).join('; '), _doc: true })); return; }
      const M = AuditCons.meses(c);
      plan.forEach((r, i) => out.push({ ...r, divergencia: [String(r.divergencia || '').replace(/valor total\s*÷\s*12\b/i, 'valor total ÷ ' + M.txt), i ? '' : semAloc].filter(Boolean).join('; ') }));
    });
    return out;
  },
  /** valor mensal ATUAL (cadastro/planilha) e, se o documento disser outro, de onde vem a diferença */
  valor(c) {
    const vl = c.auditoria?.valores || {}, m1 = num(c.valorMensal), m2 = num(vl.mensal), plan = !!c.controle, src = plan ? 'planilha' : 'cadastro', X = { v: m1 ?? m2, fonte: m1 !== null ? src : 'documento', nota: '', diverge: null };
    if (m1 === null || m2 === null || Math.abs(m1 - m2) / Math.max(m1, m2) <= .01) { if (m1 !== null && m2 === null && plan) X.nota = 'fonte: planilha'; if (m1 !== null && m2 !== null) Object.assign(X, { fonte: 'documento', ok: true, okTit: AuditCons.okT(c, vl.ref) }); return X; }
    const rz = m1 / m2, Mz = AuditCons.meses(c);
    if (Mz.n > 1 && Math.abs(rz - Mz.n) / Mz.n < .04) // a planilha/cadastro traz o valor TOTAL do período na coluna de valor mensal: mostra o da planilha e aponta
      return { v: m1, fonte: src, nota: '', diverge: { o: 'valor mensal', txt: AuditCons.dv(c, vl.ref, fmtMoney(m2) + '/mês', `o valor da ${src} corresponde ao total de ${Mz.txt}`) } };
    if (c.retro && Math.abs((num(c.retro.valorMensal) || 0) - m1) < 1) X.nota = `fonte: planilha e ${c.retro.arquivo || 'tabela de repactuação'} — o contrato juntado traz ${fmtMoney(m2)} (valor inicial); juntar o apostilamento/aditivo da repactuação`;
    else if (m1 > m2) X.diverge = { o: 'valor mensal', v: m2, txt: AuditCons.dv(c, vl.ref, fmtMoney(m2) + '/mês (valor inicial)', 'se houve repactuação ou acréscimo, juntar o termo aditivo ou apostilamento') };
    else X.diverge = { o: 'valor mensal', v: m2, ref: vl.ref || '', txt: AuditCons.dv(c, vl.ref, fmtMoney(m2) + '/mês') };
    return X;
  },
  /* ===== CONFERÊNCIA planilha/sistema × documentos =====
     O relatório mostra o dado da planilha/cadastro (é o que se audita). Se o documento lido pela IA confirma: ✓ verde.
     Se diz outra coisa: legenda vermelha embaixo — "este valor diverge do apresentado no <documento> (<cláusula>): <valor do documento>". */
  docNome(c) { const n = String(c.auditoria?.identificacao?.numeroContrato || c.numero || '').replace(/^\s*(contrato\s*)?(n[º°o.]?\s*)?/i, '').trim(); return n ? 'Contrato nº ' + n : 'contrato juntado'; },
  dv(c, ref, val, extra, doc) { const D = doc || AuditCons.docNome(c); return `${/^R\$/.test(String(val)) ? 'este valor' : 'esta informação'} diverge do apresentado ${/^(CCT|convenção)/i.test(D) ? 'na' : 'no'} ${D}${ref ? ` (${String(ref).replace(/\s+/g, ' ').slice(0, 90)})` : ''}: ${val}${extra ? ' — ' + extra : ''}`; },
  okT(c, ref, doc) { const D = doc || AuditCons.docNome(c); return `confere com ${/^(CCT|convenção)/i.test(D) ? 'a' : 'o'} ${D}${ref ? ` (${String(ref).replace(/\s+/g, ' ').slice(0, 90)})` : ''}`; },
  /** conferência de um campo: { ok, okTit, diverge:{txt}, nota } ou null (nada a conferir) */
  conf(c, campo) {
    const a = c.auditoria || {}, id = a.identificacao || {}, X = (o) => Object.assign({ ok: false, okTit: '', diverge: null, nota: '' }, o);
    if (!c.auditoria || a.manual) return null;
    if (campo === 'numero') {
      const p = Controle.chave(c.numero), d = Controle.chave(id.numeroContrato); if (!p || !d) return null;
      return p === d ? X({ ok: true, okTit: AuditCons.okT(c, id.ref) }) : X({ diverge: { txt: AuditCons.dv(c, id.ref, id.numeroContrato) } });
    }
    if (campo === 'unidade') {
      const STOP = /^(secretaria|municipal|municipio|estado|estadual|prefeitura|fundo|governo|departamento|publica|publico|social|geral)$/;
      const tk = t => new Set(norm(t).split(/[^a-z0-9]+/).filter(w => w.length > 3 && !STOP.test(w)));
      const p = tk(c.unidade || c.grupo), dTxt = id.unidade || id.orgao, d = tk(dTxt); if (!p.size || !d.size) return null;
      return [...p].some(w => d.has(w)) ? X({ ok: true, okTit: AuditCons.okT(c, id.ref) }) : X({ diverge: { txt: AuditCons.dv(c, id.ref, dTxt) } });
    }
    if (campo === 'vigTotal') {
      const lim = String(a.vigencia?.limite || ''), m = lim.match(/(\d+)\s*\(?[a-z ]*\)?\s*(anos?|meses)/i), ini = [c.vigTotalIni, a.vigencia?.inicio, c.inicio].find(isISO);
      if (!m || !ini || !isISO(c.vigTotalFim)) return null;
      const dt = new Date(ini + 'T12:00:00'); /^ano/i.test(m[2]) ? dt.setFullYear(dt.getFullYear() + +m[1]) : dt.setMonth(dt.getMonth() + +m[1]); dt.setDate(dt.getDate() - 1);
      const esp = dt.toISOString().slice(0, 10), dif = Math.abs(new Date(esp) - new Date(c.vigTotalFim)) / 864e5;
      return dif <= 3 ? X({ ok: true, okTit: AuditCons.okT(c, a.vigencia?.ref || lim) }) : X({ diverge: { txt: AuditCons.dv(c, a.vigencia?.ref, `limite de ${m[1]} ${m[2].toLowerCase()} — até ${fmtDate(esp)}`) } });
    }
    if (campo === 'anual') {
      const p = num(c.valorAnual), g = num(a.valores?.global); if (p === null || g === null || AuditCons.meses(c).n !== 12) return null;
      return Math.abs(p - g) / Math.max(p, g) <= .01 ? X({ ok: true, okTit: AuditCons.okT(c, a.valores?.ref) }) : X({ diverge: { txt: AuditCons.dv(c, a.valores?.ref, fmtMoney(g) + ' (valor total de 12 meses)') } });
    }
    if (campo === 'postos') {
      const P = AuditCons.postosDoc(c), p = empRecs('maoDeObra', c.empresaId).filter(r => r.contrato === c.codigo && !r.competencia).reduce((s, r) => s + (num(r.qtdContratada) || 0), 0);
      if (!P || !p || P.postos === null) return null;
      return Math.abs(p - P.postos) < .01 ? X({ ok: true, okTit: AuditCons.okT(c, 'Anexo I') }) : X({ diverge: { txt: AuditCons.dv(c, 'Anexo I', `${fmtNum(P.postos)} posto(s)`, P.pm ? P.nota : '') } });
    }
    return null;
  },
  /** CCT juntada × sindicato e mês-base da planilha */
  confCCT(c, campo) {
    const X = (o) => Object.assign({ ok: false, okTit: '', diverge: null, nota: '' }, o);
    const D = Controle.cctDoc(c), todas = DocComum.doContrato(c).filter(d => d.cctInfo), I = D?.cctInfo, nome = I ? 'CCT ' + (I.numero || D.arquivo) : '';
    if (campo === 'sindicato') {
      if (!c.sindicato) return null;
      if (D) return X({ ok: true, okTit: `confere com a ${nome} (${I.sindicatoLaboral || I.categoria || ''})` });
      const out = todas.find(d => Controle.mesmoSind(c, d.cctInfo) === false); if (!out) return null;
      return X({ diverge: { txt: AuditCons.dv(c, '', out.cctInfo.sindicatoLaboral || out.cctInfo.categoria || '', 'a convenção juntada não é da categoria deste contrato', 'CCT ' + (out.cctInfo.numero || out.arquivo) + ' juntada') } });
    }
    if (campo === 'mesBase') {
      const m = Controle.MESES.findIndex(x => norm(String(c.mesBase || '')).startsWith(norm(x))), d = I?.dataBase; if (m < 0 || !isISO(d)) return null;
      return m === +d.slice(5, 7) - 1 ? X({ ok: true, okTit: `confere com a data-base da ${nome}` }) : X({ diverge: { txt: AuditCons.dv(c, '', `${Controle.MESES[+d.slice(5, 7) - 1]} (data-base ${fmtDate(d)})`, '', nome) } });
    }
    return null;
  },
  /** repactuação que a planilha diz concedida num aditivo/apostilamento: o instrumento foi juntado? */
  confInstr(c, txt) {
    const m = String(txt || '').match(/(\d+)\s*[º°o]?\s*(termo aditivo|aditivo|apostilamento|apostila|t\.?\s?a\.?)/i); if (!m) return null;
    const ap = /apostil/i.test(m[2]), n = m[1], docs = DocComum.doContrato(c).filter(d => !DocComum.ehComum(d));
    const achou = docs.find(d => { const t = norm([d.arquivo, d.tipo, d.descricao].join(' ')); return new RegExp(`\\b0?${n}\\s*[ºo°]?\\s*`).test(t) && (ap ? /apostil/.test(t) : /aditivo|\bt\.?a\b/.test(t)); });
    return achou ? { ok: true, okTit: 'confere: ' + (achou.arquivo || 'instrumento juntado'), diverge: null, nota: '' } : { ok: false, diverge: null, nota: `fonte: planilha — juntar o ${n}º ${ap ? 'apostilamento' : 'termo aditivo'}` };
  },
  /** ✓ verde (confere) · legenda vermelha (diverge) · nota cinza (fonte sem documento) */
  fonteHtml(X) {
    if (!X) return '';
    const d = X.diverge, dt = d && !d.txt ? (d.o === 'vigência' ? `${d.ini ? fmtDate(d.ini) : '?'} a ${d.fim ? fmtDate(d.fim) : '?'}` : fmtMoney(d.v)) : '';
    return `${X.ok && !d ? `<span class="conf-ok" title="${esc(X.okTit || 'confere com o documento juntado')}">✓</span>` : ''}${X.nota ? `<small class="fonte">(${esc(X.nota)})</small>` : ''}${d ? `<small class="diverge">⚠ ${esc(d.txt || `este valor diverge do apresentado no documento juntado${d.ref ? ` (${String(d.ref).slice(0, 90)})` : ''}: ${dt}`)}</small>` : ''}`;
  },
  /** achado da IA que a planilha desmente (ex.: "vigência encerrada sem aditivo", mas a planilha mostra prorrogado) */
  achadoNota(c, txt) {
    if (!c || !/vig[eê]ncia[^.]{0,60}(encerrad|vencid|expirad|termina)|sem (termo )?aditivo de prorroga|sem aditivos/i.test(txt || '')) return '';
    const V = AuditCons.vig(c); if (!isISO(V.fim) || daysUntil(V.fim) < 0 || V.fonte === 'documento') return '';
    return `<small class="diverge">⚠ a ${esc(V.fonte)} indica vigência até ${esc(fmtDate(V.fim))} — o achado considera só o documento juntado; ${V.pend ? 'juntar: ' + esc(String(V.pend).toLowerCase()) : 'conferir'}</small>`;
  },
  /** situação da vigência pela vigência atual (substitui o status escrito pela IA) */
  situacao(c) {
    if (/encerrad|rescindid|extint/i.test(c.status || '')) return c.status;
    const V = AuditCons.vig(c); if (!isISO(V.fim)) return c.status || 'Vigência não identificada';
    const d = daysUntil(V.fim);
    return d < 0 ? (isISO(c.renovEnvio) ? 'Vencido – renovação solicitada' : 'Vencido – verificar renovação') : 'Vigente';
  },
  /** término calculado quando o contrato só diz "X meses a contar de...": início (ou assinatura) + prazo − 1 dia */
  fimCalc(c) {
    const vg = c.auditoria?.vigencia || {}, txt = [vg.marco, vg.fim, vg.inicio, vg.limite, vg.ref, vg.prorrogacoes, c.prazo].filter(Boolean).join(' ');
    const outroMarco = /ordem de servi|ordem de inicio|publica/.test(norm(txt));
    const dt = s => { s = String(s || ''); if (isISO(s)) return s; const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/); return m ? `${m[3]}-${m[2]}-${m[1]}` : ''; };
    const ini = (isISO(c.inicio) && c.inicio) || dt(vg.inicio) || (!outroMarco && dt(vg.assinatura));
    const EXT = { um: 1, dois: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, dezoito: 18, vinte: 20, trinta: 30, sessenta: 60 };
    let m = num(vg.prazoMeses);
    if (!m) { const t = norm(txt), a = t.match(/(\d{1,3})\s*(?:\([^)]*\)\s*)?meses/), b = t.match(/\b(um|dois|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|dezoito|vinte|trinta|sessenta)\s+meses/), y = t.match(/(\d{1,2}|um|dois|tres|quatro|cinco)\s*(?:\([^)]*\)\s*)?anos?/);
      m = a ? +a[1] : b ? EXT[b[1]] : y ? (EXT[y[1]] || +y[1]) * 12 : null; }
    if (!ini || !m || m > 120) return null;
    const d = new Date(ini + 'T12:00:00'); d.setMonth(d.getMonth() + m); d.setDate(d.getDate() - 1);
    return { inicio: ini, fim: d.toISOString().slice(0, 10), meses: m };
  },
  /** vigência que depende de documento que não está no sistema: { doc, motivo, juntado } ou null */
  docPend(c) {
    if (/encerrad|rescindid|extint/i.test((c.status || '') + (c.grupo || ''))) return null;
    const vg = c.auditoria?.vigencia || {}, V = AuditCons.vig(c), t = norm([vg.inicio, vg.fim, vg.ref, vg.limite, vg.prorrogacoes, c.prazo, c.status, c.auditoria?.resumo].filter(Boolean).join(' '));
    const docs = DocComum.doContrato(c).map(d => norm((d.tipo || '') + ' ' + (d.arquivo || ''))).join(' | ');
    const R = (doc, motivo, re) => ({ doc, motivo, juntado: !!(re && re.test(docs)) });
    if (V.pend) { const re = /prorroga/i.test(V.pend) ? /aditivo|prorroga/ : /ordem de servi/i.test(V.pend) ? /ordem de servi/ : /publica|extrato/i.test(V.pend) ? /extrato|publica/ : null;
      return R(V.pend, V.marco?.k && !/prorroga/i.test(V.pend) ? `A vigência conta da ${V.marco.rot}${V.marco.ref ? ' (' + V.marco.ref + ')' : ''}, e o documento que a comprova não está no sistema${V.fonte !== 'documento' ? '; a data usada vem da ' + V.fonte : ''}.` : `O documento juntado não cobre a vigência atual informada pela ${V.fonte}.`, re); }
    if (!isISO(V.fim)) {
      if (/ordem de servi/.test(t)) return R('Ordem de Serviço', 'A vigência conta da Ordem de Serviço, que não está no sistema.', /ordem de servi/);
      if (/ordem de inicio|inicio (dos|da execucao dos) servicos/.test(t)) return R('Ordem de início dos serviços', 'A vigência conta da ordem de início dos serviços, que não está no sistema.', /ordem de inicio/);
      if (/publica/.test(t)) return R('Extrato de publicação do contrato', 'A vigência conta da publicação do extrato do contrato, que não está no sistema.', /extrato|publica/);
      if (/assinatura/.test(t)) return R('Contrato com a data de assinatura', 'A vigência conta da assinatura, mas a data não consta nos arquivos (contrato sem data ou assinatura digital sem carimbo).', null);
      if (!c.auditoria) return null; // sem análise e sem pista no cadastro: não dá para saber qual documento falta
      return R('Documento com a data de início da vigência (Ordem de Serviço ou extrato de publicação)', 'Os arquivos do contrato não informam a data de início nem a de término.', null);
    }
    if (daysUntil(V.fim) < 0 && AuditCons.sn(V.prorr) !== 'nao' && !isISO(c.renovEnvio)) return R('Termo aditivo de prorrogação de prazo (ou termo de encerramento)', `O prazo terminou em ${fmtDate(V.fim)} e não há aditivo de prorrogação no sistema.`, /aditivo|prorroga|encerramento/);
    return null;
  },
  /** completa o término dos contratos já analisados que ficaram sem data (sem chamar a IA) */
  async completarFins(e) {
    let n = 0;
    for (const c of empRecs('contratos', e.id).filter(c => !isISO(c.fim) && c.auditoria && !c.auditoria.manual && !/encerrad|rescindid|extint/i.test(c.status || ''))) {
      const f = AuditCons.fimCalc(c); if (!f) continue;
      await DB.save('contratos', { ...c, inicio: isISO(c.inicio) ? c.inicio : f.inicio, fim: f.fim, prazo: c.prazo || `${f.meses} meses (término calculado: início + prazo)` }); n++;
    }
    return n;
  },
  /** analisado com a versão antiga da IA (sem prazo em meses) e ainda sem término: entra de novo na fila */
  semFimAntigo: c => !isISO(c.fim) && c.auditoria && !c.auditoria.manual && !('prazoMeses' in (c.auditoria.vigencia || {})) && !/encerrad|rescindid|extint/i.test(c.status || ''),
  /** convenção coletiva lida pela auditoria: impacto estimado nos custos do contrato */
  /** impacto da CCT; "pedida" também olha a planilha de controle (CCT do ano: enviada, protocolada, concedida…) */
  cct(c) {
    const K = AuditCons._cct(c); if (!K || K.pedida === 'sim') return K;
    const ano = +((String(K.dataBase || '').match(/20\d{2}/) || [])[0] || new Date().getFullYear()), cand = [ano, ano + 1].map(y => Controle.rp(c, y)).filter(Boolean);
    const r = cand.find(x => /Enviado|Protocolado|Concedido|Ressalvado|Em an[aá]lise/i.test(x.situacao || ''));
    return r ? { ...K, pedida: 'sim', pedidaFonte: `fonte: planilha — CCT ${r.ano}: ${String(r.situacao).toLowerCase()}${isISO(r.data) ? ' em ' + fmtDate(r.data) : ''}` } : K;
  },
  _cct(c) {
    // convenção juntada depois da última auditoria: estimativa preliminar na hora, até a auditoria refinar
    const dc = DocComum.doContrato(c).filter(d => d.cctInfo && d.cctInfo.ehCCT !== false && DocComum.ehCCT(d)).sort((a, b) => String(b.valePara?.em || b.cctInfo.lidoEm).localeCompare(String(a.valePara?.em || a.cctInfo.lidoEm)))[0];
    const xa = c.auditoria?.cct, aiNova = xa && xa.aplicavel !== undefined && (!dc || String(c.auditoria.em || '') >= String(dc.valePara?.em || dc.cctInfo.lidoEm || ''));
    if (!aiNova && dc) return AuditCons.cctPrelim(c, dc);
    const x = xa; if (!x || AuditCons.sn(x.aplicavel) !== 'sim') return null;
    // a IA confirmou a CCT mas não achou a planilha de custos: mantém a estimativa preliminar pelos postos
    if (dc && num(x.impactoMensal) === null && num(x.custoMensalEstimado) === null) { const P = AuditCons.cctPrelim(c, dc); if (P && P.imp !== null) return { ...P, x: { ...P.x, ...x, observacao: [x.observacao, P.x.observacao].filter(Boolean).join(' ') } }; }
    const atual = num(x.custoMensalAtual), est = num(x.custoMensalEstimado), imp = num(x.impactoMensal) ?? (atual !== null && est !== null ? est - atual : null);
    const pct = num(x.impactoPercentual) ?? (imp !== null && atual ? imp / atual * 100 : null), ok = v => v && !/^n[ãa]o identificad/i.test(String(v));
    return { x, atual, est, imp, pct, pedida: AuditCons.sn(x.repactuacaoPedida), numero: ok(x.numero) ? x.numero : '', dataBase: ok(x.dataBase) ? x.dataBase : '', vigencia: ok(x.vigencia) ? x.vigencia : '', postos: (x.postos || []).filter(p => p && p.funcao) };
  },
  FATOR_CCT: 1.8,
  /** impacto estimado só com os postos e salários já cadastrados: (piso − salário) × qtd × fator de encargos */
  cctPrelim(c, d) {
    const info = d.cctInfo, cob = DocComum.cobre(info, c); if (cob.ok === false) return null;
    const fCCT = DocComum.funcoesDe(info).filter(f => num(f.piso)).map(f => ({ f, w: DocComum._fn(f.funcao) }));
    const piso = fn => { const w = DocComum._fn(fn), h = DocComum.melhor(fCCT, w); return h ? num(h.f.piso) : null; };
    const src = (c.auditoria?.postos || []).length ? c.auditoria.postos.map(p => ({ funcao: p.funcao, q: num(p.quantidade), s: num(p.salario) }))
      : DB.where('maoDeObra', m => m.empresaId === c.empresaId && m.contrato === c.codigo && !m.competencia).map(m => ({ funcao: m.posto, q: num(m.qtdContratada), s: num(m.salario) }));
    const postos = src.filter(p => p.funcao).map(p => { const pi = piso(p.funcao); return { funcao: p.funcao, quantidade: p.q, salarioContrato: p.s, pisoCCT: pi, variacao: pi && p.s ? (pi - p.s) / p.s * 100 : null, coberta: pi ? 'Sim' : 'Não' }; });
    const calc = postos.filter(p => p.pisoCCT && p.salarioContrato && p.quantidade);
    const imp = calc.length ? Math.round(calc.reduce((s, p) => s + Math.max(0, p.pisoCCT - p.salarioContrato) * p.quantidade, 0) * AuditCons.FATOR_CCT * 100) / 100 : null;
    const atual = num(c.valorMensal), ok = v => v && !/^n[ãa]o identificad/i.test(String(v));
    return { prelim: true, atual, est: atual !== null && imp !== null ? atual + imp : null, imp, pct: imp !== null && atual ? imp / atual * 100 : null, pedida: 'ni',
      numero: ok(info.numero) ? info.numero : '', dataBase: ok(info.dataBase) ? info.dataBase : '', vigencia: ok(info.vigencia) ? info.vigencia : '', postos,
      x: { aplicavel: 'Sim', numero: info.numero, sindicatos: [info.sindicatoLaboral, info.sindicatoPatronal].filter(ok).join(' × '), categoria: info.categoria, repactuacaoPedida: 'Não identificado', beneficios: (info.beneficios || []).map(b => b.nome + (num(b.valor) ? ' R$ ' + fmtMoney(b.valor).replace('R$', '').trim() : '')).join('; '),
        observacao: imp !== null ? `Estimativa preliminar: (piso da CCT − salário do contrato) × quantidade × ${String(AuditCons.FATOR_CCT).replace('.', ',')} (encargos, provisões e tributos médios de planilhas de dedicação exclusiva). A auditoria do contrato refina pela planilha de custos.` : 'Impacto ainda não calculado: faltam os salários dos postos no cadastro. A auditoria do contrato calcula pela planilha de custos.' } };
  },
  cctTxt: K => `${K.numero ? 'CCT ' + K.numero : 'CCT'}${K.dataBase ? ' · data-base ' + (isISO(K.dataBase) ? fmtDate(K.dataBase) : K.dataBase) : ''}`,
  riscos: c => (c.auditoria?.riscos || []).reduce((o, r) => { const k = norm(r.nivel).startsWith('a') ? 'Alto' : norm(r.nivel).startsWith('m') ? 'Médio' : 'Baixo'; o[k]++; return o; }, { Alto: 0, Médio: 0, Baixo: 0 }),

  /* ---------- cards da ficha do contrato (na linha de indicadores) ---------- */
  /** reajuste, repactuação/apostilamento, revisão e reequilíbrio tratados como um só tema */
  reaj(c) {
    const a = c.auditoria || {}, xs = AuditCons.ITENS.map(([k]) => a[k] || {}), V = AuditCons.vig(c), R = a.reajuste || {};
    const preve = xs.some(x => AuditCons.sn(x.preve) === 'sim') ? 'Sim' : xs.some(x => AuditCons.sn(x.preve) === 'nao') && !xs.some(x => AuditCons.sn(x.preve) === 'ni' && x.preve) ? 'Não' : 'Não identificado';
    const hx = xs.filter(x => AuditCons.sn(x.houve) === 'sim');
    const houve = hx.length ? 'Sim' : xs.some(x => AuditCons.sn(x.houve) === 'nao') ? 'Não' : 'Não identificado';
    const datas = []; if (isISO(R.data)) datas.push(R.data);
    hx.forEach(x => { String(x.detalhe || '').replace(/(\d{2})\/(\d{2})\/(\d{4})/g, (m, d, mo, y) => datas.push(`${y}-${mo}-${d}`)); (String(x.detalhe || '').match(/\b\d{4}-\d{2}-\d{2}\b/g) || []).forEach(d => datas.push(d)); });
    const ult = datas.filter(isISO).sort().pop() || null;
    const ok = x => x && !/^n[ãa]o identificado$/i.test(String(x));
    let prox = isISO(R.proximo) ? R.proximo : null;
    if (!prox && preve === 'Sim') { const base = ult || (isISO(V.ini) ? V.ini : null); if (base) { const d = new Date(base + 'T12:00:00'); d.setFullYear(d.getFullYear() + 1); prox = d.toISOString().slice(0, 10); } }
    const out = { preve, houve, ult, quando: ult ? fmtDate(ult) : hx.map(x => x.detalhe).filter(ok).join('; '), prox, indice: ok(R.indice) ? R.indice : '', dataBase: ok(R.dataBase) ? R.dataBase : '', ref: xs.map(x => x.ref).filter(Boolean)[0] || '', base: ult ? 'último reajuste' : 'início do contrato' };
    return AuditCons.reajPlanilha(c, out);
  },
  /** completa o card com a planilha de controle (repactuação por CCT/ano) quando a IA não identificou */
  reajPlanilha(c, out) {
    const rp = (c.repact || []).slice().sort((a, b) => +a.ano - +b.ano), conc = rp.filter(r => r.situacao === 'Concedido');
    if (!rp.length && !c.mesBase && !c.retro) return out;
    if (out.preve !== 'Sim') { out.preve = 'Sim'; out.fonte = 'planilha de controle'; }
    if (conc.length && out.houve !== 'Sim') {
      const u = conc[conc.length - 1]; out.houve = 'Sim';
      out.quando = `CCT ${u.ano}${u.instrumento ? ' — ' + u.instrumento : ''}${isISO(u.data) ? ', ' + fmtDate(u.data) : ''}`;
      const ord = (String(u.instrumento || '').match(/(\d+)\s*[ºª°o]/) || [])[1], tipo = /apostil/i.test(u.instrumento || '') ? /apostil/ : /aditivo/;
      const junt = DocComum.doContrato(c).some(d => tipo.test(norm((d.tipo || '') + ' ' + (d.arquivo || ''))) && (!ord || new RegExp('(^|\\D)' + ord + '\\s*[ºª°o]').test(d.arquivo || '')));
      if (!junt) out.nota = `fonte: planilha — ${u.instrumento ? 'juntar o ' + u.instrumento : 'instrumento não juntado'}`;
      if (isISO(u.data) && (!out.ult || u.data > out.ult)) out.ult = u.data;
    }
    const MES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], mi = MES.indexOf(norm(String(c.mesBase || '').split(/[\/,\s]/)[0]));
    if (mi >= 0 && (!out.prox || out.fonte)) { // repactuação por CCT: próxima data-base da categoria
      const h = new Date(), d = new Date(h.getFullYear(), mi, 1, 12); if (d.toISOString().slice(0, 10) <= todayISO() && rp.some(r => +r.ano === h.getFullYear() && r.situacao === 'Concedido')) d.setFullYear(d.getFullYear() + 1);
      out.prox = d.toISOString().slice(0, 10); out.base = 'reajuste pela CCT (data-base em ' + MES[mi].replace('marco', 'março') + ')'; out.dataBase = out.dataBase || String(c.mesBase).toLowerCase();
    }
    if (!out.indice && c.sindicato) out.indice = 'CCT ' + c.sindicato;
    return out;
  },
  /** card de vigência (substitui o indicador antigo) */
  vigKpi(c) {
    const V = AuditCons.vig(c), d = isISO(V.fim) ? daysUntil(V.fim) : null, tom = d === null ? '' : d < 0 ? 'bad' : d <= 90 ? 'warn' : 'ok', P = AuditCons.docPend(c);
    return `<div class="kpi ac-k ac-vig ${tom}"><span class="kpi-l">${icon('calendar')} Vigência</span><div class="ac-datas"><div><small>Início</small><b>${V.ini ? fmtDate(V.ini) : '—'}</b></div><div><small>Término</small><b>${V.fim ? fmtDate(V.fim) : '—'}</b></div></div>
      <span class="ac-dias">${d === null ? (P ? 'término depende de documento' : 'término não identificado') : d < 0 ? `vencido há ${-d} dias` : `${d} dias restantes`}</span>${P ? `<small class="ac-pend">${icon('alert')} <span>${P.juntado ? `<b>${esc(P.doc)}</b> já juntado — clique em “Analisar de novo”` : `Pendente de juntada: <b>${esc(P.doc)}</b>`}</span></small>` : ''}${V.prorr && !/identific/i.test(V.prorr) ? `<small>Prorrogável: <b>${esc(V.prorr)}</b></small>` : ''}${V.marco?.k ? `<small class="muted">Início: a partir da ${esc(V.marco.rot)}${V.marco.ref ? ' (' + esc(V.marco.ref) + ')' : ''}</small>` : ''}${AuditCons.fonteHtml(V)}</div>`;
  },
  /** card único: reajuste / repactuação / revisão / reequilíbrio */
  reajKpi(c) {
    const R = AuditCons.reaj(c), dp = isISO(R.prox) ? daysUntil(R.prox) : null;
    const tom = R.preve !== 'Sim' ? '' : dp !== null && dp < 0 ? 'warn' : 'ok';
    return `<div class="kpi ac-k ac-rj ${tom}"><span class="kpi-l">${icon('chart')} Reajuste / repactuação / reequilíbrio</span>
      <div class="ac-row"><span>Previsto no contrato</span>${AuditCons.pillSN(R.preve)}</div>
      <div class="ac-row"><span>Já houve</span>${AuditCons.pillSN(R.houve)}${R.quando ? `<small>${esc(String(R.quando).slice(0, 90))}</small>` : ''}</div>${R.nota ? `<small class="fonte">(${esc(R.nota)})</small>` : ''}
      ${R.preve === 'Sim' ? `<div class="ac-prox"><small>Próximo reajuste</small><b>${R.prox ? fmtDate(R.prox) : 'data não identificada'}</b>${dp !== null ? `<small class="${dp < 0 ? 't-warn' : ''}">${dp < 0 ? `prazo aberto há ${-dp} dias — pedir` : `em ${dp} dias`} · 12 meses do ${R.base}</small>` : ''}</div>` : ''}
      ${R.indice || R.dataBase ? `<small class="muted">${esc([R.indice, R.dataBase && 'data-base ' + R.dataBase].filter(Boolean).join(' · '))}</small>` : ''}${(K => K ? `<div class="ac-cct"><small>${esc(AuditCons.cctTxt(K))}</small>${K.imp !== null ? `<b>${K.imp >= 0 ? '+' : ''}${esc(fmtMoney(K.imp))}/mês${K.pct !== null ? ` (${K.pct.toFixed(1).replace('.', ',')}%)` : ''}</b>${K.prelim ? '<small class="muted">estimativa preliminar — a auditoria refina</small>' : ''}<small class="${K.pedida === 'sim' ? '' : 't-warn'}">${K.pedida === 'sim' ? 'repactuação já pedida' : 'repactuação pela CCT a pedir'}</small>` : '<small class="muted">impacto não calculado (falta a planilha de custos)</small>'}</div>` : '')(AuditCons.cct(c))}</div>`;
  },
  /** faixa de auditoria abaixo dos indicadores */
  barraHtml(c) {
    const a = c.auditoria;
    return `${a?.alerta ? `<div class="notice bad">${icon('alert')}<div><b>Documentos inconsistentes:</b> ${esc(a.alerta)} A ficha de auditoria deste contrato pode misturar informações — corrija o vínculo e clique em “Analisar de novo”.</div></div>` : ''}<div class="ac-bar">${a ? `<span class="muted small">${icon('sparkle')} ${a.manual ? 'Quadro preenchido à mão' : 'Auditoria consultiva de ' + esc(fmtDateTime(a.em)) + ' · ' + (n => `${n.Alto} risco(s) alto, ${n.Médio} médio, ${n.Baixo} baixo`)(AuditCons.riscos(c))}</span>${a.manual ? '' : `<button type="button" class="btn ghost sm" id="acFicha">${icon('file')} Ver ficha completa</button>`}` : `<span class="muted small">${icon('sparkle')} Sem auditoria consultiva: a IA lê contrato, aditivos e apostilamentos e preenche vigência e reajuste.</span>`}<button type="button" class="btn ghost sm" id="acEdit">${icon('edit')} Corrigir</button><button type="button" class="btn ${a && !a.manual ? 'ghost' : 'primary'} sm" id="acRun">${icon('sparkle')} ${a && !a.manual ? 'Analisar de novo' : 'Auditoria consultiva (IA)'}</button></div>`;
  },
  bindCard(m, e, c, volta) {
    $('#acRun', m)?.addEventListener('click', async ev => { const b = ev.currentTarget; b.disabled = true; b.innerHTML = `${icon('sync', 'spin')} A IA está analisando os documentos… (até 5 min)`; try { await AuditCons.analisar(e, c); UI.toast('Auditoria consultiva concluída.'); volta(); } catch (er) { UI.toast('IA: ' + er.message, 'bad', 9000); b.disabled = false; b.innerHTML = `${icon('sparkle')} Tentar de novo`; } });
    $('#acFicha', m)?.addEventListener('click', () => AuditCons.ficha(e, DB.get('contratos', c.id) || c, volta));
    $('#acEdit', m)?.addEventListener('click', () => AuditCons.corrigir(e, DB.get('contratos', c.id) || c, volta));
  },
  async analisar(e, c) {
    const arqs = AuditCons.arquivos(e, c);
    if (!arqs.length) throw new Error('este contrato não tem PDF no Drive — junte o contrato primeiro');
    const ctx = { codigo: c.codigo, tomador: c.tomador, unidade: c.unidade, numero: c.numero, inicio: c.inicio, fim: c.fim, valorMensal: c.valorMensal, reajuste: c.reajuste, aditivos: c.aditivos };
    const r = await apiT('auditarContrato', { contexto: ctx, arquivos: arqs }, 340000);
    const cur = DB.get('contratos', c.id) || c;
    // completa só os campos vazios do cadastro com o que a IA leu (nada é sobrescrito)
    const vazio = k => cur[k] === null || cur[k] === undefined || cur[k] === '' || isGap(cur[k]), id = r.identificacao || {}, vg = r.vigencia || {}, vl = r.valores || {}, ok = x => x && !/^n[ãa]o identificado$/i.test(String(x));
    const add = {};
    if (vazio('numero') && ok(id.numeroContrato)) add.numero = id.numeroContrato + (ok(id.processo) ? ' · proc. ' + id.processo : '');
    if (vazio('tomador') && ok(id.orgao)) add.tomador = id.orgao;
    if (vazio('unidade') && ok(id.unidade)) add.unidade = id.unidade;
    if (vazio('objeto') && ok(id.objeto)) add.objeto = id.objeto;
    if (vazio('inicio') && isISO(vg.inicio)) add.inicio = vg.inicio;
    if ((vazio('fim') || (isISO(vg.fim) && isISO(cur.fim) && vg.fim > cur.fim)) && isISO(vg.fim)) add.fim = vg.fim;
    if (vazio('prazo') && ok(vg.prorrogavel)) add.prazo = 'Prorrogável: ' + vg.prorrogavel + (ok(vg.prorrogacoes) ? ' · ' + vg.prorrogacoes : '');
    if (vazio('cnpjTomador') && onlyDigits(id.cnpjOrgao).length === 14) add.cnpjTomador = onlyDigits(id.cnpjOrgao);
    if (vazio('cct') && r.cct && AuditCons.sn(r.cct.aplicavel) === 'sim') { const k = [r.cct.numero && 'CCT ' + r.cct.numero, r.cct.categoria || r.cct.sindicatos].filter(ok).join(' · '); if (k) add.cct = k; }
    if (vazio('valorMensal') && num(vl.mensal) !== null) add.valorMensal = num(vl.mensal);
    // só o valor global no contrato: mensal = global ÷ meses da vigência
    else if (vazio('valorMensal') && num(vl.global) !== null) { const mm = num(vg.prazoMeses) || AuditCons.fimCalc({ ...cur, inicio: '2000-01-01', auditoria: r })?.meses; if (mm) add.valorMensal = Math.round(num(vl.global) / mm * 100) / 100; }
    if (vazio('valorAnual') && num(vl.global) !== null) add.valorAnual = num(vl.global);
    if (vazio('reajuste') && r.reajuste && (ok(r.reajuste.indice) || ok(r.reajuste.dataBase))) add.reajuste = [r.reajuste.indice, r.reajuste.dataBase].filter(ok).join(' · ');
    // confere se os documentos são mesmo deste contrato (número lido × cadastro; PDFs de números diferentes)
    const alerta = [], lido = Consult.numCt(id.numeroContrato), cad = Consult.numCt(cur.numero);
    if (lido && cad && lido !== cad) alerta.push(`Os documentos analisados são do contrato nº ${lido}, mas o cadastro é o nº ${cad}.`);
    const cf = Vinculos.conflitos(e).find(x => x.c.codigo === cur.codigo);
    if (cf) alerta.push(`Há PDFs de contratos diferentes ligados a este contrato (${[cf.proprio, ...cf.outros.map(o => o.n)].filter((x, i, l) => l.indexOf(x) === i).join(', ')}) — corrija em Conferência com a pasta.`);
    const novo = { ...cur, ...add, auditoria: { ...r, em: new Date().toISOString(), arquivos: arqs.map(a => a.nome), alerta: alerta.join(' ') } };
    if (!isISO(novo.fim)) { const f = AuditCons.fimCalc(novo); if (f) { novo.fim = f.fim; if (!isISO(novo.inicio)) novo.inicio = f.inicio; if (!novo.prazo) novo.prazo = `${f.meses} meses (término calculado: início + prazo)`; } }
    await DB.save('contratos', novo);
    return r;
  },
  /** correção manual: vigência e reajuste */
  corrigir(e, c, volta) {
    const a = c.auditoria || {}, V = AuditCons.vig(c), R = AuditCons.reaj(c), op = v => ['Sim', 'Não', 'Não identificado'].map(o => `<option ${AuditCons.sn(v) === AuditCons.sn(o) ? 'selected' : ''}>${o}</option>`).join('');
    const m = UI.modal({ title: 'Corrigir vigência e reajuste', sub: esc(c.codigo + ' · ' + (c.tomador || '')), wide: true, body: `<form class="grid-form" id="acF">
      <div class="fld"><label>Início</label><input type="date" name="ini" value="${esc(isISO(V.ini) ? V.ini : '')}"></div><div class="fld"><label>Término (vigência atual)</label><input type="date" name="fim" value="${esc(isISO(V.fim) ? V.fim : '')}"><small class="hint" id="acFimH">${isISO(V.fim) ? '' : 'Informe o início: o término é calculado com o prazo do contrato.'}</small></div>${(P => P ? `<div class="notice warn full" style="grid-column:1/-1">${icon('alert')}<div>${esc(P.motivo)} Documento pendente de juntada: <b>${esc(P.doc)}</b>.</div></div>` : '')(AuditCons.docPend(c))}
      <div class="fld"><label>Prorrogável</label><select name="prorr">${op(V.prorr)}</select></div><div class="fld"><label>Prorrogações feitas</label><input name="det" value="${esc(a.vigencia?.prorrogacoes || '')}"></div>
      <h4 class="sec full" style="grid-column:1/-1">Reajuste / repactuação / revisão / reequilíbrio</h4>
      <div class="fld"><label>Previsto no contrato</label><select name="rp">${op(R.preve)}</select></div><div class="fld"><label>Já houve</label><select name="rh">${op(R.houve)}</select></div>
      <div class="fld"><label>Data do último reajuste</label><input type="date" name="rd" value="${esc(R.ult || '')}"></div><div class="fld"><label>Próximo reajuste (se souber)</label><input type="date" name="rx" value="${esc(isISO(a.reajuste?.proximo) ? a.reajuste.proximo : '')}"><small class="hint">Em branco: 12 meses do último reajuste ou do início.</small></div>
      <div class="fld full"><label>Detalhe (aditivo/apostilamento, índice, percentual)</label><input name="rdt" value="${esc(a.reajuste?.detalhe || '')}"></div>
    </form>`, foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="acOk">${icon('check')} Salvar</button>` });
    // ao informar só o início, o término é preenchido com o prazo lido do contrato (ex.: 12 meses)
    const fF = $('#acF', m), auto = () => { if (fF.fim.value && !fF.fim.dataset.auto) return; const r = AuditCons.fimCalc({ ...c, inicio: fF.ini.value }); if (r && fF.ini.value) { fF.fim.value = r.fim; fF.fim.dataset.auto = 1; $('#acFimH', m).textContent = `Calculado: início + ${r.meses} meses − 1 dia. Pode alterar.`; } };
    fF.ini.addEventListener('change', auto); fF.ini.addEventListener('input', auto); fF.fim.addEventListener('input', () => { delete fF.fim.dataset.auto; $('#acFimH', m).textContent = ''; });
    $('#acOk', m).onclick = async () => {
      const f = $('#acF', m), cur = DB.get('contratos', c.id) || c, au = { ...(cur.auditoria || { em: new Date().toISOString(), manual: true }) };
      au.vigencia = { ...(au.vigencia || {}), inicio: f.ini.value || null, fim: f.fim.value || null, prorrogavel: f.prorr.value, prorrogacoes: f.det.value.trim() };
      au.reajuste = { ...(au.reajuste || {}), preve: f.rp.value, houve: f.rh.value, data: f.rd.value || null, proximo: f.rx.value || null, detalhe: f.rdt.value.trim() };
      // a correção manual vale para o tema todo: os demais itens não contradizem o reajuste
      ['repactuacao', 'revisao', 'reequilibrio'].forEach(k => { if (au[k]) au[k] = { ...au[k], preve: AuditCons.sn(au[k].preve) === 'sim' && f.rp.value !== 'Sim' ? f.rp.value : au[k].preve, houve: AuditCons.sn(au[k].houve) === 'sim' && f.rh.value !== 'Sim' ? f.rh.value : au[k].houve }; });
      await DB.save('contratos', { ...cur, auditoria: au, inicio: f.ini.value || cur.inicio, fim: f.fim.value || cur.fim });
      UI.toast('Vigência e reajuste atualizados.'); volta();
    };
  },
  /* ---------- ficha individual ---------- */
  fichaHtml(c, rel) {
    const a = c.auditoria || {}, t = AuditCons.t, ref = x => x && x.ref ? ` <small class="${rel ? 'r-muted' : 'muted'}">(${esc(x.ref)})</small>` : '';
    const lin = (l, x) => `<tr><th>${l}</th><td>${x}</td></tr>`;
    const bloco = (l, x) => x && (x.texto || x.condicoes) ? lin(l, esc(t(x.texto || [x.condicoes, x.prazoPagamento && 'prazo: ' + x.prazoPagamento].filter(Boolean).join(' · '))) + ref(x)) : lin(l, `<i>${AuditCons.NI}</i>`);
    const lista = l => (l || []).length ? `<ul>${l.map(x => `<li>${esc(typeof x === 'string' ? x : x.texto || x.descricao || '')}${typeof x === 'object' ? ref(x) : ''}</li>`).join('')}</ul>` : `<p><i>${AuditCons.NI}</i></p>`;
    const id = a.identificacao || {}, V = AuditCons.vig(c), val = a.valores || {}, cu = a.custos || {};
    const nv = n => ({ Alto: 'alto', Médio: 'medio', Baixo: 'baixo' })[n] || 'baixo';
    const rs = (a.riscos || []).slice().sort((x, y) => ['Alto', 'Médio', 'Baixo'].indexOf(x.nivel) - ['Alto', 'Médio', 'Baixo'].indexOf(y.nivel));
    return `<div class="ac-ficha">
      ${a.alerta ? `<p class="ac-res" style="border-left-color:#b4233c"><b>⚠ Documentos inconsistentes:</b> ${esc(a.alerta)}</p>` : ''}
      ${a.resumo ? `<p class="ac-res"><b>Conclusão da auditoria:</b> ${esc(a.resumo)}</p>` : ''}
      <h4>Fatos contratuais</h4>
      <table class="${rel ? 'r-t small' : 'ac-t'}"><tbody>
      ${lin('Contrato / processo', esc([id.numeroContrato || c.numero || c.codigo, id.processo && 'processo ' + id.processo].filter(Boolean).join(' · ')) + ref(id))}
      ${lin('Órgão contratante', esc(comUF(t(id.orgao || c.tomador), c)) + (id.unidade ? ' — ' + esc(id.unidade) : ''))}
      ${lin('Objeto', esc(t(id.objeto || c.objeto)))}
      ${id.modalidade ? lin('Modalidade', esc(id.modalidade)) : ''}
      ${lin('Vigência', `${V.ini ? fmtDate(V.ini) : AuditCons.NI} a ${V.fim ? fmtDate(V.fim) : AuditCons.NI}${V.prorr ? ' · prorrogável: ' + esc(V.prorr) : ''}${V.det ? ' · ' + esc(V.det) : ''}${V.marco?.k ? ' · início a partir da ' + esc(V.marco.rot) : ''}` + ref(a.vigencia) + AuditCons.fonteHtml(V) + ((P => P ? `<br><b class="r-gap">⚠ ${esc(P.motivo)} Documento pendente de juntada: ${esc(P.doc)}.</b>` : '')(AuditCons.docPend(c))))}
      ${lin('Valor mensal / global', `${(X => X.v !== null ? esc(fmtMoney(X.v)) + AuditCons.fonteHtml(X) : AuditCons.NI)(AuditCons.valor(c))} / ${num(val.global) !== null ? esc(fmtMoney(val.global)) : AuditCons.NI}${val.historico ? '<br><small>' + esc(val.historico) + '</small>' : ''}` + ref(val))}
      ${lin('Postos de trabalho', (a.postos || []).length ? `<table class="${rel ? 'r-t small' : 'mini'}"><thead><tr><th>Função</th><th>Qtd.</th><th>Jornada</th><th>Local</th><th>Salário</th></tr></thead><tbody>${a.postos.map(p => `<tr><td>${esc(t(p.funcao))}</td><td>${esc(p.quantidade ?? '—')}</td><td>${esc(p.jornada || '—')}</td><td>${esc(p.local || '—')}</td><td>${num(p.salario) !== null ? esc(fmtMoney(p.salario)) : '—'}</td></tr>`).join('')}</tbody></table>` : `<i>${AuditCons.NI}</i>`)}
      ${lin('Custos', ['trabalhistas', 'previdenciarios', 'tributarios', 'administrativos'].map(k => `<b>${{ trabalhistas: 'Trabalhistas', previdenciarios: 'Previdenciários', tributarios: 'Tributários', administrativos: 'Administrativos' }[k]}:</b> ${esc(t(cu[k]))}`).join('<br>') + ref(cu))}
      ${bloco('Faturamento e pagamento', a.faturamento)}${bloco('Retenções e glosas', a.retencoesGlosas)}${bloco('Garantia', a.garantia)}${bloco('Penalidades', a.penalidades)}${bloco('Fiscalização', a.fiscalizacao)}${bloco('Rescisão', a.rescisao)}
      ${(() => { const R = AuditCons.reaj(c), xs = AuditCons.ITENS.map(([k]) => a[k] || {}), vistos = new Set(), det = xs.filter(x => x.detalhe && !/^n[ãa]o identificad/i.test(x.detalhe) && !vistos.has(x.detalhe) && vistos.add(x.detalhe)).map(x => esc(x.detalhe) + (x.ref ? ` <i>(${esc(x.ref)})</i>` : '')), r0 = xs.find(x => x.ref) || {}; // temas sinônimos: uma linha só
        return lin('Reajuste / repactuação / revisão / reequilíbrio', `prevê: <b>${esc(R.preve)}</b> · já houve: <b>${esc(R.houve)}</b>${R.quando ? ' (' + esc(R.quando) + ')' : ''}${R.prox ? ' · próximo: <b>' + esc(fmtDate(R.prox)) + '</b>' : ''}${R.indice ? ' · índice ' + esc(R.indice) : ''}${R.dataBase ? ' · data-base ' + esc(R.dataBase) : ''}${det.length && a.reajuste?.ref ? ` <i>(${esc(a.reajuste.ref)})</i>` : ''}${det.length ? '<br><small>' + det.join('<br>') + '</small>' : ''}` + (det.length ? '' : ref(r0))); })()}
      ${(K => K ? lin('Convenção coletiva (CCT)', `${esc(AuditCons.cctTxt(K))}${K.vigencia ? ' · vigência ' + esc(K.vigencia) : ''}${K.x.sindicatos && !/^n[ãa]o ident/i.test(K.x.sindicatos) ? '<br><small>' + esc(K.x.sindicatos) + '</small>' : ''}
        ${K.postos.length ? `<table class="${rel ? 'r-t small' : 'mini'}"><thead><tr><th>Função</th><th>Qtd.</th><th>Salário no contrato</th><th>Piso da CCT</th><th>Variação</th></tr></thead><tbody>${K.postos.map(p => `<tr><td>${esc(p.funcao)}</td><td>${num(p.quantidade) ?? '—'}</td><td>${num(p.salarioContrato) !== null ? esc(fmtMoney(p.salarioContrato)) : '—'}</td><td>${num(p.pisoCCT) !== null ? esc(fmtMoney(p.pisoCCT)) : '—'}</td><td>${num(p.variacao) !== null ? num(p.variacao).toFixed(2).replace('.', ',') + '%' : '—'}</td></tr>`).join('')}</tbody></table>` : ''}
        ${K.x.beneficios && !/^n[ãa]o ident/i.test(K.x.beneficios) ? `<small><b>Benefícios:</b> ${esc(K.x.beneficios)}</small><br>` : ''}
        Custo mensal pela planilha: <b>${K.atual !== null ? esc(fmtMoney(K.atual)) : 'não identificado'}</b> · estimado com a CCT: <b>${K.est !== null ? esc(fmtMoney(K.est)) : 'não identificado'}</b> · impacto: <b>${K.imp !== null ? esc(fmtMoney(K.imp)) + '/mês' + (K.pct !== null ? ' (' + K.pct.toFixed(1).replace('.', ',') + '%)' : '') : 'não identificado'}</b> · repactuação já pedida: <b>${esc(t(K.x.repactuacaoPedida))}</b>
        ${K.x.observacao ? `<br><small>${esc(K.x.observacao)}</small>` : ''}` + ref(K.x)) : '')(AuditCons.cct(c))}
      </tbody></table>
      <h4>Obrigações operacionais</h4>${lista(a.obrigacoesOperacionais)}
      <h4>Exigências documentais</h4>${lista(a.exigenciasDocumentais)}
      <h4>Conclusões da auditoria</h4>
      <p><b>Viabilidade econômico-financeira:</b> ${esc(t(a.viabilidade))}</p>
      ${rs.length ? `<table class="${rel ? 'r-t small' : 'mini ac-rs'}"><thead><tr><th>Risco</th><th>Nível</th><th>Consequência</th><th>Providência</th><th>Setor</th></tr></thead><tbody>${rs.map(x => `<tr><td><b>${esc(x.tipo || '')}</b> ${esc(x.descricao || '')}${ref(x)}${AuditCons.achadoNota(c, x.descricao)}</td><td><span class="${rel ? 'r-risk' : 'ac-nv'} ${nv(x.nivel)}">${esc(x.nivel || '')}</span></td><td>${esc(x.consequencia || '')}</td><td>${esc(x.providencia || '')}</td><td>${esc(x.setor || '')}</td></tr>`).join('')}</tbody></table>` : `<p><i>Nenhum risco apontado.</i></p>`}
      <h4>Oportunidades de repactuação ou recuperação de valores</h4>${(a.oportunidades || []).length ? `<ul>${a.oportunidades.map(o => `<li>${esc(o.descricao || '')}${o.fundamento ? ' — ' + esc(o.fundamento) : ''}${ref(o)}${(t => t ? `<small class="diverge">⚠ ${esc(t)}</small>` : '')(AuditCons.opDiv(c, o))}</li>`).join('')}</ul>` : '<p><i>Nenhuma identificada com os documentos disponíveis.</i></p>'}
      <h4>Acompanhamento preventivo</h4>${lista(a.acompanhamento)}
      <h4>Documentos analisados</h4>${lista(a.documentosAnalisados || a.arquivos)}
      <h4>Documentos adicionais necessários</h4>${lista(a.documentosFaltantes)}
    </div>`;
  },
  ficha(e, c, volta) {
    const m = UI.modal({ title: 'Ficha de auditoria consultiva', sub: esc(`${c.codigo} · ${c.tomador || ''}${c.auditoria?.em ? ' · ' + fmtDateTime(c.auditoria.em) : ''}`), wide: true, body: AuditCons.fichaHtml(c),
      foot: `<button class="btn ghost" id="acVolta">${icon('chevL')} Voltar ao contrato</button><span class="sp"></span><button class="btn primary" id="acPrint">${icon('printer')} Imprimir / PDF</button>` });
    $('#acVolta', m).onclick = () => volta();
    $('#acPrint', m).onclick = () => Timbre.imprimir(`<h1>FICHA DE AUDITORIA CONSULTIVA</h1><p style="text-align:center"><b>${esc(c.codigo)} — ${esc(c.tomador || '')}</b><br>${esc(e.razao || '')}</p>` + AuditCons.fichaHtml(c, true), 'Ficha de auditoria — ' + c.codigo);
  },

  /* ---------- em lote (dentro do "Relatório de auditoria") ---------- */
  /** bloco da janela do relatório: usa o seletor "Contratos da auditoria consultiva" da própria janela */
  loteHtml(e) {
    return `<div class="fld full ac-lote"><label>Auditoria consultiva (IA)</label><p class="small" id="acCont" style="margin:0 0 6px"></p>
      <p class="muted small" style="margin:0 0 8px">A IA lê os PDFs de cada contrato (contrato, aditivos, apostilamentos, TR e planilhas) e monta a ficha individual que entra na seção “Auditoria consultiva” do relatório. Analisa os contratos escolhidos acima que ainda não foram lidos (1 a 3 minutos cada). Pode fechar a janela: a análise continua e o progresso volta ao reabrir.</p>
      <div class="btn-row"><label class="switch small"><input type="checkbox" id="acRe"><span></span>Refazer os já analisados</label><button type="button" class="btn primary" id="acLote">${icon('sparkle')} Analisar</button></div>
      <div id="acProg">${AuditCons._rodando ? AuditCons._prog || '' : ''}</div></div>`;
    // (ao abrir o quadro, o selo do canto some — o progresso aparece aqui)
  },
  fila(e, g, re) {
    return empRecs('contratos', e.id).filter(c => Consult.noGrupo(c, g) && (re || !c.auditoria || c.auditoria.manual || AuditCons.semFimAntigo(c)) && AuditCons.arquivos(e, c).length) /* sem PDF juntado não há o que a IA ler */.sort((x, y) => String(x.codigo).localeCompare(String(y.codigo), 'pt-BR', { numeric: true }));
  },
  escopo(e, g) { return g ? (g.startsWith('UF:') ? `Contratos em ${g.slice(3)}` : g) : `Todos os contratos da ${e.sigla || e.fantasia || e.razao}`; },
  contador(e, g) {
    const cs = empRecs('contratos', e.id).filter(c => Consult.noGrupo(c, g)), an = c => c.auditoria && !c.auditoria.manual, feitos = cs.filter(an).length, pend = cs.filter(c => !an(c) && AuditCons.arquivos(e, c).length).length, velhos = AuditCons.fila(e, g, false).filter(an).length;
    const el = $('#acCont'); const semPdf = cs.filter(c => !(c.auditoria && !c.auditoria.manual) && !AuditCons.arquivos(e, c).length).length;
    const re = $('#acRe')?.checked, vai = AuditCons.fila(e, g, !!re).length;
    if (el) el.innerHTML = `<b>${esc(AuditCons.escopo(e, g))}</b> — ${cs.length} contrato(s): <b>${feitos}</b> já analisados pela IA · <b>${pend}</b> com documento e ainda sem análise${velhos ? ` · <b>${velhos}</b> analisado(s) com vigência a reler` : ''} · <b>${semPdf}</b> sem documento juntado (a IA não tem o que ler).<br>Ao clicar em “Analisar”: <b>${vai}</b> contrato(s) ${re ? 'serão analisados de novo (refazer)' : 'ainda sem análise serão analisados'}${vai ? ` — ${esc(AuditCons.fila(e, g, !!re).map(c => c.codigo).slice(0, 12).join(', '))}${vai > 12 ? '…' : ''}` : ''}.`;
  },
  bindLote(m0, e) {
    let m = m0;
    const b = $('#acLote', m), sel = $('select[name=grupo]', m); if (!b) return;
    const cont = () => AuditCons.contador(e, sel?.value || ''); cont(); sel?.addEventListener('change', cont);
    $('#acRe', m)?.addEventListener('change', cont);
    if (AuditCons._rodando) b.disabled = true;
    Tarefa._dlg = e.id; Tarefa.render(); Tarefa.tick();
    b.onclick = async () => {
      if (AuditCons._rodando || b.dataset.go) return; b.dataset.go = '1'; b.disabled = true; setTimeout(() => { delete b.dataset.go; }, 4000); // evita duas análises ao mesmo tempo (duplo clique)
      const g = sel?.value || '', re = $('#acRe', m).checked, k = 'af-refazer:' + e.id + ':' + g;
      let desde = ''; try { desde = re ? localStorage.getItem(k) || '' : ''; } catch (_) {}
      let fila = AuditCons.fila(e, g, re);
      if (re && desde) { const resto = fila.filter(c => String(c.auditoria?.em || '') < desde); if (resto.length < fila.length && await UI.confirm(`${fila.length - resto.length} contrato(s) já foram refeitos na rodada anterior (iniciada em ${fmtDateTime(desde)}). Continuar só dos ${resto.length} que faltam?`, 'Continuar dos que faltam', false)) fila = resto; else desde = ''; Report.dialog(e); m = $('#modal'); }
      if (re && !desde) try { localStorage.setItem(k, new Date().toISOString()); } catch (_) {}
      if (!fila.length) { b.disabled = false; return UI.toast('Nenhum contrato pendente nessa seleção.', 'ok'); }
      AuditCons.rodar(m, e, fila, '', { escopo: AuditCons.escopo(e, g), onFim: R => { if (re && !R.erro.length && !R.parado) try { localStorage.removeItem(k); } catch (_) {} } });
    };
  },

  /** redesenha a tela aberta (cards, contadores, listas) a cada contrato concluído — exceto se houver janela aberta ou campo em edição */
  atualizarTela() {
    const a = document.activeElement;
    const rel = $('#modal #acProg');
    if (($('#modal') && !rel) || (!rel && a && a.matches && a.matches('input:not([type=checkbox]),textarea'))) return;
    try { App.render(true); } catch (_) {}
  },
  /** roda a análise de uma fila de contratos. O progresso aparece no quadro #acProg (Relatório de auditoria
   *  ou assistente da CCT); se nenhum estiver aberto, num selo no canto da tela. o.onItem(c, ok, erro) a cada contrato. */
  async rodar(host, e, fila, titulo = '', o = {}) {
    if (AuditCons._rodando) return UI.toast('Já há uma análise em andamento — acompanhe pelo selo no canto da tela.', 'warn');
    AuditCons._rodando = true;
    const chave = Tarefa.chave(e), base = { empresa: e.fantasia || e.razao, titulo: titulo || 'Auditoria consultiva', n: fila.length, i: 0, ok: 0, erros: 0 };
    try { let tr = await Tarefa.api('pegar', chave, base); if (tr && tr.ok === false && tr.tarefa.por === Tarefa.eu && Date.now() - tr.tarefa.at > 5 * 60000 && await UI.confirm(`A análise que você começou em outro aparelho está sem sinal há ${Math.round((Date.now() - tr.tarefa.at) / 60000)} min (aparelho desligado ou aba fechada?). Continuar deste aparelho, de onde parou?`, 'Continuar daqui', false)) tr = await Tarefa.api('pegar', chave, base, true); if (tr && tr.ok === false) { const t = tr.tarefa; AuditCons._rodando = false; if ($('#acLote')) $('#acLote').disabled = true; Tarefa.render(); return UI.toast(`${Tarefa.quem(t)} já está rodando esta análise (${Math.min((t.i || 0) + 1, t.n)} de ${t.n}). Acompanhe o progresso pelo selo — “Analisar” libera quando terminar.`, 'warn', 9000); } } catch (_) { /* sem conexão com o servidor: segue sem a trava */ }
    const Pq = () => $('#acProg'), Bq = () => $('#acLote');
    const R = AuditCons._run = { titulo: titulo || 'Auditoria consultiva', escopo: o.escopo || [...new Set(fila.map(tomadorBase))].join(', '), cods: fila.map(c => c.codigo), feitos: [], n: fila.length, i: 0, ok: 0, erro: [], cod: '', ini: Date.now(), fim: false, abrir: o.abrir || null };
    AuditCons._parar = false; AuditCons._rodando = true; if (Bq()) Bq().disabled = true;
    $('.ac-lote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    for (const [i, c] of fila.entries()) {
      if (AuditCons._parar) break;
      Object.assign(R, { i, cod: c.codigo, onde: tomadorBase(c) + (c.unidade ? ' · ' + c.unidade : '') });
      Tarefa.api('atualizar', chave, { ...base, i, ok: R.ok, erros: R.erro.length, cod: c.codigo, onde: R.onde }).then(x => { if (x && x.tarefa && x.tarefa.parar && !AuditCons._parar) { AuditCons._parar = true; UI.toast('Parada pedida de outro aparelho: termina o contrato atual e para.', 'warn', 8000); } }).catch(() => {});
      const P = Pq(); if (Bq()) Bq().disabled = true;
      AuditCons._prog = `<div class="ac-prog">${titulo ? `<div class="small"><b>${esc(titulo)}</b></div>` : ''}<div><b>${i + 1} de ${fila.length}</b> · ${esc(c.codigo)} — ${esc(R.onde)}${AuditCons.resta() ? ' · ' + AuditCons.resta() : ''}</div><div class="bar"><i style="width:${Math.round(i / fila.length * 100)}%"></i></div><button type="button" class="btn ghost sm" id="acStop">Parar</button></div>`;
      if (P) { P.innerHTML = AuditCons._prog; $('#acStop', P).onclick = () => AuditCons.parar(); }
      AuditCons.selo();
      try { await AuditCons.analisar(e, c); R.ok++; R.feitos.push(c.codigo); o.onItem && o.onItem(c, true); AuditCons.atualizarTela(); AuditCons.contador(e, $('#modal select[name=grupo]')?.value || ''); }
      catch (er) { R.erro.push({ c, msg: er.message }); o.onItem && o.onItem(c, false, er.message); }
    }
    R.parado = AuditCons._parar && R.ok + R.erro.length < fila.length;
    Tarefa.api('soltar', chave, { ...base, i: R.i + 1, ok: R.ok, erros: R.erro.length }).catch(() => {});
    AuditCons._rodando = false; R.fim = true; R.i = fila.length; AuditCons.atualizarTela(); if (Bq()) Bq().disabled = false;
    AuditCons.contador(e, $('#modal select[name=grupo]')?.value || '');
    const P = Pq(); if (P) P.innerHTML = `<div class="notice ${R.erro.length ? 'warn' : 'soft'}">${icon(R.erro.length ? 'alert' : 'check')}<div><b>${R.parado ? 'Análise interrompida' : 'Análise concluída'} — ${esc(R.escopo)}</b> <small class="muted">(${esc(fmtDateTime(new Date().toISOString()))})</small><br>${R.ok} de ${R.n} contrato(s) analisados${R.feitos.length ? ': ' + esc(R.feitos.join(', ')) : ''}.${R.parado ? ` Faltaram ${R.n - R.ok - R.erro.length}; clique em “Analisar” para continuar.` : ''}${R.erro.length ? `<br>Não analisados (${R.erro.length}):<ul>${R.erro.map(x => `<li>${esc(x.c.codigo)}: ${esc(x.msg)}</li>`).join('')}</ul><small>Para tentar de novo só ${R.erro.length > 1 ? 'esses' : 'esse'}, clique em “Analisar” (com “Refazer” ligado, o app oferece continuar só dos que faltam).</small>` : ''}</div></div>`;
    o.onFim && o.onFim(R);
    AuditCons.selo();
  },
  parar() { AuditCons._parar = true; UI.toast('Vai parar ao terminar o contrato atual.'); },
  resta() { const R = AuditCons._run; if (!R || R.i < 1) return ''; const m = Math.round((Date.now() - R.ini) / R.i * (R.n - R.i) / 60000); return m < 1 ? 'menos de 1 min' : m < 60 ? `≈ ${m} min` : `≈ ${Math.floor(m / 60)} h ${m % 60} min`; },
  /** selo no canto da tela: aparece quando a análise está rodando e o quadro de progresso não está à vista */
  selo() {
    const R = AuditCons._run; let el = $('#acSelo');
    if (!R || $('#acProg') || R.fechado) { el?.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'acSelo'; document.body.appendChild(el); }
    el.className = 'ac-selo' + (R.fim ? (R.erro.length ? ' warn' : ' ok') : '');
    el.innerHTML = R.fim
      ? `<div class="r"><b>${icon(R.erro.length ? 'alert' : 'check')} ${esc(R.titulo)} concluída</b><button type="button" class="x" data-sx>×</button></div><div class="r"><small>${esc(R.escopo)}: ${R.ok} de ${R.n} contrato(s) analisados${R.erro.length ? ` · ${R.erro.length} com erro` : ''}</small><button type="button" data-sv>ver</button></div>`
      : `<div class="r"><b>${icon('sparkle')} ${esc(R.titulo)}</b><small>${R.i + 1} de ${R.n}</small></div><div class="bar"><i style="width:${Math.round(R.i / R.n * 100)}%"></i></div><div class="r"><small>${esc(R.cod)} · ${esc(R.onde || '')}${AuditCons.resta() ? '<br>' + AuditCons.resta() + ' restante(s)' : ''}${R.erro.length ? ` · ${R.erro.length} erro(s)` : ''}</small><span><button type="button" data-sv>ver</button> <button type="button" data-sp>parar</button></span></div>`;
    $('[data-sx]', el)?.addEventListener('click', () => { R.fechado = true; el.remove(); });
    $('[data-sp]', el)?.addEventListener('click', () => AuditCons.parar());
    $('[data-sv]', el)?.addEventListener('click', () => { if (R.fim) { R.fechado = true; el.remove(); } (R.abrir || (() => location.hash.includes('/empresa/') && Report.dialog(DB.get('empresas', location.hash.split('/')[2]))))(); });
  },

  /* ---------- quadro comparativo e relatório geral ---------- */
  /** faturamento mensal: o da planilha de controle; sem ele, o último mês faturado lançado no app (financeiro ou medições) */
  fat(c) {
    if (num(c.faturamentoMensal) !== null) return { v: num(c.faturamentoMensal), nota: c.controle ? 'fonte: planilha' : '' };
    const ult = (L, k) => { const cs = L.filter(r => r.competencia && num(r[k])).map(r => r.competencia).sort(); if (!cs.length) return null; const m = cs.pop(); return { m, v: L.filter(r => r.competencia === m).reduce((t, r) => t + (num(r[k]) || 0), 0) }; };
    const F = ult(empRecs('financeiro', c.empresaId).filter(r => r.contrato === c.codigo && r.tipo === 'Receita'), 'realizado');
    if (F) return { v: F.v, nota: `${fmtComp(F.m)}, lançamentos financeiros` };
    const M = ult(empRecs('medicoes', c.empresaId).filter(r => r.contrato === c.codigo), 'valorFaturado');
    return M ? { v: M.v, nota: `${fmtComp(M.m)}, medições` } : null;
  },
  linha(c) {
    const a = c.auditoria || {}, V = AuditCons.vig(c), val = a.valores || {}, n = AuditCons.riscos(c);
    const PD = AuditCons.postosDoc(c), postos = PD?.postos || 0, postosTxt = PD ? PD.txt : ''; // em postos (o anexo costuma trazer posto/mês)
    const sn = k => `${AuditCons.t(a[k]?.preve)} / ${AuditCons.t(a[k]?.houve)}`;
    return { c, a, V, R: AuditCons.reaj(c), P: AuditCons.docPend(c), X: AuditCons.valor(c), mensal: AuditCons.valor(c).v, global: AuditCons.valor(c).fonte === 'documento' && num(val.global) ? num(val.global) : num(c.valorAnual) ?? num(val.global), postos: postos || null, postosTxt, n, sn,
      orgao: comUF(a.identificacao?.orgao || tomadorBase(c), c), unidade: a.identificacao?.unidade || c.unidade || '', numero: a.identificacao?.numeroContrato || c.numero || '' };
  },
  planilha(e, cs) {
    const L = cs.map(AuditCons.linha), sub = `${e.razao} — quadro comparativo da auditoria consultiva em ${fmtDateTime(new Date())} · Amorim Firmo Advocacia e Consultoria Jurídica`;
    const riscos = []; L.forEach(l => (l.a.riscos || []).forEach(r => riscos.push([l.c.codigo, l.numero, r.tipo || '', r.nivel || '', r.descricao || '', r.consequencia || '', r.providencia || '', r.setor || '', r.ref || ''])));
    const ops = []; L.forEach(l => (l.a.oportunidades || []).forEach(o => ops.push([l.c.codigo, l.numero, o.descricao || '', [o.fundamento || '', AuditCons.opDiv(l.c, o) && '⚠ ' + AuditCons.opDiv(l.c, o)].filter(Boolean).join(' — '), o.ref || ''])));
    download(XLSX.write([
      { name: 'Comparativo', title: 'AUDITORIA CONSULTIVA — QUADRO COMPARATIVO', subtitle: sub,
        headers: ['Contrato', 'Nº contrato', 'Órgão', 'Unidade', 'Início', 'Término', 'Dias p/ vencer', 'Prorrogável', 'Documento pendente (vigência)', 'Valor mensal (R$)', 'Valor global (R$)', 'Faturamento mensal (R$)', 'Postos', 'Reajuste/repactuação/revisão/reequilíbrio — previsto', 'Já houve (quando)', 'Próximo reajuste', 'CCT', 'Impacto mensal da CCT (R$)', 'Repactuação pela CCT pedida?', 'Riscos altos', 'Riscos médios', 'Riscos baixos', 'Oportunidades', 'Documentos faltantes', 'Alerta de consistência', 'Analisado em'],
        types: ['text', 'text', 'text', 'text', 'text', 'text', 'num', 'text', 'text', 'money', 'money', 'num', 'text', 'text', 'text', 'text', 'money', 'text', 'num', 'num', 'num', 'num', 'text', 'text', 'text'],
        rows: L.map(l => [l.c.codigo, l.numero, l.orgao, l.unidade, fmtDate(l.V.ini), fmtDate(l.V.fim), isISO(l.V.fim) ? daysUntil(l.V.fim) : '', AuditCons.t(l.V.prorr), l.P ? l.P.doc + (l.P.juntado ? ' (já juntado — reanalisar)' : '') : '', l.mensal ?? '', l.global ?? '', AuditCons.fat(l.c)?.v ?? '', l.postos ?? '', l.R.preve, l.R.houve + (l.R.quando ? ' (' + l.R.quando + ')' : ''), l.R.prox ? fmtDate(l.R.prox) : '', ...(K => K ? [AuditCons.cctTxt(K), K.imp ?? '', AuditCons.t(K.x.repactuacaoPedida)] : ['', '', ''])(AuditCons.cct(l.c)), l.n.Alto, l.n.Médio, l.n.Baixo, (l.a.oportunidades || []).length, (l.a.documentosFaltantes || []).join('; '), l.a.alerta || '', l.a.em ? fmtDateTime(l.a.em) : 'não analisado']) },
      { name: 'Riscos', title: 'RISCOS POR CONTRATO', subtitle: sub, headers: ['Contrato', 'Nº', 'Tipo', 'Nível', 'Risco', 'Consequência', 'Providência', 'Setor', 'Referência'], types: Array(9).fill('text'), rows: riscos },
      { name: 'Oportunidades', title: 'OPORTUNIDADES DE ATUALIZAÇÃO FINANCEIRA', subtitle: sub, headers: ['Contrato', 'Nº', 'Oportunidade', 'Fundamento', 'Referência'], types: Array(5).fill('text'), rows: ops }
    ]), `Auditoria_consultiva_${(e.fantasia || e.razao).replace(/[^\w]+/g, '_')}_${todayISO()}.xlsx`);
    UI.toast('Planilha comparativa gerada.');
  },
  /** seções do Relatório de auditoria */
  /** colunas "Contrato" (código + nº) e "Órgão / unidade" usadas em todas as tabelas do relatório */
  ctCols(c) {
    if (!c) return ['—', '—'];
    const a = c.auditoria || {}, org = comUF(a.identificacao?.orgao || tomadorBase(c), c), un = a.identificacao?.unidade || c.unidade || '', n = a.identificacao?.numeroContrato || c.numero || '';
    return [esc(c.codigo) + (n ? '<br><small>' + esc(n) + '</small>' : ''), esc(org) + (un && un !== org ? '<br><small>' + esc(un) + '</small>' : '')];
  },
  /** legenda dos níveis de risco (texto curto para tabelas e rodapé) */
  RISCO_LEG: 'Níveis de risco — Alto: pode causar prejuízo financeiro relevante, glosa, sanção, rescisão ou responsabilização trabalhista/previdenciária; providência imediata. · Médio: pode gerar perda, glosa parcial ou descumprimento se não tratado; providência a curto prazo. · Baixo: falha formal ou ponto de melhoria, sem impacto financeiro imediato; acompanhar.',
  legHtml: () => `<p class="r-leg">${esc(AuditCons.RISCO_LEG)}</p>`,
  /** problemas de um contrato crítico, cada um com a providência */
  critItens(l) {
    const it = [], fim = l.V.fim, d = isISO(fim) ? daysUntil(fim) : null;
    if (l.a.alerta) it.push({ p: '<b>Documentos inconsistentes</b>: ' + esc(String(l.a.alerta).slice(0, 220)), f: 'Conferir os PDFs juntados a este contrato, retirar os que forem de outro contrato e juntar os corretos; depois, refazer a análise.', s: 'Administrativo' });
    (l.a.riscos || []).filter(r => /^alto/i.test(r.nivel || '')).forEach(r => it.push({ p: '<b>Risco alto</b>: ' + esc(r.descricao || 'não descrito') + AuditCons.achadoNota(l.c, r.descricao), f: esc(r.providencia || 'definir providência'), s: r.setor }));
    if (d !== null && d < 0) it.push({ p: `<b>Vigência vencida</b> em ${esc(fmtDate(fim))} sem registro de prorrogação`, f: 'Confirmar se houve termo aditivo de prorrogação e juntá-lo; se não houve, verificar a continuidade da prestação e o pagamento dos serviços sem cobertura contratual.', s: 'Jurídico' });
    else if (d !== null && d <= 90) it.push({ p: `<b>Vence em ${d} dia(s)</b> (${esc(fmtDate(fim))})`, f: 'Pedir a prorrogação ao órgão, com as repactuações pendentes, antes do vencimento (o pedido feito depois da prorrogação fica precluso).', s: 'Jurídico' });
    return it.length ? it : [{ p: '—', f: '—', s: '' }];
  },
  relatorio(e, cs, H, tbl, grupo) {
    const L = cs.map(AuditCons.linha), feitos = L.filter(l => l.c.auditoria), soma = k => L.reduce((s, l) => s + (l[k] || 0), 0);
    const crit = L.filter(l => l.a.alerta || l.n.Alto || (isISO(l.V.fim) && daysUntil(l.V.fim) <= 90));
    const prov = []; L.forEach(l => (l.a.riscos || []).filter(r => /^alto/i.test(r.nivel || '')).forEach(r => prov.push([...AuditCons.ctCols(l.c), esc(r.descricao || '') + AuditCons.achadoNota(l.c, r.descricao), esc(r.providencia || ''), esc(r.setor || '')])));
    const ops = []; L.forEach(l => (l.a.oportunidades || []).forEach(o => ops.push([...AuditCons.ctCols(l.c), esc(o.descricao || '') + (t => t ? `<small class="diverge">⚠ ${esc(t)}</small>` : '')(AuditCons.opDiv(l.c, o)), esc(o.fundamento || '')])));
    const venc = L.filter(l => isISO(l.V.fim) && daysUntil(l.V.fim) < 0).length, v90 = L.filter(l => isISO(l.V.fim) && daysUntil(l.V.fim) >= 0 && daysUntil(l.V.fim) <= 90).length;
    const out = [];
    const gtx = grupo && grupo.startsWith('UF:') ? 'contratos em ' + grupo.slice(3) : grupo;
    out.push(`<section>${H('Auditoria consultiva — relatório geral' + (gtx ? ' (' + gtx + ')' : ''))}
      <p>${cs.length} contrato(s) no escopo${gtx ? ` — ${esc(gtx)}` : ''}; ${feitos.length} com ficha de auditoria consultiva.${feitos.length < cs.length ? ` <i class="r-gap">${cs.length - feitos.length} ainda sem análise.</i>` : ''}</p>
      <div class="r-kpis"><div><b>${soma('mensal') ? fmtMoneyShort(soma('mensal')) : '—'}</b><span>valor mensal somado</span></div><div><b>${soma('global') ? fmtMoneyShort(soma('global')) : '—'}</b><span>valor global somado</span></div><div><b>${soma('postos') ? fmtNum(soma('postos')) : '—'}</b><span>postos de trabalho</span></div><div><b>${venc} / ${v90}</b><span>vencidos / vencem em 90 dias</span></div></div>
      <h3>Contratos críticos — o que está errado e o que fazer</h3><p class="small">Um contrato entra aqui por <b>documentos inconsistentes</b>, <b>risco alto</b> apontado pela auditoria, <b>vigência vencida</b> ou <b>vencimento em até 90 dias</b>. Cada linha diz o problema encontrado e a providência.</p>${crit.length ? tbl(['Contrato', 'Órgão / unidade', 'Problema', 'O que fazer', 'Responsável'], crit.flatMap(l => AuditCons.critItens(l).map((x, i) => [...(i ? ['', ''] : AuditCons.ctCols(l.c)), x.p, x.f, esc(x.s || '')])), 'small') + AuditCons.legHtml() : '<p>Nenhum contrato crítico identificado.</p>'}
      <h3>Oportunidades de atualização financeira</h3>${ops.length ? tbl(['Contrato', 'Órgão / unidade', 'Oportunidade', 'Fundamento'], ops, 'small') : '<p>Nenhuma identificada com os documentos disponíveis.</p>'}
      <p class="r-muted">Fatos contratuais e conclusões da auditoria estão separados em cada ficha. Informações ausentes dos documentos aparecem como “não identificado”; não se presume lucro, prejuízo ou crédito sem dados suficientes.</p></section>`);
    // impacto da CCT nos custos
    const KK = L.map(l => ({ l, K: AuditCons.cct(l.c) })).filter(x => x.K);
    if (KK.length) { const tot = KK.reduce((s, x) => s + (x.K.imp || 0), 0), aPed = KK.filter(x => x.K.pedida !== 'sim' && x.K.imp > 0);
      out.push(`<section>${H('Impacto da convenção coletiva (CCT) nos custos')}
      <p>${KK.length} contrato(s) com convenção coletiva entre os documentos analisados. Impacto mensal estimado: <b>${esc(fmtMoney(tot))}</b>${aPed.length ? `; <b>${aPed.length}</b> contrato(s) com repactuação ainda não pedida, somando <b>${esc(fmtMoney(aPed.reduce((s, x) => s + x.K.imp, 0)))}/mês</b>` : ''}. Estimativa da IA: pisos e benefícios da CCT aplicados à planilha de custos de cada contrato, mantidos os demais percentuais.</p>
      ${tbl(['Contrato', 'Órgão / unidade', 'CCT', 'Custo mensal (planilha)', 'Estimado com a CCT', 'Impacto mensal', 'Repactuação pedida?'], KK.map(({ l, K }) => [...AuditCons.ctCols(l.c), esc(AuditCons.cctTxt(K)), K.atual !== null ? `<span class="nw">${esc(fmtMoney(K.atual))}</span>` : '—', K.est !== null ? `<span class="nw">${esc(fmtMoney(K.est))}</span>` : '—', K.imp !== null ? `<span class="nw"><b>${esc(fmtMoney(K.imp))}</b></span>${K.pct !== null ? '<br><small>' + K.pct.toFixed(1).replace('.', ',') + '%</small>' : ''}${K.prelim ? '<br><small class="r-gap">preliminar</small>' : ''}` : '<i class="r-gap">não calculado</i>', K.pedidaFonte ? `Sim<small class="fonte">(${esc(K.pedidaFonte)})</small>` : esc(AuditCons.t(K.x.repactuacaoPedida))]), 'small')}</section>`); }
    // documentos pendentes de juntada (lista pronta para pedir à empresa)
    const pend = L.map(l => ({ l, P: l.P && !l.P.juntado ? l.P : null, outros: (l.a.documentosFaltantes || []).filter(Boolean) })).filter(x => x.P || x.outros.length);
    const porDoc = {}; pend.forEach(x => x.P && (porDoc[x.P.doc] = porDoc[x.P.doc] || []).push(x.l.c.codigo));
    if (pend.length) out.push(`<section>${H('Documentos pendentes de juntada')}
      <p>Documentos que não estão no sistema e são necessários para concluir a auditoria — em especial, para fixar o início e o término da vigência. Recomenda-se solicitá-los à empresa.</p>
      ${Object.keys(porDoc).length ? `<h3>Para fixar a vigência</h3><ul>${Object.entries(porDoc).map(([d, cs]) => `<li><b>${esc(d)}</b> — ${cs.length} contrato(s): ${esc(cs.join(', '))}</li>`).join('')}</ul>` : ''}
      ${tbl(['Contrato', 'Órgão / unidade', 'Vigência — documento pendente', 'Outros documentos apontados pela auditoria'], pend.map(x => [...AuditCons.ctCols(x.l.c), x.P ? `<b>${esc(x.P.doc)}</b><br><small>${esc(x.P.motivo)}</small>` : '—', x.outros.length ? x.outros.map(esc).join('<br>') : '—']), 'small')}</section>`);
    out.push(`<section>${H('Quadro comparativo dos contratos')}${tbl(['Contrato', 'Órgão / unidade', 'Vigência', 'Mensal', 'Global', 'Faturamento mensal', 'Postos', 'Reajuste / repactuação / revisão / reequilíbrio', 'Riscos A/M/B'], L.map(l => [...AuditCons.ctCols(l.c), `${(G => `${l.V.ini ? esc(fmtDate(l.V.ini)) : '—'}${AuditCons.fonteHtml(G.ini)}<br>${l.V.fim ? esc(fmtDate(l.V.fim)) : '—'}${AuditCons.fonteHtml(G.fim)}`)(AuditCons.vigCampos(l.c))}${l.P && !l.V.nota ? `<br><small class="r-gap">pendente: ${esc(l.P.doc)}</small>` : ''}`, l.mensal !== null ? `<span class="nw">${esc(fmtMoney(l.mensal))}</span>${AuditCons.fonteHtml(l.X)}` : '—', l.global !== null ? `<span class="nw">${esc(fmtMoney(l.global))}</span>` : '—', (F => F ? `<span class="nw">${esc(fmtMoney(F.v))}</span>${F.nota ? `<small class="fonte">(${esc(F.nota)})</small>` : ''}` : '—')(AuditCons.fat(l.c)), l.postosTxt || '—', `<small>Previsto: <b>${esc(l.R.preve)}</b><br>Já houve: <b>${esc(l.R.houve)}</b>${l.R.quando ? ' (' + esc(String(l.R.quando).slice(0, 60)) + ')' : ''}${l.R.nota ? `<span class="fonte">(${esc(l.R.nota)})</span>` : ''}${l.R.prox ? `<br>Próximo: <b>${esc(fmtDate(l.R.prox))}</b>` : ''}</small>`, l.c.auditoria ? `${l.n.Alto}/${l.n.Médio}/${l.n.Baixo}${l.a.alerta ? '<br><b class="r-gap">⚠ docs inconsistentes</b>' : ''}` : '<i class="r-gap">sem análise</i>']), 'small cmp')}<p class="r-muted">Reajuste, repactuação, revisão e reequilíbrio são tratados como um só tema: se o contrato prevê, se já houve e quando é o próximo. Riscos A/M/B: quantidade de riscos alto / médio / baixo apontados na ficha.</p>${AuditCons.legHtml()}</section>`);
    out.push(`<section>${H('Fichas individuais dos contratos')}${feitos.length ? AuditCons.legHtml() +  feitos.map(l => `<div class="r-ficha"><h3>${esc(l.c.codigo)} — ${esc(l.orgao)}${l.unidade ? ' · ' + esc(l.unidade) : ''}</h3>${AuditCons.fichaHtml(l.c, true)}</div>`).join('') : '<p>Nenhum contrato analisado ainda. Use “Auditoria consultiva (IA)” no painel da empresa.</p>'}</section>`);
    return out.join('');
  }
};

/* =====================================================================
   TAREFAS EM ANDAMENTO (por login): trava a mesma análise para não rodar duas
   vezes ao mesmo tempo e mostra o progresso para o resto do escritório — no
   selo do canto da tela e no quadro de progresso do Relatório de auditoria.
   O dono pode acompanhar e parar de outro aparelho (ex.: começou no PC, para
   pelo celular); depois de parada, “Analisar” em qualquer aparelho retoma.
   ===================================================================== */
const Tarefa = {
  todas: {}, eu: '', _vistos: null, _tick: 0, _ocultos: {},
  disp() { let d = ''; try { d = localStorage.getItem('af-disp') || ''; if (!d) { d = uid('dv'); localStorage.setItem('af-disp', d); } } catch (_) { d = Tarefa._d ||= uid('dv'); } return d; },
  chave: e => 'auditoria:' + e.id,
  async api(op, chave, dados = {}, forcar) {
    if (!Session.remote) return { ok: true };
    const r = await api('tarefa', { op, chave, dados: { ...dados, disp: Tarefa.disp() }, forcar });
    Tarefa.receber(r); return r;
  },
  /** tarefa de outra pessoa (ou do mesmo login em outro aparelho) rodando nesta empresa */
  outra(e) { const t = Tarefa.todas[Tarefa.chave(e)]; return t && t.disp !== Tarefa.disp() ? t : null; },
  receber(r) {
    if (!r || !r.todas) return; Tarefa.todas = r.todas; Tarefa.eu = r.eu || Tarefa.eu;
    const fins = Object.entries(Tarefa.todas).filter(([k]) => k.startsWith('fim:'));
    if (!Tarefa._vistos) Tarefa._vistos = new Set(fins.map(([k, t]) => k + t.fim)); // ao abrir o app, não avisa o que já tinha terminado
    fins.forEach(([k, t]) => { const id = k + t.fim; if (Tarefa._vistos.has(id)) return; Tarefa._vistos.add(id); if (t.disp === Tarefa.disp()) return;
      UI.toast(`${t.titulo || 'Análise'} — ${t.empresa || 'empresa'}: concluída por ${t.por === Tarefa.eu ? 'você (no outro aparelho)' : t.nome} (${t.ok || 0} de ${t.n || 0} ${t.unid || 'contrato(s)'}).${t.chave && t.chave.startsWith('juntada:') ? ' Falta a conferência de quem juntou.' : ''} Atualizando os dados…`, 'ok', 9000);
      DB.pull().then(() => App.render(true)).catch(() => {}); });
    Tarefa.render();
  },
  async tick() {
    if (!Session.remote || !Session.isStaff || document.hidden) return;
    Tarefa._tick++;
    const ativa = Object.keys(Tarefa.todas).some(k => !k.startsWith('fim:')), dlg = !!$('#acLote');
    if (!ativa && !dlg && (Tarefa._tick - 1) % 4) return; // sem nada rodando: confere a cada ~1 min
    try { Tarefa.receber(await api('tarefa', { op: 'ver' })); } catch (_) {}
  },
  iniciar() { if (Tarefa._iv || !Session.remote) return; Tarefa._iv = setInterval(Tarefa.tick, 15000); setTimeout(Tarefa.tick, 2000); },
  resta(t) { if (!t || !t.i) return ''; const m = Math.round((Date.now() - t.ini) / t.i * (t.n - t.i) / 60000); return m < 1 ? 'menos de 1 min' : m < 60 ? `≈ ${m} min` : `≈ ${Math.floor(m / 60)} h ${m % 60} min`; },
  quem: t => t.por === Tarefa.eu ? 'Você (em outro aparelho)' : t.nome,
  progHtml(t) {
    return `<div class="ac-prog"><div class="small"><b>${esc(Tarefa.quem(t))}</b> está rodando “${esc(t.titulo || 'Auditoria consultiva')}” desde ${esc(fmtDateTime(new Date(t.ini).toISOString()).slice(-5))}${t.parar ? ' · <b>parando…</b>' : ''}</div>
      <div><b>${Math.min((t.i || 0) + 1, t.n || 0)} de ${t.n || 0}</b>${t.cod ? ' · ' + esc(t.cod) : ''}${t.onde ? ' — ' + esc(t.onde) : ''}${Tarefa.resta(t) ? ' · ' + Tarefa.resta(t) : ''}</div><div class="bar"><i style="width:${Math.round((t.i || 0) / (t.n || 1) * 100)}%"></i></div>
      ${t.por === Tarefa.eu && !t.parar ? `<button type="button" class="btn ghost sm" data-tfpar="${esc(t.chave)}">Parar (no outro aparelho)</button>` : `<small class="muted">Para não analisar em dobro, “Analisar” fica bloqueado até terminar.${t.por === Tarefa.eu ? ' Depois de parar, clique em “Analisar” aqui para continuar deste aparelho.' : ''}</small>`}</div>`;
  },
  pedirParar(chave) { Tarefa.api('parar', chave).then(() => UI.toast('O outro aparelho vai parar ao terminar o contrato atual. Depois, clique em “Analisar” para continuar daqui.', 'ok', 8000)).catch(er => UI.toast(er.message, 'bad')); },
  /** selo no canto (tarefa rodando em outro aparelho) e quadro do Relatório de auditoria aberto */
  render() {
    const outras = Object.values(Tarefa.todas).filter(t => t && t.chave && !t.fim && t.disp !== Tarefa.disp());
    // quadro do Relatório de auditoria
    const P = $('#acProg'), B = $('#acLote'), eid = Tarefa._dlg;
    if (B && eid && !AuditCons._rodando) { const t = outras.find(x => x.chave === 'auditoria:' + eid); B.disabled = !!t; if (P) { if (t) P.innerHTML = Tarefa.progHtml(t); else if (P.dataset.tf) P.innerHTML = ''; P.dataset.tf = t ? '1' : ''; } }
    // selo
    let el = $('#tfSelo'); const t = outras.find(x => !Tarefa._ocultos[x.chave + x.ini]);
    if (!t || $('#acSelo') || (P && B && eid && 'auditoria:' + eid === t.chave)) { el?.remove(); }
    else {
      if (!el) { el = document.createElement('div'); el.id = 'tfSelo'; document.body.appendChild(el); }
      el.className = 'ac-selo tf';
      el.innerHTML = `<div class="r"><b>${icon('sparkle')} ${esc(Tarefa.quem(t))}</b><button type="button" class="x" data-tfx>×</button></div><div class="r"><small>${esc(t.titulo || 'Auditoria consultiva')} · ${esc(t.empresa || '')}</small><small>${Math.min((t.i || 0) + 1, t.n || 0)} de ${t.n || 0}${t.unid ? ' ' + esc(t.unid) : ''}</small></div><div class="bar"><i style="width:${Math.round((t.i || 0) / (t.n || 1) * 100)}%"></i></div><div class="r"><small>${esc(t.cod || '')}${Tarefa.resta(t) ? ' · ' + Tarefa.resta(t) + ' restante(s)' : ''}${t.parar ? ' · parando…' : ''}</small><span>${t.por === Tarefa.eu && !t.parar && t.chave.startsWith('auditoria:') ? '<button type="button" data-tfpar="' + esc(t.chave) + '">parar</button> ' : ''}<button type="button" data-tfv>ver</button></span></div>`;
      $('[data-tfx]', el).onclick = () => { Tarefa._ocultos[t.chave + t.ini] = 1; el.remove(); };
      $('[data-tfv]', el).onclick = () => { const e = DB.get('empresas', t.chave.split(':')[1]); if (!e) return UI.toast(`${t.nome} está cadastrando a empresa a partir dos documentos: ela aparece na lista quando a conferência terminar.`, 'ok', 7000); location.hash = '#/empresa/' + e.id + (t.chave.startsWith('juntada:') ? '/documentos' : ''); if (t.chave.startsWith('auditoria:')) setTimeout(() => Report.dialog(e), 300); };
    }
    $$('[data-tfpar]').forEach(b => b.onclick = () => { b.disabled = true; Tarefa.pedirParar(b.dataset.tfpar); });
  }
};

/* =====================================================================
   CORREÇÕES CONFERIDAS NOS PDFs (30/11/2026, GT): marco do início da vigência
   que cada contrato estipula e as datas certas. Aplica uma vez (idempotente):
   só mexe onde o marco ainda não foi registrado.
   ===================================================================== */
AuditCons.CORRECOES = [
  // [codigo, marco, cláusula, última assinatura, comprovado, documento do marco, início, fim, cadastro {inicio, fim}]
  ['GT-011', 'assinatura', 'Cl. 2.1, p. 2 — contado da assinatura (carimbo digital da contratada: 28/04/2026)', '2026-04-28', 'Sim', '', '2026-04-28', '2027-04-27'],
  ...[['GT-025', '2026-09-16'], ['GT-026', '2026-09-17'], ['GT-027', '2026-09-16'], ['GT-028', '2026-09-16'], ['GT-029', '2026-09-16'], ['GT-030', '2026-09-16'], ['GT-031', '2026-09-17'], ['GT-032', '2026-09-18'], ['GT-033', '2026-09-18'], ['GT-034', '2026-09-25']]
    .map(([k, a]) => [k, 'publicação', 'Cl. 2.1, p. 1 — 12 meses contados da publicação do contrato (art. 105 da Lei 14.133)', a, 'Não', 'Extrato de publicação do contrato', null, null]),
  ['GT-043', 'publicação', 'Cl. 2ª, p. 2 — contado da publicação', '2026-06-25', 'Não', 'Extrato de publicação do contrato', null, null],
  ['GT-044', 'data fixa', 'Cl. 2.1, p. 2 — a partir de 01/04/2026 (prevalece sobre o termo de referência)', '2026-03-23', 'Sim', '', '2026-04-01', '2027-03-31', { inicio: '2026-04-01', fim: '2027-03-31', vigTotalIni: '2026-04-01' }],
  ['GT-046', 'data fixa', 'Cl. 2.1, p. 2 — a contar de 01/04/2026 (prevalece sobre o termo de referência)', '2026-03-23', 'Sim', '', '2026-04-01', '2027-03-31', { inicio: '2026-04-01', fim: '2027-03-31', vigTotalIni: '2026-04-01' }],
  ['GT-047', 'ordem de serviço', 'Cl. 2.1, p. 2 — contado da ordem de serviço', '2026-04-01', 'Não', 'Ordem de Serviço', null, null],
  ['GTE-054', 'ordem de serviço', 'Cl. 2ª, p. 3 — contado da emissão da OS publicada no Diário Oficial de Vila Velha', '', 'Não', 'Ordem de Serviço publicada no Diário Oficial de Vila Velha', null, null],
  ['GTE-055', 'ordem de serviço', 'Cl. 2ª, p. 2 — contado da emissão da OS publicada no Diário Oficial de Vila Velha', '2026-06-25', 'Não', 'Ordem de Serviço publicada no Diário Oficial de Vila Velha', null, null]
];
// Jetibá: “valor total da contratação” (Cl. 5.1, 12 meses) — a planilha trazia o total na coluna de valor mensal
AuditCons.TOTAIS = { 'GT-025': 369827.28, 'GT-026': 141241.44, 'GT-027': 123275.76, 'GT-028': 369827.28, 'GT-029': 667663.32, 'GT-030': 335896.70, 'GT-031': 493103.04, 'GT-032': 10272.98, 'GT-033': 61637.88, 'GT-034': 113002.78 };
AuditCons.aplicarCorrecoes = async () => {
  if (!Session.isStaff) return;
  const e = DB.all('empresas').find(x => String(x.cnpj || '').replace(/\D/g, '') === '11457039000159'); if (!e) return;
  const cs = empRecs('contratos', e.id), salvar = [];
  AuditCons.CORRECOES.forEach(([cod, marco, ref, ass, comp, doc, ini, fim, cad]) => {
    const c = cs.find(x => x.codigo === cod); if (!c || !c.auditoria || c.auditoria.vigencia?.marco) return;
    const vg = { ...(c.auditoria.vigencia || {}), marco, marcoRef: ref, marcoComprovado: comp, marcoDocumento: doc, inicio: ini, fim: fim, ...(ass ? { assinatura: ass } : {}), conferido: 'PDF conferido em 30/11/2026' };
    salvar.push({ ...c, ...(cad || {}), auditoria: { ...c.auditoria, vigencia: vg } });
  });
  Object.entries(AuditCons.TOTAIS).forEach(([cod, tot]) => {
    const c0 = cs.find(x => x.codigo === cod); if (!c0) return; const c = salvar.find(x => x.id === c0.id) || c0;
    if (Math.abs((num(c.valorMensal) || 0) - tot) > 1) return; // só se o total ainda estiver no lugar do mensal
    const n = { ...c, valorMensal: Math.round(tot / AuditCons.meses(c).n * 100) / 100, valorAnual: tot }, i = salvar.indexOf(c); if (i >= 0) salvar[i] = n; else salvar.push(n);
  });
  // sindicato errado na planilha: contrato de cozinheira não é da limpeza (só troca se ainda estiver o errado)
  AuditCons.SINDICATOS.forEach(([numero, cidade, de, para]) => {
    cs.filter(x => Controle.chave(x.numero) === numero && norm(tomadorBase(x)).includes(norm(cidade)) && de.test(x.sindicato || '')).forEach(c0 => {
      const c = salvar.find(x => x.id === c0.id) || c0, n = { ...c, sindicato: para, ...(de.test(c.cct || '') ? { cct: para } : {}) };
      const i = salvar.indexOf(c); if (i >= 0) salvar[i] = n; else salvar.push(n);
    });
  });
  if (salvar.length) await DB.save('contratos', salvar);
};
// [nº/ano, cidade, sindicato errado, sindicato certo] — conferido em 30/11/2026
AuditCons.SINDICATOS = [['634/2026', 'Santa Maria de Jetiba', /sindilimpe/i, 'SINTRAREFEIÇÃO/ES']];
/* ============================================================
 * CONTROLE DE CONTRATOS (planilha do escritório/empresa)
 * Importa a planilha "Auditoria de contratos" (âmbito, contratante, nº, vigência total e atual,
 * renovação, valores, sindicato, mês-base, status da repactuação por CCT/ano, observações, contatos),
 * concilia com os contratos do app e alimenta painel e relatório (renovação e repactuação por ano).
 * ============================================================ */
const Controle = {
  /* ---------- leitura da planilha ---------- */
  COLS: { item: /^item$/, ambito: /ambito/, contratante: /contratante/, numero: /n.*ano do contrato|^n[ºo°]?\s*(do )?contrato/, objeto: /^objeto/,
    vtIni: /vigencia total.*inicio/, vtFim: /vigencia total.*(limite|final|fim)/, vaIni: /vigencia atual.*inicio/, vaFim: /vigencia atual.*(final|fim)/,
    renovPrev: /previsao.*renov/, renovEnvio: /(data )?envio.*renov/, valorMensal: /^valor mensal/, valorAnual: /^valor anual/, faturamento: /^faturamento/,
    cctVigente: /^cct vigente/, sindicato: /^sindicato/, mesBase: /mes base|mes-base/, observacoes: /^observ/, contatos: /^contato/ },
  /** acha a aba no formato do controle e devolve as linhas como objetos; null se não for este formato */
  ler(book) {
    for (const rows of Object.values(book || {})) {
      const hi = (rows || []).slice(0, 15).findIndex(r => (r || []).some(c => /n.*ano do contrato/.test(norm(c))) && (r || []).some(c => /status cct/.test(norm(c))));
      if (hi < 0) continue;
      const H = rows[hi].map(c => norm(c).replace(/\s+/g, ' ').trim()), idx = {};
      Object.entries(Controle.COLS).forEach(([k, re]) => { const i = H.findIndex(h => re.test(h)); if (i >= 0) idx[k] = i; });
      const anos = H.map((h, i) => { const m = h.match(/status cct\s*(\d{4})/); return m ? [+m[1], i] : null; }).filter(Boolean);
      const out = [];
      rows.slice(hi + 1).forEach(r => {
        if (!r || !r.some(x => String(x ?? '').trim())) return;
        const g = k => idx[k] === undefined ? '' : String(r[idx[k]] ?? '').trim();
        if (!g('numero') && !g('contratante')) return;
        out.push({ item: g('item'), ambito: g('ambito'), contratante: g('contratante').replace(/\s*[-–=—]\s*$/, ''), numero: g('numero'), objeto: g('objeto'),
          vtIni: Controle.data(r[idx.vtIni]), vtFim: Controle.data(r[idx.vtFim]), vaIni: Controle.data(r[idx.vaIni]), vaFim: Controle.data(r[idx.vaFim]),
          renovPrev: g('renovPrev'), renovEnvio: Controle.data(r[idx.renovEnvio]), valorMensal: Controle.valor(g('valorMensal')), valorAnual: Controle.valor(g('valorAnual')), faturamento: Controle.valor(g('faturamento')),
          cctVigente: g('cctVigente'), sindicato: g('sindicato'), mesBase: g('mesBase'), observacoes: g('observacoes'), contatos: g('contatos'),
          repact: anos.map(([ano, i]) => Controle.status(ano, String(r[i] ?? '').trim())).filter(x => x.texto) });
      });
      return out;
    }
    return null;
  },
  data(v) {
    if (v === null || v === undefined || v === '') return '';
    if (typeof v === 'number') return parseDate(v) || '';
    const m = String(v).match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/); if (!m) return '';
    const y = m[3].length === 2 ? '20' + m[3] : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  },
  valor(s) { const m = String(s || '').replace(/^\D*?(?=\d)/, '').match(/[\d.]+,\d{2}|\d[\d.]*/); return m ? num(m[0]) : null; },
  /** texto livre de status ("Concedido no 2º Termo Aditivo 26/11/25 Retroativo … R$ 22.713,65") → dados */
  status(ano, texto) {
    const t = norm(texto), m = (re, f) => { const x = texto.match(re); return x ? f(x) : ''; };
    const sit = !texto ? '' : /preclus/.test(t) ? 'Precluso' : /ressalvad/.test(t) ? 'Ressalvado' : /concedid|condedid|concedo/.test(t) ? 'Concedido' : /nao localiz/.test(t) ? 'Não localizado'
      : /protocolad|protocolo/.test(t) ? 'Protocolado' : /enviad|envia/.test(t) ? 'Enviado' : /tratativ|aguard|analise/.test(t) ? 'Em análise' : /^solicitar|a solicitar/.test(t) ? 'A solicitar'
      : /ata com precos/.test(t) ? 'Preço de ata' : /vigente/.test(t) ? 'Já incluída no preço' : 'Outro';
    const instr = m(/(\d+)\s*[ºo°"]?\s*(termo\s+(?:de\s+)?apostilamento|apostilamento|termo\s+aditivo|parecer\s+t[ée]cnico)/i, x => `${x[1]}º ${x[2].replace(/\s+/g, ' ').toLowerCase()}`)
      || m(/(termo\s+(?:de\s+)?apostilamento|apostilamento|termo\s+aditivo|parecer\s+t[ée]cnico)[^\d]{0,4}n?[ºo°]?\s*(\d+)/i, x => `${x[2]}º ${x[1].replace(/\s+/g, ' ').toLowerCase()}`);
    const data = Controle.data(texto);
    const rs = [...texto.matchAll(/R[\$4]\s*([\d.]+,\d{2})/g)].map(x => num(x[1])).filter(v => v !== null && v < 5e7);
    return { ano, situacao: sit, instrumento: instr, data, retroativo: /retroativ/i.test(texto) && rs.length ? Math.round(rs.reduce((a, b) => a + b, 0) * 100) / 100 : null, texto };
  },

  /* ---------- casamento planilha × app ---------- */
  cidade(x) { const s = norm(x.ambito + ' ' + x.contratante); const m = s.match(/prefeitura (?:municipal )?d[eoa]s? ([a-z .]+?)(?:\s*-|\s+es\b|\s+pe\b|\s+pb\b|$)/); return m ? m[1].trim() : ''; },
  /** nome da cidade como já está no app ("S M de Jetibá" → "Santa Maria de Jetibá", "Cabo" → "Cabo de Santo Agostinho") */
  cidadeApp(x) {
    const s = String(x.ambito || '').match(/prefeitura (?:municipal )?d[eoa]s? (.+?)(?:\s*[-–]\s*\w{2}\s*-?|\s+\w{2}\s*-)?\s*$/i); if (!s) return '';
    let bruto = s[1].replace(/\s*[-–]\s*$/, '').trim();
    // "Prefeitura de Vitória" + contratante "… de Vitória de Santo Antão PE" → nome completo (e não Vitória/ES)
    const ac = bruto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), comp = String(x.contratante || '').match(new RegExp(ac + '(\\s+d[eoa]s?\\s+[A-Za-zÀ-ÿ]+(?:\\s+[A-Za-zÀ-ÿ]{3,})*)', 'i'));
    if (comp) bruto += comp[1];
    const ws = norm(bruto).split(/\s+/).filter(w => w.length > 2 && w !== 'de');
    const lista = cidadesTomador().lista; const ok = lista.find(cd => { const n = norm(cd); return ws.every(w => n.split(/\s+/).includes(w)); });
    return ok || bruto.toLowerCase().split(/\s+/).map((w, i) => i && /^(de|da|do|das|dos|e)$/.test(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  },
  /** tomador no padrão do app: "Município de X/UF – órgão", "Estado de Pernambuco – órgão" */
  tomadorDe(x) {
    const uf = Controle.uf(x), org = x.contratante.replace(/\s+/g, ' ').trim(), cid = /prefeitura/i.test(x.ambito) ? Controle.cidadeApp(x) : '';
    if (cid) return `Município de ${cid}${uf ? '/' + uf : ''} – ${org}`;
    if (/^estado/i.test(x.ambito)) return `${x.ambito.trim()} – ${org}`;
    return org + (uf && !new RegExp('/' + uf + '\\b').test(org) ? '/' + uf : '');
  },
  uf(x) {
    const est = norm(x.ambito).match(/estado d[aeo] (.+)/); // "Estado da Paraíba" (o modo livre leria o "ba" de "Paraíba" como BA)
    const pelo = est && Object.entries(DocComum.UFS).find(([, n]) => est[1].trim() === n)?.[0];
    const u = pelo || DocComum.ufDe(x.ambito + ' ' + x.contratante) || DocComum.ufDe(x.ambito + ' ' + x.contratante, true);
    if (u || !/prefeitura/i.test(x.ambito)) return u || '';
    // "Prefeitura de Olinda": usa a UF dos contratos do app na mesma cidade ("Município de Olinda/PE")
    const cid = norm(Controle.cidadeApp(x)); if (!cid) return '';
    for (const c of DB.all('contratos')) { const m = norm(c.tomador).match(/munic\w* d[eoa] ([^/–-]+?)\s*\/\s*([a-z]{2})\b/); if (m && m[1].trim() === cid) return m[2].toUpperCase(); }
    return '';
  },
  /** "PJ-023/2026 – Proc..." e "153/PMCSA-SME/2026" → "23/2026" e "153/2026" */
  chave(s) { const m = String(s || '').match(/(?<![\d.])(\d{1,4})(?![\d.])\D[^–(]*?\b(20\d{2})\b/); return m ? `${+m[1]}/${m[2]}` : ''; },
  casar(e, linhas) {
    // o mesmo número se repete em órgãos diferentes (ex.: 002/2024): pontua cada par compatível e casa do melhor para o pior
    const cs = empRecs('contratos', e.id), pares = [];
    const R = linhas.map((x, i) => {
      const n = Consult.numCt(x.numero) || x.numero, mun = /prefeitura|munic/i.test(x.ambito), cid = norm(Controle.cidadeApp(x)), uf = Controle.uf(x);
      const w = new Set(norm(x.contratante + ' ' + x.ambito).split(/\W+/).filter(s => s.length > 3));
      const k = Controle.chave(x.numero);
      cs.filter(c => Docs.numsDe(c).has(n) || Consult.numCt(c.numero) === n || (k && Controle.chave(c.numero) === k)).forEach(c => {
        const cc = norm(tomadorBase(c)), cm = /^(municipio|prefeitura|camara municipal|fundo municipal)/.test(cc), ufc = DocComum.ufContrato(c);
        if (mun !== cm) return;                                   // municipal × estadual/federal
        if (mun && cid && !norm([c.tomador, c.unidade].join(' ')).includes(cid)) return; // outra cidade
        if (uf && ufc && uf !== ufc) return;                      // outro estado
        pares.push({ i, c, s: norm([c.tomador, c.unidade, c.grupo, c.objeto].join(' ')).split(/\W+/).filter(s => w.has(s)).length });
      });
      return { x, c: null, n };
    });
    const usados = new Set();
    pares.sort((a, b) => b.s - a.s).forEach(p => { if (R[p.i].c || usados.has(p.c.id)) return; R[p.i].c = p.c; usados.add(p.c.id); });
    return R;
  },
  /** o que muda no contrato com os dados da planilha */
  diffs(x, c) {
    const d = [], put = (k, rot, novo, fmt = v => v) => { if (novo === '' || novo === null || novo === undefined) return; const atual = c ? c[k] : ''; if (String(atual ?? '') === String(novo)) return; const alerta = k.startsWith('valor') && num(atual) && num(novo) && Math.abs(num(atual) - num(novo)) / Math.max(num(atual), num(novo)) > .1; d.push({ k, rot, atual, novo, txt: `${alerta ? '<span class="t-warn">⚠ ' : ''}${rot}: ${atual !== '' && atual !== undefined && atual !== null ? esc(fmt(atual)) + ' → ' : ''}<b>${esc(fmt(novo))}</b>${alerta ? ' (diferença de mais de 10%: confira qual está certo)</span>' : ''}` }); };
    put('inicio', 'Vigência atual – início', x.vaIni, fmtDate); put('fim', 'Vigência atual – fim', x.vaFim, fmtDate);
    put('vigTotalIni', 'Vigência total – início', x.vtIni, fmtDate); put('vigTotalFim', 'Vigência total – limite', x.vtFim, fmtDate);
    // planilha com o valor TOTAL do contrato na coluna de valor mensal (≈ 12× o mensal lido no contrato): não importa o valor
    const dm = num(c?.auditoria?.valores?.mensal), dg = num(c?.auditoria?.valores?.global), xm = num(x.valorMensal), totalComoMensal = dm && xm && (n => n > 1 && Math.abs(xm / dm - n) / n < .04)(AuditCons.meses(c).n) && (!dg || Math.abs(dg - xm) / xm < .02);
    if (totalComoMensal) d.push({ k: '_info', rot: 'Valor mensal', txt: `<span class="t-warn">⚠ Valor mensal não importado: a planilha traz ${esc(fmtMoney(xm))}, que no contrato juntado é o valor <b>total</b> (mensal: ${esc(fmtMoney(dm))}) — corrigir a planilha</span>` });
    else { put('valorMensal', 'Valor mensal', x.valorMensal, fmtMoney); put('valorAnual', 'Valor anual', x.valorAnual, fmtMoney); }
    if (num(x.faturamento)) put('faturamentoMensal', 'Faturamento mensal', x.faturamento, fmtMoney);
    put('sindicato', 'Sindicato', x.sindicato); put('mesBase', 'Mês-base', x.mesBase); put('ambito', 'Âmbito', x.ambito);
    put('renovEnvio', 'Pedido de renovação enviado', x.renovEnvio, fmtDate); put('contatos', 'Contatos', x.contatos); put('observacoes', 'Observações', x.observacoes);
    const rp = JSON.stringify((x.repact || []).map(r => [r.ano, r.texto])), ra = JSON.stringify((c?.repact || []).map(r => [r.ano, r.texto]));
    if (x.repact.length && rp !== ra) d.push({ k: 'repact', rot: 'Repactuação', novo: x.repact, txt: `Repactuação: ${x.repact.map(r => `CCT ${r.ano} <b>${esc(r.situacao)}</b>`).join(' · ')}` });
    return d;
  },

  /* ---------- importação (chamada pelo Juntar documentos) ---------- */
  async importar(e, file) {
    let book; try { book = await XLSX.read(await file.arrayBuffer()); } catch (_) { return false; }
    const linhas = Controle.ler(book); if (!linhas) return false;
    Controle.conciliar(e, linhas, file.name); return true;
  },
  conciliar(e, linhas, nome) {
    const L = Controle.casar(e, linhas).map(l => ({ ...l, d: Controle.diffs(l.x, l.c) }));
    const novos = L.filter(l => !l.c), mud = L.filter(l => l.c && l.d.length), iguais = L.filter(l => l.c && !l.d.length);
    const linha = (l, i) => `<tr><td><input type="checkbox" data-ci="${i}" checked style="width:auto"></td><td><b>${esc(l.c ? l.c.codigo : 'novo')}</b><br><small>${esc(l.x.numero)}</small></td><td>${esc(l.x.contratante)}<br><small class="muted">${esc(l.x.ambito)} · ${esc(l.x.objeto)}</small></td><td class="wrap small">${l.c ? l.d.map(x => x.txt).join('<br>') : `Cria o contrato · vigência ${esc(fmtDate(l.x.vaIni))}–${esc(fmtDate(l.x.vaFim))} · ${esc(fmtMoney(l.x.valorMensal))}/mês${l.x.repact.length ? ' · repactuação ' + l.x.repact.map(r => r.ano + ': ' + r.situacao).join(', ') : ''}`}</td></tr>`;
    const m = UI.modal({ title: 'Planilha de controle × app', sub: esc(nome || 'planilha'), wide: true, body: `
      <div class="wz-kp"><div><b>${linhas.length}</b><span>contratos na planilha</span></div><div><b>${mud.length}</b><span>no app com dados a atualizar</span></div><div><b>${novos.length}</b><span>não estão no app (serão criados)</span></div></div>
      <p class="muted small">Vigência atual, vigência total, valores, sindicato, mês-base, renovação, contatos e o histórico de repactuação por CCT/ano vêm da planilha. ${iguais.length} contrato(s) já estão iguais. Desmarque o que não quiser aplicar.</p>
      <div class="table-wrap" style="max-height:52vh;overflow:auto"><table class="mini"><thead><tr><th></th><th>Contrato</th><th>Contratante</th><th>O que muda</th></tr></thead><tbody>
      ${mud.length ? `<tr><td colspan="4" class="grp">Contratos do app com dados a atualizar (${mud.length})</td></tr>${mud.map(l => linha(l, L.indexOf(l))).join('')}` : ''}
      ${novos.length ? `<tr><td colspan="4" class="grp">Contratos que não estão no app (${novos.length})</td></tr>${novos.map(l => linha(l, L.indexOf(l))).join('')}` : ''}
      </tbody></table></div>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="ctOk">${icon('check')} Aplicar</button>` });
    $('#ctOk', m).onclick = async () => {
      const sel = $$('input[data-ci]:checked', m).map(i => L[+i.dataset.ci]); if (!sel.length) return UI.toast('Nada marcado.', 'warn');
      const cs = empRecs('contratos', e.id); let seq = cs.map(c => +(String(c.codigo).match(/(\d+)$/) || [0, 0])[1]).reduce((a, b) => Math.max(a, b), 0);
      const sig = e.sigla || 'CT', em = new Date().toISOString(), salvar = [];
      for (const l of sel) {
        const x = l.x, base = l.c ? { ...(DB.get('contratos', l.c.id) || l.c) } : { id: uid('co'), empresaId: e.id, codigo: `${sig}-${String(++seq).padStart(3, '0')}`, numero: x.numero,
          tomador: Controle.tomadorDe(x), unidade: x.contratante.replace(/\s+/g, ' ').trim(), objeto: x.objeto, natureza: /privad/i.test(x.ambito) ? 'Privado' : 'Público',
          status: 'Cadastrado pela planilha de controle' };
        (l.c ? l.d : Controle.diffs(x, null)).forEach(dd => { if (dd.k !== '_info') base[dd.k] = dd.novo; });
        base.controle = { em, arquivo: nome || '', item: x.item, renovPrev: x.renovPrev, cctVigente: x.cctVigente };
        if (x.vaFim && !/encerrad|rescindid|extint/i.test(base.status || '')) base.status = daysUntil(x.vaFim) >= 0 ? (base.status && !/cadastrad|vigente|venc/i.test(base.status) ? base.status : 'Vigente') : 'Vencido – verificar renovação';
        if (x.sindicato && !base.cct) base.cct = x.sindicato;
        salvar.push(base);
      }
      await DB.save('contratos', salvar);
      UI.closeModal(); UI.toast(`Planilha aplicada: ${sel.filter(l => l.c).length} contrato(s) atualizados e ${sel.filter(l => !l.c).length} criados.`, 'ok', 8000); App.render(true);
    };
  },

  /* ---------- renovação ---------- */
  /** situação da renovação do contrato: { cls, rot, dias, prev } */
  renov(c) {
    if (/encerrad|rescindid|extint/i.test(c.status || '')) return null;
    if (!isISO(c.fim)) return c.controle ? { cls: 'warn', rot: 'Preencher vigência', dias: null } : null;
    const dias = daysUntil(c.fim), prev = new Date(c.fim + 'T12:00:00'); prev.setDate(prev.getDate() - 90); const prevISO = prev.toISOString().slice(0, 10);
    const ultima = isISO(c.vigTotalFim) && c.fim >= c.vigTotalFim;
    if (isISO(c.renovEnvio) && c.renovEnvio <= todayISO() && (dias < 120 || c.renovEnvio >= prevISO)) return { cls: dias < 0 ? 'bad' : 'soft', rot: dias < 0 ? 'Vencido – renovação solicitada' : 'Renovação solicitada', dias, prev: prevISO, ultima };
    if (dias < 0) return { cls: 'bad', rot: 'Vencido sem pedido de renovação', dias, prev: prevISO, ultima };
    if (ultima) return { cls: dias <= 180 ? 'bad' : 'warn', rot: 'Última prorrogação possível — nova licitação', dias, prev: prevISO, ultima };
    if (dias <= 60) return { cls: 'bad', rot: 'Atenção — pedir renovação já', dias, prev: prevISO };
    if (todayISO() >= prevISO) return { cls: 'warn', rot: 'Programar pedido de renovação', dias, prev: prevISO };
    return { cls: 'ok', rot: 'Regular', dias, prev: prevISO };
  },
  /* ---------- repactuação por CCT/ano ---------- */
  ANOS: () => { const y = new Date().getFullYear(); return [y - 2, y - 1, y]; },
  rp(c, ano) { const r = (c.repact || []).find(r => +r.ano === +ano); return r ? (r.situacao === 'CCT vigente na proposta' ? { ...r, situacao: 'Já incluída no preço' } : r) : null; },
  /* ---------- convenção coletiva: legenda e próxima repactuação, contrato a contrato ---------- */
  MESES: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  /** CCT juntada que vale para o contrato (e cobre a categoria) */
  cctDoc(c) {
    const ds = DocComum.doContrato(c).filter(d => DocComum.ehCCT(d) && d.cctInfo);
    return ds.find(d => DocComum.cobre(d.cctInfo, c).ok !== false && Controle.mesmoSind(c, d.cctInfo) !== false) || null;
  },
  /** o sindicato da planilha é o da CCT? (true/false; null se não der para saber) */
  mesmoSind(c, info) {
    const tk = t => new Set(norm(t).split(/[^a-z0-9]+/).filter(w => w.length > 4 && !/^(sindicato|trabalhadores|empresas|estado|espirito|santo|servicos|empregados)$/.test(w)));
    const txt = norm([info.sindicatoLaboral, info.sindicatoPatronal, info.categoria, info.atividades, ...(info.funcoes || []).map(f => f.funcao || f.nome || f)].filter(x => typeof x === 'string').join(' '));
    const a = tk(c.sindicato), b = tk(txt); if (!a.size || !b.size) return null;
    if ([...a].some(w => b.has(w))) return true;
    // a planilha costuma trazer a sigla (SINDILIMPE/ES) e a convenção o nome por extenso (Sind. Trab. Empresas Asseio Cons. Limp.)
    const conhecida = [...a].map(w => Controle.SIGLAS[w]).filter(Boolean);
    if (!conhecida.length) return null; // sigla desconhecida: não descarta a convenção
    return conhecida.some(rs => rs.some(r => txt.includes(r)));
  },
  SIGLAS: { sindilimpe: ['asseio', 'limpeza', 'limp ', 'conservac'], sintrarefeicao: ['refeic', 'aliment', 'cozinh'], seaces: ['asseio', 'conservac'], sindiprest: ['prestac', 'prestador'], stealmoiac: ['locac', 'mao de obra', 'mao-de-obra'] },
  mesBase(c, info) {
    const m = Controle.MESES.findIndex(x => norm(String(c.mesBase || '')).startsWith(norm(x)));
    if (m >= 0) return m; const d = info?.dataBase; return isISO(d) ? +d.slice(5, 7) - 1 : -1;
  },
  anoContrato(c) { const d = [c.vigTotalIni, c.inicio].find(isISO); return d ? +d.slice(0, 4) : null; },
  /** próxima repactuação: a convenção seguinte à última já aplicada (concedida, já no preço da proposta ou preclusa) */
  proxima(c) {
    const D = Controle.cctDoc(c), mi = Controle.mesBase(c, D?.cctInfo); if (mi < 0) return null;
    const rs = (c.repact || []).map(r => Controle.rp(c, r.ano)), feitos = rs.filter(r => /Concedido|Já incluída|Precluso|Preço de ata/.test(r.situacao)).map(r => +r.ano);
    const ult = feitos.length ? Math.max(...feitos) : 0, andam = rs.filter(r => +r.ano > ult && Controle.ANDAM.includes(r.situacao)).sort((a, b) => a.ano - b.ano);
    const base = Math.max(ult, ...andam.map(r => +r.ano)), hoje = new Date(), ano = base ? base + 1 : Math.max(Controle.anoContrato(c) || hoje.getFullYear(), hoje.getFullYear());
    const r = Controle.rp(c, ano), data = `${ano}-${String(mi + 1).padStart(2, '0')}-01`;
    return { ano, data, r, andam, ate: isISO(c.fim) ? c.fim : '', jaDevida: data <= todayISO() };
  },
  proxHtml(c) {
    const P = Controle.proxima(c); if (!P) return '<small class="muted">mês-base não informado</small>';
    const st = P.r && !/A solicitar|Não localizado|Outro/.test(P.r.situacao) ? `<br><small>${esc(P.r.situacao.toLowerCase())}${P.r.data ? ' em ' + esc(fmtDate(P.r.data)) : ''}</small>` : '';
    return `<b>CCT ${P.ano}</b><br><small>a partir de ${esc(fmtDate(P.data))}${!st && P.ate ? ` · ${P.jaDevida ? '<b class="r-gap">pedir já</b> — ' : ''}pedir até ${esc(fmtDate(P.ate))}` : ''}</small>${st}${P.andam.length ? `<br><small class="muted">em andamento: ${P.andam.map(r => `CCT ${r.ano} (${esc(Controle.part(r.situacao))}${r.data ? ' ' + esc(fmtDate(r.data)) : ''})`).join(', ')}</small>` : ''}`;
  },
  part: s => ({ Enviado: 'enviada', Protocolado: 'protocolada', Ressalvado: 'ressalvada', 'Em análise': 'em análise', Concedido: 'concedida' })[s] || String(s || '').toLowerCase(),
  /** célula da CCT de um ano, com o porquê */
  celCCT(c, ano) {
    const r = Controle.rp(c, ano), a0 = Controle.anoContrato(c), D = Controle.cctDoc(c);
    if (!r) return a0 && a0 > ano ? `—<br><small>contrato de ${a0}</small>` : '—';
    if (r.situacao === 'Já incluída no preço') {
      if (!D && c.sindicato) return `<span class="pill warn">CCT não juntada</span><br><small>${esc(c.sindicato)}</small>`;
      return `<span class="pill ok">Já incluída no preço</span><br><small>${D ? 'CCT ' + esc(D.cctInfo.numero || D.arquivo) + ' · ' : ''}${Controle.mesBase(c, D?.cctInfo) >= 0 ? `reajuste de 01/${String(Controle.mesBase(c, D?.cctInfo) + 1).padStart(2, '0')}/${ano} na proposta` : 'na proposta'}</small>`;
    }
    return `<b>${esc(r.situacao)}</b>${r.instrumento ? '<br><small>' + esc(r.instrumento) + '</small>' + (r.situacao === 'Concedido' ? AuditCons.fonteHtml(AuditCons.confInstr(c, r.instrumento)) : '') : ''}${r.data ? '<br><small>' + esc(fmtDate(r.data)) + '</small>' : ''}${r.retroativo ? '<br><small>retroativo ' + esc(fmtMoney(r.retroativo)) + '</small>' : ''}`;
  },
  /** legenda automática: uma por convenção juntada, com abrangência e a situação dos contratos, caso a caso */
  legendaCCT(cs) {
    const ano = new Date().getFullYear(), docs = [], por = new Map(), sem = [];
    cs.forEach(c => { const D = Controle.cctDoc(c); if (D) { if (!por.has(D.id)) { por.set(D.id, []); docs.push(D); } por.get(D.id).push(c); } else if ((c.repact || []).length || c.sindicato) sem.push(c); });
    const frase = (c, P) => {
      const r = Controle.rp(c, ano), mb = Controle.mesBase(c, Controle.cctDoc(c)?.cctInfo), db = mb >= 0 ? `01/${String(mb + 1).padStart(2, '0')}/${ano}` : `a data-base de ${ano}`;
      const and = P && P.andam.length ? `em andamento: ${P.andam.map(x => `CCT ${x.ano} ${Controle.part(x.situacao)}${x.data ? ' em ' + fmtDate(x.data) : ''}`).join(', ')}; ` : '';
      const prox = P ? `${and}próxima: <b>CCT ${P.ano}, data-base ${fmtDate(P.data)}</b>${P.ate ? `, a pedir até ${fmtDate(P.ate)} (fim da vigência atual), sob pena de preclusão` : ''}` : '';
      if (!r) return `sem registro da CCT ${ano} na planilha${prox ? '; ' + prox : ''}.`;
      if (r.situacao === 'Já incluída no preço') return `propostas apresentadas já com os salários desta convenção → o reajuste de ${db} <b>já está no preço</b>. Pela Lei 14.133 (art. 135), a repactuação só cabe com a convenção seguinte à data da proposta; ${prox}.<span class="fonte">(fonte da data da proposta: planilha de controle; juntar a proposta para comprovar. Se alguma proposta for anterior a ${db}, esse reajuste não está no preço e a repactuação cabe agora.)</span>`;
      if (/A solicitar|Não localizado/.test(r.situacao)) return `<b class="r-gap">repactuação da CCT ${ano} ainda não pedida</b> — cabe pedir já${c.fim ? `, até ${fmtDate(c.fim)} (fim da vigência atual)` : ''}, sob pena de preclusão (Lei 14.133, art. 135).`;
      if (Controle.ANDAM.includes(r.situacao)) return `repactuação pedida e ainda não concedida — acompanhar até a concessão; ${prox}.`;
      if (r.situacao === 'Concedido') return `repactuação da CCT ${ano} concedida${r.instrumento ? ' (' + r.instrumento + (r.data ? ', ' + fmtDate(r.data) : '') + ')' : ''}; ${prox}.`;
      if (r.situacao === 'Precluso') return `<b class="r-gap">direito à repactuação da CCT ${ano} precluso</b>; ${prox}.`;
      return `CCT ${ano}: ${r.situacao.toLowerCase()}; ${prox}.`;
    };
    const blocos = docs.map(D => {
      const I = D.cctInfo, L = por.get(D.id), g = {};
      L.forEach(c => { const P = Controle.proxima(c), k = tomadorBase(c) + '|' + frase(c, P).replace(/até \d\d\/\d\d\/\d{4} \(fim/g, 'até [fim').slice(0, 200); (g[k] ||= { t: tomadorBase(c), cs: [], txt: '' }); g[k].cs.push(c); });
      Object.values(g).forEach(x => { x.txt = frase(x.cs[0], Controle.proxima(x.cs[0])); if (x.cs.length > 1) x.txt = x.txt.replace(/até \d\d\/\d\d\/\d{4} \(fim da vigência atual\)/g, 'até o fim da vigência atual de cada contrato'); });
      const ativ = (I.atividades || []).map(a => a.atividade).filter(Boolean), fun = (I.funcoes || []).map(f => f.funcao).filter(Boolean);
      const nao = cs.filter(c => !L.includes(c) && DocComum.doContrato(c).some(d => d.id === D.id));
      return `<div class="r-leg"><b class="t">CCT ${esc(I.numero || D.arquivo || '')}${I.categoria ? ' — ' + esc(I.categoria) : ''}</b>
        <p><b>Abrangência local:</b> ${esc((I.baseTerritorial || []).join('; ') || 'não informada')} · <b>setorial/profissional:</b> ${esc(I.categoria || '—')}${ativ.length ? ` (atividades: ${esc(ativ.slice(0, 8).join(', '))}${fun.length ? `; ${fun.length} funções com piso` : ''})` : ''} · <b>sindicatos:</b> ${esc([I.sindicatoLaboral, I.sindicatoPatronal].filter(Boolean).join(' e ') || '—')} · <b>data-base:</b> ${esc(isISO(I.dataBase) ? fmtDate(I.dataBase).slice(0, 5) : I.dataBase || '—')} · <b>vigência:</b> ${esc(I.vigencia || '—')}${I.reajusteProximo ? ` · <b>reajuste previsto:</b> ${esc(I.reajusteProximo)}` : ''}.</p>
        ${Object.values(g).map(x => `<p><b>${esc(x.t)} (${x.cs.length}):</b> ${x.cs.length <= 6 ? `<small>${esc(x.cs.map(c => c.codigo).join(', '))}</small> — ` : ''}${x.txt}</p>`).join('')}
        ${nao.length ? `<p><b>Não se aplica:</b> ${nao.map(c => `${esc(c.codigo)} (${esc(c.numero || '')}${c.sindicato ? ' — ' + esc(c.sindicato) : ''})`).join(', ')} — outra categoria ou base territorial; juntar a CCT própria.</p>` : ''}</div>`;
    });
    const gS = {}; sem.forEach(c => (gS[c.sindicato || 'sindicato não informado'] ||= []).push(c));
    const semH = sem.length ? `<div class="r-leg"><b class="t">Contratos sem CCT juntada (${sem.length})</b><p>A situação vem só da planilha de controle; juntar a convenção de cada categoria para conferir abrangência, pisos e prazos: ${Object.entries(gS).map(([k, l]) => `<b>${esc(k)}</b> (${l.length}${l.length <= 5 ? ': ' + esc(l.map(c => c.codigo).join(', ')) : ''})`).join(' · ')}.</p></div>` : '';
    return blocos.join('') + semH;
  },
  PEND: ['A solicitar', 'Não localizado'], ANDAM: ['Enviado', 'Protocolado', 'Em análise', 'Ressalvado'],
  pill(r) { if (!r) return '<span class="muted">—</span>'; const k = r.situacao === 'Concedido' ? 'ok' : r.situacao === 'Precluso' ? 'bad' : Controle.PEND.includes(r.situacao) ? 'warn' : Controle.ANDAM.includes(r.situacao) ? 'soft' : ''; return `<span class="pill ${k}">${esc(r.situacao)}</span>`; },

  /* ---------- painel ---------- */
  stats(cs) {
    const R = cs.map(c => ({ c, r: Controle.renov(c) })).filter(x => x.r);
    const ano = new Date().getFullYear(), rp = cs.map(c => ({ c, r: Controle.rp(c, ano) }));
    return { R, venc: R.filter(x => x.r.dias !== null && x.r.dias < 0), aten: R.filter(x => /Atenção|Programar|Última/.test(x.r.rot)), sol: R.filter(x => /solicitada/.test(x.r.rot)), semVig: R.filter(x => x.r.dias === null),
      aPedir: rp.filter(x => x.r && Controle.PEND.includes(x.r.situacao)), precl: cs.filter(c => (c.repact || []).some(r => r.situacao === 'Precluso')), andam: rp.filter(x => x.r && Controle.ANDAM.includes(x.r.situacao)),
      retro: cs.reduce((t, c) => t + (c.repact || []).reduce((s, r) => s + (r.retroativo || 0), 0), 0), comCtrl: cs.filter(c => c.controle).length };
  },
  kpisHtml(cs) {
    const T = Controle.stats(cs); if (!T.comCtrl) return '';
    return `${kpi('Renovação', `${T.venc.length + T.aten.length}`, `${T.venc.length} vencido(s) · ${T.aten.length} a programar/atenção · ${T.sol.length} solicitada(s)`, T.venc.length ? 'bad' : T.aten.length ? 'warn' : '')}
      ${kpi(`Repactuação CCT ${new Date().getFullYear()}`, `${T.aPedir.length}`, `a solicitar · ${T.andam.length} em andamento · ${T.precl.length} com preclusão`, T.aPedir.length || T.precl.length ? 'warn' : '')}`;
  },
  insights(cs, item, comLista) {
    const T = Controle.stats(cs), out = [], ano = new Date().getFullYear(); if (!T.comCtrl) return out;
    if (T.venc.length) out.push(comLista(`${T.venc.length} contrato(s) com a vigência atual vencida.`, T.venc.map(x => item(x.c) + ` · venceu em ${fmtDate(x.c.fim)} · ${x.r.rot.toLowerCase()}`)));
    const at = T.aten.filter(x => !/Última/.test(x.r.rot)); if (at.length) out.push(comLista(`${at.length} contrato(s) já no prazo de pedir a renovação (90 dias antes do fim).`, at.map(x => item(x.c) + ` · vence em ${fmtDate(x.c.fim)} (${x.r.dias} dias)`)));
    const ul = T.R.filter(x => x.r.ultima); if (ul.length) out.push(comLista(`${ul.length} contrato(s) na última prorrogação possível (vigência total no limite) — exigem nova contratação.`, ul.map(x => item(x.c) + ` · limite ${fmtDate(x.c.vigTotalFim)}`)));
    if (T.aPedir.length) out.push(comLista(`${T.aPedir.length} contrato(s) com repactuação pela CCT ${ano} ainda não solicitada.`, T.aPedir.map(x => item(x.c) + ' · ' + x.r.situacao.toLowerCase())));
    if (T.precl.length) out.push(comLista(`${T.precl.length} contrato(s) com preclusão do direito à repactuação registrada.`, T.precl.map(c => item(c) + ' · CCT ' + (c.repact || []).filter(r => r.situacao === 'Precluso').map(r => r.ano).join(', '))));
    return out;
  },

  /* ---------- relatório ---------- */
  relatorio(cs, H, tbl, ct) {
    const T = Controle.stats(cs); if (!T.comCtrl && !cs.some(c => c.retro)) return [];
    const anos = Controle.ANOS(), sec = [], ord = l => l.slice().sort((a, b) => String(a.c.fim || '9').localeCompare(String(b.c.fim || '9')));
    const cols = c => [...ct(c)];
    // vigência e renovação
    sec.push(`<section>${H('Vigência e renovação')}
      <div class="r-kpis"><div><b>${T.venc.length}</b><span>vencidos</span></div><div><b>${T.aten.length}</b><span>a programar / atenção</span></div><div><b>${T.sol.length}</b><span>renovação solicitada</span></div><div><b>${T.semVig.length}</b><span>sem vigência informada</span></div></div>
      <p>Critério: o pedido de renovação deve ser feito até 90 dias antes do fim da vigência atual; contratos com a vigência atual no limite da vigência total não podem ser prorrogados.</p>
      ${T.R.filter(x => x.r.cls !== 'ok').length ? tbl(['Contrato', 'Órgão / unidade', 'Vigência atual', 'Vigência total (limite)', 'Dias', 'Situação', 'Pedido enviado'], ord(T.R.filter(x => x.r.cls !== 'ok')).map(({ c, r }) => [...cols(c), (G => `${v0(fmtDate(c.inicio))}${AuditCons.fonteHtml(G.ini)}<br>${v0(fmtDate(c.fim))}${AuditCons.fonteHtml(G.fim)}`)(AuditCons.vigCampos(c)), v0(fmtDate(c.vigTotalFim)) + AuditCons.fonteHtml(AuditCons.conf(c, 'vigTotal')), r.dias ?? '—', `<span class="${r.cls === 'bad' ? 'r-gap' : ''}">${esc(r.rot)}</span>`, v0(fmtDate(c.renovEnvio))]), 'small') : '<p>Nenhum contrato com pendência de renovação.</p>'}</section>`);
    // repactuação por CCT/ano
    const comRp = cs.filter(c => (c.repact || []).length);
    const cont = ano => { const o = {}; comRp.forEach(c => { const r = Controle.rp(c, ano); if (r) o[r.situacao] = (o[r.situacao] || 0) + 1; }); return o; };
    sec.push(`<section>${H('Repactuação por convenção coletiva (CCT)')}
      ${Controle.legendaCCT(cs)}
      ${tbl(['Situação', ...anos.map(a => 'CCT ' + a)], [...new Set(anos.flatMap(a => Object.keys(cont(a))))].sort().map(s => [esc(s), ...anos.map(a => cont(a)[s] || '—')]), 'small')}
      <p>Retroativos registrados na planilha: <b>${esc(fmtMoney(T.retro))}</b> (soma dos valores informados como retroativo).</p>
      ${tbl(['Contrato', 'Órgão / unidade', 'Sindicato / mês-base', ...anos.map(a => 'CCT ' + a), 'Próxima repactuação'], comRp.slice().sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true })).map(c => [...cols(c), `${v0(c.sindicato)}${AuditCons.fonteHtml(AuditCons.confCCT(c, 'sindicato'))}<br><small>${v0(c.mesBase)}</small>${AuditCons.fonteHtml(AuditCons.confCCT(c, 'mesBase'))}`, ...anos.map(a => Controle.celCCT(c, a)), Controle.proxHtml(c)]), 'small')}</section>`);
    // retroativos (tabela de repactuação juntada): o que já foi pago e o que está em aberto
    const comRt = cs.filter(c => c.retro && (c.retro.retroativos || []).length), abT = comRt.reduce((s, c) => s + TabelaCt.emAberto(c.retro), 0), totT = comRt.reduce((s, c) => s + c.retro.retroativos.reduce((a, r) => a + (num(r.valor) || 0), 0), 0);
    if (comRt.length) sec.push(`<section>${H('Retroativos de repactuação: pagos e em aberto')}
      <div class="r-kpis"><div><b>${esc(fmtMoneyShort(totT))}</b><span>retroativos lançados</span></div><div><b>${esc(fmtMoneyShort(totT - abT))}</b><span>pagos</span></div><div><b>${esc(fmtMoneyShort(abT))}</b><span>em aberto</span></div><div><b>${comRt.filter(c => TabelaCt.emAberto(c.retro) > 0).length}</b><span>contratos com valor a receber</span></div></div>
      <p>Fonte: ${esc([...new Set(comRt.map(c => c.retro.arquivo).filter(Boolean))].join(', ') || 'tabela de repactuação')} — valor repactuado, notas fiscais emitidas e data de pagamento de cada retroativo.</p>
      ${tbl(['Contrato', 'Órgão / unidade', 'CCT', 'Valor mensal repactuado', 'Retroativos (NF)', 'Em aberto', 'Situação'], comRt.slice().sort((a, b) => TabelaCt.emAberto(b.retro) - TabelaCt.emAberto(a.retro)).map(c => [...cols(c), v0(c.retro.competencia), c.retro.encerrado ? 'encerrado' : v0(fmtMoney(c.retro.valorMensal)), c.retro.retroativos.map(r => `${esc(fmtMoney(r.valor))}${r.nf ? ' <small>(' + esc(r.nf) + ')</small>' : ''}${isISO(r.pagamento) ? ` <small>pago ${esc(fmtDate(r.pagamento))}</small>` : ' <small><b>em aberto</b></small>'}`).join('<br>'), TabelaCt.emAberto(c.retro) ? `<b>${esc(fmtMoney(TabelaCt.emAberto(c.retro)))}</b>` : '—', v0(c.retro.status)]), 'small')}</section>`);
    // riscos e plano de ação
    const acoes = [];
    comRt.filter(c => TabelaCt.emAberto(c.retro) > 0).forEach(c => acoes.push([c, 'Médio', `Retroativo de repactuação em aberto: ${fmtMoney(TabelaCt.emAberto(c.retro))} (${c.retro.retroativos.filter(r => !isISO(r.pagamento)).map(r => r.nf).filter(Boolean).join(', ') || 'sem NF informada'})`, 'Cobrar o pagamento junto ao órgão (empenho/liquidação) e acompanhar até a quitação.', '—']));
    T.venc.forEach(({ c, r }) => acoes.push([c, 'Alto', `Vigência vencida em ${fmtDate(c.fim)}${/solicitada/.test(r.rot) ? ' — renovação solicitada, sem termo aditivo registrado' : ' — sem pedido de renovação'}`, 'Confirmar a prorrogação com o órgão (termo aditivo) ou formalizar o encerramento; sem cobertura contratual, os serviços prestados ficam sem lastro.', 'Imediato']));
    T.R.filter(x => x.r.ultima).forEach(({ c }) => acoes.push([c, 'Alto', `Vigência total no limite (${fmtDate(c.vigTotalFim)})`, 'Acompanhar a nova licitação/contratação e planejar a desmobilização ou a transição.', fmtDate(c.fim)]));
    T.aten.filter(x => !x.r.ultima).forEach(({ c, r }) => acoes.push([c, r.dias <= 60 ? 'Alto' : 'Médio', `Vence em ${fmtDate(c.fim)} (${r.dias} dias) sem pedido de renovação registrado`, 'Enviar o pedido de renovação/prorrogação ao órgão e registrar a data de envio.', fmtDate(r.prev)]));
    T.aPedir.forEach(({ c, r }) => acoes.push([c, 'Alto', `Repactuação pela CCT ${r.ano}: ${r.situacao.toLowerCase()}`, 'Protocolar o pedido de repactuação com a planilha de custos atualizada pela CCT, antes da próxima prorrogação ou do encerramento, para não perder o direito (preclusão).', 'Imediato']));
    T.precl.forEach(c => acoes.push([c, 'Médio', 'Preclusão do direito à repactuação registrada (CCT ' + (c.repact || []).filter(r => r.situacao === 'Precluso').map(r => r.ano).join(', ') + ')', 'Avaliar a viabilidade econômica do contrato e, nas próximas CCTs, pedir a repactuação dentro do prazo.', '—']));
    T.semVig.forEach(({ c }) => acoes.push([c, 'Baixo', 'Vigência não informada na planilha', 'Completar o início e o fim da vigência (termo de contrato, ordem de serviço ou extrato de publicação).', '—']));
    const ordR = { Alto: 0, Médio: 1, Baixo: 2 };
    sec.push(`<section>${H('Riscos da carteira e plano de ação')}<p>Ações priorizadas a partir da vigência, da renovação e da repactuação de cada contrato.</p>
      ${acoes.length ? tbl(['Contrato', 'Órgão / unidade', 'Risco', 'Situação', 'Providência', 'Prazo', 'Contato'], acoes.sort((a, b) => ordR[a[1]] - ordR[b[1]]).map(([c, risco, sit, prov, prazo]) => [...cols(c), `<b>${risco}</b>`, esc(sit), esc(prov), esc(prazo), esc(c.contatos || '—')]), 'small') + AuditCons.legHtml() : '<p>Nenhuma ação pendente.</p>'}</section>`);
    return sec;
  }
};
const v0 = x => x ? esc(x) : '—';

/* =====================================================================
   TABELA COM VÁRIOS CONTRATOS (ex.: "Planilha de Repactuação"/controle de
   retroativos): não é de um contrato só. Vira documento comum (vale para os
   contratos da tabela) e cada linha alimenta o contrato: valor repactuado,
   retroativos, nota fiscal e pagamento (pago / em aberto).
   linha: { orgao, numero, competencia, valorMensal, valorAnual, encerrado,
            retroativos: [{ valor, nf, pagamento (AAAA-MM-DD ou null), periodo }], status }
   ===================================================================== */
const TabelaCt = {
  eh: ia => ((ia && ia.tabelaContratos) || []).filter(l => l && l.numero).length > 1,
  ALIAS: { seduc: 'educacao', see: 'educacao', gab: 'gabinete', sec: 'secretaria', ifpe: 'instituto' },
  toks(t) { return new Set(norm(t).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !/^(de|da|do|das|dos|ct)$/.test(w)).map(w => TabelaCt.ALIAS[w] || w)); },
  /** casa cada linha com um contrato: pelo nº e pelo órgão (sigla/nome); sem órgão parecido, só se sobrar um único candidato */
  casar(e, linhas) {
    const cs = empRecs('contratos', e.id), cand = [], R = linhas.map(x => ({ x, c: null }));
    linhas.forEach((x, i) => {
      const n = Consult.numCt(x.numero) || '', k = Controle.chave(x.numero), w = TabelaCt.toks(x.orgao);
      // linha que cita uma cidade (ex.: PAULISTA) é de contrato municipal dessa cidade; sem cidade, contrato municipal perde ponto
      const cid = cidadesTomador().lista.find(cd => { const p = [...TabelaCt.toks(cd)]; return p.length && p.every(z => w.has(z)); });
      cand[i] = cs.filter(c => n && (Docs.numsDe(c).has(n) || Consult.numCt(c.numero) === n || (k && Controle.chave(c.numero) === k)))
        .map(c => { const t = TabelaCt.toks([c.tomador, c.unidade, c.grupo].join(' ')), mun = /^munic|^prefeitura|^c[aâ]mara municipal/i.test(tomadorBase(c));
          return { c, s: [...w].filter(z => t.has(z)).length + (cid && norm(c.tomador).includes(norm(cid)) ? 2 : 0) - (!cid && mun ? 1 : 0) }; });
    });
    const usados = new Set(), pares = cand.flatMap((l, i) => l.filter(p => p.s > 0).map(p => ({ i, ...p }))).sort((a, b) => b.s - a.s);
    pares.forEach(p => { if (R[p.i].c || usados.has(p.c.id)) return; R[p.i].c = p.c; usados.add(p.c.id); });
    R.forEach((r, i) => { // sem órgão parecido: só se sobrar um candidato e nenhuma outra linha pendente tiver o mesmo nº
      if (r.c) return; const n = Consult.numCt(r.x.numero), livres = cand[i].filter(p => !usados.has(p.c.id));
      if (livres.length === 1 && !R.some((o, j) => j !== i && !o.c && Consult.numCt(o.x.numero) === n)) { r.c = livres[0].c; usados.add(r.c.id); r.fraco = true; }
    });
    return R;
  },
  /** o mesmo contrato em duas linhas (ex.: LACEN 014/2024 com CCT 2025 e CCT 2026): junta numa só */
  juntar(linhas) {
    const out = [];
    linhas.forEach(x => {
      const n = Consult.numCt(x.numero), w = TabelaCt.toks(x.orgao), o = out.find(y => n && Consult.numCt(y.numero) === n && [...TabelaCt.toks(y.orgao)].some(z => w.has(z)));
      if (!o) return out.push({ ...x, retroativos: (x.retroativos || []).slice() });
      o.competencia = [...new Set([o.competencia, x.competencia].filter(Boolean).join('/').split('/'))].join('/');
      if (num(x.valorMensal)) { o.valorMensal = x.valorMensal; o.valorAnual = x.valorAnual; } // a linha de baixo é a mais recente
      o.retroativos = o.retroativos.concat(x.retroativos || []); o.status = [o.status, x.status].filter(Boolean).join(' · ');
    });
    return out;
  },
  emAberto: l => (l.retroativos || []).filter(r => num(r.valor) && !isISO(r.pagamento)).reduce((s, r) => s + num(r.valor), 0),
  /** conferência: tabela × contratos do app; aplica no contrato e liga o documento aos contratos */
  conciliar(e, d, linhas, depois) {
    linhas = TabelaCt.juntar(linhas);
    const R = TabelaCt.casar(e, linhas), cs = empRecs('contratos', e.id).sort((a, b) => String(a.codigo).localeCompare(String(b.codigo), 'pt-BR', { numeric: true }));
    const dif = (a, b) => num(a) && num(b) && Math.abs(num(a) - num(b)) / Math.max(num(a), num(b)) > .005;
    const linha = (r, i) => { const x = r.x, c = r.c, tot = (x.retroativos || []).reduce((s, y) => s + (num(y.valor) || 0), 0), ab = TabelaCt.emAberto(x);
      return `<tr><td><b>${esc(x.orgao || '—')}</b><br><small>${esc(x.numero || '')}${x.competencia ? ' · CCT ' + esc(x.competencia) : ''}</small></td>
        <td><select data-tc="${i}" style="max-width:230px"><option value="">— não está no app —</option>${cs.map(k => `<option value="${esc(k.id)}" ${c && c.id === k.id ? 'selected' : ''}>${esc(k.codigo)} · ${esc((k.numero || '').slice(0, 14))} · ${esc(tomadorBase(k).slice(0, 34))}</option>`).join('')}</select>${r.fraco ? '<br><small class="t-warn">só pelo nº — confira</small>' : ''}</td>
        <td class="r">${x.encerrado ? '<small>contrato encerrado</small>' : `${c && num(c.valorMensal) ? `<small class="muted">${esc(fmtMoney(c.valorMensal))} →</small><br>` : ''}<b>${esc(fmtMoney(x.valorMensal))}</b>${c && dif(c.valorMensal, x.valorMensal) ? `<br><label class="small"><input type="checkbox" data-tv="${i}" style="width:auto"> usar este</label>` : ''}`}</td>
        <td class="r">${tot ? esc(fmtMoney(tot)) : '—'}${ab ? `<br><small class="t-warn">${esc(fmtMoney(ab))} em aberto</small>` : ''}</td><td class="small">${esc(x.status || '')}</td></tr>`; };
    const nC = R.filter(r => r.c).length, ab = linhas.reduce((s, l) => s + TabelaCt.emAberto(l), 0);
    const m = UI.modal({ title: 'Tabela de contratos × app', sub: esc(d.arquivo || 'documento'), wide: true, body: `
      <div class="wz-kp"><div><b>${linhas.length}</b><span>contratos na tabela</span></div><div><b>${nC}</b><span>encontrados no app</span></div><div><b>${esc(fmtMoneyShort(ab))}</b><span>retroativos em aberto</span></div></div>
      <p class="muted small">Confira o contrato de cada linha (corrija no seletor se precisar). Onde o valor mensal da tabela é diferente do app, marque “usar este” só se a tabela for a informação mais recente. Ao aplicar, o documento passa a valer para esses contratos (aparece em “Arquivos no Drive” de cada um) e cada contrato recebe o valor repactuado marcado, os retroativos, as notas fiscais e a situação do pagamento.</p>
      <div class="table-wrap" style="max-height:52vh;overflow:auto"><table class="mini"><thead><tr><th>Na tabela</th><th>Contrato no app</th><th class="r">Valor mensal repactuado</th><th class="r">Retroativo</th><th>Status</th></tr></thead><tbody>${R.map(linha).join('')}</tbody></table></div>`,
      foot: `<button class="btn ghost" data-close>Cancelar</button><button class="btn primary" id="tcOk">${icon('check')} Aplicar</button>` });
    $('#tcOk', m).onclick = async () => {
      const em = new Date().toISOString(), por = {};
      R.forEach((r, i) => { const id = $(`[data-tc="${i}"]`, m).value; if (!id) return; const c = por[id] = por[id] || { ...DB.get('contratos', id) }, x = r.x;
        c.retro = { doc: d.id, arquivo: d.arquivo || '', em, competencia: x.competencia || '', valorMensal: num(x.valorMensal), valorAnual: num(x.valorAnual), encerrado: !!x.encerrado, status: x.status || '', retroativos: (x.retroativos || []).map(y => ({ valor: num(y.valor), nf: y.nf || '', pagamento: isISO(y.pagamento) ? y.pagamento : null, periodo: y.periodo || '' })) };
        if ($(`[data-tv="${i}"]`, m)?.checked) { c.valorMensal = num(x.valorMensal); if (num(x.valorAnual)) c.valorAnual = num(x.valorAnual); }
      });
      const cods = Object.values(por).map(c => c.codigo);
      await DB.save('contratos', Object.values(por));
      const cur = DB.get('documentos', d.id) || d;
      await DB.save('documentos', { ...cur, tabela: linhas, valePara: { tipo: 'lista', contratos: cods, em } });
      UI.closeModal(); UI.toast(`Tabela aplicada em ${cods.length} contrato(s); o documento agora aparece em cada um deles.`, 'ok', 8000); App.render(true); depois && depois();
    };
  },
  /** botão “Conferir tabela” na lista de documentos comuns: usa o que a IA já leu ou lê de novo */
  async abrir(e, d) {
    if ((d.tabela || []).length > 1) return TabelaCt.conciliar(e, d, d.tabela);
    const fid = DocComum.fileId(d); if (!fid) return UI.toast('O documento não tem arquivo no Drive.', 'warn');
    UI.toast('A IA está lendo a tabela… (até 5 min)', 'ok', 6000);
    try { const ia = await apiT('reler', { fileId: fid, nome: d.arquivo || 'tabela' }, 340000); if (!TabelaCt.eh(ia)) return UI.toast('A IA não encontrou uma tabela com vários contratos neste documento.', 'warn', 8000); TabelaCt.conciliar(e, d, ia.tabelaContratos.filter(l => l && l.numero)); }
    catch (er) { UI.toast('IA: ' + er.message, 'bad', 9000); }
  },
  /** quadro no contrato */
  html(c) {
    const t = c.retro; if (!t) return '';
    const rs = t.retroativos || [];
    return `<div class="ct-box"><div><b>${icon('file')} ${esc(t.arquivo || 'Tabela de repactuação')}</b> <small class="muted">· CCT ${esc(t.competencia || '—')} · ${t.encerrado ? 'contrato encerrado' : 'valor mensal repactuado ' + esc(fmtMoney(t.valorMensal))}${t.status ? ' · ' + esc(t.status) : ''}</small></div>
      ${rs.length ? `<div class="table-wrap"><table class="mini"><thead><tr><th>Retroativo</th><th class="r">Valor</th><th>Nota fiscal</th><th>Pagamento</th></tr></thead><tbody>${rs.map(r => `<tr><td class="small">${esc(r.periodo || '—')}</td><td class="r">${esc(fmtMoney(r.valor))}</td><td>${esc(r.nf || '—')}</td><td>${isISO(r.pagamento) ? `<span class="pill ok">pago ${esc(fmtDate(r.pagamento))}</span>` : '<span class="pill warn">em aberto</span>'}</td></tr>`).join('')}</tbody></table></div>` : ''}</div>`;
  }
};
