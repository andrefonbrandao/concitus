// Parte 2 — Balanço de 2026 (dados de 9/12/2026) e os três caminhos procedimentais.
// Não mude os ids das questões depois de publicados: a revisão espaçada depende deles.
import { q, type Unidade } from '../../conteudo/tipos';

const C = 2;
const B = 'rq2-b1';

export const parte2: Unidade[] = [
  {
    id: 'rq2-u01', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'seção 2',
    titulo: 'Os números, lidos com cuidado',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 2', recorte: 'O começo da seção "Um balanço da RQF no ano de 2026", até antes do item a).', minutos: 3 },
    texto: [
      'As primeiras pautas da **Sessão Virtual da Relevância** foram julgadas entre **30/9 e 7/10/2026**. O retrato abaixo é de **9/12/2026**.',
      '- **45** propostas recebidas, analisadas ou pautadas;',
      '- **25** com análise concluída: **23** com relevância reconhecida, **1** com tese de não cabimento do recurso especial e **1** sem prosseguimento;',
      '- das 23 reconhecidas, **7** já tiveram tese fixada por reafirmação de jurisprudência e **16** aguardam o mérito;',
      '- das 20 restantes, **2** estavam em votação e **18** pautadas.',
      'Os autores comparam: cerca de **15 questões por mês**, contra média de **8,5 afetações mensais** de repetitivos em 2025, ou seja, **76% a mais**.',
      '**Leitura crítica (não está no artigo):** a comparação junta coisas diferentes. As 45 são **propostas**, inclusive as não votadas; as 8,5 são **afetações** já decididas. Usando só as **23 reconhecidas** e os mesmos três meses, a média fica perto de **7,7 por mês**, abaixo da dos repetitivos. Isso não prova que o regime vai mal, pois ele estava começando, mas recomenda não citar os 76% sem ressalva.',
    ],
    questoes: [
      q('rq2-u01-q1', 'Por que a comparação de 76% pede ressalva?',
        ['Porque confronta propostas de um regime com afetações efetivas do outro', 'Porque confronta temas do STJ com temas de repercussão geral do STF', 'Porque desconsidera que os repetitivos deixaram de existir com a nova lei', 'Porque inclui na conta os recursos inadmitidos pelos tribunais de origem'], 0,
        'O numerador da relevância inclui propostas ainda não votadas. O dos repetitivos conta afetações.'),
      q('rq2-u01-q2', 'Alguém afirma: "em 2026 o STJ já fixou 23 teses no regime da relevância". O correto seria dizer que houve:',
        ['23 teses fixadas, das quais 7 ainda dependem de confirmação presencial', '45 relevâncias reconhecidas, das quais 23 já resultaram em tese de mérito', '23 relevâncias reconhecidas, com 7 teses por reafirmação e 16 méritos pendentes', '25 relevâncias reconhecidas, com 23 teses fixadas e 2 processos em votação'], 2,
        'Reconhecer relevância não é fixar tese. À parte das 23, há ainda a tese negativa de não cabimento.'),
    ],
  },
  {
    id: 'rq2-u02', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'seção 2, item a',
    titulo: 'O tema negativo: Tema 1.476',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 2, item a)', recorte: 'O procedimento sumário para afirmação da incompetência do STJ.', minutos: 1 },
    texto: [
      'O primeiro caminho é o **procedimento sumário de incompetência**: em vez de dizer como a lei federal deve ser interpretada, o STJ fixa que **a questão não cabe em recurso especial**.',
      'O exemplo é o **Tema 1.476** (REsp 2.230.125/RN, Primeira Seção, por proposta da ministra Maria Thereza de Assis Moura), sobre a comprovação de escolaridade para o curso de oficiais da PM do Rio Grande do Norte.',
      'O fundamento: a controvérsia envolve **direito local** e **reexame de provas**, com menção às **Súmulas 5 e 7 do STJ**. Consequência prática: recursos sobre a mesma questão **poderão ter seguimento negado já na origem**.',
      'Distinga duas decisões negativas:',
      '- **incompetência**: a questão nem sequer é matéria de recurso especial;',
      '- **ausência de relevância**: a questão é federal, mas não transcende o caso. **Ainda não houve nenhum tema desse tipo**, o que os autores atribuem à cautela dos ministros.',
      '**Complemento (não está no artigo; vem de notícia do Migalhas sobre a ER 55/2026):** os quóruns também diferem. A tese de incompetência se fixa por **maioria absoluta**; a falta de relevância exige **2/3**.',
      '**Leitura crítica:** para o obstáculo do direito local, a referência usual é a **Súmula 280 do STF**, aplicada por analogia. O artigo cita só as Súmulas 5 e 7; confira os fundamentos no acórdão antes de invocar o tema.',
    ],
    questoes: [
      q('rq2-u02-q1', 'O STJ conclui que certa controvérsia envolve lei federal, mas interessa apenas às partes daquele processo. A decisão adequada seria:',
        ['Tese de incompetência, nos moldes do Tema 1.476, por maioria absoluta', 'Reafirmação sumária de jurisprudência, com base no art. 255-S do RISTJ', 'Reconhecimento da relevância, com julgamento posterior em sessão presencial', 'Recusa da relevância, por dois terços, situação ainda sem tema fixado'], 3,
        'Há questão federal, logo o caso não é de incompetência. Falta transcendência, e a recusa exige dois terços.'),
      q('rq2-u02-q2', 'Por que o Tema 1.476 interessa aos Estados mesmo sem interpretar lei federal?',
        ['Porque torna definitiva, em todo o país, a interpretação da lei potiguar', 'Porque permite barrar na origem recursos especiais sobre a mesma questão', 'Porque transfere ao STF o exame das controvérsias sobre concursos militares', 'Porque dispensa os Estados de demonstrar relevância em matéria de concurso'], 1,
        'O efeito é processual: recursos idênticos param na origem. Isso vale contra os particulares, mas também contra o próprio Estado quando ele for o recorrente.'),
    ],
  },
  {
    id: 'rq2-u03', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'seção 2, item b',
    titulo: 'Reafirmação sumária: tese em um só ato',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 2, item b)', recorte: 'O procedimento sumário de reafirmação de jurisprudência e seus exemplos.', minutos: 2 },
    texto: [
      'O segundo caminho, do **art. 255-S do RISTJ**, serve para o que **já está pacificado**. Na mesma sessão virtual, o colegiado reconhece a relevância e **fixa a tese**, sem precisar suspender processos no país. Foi o caminho de **7 das 23** questões reconhecidas.',
      'Exemplos citados:',
      '- **canabidiol** (REsp 2.260.165/RJ, Segunda Seção): plano de saúde não é obrigado a custear o uso **domiciliar** sem previsão legal ou contratual, ressalvadas as hipóteses regulatórias;',
      '- **Tema 1.482** (REsp 2.276.480/RS, rel. min. Villas Bôas Cueva): dispensa de notificação prévia a **cada** registro no SCR quando o contrato tem cláusula informativa;',
      '- **Tema 1.488** (REsp 2.162.311/AL e outros, rel. min. Noronha): notificação eletrônica comprova a mora na alienação fiduciária se demonstrado o **envio** ao endereço indicado, sem prova de leitura.',
      'O ganho é dar **força obrigatória** ao que antes era só jurisprudência dominante. O custo é um debate mais curto.',
      '**Complemento (não está no artigo; vem de notícia do Migalhas sobre a ER 55/2026):** há uma válvula de segurança. Se ao menos **três ministros da Seção**, ou **cinco da Corte Especial**, se opuserem, a reafirmação não se conclui no ambiente virtual e o mérito vai à sessão presencial.',
    ],
    questoes: [
      q('rq2-u03-q1', 'As Turmas de uma mesma Seção divergem sobre certa questão. Um relator propõe usar o art. 255-S para encerrar a disputa. O problema é que:',
        ['A reafirmação só pode ser proposta pela COGEPAC, e não por um relator', 'A reafirmação exige suspensão nacional, incompatível com o rito sumário', 'A reafirmação pressupõe jurisprudência dominante, e aqui há divergência', 'A reafirmação produz tese sem força obrigatória para as instâncias de origem'], 2,
        'Reafirma-se o que já está consolidado. Divergência real pede o rito bifásico.'),
      q('rq2-u03-q2', 'No Tema 1.488, o devedor prova que nunca abriu a mensagem eletrônica enviada ao endereço indicado. Pela tese, isso:',
        ['Afasta a mora, pois a ciência efetiva do devedor é indispensável', 'Não afasta a mora, pois basta demonstrar o envio ao endereço indicado', 'Afasta a mora, salvo se o contrato contiver cláusula informativa expressa', 'Não afasta a mora, pois a notificação deixou de ser exigida nesses contratos'], 1,
        'A tese dispensa prova de leitura, não a notificação. O credor ainda precisa demonstrar o envio.'),
    ],
  },
  {
    id: 'rq2-u04', capitulo: C, bloco: B, tipo: 'conteudo', minutos: 5, paginas: 'seção 2, item c',
    titulo: 'O rito bifásico e a suspensão de processos',
    leituraExterna: { fonte: 'artigo', paginas: 'Seção 2, item c)', recorte: 'O procedimento ordinário bifásico e os temas citados como exemplo.', minutos: 2 },
    texto: [
      'O terceiro caminho é o das questões **ainda abertas**. São duas fases:',
      '- **sessão virtual**: decide-se se há relevância e se processos serão suspensos;',
      '- **sessão presencial**: julga-se o mérito e fixa-se a tese.',
      'Exemplos do artigo:',
      '- **Tema 1.475** (REsp 2.267.903/GO): atividade especial por exposição à eletricidade, com suspensão nacional que alcança os **juizados especiais federais**;',
      '- **Tema 1.478** (REsp 2.273.471, Segunda Seção): cobrança de honorários contratuais do condômino inadimplente, com suspensão de recursos;',
      '- **Tema 1.483** (REsp 2.261.411/CE): extinção antecipada do benefício fiscal do **PERSE**;',
      '- **Tema 1.484** (REsp 2.263.604/SP, Corte Especial): se a impenhorabilidade de até 40 salários mínimos (**art. 833, X, CPC**) alcança **pessoas jurídicas**.',
      'O artigo não detalha a extensão da suspensão nos Temas 1.483 e 1.484. Confira a decisão de afetação antes de pedir ou combater um sobrestamento.',
      '**Complemento (art. 1.035-A, § 7º, do CPC):** a suspensão não é automática. Precisa de **justificativa**, pode ser **total ou parcial** e dura **6 meses**, prorrogáveis uma vez por mais 6 se houver audiência pública ou participação de terceiros.',
    ],
    questoes: [
      q('rq2-u04-q1', 'Reconhecida a relevância num tema, a decisão nada diz sobre suspensão. Um juiz de primeiro grau suspende a execução fiscal "por força do reconhecimento". O fundamento é:',
        ['Correto, pois o reconhecimento da relevância suspende os processos por lei', 'Correto, pois a suspensão dura até o trânsito em julgado do recurso afetado', 'Frágil, pois só os processos em grau de recurso podem ser suspensos', 'Frágil, pois a suspensão depende de decisão justificada no próprio tema'], 3,
        'O § 7º condiciona a suspensão a decisão com justificativa. O reconhecimento, sozinho, não a produz.'),
      q('rq2-u04-q2', 'O Estado penhora 30 salários mínimos da conta de uma sociedade empresária, que invoca o art. 833, X, do CPC. O estado da questão é:',
        ['Relevância reconhecida no Tema 1.484, com mérito ainda pendente', 'Tese já fixada no Tema 1.484, em favor da proteção às empresas', 'Tese já fixada no Tema 1.484, limitando a proteção às pessoas físicas', 'Relevância recusada no Tema 1.484, por se tratar de matéria de prova'], 0,
        'Segundo o artigo, o tema seguiu o rito bifásico, na Corte Especial, e aguarda o mérito (dados de dezembro de 2026).'),
      q('rq2-u04-q3', 'Qual é a diferença essencial entre o rito bifásico e o do art. 255-S?',
        ['No bifásico a relevância é presumida; no sumário, deve ser demonstrada', 'No bifásico a tese é persuasiva; no sumário, tem força obrigatória', 'No bifásico o mérito é presencial; no sumário, resolve-se com a relevância', 'No bifásico decide a Turma; no sumário, somente a Corte Especial'], 2,
        'A separação das fases, com mérito presencial, é a marca do rito ordinário.'),
    ],
  },
  {
    id: 'rq2-a1', capitulo: C, bloco: B, tipo: 'aplicacao', minutos: 8, paginas: 'Parte 2',
    titulo: 'Aplicação: qual caminho para cada questão?',
    texto: [
      'Você recebe três controvérsias repetitivas do Estado (hipotéticas) e precisa dizer que caminho cada uma tende a seguir no STJ:',
      '- **Caso A**: interpretação de lei estadual sobre promoção de militares, com discussão sobre documentos do processo;',
      '- **Caso B**: aplicação de artigo do CPC sobre o qual as Turmas da Seção decidem do mesmo modo há anos;',
      '- **Caso C**: alcance de lei federal recente, com decisões opostas nos tribunais e nenhuma palavra do STJ.',
      'Para cada um, defina: o rito provável, se cabe esperar suspensão e se interessa ao Estado provocar o tema.',
    ],
    questoes: [
      q('rq2-a1-q1', 'Qual é o enquadramento correto?',
        ['A: reafirmação; B: rito bifásico; C: tema de incompetência', 'A: incompetência; B: reafirmação sumária; C: rito bifásico', 'A: ausência de relevância; B: rito bifásico; C: reafirmação sumária', 'A: rito bifásico; B: incompetência; C: ausência de relevância'], 1,
        'Direito local e prova levam à incompetência; jurisprudência uniforme, à reafirmação; questão federal aberta, ao rito bifásico.'),
      q('rq2-a1-q2', 'No Caso C, o Estado é réu em milhares de ações e vem perdendo em primeiro grau. Que argumento sustenta melhor o pedido de suspensão nacional?',
        ['A existência do tema, que obriga o sobrestamento de todos os processos', 'O interesse da Fazenda, que tem preferência sobre o do particular', 'O volume de recursos, que por si só dispensa justificar a medida', 'O risco concreto de decisões opostas e de execuções difíceis de reverter'], 3,
        'Como a suspensão exige justificativa, é preciso apontar razões concretas. Relevância, volume ou a presença da Fazenda não bastam sozinhos.'),
    ],
    reflexao: 'Negado seguimento na origem com base num tema de incompetência como o 1.476, qual recurso você usaria: agravo interno (art. 1.030, § 2º) ou agravo em recurso especial (art. 1.042)? O art. 1.030, I, fala em questão sem relevância e em acórdão conforme o entendimento do STJ, mas não menciona expressamente a tese de incompetência. Como você resolveria essa dúvida?',
  },
];
