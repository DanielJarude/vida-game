/**
 * VIDA 70 · A CONFERÊNCIA DO DESAFIO: lê a vida e diz quanto falta, se cumpriu, se não dá mais. Conferida a cada passo
 * (`useVida.aplicar`): o prêmio sai na hora em que se cumpre. A vida montada para gravar (`dev57`) e a outra vida do
 * "E se?" (`ramo69`) não premiam.
 */
import type { Vida } from '../tipos';
import { desafio70, type Desafio70 } from '../dados/desafios70';
import { curso } from '../dados/cursos';
import { escrever, idade } from '../nucleo';
import { paisesVisitados70, temDiploma70, ultimoCrime70 } from './verificar70';
import { lerDesafio71 } from '../v71/desafiosLer71';

export interface AndaDesafio70 { d: Desafio70; feito: boolean; perdido: boolean; /** 0 a 1. */ quanto: number; onde: string; prazo: string }

/** As dívidas de banco que contam na fazenda: trocar uma por outra não quita. */
const deBanco = (v: Vida) => v.financas.dividas.filter(d => d.tipo !== 'financiamento_veiculo' && d.tipo !== 'fies').reduce((s, d) => s + Math.max(0, d.saldo), 0);
const anos = (n: number) => `${n} ${n === 1 ? 'ano' : 'anos'}`;
const reais = (n: number) => `R$ ${Math.round(n).toLocaleString('pt-BR')}`;

export function andamento70(v: Vida): AndaDesafio70 | undefined {
  const e = v.desafio70, d = desafio70(e?.id);
  if (!e || !d) return undefined;
  const i = idade(v), passou = Math.floor((v.t - e.desde) / 12);
  const ate = (lim: number) => (i >= lim ? 'O prazo acabou' : `Faltam ${anos(lim - i)}`);
  const r = (feito: boolean, perdido: boolean, quanto: number, onde: string, prazo: string): AndaDesafio70 => ({ d, feito: !!e.cumprido || feito, perdido: !e.cumprido && !feito && (perdido || !!v.morte), quanto: Math.max(0, Math.min(1, e.cumprido || feito ? 1 : quanto)), onde, prazo });
  const tem = (id?: string) => !!id && v.financas.bens.some(b => b.id === id);
  switch (d.id) {
    case 'primeira': {
      const naFaculdade = !!v.educacao.matricula && curso(v.educacao.matricula.cursoId)?.nivel === 'superior';
      return r(temDiploma70(v, 'superior'), i >= 27, naFaculdade ? 0.7 : v.educacao.escolaridade === 'medio' ? 0.5 : Math.min(0.45, (i - 12) / 14), naFaculdade ? 'Na faculdade' : 'Ainda sem faculdade', ate(27));
    }
    case 'garagem': { const n = Math.round(v.notoriedade?.valor ?? 0); return r(n >= 38, i >= 32, n / 38, n < 8 ? 'Quase ninguém conhece você' : n < 25 ? 'Conhecem você na cidade' : 'O nome já passa da sua cidade', ate(32)); }
    case 'zero': { const n = Math.max(0, v.financas.conta); return r(v.moradia.tipo === 'propria', i >= 35, n / 60000, `${reais(n)} guardados`, ate(35)); }
    case 'herdeira': return r(tem(e.alvo) && passou >= 8, !tem(e.alvo), passou / 8, tem(e.alvo) ? (passou < 1 ? 'A casa acabou de ficar com você' : `A casa é sua há ${anos(passou)}`) : 'A casa foi embora', `Faltam ${anos(Math.max(0, 8 - passou))}`);
    case 'recomeco': {
      const f = e.alvo ? v.pessoas[e.alvo] : undefined, vin = e.alvo ? v.vinculos[e.alvo] : undefined;
      const crime = (ultimoCrime70(v) ?? 0) > e.desde, perto = !!f?.vivo && !!vin && (vin.proximidade >= 60 || vin.convivio.includes('casa'));
      return r(!crime && passou >= 10 && perto, crime || !f?.vivo, (Math.min(10, passou) / 10) * 0.6 + (vin ? Math.min(60, vin.proximidade) / 60 : 0) * 0.4,
        crime ? 'Houve outro crime' : `${anos(Math.min(10, passou))} sem crime; ${f?.nome ?? 'sua filha'} ${perto ? 'está por perto' : (vin?.proximidade ?? 0) >= 30 ? 'começa a confiar' : 'ainda está distante'}`, passou >= 10 ? 'Agora é com ela' : `Faltam ${anos(10 - passou)}`);
    }
    case 'ultima': {
      const n = (v.caminhos.palmares ?? []).filter(x => x.tipo === 'titulo' && x.t > e.desde).length, c = v.caminhos.esporte;
      return r(n > 0, !c || c.fase === 'encerrada', c?.espaco === 'titular' ? 0.6 : 0.3, c && c.fase !== 'encerrada' ? `${c.clube}, ${c.espaco === 'titular' ? 'no time titular' : 'no banco'}` : 'A carreira acabou', 'Até pendurar as chuteiras');
    }
    case 'fazenda': {
      const s = deBanco(v), z = e.base ?? 1, b = v.financas.bens.find(x => x.id === e.alvo);
      const gado = b && 'rural' in b ? (b.rural?.rebanhos ?? []).reduce((n, x) => n + x.cabecas, 0) : 0;
      return r(tem(e.alvo) && s < 1 && gado >= 100, !tem(e.alvo) || passou >= 5, 1 - s / z, tem(e.alvo) ? (s < 1 ? (gado >= 100 ? 'A dívida acabou' : `A dívida acabou, mas faltam vacas no pasto (${gado} de 100)`) : `Faltam ${reais(s)}`) : 'A terra foi vendida', `Faltam ${anos(Math.max(0, 5 - passou))}`);
    }
    case 'estrada': { const n = paisesVisitados70(v).length - (e.base ?? 0); return r(n >= 10, i >= 70, n / 10, `${n} ${n === 1 ? 'país' : 'países'} de dez`, ate(70)); }
    // VIDA 71: as oito das frentes novas.
    default: { const x = lerDesafio71(v, e, d.id, i, passou); return r(x.feito, x.perdido, x.quanto, x.onde, x.prazo ?? ate(x.ate ?? 99)); }
  }
}

/** Marca o desafio que acabou de se cumprir (ou de se perder). Devolve a mesma vida quando nada mudou. */
export function conferirDesafio70(v: Vida): Vida {
  const e = v.desafio70;
  if (!e || e.cumprido || e.perdido || v.dev57 || v.ramo69) return v;
  const a = andamento70(v);
  if (!a || (!a.feito && !a.perdido)) return v;
  const x = structuredClone(v);
  if (a.feito) {
    x.desafio70!.cumprido = x.t;
    escrever(x, { texto: `Cumpriu o que parecia longe: ${a.d.objetivo.charAt(0).toLowerCase()}${a.d.objetivo.slice(1)}.`, relevancia: 'marco', tema: 'escolha', tom: 'bom', chave: 'desafio70' });
  } else x.desafio70!.perdido = x.t;
  return x;
}
