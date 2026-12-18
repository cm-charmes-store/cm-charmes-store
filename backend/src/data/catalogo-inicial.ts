export type TamanhoRoupa = "P" | "M" | "G" | "GG";

export interface Produto {
  id: string;
  nome: string;
  categoria: string;
  tamanhosDisponiveis: TamanhoRoupa[];
  preco: number;
  estoque: number;
  ativo: boolean;
}

export const produtosIniciais: Produto[] = [
  {
    id: "11111111-1111-1111-1111-111111111101",
    nome: "Vestido Midi Rose Plissado",
    categoria: "VESTIDOS",
    tamanhosDisponiveis: ["P", "M", "G", "GG"],
    preco: 219.9,
    estoque: 5,
    ativo: true,
  },
  {
    id: "11111111-1111-1111-1111-111111111102",
    nome: "Conjunto Saia Midi & Blazer Blush",
    categoria: "CONJUNTOS",
    tamanhosDisponiveis: ["P", "M", "G"],
    preco: 279.9,
    estoque: 3,
    ativo: true,
  },
  {
    id: "11111111-1111-1111-1111-111111111104",
    nome: "Saia Midi Gode Rosa Antigo",
    categoria: "SAIAS_BLUSAS",
    tamanhosDisponiveis: ["M", "G", "GG"],
    preco: 139.9,
    estoque: 0,
    ativo: true,
  },
];
