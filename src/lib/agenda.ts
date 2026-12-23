// Regras da agenda e onde as encomendas ficam guardadas.
//
// Nesta versão de portfólio, tudo fica no localStorage do navegador: dá pra testar o fluxo
// inteiro sem servidor. No site real, só este arquivo muda: as funções passam a ler e gravar
// num banco (Supabase, por exemplo), e as páginas continuam iguais.

import { useEffect, useState } from 'react';
import { config } from '../config';
import { PRODUTOS } from '../data/produtos';
import { deISO, hojeISO, somarDias } from './datas';

export type Status = 'aguardando_sinal' | 'confirmada' | 'entregue' | 'cancelada';

export interface Encomenda {
  id: string;
  produtoId: string;
  quantidade: number;
  data: string; // AAAA-MM-DD
  nome: string;
  whatsapp: string; // só dígitos, com DDD
  tipoEntrega: 'retirada' | 'entrega';
  endereco: string;
  observacoes: string;
  status: Status;
  criadaEm: string; // data e hora em ISO
}

interface Dados {
  encomendas: Encomenda[];
  diasBloqueados: string[];
}

export const NOMES_STATUS: Record<Status, string> = {
  aguardando_sinal: 'Aguardando sinal',
  confirmada: 'Confirmada',
  entregue: 'Entregue',
  cancelada: 'Cancelada',
};

const CHAVE = 'doces-da-ro:agenda:v1';
const ouvintes = new Set<() => void>();

function lerDados(): Dados {
  try {
    const texto = localStorage.getItem(CHAVE);
    if (texto) {
      const dados = JSON.parse(texto) as Dados;
      if (Array.isArray(dados.encomendas) && Array.isArray(dados.diasBloqueados)) return dados;
    }
  } catch {
    // localStorage indisponível ou dado corrompido: segue com os dados de exemplo.
  }
  const exemplo = dadosDeExemplo();
  gravarDados(exemplo);
  return exemplo;
}

function gravarDados(dados: Dados) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(dados));
  } catch {
    // Sem localStorage (aba anônima em alguns navegadores): os dados valem só até recarregar.
  }
  memoria = dados;
  ouvintes.forEach((avisar) => avisar());
}

let memoria: Dados | null = null;
function dados(): Dados {
  if (!memoria) memoria = lerDados();
  return memoria;
}

// ---------- Regras ----------

export type SituacaoDia = 'livre' | 'lotado' | 'bloqueado' | 'fechado' | 'cedo-demais';

export function encomendasDoDia(iso: string): Encomenda[] {
  return dados().encomendas.filter((e) => e.data === iso && e.status !== 'cancelada');
}

export function situacaoDoDia(iso: string): SituacaoDia {
  if (iso < somarDias(hojeISO(), config.antecedenciaDias)) return 'cedo-demais';
  if (config.diasFechados.includes(deISO(iso).getDay())) return 'fechado';
  if (dados().diasBloqueados.includes(iso)) return 'bloqueado';
  if (encomendasDoDia(iso).length >= config.capacidadePorDia) return 'lotado';
  return 'livre';
}

export function diaDisponivel(iso: string): boolean {
  return situacaoDoDia(iso) === 'livre';
}

// ---------- Ações ----------

export type NovaEncomenda = Omit<Encomenda, 'id' | 'status' | 'criadaEm'>;

export function criarEncomenda(nova: NovaEncomenda): Encomenda {
  // A regra é conferida de novo aqui, e não só na tela, porque a tela pode estar desatualizada.
  if (!diaDisponivel(nova.data)) throw new Error('Essa data não está mais disponível. Escolha outro dia.');
  const encomenda: Encomenda = {
    ...nova,
    id: gerarId(),
    status: 'aguardando_sinal',
    criadaEm: new Date().toISOString(),
  };
  const atual = dados();
  gravarDados({ ...atual, encomendas: [...atual.encomendas, encomenda] });
  return encomenda;
}

export function mudarStatus(id: string, status: Status) {
  const atual = dados();
  gravarDados({
    ...atual,
    encomendas: atual.encomendas.map((e) => (e.id === id ? { ...e, status } : e)),
  });
}

export function alternarBloqueio(iso: string) {
  const atual = dados();
  const bloqueado = atual.diasBloqueados.includes(iso);
  gravarDados({
    ...atual,
    diasBloqueados: bloqueado ? atual.diasBloqueados.filter((d) => d !== iso) : [...atual.diasBloqueados, iso],
  });
}

export function restaurarExemplo() {
  gravarDados(dadosDeExemplo());
}

// Hook que faz a tela redesenhar quando a agenda muda.
export function useAgenda() {
  const [, setVersao] = useState(0);
  useEffect(() => {
    const avisar = () => setVersao((v) => v + 1);
    ouvintes.add(avisar);
    const deOutraAba = (e: StorageEvent) => {
      if (e.key === CHAVE) {
        memoria = null;
        avisar();
      }
    };
    window.addEventListener('storage', deOutraAba);
    return () => {
      ouvintes.delete(avisar);
      window.removeEventListener('storage', deOutraAba);
    };
  }, []);
  return { encomendas: dados().encomendas, diasBloqueados: dados().diasBloqueados };
}

// ---------- Apoio ----------

function gerarId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// Encomendas de exemplo, sempre a partir da data de hoje, para o painel não aparecer vazio.
function dadosDeExemplo(): Dados {
  const hoje = hojeISO();
  const proximoDiaAberto = (aPartir: number) => {
    let iso = somarDias(hoje, aPartir);
    while (config.diasFechados.includes(deISO(iso).getDay())) iso = somarDias(iso, 1);
    return iso;
  };
  const d1 = proximoDiaAberto(config.antecedenciaDias + 1);
  const d2 = proximoDiaAberto(config.antecedenciaDias + 4);
  const d3 = proximoDiaAberto(config.antecedenciaDias + 8);
  const base = { endereco: '', criadaEm: new Date().toISOString() };
  const exemplos: Encomenda[] = [
    { ...base, id: 'ex1', produtoId: 'bolo-aniversario', quantidade: 3, data: d1, nome: 'Cliente de exemplo 1', whatsapp: '54900000001', tipoEntrega: 'retirada', observacoes: 'Chocolate com cereja, tema circo', status: 'confirmada' },
    { ...base, id: 'ex2', produtoId: 'brigadeiro', quantidade: 1, data: d1, nome: 'Cliente de exemplo 2', whatsapp: '54900000002', tipoEntrega: 'entrega', endereco: 'Centro', observacoes: '', status: 'aguardando_sinal' },
    { ...base, id: 'ex3', produtoId: 'bolo-de-pote', quantidade: 10, data: d2, nome: 'Cliente de exemplo 3', whatsapp: '54900000003', tipoEntrega: 'retirada', observacoes: 'Metade ninho, metade chocolate', status: 'confirmada' },
    { ...base, id: 'ex4', produtoId: 'docinhos-sortidos', quantidade: 2, data: d3, nome: 'Cliente de exemplo 4', whatsapp: '54900000004', tipoEntrega: 'retirada', observacoes: '', status: 'aguardando_sinal' },
  ];
  // Garante que os exemplos usam produtos que existem no cardápio.
  return { encomendas: exemplos.filter((e) => PRODUTOS.some((p) => p.id === e.produtoId)), diasBloqueados: [] };
}
