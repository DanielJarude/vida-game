/** VIDA 77 · o produto desenhado: a forma vem do que ele é; quantos aparecem na bancada, do quanto vendeu. */
import type { ReactElement } from 'react';
import type { ProjetoDaEmpresa } from '../../motor/tipos';
import { rumo77 } from '../../motor/v77/produtos77';

const K = '#3b3129';
type Forma = keyof typeof FORMAS;
const FORMAS = {
  pacote: (c: string) => <><path d="M-12 0L-13-27l2 2 3-2 3 2 3-2 3 2 3-2 3 2 3-2L12 0z" fill={c} /><ellipse cy="-13" rx="8" ry="5" fill="#fff7e0" /></>,
  garrafa: (c: string) => <><path d="M-7 0v-18q0-5 4-7v-9h6v9q4 2 4 7V0z" fill={c} /><rect x="-7" y="-15" width="14" height="8" fill="#fff7e0" /><rect x="-4" y="-37" width="8" height="4" fill="#d9534a" /></>,
  pote: (c: string) => <><rect x="-11" y="-20" width="22" height="20" rx="3" fill={c} /><rect x="-12" y="-25" width="24" height="6" rx="1.500" fill="#e9c15a" /><rect x="-8" y="-15" width="16" height="9" fill="#fff7e0" /></>,
  frasco: (c: string) => <><rect x="-9" y="-24" width="18" height="24" rx="4" fill={c} /><path d="M-3-24v-6h6v6M-3-30h-6v3" fill="#dfe6ea" /><rect x="-6" y="-17" width="12" height="9" fill="#fff" /></>,
  caixa: (c: string) => <><path d="M-15 0v-20h30V0z" fill={c} /><path d="M-15-20l5-6h20l5 6z" fill="#e6c48f" /><path d="M-3-20h6v9h-6z" fill="#fff7e0" /></>,
  carro: (c: string) => <><path d="M-22-4v-7q1-3 6-4l6-8h13l8 8q10 1 11 5v6z" fill={c} /><path d="M-8-15l4-6h4v6zM3-15v-6h3l6 6z" fill="#cfe6f2" /><circle cx="-12" cy="-4" r="4.500" fill="#333" /><circle cx="12" cy="-4" r="4.500" fill="#333" /></>,
  moto: (c: string) => <><path d="M-12-6L-4-15H6l7 9M6-15l-3-8h-4" fill="none" stroke={c} strokeWidth="4" /><path d="M-10-17h10l2 4h-10z" fill="#5c4433" /><circle cx="-13" cy="-6" r="6" fill="#dfe6ea" strokeWidth="2.500" /><circle cx="13" cy="-6" r="6" fill="#dfe6ea" strokeWidth="2.500" /></>,
  caminhao: (c: string) => <><rect x="-22" y="-26" width="28" height="21" fill={c} /><path d="M6-5v-14h8l7 7v7z" fill="#dfe6ea" /><path d="M10-16h4l4 4h-8z" fill="#cfe6f2" /><circle cx="-14" cy="-4" r="4" fill="#333" /><circle cx="13" cy="-4" r="4" fill="#333" /></>,
  celular: (c: string) => <><rect x="-9" y="-34" width="18" height="34" rx="3" fill="#333" /><rect x="-7" y="-30" width="14" height="24" fill="#dff0f4" /><rect x="-5" y="-27" width="10" height="6" fill={c} /><path d="M-5-17h10M-5-13h7" stroke={c} strokeWidth="2" /></>,
  tela: (c: string) => <><rect x="-20" y="-30" width="40" height="25" rx="2" fill="#333" /><rect x="-17" y="-27" width="34" height="19" fill="#dff0f4" /><path d="M-13-12v-5h5v5zM-5-12v-10h5v10zM3-12v-7h5v7z" fill={c} /><path d="M-7 0l2-5H5l2 5z" fill="#8b96a0" /></>,
  chip: (c: string) => <><path d="M-10-4v-26M-3-4v-26M4-4v-26M11-4v-26M-16-10h32M-16-17h32M-16-24h32" stroke="#c9a03e" strokeWidth="2" /><rect x="-12" y="-28" width="24" height="22" rx="1" fill="#39464f" /><rect x="-6" y="-22" width="12" height="10" fill={c} /></>,
  satelite: (c: string) => <><path d="M-24-24h13v12h-13zM11-24h13v12H11z" fill="#4f7fb5" /><path d="M-17.500-24v12M17.500-24v12M-24-18h13M11-18h13" /><rect x="-8" y="-27" width="16" height="18" fill={c} /><path d="M-7-5q7 7 14 0z" fill="#dfe6ea" /><path d="M0-9v5" /></>,
  foguete: (c: string) => <><path d="M-7-6v-20q1-10 7-14 6 4 7 14v20z" fill="#eef2f4" /><path d="M-7-12l-7 10h7zM7-12L14-2H7z" fill={c} /><circle cy="-24" r="3.500" fill="#4f93c4" /><path d="M-4-6h8L0 1z" fill="#efa03a" /></>,
  predio: (c: string) => <><path d="M-13 0v-38h26V0z" fill={c} /><path d="M-9-34h5v5h-5zM-2-34h5v5h-5zM5-34h5v5H5zM-9-25h5v5h-5zM-2-25h5v5h-5zM5-25h5v5H5zM-9-16h5v5h-5zM5-16h5v5H5z" fill="#fff2b8" /><path d="M-3 0v-9h6v9z" fill="#5c4433" /></>,
  casa: (c: string) => <><path d="M-16 0v-17h32V0z" fill="#f1e2bf" /><path d="M-20-16L0-32l20 16z" fill={c} /><path d="M-4 0v-10h8V0z" fill="#5c4433" /><path d="M-13-12h6v6h-6zM7-12h6v6H7z" fill="#cfe6f2" /></>,
  galpao: (c: string) => <><path d="M-22 0v-18Q0-32 22-18V0z" fill={c} /><path d="M-16 0v-12h13V0zM3 0v-12h13V0z" fill="#8b96a0" /><path d="M-16-8h13M-16-4h13M3-8h13M3-4h13" /></>,
  cartao: (c: string) => <><rect x="-19" y="-28" width="38" height="24" rx="3" fill={c} /><path d="M-19-23h38v5h-38z" fill="#333" /><rect x="-15" y="-14" width="8" height="6" rx="1" fill="#e9c15a" /></>,
  moedas: (c: string) => <><path d="M-16-3v-9h14v9zM2-3v-20h14v20z" fill={c} /><path d="M-16-6h14M-16-9h14M2-7h14M2-11h14M2-15h14M2-19h14" /><ellipse cx="-9" cy="-12" rx="7" ry="2.500" fill="#f5dc8c" /><ellipse cx="9" cy="-23" rx="7" ry="2.500" fill="#f5dc8c" /></>,
  aviao: (c: string) => <><path d="M-24-12q2-6 10-6h26q9 1 11 6-3 4-11 4h-28z" fill="#eef2f4" /><path d="M-24-12l-1-13h6l6 8z" fill={c} /><path d="M-4-11L-12 1h6l13-12z" fill={c} /><path d="M-8-15h3M-2-15h3M4-15h3" stroke="#4f93c4" strokeWidth="2.500" /></>,
  solar: (c: string) => <><circle cx="14" cy="-33" r="6" fill="#efc04a" /><path d="M-20-5l7-19h26L7-5z" fill="#3f6ea5" /><path d="M-11-5l7-19M-2-5l7-19M-16.500-14.500h26" stroke="#cfe6f2" /><path d="M-8-5v5M4-5v5" stroke={c} strokeWidth="2" /></>,
  eolica: (c: string) => <><path d="M-2 0l1-26h2l1 26z" fill="#eef2f4" /><g transform="translate(0 -27)"><g className="gira77"><path d="M0 0l-2-15 4 1zM0 0l14 6-3 3zM0 0l-13 7 1-4z" fill={c} /></g><circle r="2" fill="#fff" /></g></>,
  usina: (c: string) => <><path d="M-20 0v-15h22V0z" fill={c} /><path d="M6 0q3-14 0-28h14q-3 14 0 28z" fill="#dfe6ea" /><path d="M8-30q5-6 10 0" fill="none" stroke="#8b96a0" strokeWidth="2" /><path d="M-16-11h5v5h-5zM-7-11h5v5h-5z" fill="#fff2b8" /></>,
  barragem: (c: string) => <><path d="M-22-26h20v26h-20z" fill="#62abd0" /><path d="M-4 0v-30h6L16 0z" fill="#c9d1d8" /><path d="M5-20q8 8 9 20h8v-4q-5-14-17-16z" fill={c} /></>,
  torre: (c: string) => <><path d="M-9 0L-3-36h6L9 0M-8-6L6-18M8-6L-6-18M-14-27h28M-11-20h22" fill="none" stroke={c} strokeWidth="2.200" /><path d="M-14-27q-4 4-8 3M14-27q4 4 8 3" fill="none" /></>,
  trem: (c: string) => <><path d="M-22-5v-19h30q12 2 14 19z" fill={c} /><path d="M-18-20h7v7h-7zM-8-20h7v7h-7zM2-20h7q5 2 7 7H2z" fill="#cfe6f2" /><path d="M-24-1h48" strokeWidth="2" /><circle cx="-14" cy="-4" r="3" fill="#333" /><circle cx="0" cy="-4" r="3" fill="#333" /><circle cx="14" cy="-4" r="3" fill="#333" /></>,
  navio: (c: string) => <><path d="M-24-10h48L18 0h-36z" fill="#39464f" /><path d="M-16-10v-8h9v8zM-7-10v-12H2v12z" fill={c} /><path d="M6-10v-16h11v16z" fill="#eef2f4" /><path d="M8-22h7" stroke="#4f93c4" strokeWidth="2.500" /></>,
  estrada: (c: string) => <><path d="M-22 0L-6-30H6L22 0z" fill="#6c7885" /><path d="M0-2v-7M0-13v-5M0-22v-4" stroke="#fff" strokeWidth="2.500" /><path d="M10-18v-12h12v7H10" fill={c} /></>,
  gota: (c: string) => <><path d="M0-36q14 17 14 24a14 12 0 0 1-28 0q0-7 14-24z" fill="#62abd0" /><path d="M-7-13q0 7 7 8" fill="none" stroke="#fff" strokeWidth="2.500" /><path d="M-4-27h8" stroke={c} /></>,
  prato: (c: string) => <><ellipse cy="-6" rx="21" ry="6" fill="#fff" /><path d="M-13-8q2-10 13-10t13 10z" fill={c} /><circle cx="-4" cy="-12" r="2.500" fill="#7cb98a" /><circle cx="5" cy="-13" r="2" fill="#efc04a" /><path d="M-6-22q-3-4 0-8M4-22q-3-4 0-8" fill="none" stroke="#8b96a0" /></>,
  taca: (c: string) => <><path d="M-11-32h22L2-16v12h6v4H-8v-4h6v-12z" fill="#dff0f4" /><path d="M-7-26H7L0-17z" fill={c} /></>,
  cruz: (c: string) => <><rect x="-18" y="-26" width="36" height="26" rx="4" fill="#fff" /><path d="M-7-26v-5H7v5" fill="none" strokeWidth="2.500" /><path d="M-3-22h6v6h6v6H3v6h-6v-6h-6v-6h6z" fill={c} /></>,
  halter: (c: string) => <><path d="M-14-12h28" stroke="#8b96a0" strokeWidth="4" /><path d="M-22-18h5v12h-5zM-17-23h6V-1h-6zM11-23h6V-1h-6zM17-18h5v12h-5z" fill={c} /></>,
  microfone: (c: string) => <><rect x="-6" y="-35" width="12" height="20" rx="6" fill={c} /><path d="M-11-22q0 12 11 12t11-12M0-10v7M-8 0H8v-3H-8z" fill="none" strokeWidth="2" /></>,
  cama: (c: string) => <><path d="M-22 0v-24M22 0v-14" strokeWidth="3" /><path d="M-22-4v-10h44v10z" fill={c} /><rect x="-19" y="-19" width="12" height="6" rx="2" fill="#fff" /></>,
  sacola: (c: string) => <><path d="M-14 0l2-24h24l2 24z" fill={c} /><path d="M-6-20v-6q6-10 12 0v6" fill="none" strokeWidth="2" /><path d="M-5-10h10" stroke="#fff" strokeWidth="3" /></>
} satisfies Record<string, (c: string) => ReactElement>;

