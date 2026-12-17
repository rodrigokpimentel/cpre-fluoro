// Conteúdo derivado do vídeo "ERCP Fluoroscopy Image Review — Anatomy and Landmarks"
// (Dr. David Diehl, Cook Medical Endoscopy Channel). Imagens: cortesia Dr. David Diehl,
// Geisinger Medical Center, Danville, PA. Narração resumida e traduzida (paráfrase).
// Categorias (cores): esc=duodenoscópio/acessórios, bil=via biliar, ih=intra-hepáticos,
// pan=pâncreas, cis=cístico, cal=cálculo, cir=clipes/cirurgia, alerta=armadilha.
const CATS = {
  esc:   { nome: "Endoscópio / acessório", cor: "#B7C4D1" },
  bil:   { nome: "Via biliar extra-hepática", cor: "#4FC3B5" },
  ih:    { nome: "Intra-hepáticos", cor: "#7FB8FF" },
  pan:   { nome: "Ducto pancreático", cor: "#F0A35E" },
  cis:   { nome: "Ducto cístico", cor: "#C79BF2" },
  cal:   { nome: "Cálculo", cor: "#F26B6B" },
  cir:   { nome: "Clipes / cirurgia prévia", cor: "#E6D36A" },
  alerta:{ nome: "Armadilha", cor: "#FF8FC7" }
};

const CASOS = [
  {
    id: 1, tempo: "0:05–2:04",
    titulo: "Anatomia pancreatobiliar normal",
    subtitulo: "Colangiopancreatografia com opacificação dos dois ductos",
    img: "img/caso1.jpg", w: 596, h: 584,
    resumo: [
      "O duodenoscópio tem cerca de 12 mm de diâmetro e funciona como régua interna para estimar o calibre dos ductos.",
      "Colédoco normal: até ~7 mm com vesícula in situ e até ~10 mm após colecistectomia. Aqui o colédoco é mais fino que o aparelho, portanto de calibre normal.",
      "O cateter está no orifício papilar, sem canulação profunda, mas opacificando o colédoco e o ducto pancreático ao mesmo tempo.",
      "O colédoco tem orientação vertical em direção ao fígado; no topo, a bifurcação dá origem aos sistemas direito e esquerdo a partir do hepático comum.",
      "O ducto pancreático é mais tortuoso. A curva na cabeça é o joelho (genu, termo latino para joelho); o ducto principal segue até a cauda.",
      "Há enchimento sutil de ramos secundários — deve ser evitado: o hiperenchimento do ducto pancreático aumenta o risco de pancreatite pós-CPRE."
    ],
    pontos: [
      { x: 335, y: 228, cat: "esc", nome: "Duodenoscópio (~12 mm)", desc: "Régua interna: compare o diâmetro dos ductos com o do aparelho." },
      { x: 205, y: 268, cat: "bil", nome: "Colédoco", desc: "Orientação vertical; calibre menor que o aparelho → normal." },
      { x: 245, y: 515, cat: "esc", nome: "Cateter no orifício papilar", desc: "Sem canulação profunda; contraste entra nos dois ductos." },
      { x: 160, y: 163, cat: "ih", nome: "Bifurcação hepática", desc: "Separação dos sistemas direito e esquerdo a partir do hepático comum." },
      { x: 72, y: 138, cat: "ih", nome: "Ductos intra-hepáticos", desc: "Ramificação normal, sem dilatação." },
      { x: 300, y: 380, cat: "pan", nome: "Joelho (genu) do ducto pancreático", desc: "Curvatura típica do ducto principal na cabeça do pâncreas." },
      { x: 520, y: 305, cat: "pan", nome: "Ducto pancreático — cauda", desc: "O ducto principal pode ser seguido até a cauda." },
      { x: 288, y: 436, cat: "alerta", nome: "Ramos secundários opacificados", desc: "Evitar hiperenchimento: risco de pancreatite pós-CPRE." }
    ]
  },
  {
    id: 2, tempo: "2:05–3:00",
    titulo: "Colangiograma normal pós-colecistectomia",
    subtitulo: "Clipes, ducto cístico espiralado e “árvore no inverno”",
    img: "img/caso2.jpg", w: 344, h: 593,
    resumo: [
      "Exame normal, exceto pela colecistectomia prévia: os clipes cirúrgicos são visíveis.",
      "O coto do ducto cístico tem aspecto típico, com as válvulas espirais (de Heister), lembrando um rabo de porco (pigtail) — o que confirma que se trata do cístico.",
      "Com bom enchimento, a árvore biliar lembra uma árvore no inverno: os ramos ficam bem visíveis.",
      "O calibre deve afinar progressivamente: maior perto do ducto principal e cada vez menor na periferia. Esse é o colangiograma normal."
    ],
    pontos: [
      { x: 158, y: 352, cat: "cir", nome: "Clipes cirúrgicos", desc: "Marcador de colecistectomia prévia." },
      { x: 208, y: 342, cat: "cis", nome: "Ducto cístico (válvulas espirais)", desc: "Contorno em espiral/pigtail característico do cístico." },
      { x: 182, y: 253, cat: "ih", nome: "Bifurcação hepática", desc: "Confluência dos hepáticos direito e esquerdo." },
      { x: 95, y: 320, cat: "ih", nome: "“Árvore no inverno”", desc: "Ramos intra-hepáticos bem preenchidos e visíveis." },
      { x: 292, y: 177, cat: "ih", nome: "Afilamento progressivo", desc: "O calibre diminui da região central para a periferia — padrão normal." },
      { x: 230, y: 420, cat: "bil", nome: "Colédoco", desc: "Calibre normal." }
    ]
  },
  {
    id: 3, tempo: "3:00–3:33",
    titulo: "Dilatação biliar intra e extra-hepática",
    subtitulo: "Usando o aparelho como régua",
    img: "img/caso3.jpg", w: 608, h: 602,
    resumo: [
      "Novamente o aparelho de 12 mm serve de régua: o colédoco tem calibre muito próximo, talvez ~11 mm — dilatado.",
      "Abaixo, junto à papila, vê-se o balão do cateter extrator de cálculos.",
      "Ao contrário do primeiro caso, os intra-hepáticos estão distendidos: há dilatação biliar intra-hepática além da extra-hepática."
    ],
    pontos: [
      { x: 452, y: 285, cat: "esc", nome: "Duodenoscópio (~12 mm)", desc: "Régua interna para estimar o calibre do colédoco." },
      { x: 335, y: 335, cat: "bil", nome: "Colédoco dilatado (~11 mm)", desc: "Calibre próximo ao do aparelho." },
      { x: 175, y: 200, cat: "ih", nome: "Intra-hepáticos dilatados", desc: "Distensão difusa — compare com o caso 1." },
      { x: 298, y: 250, cat: "ih", nome: "Confluência hepática", desc: "Região hilar com ductos alargados." },
      { x: 385, y: 432, cat: "esc", nome: "Balão do cateter extrator", desc: "Balão de extração de cálculos posicionado distalmente." }
    ]
  },
  {
    id: 4, tempo: "3:33–4:09",
    titulo: "Cálculos como “cubos de gelo” e inserção baixa do cístico",
    subtitulo: "Defeitos de enchimento no colédoco dilatado",
    img: "img/caso4.jpg", w: 374, h: 566,
    resumo: [
      "Dois cálculos flutuam como cubos de gelo dentro do colédoco: o contraste os contorna, mas os cálculos excluem o contraste (defeitos de enchimento).",
      "O colédoco é mais largo que o aparelho — definitivamente dilatado.",
      "Há clipes de colecistectomia prévia.",
      "O ducto cístico pode ser seguido até bem baixo: inserção baixa do cístico."
    ],
    pontos: [
      { x: 178, y: 128, cat: "cal", nome: "Cálculo 1", desc: "Defeito de enchimento contornado por contraste." },
      { x: 186, y: 205, cat: "cal", nome: "Cálculo 2", desc: "Aspecto de “cubo de gelo” flutuando no contraste." },
      { x: 196, y: 285, cat: "bil", nome: "Colédoco dilatado", desc: "Calibre maior que o do aparelho (>12 mm)." },
      { x: 100, y: 195, cat: "cir", nome: "Clipes cirúrgicos", desc: "Colecistectomia prévia." },
      { x: 278, y: 440, cat: "cis", nome: "Inserção baixa do cístico", desc: "O cístico desce paralelo ao colédoco e se insere distalmente." },
      { x: 305, y: 250, cat: "esc", nome: "Duodenoscópio", desc: "Referência de 12 mm." }
    ]
  },
  {
    id: 5, tempo: "4:09–4:52",
    titulo: "Coledocolitíase múltipla (21 cálculos)",
    subtitulo: "Litíase após colecistectomia, cateter e fio-guia",
    img: "img/caso5.jpg", w: 361, h: 576,
    resumo: [
      "Paciente com 21 cálculos, contados durante a extração. O colédoco está muito dilatado, bem maior que o aparelho.",
      "Há clipes: o paciente já havia sido colecistectomizado e, mesmo assim, tinha múltiplos cálculos no colédoco — situação comum (não tantos cálculos, mas litíase pós-colecistectomia não é rara).",
      "Vê-se o cateter e o fio-guia, que sobe e se dirige ao ducto hepático esquerdo."
    ],
    pontos: [
      { x: 215, y: 205, cat: "cal", nome: "Múltiplos cálculos", desc: "Defeitos de enchimento empilhados no colédoco." },
      { x: 175, y: 290, cat: "bil", nome: "Colédoco muito dilatado", desc: "Bem mais largo que o duodenoscópio." },
      { x: 125, y: 240, cat: "cir", nome: "Clipes cirúrgicos", desc: "Litíase coledociana após colecistectomia." },
      { x: 193, y: 391, cat: "esc", nome: "Cateter", desc: "Cateter na papila/colédoco distal." },
      { x: 243, y: 318, cat: "esc", nome: "Fio-guia", desc: "Segue em direção ao ducto hepático esquerdo." },
      { x: 95, y: 350, cat: "esc", nome: "Duodenoscópio", desc: "Referência de 12 mm." }
    ]
  },
  {
    id: 6, tempo: "4:52–5:08",
    titulo: "Cálculo grande no colédoco distal",
    subtitulo: "Antes da opacificação proximal",
    img: "img/caso6.jpg", w: 554, h: 550,
    resumo: [
      "Cálculo grande no colédoco distal, que está dilatado.",
      "O contraste ainda não foi injetado na via biliar proximal, mas o cálculo já é claramente identificável no segmento inferior."
    ],
    pontos: [
      { x: 318, y: 388, cat: "cal", nome: "Cálculo grande distal", desc: "Defeito de enchimento arredondado no colédoco inferior." },
      { x: 272, y: 335, cat: "bil", nome: "Colédoco distal dilatado", desc: "Opacificação parcial; proximal ainda sem contraste." },
      { x: 300, y: 175, cat: "esc", nome: "Duodenoscópio", desc: "Referência de 12 mm." }
    ]
  },
  {
    id: 7, tempo: "5:08–6:04",
    titulo: "Cálculo no ducto cístico e colangiograma de oclusão",
    subtitulo: "Seta amarela: cálculo no cístico; balão com ar não é cálculo",
    img: "img/caso7.jpg", w: 375, h: 594,
    resumo: [
      "Cálculo alojado no ducto cístico (seta amarela) em paciente colecistectomizado.",
      "O cístico tem a anatomia típica, com curvas em espiral (aspecto de mola).",
      "O colédoco não está dilatado — é mais fino que o aparelho —, mas há um cálculo preso acima, no cístico.",
      "O balão extrator foi insuflado: a imagem pode parecer um cálculo, mas é apenas ar dentro do balão.",
      "Injeção com balão insuflado = colangiograma de oclusão: permite bom enchimento da árvore biliar proximal sem que o contraste escape para o duodeno."
    ],
    pontos: [
      { x: 105, y: 157, cat: "cal", nome: "Cálculo no ducto cístico", desc: "Apontado pela seta amarela." },
      { x: 150, y: 235, cat: "cis", nome: "Cístico em espiral", desc: "Curvas típicas, aspecto de mola." },
      { x: 192, y: 190, cat: "bil", nome: "Colédoco não dilatado", desc: "Mais fino que o duodenoscópio." },
      { x: 228, y: 470, cat: "alerta", nome: "Balão de oclusão (ar)", desc: "Ar no balão pode simular cálculo — não confundir." },
      { x: 95, y: 420, cat: "esc", nome: "Duodenoscópio", desc: "Referência de 12 mm." }
    ]
  }
];

