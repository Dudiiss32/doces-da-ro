// Datas são guardadas como texto "AAAA-MM-DD" (data local, sem horário).
// Assim não tem problema de fuso horário mudando o dia sem querer.

export const NOMES_MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
export const NOMES_DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export const LETRAS_DIAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export function paraISO(d: Date): string {
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export function deISO(iso: string): Date {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

export function hojeISO(): string {
  return paraISO(new Date());
}

export function somarDias(iso: string, dias: number): string {
  const d = deISO(iso);
  d.setDate(d.getDate() + dias);
  return paraISO(d);
}

export function dataPorExtenso(iso: string): string {
  const d = deISO(iso);
  const texto = `${NOMES_DIAS[d.getDay()]}, ${d.getDate()} de ${NOMES_MESES[d.getMonth()]}`;
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function nomeDoMes(ano: number, mes: number): string {
  const nome = NOMES_MESES[mes];
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)} ${ano}`;
}

// Monta as casas do calendário de um mês: null nas casas vazias antes do dia 1.
export function casasDoMes(ano: number, mes: number): (string | null)[] {
  const primeiro = new Date(ano, mes, 1);
  const totalDias = new Date(ano, mes + 1, 0).getDate();
  const casas: (string | null)[] = Array(primeiro.getDay()).fill(null);
  for (let dia = 1; dia <= totalDias; dia++) casas.push(paraISO(new Date(ano, mes, dia)));
  return casas;
}