const REGRAS: [RegExp, Forma][] = [
  [/bebida|agua_mineral|suco|vidro|energetico/, 'garrafa'], [/temper|sorvete|geleia|queijo|iogurte|manteiga|doce_leite|sem_lactose|polpa|molho|lacteo|tinta|adesivo|resina/, 'pote'], [/limpeza$|sabonete|cabelo|bucal|cosmetic|protetor|medicament|farmo/, 'frasco'],
  [/moto|scooter/, 'moto'], [/onibus|caminhao|utilitario|residuo|carga_viva/, 'caminhao'], [/smartphone|app_|rede_social|fintech|vestive/, 'celular'],
  [/lancador|reutilizavel|capsula|turismo_espacial|estacao$/, 'foguete'], [/loteamento|condominio_fechado|moradia|financiamento_hab|home_equity|resort/, 'casa'], [/galpoes|shopping/, 'galpao'],
  [/solar/, 'solar'], [/eolica/, 'eolica'], [/hidreletrica|pch/, 'barragem'], [/transmissao$|baterias|recarga/, 'torre'], [/ferrovia|vlt/, 'trem'], [/rodovia/, 'estrada'],
  [/^bar$|noite_musica|festas|casamentos/, 'taca'], [/retiro|pacotes|trabalho|corporativo|pet$/, 'cama']
];
const POR_RAMO: Record<string, [Forma, string]> = {
  industria: ['pacote', '#d98a3d'], montadora: ['carro', '#c9473d'], tecnologia: ['tela', '#4f93c4'], aeroespacial: ['satelite', '#d9a53d'], construtora: ['predio', '#c98a63'], banco: ['moedas', '#e0b23f'], aerea: ['aviao', '#3f78b0'],
  semicondutores: ['chip', '#5c9a55'], energia: ['usina', '#c98a63'], infraestrutura: ['aviao', '#5f8a9a'], restaurante: ['prato', '#c9673d'], clinica: ['cruz', '#d9534a'], academia: ['halter', '#3f78b0'], estudio: ['microfone', '#8a5aa0'], hotel: ['cama', '#5f8fb5'],
  loja: ['sacola', '#c9473d'], agroindustria: ['pacote', '#8fae52'], laticinio: ['pote', '#f3e4b8']
};
const CORES = ['', '#4f93c4', '#5c9a55', '#8a5aa0', '#d9534a', '#3c8f92', '#d98a3d'];
export function formaDoProduto77(tipo: string, produto: string): { f: Forma; cor: string } {
  const [base, cor] = POR_RAMO[tipo] ?? ['caixa', '#c99a5b'];
  const extra: Forma | undefined = /^cartao/.test(produto) ? 'cartao' : tipo === 'infraestrutura' ? (/terminal/.test(produto) ? 'navio' : /agua|dessal/.test(produto) ? 'gota' : undefined) : tipo === 'industria' && /papelao|flexivei|fertiliz|compost|fralda|papel_/.test(produto) ? 'caixa' : undefined;
  const h = [...produto].reduce((s, x) => (s * 31 + x.charCodeAt(0)) >>> 0, 7);
  return { f: extra ?? REGRAS.find(([r]) => r.test(produto))?.[1] ?? base, cor: CORES[h % CORES.length] || cor };
}
export function Desenho77({ tipo, produto }: { tipo: string; produto: string }) {
  const { f, cor } = formaDoProduto77(tipo, produto);
  return <g stroke={K} strokeWidth=".8" strokeLinejoin="round">{FORMAS[f](cor)}</g>;
}