const PEROLAS = [
  { cat: "esc", t: "Régua interna de 12 mm", d: "O duodenoscópio mede ~12 mm: compare o calibre do colédoco com o aparelho na mesma imagem." },
  { cat: "bil", t: "Calibre normal do colédoco", d: "Até ~7 mm com vesícula; até ~10 mm após colecistectomia. Maior que o aparelho = definitivamente dilatado." },
  { cat: "ih", t: "Afilamento progressivo", d: "Na árvore normal (“árvore no inverno”) os ramos afinam da região central para a periferia." },
  { cat: "ih", t: "Intra-hepáticos distendidos", d: "Indicam dilatação intra-hepática associada à extra-hepática — compare sempre com o padrão de afilamento normal." },
  { cat: "pan", t: "Joelho (genu) pancreático", d: "A curvatura do ducto principal na cabeça é anatomia típica, não estenose." },
  { cat: "alerta", t: "Não hiperencher o ducto pancreático", d: "Opacificar ramos secundários deve ser evitado: aumenta o risco de pancreatite pós-CPRE." },
  { cat: "cis", t: "Reconhecendo o cístico", d: "Válvulas espirais (de Heister) dão aspecto de pigtail/mola — confirma que o ducto é o cístico." },
  { cat: "cis", t: "Inserção baixa do cístico", d: "O cístico pode correr paralelo ao colédoco e inserir-se distalmente." },
  { cat: "cal", t: "Cálculos = defeitos de enchimento", d: "Contraste contorna o cálculo, que exclui o contraste — como cubos de gelo flutuando." },
  { cat: "cir", t: "Litíase após colecistectomia", d: "Clipes não excluem coledocolitíase: cálculos residuais/recorrentes não são raros." },
  { cat: "alerta", t: "Ar no balão ≠ cálculo", d: "O balão extrator insuflado contém ar e pode simular defeito de enchimento." },
  { cat: "esc", t: "Colangiograma de oclusão", d: "Injetar com o balão insuflado enche bem a árvore proximal sem perda de contraste distal." }
];

// ---- Aula: "HCC 1474-4 ERCP" — G. S. Raju, MD (MD Anderson). Narração transcrita, traduzida e resumida.
const AULA = [
  { id: 1, tempo: "0:00–1:56", titulo: "O que é CPRE", imgs: ["aula/a042","aula/a096"],
    itens: [
      "<b>C</b>olangio<b>P</b>ancreatografia <b>R</b>etrógrada <b>E</b>ndoscópica: avalia a via biliar e o ducto pancreático.",
      "Passo 1: duodenoscópio até a 2ª porção do duodeno. Passo 2: canulação da ampola de Vater. Passo 3: injeção de contraste.",
      "Injeção na via biliar = colangiografia; no ducto pancreático = pancreatografia.",
      "<b>Retrógrada</b> porque o contraste é injetado de baixo para cima; <b>endoscópica</b> porque a injeção é feita pelo endoscópio."
    ] },
  { id: 2, tempo: "1:36–2:40", titulo: "Fluoroscopia e sala de raio-X", imgs: ["aula/a110","aula/a150"],
    itens: [
      "O contraste só é visto sob raio-X (fluoroscopia), acompanhando seu trajeto na via biliar e no ducto pancreático.",
      "Diferente de EDA, colonoscopia ou enteroscopia (sala comum), a CPRE exige controle radiológico — é feita na sala de fluoroscopia.",
      "Toda a equipe precisa se proteger da radiação."
    ] },
  { id: 3, tempo: "2:41–3:24", titulo: "Posicionamento e anestesia", imgs: ["aula/a180"],
    itens: [
      "Na EDA e na colonoscopia o paciente fica em decúbito lateral esquerdo; na maioria das CPREs, em <b>decúbito ventral (prona)</b>.",
      "Por ser mais complexa, a maioria dos endoscopistas prefere <b>anestesia geral com intubação orotraqueal</b>."
    ] },
  { id: 4, tempo: "3:24–4:47", titulo: "Proteção radiológica", imgs: ["aula/a240","aula/a275"],
    itens: [
      "Antes de entrar na sala: <b>avental de chumbo</b>, <b>protetor de tireoide</b>, <b>dosímetro</b> no tórax e, se possível, <b>óculos plumbíferos</b>.",
      "O dosímetro (crachá de radiação) monitora a exposição acumulada.",
      "Após o exame, <b>pendure o avental</b> — não o jogue em cadeira ou mesa: o revestimento de chumbo pode trincar.",
      "Chumbo trincado = sem proteção na próxima CPRE."
    ] },
  { id: 5, tempo: "4:47–6:26", titulo: "O duodenoscópio", imgs: ["aula/a340","aula/a375"],
    itens: [
      "Duas diferenças em relação aos outros endoscópios: <b>visão lateral</b> (lente e luz na lateral, não na ponta) e <b>elevador</b>.",
      "O elevador move o acessório — cateter, balão ou esfincterótomo — para cima ou para baixo.",
      "Um fio de tração leva o elevador da posição baixa para a alta, orientando o acessório para canular a via biliar e o ducto pancreático."
    ] },
  { id: 6, tempo: "6:26–7:03", titulo: "Canulação e injeção", imgs: ["aula/a400","aula/a410","aula/a425"],
    itens: [
      "Aparelho de visão lateral na segunda porção do duodeno, de frente para a papila.",
      "Com auxílio do elevador, canula-se a via biliar; com o fio-guia, obtém-se a canulação profunda.",
      "Injeta-se o contraste e acompanha-se o enchimento da via biliar e do ducto pancreático por fluoroscopia."
    ] },
  { id: 7, tempo: "7:03–7:42", titulo: "Cálculos da via biliar", imgs: ["aula/a445"],
    itens: [
      "No passado, cálculos do colédoco exigiam cirurgia.",
      "Há cerca de 30 anos a CPRE remove os cálculos da via biliar sem necessidade de cirurgia."
    ] },
  { id: 8, tempo: "7:42–8:31", titulo: "Estenoses: diagnóstico e tratamento", imgs: ["aula/a462","aula/a485","aula/a497"],
    itens: [
      "Diante de estenose, o <b>escovado</b> permite estabelecer se a causa é neoplásica — seja hilar, seja pancreática.",
      "A estenose pode ser tratada com <b>prótese</b>, que permite a drenagem da bile para o duodeno."
    ] },
  { id: 9, tempo: "8:31–8:51", titulo: "Fístula biliar", imgs: ["aula/a505","aula/a525"],
    itens: [
      "A CPRE trata fístulas biliares pós-operatórias, sobretudo após colecistectomia (ex.: coto do cístico).",
      "A prótese desvia a bile para o duodeno, dando repouso ao local da fístula, que cicatriza espontaneamente."
    ] },
  { id: 10, tempo: "8:51–10:17", titulo: "Complicações", imgs: ["aula/a600"],
    itens: [
      "<b>Pancreatite</b>: a mais temida; geralmente resolve em poucos dias, raramente grave e potencialmente fatal.",
      "<b>Colangite</b>: risco ao manipular pacientes com estenose.",
      "<b>Perfuração</b>: do duodeno pelo aparelho (anatomia difícil) ou durante a esfincterotomia.",
      "<b>Sangramento</b> e <b>reação à sedação</b>.",
      "Na maior parte dos casos, a CPRE é um procedimento seguro."
    ] },
  { id: 11, tempo: "10:17–12:19", titulo: "Checklist pré-CPRE", imgs: ["aula/a735"], checklist: true,
    itens: [
      "Radiação é perigosa para o feto; alergias podem exigir pré-tratamento; implantes mudam a posição da placa do eletrocautério."
    ] }
];

const CHECKLIST = [
  { id: "gest", t: "Teste de gravidez negativo", d: "Mulher em idade fértil — radiação é perigosa para o feto." },
  { id: "alerg", t: "Alergia a iodo / contraste / drogas", d: "Se houver história, preparar com pré-tratamento (corticoide, anti-histamínico, bloqueador H2)." },
  { id: "lab", t: "Hemograma, TP e TTPa", d: "Risco de sangramento se for realizada esfincterotomia." },
  { id: "impl", t: "Marca-passo / CDI / implantes", d: "Relevante se houver eletrocirurgia; posicionar a placa de retorno longe do implante." }
];

PEROLAS.push(
  { cat: "esc", t: "Duodenoscópio: visão lateral + elevador", d: "O elevador orienta cateter, balão ou esfincterótomo para a papila." },
  { cat: "alerta", t: "Pendure o avental de chumbo", d: "Jogar em cadeira ou mesa pode trincar o chumbo — e anular a proteção." },
  { cat: "alerta", t: "Kit de proteção completo", d: "Avental, protetor de tireoide, óculos plumbíferos e dosímetro antes de entrar na sala." },
  { cat: "cir", t: "Implantes e eletrocautério", d: "Com marca-passo/CDI, afaste a placa de retorno do implante." }
);

