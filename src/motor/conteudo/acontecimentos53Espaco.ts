/**
 * VIDA 53 · Fase 7.1 — A SELEÇÃO DE ASTRONAUTAS. Modelo: Escada (a porta).
 *
 * A agência do país abre a seleção (só nos países e nas épocas com programa: docs/VIDA53-FONTES.md). Podem se
 * inscrever o piloto militar da Aeronáutica (anos de voo) e o cientista ou engenheiro com curso superior, entre os 26 e
 * os 46 anos. A chance é pequena e dita antes; quem passa vira astronauta em treinamento (`v53/espaco/astronauta53`).
 */
import type { Conteudo, Ctx } from './base';
import { idade } from '../nucleo';
import { ocupacao, ocupacaoOuNula } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { habilidade } from '../sistemas/frentes';
import { paisDaVida } from '../mundo/vida';
import { anoDe } from '../tempo';
import { programaDoPais53 } from '../v53/espaco/tiposEspaco53';

const TRILHAS_CIENCIA = ['engenharia', 'pesquisa', 'academia', 'medicina', 'tecnologia', 'dados'];
const piloto = (c: Ctx) => c.v.farda403?.corp === 'aeronautica' && (c.v.t - c.v.farda403.tCorp) / 12 >= 5;
const cientista = (c: Ctx) => {
  const tr = c.v.trabalho.atual ? ocupacaoOuNula(c.v.trabalho.atual.ocupacaoId)?.trilha : undefined;
  return !!tr && TRILHAS_CIENCIA.includes(tr) && c.v.educacao.concluidos.some(x => ['superior', 'pos', 'mestrado', 'doutorado', 'residencia'].includes(x.nivel));
};

function aberta(c: Ctx) {
  const a = anoDe(c.v.t);
  const p = programaDoPais53(paisDaVida(c.v), a);
  if (!p || c.v.trabalho.atual?.ocupacaoId === 'astronauta' || c.v.astro53) return undefined;
  if (idade(c.v) < 26 || idade(c.v) > 46) return undefined;
  const pil = piloto(c);
  if (p.soPilotos && !pil) return undefined;
  if (!pil && !cientista(c)) return undefined;
  return { p, pil };
}

/** A chance de passar (as agências recebem milhares por vaga): a vaga do país, a formação, a forma física. */
export function chanceDaSelecao53(c: Ctx): number {
  const x = aberta(c);
  if (!x) return 0;
  const doutor = c.v.educacao.concluidos.some(y => y.nivel === 'doutorado' || y.nivel === 'mestrado');
  const corpo = (c.v.corpo.saude + c.v.corpo.forma) / 200;
  const cabeca = Math.max(habilidade(c.v, 'exatas'), habilidade(c.v, 'ciencias')) / 100;
  return Math.round(Math.min(0.3, x.p.vagas * 0.12 * (0.5 + corpo) * (0.6 + cabeca) * (x.pil ? 1.4 : doutor ? 1.2 : 0.9)) * 1000) / 1000;
}

const SELECAO: Conteudo = {
  id: 'espaco53_selecao', tipo: 'decisao', idade: [26, 46], tema: 'trabalho', repetir: 4, peso: 2,
  quando: c => !!aberta(c),
  titulo: 'A seleção de astronautas',
  texto: c => {
    const x = aberta(c)!;
    return `${x.p.agencia.charAt(0).toUpperCase()}${x.p.agencia.slice(1)} abriu a seleção de astronautas${x.p.cooperacao ? ` — uma vaga, num acordo com ${x.p.cooperacao}` : ''}. ${x.pil ? 'Os seus anos de voo na Aeronáutica contam muito.' : 'Pedem formação científica, saúde de ferro e anos de prova.'} Milhares de pessoas vão se inscrever.`;
  },
  opcoes: [
    { id: 'inscrever', texto: 'Se inscrever', comportamento: { coragem: 1 },
      consequencia: c => `Meses de provas, exames médicos e entrevistas. A chance de passar: ${Math.max(0.1, Math.round(chanceDaSelecao53(c) * 1000) / 10)}%. Se passar, você deixa o trabalho de agora.`,
      resolver: c => {
        const x = aberta(c)!;
        const passou = c.r.chance(chanceDaSelecao53(c));
        if (!passou) return { texto: 'Você chegou à última fase — e o nome que saiu na lista não era o seu. Ficou a carta da agência e o corpo mais forte do que nunca.', memoria: 'Tentou a seleção de astronautas.', relevancia: 'biografia' };
        return { texto: `O telefone tocou numa terça-feira: "${c.v.eu.genero === 'feminino' ? 'Bem-vinda' : 'Bem-vindo'} à turma de astronautas". Você vai treinar para ir ao espaço com ${x.p.agencia}.`, memoria: c.v.eu.genero === 'feminino' ? 'Foi escolhida para ser astronauta.' : 'Foi escolhido para ser astronauta.', relevancia: 'marco', efeito: () => {
          const pil = x.pil;
          contratar(c.v, c.r, ocupacao('astronauta'), 'selecao');
          c.v.astro53 = { degrau: 0, desde: anoDe(c.v.t), piloto: pil, agencia: x.p.agencia, ...(x.p.cooperacao ? { cooperacao: x.p.cooperacao } : {}), missoes: [], livro: [{ ano: anoDe(c.v.t), texto: `${c.v.eu.genero === 'feminino' ? 'Selecionada' : 'Selecionado'} por ${x.p.agencia}.` }], vistos: {} };
        } };
      } },
    { id: 'nao', texto: 'Deixar passar', resolver: () => ({ texto: 'Você leu o edital duas vezes e guardou. Às vezes, olha o céu de noite e pensa nele.', memoria: null }) }
  ]
};

export const ACONTECIMENTOS_53_ESPACO: Conteudo[] = [SELECAO];