/** A bancada do produto: em obra, um só, com o andaime; à venda, de um a cinco, conforme o que vendeu; fora de linha, vazia. */
export function Bancada77({ tipo, p, progresso, maior }: { tipo: string; p: ProjetoDaEmpresa; progresso: number; maior: number }) {
  const r = rumo77(p), u = p.anos77?.[p.anos77.length - 1], obra = r === 'obra';
  const n = obra ? 1 : r === 'fora' ? 0 : !u ? 1 : Math.max(1, Math.min(5, Math.round((u.r / Math.max(1, maior)) * 5)));
  const xs = [[], [80], [52, 108], [34, 80, 126], [28, 63, 97, 132], [24, 52, 80, 108, 136]][n];
  const fala = obra ? `Em preparo, ${Math.round(progresso * 100)}% pronto` : r === 'fora' ? 'A bancada vazia' : n === 1 ? 'Um na bancada' : `${n} na bancada, pelo que vendeu`;
  return (
    <svg className="bancada77" viewBox="0 0 160 62" role="img" aria-label={fala} data-n77={n}>
      <rect width="160" height="62" className="bancada77__fundo" />
      <path d="M0 52h160v10H0z" className="bancada77__mesa" />
      {xs.map((x, k) => <g key={k} transform={`translate(${x} 52)`} opacity={obra ? 0.35 + progresso * 0.5 : 1}><Desenho77 tipo={tipo} produto={p.produto ?? p.item} /></g>)}
      {obra && <g className="bancada77__andaime"><path d="M48 52V8M112 52V8M48 14h64M48 32h64M48 52l64-20M48 32l64-18" /><rect x="48" y="56" width="64" height="3" /><rect x="48" y="56" width={64 * progresso} height="3" className="bancada77__pronto" /></g>}
    </svg>
  );
}
