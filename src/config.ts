// Configurações do negócio. É aqui que se ajustam as regras sem mexer no resto do código.
// Os valores marcados com AJUSTAR são exemplos: trocar pelos dados reais da cliente.

export const config = {
  // Enquanto for true, os botões de WhatsApp não abrem conversa nenhuma: mostram um
  // aviso de que o projeto é uma demonstração, junto da mensagem que seria enviada.
  // Virar para false no dia em que `whatsapp` abaixo tiver um número de verdade.
  modoDemonstracao: true,

  nomeLoja: 'Doces da Rô',
  cidade: 'Bento Gonçalves, RS',
  instagram: 'docesdaro', // AJUSTAR
  horario: 'Seg a sáb, das 9h às 18h', // AJUSTAR

  // Número do WhatsApp só com dígitos: 55 + DDD + número. AJUSTAR
  whatsapp: '5554900000000',

  // Quantas encomendas cabem num dia. Ao chegar nesse número, o dia some da agenda do cliente.
  capacidadePorDia: 2,

  // Com quantos dias de antecedência o cliente pode encomendar.
  antecedenciaDias: 3,

  // Dias da semana em que não há entrega (0 = domingo, 6 = sábado).
  diasFechados: [0],

  // Porcentagem do sinal pago no Pix para confirmar. AJUSTAR
  sinalPercentual: 50,

  // Bairro de retirada. AJUSTAR
  bairroRetirada: 'São Bento',
};
