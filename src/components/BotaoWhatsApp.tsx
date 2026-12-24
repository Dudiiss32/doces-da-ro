import { useState } from 'react';
import { config } from '../config';
import { IconeWhatsApp } from './Ilustracoes';

export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

type Props = {
  /** A mensagem que seria enviada. No modo demonstração ela é mostrada na tela. */
  mensagem: string;
  /** O texto do botão. */
  texto: string;
  /** As mesmas classes que o botão teria se fosse um link. */
  className?: string;
};

/**
 * Botão de WhatsApp que se comporta de dois jeitos, conforme `config.modoDemonstracao`:
 *
 * - false: vira um link normal e abre a conversa, como num site publicado.
 * - true: não abre conversa nenhuma. Ao clicar, explica que o projeto é uma
 *   demonstração e mostra a mensagem que teria sido enviada.
 *
 * O motivo de existir: com um número de exemplo em `config.whatsapp`, um link de
 * verdade levaria o visitante a uma conversa que não existe.
 */
export function BotaoWhatsApp({ mensagem, texto, className = 'botao' }: Props) {
  const [aberto, setAberto] = useState(false);

  if (!config.modoDemonstracao) {
    return (
      <a className={className} href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer">
        <IconeWhatsApp /> {texto}
      </a>
    );
  }

  return (
    <div className="demo-bloco">
      <button type="button" className={className} onClick={() => setAberto(!aberto)} aria-expanded={aberto}>
        <IconeWhatsApp /> {texto}
      </button>
      {aberto && (
        <div className="aviso-demo" role="status">
          <p>
            <strong>Este é um projeto de demonstração.</strong> Num site publicado, este botão abriria
            o WhatsApp da loja com a mensagem abaixo já escrita.
          </p>
          <pre className="aviso-demo-mensagem">{mensagem}</pre>
        </div>
      )}
    </div>
  );
}
