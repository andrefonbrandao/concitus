// Capítulo 7 — Parentalidade, vínculo e educação emocional na superdotação (Luciana Deutscher), pp. 85–94.
// Texto em paráfrase, fiel ao livro, para estudo pessoal.
import type { Bloco, Unidade } from '../../conteudo/tipos';
import { Q } from './questoes-cap07';

const C = 7;

export const blocosCap07: Bloco[] = [
  { id: 'c7-b1', capitulo: C, titulo: 'Os pais também precisam de apoio' },
  { id: 'c7-b2', capitulo: C, titulo: 'Os dilemas da parentalidade' },
  { id: 'c7-b3', capitulo: C, titulo: 'Vínculo seguro e espelhamento emocional' },
  { id: 'c7-b4', capitulo: C, titulo: 'Educação emocional positiva em casa' },
  { id: 'c7-b5', capitulo: C, titulo: 'Culpa, sobrecarga, expectativas e medo' },
  { id: 'c7-b6', capitulo: C, titulo: 'Considerações finais' },
];

export const unidadesCap07: Unidade[] = [
  // ───────────── Bloco 1 — Introdução (pp. 85–86)
  {
    id: 'c7-u01', capitulo: C, bloco: 'c7-b1', tipo: 'conteudo', minutos: 4, paginas: '85',
    titulo: 'O tema e a lacuna',
    trecho: { de: 'c7-p01', ate: 'c7-p03' },
    texto: [
      'A autora apresenta a parentalidade na superdotação como uma área **complexa e multifacetada**, que pode afetar profundamente a vida dos pais, gerando **sobrecarga emocional** e **sentimentos de culpa**.',
      'A tese do capítulo: o apoio psicológico, o acompanhamento e a orientação costumam ser indicados **para as crianças e adolescentes**, mas são necessários **também para os pais**.',
      'Há uma lacuna: a relação entre parentalidade e desenvolvimento emocional é muito estudada para **crianças típicas**, mas ainda é **escassa no campo da superdotação**.',
      'Por que os pais se sobrecarregam: esses filhos trazem desafios próprios, como **sensibilidade aumentada**, **perfeccionismo** e **tendência a se sentirem isolados**, com **necessidades emocionais e sociais diferentes**. Os pais enfrentam, com frequência, desafios **únicos**.',
    ],
    questoes: Q['c7-u01'],
  },
  {
    id: 'c7-u02', capitulo: C, bloco: 'c7-b1', tipo: 'conteudo', minutos: 3, paginas: '85',
    titulo: 'De onde fala a autora',
    trecho: { de: 'c7-p04', ate: 'c7-p04' },
    texto: [
      'A autora escreve a partir de **três fontes**:',
      '- sua experiência como **psicóloga clínica** no atendimento de **pais de superdotados**;',
      '- sua **experiência pessoal**, com a descoberta da superdotação dos **próprios filhos**;',
      '- os **estudos** que fez a partir dessa identificação.',
      'O objetivo declarado é mostrar o **papel crítico dos pais** na educação de crianças superdotadas e a **necessidade de apoio psicológico** para que exerçam esse papel da forma **mais eficaz e saudável possível**.',
      'Vale notar o tom: o capítulo é escrito em primeira pessoa e mistura prática clínica com vivência familiar. Ele tem menos citações de pesquisa do que os capítulos 1 e 3.',
    ],
    questoes: Q['c7-u02'],
  },
  {
    id: 'c7-u03', capitulo: C, bloco: 'c7-b1', tipo: 'conteudo', minutos: 4, paginas: '86',
    titulo: 'Identificar e entender a intensidade',
    trecho: { de: 'c7-p05', ate: 'c7-p06' },
    texto: [
      'O **primeiro passo** para os pais poderem apoiar é o **reconhecimento e a identificação** da superdotação, e para isso é necessária **orientação especializada**.',
      'Características citadas: **curiosidade elevada**, **aprendizado mais rápido** e, muitas vezes, **sensibilidade sensorial mais intensa**.',
      'As habilidades cognitivas avançadas costumam vir com **intensidade emocional**, que pode aparecer, por exemplo, como **necessidade de reconhecimento e validação**.',
      'Essa alta sensibilidade é um desafio **para a criança e para os pais**. Por isso os pais precisam entender **como esses aspectos se relacionam**. Ao tratar dos dilemas parentais, constrói-se um ambiente que **reconhece e valida** a experiência emocional dos filhos.',
    ],
    questoes: Q['c7-u03'],
  },
  {
    id: 'c7-u04', capitulo: C, bloco: 'c7-b1', tipo: 'conteudo', minutos: 3, paginas: '86',
    titulo: 'O vínculo seguro como base',
    trecho: { de: 'c7-p07', ate: 'c7-p07' },
    texto: [
      'O **vínculo seguro** é questão central no desenvolvimento emocional dessas crianças. Marcado por **confiança e segurança**, ele cria uma **base sólida** a partir da qual a criança pode **explorar o mundo**.',
      'Os pais contribuem quando oferecem **suporte emocional consistente** e estão **disponíveis em momentos de tensão emocional**.',
      'O ganho: o vínculo seguro ajuda a desenvolver a **resiliência** e a **capacidade de lidar com as próprias emoções**.',
    ],
    questoes: Q['c7-u04'],
  },
  {
    id: 'c7-u05', capitulo: C, bloco: 'c7-b1', tipo: 'conteudo', minutos: 3, paginas: '86',
    titulo: 'Educação emocional em casa',
    trecho: { de: 'c7-p08', ate: 'c7-p08' },
    texto: [
      'Além do vínculo, a autora defende a prática da **educação emocional em casa**. Ela se apoia na **Educação Emocional Positiva**, abordagem da psicóloga **Miriam Rodrigues**.',
      'O potencial dessas práticas é ajudar a criança a **gerenciar emoções complexas** e, assim, promover a **saúde mental**.',
      'Três maneiras citadas de **empoderar** a criança na jornada emocional:',
      '- **falar abertamente** sobre as emoções;',
      '- **ensinar estratégias de regulação emocional**;',
      '- **encorajar a autoexpressão**.',
      'Segundo a autora, isso é **essencial** quando a criança é superdotada.',
    ],
    questoes: Q['c7-u05'],
  },
  {
    id: 'c7-a1', capitulo: C, bloco: 'c7-b1', tipo: 'aplicacao', minutos: 6, paginas: '85–86',
    titulo: 'Aplicação: a base de onde a criança sai',
    texto: [
      'Situação: uma criança muito curiosa vive em busca de novidades, mas, quando algo dá errado (um jogo perdido, uma crítica da professora), desaba e passa horas remoendo. Os pais, cansados, alternam entre "não foi nada" e "chega de drama".',
      'Use o bloco: o que o capítulo diz sobre **intensidade emocional** e **necessidade de validação**? Como o **vínculo seguro** (suporte consistente, disponibilidade nos momentos de tensão) mudaria a resposta dos pais?',
      'Das três práticas de educação emocional (falar das emoções, ensinar regulação, encorajar a autoexpressão), qual faltou na cena?',
    ],
    questoes: Q['c7-a1'],
    reflexao: 'Quando uma criança da sua casa está em tensão emocional, qual é a sua primeira reação? Ela se aproxima mais de "disponibilidade" ou de "minimizar"?',
  },

  // ───────────── Bloco 2 — Importância do apoio psicológico para os pais (pp. 86–88)
  {
    id: 'c7-u06', capitulo: C, bloco: 'c7-b2', tipo: 'conteudo', minutos: 4, paginas: '86',
    titulo: 'Por que apoio para os pais',
    trecho: { de: 'c7-p09', ate: 'c7-p10' },
    texto: [
      'A autora indica **duas formas** de suporte psicológico aos pais:',
      '- a **orientação parental**;',
      '- a **psicoterapia especializada**.',
      'O motivo: criar filhos superdotados pode gerar **sobrecarga emocional e culpa**, por causa das **altas expectativas** e da **complexidade** dessas crianças.',
      'Um profissional que **entenda de superdotação** pode ajudar os pais a atravessar esses desafios: oferece **estratégias e recursos** para gerirem as **próprias emoções** e reforça a importância de **cuidarem de si** enquanto cuidam dos filhos.',
      'O fim é um **ambiente familiar positivo**.',
    ],
    questoes: Q['c7-u06'],
  },
  {
    id: 'c7-u07', capitulo: C, bloco: 'c7-b2', tipo: 'conteudo', minutos: 3, paginas: '87',
    titulo: 'Dificuldades sociais',
    trecho: { de: 'c7-p11', ate: 'c7-p11' },
    texto: [
      'Apesar das habilidades cognitivas, **muitos superdotados enfrentam desafios na socialização**: podem se sentir **deslocados** entre os colegas, por terem **interesses e significados diferentes**.',
      'Por isso é **vital** que os pais **incentivem habilidades sociais**, criando **oportunidades de interação significativa e construtiva** com outras crianças.',
      'Uma intervenção citada: promover o envolvimento em **atividades extracurriculares**, que podem facilitar uma **rede social saudável**.',
    ],
    questoes: Q['c7-u07'],
  },
  {
    id: 'c7-u08', capitulo: C, bloco: 'c7-b2', tipo: 'conteudo', minutos: 4, paginas: '87',
    titulo: 'Comunicação aberta e vulnerabilidades',
    trecho: { de: 'c7-p12', ate: 'c7-p12' },
    texto: [
      'A **comunicação aberta** entre pais e filhos importa especialmente para a **autoestima** e para a **aceitação das diferenças e singularidades**.',
      'Um **diálogo contínuo** sobre o que é a superdotação e o que ela implica ajuda a criança a **entender melhor suas habilidades e seus desafios**.',
      'Ponto central do trecho: os pais não devem só **reforçar pontos fortes**, mas também ajudar a criança a **aceitar suas vulnerabilidades**.',
      'O objetivo é uma comunicação **honesta e aberta**, que **valide as emoções** e faça a criança se sentir **conectada e compreendida**.',
    ],
    questoes: Q['c7-u08'],
  },
  {
    id: 'c7-u09', capitulo: C, bloco: 'c7-b2', tipo: 'conteudo', minutos: 4, paginas: '87',
    titulo: 'O dilema central: equilíbrio',
    trecho: { de: 'c7-p13', ate: 'c7-p14' },
    texto: [
      'Os dilemas emocionais de quem cria filhos com **alta sensibilidade** afetam toda a dinâmica familiar: a sensibilidade não aparece só nas reações da criança, ela também **provoca reflexões e adaptações nos pais**.',
      'O dilema central: **equilibrar** o atendimento às **necessidades intensas** dos filhos com a **própria saúde mental**.',
      'Como a criança é mais suscetível a **estímulos externos e pressões sociais**, os pais vivem **estresse** e **sobrecarga**. A tentativa constante de **interpretar os sinais** de uma criança muito sensível é **exaustiva**.',
      'A dinâmica que a autora descreve: os pais passam a **questionar suas habilidades** e suas decisões; essa insegurança afeta a **autoestima** deles e pode criar um **círculo vicioso de ansiedade e dúvida**.',
    ],
    questoes: Q['c7-u09'],
  },
  {
    id: 'c7-u10', capitulo: C, bloco: 'c7-b2', tipo: 'conteudo', minutos: 3, paginas: '88',
    titulo: 'Comparação e "estar sempre um passo à frente"',
    trecho: { de: 'c7-p15', ate: 'c7-p15' },
    texto: [
      'Perceber a alta sensibilidade dos filhos pode **intensificar a comparação** com outros pais e outras crianças. Surge um ambiente de **alta expectativa**, que pesa sobre filhos e pais.',
      'A sensação de precisar estar **sempre um passo à frente**, **monitorando** o desenvolvimento emocional dos filhos o tempo todo, gera **grande ansiedade**.',
      'Aí fica evidente a **sobrecarga emocional**: as expectativas **sociais e acadêmicas** se misturam com o desafio de educar uma criança que vive o mundo de modo **intensificado**.',
    ],
    questoes: Q['c7-u10'],
  },
  {
    id: 'c7-a2', capitulo: C, bloco: 'c7-b2', tipo: 'aplicacao', minutos: 6, paginas: '86–88',
    titulo: 'Aplicação: o pai que monitora tudo',
    texto: [
      'Situação: um pai lê tudo sobre superdotação, acompanha cada reação do filho, compara o desenvolvimento dele com o dos primos e se pergunta, à noite, se tomou as decisões certas. Anda irritado e cansado, e a casa ficou tensa.',
      'Use o bloco: que elementos da cena correspondem ao **círculo vicioso** descrito pela autora? Onde aparece a sensação de estar **"sempre um passo à frente"**?',
      'Que tipo de apoio o capítulo indica para os pais nessa situação, e por que ele também beneficia a criança?',
    ],
    questoes: Q['c7-a2'],
    reflexao: 'Em que momentos você se percebe comparando ou monitorando demais? O que poderia funcionar como "cuidar de si" na sua rotina atual?',
  },

  // ───────────── Bloco 3 — Vínculo seguro e espelhamento emocional (pp. 88–90)
  {
    id: 'c7-u11', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 4, paginas: '88',
    titulo: 'Dois conceitos-chave',
    trecho: { de: 'c7-p16', ate: 'c7-p18' },
    texto: [
      'Entre as estratégias para lidar com a sobrecarga, a autora destaca **conexão emocional forte**, **vínculo seguro** e **espelhamento emocional**: fatores que permitem a **pais e filhos** enfrentarem **juntos** as dificuldades emocionais.',
      'As definições do livro:',
      '- **Vínculo seguro**: conexão emocional **forte e confiável** entre a criança e seus cuidadores.',
      '- **Espelhamento emocional**: habilidade dos pais de **reconhecer, refletir e validar** as emoções dos filhos.',
      'Essas dinâmicas importam para o **bem-estar emocional**, para o **desenvolvimento integral** e para formar **habilidades sociais** que permitam à criança florescer num mundo muitas vezes desafiador.',
    ],
    questoes: Q['c7-u11'],
  },
  {
    id: 'c7-u12', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 4, paginas: '88',
    titulo: 'O que o vínculo seguro produz',
    trecho: { de: 'c7-p19', ate: 'c7-p19' },
    texto: [
      'Segundo a autora, pesquisas mostram que crianças com vínculo seguro tendem a ter **mais autoestima** e **melhores habilidades socioemocionais**.',
      'O vínculo funciona como **alicerce**: permite à criança explorar habilidades e interesses **sem medo do fracasso ou do julgamento**.',
      'Para crianças superdotadas, que costumam lidar com **expectativas elevadas** e com a **percepção de serem diferentes** dos pares, o vínculo seguro dá a **estabilidade emocional** para se sentirem **aceitas e valorizadas**.',
      'Conclusão do trecho: um ambiente familiar **afetuoso e seguro** é fundamental para aliviar esses desafios.',
    ],
    questoes: Q['c7-u12'],
  },
  {
    id: 'c7-u13', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 4, paginas: '88',
    titulo: 'Espelhamento na prática',
    trecho: { de: 'c7-p20', ate: 'c7-p20' },
    texto: [
      'Quando os cuidadores **reconhecem e validam** as emoções dos filhos, fazem duas coisas: **demonstram empatia** e ajudam a criança a desenvolver uma **inteligência emocional robusta**.',
      'O espelhamento faz a criança se sentir **compreendida e aceita**, e isso cria um **ciclo positivo de regulação emocional**.',
      'Momentos em que a atenção dos pais é mais importante: **frustração ou confusão**. É aí que a criança aprende a **identificar e verbalizar** o que sente.',
      'Praticado com constância, o espelhamento **fortalece o vínculo seguro** e as habilidades sociais e emocionais necessárias aos relacionamentos.',
    ],
    questoes: Q['c7-u13'],
  },
  {
    id: 'c7-u14', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 4, paginas: '89',
    titulo: 'O vínculo também cuida dos pais',
    trecho: { de: 'c7-p21', ate: 'c7-p21' },
    texto: [
      'O ambiente seguro em casa também tem papel na **saúde emocional dos pais**. Estresse e ansiedade podem ser grandes para quem tenta entender e atender necessidades complexas.',
      'Um vínculo seguro **beneficia a criança**, mas também permite aos pais **encontrar apoio emocional** e se sentirem **mais competentes**.',
      'Um espaço onde os sentimentos possam ser **discutidos e validados** ajuda os pais a **diminuir a sobrecarga**.',
      'A dinâmica final: **cuidando das próprias emoções**, os pais ficam **mais disponíveis** para os filhos, e forma-se um **ciclo virtuoso de apoio emocional mútuo**.',
    ],
    questoes: Q['c7-u14'],
  },
  {
    id: 'c7-u15', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 4, paginas: '89',
    titulo: 'Validação e desafios sociais',
    trecho: { de: 'c7-p22', ate: 'c7-p22' },
    texto: [
      'Reconhecer e validar as emoções afeta diretamente a capacidade da criança de **lidar com desafios sociais**.',
      'Por sua forma **divergente de ser, pensar e ver o mundo**, crianças superdotadas muitas vezes se sentem **isoladas ou incompreendidas**, e podem desenvolver **sentimentos de inadequação**.',
      'Quando os pais praticam o espelhamento e criam um **espaço seguro** para expressar sentimentos, ajudam os filhos a **criar estratégias** para essas situações.',
      'A habilidade de reconhecer **as próprias emoções e as dos outros** é crucial nas interações e pode ser **decisiva para evitar problemas como a ansiedade social**.',
    ],
    questoes: Q['c7-u15'],
  },
  {
    id: 'c7-u16', capitulo: C, bloco: 'c7-b3', tipo: 'conteudo', minutos: 3, paginas: '89–90',
    titulo: 'Resiliência emocional',
    trecho: { de: 'c7-p23', ate: 'c7-p24' },
    texto: [
      '**Resiliência emocional** é a habilidade de **superar adversidades** e se **recuperar** de situações difíceis.',
      'Num ambiente de apoio, em que se sente segura, a criança tende a desenvolver a **confiança** para enfrentar desafios.',
      'Com **validação emocional** e **apoio contínuo**, os pais ajudam a criança não só a **tolerar** dificuldades, mas a **sair delas mais forte** e emocionalmente saudável.',
      'Isso é especialmente relevante para superdotados, que enfrentam **desafios acadêmicos e sociais** exigentes. Síntese da autora: a importância do vínculo seguro e do espelhamento **não pode ser subestimada**.',
    ],
    questoes: Q['c7-u16'],
  },
  {
    id: 'c7-a3', capitulo: C, bloco: 'c7-b3', tipo: 'aplicacao', minutos: 6, paginas: '88–90',
    titulo: 'Aplicação: espelhar antes de resolver',
    texto: [
      'Situação: uma criança chega em casa calada e, depois de um tempo, explode: "Ninguém na turma gosta de mim. Eles acham que eu sou esquisito." A primeira reação do adulto é: "Que bobagem, você é muito mais inteligente que eles."',
      'Use o bloco: a resposta **reconhece, reflete e valida** a emoção? O que ela comunica sobre o sentimento de **inadequação**?',
      'Reescreva mentalmente a resposta usando o espelhamento (nomear o que a criança sente, mostrar que entendeu) antes de qualquer solução. Pense também no que o bloco diz sobre **ansiedade social**.',
    ],
    questoes: Q['c7-a3'],
    reflexao: 'Lembre uma conversa recente com uma criança da família em que você foi direto à solução. Como seria a mesma conversa começando pelo espelhamento?',
  },

  // ───────────── Bloco 4 — Educação emocional positiva (pp. 90–91)
  {
    id: 'c7-u17', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 3, paginas: '90',
    titulo: 'O que é educação emocional',
    trecho: { de: 'c7-p25', ate: 'c7-p26' },
    texto: [
      'As práticas de educação emocional em família têm foco em criar um **espaço seguro** para o desenvolvimento da criança.',
      'A definição do livro: educação emocional é **preparar as crianças para enfrentar os desafios sociais e emocionais da vida**.',
      'Crianças superdotadas podem ter desafios emocionais próprios, ligados à **alta sensibilidade**, à **intensidade emocional** e, com frequência, a um **deslocamento em relação aos pares**.',
      'Por isso os pais têm **papel crucial** em equacionar as necessidades emocionais e sociais dos filhos por meio de práticas efetivas.',
    ],
    questoes: Q['c7-u17'],
  },
  {
    id: 'c7-u18', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 4, paginas: '90',
    titulo: 'Práticas que cabem na rotina',
    trecho: { de: 'c7-p27', ate: 'c7-p27' },
    texto: [
      'Práticas que, segundo a autora, se integram **facilmente** à rotina familiar:',
      '- **conversas abertas** sobre emoções;',
      '- **leitura de histórias** que exploram situações emocionais;',
      '- **atividades que promovem empatia**, como **voluntariado** e **esportes coletivos**.',
      'Ganhos: ajudam na **inteligência emocional** das crianças e **fortalecem a conexão** entre pais e filhos.',
      'Ao conversar sobre as emoções **delas e dos outros**, as crianças aprendem a **reconhecer e validar** os próprios sentimentos, o que é a base da **autorregulação** e da **empatia**.',
    ],
    questoes: Q['c7-u18'],
  },
  {
    id: 'c7-u19', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 3, paginas: '90',
    titulo: 'Segurança psicológica em casa',
    trecho: { de: 'c7-p28', ate: 'c7-p28' },
    texto: [
      'Outro ponto essencial é o **ambiente seguro em casa**: a criança deve poder expressar emoções **sem medo de julgamento ou represália**.',
      'Essa **segurança psicológica** se constrói com **comunicação aberta e honesta**, em que os sentimentos são **validados e discutidos**. **Acolhimento e compreensão** dos pais ajudam a construir a resiliência.',
      'Segundo a autora, pesquisas indicam que crianças **emocionalmente seguras em casa** tendem a ter **relacionamentos mais saudáveis** e **autoestima positiva**.',
      'Conclusão: a segurança emocional é **um dos pilares** da educação emocional eficaz.',
    ],
    questoes: Q['c7-u19'],
  },
  {
    id: 'c7-u20', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 4, paginas: '91',
    titulo: 'Ensinar a regular',
    trecho: { de: 'c7-p29', ate: 'c7-p29' },
    texto: [
      'Estratégias de **regulação emocional** que podem ser ensinadas em casa:',
      '- **técnicas de respiração**;',
      '- **atenção plena**;',
      '- **identificação de gatilhos emocionais**.',
      'Exemplo do livro: se a criança se frustra facilmente com tarefas desafiadoras, os pais podem orientá-la a **identificar formas de lidar com a frustração**, como **fazer uma pausa** ou **pedir ajuda**.',
      'Assim a criança ganha **modelos de comportamento** que servem em várias situações: em casa, na escola e em ambientes sociais.',
    ],
    questoes: Q['c7-u20'],
  },
  {
    id: 'c7-u21', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 3, paginas: '91',
    titulo: 'Espelhamento: um exemplo de frase',
    trecho: { de: 'c7-p30', ate: 'c7-p30' },
    texto: [
      'O espelhamento envolve **validar e refletir** os sentimentos da criança. Melhora a **comunicação** e fortalece a **relação**.',
      'Ao se sentirem compreendidas, as crianças tendem a desenvolver **habilidades emocionais robustas**.',
      'O livro dá um modelo de fala, em duas partes:',
      '- **nomear e validar** a emoção (algo como "entendo que você está muito frustrado agora");',
      '- **convidar a buscar juntos** uma solução.',
      'Essa abordagem dá **conforto** e, ao mesmo tempo, **ensina** a criança a lidar com as emoções de forma construtiva.',
    ],
    questoes: Q['c7-u21'],
  },
  {
    id: 'c7-u22', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 4, paginas: '91',
    titulo: 'As emoções dos pais e os tropeços',
    trecho: { de: 'c7-p31', ate: 'c7-p32' },
    texto: [
      'Os pais também precisam **estar cientes das próprias emoções e reações**, e reconhecer que às vezes vão se sentir **sobrecarregados ou frustrados**.',
      'Para serem **modelos positivos**, devem buscar **autocuidado** e **gestão emocional**. Práticas citadas: **mindfulness, exercício físico, yoga, arteterapia, grupos de pais** e **suporte social**.',
      'Os desafios mais comuns: **insegurança** sobre como tratar questões emocionais complexas e dificuldade de **equilibrar** a sensibilidade e a intensidade dos filhos com a necessidade de ensiná-los a **se comportar socialmente**. Isso pode gerar **sensação de impotência**, sobretudo em **crises**.',
      'A recomendação: buscar **informação e apoio**, seja em **literatura especializada**, **grupos de suporte**, **grupos de estudo** ou **orientação especializada**.',
    ],
    questoes: Q['c7-u22'],
  },
  {
    id: 'c7-u23', capitulo: C, bloco: 'c7-b4', tipo: 'conteudo', minutos: 3, paginas: '91',
    titulo: 'O peso do cotidiano',
    trecho: { de: 'c7-p33', ate: 'c7-p33' },
    texto: [
      'As **interações do dia a dia** pesam muito na saúde emocional e social da criança: a dinâmica familiar, as conversas diárias e até **a forma como os pais lidam com conflitos** em casa.',
      'Dois fatores proporcionam um ambiente em que a criança se sente valorizada e compreendida:',
      '- **consistência** nas práticas educativas;',
      '- **reconhecimento da singularidade** de cada criança.',
      'A ideia que fecha o bloco: **cada interação** é uma oportunidade de aprendizado emocional, e **cada desafio** é espaço para crescer.',
    ],
    questoes: Q['c7-u23'],
  },
  {
    id: 'c7-a4', capitulo: C, bloco: 'c7-b4', tipo: 'aplicacao', minutos: 6, paginas: '90–91',
    titulo: 'Aplicação: a tarefa que não sai',
    texto: [
      'Situação: uma criança trava num problema de matemática "difícil demais", amassa a folha e diz que é burra. O adulto ao lado está cansado depois do trabalho e responde alto: "Para com isso! Senta e faz."',
      'Use o bloco: quais estratégias de **regulação** o capítulo sugere ensinar para esse tipo de frustração? Como ficaria a resposta usando o **modelo de espelhamento** (validar e convidar a buscar juntos)?',
      'Olhe também para o adulto: o que o bloco diz sobre os pais **reconhecerem as próprias emoções** e sobre **consistência** nas práticas?',
    ],
    questoes: Q['c7-a4'],
    reflexao: 'Escolha uma prática do bloco (conversa sobre emoções, leitura de histórias, respiração, pausa) para experimentar nesta semana. Em que momento da rotina ela caberia?',
  },

  // ───────────── Bloco 5 — Suporte psicológico aos pais (pp. 92–93)
  {
    id: 'c7-u24', capitulo: C, bloco: 'c7-b5', tipo: 'conteudo', minutos: 4, paginas: '92',
    titulo: 'A culpa e suas fontes',
    trecho: { de: 'c7-p34', ate: 'c7-p36' },
    texto: [
      'O reconhecimento crescente da superdotação aumentou a atenção às **necessidades emocionais e psicológicas dos pais**. A criança precisa de ambiente educacional adaptado e de **forte suporte emocional** dos responsáveis.',
      'Os temas da seção: **culpa**, **sobrecarga emocional**, **altas expectativas** e **pressões sociais**.',
      'A **culpa** pode vir de várias fontes:',
      '- **comparações** com outros pais ou crianças;',
      '- **expectativas sociais** sobre o que um "bom" pai deve fazer;',
      '- a **idealização** que os próprios pais fazem do **potencial** dos filhos.',
      'Ela piora com a **crença equivocada** de que os pais devem **ter sempre todas as respostas**. O resultado pode ser **autocrítica e ansiedade constantes**, com a sensação de que cada decisão determina o **sucesso ou o fracasso** do filho.',
    ],
    questoes: Q['c7-u24'],
  },
  {
    id: 'c7-u25', capitulo: C, bloco: 'c7-b5', tipo: 'conteudo', minutos: 3, paginas: '92',
    titulo: 'A sobrecarga e seus efeitos',
    trecho: { de: 'c7-p37', ate: 'c7-p37' },
    texto: [
      'As exigências da criação de uma criança superdotada podem ser **extenuantes e insustentáveis**. Muitos pais se sentem **isolados** e sem suporte adequado.',
      'A soma de **integrar atividades e estímulos** apropriados com as **demandas diárias** pode levar a um **estado crônico de estresse**.',
      'Esse estresse **não fica só nos pais**: pode repercutir no desenvolvimento emocional e psicológico das crianças e tornar o ambiente doméstico **tenso e pouco acolhedor**.',
    ],
    questoes: Q['c7-u25'],
  },
  {
    id: 'c7-u26', capitulo: C, bloco: 'c7-b5', tipo: 'conteudo', minutos: 4, paginas: '92',
    titulo: 'A corrida das atividades',
    trecho: { de: 'c7-p38', ate: 'c7-p38' },
    texto: [
      'As **altas expectativas sociais** afetam as decisões parentais. Muitos pais sentem que, para o filho alcançar o pleno potencial, precisam se comprometer com uma **série de atividades extraescolares, cursos e programas de enriquecimento**.',
      'O alerta da autora: essa **busca incessante pela excelência** pode criar um ambiente de **competição e ansiedade desnecessária**, com **conflitos familiares** e desajustes na relação.',
      'O ciclo de expectativas **pressiona os pais** e pode tornar as crianças **mais propensas a ansiedade, depressão e sentimentos de inadequação**.',
      'Repare na tensão com o bloco 2: lá, atividades extracurriculares aparecem como forma de construir rede social. O problema não é a atividade, é a **corrida pela excelência**.',
    ],
    questoes: Q['c7-u26'],
  },
  {
    id: 'c7-u27', capitulo: C, bloco: 'c7-b5', tipo: 'conteudo', minutos: 3, paginas: '93',
    titulo: 'Intervenções que ajudam',
    trecho: { de: 'c7-p39', ate: 'c7-p39' },
    texto: [
      'Para esses desafios, as **intervenções psicológicas** são essenciais. Exemplos do livro: **grupos de apoio**, **orientação parental** e **rodas de conversa orientadas**, que trabalham para **desmistificar expectativas** e promover diálogo aberto entre pais e filhos.',
      'Elas oferecem um **espaço seguro** para os pais expressarem preocupações e frustrações e, ao mesmo tempo, aprenderem técnicas para fortalecer a **resiliência emocional**.',
      'Segundo a autora, pesquisas indicam que pais em **grupos de suporte** se sentem **menos isolados** e **mais capacitados**, e entendem melhor como cultivar um ambiente **mais positivo e menos crítico**.',
    ],
    questoes: Q['c7-u27'],
  },
  {
    id: 'c7-u28', capitulo: C, bloco: 'c7-b5', tipo: 'conteudo', minutos: 3, paginas: '93',
    titulo: 'O medo de errar',
    trecho: { de: 'c7-p40', ate: 'c7-p40' },
    texto: [
      'Os **medos** ligados à educação de crianças superdotadas afetam as relações familiares. A ansiedade de **cometer erros** pode levar os pais a dois caminhos:',
      '- adotar uma criação **mais rígida**;',
      '- **evitar decisões**, por medo das consequências.',
      'Os pais podem ficar **paralisados**, e as crianças podem desenvolver **medo do fracasso**, o que a autora chama de **paradoxal** diante do potencial delas.',
      'Outro risco: o foco excessivo no **sucesso acadêmico** e nas **conquistas** faz esquecer as **necessidades emocionais e afetivas** da criança.',
    ],
    questoes: Q['c7-u28'],
  },
  {
    id: 'c7-a5', capitulo: C, bloco: 'c7-b5', tipo: 'aplicacao', minutos: 6, paginas: '92–93',
    titulo: 'Aplicação: a agenda lotada',
    texto: [
      'Situação: para "não desperdiçar o potencial", os pais matricularam a filha em robótica, xadrez, inglês, música e olimpíadas de matemática. A semana não tem tarde livre. A menina começou a ter dor de barriga antes das competições e diz que "tem medo de decepcionar". Os pais, por sua vez, se culpam quando pensam em cortar alguma atividade.',
      'Use o bloco: identifique na cena as **fontes de culpa**, a **corrida das atividades** e o **medo do fracasso**. O que o capítulo diz sobre o efeito dessas expectativas sobre a criança?',
      'Que tipo de **intervenção** o bloco sugere aos pais?',
    ],
    questoes: Q['c7-a5'],
    reflexao: 'Olhe a agenda semanal das crianças da sua casa: quais atividades nascem do interesse delas e quais nascem do medo de "desperdiçar potencial"?',
  },

  // ───────────── Bloco 6 — Considerações finais (pp. 93–94)
  {
    id: 'c7-u29', capitulo: C, bloco: 'c7-b6', tipo: 'conteudo', minutos: 4, paginas: '93–94',
    titulo: 'A saúde mental dos pais é parte do cuidado',
    trecho: { de: 'c7-p41', ate: 'c7-p43' },
    texto: [
      'A conclusão da autora: a necessidade de **suporte psicológico abrangente** para pais de crianças superdotadas é **irrefutável**.',
      'Somando culpa, sobrecarga, expectativas sociais, eficácia das intervenções e medo de errar, a **saúde mental dos pais** aparece como fundamental para o **bem-estar deles** e para o **desenvolvimento saudável** dos filhos.',
      'O **equilíbrio emocional dos pais**, com suporte apropriado, favorece não só o aprendizado, mas o **desenvolvimento emocional e social** da criança.',
      'Sobre o manejo: estudar e compreender a **alta sensibilidade** ajuda os pais a **ajustar as próprias respostas** e reduzir o impacto de estressores externos. Práticas como **mindfulness** e **técnicas de relaxamento** servem às crianças e **também como autocuidado dos pais**.',
      'A autora chama isso de **mudança de paradigma**: o foco passa a incluir o **bem-estar integral da família**.',
    ],
    questoes: Q['c7-u29'],
  },
  {
    id: 'c7-u30', capitulo: C, bloco: 'c7-b6', tipo: 'conteudo', minutos: 4, paginas: '94',
    titulo: 'Integração na família e contexto cultural',
    trecho: { de: 'c7-p44', ate: 'c7-p45' },
    texto: [
      'O acesso a **recursos terapêuticos** dá aos pais um espaço para explorar **inseguranças e desafios**. Quando se sentem apoiados, **aumenta muito** a chance de transmitirem **resiliência e adaptabilidade** aos filhos.',
      'Recursos citados: **orientação parental**, **psicoterapia**, **grupos de pais** e **oficinas terapêuticas**, que trabalham a interação entre pais e filhos.',
      'Último ponto: a **perspectiva cultural e social**. A aceitação e a compreensão da superdotação **variam entre culturas**, e isso afeta como os pais lidam com os dilemas: em algumas, a superdotação é **comemorada**; em outras, vista como **um fardo**.',
      'Isso mexe com o **sentimento de adequação** dos pais e com a relação com os filhos. Por isso a educação sobre alta sensibilidade e superdotação deve ser **contextual**, considerando as **peculiaridades locais** e o **suporte social disponível**.',
    ],
    questoes: Q['c7-u30'],
  },
  {
    id: 'c7-a6', capitulo: C, bloco: 'c7-b6', tipo: 'aplicacao', minutos: 6, paginas: '93–94',
    titulo: 'Aplicação: o ambiente ao redor',
    texto: [
      'Situação: numa família, a superdotação de uma criança é recebida de formas opostas. Os avós a exibem como troféu em cada encontro. Alguns tios acham que "isso é invenção de psicólogo" e que a criança é "mimada". Os pais oscilam entre orgulho e vergonha, e evitam falar do assunto.',
      'Use o bloco: como a **perspectiva cultural e social** descrita pela autora aparece nessa cena? O que ela produz no **sentimento de adequação** dos pais?',
      'Que recursos do capítulo (orientação parental, grupos de pais, psicoterapia, oficinas) poderiam ajudar os pais a ter uma posição mais estável?',
    ],
    questoes: Q['c7-a6'],
    reflexao: 'Como a superdotação é vista no seu círculo (família, escola, amigos)? Isso facilita ou dificulta falar abertamente sobre ela com as crianças?',
  },
];