const MCQ = [
  { q: "Por que a CPRE é chamada de “retrógrada”?", ops: ["O contraste é injetado de baixo para cima", "O aparelho entra pelo reto", "A imagem é invertida no monitor", "O fio-guia é recolhido ao final"], c: 0, e: "A injeção parte da papila em direção ao fígado/pâncreas — de baixo para cima." },
  { q: "Quais as duas diferenças do duodenoscópio em relação ao gastroscópio?", ops: ["Visão lateral e elevador", "Maior calibre e dois canais", "Ponta rígida e balão", "Luz azul e zoom"], c: 0, e: "Lente/luz na lateral e elevador que orienta os acessórios." },
  { q: "Posição mais usada na CPRE, segundo a aula:", ops: ["Decúbito ventral (prona)", "Decúbito lateral esquerdo", "Decúbito dorsal com cabeceira elevada", "Trendelenburg"], c: 0, e: "Na EDA/colonoscopia usa-se lateral esquerdo; na maioria das CPREs, prona." },
  { q: "Como guardar o avental de chumbo após o exame?", ops: ["Pendurado", "Dobrado em cadeira", "Sobre a mesa de exame", "Enrolado no armário"], c: 0, e: "Pendurar evita trincas no revestimento de chumbo." },
  { q: "Qual a complicação mais temida da CPRE?", ops: ["Pancreatite", "Sangramento", "Reação à sedação", "Perfuração"], c: 0, e: "Geralmente resolve em dias, mas raramente pode ser grave." },
  { q: "Paciente com marca-passo e esfincterotomia planejada: cuidado específico?", ops: ["Placa de retorno longe do implante", "Suspender a CPRE", "Usar só balão, nunca corte", "Dobrar a dose de contraste"], c: 0, e: "Identificar o implante e afastar a placa de eletrocautério." },
  { q: "Em uma estenose biliar suspeita, a CPRE permite diagnóstico por:", ops: ["Escovado da estenose", "Manometria do esfíncter", "Teste de secretina", "Biópsia hepática"], c: 0, e: "O escovado ajuda a estabelecer se a estenose é neoplásica." },
  { q: "Como a prótese trata a fístula biliar pós-colecistectomia?", ops: ["Desvia a bile ao duodeno e o local cicatriza", "Oclui mecanicamente o coto do cístico", "Dilata o colédoco", "Aumenta a pressão biliar"], c: 0, e: "Com a bile drenando para o duodeno, a fístula fecha espontaneamente." }
];

// ---- Masterclass: "ERCP Voices of Experience — Part 4: Biliary Stenting" (Olympus / Endoscopy Now)
// Dr. David Diehl (Geisinger) e Dr. Todd Baron (UNC). Narração transcrita, traduzida e resumida.
const STENT = [
  { id: 101, tempo: "3:18–7:05", titulo: "Fio-guia e arsenal de próteses", imgs: ["stent/s215","stent/s260","stent/s360"],
    itens: [
      "Fio-guia angulado e com torque (ex.: VisiGlide) permite <b>escolher ramos</b> intra-hepáticos — o fio preferido em casos biliares complexos.",
      "Tenha o arsenal completo de plásticas: <b>7 e 10 Fr</b>, <b>retas e duplo pigtail</b>, comprimentos de <b>5, 7, 9, 12 e 15 cm</b>.",
      "Curiosidade: 12 Fr é o maior calibre que passa pelo canal do duodenoscópio terapêutico; 8,5 Fr era o maior no aparelho diagnóstico. Hoje, 8,5 × 7 Fr faz pouca diferença.",
      "Metálicas totalmente recobertas: 8 ou 10 mm. As não recobertas estão em declínio."
    ],
    ouro: "Sem diagnóstico tecidual, prefira recoberta: “malignidade” às vezes vira pancreatite autoimune ou linfoma — e a metálica não recoberta não sai mais." },
  { id: 102, tempo: "7:45–10:40", titulo: "Escolhendo o comprimento", imgs: ["stent/s470","stent/s650"], ferramenta: "comprimento",
    itens: [
      "Estenoses distais: <b>5 ou 7 cm</b> resolvem (ampola e a maioria dos cânceres de pâncreas: 5 cm). Para alcançar o hepático comum: ~9 cm.",
      "Hilo: em geral <b>12–15 cm</b> — vale medir.",
      "Com o aparelho na posição curta, estenose <b>abaixo do cruzamento do aparelho</b> com o colédoco = prótese curta.",
      "Formas de medir: balão dilatador de 4 cm “marchando” pela via; razão com o diâmetro conhecido do aparelho (corrige magnificação); marcadores do balão de oclusão (1 cm entre eles).",
      "Ductos encurtados: CEP (via retraída) e pós-Whipple pedem próteses menores."
    ] },
  { id: 103, tempo: "10:40–15:15", titulo: "Metálicas: encurtamento e precisão", imgs: ["stent/s840"],
    itens: [
      "Próteses <b>trançadas sempre encurtam</b> (até ~40%); as <b>cortadas a laser</b> (ex.: Viabil) não.",
      "Com cintura apertada, a prótese <b>continua encurtando</b> à medida que expande: não corte rente — deixe comprimento suficiente no duodeno.",
      "Prótese empurrada para fora da bainha tende a <b>avançar para longe</b> durante a liberação (movimento + encurtamento somados).",
      "Prótese constrita no cateter e liberada por cordão não se desloca — posicionamento mais preciso.",
      "Furos laterais servem para cruzar o cístico sem ocluí-lo; não há prova de que reduzam colecistite (que parece ligada à invasão tumoral do cístico ou à injeção de contraste na vesícula mal drenada)."
    ] },
  { id: 104, tempo: "15:15–19:57", titulo: "Fístulas biliares", imgs: ["stent/s1000","stent/s1150"],
    itens: [
      "Tipos principais: <b>coto do cístico</b> e <b>ducto de Luschka</b>.",
      "Causa: algo impede a bile de “descer” (cálculo residual, estenose papilar) — a bile vaza proximalmente.",
      "Basta <b>transpor o esfíncter</b>; o comprimento importa pouco. No cístico, idealmente a ponta proximal no hepático comum.",
      "Esfincterotomia isolada é inferior (estudo de Ponsky em cães): é preciso <b>abolir o gradiente de pressão</b> via biliar–duodeno.",
      "A fístula costuma selar em ~3–4 dias. Retirada (Baron): dreno percutâneo zerado → mais 1 semana → retirar a prótese por EDA, sem nova colangiografia, se o colédoco foi limpo.",
      "Lesões maiores, trauma hepático e <b>colecistectomia subtotal</b> (cístico aberto) são mais difíceis e podem exigir múltiplas próteses."
    ] },
  { id: 105, tempo: "20:13–21:00", titulo: "Prótese longa demais", imgs: ["stent/s1230"],
    itens: [
      "Caso: prótese excessivamente longa perfurou o fígado e causou <b>abscesso hepático</b> (drenagem percutânea).",
      "Excesso distal também é risco: se migrar, a ponta pode <b>perfurar a parede oposta do duodeno</b>.",
      "Seja preciso no comprimento — nem sobra acima, nem abaixo."
    ] },
  { id: 106, tempo: "21:00–23:30", titulo: "Estenose maligna distal", imgs: ["stent/s1285","stent/s1300"],
    itens: [
      "“Sinal do duplo ducto” no câncer de pâncreas. Injeção maciça com cateter era a regra antigamente — hoje não.",
      "Alguns tumores crescem mais proximalmente; linfonodos periportais volumosos podem comprimir a via biliar mais acima.",
      "<b>Evite cobrir a saída do cístico</b> quando possível: estude a RM antes e localize o cístico em relação à estenose.",
      "Mais dados sugerem que, no câncer de pâncreas, nem a metálica exige esfincterotomia (glândula atrófica, ducto já obstruído). Próteses de pequeno calibre dispensam esfincterotomia."
    ] },
  { id: 107, tempo: "22:09–25:43", titulo: "Estenoses benignas", imgs: ["stent/s1380","stent/s1430","stent/s1460","stent/s1510"],
    itens: [
      "<b>Pancreatite crônica</b> também causa duplo ducto — o ônus de excluir malignidade é sempre seu.",
      "<b>Anastomótica pós-transplante</b>: dois cotos de cístico denunciam transplante ortotópico. Tratamento com múltiplas plásticas, às vezes prolongado.",
      "<b>Icterícia na 1ª semana pós-colecistectomia</b>: clipes pareciam transeccionar o colédoco, mas o fio passou — provável estenose isquêmica (ramo da artéria cística).",
      "Dilatação + 1 prótese → 2 plásticas → resolução após a 3ª CPRE.",
      "Não desista na primeira injeção: <b>contraste sob pressão com balão de oclusão</b> e insistência com o fio podem abrir caminho."
    ] },
  { id: 108, tempo: "25:43–28:00", titulo: "Estenose indeterminada", imgs: ["stent/s1575","stent/s1615","stent/s1650"],
    itens: [
      "EUS ajuda, mas o <b>hilo é difícil</b> de ver (girar bastante à esquerda a partir do duodeno ajuda).",
      "<b>Colangioscopia</b>: estenose “maligna” era um <b>cálculo</b> — fragmentado com EHL.",
      "Biópsia com pinça padrão guiada ao lado de um <b>fio-guia</b> (técnica de Freeman): difícil por a pinça não ser pré-curvada, mas rende ótimos fragmentos.",
      "Clipes na imagem? Pergunte sempre por colecistectomia prévia."
    ] },
  { id: 109, tempo: "28:00–30:30", titulo: "Colangiopatia por IgG4", imgs: ["stent/s1700","stent/s1740","stent/s1760","stent/s1800"],
    itens: [
      "Homem de 78 anos, icterícia e emagrecimento — câncer até prova em contrário. Bilirrubina 10; CA 19-9 805; IgG4 sérica 284 mg/dL.",
      "Pistas: <b>pâncreas aumentado “em salsicha”</b> na TC; estenoses distal e no hepático comum; <b>parede biliar espessada</b> na EUS.",
      "Biópsia: células IgG4+. Prednisolona 40 mg com redução em 2 meses → melhora clínica, IgG4 284→101, CA 19-9 →85.",
      "CA 19-9 sobe muito com obstrução biliar (até por cálculo): repita após a desobstrução."
    ] },
  { id: 110, tempo: "30:30–34:58", titulo: "Hilo: anatomia e Bismuth", imgs: ["stent/s1850","stent/s1930","stent/s2000"],
    itens: [
      "Pense em <b>três sistemas</b>, não dois: esquerdo, setorial anterior direito e setorial posterior direito. Há variações (ex.: posterior direito drenando no esquerdo).",
      "Bismuth-Corlette: <b>I</b> abaixo da bifurcação (1 prótese); <b>II</b> até a bifurcação (2 próteses); <b>IIIa</b>/<b>IIIb</b> até a próxima divisão à direita/esquerda; <b>IV</b> ambos os lados.",
      "O colédoco distal é fino (obstrução a montante): múltiplas próteses exigem dilatar não só a estenose, mas o ducto.",
      "Encher de contraste todos os sistemas e não drená-los é receita de colangite grave."
    ] },
  { id: 111, tempo: "34:58–43:40", titulo: "Hilo maligno: estratégia", imgs: ["stent/s2270","stent/s2350","stent/s2480","stent/s2495","stent/s2560"],
    itens: [
      "<b>Alto risco de infecção.</b> RM/CPRM primeiro como “GPS”; planeje quais ductos drenar; pode ser só um lado; <b>sempre antibiótico</b>; pense duas vezes antes de metálica.",
      "Coloque o fio no sistema-alvo, suba o cateter e <b>injete só o que vai drenar</b>. Fio que cruza a coluna = esquerdo.",
      "Meta: drenar <b>~50% do fígado viável</b>. Evite o lado atrófico, mesmo que muito dilatado.",
      "<b>Sempre pré-dilatar</b> no hilo (balão de 4–6 mm basta: 6 mm ≈ 18 Fr).",
      "Duas 7 Fr de início e <b>upsizing</b> depois é aceitável. Troca sem perder o fio: canule a prótese, passe o fio, laço aberto por fora do fio, feche sem prender, retire e substitua uma por vez.",
      "Stent-in-stent em Y e metálicas lado a lado são possíveis, mas difíceis de reintervir. Alternativa atual: um lado por EUS e outro transpapilar."
    ],
    ouro: "Truque bilateral: dilate um lado, recue o balão, leve o fio ao outro lado, dilate, deixe o fio, coloque a prótese — e você sabe que consegue voltar." },
  { id: 112, tempo: "43:39–47:30", titulo: "Colangite esclerosante primária", imgs: ["stent/s2650","stent/s2700"],
    itens: [
      "Múltiplas estenoses intra e extra-hepáticas (dilatado–estreito–dilatado).",
      "Estenose dominante: risco de <b>colangiocarcinoma</b> — sempre amostrar.",
      "Obtenha colangiograma intra-hepático suficiente para responder à pergunta diagnóstica, sem hiperinjetar.",
      "Dominante extra-hepática com icterícia: dilatação isolada não basta para a maioria — <b>dilatar e colocar prótese</b>.",
      "Esfincterotomia: na prática terapêutica, em geral sim (próteses calibrosas, procedimentos repetidos)."
    ] },
  { id: 113, tempo: "47:30–50:10", titulo: "Drenagem transpapilar da vesícula", imgs: ["stent/s2880"],
    itens: [
      "Colecistite aguda sem condição cirúrgica: fio com torque para vencer as <b>válvulas de Heister</b>; deixar duplo pigtail na vesícula.",
      "Preferir transpapilar a transmural em: <b>candidato a transplante</b>, vesícula contraída/distante, ascite volumosa.",
      "Plaquetopenia grave: canulação e prótese de pequeno calibre <b>sem esfincterotomia</b>.",
      "Seguimento: deixar e reintervir se obstruir; opção de duas próteses de 5 Fr lado a lado (série da Mayo)."
    ] },
  { id: 114, tempo: "50:10–59:00", titulo: "Pigtail × reta e perguntas", imgs: ["stent/s260"],
    itens: [
      "Duplo pigtail funciona como <b>espaçador</b> (ex.: cálculos residuais): a bile drena ao redor, não tanto por dentro. Para drenagem, prefira a <b>reta</b>; 10 Fr migra pouco.",
      "Metálica não recoberta supra-papilar no hilo: funciona, mas a ponta distal <b>não deve terminar a menos de ~2 cm da papila</b>.",
      "Oclusão precoce (&lt;3 meses) de metálica recoberta por lama: considerar duplo pigtail por dentro, ou trocar por não recoberta se houver diagnóstico de câncer.",
      "Calibre: “grande” = 10 Fr (11,5/12 Fr em desuso); “pequeno” = 7 e 8,5 Fr. Dilatação hilar: 4–6 mm."
    ] }
];

