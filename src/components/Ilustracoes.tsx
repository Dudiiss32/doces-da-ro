// Ilustrações dos doces, desenhadas em SVG no estilo dos rascunhos à mão.
import type { Arte } from '../data/produtos';

interface Props {
  tamanho?: number;
  className?: string;
}

export function Cupcake({ tamanho = 72, className, cobertura = '#FBE3E3' }: Props & { cobertura?: string }) {
  return (
    <svg className={className} width={tamanho} height={tamanho * 1.12} viewBox="0 0 80 90" aria-hidden="true">
      <path d="M14 50h52l-8 34H22z" fill="#FFFDF9" stroke="#8E3B46" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M26 52l3 30M36 52l1 30M45 52l-1 30M54 52l-3 30" stroke="#8E3B46" strokeWidth="2" />
      <path d="M10 50c-6-10 4-20 12-18 0-14 18-18 24-8 8-10 26-2 20 10 10 2 10 16 2 16z" fill={cobertura} stroke="#8E3B46" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 34l3-2M40 28l2 3M52 36l3-1M34 42l2 2M48 44l3-2" stroke="#8E3B46" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function BoloFatia({ tamanho = 110, className }: Props) {
  return (
    <svg className={className} width={tamanho} height={tamanho * 0.67} viewBox="0 0 120 80" aria-hidden="true">
      <ellipse cx="60" cy="64" rx="54" ry="12" fill="#FFFDF9" stroke="#8E3B46" strokeWidth="2.5" />
      <path d="M34 40h52v20q-26 5-52 0z" fill="#FFF0E0" stroke="#8E3B46" strokeWidth="2.5" />
      <path d="M30 42q0-24 30-24t30 24l-2 9q-3 5-5-2l-4-5-2 11q-3 5-5-1l-4-8-5 7q-3 4-5-2l-5-7-4 11q-3 4-5-2l-5-7-4 6q-4 2-4-4z" fill="#7A2E35" stroke="#5A1F28" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="60" cy="13" r="6" fill="#C0392B" />
      <path d="M60 8q3-6 9-7" stroke="#5A1F28" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Brigadeiros({ tamanho = 90, className }: Props) {
  return (
    <svg className={className} width={tamanho} height={tamanho * 0.84} viewBox="0 0 90 76" aria-hidden="true">
      <g stroke="#8E3B46" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M8 44h30l-4 24H12z" fill="#FBE3E3" />
        <path d="M52 44h30l-4 24H56z" fill="#FBE3E3" />
        <circle cx="23" cy="36" r="14" fill="#5A2A22" />
        <circle cx="67" cy="36" r="14" fill="#5A2A22" />
        <circle cx="45" cy="20" r="13" fill="#7A3B2E" />
      </g>
      <path d="M18 32l3 1M26 38l2-2M62 31l3 2M70 40l2-2M41 16l3 1M48 23l2-2" stroke="#F6D6C2" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BoloDePote({ tamanho = 60, className }: Props) {
  return (
    <svg className={className} width={tamanho} height={tamanho * 1.3} viewBox="0 0 60 78" aria-hidden="true">
      <g stroke="#8E3B46" strokeWidth="2.2" strokeLinejoin="round">
        <rect x="10" y="4" width="40" height="10" rx="3" fill="#C46A72" />
        <rect x="8" y="14" width="44" height="58" rx="8" fill="#FFFDF9" />
        <path d="M11 30h38v10H11z" fill="#7A2E35" />
        <path d="M11 40h38v10H11z" fill="#FFF0E0" />
        <path d="M11 50h38v10H11z" fill="#7A2E35" />
      </g>
    </svg>
  );
}

export function IlustracaoProduto({ arte, grande = false }: { arte: Arte; grande?: boolean }) {
  if (arte === 'bolo') return <BoloFatia tamanho={grande ? 140 : 72} />;
  if (arte === 'brigadeiro') return <Brigadeiros tamanho={grande ? 120 : 66} />;
  return <BoloDePote tamanho={grande ? 80 : 46} />;
}

export function IconeWhatsApp({ tamanho = 20 }: { tamanho?: number }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      <path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.6 1.7c-3 .3-7.3-4-7-7L10.8 8l1 2z" />
    </svg>
  );
}

export function Seta({ direcao }: { direcao: 'esquerda' | 'direita' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direcao === 'esquerda' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

export function Onda() {
  return (
    <svg className="onda" viewBox="0 0 1280 24" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 12q40-11 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0" fill="none" stroke="#8E3B46" strokeWidth="2.5" />
    </svg>
  );
}
