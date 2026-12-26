/** VIDA 71 · manter contato: a mensagem conta no ano seguinte, o amigo também procura, um botão para todos, o de todo ano. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar70';
import '../sistemas/extrasCarregar71';
import { adulto, pessoaNova } from './cenarios';
import { limpa, umAno } from './palco71';
import { executar } from '../acoes';
import type { Vida, Vinculo } from '../tipos';
import { amigosAoAlcance71, noticiasDoAno71, semNoticia71, via71 } from '../sistemas/amigos71';
import { desgasteSemConvivio } from '../sistemas/desgaste';
import { opsRegistradas38 } from '../sistemas/extras38';
import { NOTICIAS71 } from '../v71/dados/noticias71';
import { comparar53, retrato53 } from '../v53/medidores53';
import { sinaisSociais } from '../../ui/leitura';

const RUIM = /[{}]|undefined|null|NaN|—|\[object/;
function comAmigos(n: number, x: Partial<Vinculo> = {}, semente = 5): Vida {
  const v = limpa(adulto(30, { semente }));
  for (const id of Object.keys(v.vinculos)) if (!v.vinculos[id].parentesco) delete v.vinculos[id];
  for (let k = 0; k < n; k++) {
    const p = pessoaNova(v, 30);
    v.vinculos[p.id] = { pessoaId: p.id, origem: 'escola', tInicio: v.t - 120, proximidade: 65, confianca: 60, tensao: 0, convivio: [], tUltimoContato: v.t - 24, historia: [], estagio: 'amigo', ...x } as Vinculo;
  }
  return v;
}
const agir = (v: Vida, op: object) => executar(v, { tipo: 'personalizar', op: { o: 'amigos71', ...op } } as never);
const meus = (v: Vida) => Object.values(v.vinculos).filter(x => x.estagio === 'amigo');

describe('manter contato', () => {
  it('a ação está registrada e tem rota', () => expect(opsRegistradas38()).toContain('amigos71'));

  it('um toque fala com todos, com respostas de gente diferente, e a lista esvazia', () => {
    const v = comAmigos(8);
    expect(semNoticia71(v)).toHaveLength(8);
    const r = agir(v, { acao: 'noticia', ids: semNoticia71(v).map(x => x.p.id) });
    expect(r.vida).not.toBe(v);
    expect(semNoticia71(r.vida)).toHaveLength(0);
    expect(meus(r.vida).every(x => x.tUltimoContato === v.t && x.proximidade === 67)).toBe(true);
    // Repetir no mesmo ano não rende de novo.
    expect(agir(r.vida, { acao: 'noticia', ids: meus(r.vida).map(x => x.pessoaId) }).vida).toBe(r.vida);
  });

  it('quem ficou de fora continua na lista', () => {
    const v = comAmigos(4), ids = semNoticia71(v).map(x => x.p.id);
    expect(semNoticia71(agir(v, { acao: 'noticia', ids: ids.slice(1) }).vida).map(x => x.p.id)).toEqual([ids[0]]);
  });

  it('a mensagem deste ano segura a amizade na virada, e a pessoa não volta para a lista', () => {
    const v = comAmigos(1), vin = meus(v)[0], p = v.pessoas[vin.pessoaId];
    const sem = desgasteSemConvivio(v, p, vin);
    vin.tUltimoContato = v.t - 12; vin.digital = { mensagem: v.t - 12 };
    expect(desgasteSemConvivio(v, p, vin)).toBeGreaterThan(sem);
    expect(semNoticia71(v)).toHaveLength(0);
    expect(sinaisSociais(v, 9).some(x => x.pessoaId === p.id && /esfriando/.test(x.texto))).toBe(false);
  });

  it('todo ano: liga, deixa alguém de fora, e quem está dentro nunca some', () => {
    let v = comAmigos(5, { confianca: 40 }); const ids = semNoticia71(v).map(x => x.p.id);
    v = agir(v, { acao: 'sempre', liga: true }).vida; v = agir(v, { acao: 'fora', id: ids[0] }).vida;
    expect(v.amigos71).toEqual({ sempre: true, fora: [ids[0]] });
    for (let a = 0; a < 4; a++) { v.t += 12; noticiasDoAno71(v); }
    // A família tem a regra dela (`familiaLiga55`), que este laço curto não roda: aqui, só os amigos.
    const some = semNoticia71(v); console.log(some.map(x => `${x.vin.parentesco ?? x.vin.estagio}`).join());
    expect(some.filter(x => !x.vin.parentesco && x.p.id !== ids[0])).toHaveLength(0);
    expect(agir(v, { acao: 'sempre', liga: false }).vida.amigos71).toBeUndefined();
  });

  it('briga, distância pedida, bloqueio, prisão e quem mora junto ficam de fora', () => {
    for (const x of [{ tensao: 60 }, { distancia: 1e6 }, { digital: { bloqueado: 1 } }, { ruptura: { t: 1 } }, { convivio: ['casa'] }] as object[]) {
      const v = comAmigos(1, x as Partial<Vinculo>); if ('distancia' in x) meus(v)[0].distancia = v.t - 12;
      expect(amigosAoAlcance71(v), JSON.stringify(x)).toHaveLength(0);
    }
    const v = comAmigos(2); v.justica = { ...(v.justica ?? {}), prisao: { tInicio: v.t } } as never;
    expect(semNoticia71(v)).toHaveLength(0);
  });

  it('com o cartão, os avisos soltos dessa gente somem da lista; sem ele, continuam', () => {
    const v = comAmigos(5);
    expect(sinaisSociais(v, 20).filter(x => /esfriando/.test(x.texto))).toHaveLength(5);
    expect(sinaisSociais(v, 20, true).some(x => /esfriando|sem se falarem/.test(x.texto))).toBe(false);
  });

  it('as respostas: frases limpas, sem repetir por anos, e cada época tem o seu meio', () => {
    const v = comAmigos(6), vistas: string[] = []; let w = v;
    for (let a = 0; a < 8; a++) {
      const r = agir(w, { acao: 'noticia', ids: semNoticia71(w).map(x => x.p.id) }) as { vida: Vida; texto?: string; resultado?: string };
      const s = JSON.stringify(r, (k, x) => (k === 'vida' ? undefined : x)); expect(s.replace(/[{}[\]"]/g, '')).not.toMatch(/undefined|NaN|—/); vistas.push(s);
      w = r.vida; w.t += 24; w.anoAtual.acoes = [];
    }
    expect(new Set(vistas).size).toBe(8); console.log(vistas.slice(0, 4).join('\n'));
    expect(via71(v)).toBe('mensagem');
    const p = v.pessoas[meus(v)[0].pessoaId], vin = meus(v)[0];
    for (const n of NOTICIAS71) expect(n.t({ v, p, vin, ano: 1960, ip: 40, eu: 40, longe: true, via: 'carta', anos: 5, onde: 'na escola', cidade: 'Recife' })).not.toMatch(RUIM);
  });

  it('quem perdeu o emprego fala disso, não do silêncio; e o quadro diz "de 8 pessoas" numa linha só', () => {
    const v = comAmigos(8), vin = meus(v)[3], p = v.pessoas[vin.pessoaId]; p.aperto = { tipo: 'desemprego', t: v.t - 3 };
    const antes = retrato53(v), r = agir(v, { acao: 'noticia', ids: semNoticia71(v).map(x => x.p.id) });
    expect(JSON.stringify(r, (k, x) => (k === 'vida' ? undefined : x))).toMatch(new RegExp(`${p.nome} (está sem trabalho|contou que está procurando emprego)`));
    const linhas = comparar53(antes, r.vida).map(d => d.texto).filter(x => /perto de/.test(x));
    expect(linhas).toEqual(['Um pouco mais perto de 8 pessoas']);
  });

  it('medida: quantas pessoas pedem contato por ano, sem fazer nada', () => {
    let soma = 0, antes = 0, anos = 0;
    for (let s = 1; s <= 6; s++) {
      const v = comAmigos(6, {}, s); for (const x of meus(v)) x.tUltimoContato = v.t - 12;
      for (let a = 0; a < 8; a++) { umAno(v); anos++; soma += semNoticia71(v).length; antes += amigosAoAlcance71(v).filter(x => !x.vin.convivio.length && x.vin.proximidade >= 40 && v.t - x.vin.tUltimoContato >= 6 ).length; }
    }
    console.log('por ano: na lista', (soma / anos).toFixed(2), '| pela regra antiga, até', (antes / anos).toFixed(2));
    expect(soma).toBeLessThan(antes);
  }, 200000);
});