const COMPRIMENTO = {
  locais: ["Distal", "Médio colédoco", "Hilar"],
  tipos: ["Plástica", "Metálica sem encurtamento", "Metálica com encurtamento"],
  tab: [
    ["5 ou 7 cm", "6 cm (evitar 4 cm)", "6 cm (evitar 4 cm)"],
    ["7 ou 9 cm", "8 cm", "6 cm (cuidado com 8 cm!)"],
    ["12 ou 15 cm (medir antes)", "10 cm, ou posicionamento intraductal", "8 ou 10 cm"]
  ]
};

PEROLAS.push(
  { cat: "esc", t: "Comprimento: distal 5–7, hilo 12–15", d: "Plásticas: distal 5 ou 7 cm; médio 7 ou 9; hilo 12 ou 15 cm (medir)." },
  { cat: "alerta", t: "Metálica trançada encurta", d: "Até ~40%, e continua encurtando ao expandir: não corte rente no duodeno." },
  { cat: "alerta", t: "Prótese longa demais", d: "Pode perfurar o fígado (abscesso) ou a parede oposta do duodeno." },
  { cat: "cis", t: "Fístula: anule o gradiente", d: "Transpor o esfíncter com prótese é superior à esfincterotomia isolada." },
  { cat: "ih", t: "Hilo: 3 sistemas e 50%", d: "Esquerdo, anterior e posterior direitos; drene ~50% do fígado viável e evite o lado atrófico." },
  { cat: "alerta", t: "Injete só o que vai drenar", d: "Contraste não drenado no hilo = colangite. CPRM antes, antibiótico sempre." },
  { cat: "cal", t: "Indeterminada pode ser cálculo", d: "Colangioscopia pode revelar cálculo mimetizando neoplasia." },
  { cat: "pan", t: "IgG4: pâncreas em salsicha", d: "Pista de pancreatite autoimune em estenose biliar; CA 19-9 elevado pode ser só obstrução." }
);

MCQ.push(
  { q: "Comprimento usual de prótese plástica para estenose maligna distal:", ops: ["5 ou 7 cm", "12 ou 15 cm", "3 cm", "20 cm"], c: 0, e: "Distal: 5 ou 7 cm; hilo: 12 ou 15 cm." },
  { q: "Qual tipo de prótese metálica praticamente não encurta?", ops: ["Cortada a laser", "Trançada", "Tecida (woven)", "Todas encurtam igualmente"], c: 0, e: "Trançadas/tecidas encurtam (até ~40%); as cortadas a laser não." },
  { q: "Por que a prótese funciona melhor que a esfincterotomia isolada na fístula biliar?", ops: ["Abole o gradiente de pressão via biliar–duodeno", "Oclui o coto do cístico", "Aumenta o fluxo para a vesícula", "Dilata o ducto de Luschka"], c: 0, e: "O fechamento depende de a bile seguir preferencialmente para o duodeno." },
  { q: "Estenose hilar maligna: qual conduta é correta?", ops: ["Injetar apenas o sistema que será drenado", "Opacificar todos os sistemas antes de decidir", "Drenar preferencialmente o lobo atrófico", "Evitar antibiótico profilático"], c: 0, e: "Contraste em sistema não drenado causa colangite; drene ~50% do fígado viável." },
  { q: "Bismuth II: quantas próteses, em geral, para drenagem adequada?", ops: ["Duas", "Uma", "Nenhuma — só dilatação", "Quatro"], c: 0, e: "Mnemônico: Bismuth I = 1 prótese; Bismuth II = 2." },
  { q: "Balão de 6 mm corresponde aproximadamente a:", ops: ["18 Fr", "6 Fr", "10 Fr", "30 Fr"], c: 0, e: "Fr ≈ mm × 3; 6 mm ≈ 18 Fr, suficiente para prótese de 10 Fr." }
);

