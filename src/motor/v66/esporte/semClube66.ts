/**
 * VIDA 66 · O ANO SEM CLUBE. A espera deixou de ser só esperar: dá para treinar por conta (a forma), fazer teste num clube
 * de verdade, ou descer de divisão com cláusula de saída. A base (`sistemas/esporte`) continua dona do mercado, da proposta
 * e do fim da carreira; aqui se escreve a forma, que ela lê no prazo (`prazoSemClube66`) e na chance do empresário
 * (`chanceDeProcurar66`). Toda proposta sai pela mesma porta (`portaDoClube66`) e é assinada pelo caminho de sempre.
 */
import type { CarreiraEsportiva, PropostaDeClube, Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { economiaLocal, municipio, paisDaCidade } from '../../dados/lugares';
import { cap66 } from './comum66';
import { aoClube, noClube, oClube } from '../../dados/clubes';
import { habilidade } from '../../sistemas/frentes';
import { lancar } from '../../sistemas/extrato';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { lesaoAtiva, lesionar } from '../../sistemas/lesoes';
import { perfilDe } from '../../sistemas/perfisEsportivos';
import {
  augeDe, barraDeTitular, chanceDeProcurar66, criarProposta, divisaoDe, nivelQueOMercadoOferece, portaDoClube66, prazoDeContrato, prazoSemClube66, propostaNaMesa, salarioDoContrato, ultimoClubeDe
} from '../../sistemas/esporte';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { rodizio53 } from '../../v53/vistos53';
import { clubesDaFonte66, type SemClube66 } from './tipos66';

type Nivel = 1 | 2 | 3 | 4;
export type Treino66 = 'manter' | 'preparador' | 'forte';
export type OpSemClube66 =
  | { o: 'semclube66'; acao: 'treinar'; modo: Treino66 }
  | { o: 'semclube66'; acao: 'teste'; clube: string; nivel: number }
  | { o: 'semclube66'; acao: 'descer' };

const custo = (v: Vida, x: number) => Math.round(x * economiaLocal(v.moradia.municipioId).custo / 10) * 10;

/** O atleta sem clube de agora (nem suspenso, nem no tênis, que não tem clube), com a data em que a espera começou. */
export function semClubeDe66(v: Vida): { e: CarreiraEsportiva; desde: number } | undefined {
  const e = v.caminhos.esporte;
  if (!e || e.fase !== 'profissional' || e.modalidade === 'tenis' || v.trabalho.atual || !ultimoClubeDe(e)) return undefined;
  if (e.suspensoAte !== undefined && v.t < e.suspensoAte) return undefined;
  return { e, desde: v.fatos['esp_sem_clube'] ?? ultimoClubeDe(e)!.ate };
}
/** O registro da espera (sem gravar: a tela lê por aqui). */
export function ler66(v: Vida, desde: number): SemClube66 {
  const s = v.esp66?.semClube;
  return s && s.desde === desde ? s : { desde, forma: 62, feitas: {}, testes: [] };
}
function gravar(v: Vida, desde: number): SemClube66 {
  // Save antigo sem a data: a espera passa a valer a partir do que o último clube diz.
  v.fatos['esp_sem_clube'] ??= desde;
  return ((v.esp66 ??= {}).semClube = ler66(v, desde));
}

export const TREINOS66: Record<Treino66, { nome: string; sobre: string; forma: number; preco: number }> = {
  manter: { nome: 'Treinar por conta, na praça e na academia', sobre: 'Forma +12. De graça e sem risco.', forma: 12, preco: 0 },
  preparador: { nome: 'Pagar um preparador por três meses', sobre: 'Forma +24, e a técnica sobe um pouco.', forma: 24, preco: 2400 },
  forte: { nome: 'Treinar dobrado, sozinho', sobre: 'Forma +22, de graça. Uma em sete vezes termina em lesão leve.', forma: 22, preco: 0 }
};
export const precoDoTreino66 = (v: Vida, m: Treino66) => custo(v, TREINOS66[m].preco);
export const precoDoTeste66 = (v: Vida, municipioId: string) => (municipioId === v.moradia.municipioId ? 0 : custo(v, 450));

export interface Teste66 { clube: string; municipioId: string; nivel: Nivel; chance: number; preco: number; feito?: boolean }
/** Os clubes que abrem teste para você neste ano: até três, do nível do último clube para baixo (os mesmos o ano inteiro). */
export function testesDoAno66(v: Vida): Teste66[] {
  const x = semClubeDe66(v);
  if (!x) return [];
  const { e, desde } = x, s = ler66(v, desde), ult = ultimoClubeDe(e)!, ano = anoDe(v.t);
  const r = rngDe(v.id, 'semclube66_testes', ano);
  const pais = paisDaCidade(e.municipioId);
  const cand = perfilDe(e.modalidade).estrutura === 'clube'
    ? clubesDaFonte66(v, e).filter(c => c.pais === pais && c.clube !== ult.clube)
    : ([4, 3, 2, 1] as Nivel[]).map(nivel => ({ clube: e.clube, municipioId: e.municipioId, nivel }));
  const out: Teste66[] = [];
  for (const nivel of [ult.nivel, ult.nivel - 1, ult.nivel - 2]) {
    const n = Math.max(1, nivel) as Nivel;
    const lista = cand.filter(c => c.nivel === n && !out.some(o => o.clube === c.clube && o.nivel === n));
    if (!lista.length) continue;
    const c = lista[Math.floor(r.next() * lista.length)];
    out.push({ clube: c.clube, municipioId: c.municipioId, nivel: n, chance: chanceDoTeste66(v, e, n, s.forma), preco: precoDoTeste66(v, c.municipioId), feito: s.testes.some(t => t.clube === c.clube && t.nivel === n && anoDe(t.t) === ano) });
  }
  return out;
}
/** O teste olha o que se joga hoje: a técnica contra a da divisão, a forma, a idade. O nome no mercado não entra. */
export function chanceDoTeste66(v: Vida, e: CarreiraEsportiva, nivel: number, forma: number): number {
  const passou = Math.max(0, idade(v) - augeDe(v, e) - 1);
  return Math.round(clamp(0.45 + (habilidade(v, e.modalidade) - barraDeTitular(e.modalidade, nivel)) / 28 + (forma - 60) / 130 - passou * 0.07, 0.05, 0.9) * 100) / 100;
}

/** A divisão menor que aceita você hoje, com a cláusula (nada, se nem o mercado nem a forma sustentam). */
export function descida66(v: Vida): { nivel: Nivel; ok: boolean } | undefined {
  const x = semClubeDe66(v);
  if (!x) return undefined;
  const oferta = nivelQueOMercadoOferece(v, x.e);
  const nivel = Math.max(1, Math.min(ultimoClubeDe(x.e)!.nivel, oferta || 1) - 1) as Nivel;
  return { nivel, ok: oferta >= 1 || ler66(v, x.desde).forma >= 70 };
}

/** A proposta que ainda se pode responder: sem a porta (recusada, vencida), ela não prende mais ninguém. */
function mesa66(v: Vida, e: CarreiraEsportiva) {
  const p = propostaNaMesa(v), porta = p && v.caminhos.oportunidades.find(o => o.tipo === 'convite' && o.dominio === e.modalidade);
  return porta ? { p: p!, porta } : undefined;
}

/** O que o cartão mostra antes de qualquer escolha. */
export function leituraSemClube66(v: Vida) {
  const x = semClubeDe66(v);
  if (!x) return undefined;
  const { e, desde } = x, s = ler66(v, desde), pais = paisDaCidade(e.municipioId);
  const oferta = nivelQueOMercadoOferece(v, e);
  const prazo = v.fatos['esp_sem_clube'] !== undefined ? prazoSemClube66(v) : desde + 12;
  return {
    forma: s.forma, treinou: s.feitas['treino'] === anoDe(v.t), oferta, divisao: oferta >= 1 ? divisaoDe(e.modalidade, Math.min(oferta, 4), pais) : undefined,
    chance: oferta >= 1 ? chanceDeProcurar66(v, e) : 0, prazo: anoDe(Math.max(prazo, v.t)), esticou: prazo > desde + 12, ultimo: s.ultimo, proposta: mesa66(v, e)?.p, porta: mesa66(v, e)?.porta, testes: testesDoAno66(v), descida: descida66(v)
  };
}

export function dispSemClube66(v: Vida, op: OpSemClube66): Veredito {
  const x = semClubeDe66(v);
  if (!x) return bloqueio('requisito', 'Só para atleta sem clube.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const s = ler66(v, x.desde), ano = anoDe(v.t), l = lesaoAtiva(v);
  if (op.acao === 'treinar') {
    if (!TREINOS66[op.modo]) return bloqueio('impossivel', 'Esse treino não existe.');
    if (s.feitas['treino'] === ano) return bloqueio('incompativel', 'O treino deste ano já foi escolhido.');
    if (op.modo === 'forte' && l) return bloqueio('incompativel', `Com lesão (${l.lesao.parte}), treinar dobrado não.`);
    const p = precoDoTreino66(v, op.modo);
    return p ? vereditoDePagar(v, p, 'O preparador custa') : PERMITIDO;
  }
  if (mesa66(v, x.e)) return bloqueio('incompativel', 'Há uma proposta esperando a sua resposta.');
  if (op.acao === 'teste') {
    const c = testesDoAno66(v).find(t => t.clube === op.clube && t.nivel === op.nivel);
    if (!c) return bloqueio('impossivel', 'Esse clube não abriu teste neste ano.');
    if (c.feito) return bloqueio('incompativel', 'O teste deste ano nesse clube já foi.');
    if (s.testes.filter(t => anoDe(t.t) === ano).length >= 2) return bloqueio('incompativel', 'Dois testes por ano: a janela fechou.');
    if (l && l.lesao.gravidade >= 2) return bloqueio('incompativel', `Com lesão (${l.lesao.parte}), nenhum clube faz teste.`);
    return c.preco ? vereditoDePagar(v, c.preco, 'A viagem custa') : PERMITIDO;
  }
  if (s.feitas['descer'] === ano) return bloqueio('incompativel', 'O empresário já procurou a divisão menor neste ano.');
  return descida66(v)!.ok ? PERMITIDO : bloqueio('requisito', `Hoje nenhum clube assina sem ver você jogar. Com forma 70 (está em ${s.forma}) um clube menor aceita; ou passe num teste.`);
}

function porNaMesa(v: Vida, e: CarreiraEsportiva, c: { clube: string; municipioId: string; nivel: Nivel }, espaco: 'titular' | 'reserva', origem: string, extra: Partial<PropostaDeClube> = {}, fator = 1): PropostaDeClube {
  const pais = paisDaCidade(c.municipioId);
  const sal = (como: 'titular' | 'reserva') => Math.round(salarioDoContrato(v, e, c.nivel, como, c.clube, pais) * fator / 10) * 10;
  const p: PropostaDeClube = {
    id: `pc${v.t}s66${Math.floor(rngDe(v.id, 'semclube66_id', c.clube, v.t).next() * 1e6)}`, clube: c.clube, municipioId: c.municipioId, nivel: c.nivel, meses: prazoDeContrato({ ...e, nivel: c.nivel }, 12), espaco,
    salario: sal(espaco), salarioTitular: sal('titular'), t: v.t, validaAte: v.t + 11, origem: 'sem_clube', ...extra
  };
  e.proposta = p;
  const quem = perfilDe(e.modalidade).estrutura === 'clube' ? `${cap66(oClube(c.clube))}, de ${municipio(c.municipioId).nome},` : 'A equipe';
  portaDoClube66(v, e, { bonus: c.nivel, texto: `${quem} ${origem}: ${divisaoDe(e.modalidade, c.nivel, pais)}, ${dinheiro(p.salario)} por mês, ${p.meses >= 24 ? `${p.meses / 12} anos` : 'um ano'} de contrato${espaco === 'titular' ? ', para jogar' : ', para brigar por posição'}${p.saida66 ? ', com cláusula de saída' : ''}.` });
  return p;
}

export function fazerSemClube66(v: Vida, op: OpSemClube66): string {
  const { e, desde } = semClubeDe66(v)!;
  const testes = op.acao === 'teste' ? testesDoAno66(v) : [];
  const s = gravar(v, desde), ano = anoDe(v.t);
  const fica = (texto: string) => { s.ultimo = { t: v.t, texto }; return texto; };
  if (op.acao === 'treinar') {
    const t = TREINOS66[op.modo], p = precoDoTreino66(v, op.modo), r = rngDe(v.id, 'semclube66_treino', ano);
    s.feitas['treino'] = ano;
    if (p) { pagar(v, p); lancar(v, 'Preparador físico particular', 'escolha', -p); }
    s.forma = Math.round(clamp(s.forma + t.forma));
    const f = v.caminhos.frentes[e.modalidade];
    if (op.modo === 'preparador' && f) f.habilidade = clamp(f.habilidade + 0.6);
    v.corpo.forma = clamp(v.corpo.forma + (op.modo === 'manter' ? 2 : 4));
    if (op.modo === 'forte') {
      v.mente.estresse = clamp(v.mente.estresse + 4);
      if (r.chance(1 / 7)) { lesionar(v, r, 1, 'profissional'); s.forma = Math.round(clamp(s.forma - 15)); return fica('Sem comissão por perto para mandar parar, o corpo mandou. Uma lesão leve levou parte do que o treino tinha dado.'); }
    }
    return fica(rodizio53(v, `semclube66_${op.modo}`, op.modo === 'preparador'
      ? ['O preparador cobrou horário, balança e sono. Em três meses, o corpo respondeu como em dia de jogo.', 'Planilha na geladeira, treino marcado por mensagem, vídeo de cada sessão para mandar aos clubes.']
      : op.modo === 'forte' ? ['Duas sessões por dia, o cronômetro do celular e ninguém olhando. A forma voltou.', 'Tiro curto de manhã, trabalho técnico à tarde. Doeu, e rendeu.']
        : ['Corrida cedo, academia do bairro, um jogo com amigos no fim de semana. Dá para manter a forma assim.', 'O treino por conta segurou o corpo. Um vizinho parou para perguntar em que clube você estava.']));
  }
  if (op.acao === 'teste') {
    const c = testes.find(t => t.clube === op.clube && t.nivel === op.nivel)!;
    if (c.preco) { pagar(v, c.preco); lancar(v, `Viagem para o teste ${noClube(c.clube)}`, 'escolha', -c.preco); }
    const passou = rngDe(v.id, 'semclube66_teste', c.clube, c.nivel, ano).chance(c.chance);
    s.testes.push({ clube: c.clube, nivel: c.nivel, t: v.t, passou });
    if (s.testes.length > 12) s.testes.splice(0, s.testes.length - 12);
    v.mente.estresse = clamp(v.mente.estresse + 3);
    if (!passou) {
      const porque = s.forma < 60 ? 'O que pesou foi a forma: faltou perna no fim.' : habilidade(v, e.modalidade) < barraDeTitular(e.modalidade, c.nivel) ? 'O nível da divisão está um pouco acima do seu jogo de hoje.' : 'Havia outro nome para a mesma vaga.';
      escrever(v, { texto: `Fez teste ${noClube(c.clube)}, sem contrato, e não ficou.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim', escolha: true });
      return fica(`${rodizio53(v, 'semclube66_nao', ['Uma semana de treino com o elenco e um aperto de mão no fim.', 'Três dias de teste, e a comissão agradeceu.', 'O telefone que prometeram ligar não tocou.'])} ${porque}`);
    }
    const espaco = habilidade(v, e.modalidade) >= barraDeTitular(e.modalidade, c.nivel) ? 'titular' : 'reserva';
    porNaMesa(v, e, c, espaco, 'viu o teste e quer assinar');
    escrever(v, { texto: `Passou no teste ${noClube(c.clube)} e recebeu proposta de contrato.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
    return fica(`${rodizio53(v, 'semclube66_sim', ['No terceiro dia, a comissão chamou você na sala: querem assinar.', 'O teste virou coletivo, e o coletivo virou proposta.'])} A resposta é sua, logo abaixo.`);
  }
  s.feitas['descer'] = ano;
  const { nivel } = descida66(v)!;
  e.proposta = undefined;
  // O clube, a cidade e a divisão são os da regra de sempre (`criarProposta`); o que muda é a cláusula e o preço dela.
  const base = criarProposta(v, e, nivel, 'sem_clube');
  if (!base) return fica('O empresário ligou para a divisão de baixo e ninguém fechou elenco ainda. Fica para o ano que vem.');
  const p = porNaMesa(v, e, base, 'titular', 'aceita você como titular e com porta de saída', { saida66: true }, 0.85);
  return fica(`${cap66(oClube(p.clube))} topou: ${divisaoDe(e.modalidade, p.nivel, paisDaCidade(p.municipioId))}, ${dinheiro(p.salario)} por mês, com a cláusula por escrito. A resposta é sua, logo abaixo.`);
}

/** Antes de o ano processar: sem treino, a forma cai (e a base lê a forma no prazo). */
function formaDoAno66(v: Vida): void {
  const x = semClubeDe66(v);
  if (!x || v.fatos['esp_sem_clube'] === undefined) return;
  const s = gravar(v, x.desde);
  if (s.feitas['treino'] === anoDe(v.t - 12)) return;
  s.forma = Math.round(clamp(s.forma - 28));
  const f = v.caminhos.frentes[x.e.modalidade];
  if (f) f.habilidade = clamp(f.habilidade - 1.2);
}

/** Depois do ano: a cláusula. Temporada boa e procura de cima viram proposta sem taxa; contrato novo apaga a espera antiga. */
export function clausulaDoAno66(v: Vida): void {
  const e = v.caminhos.esporte;
  if (!e || e.fase !== 'profissional') return;
  if (v.trabalho.atual && v.esp66?.semClube) delete v.esp66.semClube;
  const c = e.saida66;
  if (!c || c.clube !== e.clube || e.emprestimo || e.nivel >= 4 || propostaNaMesa(v) || !v.trabalho.atual) return;
  const t = e.temporadas?.[e.temporadas.length - 1];
  if (!t || t.clube !== e.clube || t.nota < 6.5 || nivelQueOMercadoOferece(v, e) <= e.nivel) return;
  const p = criarProposta(v, e, (e.nivel + 1) as Nivel, 'maior');
  if (!p) return;
  v.fatos['esp_proposta_hoje'] = v.t;
  escrever(v, { texto: `A cláusula de saída valeu: ${oClube(p.clube)} pode levar você sem pagar nada ${aoClube(e.clube)}.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' });
}

registrarExtra38(['semclube66'], dispSemClube66 as never, fazerSemClube66 as never);
registrarGanchoAntesDoAno43(formaDoAno66);
registrarGanchoDoAno39(clausulaDoAno66);
