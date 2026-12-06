/**
 * VIDA 41 · OS CAMINHOS SE TOCAM. A torcida, o clube e a política da mesma vida:
 *
 *   TORCIDA → CLUBE      a organizada banida esvazia a arquibancada do clube que você comanda; a briga chama o STJD
 *                        (na mesa do clube, `mesa41`)
 *   TORCIDA → POLÍTICA   quem dirige a organizada leva a arquibancada para a urna: a base sobe a cada ano
 *   CLUBE → POLÍTICA     presidir o clube (eleito pelos sócios) dá nome e base na cidade
 *   POLÍTICA → TORCIDA   a sua CPI da violência nos estádios racha a sua própria organizada
 */
import type { Vida } from '../tipos';
import { clamp } from '../rng';
import { escrever } from '../nucleo';
import { anoDe } from '../tempo';
import { naPolitica } from '../sistemas/politica';
import { torcidaAtiva40 } from '../sistemas/torcida40';
import { grupoBanido41 } from './torcida/torcida41';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';

export function integrar41(v: Vida): void {
  const a = anoDe(v.t);
  const p = v.caminhos.politica;
  const politico = naPolitica(v) && !!p;
  const t = torcidaAtiva40(v);
  const c = v.clube20;
  // A torcida e o clube.
  if (t && c && t.clube === c.nome && grupoBanido41(v, t.t41)) {
    c.torcida = clamp(c.torcida - 4);
    if (v.fatos['int41:banida_clube'] !== a) { v.fatos['int41:banida_clube'] = a; escrever(v, { texto: `Com a ${t.nome} banida, o setor atrás do gol ficou vazio — e a bilheteria ${c.modo41 === 'presidente' ? 'do clube que você preside' : 'do seu clube'} sentiu.`, relevancia: 'cotidiano', tema: 'trabalho', tom: 'ruim' }); }
  }
  // A torcida e a política: a arquibancada vira base.
  if (t && politico && t.cargo >= 3) {
    const base = t.t41?.base ?? 20;
    p!.apoio = Math.round(clamp(p!.apoio + Math.min(3, base / 25)));
    if (v.fatos['int41:torcida_base'] === undefined) { v.fatos['int41:torcida_base'] = a; escrever(v, { texto: `Na ${t.nome}, você é ${t.cargo === 5 ? 'o presidente' : 'da direção'}: a arquibancada virou base eleitoral. Nas eleições, a torcida faz campanha.`, relevancia: 'biografia', tema: 'trabalho', tom: 'bom' }); }
  }
  // O clube e a política: presidir o clube dá nome na cidade.
  const s = v.socio41;
  if (s && s.saiu === undefined && s.cargo === 4 && politico) {
    p!.reputacao = Math.round(clamp(p!.reputacao + 2));
    p!.apoio = Math.round(clamp(p!.apoio + 1));
  }
  // A política e a torcida: a sua CPI da violência nos estádios.
  const cpi = v.pol41?.cpi;
  if (t && cpi && cpi.fase === 'instalada' && /violência nos estádios/.test(cpi.tema) && v.fatos['int41:cpi_torcida'] !== a) {
    v.fatos['int41:cpi_torcida'] = a;
    const rad = t.t41?.alas.find(x => x.id === 'radicais');
    if (rad) rad.apoio = clamp(rad.apoio - 15);
    const velha = t.t41?.alas.find(x => x.id === 'velha');
    if (velha) velha.apoio = clamp(velha.apoio + 5);
    escrever(v, { texto: `A CPI da violência nos estádios, que você pediu, convocou gente da ${t.nome}. Os radicais chamaram de traição; a velha guarda, de coragem.`, relevancia: 'biografia', tema: 'escolha', tom: 'neutro' });
  }
}

registrarGanchoDoAno39(v => integrar41(v));
