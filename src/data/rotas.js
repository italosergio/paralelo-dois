export const WHATS = '5598970012213'

export const rotas = [
  {
    id: 'P-01',
    nome: 'Lagoa plotada',
    coord: "02°44′S · 42°49′W",
    x: 68, y: 30,
    img: '/images/carta-aerea.webp',
    alt: 'Vista aérea de canais de lagoa turquesa serpenteando entre dunas brancas',
    leitura: 'De cima, o parque é um desenho. De dentro, é água até o joelho e silêncio até onde a vista alcança. A gente plota a lagoa do dia pelo nível da água — não pelo roteiro impresso.',
    perfil: 'Quem quer banho sem multidão e foto de cima sem drone.',
    levar: 'Roupa de banho, toalha leve e saco estanque para o celular.',
    dados: [['SAÍDA', 'Barreirinhas · 08h00'], ['DURAÇÃO', '4 a 5 horas'], ['DESLOCAMENTO', '4x4 + trilha curta'], ['ESFORÇO', 'Leve'], ['VALOR', 'Sob consulta']],
  },
  {
    id: 'P-02',
    nome: 'Rio sem pressa',
    coord: "02°45′S · 42°47′W",
    x: 30, y: 58,
    img: '/images/rio-proa.webp',
    alt: 'Proa de barco de madeira avançando por rio verde entre manguezais ao amanhecer',
    leitura: 'O Preguiças não corre, ele costura. Proa apontada, motor baixo, margem passando devagar: palmeira, garça, casa de palha. Quem tem pressa, que vá de estrada.',
    perfil: 'Quem prefere sombra, margem e conversa a velocidade.',
    levar: 'Chapéu, repelente e câmera com bateria — o rio entrega assunto.',
    dados: [['SAÍDA', 'Cais de Barreirinhas · 07h30'], ['DURAÇÃO', 'Dia inteiro'], ['DESLOCAMENTO', 'Lancha'], ['ESFORÇO', 'Nenhum'], ['VALOR', 'Sob consulta']],
  },
  {
    id: 'P-03',
    nome: 'Travessia molhada',
    coord: "02°43′S · 42°52′W",
    x: 82, y: 66,
    img: '/images/travessia-4x4.webp',
    alt: 'Veículo 4x4 atravessando água rasa de lagoa entre dunas, levantando spray',
    leitura: 'Entre uma lagoa e outra não há ponte — há água rasa e um motorista que conhece o fundo de cor. Você vai no banco de trás, com o pé molhado e a câmera seca.',
    perfil: 'Quem quer atravessar o parque, não só olhar para ele.',
    levar: 'Roupa que pode molhar e sandália que prende no pé.',
    dados: [['SAÍDA', 'Barreirinhas · 09h00'], ['DURAÇÃO', '6 horas'], ['DESLOCAMENTO', '4x4 anfíbio (quase)'], ['ESFORÇO', 'Leve'], ['VALOR', 'Sob consulta']],
  },
  {
    id: 'P-04',
    nome: 'Crista a pé',
    coord: "02°46′S · 42°55′W",
    x: 46, y: 82,
    img: '/images/trilha-crista.webp',
    alt: 'Pegadas em fila única sobre a crista de uma duna branca em direção a uma lagoa verde',
    leitura: 'Sem motor. Só a fila de pegadas na crista e o guia lendo o vento. É o ponto mais longe do mapa e o mais perto do que o parque realmente é.',
    perfil: 'Quem acorda cedo por vontade própria e gosta de silêncio.',
    levar: 'Tênis fechado, água e uma camada leve para o vento da crista.',
    dados: [['SAÍDA', 'Barreirinhas · 05h40'], ['DURAÇÃO', '3 horas'], ['DESLOCAMENTO', 'A pé'], ['ESFORÇO', 'Moderado'], ['VALOR', 'Sob consulta']],
  },
]

