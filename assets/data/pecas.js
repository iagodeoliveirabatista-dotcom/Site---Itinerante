/* Itinerante — Fonte de dados única das peças
   Uma variável global (em vez de JSON via fetch) para funcionar
   mesmo abrindo o site direto do disco (file://), sem bloqueio de CORS.

   Para adicionar uma peça nova: copie um objeto e ajuste os campos.
   O catálogo (catalogo.js) e o detalhe (peca.js) leem daqui. */

window.ItinerantePecas = [
  {
    id: "hermes-foulard-90-seda",
    marca: "Hermès",
    nome: "Foulard 90 em seda",
    preco: "R$ 2.900",
    precoVarejo: "R$ 5.400",
    estado: "Excelente estado",
    disponibilidade: "Único",
    categoria: "Acessórios",
    foto: "assets/img/catalogo/hermes-foulard.png",
    alt: "Foulard 90 em seda da Hermès",
    descricao:
      "Carré de seda 90x90 com estampa equestre em tons quentes. Barra costurada à mão, " +
      "caimento fluido e cor viva. Peça atemporal, fácil de usar no pescoço, na bolsa ou no cabelo.",
    medidas: [
      { rotulo: "Dimensões", valor: "90 × 90 cm" },
      { rotulo: "Composição", valor: "100% seda" },
      { rotulo: "Acompanha", valor: "Caixa original" }
    ]
  },
  {
    id: "bottega-cassette-intrecciato",
    marca: "Bottega Veneta",
    nome: "Cassette Intrecciato",
    preco: "R$ 12.800",
    precoVarejo: "R$ 31.000",
    estado: "Muito bom estado",
    disponibilidade: "Único",
    categoria: "Bolsas",
    foto: "assets/img/catalogo/bottega-cassette.png",
    alt: "Bolsa Cassette Intrecciato da Bottega Veneta",
    descricao:
      "Bolsa Cassette em couro nappa com o icônico trançado intrecciato de fios largos, " +
      "na cor caramelo. Alça removível e ajustável. Ferragens sem oxidação e forro impecável.",
    medidas: [
      { rotulo: "Dimensões", valor: "27 × 16 × 5 cm" },
      { rotulo: "Material", valor: "Couro nappa" },
      { rotulo: "Acompanha", valor: "Dust bag" }
    ]
  },
  {
    id: "therow-blazer-vitto-la",
    marca: "The Row",
    nome: "Blazer Vitto em lã",
    preco: "R$ 6.400",
    precoVarejo: "R$ 14.900",
    estado: "Excelente estado",
    disponibilidade: "Tamanho 38",
    categoria: "Roupas",
    foto: "assets/img/catalogo/therow-blazer.png",
    alt: "Blazer Vitto em lã da The Row",
    descricao:
      "Blazer alfaiataria em lã virgem greige, corte reto e ombro estruturado. " +
      "Forro em cupro, botões de chifre e caimento impecável. Um coringa de guarda-roupa.",
    medidas: [
      { rotulo: "Tamanho", valor: "38 BR" },
      { rotulo: "Composição", valor: "100% lã virgem" },
      { rotulo: "Ombro a ombro", valor: "42 cm" }
    ]
  },
  {
    id: "chanel-slingback-bicolor",
    marca: "Chanel",
    nome: "Slingback bicolor",
    preco: "R$ 8.400",
    precoVarejo: "R$ 21.000",
    estado: "Muito bom estado",
    disponibilidade: "Tamanho 37",
    categoria: "Sapatos",
    foto: "assets/img/catalogo/chanel-slingback.png",
    alt: "Slingback bicolor da Chanel",
    descricao:
      "Slingback clássico em tecido bege com biqueira preta em couro. Salto médio confortável " +
      "e tira traseira elástica. Solado com desgaste mínimo, mantém a elegância intacta.",
    medidas: [
      { rotulo: "Tamanho", valor: "37 EU" },
      { rotulo: "Salto", valor: "6,5 cm" },
      { rotulo: "Material", valor: "Tecido e couro" }
    ]
  },
  {
    id: "loropiana-casaco-cashmere",
    marca: "Loro Piana",
    nome: "Casaco de cashmere",
    preco: "R$ 9.200",
    precoVarejo: "R$ 24.000",
    estado: "Novo com etiqueta",
    disponibilidade: "Tamanho 40",
    categoria: "Roupas",
    foto: "assets/img/catalogo/loropiana-casaco.png",
    alt: "Casaco de cashmere da Loro Piana",
    descricao:
      "Sobretudo longo em cashmere puro na cor camel, toque macio e leveza térmica única. " +
      "Peça nunca usada, com etiqueta. Bolsos laterais embutidos e cinto do mesmo tecido.",
    medidas: [
      { rotulo: "Tamanho", valor: "40 BR" },
      { rotulo: "Composição", valor: "100% cashmere" },
      { rotulo: "Comprimento", valor: "112 cm" }
    ]
  },
  {
    id: "prada-saia-plissada",
    marca: "Prada",
    nome: "Saia plissada",
    preco: "R$ 3.100",
    precoVarejo: "R$ 7.800",
    estado: "Excelente estado",
    disponibilidade: "Tamanho 36",
    categoria: "Roupas",
    foto: "assets/img/catalogo/prada-saia.png",
    alt: "Saia plissada da Prada",
    descricao:
      "Saia midi plissada em tecido técnico na cor areia, com movimento leve e cintura alta. " +
      "Pregas bem marcadas e fecho lateral invisível. Versátil do dia ao jantar.",
    medidas: [
      { rotulo: "Tamanho", valor: "36 BR" },
      { rotulo: "Comprimento", valor: "78 cm" },
      { rotulo: "Cintura", valor: "66 cm" }
    ]
  },
  {
    id: "saintlaurent-bota-niki",
    marca: "Saint Laurent",
    nome: "Bota Niki",
    preco: "R$ 4.700",
    precoVarejo: "R$ 11.200",
    estado: "Muito bom estado",
    disponibilidade: "Tamanho 38",
    categoria: "Sapatos",
    foto: "assets/img/catalogo/saintlaurent-bota.png",
    alt: "Bota Niki da Saint Laurent",
    descricao:
      "Ankle boot Niki em couro preto liso, cano curto e salto bloco de altura confortável. " +
      "Zíper lateral funcional e bico levemente arredondado. Couro sem marcas aparentes.",
    medidas: [
      { rotulo: "Tamanho", valor: "38 EU" },
      { rotulo: "Salto", valor: "5 cm" },
      { rotulo: "Material", valor: "Couro liso" }
    ]
  },
  {
    id: "celine-triomphe-couro",
    marca: "Celine",
    nome: "Triomphe em couro",
    preco: "R$ 10.600",
    precoVarejo: "R$ 26.500",
    estado: "Excelente estado",
    disponibilidade: "Único",
    categoria: "Bolsas",
    foto: "assets/img/catalogo/celine-triomphe.png",
    alt: "Bolsa Triomphe em couro da Celine",
    descricao:
      "Bolsa Triomphe estruturada em couro liso cor tan, com fecho metálico dourado emblemático. " +
      "Alça de ombro e compartimento interno com divisória. Ferragem sem riscos.",
    medidas: [
      { rotulo: "Dimensões", valor: "22 × 15 × 5 cm" },
      { rotulo: "Material", valor: "Couro liso" },
      { rotulo: "Acompanha", valor: "Dust bag" }
    ]
  }
];
