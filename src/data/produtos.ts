export type Categoria = 'bolos' | 'docinhos' | 'pote';
export type Arte = 'bolo' | 'brigadeiro' | 'pote';

export interface Produto {
  id: string;
  categoria: Categoria;
  nome: string;
  descricao: string;
  preco: number; // AJUSTAR: preços de exemplo
  unidade: string; // como o preço é cobrado: "kg", "cento", "unidade"
  arte: Arte;
}

export const CATEGORIAS: { id: Categoria | 'todos'; nome: string }[] = [
  { id: 'todos', nome: 'Todos' },
  { id: 'bolos', nome: 'Bolos' },
  { id: 'docinhos', nome: 'Docinhos' },
  { id: 'pote', nome: 'Bolo de pote' },
];

export const PRODUTOS: Produto[] = [
  {
    id: 'bolo-aniversario', categoria: 'bolos', arte: 'bolo',
    nome: 'Bolo de aniversário',
    descricao: 'Massa, recheio e decoração do seu jeito. Preço por quilo.',
    preco: 90, unidade: 'kg',
  },
  {
    id: 'brigadeiro', categoria: 'docinhos', arte: 'brigadeiro',
    nome: 'Brigadeiro tradicional',
    descricao: 'O clássico de festa, enroladinho na hora.',
    preco: 110, unidade: 'cento',
  },
  {
    id: 'docinhos-sortidos', categoria: 'docinhos', arte: 'brigadeiro',
    nome: 'Docinhos sortidos',
    descricao: 'Brigadeiro, beijinho e casadinho no mesmo cento.',
    preco: 120, unidade: 'cento',
  },
  {
    id: 'bolo-de-pote', categoria: 'pote', arte: 'pote',
    nome: 'Bolo de pote',
    descricao: 'Camadas de bolo e recheio pra comer de colher.',
    preco: 14, unidade: 'unidade',
  },
];

export function buscarProduto(id: string): Produto | undefined {
  return PRODUTOS.find((p) => p.id === id);
}

export function formatarPreco(valor: number): string {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function letraDaCategoria(categoria: Categoria): 'B' | 'D' | 'P' {
  return categoria === 'bolos' ? 'B' : categoria === 'docinhos' ? 'D' : 'P';
}