export const perguntas = [
  ['Preciso saber nadar?', 'Não. As lagoas dos pontos P-01 e P-03 são rasas e o guia entra junto. Colete vai no veículo, sem custo.'],
  ['E se chover?', 'Chuva enche lagoa — nos Lençóis, ela trabalha a nosso favor. Só remarcamos com vento forte ou raio, sem taxa.'],
  ['O valor é por pessoa ou por grupo?', 'Trabalhamos com grupo fechado e saída compartilhada. Chama no WhatsApp com a data e o tamanho do grupo que a gente fecha o número exato.'],
  ['Onde vocês me buscam?', 'Na hospedagem em Barreirinhas, nos pontos P-01, P-03 e P-04. O P-02 sai do cais, a gente te encontra na proa.'],
  ['Posso juntar dois pontos no mesmo dia?', 'Pode — P-01 com P-03 é a combinação mais pedida, porque a travessia já passa pela lagoa. A gente monta a ordem pela luz e pelo nível da água, não por tabela.'],
  ['Criança e pessoa mais velha conseguem?', 'Conseguem nos pontos P-01 e P-02, que são de esforço leve ou nenhum. No P-04, a crista pede perna firme; fala com a gente antes que a gente diz a verdade, não o que vende.'],
  ['Vocês entram no parque com autorização?', 'A entrada segue as regras do parque e do município para a data da saída. Na confirmação pelo WhatsApp a gente te passa exatamente o que precisa levar de documento.'],
]

export const incluso = [
  'Leitura da rota na véspera: nível da lagoa, vento e maré',
  'Guia local no comando, do embarque ao retorno',
  'Busca na hospedagem em Barreirinhas (P-01, P-03 e P-04)',
  'Colete salva-vidas no veículo e na lancha, sem custo',
  'Parada de banho com tempo de verdade, não cronometrado',
  'Remarcação sem taxa com vento forte ou raio',
]

export const naoIncluso = [
  'Alimentação e gastos pessoais nas paradas',
  'Taxas oficiais do parque/município, quando houver',
  'Transporte até Barreirinhas',
  'Foto profissional — a sua câmera vai seca, a gente garante o ângulo',
]

export const servePara = [
  'Quem quer lagoa vazia, não fila de 4x4',
  'Quem topa acordar cedo em troca de luz boa',
  'Grupo pequeno que quer decidir junto, sem ônibus',
  'Quem prefere saber o porquê de cada parada',
]

export const naoServePara = [
  'Quem quer ver tudo em duas horas e ir embora',
  'Quem espera roteiro fechado igual ao do folheto',
  'Quem não quer molhar o pé em nenhum momento',
  'Quem procura o menor preço, não a melhor leitura',
]

export const protocolo = [
  ['NÍVEL DA ÁGUA', 'Lagoa cheia não é lagoa boa para todo mundo. Medimos profundidade e margem antes de plotar o banho.'],
  ['VENTO E MARÉ', 'Vento forte levanta areia e fecha a vista; maré manda no rio. A saída muda de hora antes de mudar de destino.'],
  ['LUZ DE RETORNO', 'Cada ponto tem uma luz certa para voltar: cedo, dourada ou escura. Combinamos antes, cumprimos depois.'],
  ['PLANO B PLOTADO', 'Se o ponto do dia fechar, já existe outro traçado na carta. Você nunca fica no cais esperando decisão.'],
]

export const estacoes = [
  ['CHUVAS · JAN–JUN', 'Lagoas enchendo', 'A água sobe semana a semana. P-01 e P-03 no auge; travessia molhada de verdade.'],
  ['CHEIA · JUN–AGO', 'Parque no desenho', 'Lagoas no nível máximo e céu limpo. Todos os pontos abertos, crista do P-04 com vista longa.'],
  ['SECA · SET–DEZ', 'Areia manda', 'Lagoas baixando e vento forte à tarde. Saídas mais cedo; P-02 e o pôr do sol ganham o dia.'],
]
