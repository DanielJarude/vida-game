/**
 * VIDA 53 · Fase 1: seguidores por perfil de fama. Quatro jogadores com a carreira fixa (o palmarés já feito, a
 * seleção, a liga), oito anos de redes (Instagram, 3 posts por ano) e a notoriedade andando como no jogo.
 * Referências do dono do jogo: craque mundial 20–150 mi; campeão continental titular 2–15 mi; ídolo nacional
 * 500 mil–3 mi; Série B abaixo de 300 mil.
 *
 *   (empacotar com scratchpad/bundle.cjs) && node <saida>.cjs
 */
import '../../src/motor/sistemas/extrasCarregar53';
import { adulto } from '../../src/motor/__tests__/cenarios';
import { executar, disponibilidade } from '../../src/motor/acoes';
import { podeTentar } from '../../src/motor/plausibilidade';
import { transacao } from '../../src/motor/nucleo';
import { processarRedes, conteudosPossiveis } from '../../src/motor/sistemas/redes';
import { processarNotoriedade } from '../../src/motor/sistemas/notoriedade';
import { contaAtiva, seguidoresEmPalavras } from '../../src/motor/sistemas/redesBase';
import { alcanceDoNome53 } from '../../src/motor/v53/fama/alcance53';
import { paisDaCidade } from '../../src/motor/dados/lugares';
import type { ConquistaEsportiva, Vida } from '../../src/motor/tipos';

const rede = (oque: string, extra: Record<string, unknown> = {}) => ({ tipo: 'rede', op: { oque, ...extra } }) as Parameters<typeof executar>[1];

interface Perfil { nome: string; cidade: string; clube: string; nivel: 1 | 2 | 3 | 4; rep: number; selecao: number; feitos: (ano: number) => Omit<ConquistaEsportiva, 't' | 'modalidade' | 'ano'>[] }
const tit = (competicaoId: string, competicao: string): Omit<ConquistaEsportiva, 't' | 'modalidade' | 'ano'> => ({ tipo: 'titulo', competicao, competicaoId, papel: 'protagonista', texto: `Campeão: ${competicao}` });
const PERFIS: Perfil[] = [
  { nome: 'craque mundial', cidade: 'es:madri', clube: 'Real Madrid', nivel: 4, rep: 92, selecao: 60, feitos: k => [
    ...(k % 2 === 0 ? [tit('cont:UEFA', 'Liga dos Campeões')] : []), ...(k === 3 ? [tit('mundial:clubes', 'Mundial de Clubes')] : []),
    ...(k === 4 ? [{ tipo: 'premio' as const, competicao: 'Bola de Ouro', competicaoId: 'premio:bola_de_ouro', texto: 'Bola de Ouro' }] : []), tit('liga:ES:4', 'LaLiga')] },
  { nome: 'campeão continental titular', cidade: 'rio-de-janeiro-rj', clube: 'Flamengo', nivel: 4, rep: 80, selecao: 12, feitos: k => [...(k === 2 ? [tit('cont:CONMEBOL', 'Copa Libertadores')] : []), ...(k === 5 ? [tit('copa:BR', 'Copa do Brasil')] : [])] },
  { nome: 'ídolo nacional', cidade: 'porto-alegre-rs', clube: 'Grêmio', nivel: 4, rep: 76, selecao: 0, feitos: k => (k === 3 ? [tit('liga:BR:4', 'Série A')] : []) },
  { nome: 'Série B', cidade: 'belem-pa', clube: 'Remo', nivel: 3, rep: 55, selecao: 0, feitos: () => [] }
];

function viver(p: Perfil, s: number) {
  let v: Vida = transacao(adulto(24, { semente: 700 + s, municipioId: 'sao-paulo-sp' }), x => {
    x.caminhos.esporte = { modalidade: 'futebol', fase: 'profissional', clube: p.clube, nivel: p.nivel, tInicio: x.t - 72, tFase: x.t - 60, lesoes: 0, municipioId: p.cidade, reputacao: p.rep, espaco: 'titular', contratoAte: x.t + 120, posicao: 'atacante', temporadas: [], ...(p.selecao ? { selecao: { jogos: p.selecao, gols: 10, tUltima: x.t, convocacoes: p.selecao } } : {}) } as never;
    x.caminhos.palmares = [];
    x.financas.conta = 1e7;
  }).vida;
  for (let k = 0; k < 3; k++) v = transacao(v, x => processarNotoriedade(x)).vida;
  v = executar(v, rede('criar', { plataforma: 'instagram' })).vida;
  const inicio = contaAtiva(v, 'instagram')?.seguidores ?? 0;
  for (let k = 0; k < 8; k++) {
    v = transacao(v, x => { for (const f of p.feitos(k)) x.caminhos.palmares!.push({ ...f, modalidade: 'futebol', ano: 2020 + k, t: x.t } as ConquistaEsportiva); if (x.caminhos.esporte?.selecao) x.caminhos.esporte.selecao.tUltima = x.t; }).vida;
    for (let i = 0; i < 3; i++) {
      const temas = conteudosPossiveis(v, 'instagram');
      if (!temas.length) break;
      const a = rede('publicar', { plataforma: 'instagram', tema: temas[(i + k) % temas.length].tema });
      if (!podeTentar(disponibilidade(v, a))) break;
      v = executar(v, a).vida;
    }
    v = transacao(v, x => { x.t += 12; processarNotoriedade(x); processarRedes(x); }).vida;
  }
  return { inicio, fim: contaAtiva(v, 'instagram')?.seguidores ?? 0, fama: v.notoriedade?.valor ?? 0, alcance: alcanceDoNome53(v).alcance };
}

console.log('país de es:madri =', paisDaCidade('es:madri'));
for (const p of PERFIS) {
  const rs = Array.from({ length: 9 }, (_, s) => viver(p, s));
  const fins = rs.map(r => r.fim).sort((a, b) => a - b);
  console.log(`${p.nome.padEnd(30)} alcance ${rs[0].alcance.padEnd(12)} fama ${Math.round(rs[4].fama)} · ao abrir a conta ${seguidoresEmPalavras(rs[4].inicio).padEnd(10)} · 8 anos depois: mediana ${seguidoresEmPalavras(fins[4]).padEnd(10)} (${seguidoresEmPalavras(fins[0])} a ${seguidoresEmPalavras(fins[8])})`);
}