// ---- Masterclass 2: "ERCP Voices of Experience — Part 2: Biliary Stone Management" (Olympus / Endoscopy Now)
// Dr. David Diehl (Geisinger) e Dra. Jennifer Phan (Hoag). Narração transcrita, traduzida e resumida.
const CALC = [
  { id: 201, tempo: "3:05–3:47", titulo: "CO₂ sempre", imgs: ["calc/c185","calc/c210"],
    itens: [
      "Use <b>sempre insuflação com CO₂</b> na CPRE.",
      "Caso: esqueceram de desligar o ar ambiente → dor abdominal na recuperação, suspeita de perfuração, e a radiografia mostra o delgado repleto de gás."
    ] },
  { id: 202, tempo: "3:47–7:40", titulo: "Predição de coledocolitíase", imgs: ["calc/c300"],
    itens: [
      "Estratificação ASGE 2019: <b>alto risco</b> (cálculo no colédoco na imagem, colangite ou bilirrubina &gt;4 + colédoco dilatado) → CPRE; <b>intermediário</b> (enzimas alteradas, &gt;55 anos ou colédoco dilatado) → EUS, CPRM ou colangiografia intraoperatória; <b>baixo</b> → colecistectomia.",
      "CPRE diagnóstica ficou no passado: estratifique com CPRM ou EUS.",
      "CPRM negativa com suspeita alta: limiar baixo para <b>EUS</b> — a CPRM perde cálculos pequenos (espessura dos cortes, biotipo, leitura).",
      "Olhe a <b>fosfatase alcalina</b>, não só a bilirrubina: cálculo em “válvula de bola” eleva a FA com bilirrubina pouco alterada.",
      "Colangiografia intraoperatória equívoca após colecistectomia: <b>EUS como desempate</b>."
    ] },
  { id: 203, tempo: "7:40–12:40", titulo: "Esfincteroplastia com balão", imgs: ["calc/c470","calc/c550"],
    itens: [
      "Escolha o balão pelo <b>calibre do colédoco</b> (ducto de 8 mm → balão de 8 mm; ducto de 15 mm → até 15 mm). Menor usado pelo Diehl: 8 mm.",
      "<b>EPLBD</b> (dilatação papilar com balão grande): ≥12 mm; muito segura quando bem indicada.",
      "Indicações: cálculos múltiplos ou grandes, estenose biliar distal, esfincterotomia completa impossível (ex.: divertículo) e coagulopatia ou anticoagulação.",
      "<b>Nunca dilate sem esfincterotomia prévia</b>, nem que parcial — risco de pancreatite.",
      "Técnica (Phan): aparelho reto com o balão inteiro alinhado; empurre os cálculos para cima antes de insuflar; o sucesso exige <b>desaparecer a cintura</b>. Risco de perfuração retroperitoneal: saiba parar.",
      "O maior risco é escolher balão maior que o ducto. Cálculo maior que o ducto: há dados contra a dilatação (Phan); Diehl ainda faria, com balão menor."
    ] },
  { id: 204, tempo: "11:00–17:00", titulo: "Tempo de insuflação e contraste", imgs: ["calc/c690"],
    itens: [
      "Metanálise (Surgical Endoscopy): <b>tempo ótimo de insuflação = 3 minutos</b> — mais eficaz e com baixo risco de pancreatite.",
      "Não é tempo fixo: cálculos múltiplos ou grandes podem exigir mais tempo; caso do Diehl precisou de 7 minutos até a cintura sumir.",
      "No balão: <b>2–3 mL de contraste</b> e o restante água. Assim se vê a cintura e a posição, e o balão desinsufla. Contraste puro dificulta a desinsuflação.",
      "Na colangiografia, Diehl usa <b>contraste integral</b>: meia concentração é herança da era diagnóstica — e no ducto pancreático você quer saber na hora."
    ] },
  { id: 205, tempo: "16:51–18:20", titulo: "Estenose distal sutil", imgs: ["calc/c1030"],
    itens: [
      "“Não sai o cálculo, o balão estoura”: muitas vezes há uma <b>estenose curta e sutil do colédoco distal</b>, causada pelo próprio cálculo.",
      "A esfincteroplastia trata também essa estenose — é o primeiro passo quando o balão não passa ou estoura.",
      "Procure com um colangiograma que mostre o segmento distal. Às vezes é preciso remodelar com próteses antes de limpar o ducto."
    ] },
  { id: 206, tempo: "18:20–20:20", titulo: "Esfincterótomo com balão dilatador", imgs: ["calc/c1110","calc/c1170","calc/c1210"],
    itens: [
      "Dispositivo combinado (StoneMaster V): esfincterótomo + balão, em <b>8–10–12 mm</b> e <b>12–15–18 mm</b>.",
      "Ideal para <b>ducto grande com cálculos e papila nativa</b>: canula, corta e dilata sem trocar acessório.",
      "Alternativa: balão multiestágio sobre fio (exige fio longo, mais trabalhoso).",
      "Pelo balão vê-se o ponto de maior pressão (branco) e a abertura da cintura."
    ] },
  { id: 207, tempo: "21:25–23:00", titulo: "Antiagregados e coagulopatia", imgs: ["calc/c1260"],
    itens: [
      "Clopidogrel após stent coronariano recente, ou cirrose com RNI &gt;2: <b>papilotomia mínima intencional + dilatação com balão</b> — o sangramento é baixo.",
      "Phan: se não dá para suspender e são cálculos múltiplos e grandes, <b>prótese</b> para ganhar tempo é uma escolha válida; cálculo único pequeno → dilata e retira.",
      "Paciente de 100 anos com PTI: esfincterotomia conservadora + dilatação, buscando limpar tudo na primeira CPRE."
    ] },
  { id: 208, tempo: "22:58–24:50", titulo: "Balões × cestas", imgs: ["calc/c1420"],
    itens: [
      "Nos EUA, predominam balões; cestas assustam por impactação. No Japão, o contrário.",
      "Uso da cesta <b>Flower</b> (4 → 8 fios): confirmar ducto limpo ou varrer microcálculos, até aberta, em movimentos de vaivém.",
      "Fora isso, se precisar de cesta, use uma <b>compatível com litotripsia</b>."
    ] },
  { id: 209, tempo: "24:53–28:03", titulo: "Cálculos grandes e litotripsia mecânica", imgs: ["calc/c1530","calc/c1650"],
    itens: [
      "Diehl: cálculo grande que não sai mesmo após esfincteroplastia → <b>litotripsia mecânica</b> primeiro (eficiente; EHL “lasca” devagar e consome sondas).",
      "Phan: varredura + esfincteroplastia e, depois, colangioscopia com <b>laser</b>. Ambas as escolhas são válidas.",
      "Litotriptor pelo canal: versão sobre fio e com ponta romba (canula fechado). Ou quebra o cálculo, ou um fio solta — não impacta. Tenha os dois tipos."
    ] },
  { id: 210, tempo: "28:03–34:07", titulo: "Cesta presa: litotripsia de emergência", imgs: ["calc/c1720","calc/c1900"],
    itens: [
      "Tenha <b>sempre</b> a manopla e o cabo de litotripsia de emergência (reutilizáveis) na unidade — já faltaram porque alguém os descartou como descartáveis.",
      "Passos: corte a manopla da cesta, retire o duodenoscópio, passe a bainha metálica sobre os fios até a cesta sob fluoroscopia, acople os fios à manopla, gire até o cálculo quebrar e varra os fragmentos.",
      "Antes disso: empurre a cesta para cima, reabra e sacuda para soltar.",
      "Outras saídas: colangioscopia com EHL sobre o cálculo; converter em dreno nasobiliar e repetir no dia seguinte (o cálculo pode soltar com menos edema). É aceitável parar e voltar."
    ] },
  { id: 211, tempo: "34:07–37:50", titulo: "Deixar prótese ou não?", imgs: ["calc/c2150"],
    itens: [
      "Deixe prótese se: <b>cálculos residuais</b> (nova CPRE), <b>edema importante do óstio</b>, <b>atraso da colecistectomia</b> — ou qualquer dúvida sobre drenagem.",
      "Vesícula com cálculos ou lama e cirurgia distante: Phan deixa prótese; com vesícula limpa e cirurgia em 1–2 semanas, pode-se não deixar.",
      "Reta × pigtail: a bile drena <b>ao redor</b> (efeito pavio); estudo mostrou retas tão boas quanto pigtail, e são mais fáceis. Pigtail 7 Fr é mais fácil que 10 Fr.",
      "Prótese reta longa demais pode lesar a parede duodenal oposta — em geral sem perfuração, e um clipe resolve."
    ] },
  { id: 212, tempo: "37:50–40:43", titulo: "Drenagem transpapilar da vesícula", imgs: ["calc/c2285","calc/c2350"],
    itens: [
      "Colecistite + coledocolitíase sem condição cirúrgica: LAMS na vesícula ou prótese transpapilar.",
      "Fio angulado com torque para vencer as <b>válvulas de Heister</b>.",
      "Se o fio não passa do colo: pigtail no colo mesmo. Opções: dilatadores tipo Soehendra; o menor balão (4 mm) costuma ser maior que o cístico. Pigtail 7 Fr."
    ] },
  { id: 213, tempo: "40:43–42:45", titulo: "Hepatolitíase", imgs: ["calc/c2480"],
    itens: [
      "Colangite piogênica recorrente: estenoses dos hepáticos direito e esquerdo por inflamação (frequentemente parasitária), com cálculos intra-hepáticos que migram ao colédoco.",
      "Cálculos <b>moles</b>: EHL só gera lama. Prefira próteses temporárias (inclusive pigtail) para amolecer e reduzir, e varra com cesta Flower."
    ] },
  { id: 214, tempo: "42:45–44:09", titulo: "Síndrome de Mirizzi", imgs: ["calc/c2600"],
    itens: [
      "Obstrução biliar por cálculo na <b>vesícula ou cístico</b>, não no colédoco.",
      "<b>McSherry 1</b>: compressão extrínseca → prótese e colecistectomia.",
      "<b>McSherry 2</b>: fístula colecistobiliar → cirurgia muito mais complexa.",
      "Colangiograma de boa qualidade (contraste integral) é essencial: há septos e fístula — fácil se perder ao fragmentar."
    ] },
  { id: 215, tempo: "44:09–45:25", titulo: "Cisto de colédoco", imgs: ["calc/c2690"],
    itens: [
      "Colédoco enormemente dilatado com intra-hepáticos quase normais.",
      "Causa obstrução, colangite, estase e cálculos — e <b>aumenta o risco de malignidade biliar</b>.",
      "Tratamento é <b>ressecção cirúrgica</b> (cirurgião hepatobiliar), não prótese ou derivação."
    ] },
  { id: 216, tempo: "45:25–46:16", titulo: "Muitos cálculos: varra de baixo para cima", imgs: ["calc/c2745","calc/c2775"],
    itens: [
      "Não insufle o balão acima de todos e puxe: você <b>compacta os cálculos</b>.",
      "Insufle bem distal, varra; suba ~2 cm, insufle, varra — e vá subindo.",
      "Após esfincteroplastia, a limpeza costuma ser possível na mesma sessão."
    ] },
  { id: 217, tempo: "46:16–55:48", titulo: "Perguntas da plateia", imgs: ["calc/c300"],
    itens: [
      "Cálculo visto na EUS e não na CPRE: provavelmente <b>passou</b> durante a canulação ou a primeira injeção.",
      "“Lama” na EUS (ecos sem sombra): evite CPRE. Diehl: <b>≥5 mm</b> → CPRE. Phan: hiperecoico com sombra → CPRE, mesmo ~3 mm. Regra: se leva mais de 30 s para decidir se é cálculo, provavelmente não é.",
      "Coledocolitíase incidental sem icterícia ou alteração laboratorial: &lt;5 mm pode passar sozinho; maiores → CPRE.",
      "Prótese pancreática profilática: Freeman usava <b>4 Fr × 11 cm</b>; muitos usam 5 Fr curtas (3–5 cm), que caem sozinhas — o risco de pancreatite concentra-se nos primeiros dias.",
      "Próteses biodegradáveis seriam úteis, mas não devem chegar aos EUA tão cedo."
    ] }
];

PEROLAS.push(
  { cat: "alerta", t: "CO₂ sempre", d: "Ar ambiente na CPRE distende o delgado e simula perfuração." },
  { cat: "bil", t: "Olhe a fosfatase alcalina", d: "Cálculo em válvula de bola eleva a FA com bilirrubina pouco alterada." },
  { cat: "alerta", t: "Dilatar só após esfincterotomia", d: "Esfincteroplastia sem esfincterotomia prévia aumenta o risco de pancreatite." },
  { cat: "esc", t: "Esfincteroplastia: 3 minutos", d: "Balão do calibre do ducto, 2–3 mL de contraste, até sumir a cintura." },
  { cat: "cal", t: "Balão estoura? Estenose distal sutil", d: "A esfincteroplastia trata a estenose curta causada pelo cálculo." },
  { cat: "alerta", t: "Manopla de emergência na unidade", d: "Sem ela, não use cesta: é o resgate da cesta impactada." },
  { cat: "cal", t: "Varra de baixo para cima", d: "Balão insuflado acima de tudo compacta os cálculos." },
  { cat: "bil", t: "Cisto de colédoco = cirurgia", d: "Risco de malignidade: ressecção, não prótese." }
);

