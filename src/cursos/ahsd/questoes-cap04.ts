// Questões do capítulo 4. Não mude os ids depois de publicados (revisão espaçada).
import { q, type Questao } from '../../conteudo/tipos';

export const Q: Record<string, Questao[]> = {
  'c4-u01': [
    q('c4-u01-q1', 'Como a neuropsicologia entende a inteligência, segundo o capítulo?',
      ['Como um número único, medido pelo QI total', 'Como um construto complexo, composto por diferentes funções cognitivas ligadas a diferenças anatômicas e funcionais do cérebro', 'Como um traço exclusivamente herdado', 'Como o desempenho escolar acumulado'], 1,
      'O capítulo abre dizendo que a superdotação vai além do QI.'),
    q('c4-u01-q2', 'O que a neuropsicologia estuda, segundo o livro?',
      ['Só lesões cerebrais em adultos', 'As relações entre o funcionamento cerebral e processos cognitivos, emocionais e comportamentais', 'Apenas o comportamento observável, sem olhar o cérebro', 'Os efeitos de medicamentos no cérebro'], 1,
      'Ela fica na fronteira entre psicologia e neurociências.'),
  ],
  'c4-u02': [
    q('c4-u02-q1', 'Qual destas NÃO está na lista de áreas que a avaliação pode revelar como elevadas?',
      ['Memória de trabalho', 'Velocidade de processamento', 'Coordenação motora grossa', 'Raciocínio lógico-matemático'], 2,
      'O livro cita memória de trabalho, velocidade de processamento, raciocínio lógico-matemático e linguagem.'),
  ],
  'c4-u03': [
    q('c4-u03-q1', 'Como o capítulo interpreta emoções intensas como empatia e angústia existencial?',
      ['Como sinais de distúrbio que pedem tratamento', 'Como base potencial de crescimento psicológico e moral, desde que haja ambiente estimulante e adaptativo', 'Como efeito colateral do QI alto, que some com a idade', 'Como algo a ser contido para não atrapalhar a escola'], 1,
      'O texto diz que elas não sinalizam distúrbios.'),
    q('c4-u03-q2', 'Desempenho acima da média em algumas áreas protege a criança de dificuldades emocionais?',
      ['Sim, porque a inteligência compensa', 'Não: podem existir dificuldades emocionais, desregulação atencional e assimetrias cognitivas', 'Só até a adolescência', 'Só se o QI for profundo'], 1,
      'Daí o papel da avaliação: mapear recursos e desafios.'),
  ],
  'c4-u04': [
    q('c4-u04-q1', 'Qual ressalva o capítulo faz sobre crianças superdotadas e função executiva?',
      ['Sempre se destacam em todas as funções executivas', 'Podem não se destacar em todos os aspectos da função executiva', 'Não têm função executiva desenvolvida', 'A função executiva não se mede'], 1,
      'Vantagens em alternância e controle atencional não significam excelência em tudo.'),
    q('c4-u04-q2', 'Em que tipo de memória as crianças intelectualmente superdotadas tendem a ser mais eficientes, segundo o texto?',
      ['Memória explícita, ligada ao aprendizado declarativo', 'Memória motora', 'Memória olfativa', 'Memória de procedimentos automáticos apenas'], 0,
      'O livro cita a memória explícita e o aprendizado declarativo.'),
  ],
  'c4-u05': [
    q('c4-u05-q1', 'Quais regiões o capítulo apresenta como "maestros" da criatividade?',
      ['Hipocampo e amígdala', 'Córtex orbitofrontal e giro angular', 'Cerebelo e tronco cerebral', 'Lobo occipital e tálamo'], 1,
      'Uma atrás da testa, outra perto da parte de trás da cabeça.'),
  ],
  'c4-a1': [
    q('c4-a1-q1', 'Qual leitura da situação é coerente com o bloco?',
      ['É preguiça: quem tem cabeça boa não tem desculpa', 'Pode haver assimetria cognitiva: força em leitura e lógica e dificuldade em aspectos da função executiva, como organização', 'É sinal de que a criança não é superdotada', 'É falta de estímulo intelectual'], 1,
      'O livro admite que essas crianças podem não se destacar em toda a função executiva.'),
  ],
  'c4-u06': [
    q('c4-u06-q1', 'Para que o capítulo diz que o Teste de Raven é especialmente útil?',
      ['Medir a inteligência cristalizada', 'Medir a inteligência fluida', 'Avaliar personalidade', 'Avaliar memória episódica'], 1,
      'Raven é associado à inteligência fluida.'),
    q('c4-u06-q2', 'Qual instrumento o livro aponta como padrão-ouro para adultos?',
      ['WISC-IV', 'WAIS-III', 'SON-R', 'RAVLT'], 1,
      'O WISC é a versão para crianças.'),
  ],
  'c4-u07': [
    q('c4-u07-q1', 'Qual destes é um registro qualitativo citado no capítulo?',
      ['O QI total', 'Se o paciente reconhece os próprios erros', 'O percentil do índice verbal', 'A idade mental calculada'], 1,
      'Também entram responsividade, respostas emocionais e modo de executar as tarefas.'),
  ],
  'c4-u08': [
    q('c4-u08-q1', 'O que caracteriza a Teoria CHC?',
      ['Uma visão unidimensional da inteligência', 'Uma visão multidimensional, com dez fatores ligados a áreas amplas do funcionamento cognitivo', 'Uma teoria sobre emoções', 'Um teste de personalidade'], 1,
      'Inclui inteligência fluida, cristalizada, memória, velocidade de processamento etc.'),
  ],
  'c4-u09': [
    q('c4-u09-q1', 'Qual índice das escalas Wechsler o capítulo associa à inteligência cristalizada?',
      ['Organização Perceptual', 'Compreensão Verbal', 'Velocidade de Processamento', 'Memória Operacional'], 1,
      'Organização Perceptual liga-se à inteligência fluida.'),
    q('c4-u09-q2', 'Por que o livro manda analisar os índices separadamente?',
      ['Porque o QI total não existe', 'Porque o QI é um construto multidimensional, e o total pode esconder um perfil desigual', 'Porque só os índices são válidos legalmente', 'Porque o total é sempre mais baixo'], 1,
      'Para além do QI total, devem-se analisar os índices.'),
  ],
  'c4-u10': [
    q('c4-u10-q1', 'Qual afirmação o capítulo sustenta sobre o teste de QI na avaliação?',
      ['Basta para identificar a superdotação', 'É essencial, mas é um dos instrumentos e não deve ser aplicado isoladamente', 'É dispensável quando há boa observação', 'Pode ser aplicado por qualquer profissional da saúde'], 1,
      'Seu uso é restrito ao psicólogo, e a observação e o raciocínio clínico são fundamentais.'),
  ],
  'c4-u11': [
    q('c4-u11-q1', 'O que são resultados "ecologicamente válidos", no sentido do capítulo?',
      ['Resultados obtidos em ambiente natural, ao ar livre', 'Resultados com relação clara com o comportamento da pessoa em situações naturais, úteis para recomendações', 'Resultados de testes padronizados internacionalmente', 'Resultados sem interferência dos pais'], 1,
      'A ideia é ligar a avaliação à vida real.'),
    q('c4-u11-q2', 'Além dos testes, o que compõe a avaliação multidimensional?',
      ['Apenas o histórico escolar', 'Entrevistas, questionários e relatórios de outros profissionais, além de funções executivas e personalidade', 'Exames de imagem obrigatórios', 'Apenas a opinião dos pais'], 1,
      'O processo termina com laudo, devolutiva e encaminhamentos.'),
  ],
  'c4-u12': [
    q('c4-u12-q1', 'Segundo o capítulo, a partir de que idade é possível avaliar?',
      ['A partir de 6 anos, com a alfabetização', 'A partir de 2 anos e 6 meses', 'A partir dos 12 anos', 'Somente na idade adulta'], 1,
      'O livro fala em 2 anos e 6 meses a 89 anos.'),
    q('c4-u12-q2', 'Na dupla excepcionalidade, o que o capítulo diz ser necessário ao final?',
      ['Repetir o teste de QI', 'Encaminhar a profissionais da área médica (neurologista ou psiquiatra) para o diagnóstico da outra condição', 'Suspender a avaliação', 'Fazer apenas avaliação escolar'], 1,
      'O psicólogo identifica a superdotação; a outra condição pede avaliação médica.'),
  ],
  'c4-a2': [
    q('c4-a2-q1', 'Qual leitura do laudo é coerente com o bloco?',
      ['QI total na média alta encerra a questão', 'É preciso olhar a diferença entre os índices e as observações qualitativas, e levar as dúvidas à devolutiva', 'Basta repetir o teste até o QI subir', 'O índice baixo de velocidade invalida o laudo'], 1,
      'O total pode esconder um perfil desigual; a parte qualitativa importa.'),
  ],
  'c4-u13': [
    q('c4-u13-q1', 'Na analogia da laranja, o que corresponde à casca?',
      ['O hemisfério esquerdo', 'O córtex', 'O lobo frontal', 'A substância branca'], 1,
      'Córtex vem do latim e significa casca.'),
  ],
  'c4-u14': [
    q('c4-u14-q1', 'O que a ressonância magnética funcional detecta, segundo o capítulo?',
      ['A atividade elétrica dos neurônios', 'O oxigênio no sangue, mostrando as áreas que recebem mais sangue quando trabalham', 'A espessura do crânio', 'O consumo de glicose'], 1,
      'O consumo de glicose foi o que o PET de Haier mediu.'),
  ],
  'c4-u15': [
    q('c4-u15-q1', 'Qual foi o resultado surpreendente do estudo de Haier?',
      ['Quem pontuava mais no Raven usava mais energia cerebral', 'Quem pontuava mais mostrava menor atividade cerebral nas regiões mais ativas durante a tarefa', 'Não houve diferença entre os grupos', 'Só o hemisfério direito se ativou'], 1,
      'Contrariou a expectativa de que mais inteligência exigiria mais energia.'),
  ],
  'c4-u16': [
    q('c4-u16-q1', 'Como o capítulo interpreta o achado de Haier?',
      ['Cérebros inteligentes são preguiçosos', 'Cérebros mais eficientes consomem menos energia em tarefas complexas', 'O teste de Raven não mede inteligência', 'A inteligência fica num ponto único do cérebro'], 1,
      'E a prática torna o cérebro mais eficiente: neuroplasticidade.'),
  ],
  'c4-u17': [
    q('c4-u17-q1', 'O que propõe a teoria P-FIT?',
      ['A inteligência vem do cerebelo', 'A inteligência surge da comunicação eficiente entre córtex parietal e frontal, ligados por feixes de substância branca', 'A inteligência depende só do lobo occipital', 'A inteligência é igual em todos os cérebros'], 1,
      'As "rodovias neurais", como o fascículo arqueado.'),
  ],
  'c4-a3': [
    q('c4-a3-q1', 'Qual resposta aos irmãos é coerente com o bloco?',
      ['"Ele é mais inteligente, aceite"', 'Explicar que cérebros diferem em eficiência e que a prática torna qualquer cérebro mais eficiente, sem transformar a diferença em hierarquia', '"Inteligência não existe, é tudo esforço"', 'Proibir comparações e não falar do assunto'], 1,
      'O bloco traz as duas ideias: eficiência e efeito da prática.'),
  ],
  'c4-u18': [
    q('c4-u18-q1', 'O que a metáfora do matagal ilustra?',
      ['Que o cérebro infantil é desorganizado', 'Que as trilhas mais usadas ficam marcadas e as pouco usadas se apagam, e que o cérebro infantil é mais maleável', 'Que adultos não aprendem', 'Que o cérebro superdotado tem menos conexões'], 1,
      'Maleabilidade maior na infância; mais baixa no adulto, por volta dos 25 anos.'),
  ],
  'c4-u19': [
    q('c4-u19-q1', 'O que o capítulo diz sobre o aprendizado dos adultos?',
      ['Para depois dos 25 anos', 'Continua, mas exige mais foco, concentração, motivação e energia ativa', 'É igual ao das crianças', 'Só ocorre com medicação'], 1,
      'A resposta do livro à pergunta é um "Não!" enfático.'),
  ],
  'c4-u20': [
    q('c4-u20-q1', 'Por que a neuroplasticidade "turbinada" é chamada de faca de dois gumes?',
      ['Porque causa doenças', 'Porque o cérebro conecta rápido e logo precisa de novos estímulos, o que favorece o tédio', 'Porque some na adolescência', 'Porque reduz a memória'], 1,
      'Em ambiente adequado rende muito; em ambiente hostil, se desgasta.'),
    q('c4-u20-q2', 'Na metáfora do carro esportivo, a "autoestrada" representa:',
      ['A escola tradicional', 'Ambientes estimulantes e adaptativos', 'A aceleração escolar obrigatória', 'A competição entre colegas'], 1,
      'O cascalho são ambientes inadequados, onde o carro se danifica.'),
  ],
  'c4-u21': [
    q('c4-u21-q1', 'Segundo as considerações finais, como funções executivas, criatividade, memória e atenção devem ser avaliadas?',
      ['Separadamente, cada uma por um profissional', 'De maneira integrada, para um panorama de potencialidades e vulnerabilidades', 'Só quando houver queixa escolar', 'Apenas por exame de imagem'], 1,
      'É a síntese do capítulo.'),
  ],
  'c4-u22': [
    q('c4-u22-q1', 'Por que superdotados precisam de suporte, segundo o capítulo?',
      ['Porque têm QI instável', 'Porque podem apresentar assincronias no desenvolvimento e precisam de apoio emocional, educacional e social', 'Porque não aprendem sozinhos', 'Porque a lei exige'], 1,
      'Ambientes favoráveis, desafiadores e acolhedores protegem a saúde mental.'),
  ],
  'c4-a4': [
    q('c4-a4-q1', 'O que o bloco sugere para a criança entediada?',
      ['Mais deveres repetitivos, para ocupar o tempo', 'Estímulos novos e desafiadores, num ambiente seguro, atento também às necessidades emocionais', 'Deixar a criança sem atividades até aprender a lidar com o tédio', 'Antecipar o conteúdo do ano seguinte, apenas'], 1,
      'Repetir o mesmo é o cascalho da metáfora.'),
  ],
};
