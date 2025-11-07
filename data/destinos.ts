export interface Destino {
  id: string;
  nome: string;
  imagem: string;
  resumo: string;
  descricao: string;
  localizacao: string;
  precoMedio?: string;
  destaque?: string;
}

export const destinos: Destino[] = [
  {
    id: "rio-de-janeiro",
    nome: "Rio de Janeiro",
    imagem: "/images/rio.jpg",
    resumo: "Praias icônicas, Cristo Redentor e paisagens de tirar o fôlego.",
    descricao:
      "O Rio de Janeiro é um dos destinos mais famosos do mundo, conhecido por suas praias como Copacabana e Ipanema, pelo Cristo Redentor no topo do Corcovado e pelo Pão de Açúcar. Ideal para quem busca uma mistura de natureza, cultura e vida urbana vibrante.",
    localizacao: "Rio de Janeiro - Brasil",
    precoMedio: "R$ 1.500 - R$ 3.000 por fim de semana",
    destaque: "Pôr do sol no Arpoador e passeio no Pão de Açúcar."
  },
  {
    id: "foz-do-iguacu",
    nome: "Foz do Iguaçu",
    imagem: "/images/foz.jpg",
    resumo: "Cataratas impressionantes e contato intenso com a natureza.",
    descricao:
      "Foz do Iguaçu abriga uma das maiores e mais belas quedas d'água do mundo. Além das Cataratas, o destino oferece o Parque das Aves, a Usina de Itaipu e experiências ecológicas únicas.",
    localizacao: "Paraná - Brasil",
    precoMedio: "R$ 1.200 - R$ 2.500 por fim de semana",
    destaque: "Passeio nas passarelas das Cataratas e vista panorâmica."
  },
  {
    id: "gramado",
    nome: "Gramado",
    imagem: "/images/gramado.jpg",
    resumo: "Clima europeu, gastronomia e experiências aconchegantes.",
    descricao:
      "Gramado é um destino serrano conhecido por sua arquitetura charmosa, clima ameno, chocolates artesanais, bons restaurantes e eventos como o Natal Luz. Perfeito para viagens românticas e em família.",
    localizacao: "Rio Grande do Sul - Brasil",
    precoMedio: "R$ 1.800 - R$ 3.500 por fim de semana",
    destaque: "Lago Negro, Rua Coberta e tour gastronômico."
  },
  {
    id: "lisboa",
    nome: "Lisboa",
    imagem: "/images/lisboa.jpg",
    resumo: "História, miradouros e uma capital cheia de vida.",
    descricao:
      "Lisboa combina tradição e modernidade, com bairros históricos como Alfama e Belém, miradouros com vistas incríveis, bondinhos icônicos e uma culinária rica. Um ponto de partida perfeito para explorar Portugal.",
    localizacao: "Lisboa - Portugal",
    precoMedio: "€ 400 - € 800 por fim de semana",
    destaque: "Torre de Belém, Mosteiro dos Jerónimos e Miradouro da Senhora do Monte."
  }
];
