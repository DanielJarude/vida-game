/**
 * VIDA 40 · item 10 — O ESPIÃO. A profissão (concurso para o serviço de inteligência do país: oficial de inteligência →
 * agente de campo → chefe de estação, em `dados/ocupacoes`) e o que só ela tem: as missões, as fontes, a cobertura e o
 * segredo. O jogo conta o que acontece, nunca o como.
 *
 *   A AGÊNCIA    o nome é o do país e da época (no Brasil: o SFICI até 1964, o SNI de 1964 a 1990 — o órgão da ditadura —,
 *                a SAE/SSI nos anos 1990, a ABIN desde 1999 (Lei 9.883/1999); nos EUA, a CIA desde 1947; no Reino Unido, o
 *                MI6 (SIS); na França, a DGSE; na Alemanha, o BND; em Portugal, o SIS; na Espanha, o CNI; na Itália, a AISE;
 *                em Israel, o Mossad). Nos anos da Guerra Fria (1947–1991), o trabalho é outro.
 *   AS MISSÕES   análise, recrutar uma fonte, vigilância, infiltração, contraespionagem, operação no exterior — uma de cada
 *                por ano, com risco dito antes. O sucesso conta para subir; o fracasso expõe
 *   AS FONTES    gente com nome que passa informação (e que pode ser descoberta)
 *   A COBERTURA  a exposição (0..100): alta, a identidade cai — no exterior com cobertura diplomática, a expulsão; sem ela,
 *                a prisão (e, às vezes, a troca por outro preso)
 *   O SEGREDO    ninguém em casa pode saber: a cabeça e o casamento sentem
 *   A TENTAÇÃO   a proposta de vender segredos (o agente duplo): o dinheiro por fora — e a traição, se descoberta, é crime
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, idade, moraCom } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { paisDaCidade } from '../dados/lugares';
import { criarPessoa, vincular } from '../pessoas';
import { prender, abrirProcesso } from '../sistemas/justica';
import { movimentoPorFora } from '../sistemas/porFora';

export type Missao40 = 'analise' | 'recrutar' | 'vigilancia' | 'infiltracao' | 'contra' | 'exterior';
export const MISSOES40: Record<Missao40, { nome: string; sobre: string; risco: number; exposicao: number; minimo: 0 | 1 | 2 }> = {
  analise: { nome: 'Um relatório de análise para o governo', sobre: 'Ler o que outros não leram: o trabalho de mesa que decide muita coisa.', risco: 0.05, exposicao: 0, minimo: 0 },
  recrutar: { nome: 'Recrutar uma fonte', sobre: 'Convencer alguém de dentro a contar o que sabe.', risco: 0.2, exposicao: 6, minimo: 0 },
  vigilancia: { nome: 'Vigiar um alvo por semanas', sobre: 'A rotina de alguém, de longe, sem ser visto.', risco: 0.2, exposicao: 5, minimo: 1 },
  infiltracao: { nome: 'Infiltrar-se numa organização', sobre: 'Meses vivendo outra vida, com outro nome.', risco: 0.35, exposicao: 12, minimo: 1 },
  contra: { nome: 'Caçar um espião estrangeiro (contraespionagem)', sobre: 'Achar quem, no seu país, trabalha para outro.', risco: 0.3, exposicao: 6, minimo: 1 },
  exterior: { nome: 'Uma operação no exterior', sobre: 'Outro país, outra língua, nenhuma rede de proteção.', risco: 0.4, exposicao: 15, minimo: 2 }
};

export interface Espiao40 { exposicao: number; missoes: number; sucessos: number; fontes: string[]; feitas?: { ano: number; ids: Missao40[] }; duplo?: number; proposta?: number; queimado?: number; historico: { t: number; texto: string }[] }
export type OpEspiao40 = { o: 'espiao40'; acao: 'missao'; missao: Missao40; cobertura: boolean } | { o: 'espiao40'; acao: 'proposta'; aceitar: boolean };

const TRILHA = new Set(['oficial_inteligencia', 'agente_campo', 'chefe_estacao']);
export const ehEspiao40 = (v: Vida) => TRILHA.has(v.trabalho.atual?.ocupacaoId ?? '');
const degrau = (v: Vida) => (v.trabalho.atual?.ocupacaoId === 'chefe_estacao' ? 2 : v.trabalho.atual?.ocupacaoId === 'agente_campo' ? 1 : 0);
const garantir = (v: Vida): Espiao40 => (v.espiao40 ??= { exposicao: 0, missoes: 0, sucessos: 0, fontes: [], historico: [] });
const nota = (e: Espiao40, t: number, texto: string) => { e.historico.push({ t, texto }); if (e.historico.length > 40) e.historico.splice(0, e.historico.length - 40); };

/** A agência do país, no ano. */
export function agencia40(v: Vida): string {
  const p = paisDaCidade(v.moradia.municipioId).toUpperCase();
  const a = anoDe(v.t);
  if (p === 'BR') return a < 1964 ? 'o SFICI (Serviço Federal de Informações e Contrainformação)' : a < 1990 ? 'o SNI (Serviço Nacional de Informações)' : a < 2000 ? 'a Subsecretaria de Inteligência' : 'a ABIN (Agência Brasileira de Inteligência)';
  const outras: Record<string, string> = { US: a >= 1947 ? 'a CIA' : 'o serviço de inteligência', GB: 'o MI6 (Secret Intelligence Service)', FR: a >= 1982 ? 'a DGSE' : 'o SDECE', DE: a >= 1956 ? 'o BND' : 'o serviço de inteligência', PT: 'o SIS', ES: a >= 2002 ? 'o CNI' : 'o CESID', IT: a >= 2007 ? 'a AISE' : 'o SISMI', IL: 'o Mossad' };
  return outras[p] ?? 'o serviço de inteligência do país';
}
export const guerraFria40 = (v: Vida) => { const a = anoDe(v.t); return a >= 1947 && a <= 1991; };