MCQ.push(
  { q: "Segundo a metanálise citada, o tempo ótimo de insuflação na esfincteroplastia com balão é:", ops: ["3 minutos", "30 segundos", "10 minutos", "1 minuto sempre"], c: 0, e: "Três minutos: mais eficaz e com baixo risco de pancreatite (casos individuais podem exigir mais tempo)." },
  { q: "Qual é a regra para dilatar a papila com balão?", ops: ["Fazer esfincterotomia prévia, ainda que parcial", "Dilatar antes de qualquer corte", "Usar balão 4 mm maior que o ducto", "Evitar contraste no balão"], c: 0, e: "Sem esfincterotomia prévia, aumenta o risco de pancreatite." },
  { q: "O balão extrator estoura repetidamente e o cálculo não sai. Primeira hipótese do Diehl:", ops: ["Estenose distal sutil do colédoco", "Balão defeituoso", "Cálculo intra-hepático", "Divertículo duodenal"], c: 0, e: "A estenose curta causada pelo cálculo é tratada com esfincteroplastia." },
  { q: "Paciente com muitos cálculos no colédoco. Como varrer com balão?", ops: ["De baixo para cima, em etapas", "Insuflar acima de todos e puxar de uma vez", "Só com cesta Dormia", "Sem esfincterotomia"], c: 0, e: "Insuflar acima de tudo compacta os cálculos; vá subindo 2 cm por vez." },
  { q: "Síndrome de Mirizzi McSherry 2 corresponde a:", ops: ["Fístula colecistobiliar", "Compressão extrínseca sem fístula", "Cálculo intra-hepático", "Estenose da papila"], c: 0, e: "McSherry 1 = compressão; McSherry 2 = fístula, cirurgia mais complexa." },
  { q: "Cisto de colédoco: conduta recomendada?", ops: ["Ressecção cirúrgica", "Prótese plástica definitiva", "Esfincterotomia e observação", "Derivação biliodigestiva sem ressecção"], c: 0, e: "Há risco aumentado de malignidade biliar: precisa ser ressecado." }
);

// ---- Masterclass 3: "ERCP Voices of Experience — Part 3: Pancreatic Endotherapy" (Olympus / Endoscopy Now)
// Dr. David Diehl (Geisinger) e Dr. James Buxbaum (USC). Narração transcrita, traduzida e resumida.
const PANC = [
  { id: 301, tempo: "2:59–4:56", titulo: "Quem deve fazer terapia pancreática", imgs: ["panc/p200"],
    itens: [
      "O pâncreas é a “víbora do abdome”: pacientes adoecem com frequência após a terapia.",
      "Mínimo: <b>alto volume e treinamento avançado</b> em CPRE, e <b>equipe multidisciplinar</b> — cirurgião habituado ao pâncreas e radiologia intervencionista forte.",
      "É preciso interesse e “estômago”: trabalhar no ducto pancreático é como trabalhar sem rede; a única rede é a prótese pancreática."
    ] },
  { id: 302, tempo: "4:56–7:34", titulo: "Arsenal", imgs: ["panc/p300"],
    itens: [
      "Fio angulado hidrofílico com corpo manuseável (VisiGlide); o VisiGlide 2 tem ponta mais flexível, útil no pâncreas. Fios totalmente hidrofílicos exigem equipe muito treinada (precisam ficar sempre molhados).",
      "Dilatadores de passagem (~6–10 Fr) e balões — no pâncreas, raramente <b>mais que 4–6 mm</b>.",
      "Dilatador “em parafuso” para estenoses muito apertadas (cap. 14).",
      "Esfincterótomo de ponta bem afilada para canular; variedade de próteses pancreáticas."
    ] },
  { id: 303, tempo: "7:34–11:20", titulo: "Como injetar o ducto pancreático", imgs: ["panc/p450","panc/p650"],
    itens: [
      "<b>Contraste integral</b> e injeção cuidadosa, <b>só com a fluoroscopia ligada</b> — o técnico não deve injetar “às cegas”. Diehl frequentemente injeta ele mesmo.",
      "Quanto mais se enche (cabeça → joelho → corpo → cauda), <b>maior o risco de pancreatite</b> (estudos japoneses). Injete só o necessário.",
      "<b>Acinarização</b> (parênquima “tingido”, ramos terciários) associa-se a pancreatite pós-CPRE.",
      "Eixos de canulação: biliar ~11 h, mais para cima; pancreático ~1 h, mais perpendicular. No divisum, a papila menor se aborda como a biliar (~11 h)."
    ] },
  { id: 304, tempo: "11:20–12:30", titulo: "Alça em ansa", imgs: ["panc/p720"],
    itens: [
      "Variante anatômica em que o ducto faz uma volta (ansa).",
      "Fios muito escorregadios entram facilmente em <b>ramos laterais</b>: se perceber cedo e não insistir, em geral não há problema.",
      "Gire o fio angulado e mude levemente o ângulo para formar um <b>“joelho” (knuckle)</b>, que contorna as curvas com segurança. A ansa às vezes se retifica com o fio ou a prótese."
    ] },
  { id: 305, tempo: "12:32–15:52", titulo: "Indicações: o que a evidência mudou", imgs: ["panc/p790"],
    itens: [
      "Melhor indicação: <b>pancreatite aguda recorrente</b> com <b>estenose do ducto principal</b> (ex.: no joelho) em pancreatite crônica.",
      "<b>Disfunção do esfíncter de Oddi tipo III</b>: o EPISOD não mostrou benefício de CPRE, manometria ou terapia.",
      "<b>Divisum com pancreatite recorrente</b>: o SHARP (Coté, Yadav) não mostrou benefício convincente da papilotomia menor.",
      "Pancreatite biliar: CPRE precoce não ajuda sem colangite; faça depois se houver cálculo no colédoco.",
      "Manometria do esfíncter praticamente desapareceu (pancreatite em 30–40%). O tipo I (estenose papilar: enzimas altas + ducto dilatado) ainda é entidade real."
    ] },
  { id: 306, tempo: "15:52–20:09", titulo: "Fio-guia: quem controla?", imgs: ["panc/p1000"],
    itens: [
      "Fio angulado com <b>torque 1:1</b> como fio inicial — raramente o reto.",
      "Estenose ou cálculo: às vezes é preciso ser agressivo (“tudo ou nada”) — passou o fio, põe prótese e tudo vai bem; se não passar, pode ser um caso longo e com complicação.",
      "Estudo de Buxbaum (~252 pacientes): <b>fio controlado pelo assistente</b> teve <b>mais eventos adversos</b>, sobretudo pancreatite — o endoscopista perde o tato.",
      "Fellows devem aprender a controlar o próprio fio: nem sempre haverá assistente experiente."
    ] },
  { id: 307, tempo: "20:09–22:58", titulo: "Ramo lateral: perfuração e como evitar", imgs: ["panc/p1230","panc/p1330"],
    itens: [
      "Caso: técnica de duplo fio, sem contraste no ducto pancreático; o fio fez uma curva estranha → dor e <b>coleção retropancreática com ar</b> por perfuração de ramo lateral.",
      "Lição: <b>não tenha medo de injetar um pouco de contraste</b> no pâncreas quando houver dúvida sobre o trajeto.",
      "Ducto em zigue-zague: com torque, rotação e knuckle, o fio passa o joelho e retifica o ducto. Fio bem posicionado + prótese = risco baixo de pancreatite."
    ] },
  { id: 308, tempo: "22:58–27:24", titulo: "Próteses pancreáticas: indicação e escolha", imgs: ["panc/p1420","panc/p1550"],
    itens: [
      "Indicações: <b>profilaxia de pancreatite pós-CPRE</b>, <b>fístulas</b> pancreáticas, pancreatite crônica com <b>estenoses e cálculos</b>, pseudocisto transpapilar.",
      "Profilaxia: <b>sem flange interna</b>, para cair sozinha. Para fístula ou estenose: com flanges ou pigtail. Prótese com duplo flange evita migração para dentro e para fora.",
      "Diehl (escola Freeman): <b>4 Fr × 11 cm</b>, sem flange interna, ultrapassando o joelho — curta demais pode cair cedo.",
      "Buxbaum: 5 Fr, 9–12 cm, com flange; prefere retirar por EDA a arriscar pancreatite.",
      "Metanálise (diretriz ASGE): com prótese, nenhuma pancreatite grave; sem prótese, ~1%."
    ],
    ouro: "Buxbaum já viu pancreatite moderada a grave, com inflamação em corpo e cauda, após prótese curta — argumento para próteses longas no paciente de alto risco." },
  { id: 309, tempo: "27:25–30:17", titulo: "Indometacina retal (e prótese)", imgs: ["panc/p1665","panc/p1760"],
    itens: [
      "ASGE e ESGE: AINE retal para <b>praticamente todos</b> (risco médio e alto), não só alto risco.",
      "Ressalva: os ensaios incluíram principalmente papila nativa; em troca de prótese o benefício é incerto (estudo de Gardner).",
      "O preço da indometacina supositório disparou; alguns centros usam <b>diclofenaco retal manipulado</b> (~5% do custo).",
      "Ensaio SVI (Elmunzer, Lancet): <b>prótese pancreática + indometacina</b> foi superior à indometacina isolada. Em caso difícil, use os dois."
    ] },
  { id: 310, tempo: "30:17–30:54", titulo: "Secretina para achar a papila menor", imgs: ["panc/p1825"],
    itens: [
      "Divisum com papila menor invisível: uma dose de <b>secretina</b> faz o suco pancreático brotar de um orifício antes imperceptível.",
      "Laboratório de terapia pancreática completo precisa ter secretina disponível."
    ] },
  { id: 311, tempo: "30:54–34:33", titulo: "Esfincterotomia pancreática", imgs: ["panc/p1900","panc/p2020"],
    itens: [
      "<b>Cortes curtos</b>: o segmento intraduodenal é curto — cortar demais atinge o retroperitônio.",
      "Freeman: needle-knife sobre prótese pancreática, com poucos toques. Direção ~12–1 h.",
      "Arqueie o esfincterótomo e puxe: se houver resistência, corte um pouco mais.",
      "Após esfincterotomia biliar, dá para ver o <b>septo</b> e cortá-lo 1–2 mm.",
      "<b>Deixe sempre prótese pancreática</b> depois. Use a mesma corrente da biliar (corte puro → sangramento → mais intervenção e pancreatite).",
      "Esfincteroplastia com balão do lado pancreático: Diehl evita (pancreatite)."
    ] },
  { id: 312, tempo: "34:33–40:09", titulo: "Pâncreas divisum", imgs: ["panc/p2110","panc/p2200"],
    itens: [
      "Canulação da papila menor costuma exigir <b>posição longa</b> do aparelho. Ela fica <b>acima e à direita</b> da maior.",
      "Divisum incompleto: há uma conexão diminuta entre os sistemas ventral e dorsal — não tente passar fio por ela.",
      "Papilotomia menor: fio reto “disparado” no ângulo certo; se muito apertado, needle-knife sobre o fio; corte por tato, menos que na biliar.",
      "SHARP: papilotomia menor não reduziu pancreatite aguda recorrente de forma convincente — pode haver subgrupos que se beneficiam.",
      "Divisum está em ~9% da população; mutações (ex.: SPINK1) são mais comuns e podem ser a causa real. Divisum + dor funcional = provavelmente não relacionado."
    ] },
  { id: 313, tempo: "40:09–42:53", titulo: "Fístulas e pseudocistos", imgs: ["panc/p2430","panc/p2490","panc/p2530"],
    itens: [
      "Causas: pancreatite grave (ruptura ou desconexão), trauma (até um chute no futebol), cirurgia.",
      "Fístulas no corpo, que a prótese consegue <b>transpor</b>, respondem melhor que as da cauda. Cola e molas são opções em casos difíceis.",
      "Pseudocisto comunicante com ramo lateral pode resolver com <b>prótese transpapilar</b> — a abordagem está voltando a ser estudada.",
      "<b>Fístula pancreaticopleural</b> (prova!): derrame pleural com amilase muito elevada (&gt;10.000)."
    ] },
  { id: 314, tempo: "42:53–47:11", titulo: "Pancreatite crônica dolorosa e estenoses", imgs: ["panc/p2600","panc/p2700","panc/p2780"],
    itens: [
      "Estenose do ducto principal: dilatação com balão de 4 mm + prótese. Um subgrupo melhora com <b>trocas periódicas</b> — queda de idas ao pronto-socorro e de internações.",
      "Estenose pancreática <b>não remodela</b> como a biliar: metálica recoberta por meses e a estenose voltou em 1 ano. O parênquima fibrótico e calcificado comprime o ducto por fora.",
      "<b>Dilatador em parafuso</b> (Soehendra, criado como extrator de prótese): quando nem o balão de 4 mm passa, ele “perfura” a estenose girando — com o fio seguramente no ducto principal.",
      "Não perca o fio: pode ser impossível recuperá-lo."
    ] },
  { id: 315, tempo: "48:26–51:06", titulo: "Cálculos pancreáticos", imgs: ["panc/p2930","panc/p3000"],
    itens: [
      "Diferentes dos biliares: <b>espiculados, encravados</b>, parcialmente em ramos laterais.",
      "Opções: <b>ESWL</b> e <b>pancreatoscopia</b> com laser ou EHL (exige ducto distal largo para o aparelho fino). Buxbaum prefere EHL para cálculos pancreáticos duros.",
      "ESWL de urologista calibrada para rim pode dar pulsos insuficientes: construa parceria com um urologista experiente.",
      "Fluxo prático: ESWL num dia, CPRE no seguinte — às vezes basta varrer os fragmentos com cesta."
    ] },
  { id: 316, tempo: "51:06–52:30", titulo: "IPMN do ducto principal", imgs: ["panc/p3080"],
    itens: [
      "Papila em <b>“boca de peixe”</b> com muco.",
      "Pode imitar pancreatite crônica (ducto muito dilatado).",
      "Buxbaum: canule e <b>aspire o suco pancreático</b> para CEA e genética — e deixe prótese.",
      "PAAF ecoguiada do ducto principal obstruído pode causar <b>fístula</b> grave em pancreatite crônica."
    ] },
  { id: 317, tempo: "52:06–57:00", titulo: "Perguntas da plateia", imgs: ["panc/p2845"],
    itens: [
      "Poll: após terapia pancreática, melhor prevenção de pancreatite = <b>indometacina retal + prótese pancreática</b> (85% acertaram).",
      "Quem responde à prótese na pancreatite crônica? Os com <b>crises agudas recorrentes</b> bem definidas; dor inespecífica/funcional responde pior. Vale um teste terapêutico.",
      "Esfincterotomia pancreática: mesma configuração da biliar.",
      "Bloqueio do plexo celíaco na pancreatite crônica: controverso (resposta ~55–60%); defensores repetem a cada ~2 meses e alguns usam técnica bilateral mais profunda.",
      "Fio 0,018\": raramente necessário; deforma-se e dificulta trocas."
    ] }
];

