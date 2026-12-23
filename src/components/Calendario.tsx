import { useState, type ReactNode } from 'react';
import { casasDoMes, deISO, hojeISO, LETRAS_DIAS, nomeDoMes } from '../lib/datas';
import { Seta } from './Ilustracoes';

interface Props {
  // Cada dia é desenhado por quem usa o calendário (cliente ou painel), porque cada um mostra coisas diferentes.
  renderDia: (iso: string) => ReactNode;
  mesInicial?: string; // qualquer data AAAA-MM-DD dentro do mês que deve abrir
  rotulo: string;
}

export function Calendario({ renderDia, mesInicial, rotulo }: Props) {
  const inicio = deISO(mesInicial ?? hojeISO());
  const [ano, setAno] = useState(inicio.getFullYear());
  const [mes, setMes] = useState(inicio.getMonth());

  const mudarMes = (passo: number) => {
    const d = new Date(ano, mes + passo, 1);
    setAno(d.getFullYear());
    setMes(d.getMonth());
  };

  return (
    <div className="calendario" role="group" aria-label={rotulo}>
      <div className="calendario-topo">
        <button type="button" className="botao-icone" aria-label="Mês anterior" onClick={() => mudarMes(-1)}>
          <Seta direcao="esquerda" />
        </button>
        <span className="calendario-mes" aria-live="polite">{nomeDoMes(ano, mes)}</span>
        <button type="button" className="botao-icone" aria-label="Próximo mês" onClick={() => mudarMes(1)}>
          <Seta direcao="direita" />
        </button>
      </div>
      <div className="calendario-grade">
        {LETRAS_DIAS.map((letra, i) => (
          <span key={i} className="calendario-semana" aria-hidden="true">{letra}</span>
        ))}
        {casasDoMes(ano, mes).map((iso, i) => (iso ? <div key={iso}>{renderDia(iso)}</div> : <span key={`vazio-${i}`} />))}
      </div>
    </div>
  );
}