export function disponibilidadeEspiao40(v: Vida, op: OpEspiao40): Veredito {
  if (!ehEspiao40(v)) return bloqueio('requisito', 'É trabalho de quem é do serviço de inteligência.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Preso, não.');
  const e = v.espiao40;
  if (op.acao === 'proposta') return e?.proposta !== undefined && anoDe(e.proposta) === anoDe(v.t) ? PERMITIDO : bloqueio('impossivel', 'Ninguém propôs nada.');
  const m = MISSOES40[op.missao];
  if (!m) return bloqueio('impossivel', 'Essa missão não existe.');
  if (degrau(v) < m.minimo) return bloqueio('requisito', m.minimo === 2 ? 'Operação no exterior é para quem chefia uma estação.' : 'Isso é trabalho de agente de campo.');
  if (e?.feitas?.ano === anoDe(v.t) && e.feitas.ids.includes(op.missao)) return bloqueio('incompativel', 'Uma de cada por ano.');
  if (e?.queimado !== undefined && v.t - e.queimado < 24 && op.missao !== 'analise') return bloqueio('incompativel', 'Com a identidade queimada, só trabalho de mesa por um tempo.');
  return PERMITIDO;
}

export function fazerEspiao40(v: Vida, op: OpEspiao40): string {
  const e = garantir(v);
  const ano = anoDe(v.t);
  if (op.acao === 'proposta') {
    e.proposta = undefined;
    if (!op.aceitar) { nota(e, v.t, 'Recusou vender segredos a um serviço estrangeiro (e reportou).'); return 'Você recusou e reportou a abordagem. Na agência, isso conta.'; }
    e.duplo = v.t;
    const valor = Math.round(120000 / 10) * 10;
    movimentoPorFora(v, 'corrupcao', valor);
    nota(e, v.t, 'Passou a vender segredos a um serviço estrangeiro.');
    escrever(v, { texto: 'Aceitou o envelope: passou a vender segredos a um serviço estrangeiro. Agente duplo.', relevancia: 'biografia', tema: 'escolha', tom: 'ruim', escolha: true });
    return `${fmt(valor)} numa conta que não é sua no papel. A partir de agora, você trabalha para dois lados — e um deles mata quem trai.`;
  }
  const m = MISSOES40[op.missao];
  e.feitas = e.feitas?.ano === ano ? e.feitas : { ano, ids: [] };
  e.feitas.ids.push(op.missao);
  e.missoes++;
  const r = rngDe(v.id, 'espiao40', op.missao, v.t);
  const chance = clamp(0.72 + degrau(v) * 0.06 - m.risco * 0.6 - e.exposicao / 300 + (op.cobertura ? 0.04 : 0), 0.15, 0.95);
  v.mente.estresse = clamp(v.mente.estresse + 2 + Math.round(m.risco * 10));
  // O segredo: em casa, ninguém pode saber.
  for (const p of moraCom(v)) { const vin = v.vinculos[p.id]; if (vin && m.risco >= 0.2) vin.tensao = clamp(vin.tensao + 2); }
  if (r.chance(chance)) {
    e.sucessos++;
    e.exposicao = clamp(e.exposicao + Math.round(m.exposicao * 0.4));
    if (v.trabalho.atual) v.trabalho.atual.desempenho = clamp((v.trabalho.atual.desempenho ?? 60) + 4);
    let extra = '';
    if (op.missao === 'recrutar' && e.fontes.length < 5) {
      const pe = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(-10, 15), 25, 70), municipioId: v.moradia.municipioId, ocupacao: r.pick(['funcionário de um ministério', 'assessor de embaixada', 'engenheiro de uma estatal', 'executivo de uma multinacional']) });
      vincular(v, pe, { origem: 'apresentado', proximidade: 30, estagio: 'conhecido' });
      e.fontes.push(pe.id);
      extra = ` ${pe.nome} passou a ser sua fonte.`;
    }
    const texto = `${m.nome}: missão cumprida.${extra}${guerraFria40(v) && op.missao !== 'analise' ? ' Em plena Guerra Fria, cada informação vale um mundo.' : ''}`;
    nota(e, v.t, texto);
    if (op.missao === 'exterior' || op.missao === 'contra') escrever(v, { texto: `Uma operação que nunca vai aparecer no jornal: ${m.nome.toLowerCase()}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
    return texto;
  }
  e.exposicao = clamp(e.exposicao + m.exposicao);
  if (op.missao === 'recrutar' && e.fontes.length && r.chance(0.3)) { const f = e.fontes.shift()!; nota(e, v.t, `${v.pessoas[f]?.nome ?? 'Uma fonte'} foi descoberta pelo outro lado.`); }
  if (e.exposicao >= 60 || (op.missao === 'exterior' && r.chance(0.35))) {
    e.queimado = v.t; e.exposicao = 30;
    if (op.missao === 'exterior') {
      if (op.cobertura) {
        const texto = 'A identidade caiu no exterior. Com cobertura diplomática, a saída foi a expulsão do país (persona non grata) — de volta para casa, queimado.';
        nota(e, v.t, texto); escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'ruim' }); return texto;
      }
      prender(v, v.t + r.int(6, 30), 'fechado', 'preventiva');
      const texto = 'Preso no exterior, sem cobertura diplomática. O seu país não reconhece você oficialmente; sobra esperar uma troca de prisioneiros.';
      nota(e, v.t, texto); escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'ruim' }); return texto;
    }
    const texto = `${m.nome}: a sua identidade ficou exposta. Dois anos de trabalho de mesa até esfriar.`;
    nota(e, v.t, texto); return texto;
  }
  const texto = `${m.nome}: não deu. Ninguém se feriu, mas alguém viu o seu rosto.`;
  nota(e, v.t, texto);
  return texto;
}

/** O ano do espião: a cobertura esfria, a tentação aparece, o agente duplo pode ser descoberto. */
export function anoDoEspiao40(v: Vida): void {
  const e = v.espiao40;
  if (!e) return;
  e.exposicao = clamp(e.exposicao - 10);
  const r = rngDe(v.id, 'espiao40:ano', anoDe(v.t));
  if (!ehEspiao40(v)) return;
  if (e.duplo !== undefined) {
    movimentoPorFora(v, 'corrupcao', 80000);
    if (r.chance(0.12 + (v.t - e.duplo) / 12 * 0.03)) {
      e.duplo = undefined;
      abrirProcesso(v, r, 'corrupcao');
      escrever(v, { texto: 'A contraespionagem chegou até você: o agente duplo foi descoberto. Processo por traição.', relevancia: 'marco', tema: 'trabalho', tom: 'ruim' });
    }
    return;
  }
  if (degrau(v) >= 1 && e.proposta === undefined && r.chance(0.12)) {
    e.proposta = v.t;
    escrever(v, { texto: 'Num café, um homem educado de outro país fez uma proposta: dinheiro, muito, em troca do que você sabe.', relevancia: 'biografia', tema: 'trabalho' });
  }
}

import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
registrarExtra38(['espiao40'], disponibilidadeEspiao40 as never, fazerEspiao40 as never);
registrarGanchoDoAno39(v => anoDoEspiao40(v));