PEROLAS.push(
  { cat: "pan", t: "Injete o pâncreas só com fluoro ligada", d: "Contraste integral, pouco volume; acinarização eleva o risco de pancreatite." },
  { cat: "alerta", t: "Na dúvida, um pouco de contraste", d: "Fio “cego” no pâncreas pode perfurar ramo lateral e gerar coleção retroperitoneal." },
  { cat: "esc", t: "Controle o próprio fio", d: "Fio conduzido pelo assistente associou-se a mais pancreatite (estudo de Buxbaum)." },
  { cat: "pan", t: "Prótese + indometacina", d: "Combinação superior à indometacina isolada após CPRE de alto risco (ensaio SVI)." },
  { cat: "pan", t: "Esfincterotomia pancreática = corte curto + prótese", d: "Segmento intraduodenal curto; sempre deixar prótese." },
  { cat: "pan", t: "Divisum: secretina", d: "Revela a papila menor invisível; ela fica acima e à direita da maior." },
  { cat: "pan", t: "Estenose pancreática não remodela", d: "Diferente da biliar: a fibrose é parenquimatosa, por fora do ducto." },
  { cat: "pan", t: "IPMN: boca de peixe", d: "Aspirar suco pancreático na CPRE é mais seguro que PAAF do ducto principal obstruído." }
);

MCQ.push(
  { q: "Qual cenário tem a melhor indicação de terapia endoscópica pancreática?", ops: ["Pancreatite aguda recorrente com estenose do ducto principal na pancreatite crônica", "Disfunção do esfíncter de Oddi tipo III", "Divisum com dor abdominal crônica e enzimas normais", "Pancreatite biliar moderada sem colangite"], c: 0, e: "EPISOD e SHARP enfraqueceram as indicações de DEO III e divisum; pancreatite biliar sem colangite não pede CPRE precoce." },
  { q: "No estudo de Buxbaum, o fio controlado pelo assistente (em vez do endoscopista) associou-se a:", ops: ["Mais eventos adversos, sobretudo pancreatite", "Maior taxa de canulação", "Menor tempo de exame", "Nenhuma diferença"], c: 0, e: "A perda do tato do endoscopista foi a hipótese para o excesso de pancreatite." },
  { q: "Após terapia pancreática, qual medida melhor reduz a pancreatite pós-CPRE?", ops: ["Indometacina retal + prótese pancreática", "Só indometacina retal", "Só prótese pancreática", "Epinefrina tópica na papila"], c: 0, e: "O ensaio SVI mostrou superioridade da combinação." },
  { q: "Divisum com papila menor não identificada. Qual recurso ajuda?", ops: ["Secretina", "Glucagon em dose dobrada", "Azul de metileno no colédoco", "Colangiografia percutânea"], c: 0, e: "A secretina faz o suco pancreático brotar do orifício da papila menor." },
  { q: "Esfincterotomia pancreática: qual cuidado é essencial?", ops: ["Cortes curtos e prótese pancreática ao final", "Cortes longos como na biliar", "Usar sempre corte puro", "Dilatar com balão de 10 mm em seguida"], c: 0, e: "O segmento intraduodenal é curto; a prótese protege contra pancreatite." },
  { q: "Papila em “boca de peixe” com muco sugere:", ops: ["IPMN do ducto principal", "Pâncreas divisum", "Ampuloma", "Disfunção do esfíncter de Oddi"], c: 0, e: "Clássico de IPMN do ducto principal." }
);

// ---- "ERCP in Surgically Altered Anatomy" — Simon K. Lo, MD (Cedars-Sinai), Association of Women Endoscopists.
// Narração transcrita, traduzida e resumida.
const ALT = [
  { id: 401, tempo: "0:00–1:05", titulo: "As anatomias alteradas mais comuns", imgs: ["alt/a25","alt/a55"],
    itens: [
      "Seis cenários principais: <b>hepaticojejunostomia em Y de Roux</b>, <b>gastrojejunostomia em alça</b>, <b>bypass gástrico em Y de Roux</b>, <b>Billroth II</b>, <b>Whipple convencional</b> e <b>gastrectomia total</b>.",
      "Diferenças que importam: houve ou não ressecção gástrica; a <b>papila está íntegra</b> ou o alvo é uma anastomose biliar; e o <b>comprimento da alça</b> até o alvo."
    ] },
  { id: 402, tempo: "1:05–2:59", titulo: "Por que é difícil — e quais são as difíceis", imgs: ["alt/a100","alt/a160"],
    itens: [
      "Dificuldades: falta de familiaridade; cirurgias fora do “padrão”; escolha do lúmen na bifurcação; alças longas, tortuosas ou fixas; incerteza sobre alcançar o alvo; visualizar e canular a papila nativa.",
      "Enteroscópios não foram feitos para CPRE: são flácidos, têm atrito no canal, <b>não têm elevador</b> e exigem acessórios longos.",
      "<b>Relativamente fáceis</b>: Whipple e gastrectomia parcial. <b>Mais difíceis</b>: gastrojejunostomia em alça, hepaticojejunostomia em Y, gastrectomia total. <b>Realmente desafiadora</b>: bypass gástrico em Y. <b>Impossível</b>: duodenal switch — nem tente."
    ] },
  { id: 403, tempo: "2:59–3:41", titulo: "Como se preparar", imgs: ["alt/a195"],
    itens: [
      "Conheça as anatomias para saber ir do ponto A ao B.",
      "Domine a <b>enteroscopia</b> antes de fazer CPRE por enteroscópio.",
      "Tenha todos os acessórios longos à mão.",
      "Saiba qual lúmen escolher na anastomose e como achar a papila ou a anastomose biliodigestiva.",
      "Pratique a canulação como em qualquer CPRE. Depois de acessar a via biliar, o resto é relativamente fácil."
    ] },
  { id: 404, tempo: "3:41–4:41", titulo: "Passagem: aparelho reto, pouco ar", imgs: ["alt/a245","alt/a270"],
    itens: [
      "<b>Mantenha o aparelho retificado</b> e <b>minimize a insuflação</b>, sobretudo com aparelhos mais curtos: distensão e alças tornam o alvo inalcançável.",
      "Com duodenoscópio no Billroth II, cuidado nas angulações fixas: o aparelho de visão lateral tem pontos cegos e pode perfurar ao contorná-las."
    ] },
  { id: 405, tempo: "4:41–6:43", titulo: "Billroth II com duodenoscópio", imgs: ["alt/a305","alt/a375"],
    itens: [
      "Perfuração induzida pelo aparelho: <b>5–18%</b> no Billroth II com duodenoscópio.",
      "Dicas: use um duodenoscópio <b>mais usado</b> (mais flexível), avance devagar, evite rotações bruscas, insufle pouco e <b>retifique com frequência</b>.",
      "Mantenha o lúmen às <b>6 horas</b>, “como dirigir num túnel”; empurre suavemente e gire muito pouco.",
      "Anastomose de Braun (Billroth II/Whipple) cria lúmens extras: acompanhe por onde você está passando."
    ] },
  { id: 406, tempo: "7:22–8:25", titulo: "Escolhendo o lúmen na anastomose", imgs: ["alt/a490"],
    itens: [
      "Ache a anastomose pela <b>linha de grampos</b> (defeito circular) e percorra toda a sua circunferência.",
      "Em geral, escolha o <b>lúmen mais próximo da linha de grampos</b>; com três lúmens em série, o do <b>meio</b> costuma ser a alça aferente."
    ] },
  { id: 407, tempo: "8:25–9:49", titulo: "Whipple e o sinal da bile", imgs: ["alt/a515","alt/a580"],
    itens: [
      "Whipple (sem Y): só dois lúmens; a <b>aferente fica no alto e à esquerda (~10 h)</b> em ~90% dos casos. Dá para fazer com aparelho frontal rígido.",
      "Primeira bile num lúmen pequeno = você está perto da <b>enteroenteroanastomose</b>: desacelere — ela é fácil de passar despercebida, sobretudo com a aferente colabada.",
      "Não se engane: muita bile acumulada pode estar na <b>eferente</b>. Se viu bile e não achou a anastomose após certa distância, você passou dela — volte."
    ] },
  { id: 408, tempo: "9:49–11:47", titulo: "Lúmen errado? Volte — e use a fluoroscopia", imgs: ["alt/a640","alt/a700"],
    itens: [
      "Esteja disposto a <b>recuar até a anastomose</b> e tentar outro lúmen; o difícil é saber quando.",
      "Antes de recuar, <b>marque o lúmen</b> com algumas biópsias ou deixe um fio-guia, para não entrar nele de novo. <b>Não tatue</b>: a tinta permanente confunde exames futuros.",
      "Fluoroscopia: identifica alças redundantes e ajuda a retificar. <b>Ponta no quadrante superior direito</b> é ótimo sinal; no inferior direito, não.",
      "Procure a hepaticojejunostomia no teto do lúmen, ou <b>ar na árvore biliar</b> no quadrante superior direito; contraste diluído no lúmen e o padrão de gás mostram se você está na aferente ou na eferente."
    ] },
  { id: 409, tempo: "11:47–13:27", titulo: "Canulando a papila nativa", imgs: ["alt/a750","alt/a785","alt/a800"],
    itens: [
      "Com <b>enteroscópio</b> (visão frontal): papila às <b>5–7 horas</b> e <b>bem perto</b>. Com <b>duodenoscópio</b>, o oposto: papila no “teto” do lúmen, canulando à distância.",
      "<b>Cap transparente</b>: melhora a visão e estabiliza a papila — às vezes dá para aspirá-la para dentro do cap e canular com calma.",
      "Para o ducto pancreático, uma <b>retroflexão no duodeno</b> pode ajudar — sem empurrar demais (risco de perfuração)."
    ] },
  { id: 410, tempo: "13:27–14:58", titulo: "Kit de canulação e esfincterotomia", imgs: ["alt/a840","alt/a860","alt/a880"],
    itens: [
      "Montagem favorita de Lo: <b>cateter diagnóstico de 320 cm</b>, adaptador lateral, <b>fio 0,025\" reto de 450 cm</b> (fino o bastante para injetar contraste ao redor) e contraste meia concentração; depois do acesso, troque para fio de 600 cm.",
      "<b>Azeite de oliva</b> (ou óleo vegetal) como lubrificante facilita passar o cateter pelo canal longo.",
      "Esfincterótomo em arco não corta bem por ser tangencial: corte o fio de modo a deixar uma ponta reta curta — vira um <b>needle-knife guiado por fio</b>.",
      "Com o fio na via biliar, corte para baixo sobre o fio, com calma, até abrir bem o óstio."
    ] },
  { id: 411, tempo: "14:58–16:18", titulo: "Próteses com o enteroscópio", imgs: ["alt/a950"],
    itens: [
      "Plásticas de <b>5, 7 e 8,5 Fr</b> (8,5 Fr com canal de 3,2 mm), retas ou pigtail.",
      "Estenose benigna: após dilatar, coloque próteses <b>em série</b> — prótese, recanula, segunda prótese, terceira — sem tantas trocas de fio.",
      "Metálicas: deixe o fio na via biliar, posicione o <b>overtube junto à anastomose</b>, retire o aparelho e libere a prótese sob fluoroscopia."
    ] },
  { id: 412, tempo: "16:18–19:11", titulo: "Bypass gástrico: enteroscopia × EDGE × laparoscopia", imgs: ["alt/a990","alt/a1045","alt/a1065","alt/a1145"],
    itens: [
      "Muitos não gostam da CPRE por enteroscópio (aparelho, anastomoses, papila nativa, acessórios longos) e relatam alta falha.",
      "Dados agrupados (Dhindsa 2020): sucesso clínico <b>~59%</b> com balão × <b>~96%</b> com EDGE e <b>~93%</b> com laparoscopia — mas eventos adversos <b>~8%</b> × <b>~22%</b> e <b>~17%</b>.",
      "É aprendível: Lo ~92% de sucesso com papila íntegra após &gt;100 casos; um colega iniciante teve o mesmo nos primeiros 20 (Kashani 2018).",
      "<b>Enteroscopia</b>: gastrectomia prévia, preferência por um único procedimento com menor risco, contraindicação a procedimentos transluminais. <b>EDGE</b>: CPREs repetidas ou EUS junto, experiência com LAMS. <b>Laparoscopia</b>: sem experiência em enteroscopia ou LAMS, pouch pequeno, procedimento único."
    ] },
  { id: 413, tempo: "19:11–20:46", titulo: "Conclusões", imgs: ["alt/a1230"],
    itens: [
      "Os desafios se vencem com o aparelho certo, leitura correta das anastomoses, acessórios adequados e prática.",
      "Duodenoscópio é rotineiro só no <b>Billroth II</b> e às vezes no Whipple; o resto pede colonoscópio ou, mais frequentemente, enteroscópio.",
      "Até o bypass gástrico em Y pode passar de 90% de sucesso por enteroscopia em centro experiente. Técnicas mais rápidas e invasivas (EDGE) devem ser escolhidas caso a caso, quando melhores e mais seguras para o paciente."
    ] }
];

PEROLAS.push(
  { cat: "esc", t: "Billroth II: lúmen às 6 horas", d: "Perfuração por duodenoscópio 5–18%: devagar, pouco ar, pouca rotação, retificar sempre." },
  { cat: "bil", t: "Whipple: aferente às 10 horas", d: "No alto e à esquerda em ~90% dos casos." },
  { cat: "alerta", t: "Bile não prova alça aferente", d: "A eferente pode acumular bile; a primeira bile indica a enteroenteroanastomose próxima." },
  { cat: "alerta", t: "Marque com biópsia, não com tatuagem", d: "Biópsias ou fio-guia marcam o lúmen já explorado; tinta é permanente e confunde depois." },
  { cat: "ih", t: "Ponta no QSD = bom sinal", d: "Na fluoroscopia, ponta no quadrante superior direito sugere proximidade da papila ou anastomose." },
  { cat: "esc", t: "Enteroscópio: papila às 5–7 h, de perto", d: "O inverso do duodenoscópio; cap transparente estabiliza." }
);

MCQ.push(
  { q: "Em qual anatomia alterada a CPRE NÃO deve ser tentada, segundo Simon Lo?", ops: ["Duodenal switch", "Whipple", "Billroth II", "Gastrectomia parcial"], c: 0, e: "Duodenal switch é considerado impossível por via endoscópica convencional." },
  { q: "No Whipple sem Y de Roux, onde costuma estar a alça aferente?", ops: ["No alto e à esquerda (~10 h)", "Embaixo e à direita (~5 h)", "Sempre no centro", "Sempre à direita (~3 h)"], c: 0, e: "Em ~90% dos casos a aferente está no alto e à esquerda." },
  { q: "Com enteroscópio de visão frontal, como posicionar a papila para canulação biliar?", ops: ["Às 5–7 horas, bem próxima", "No teto do lúmen, à distância", "Às 12 horas, à distância", "Às 3 horas, em retroflexão"], c: 0, e: "É o inverso do duodenoscópio, que canula à distância com a papila no teto." },
  { q: "Qual o risco citado de perfuração pelo duodenoscópio no Billroth II?", ops: ["5–18%", "&lt;0,5%", "30–40%", "50%"], c: 0, e: "Daí a técnica: devagar, pouco ar, poucas rotações, retificar com frequência." },
  { q: "Bypass gástrico em Y: comparado a EDGE e laparoscopia, a CPRE por enteroscopia assistida por balão tem:", ops: ["Menor sucesso agregado, porém menos eventos adversos", "Maior sucesso e mais eventos adversos", "Mesmo sucesso e mesmo risco", "Maior sucesso e menos eventos adversos"], c: 0, e: "Agregado de Dhindsa 2020; em mãos experientes o sucesso chega a ~90%." },
  { q: "Como marcar um lúmen já explorado antes de recuar?", ops: ["Biópsias ou deixar um fio-guia", "Tatuagem com tinta da China", "Clipes metálicos sempre", "Não é necessário marcar"], c: 0, e: "Tatuagem é permanente e confunde procedimentos futuros." }
);
