/** VIDA 69 · E se?: a outra vida sai do momento guardado, com a outra escolha, sem tocar na vida real. */
import { describe, expect, it } from 'vitest';
import { nova } from './ajuda';
import { executar, type Acao } from '../acoes';
import { avancarAno } from '../ano';
import { idade } from '../nucleo';
import { caminhoComum57 } from '../v57/rapido/rapido57';
import { anoDaOutraVida69, guiaDe69, momentoDe69, passoDe69, ramificar69, resumo69, soDeUmLado69, type Momento69, type Passo69 } from '../v69/eSe69';

function viverGuardando(semente: number, ate: number) {
  let v = nova({ semente }); const momentos: Momento69[] = [], diario: Passo69[] = [];
  const agir = (a: Acao) => { const m = momentoDe69(v, a); const p = passoDe69(v, a); const r = executar(v, a); if (r.vida !== v) { if (m) momentos.push(structuredClone(m)); diario.push(p); } v = r.vida; };
  while (idade(v) < ate && !v.morte) {
    for (let k = 0; k < 20 && v.momento; k++) agir({ tipo: 'decidir', opcaoId: caminhoComum57(v.momento)! });
    v = avancarAno(v).vida;
  }
  return { v, momentos, diario };
}

describe('VIDA 69 · E se?', () => {
  const { v, momentos, diario } = viverGuardando(6910, 40);
  const m = momentos.find(x => x.idade >= 14)!;
  it('guarda as decisões que pesam, com o que havia para escolher', () => {
    expect(m).toBeDefined();
    expect(m.opcoes.some(o => o.id === m.escolha)).toBe(true);
    expect(m.vida.momento).not.toBeNull();
  });
  it('a outra vida anda até o mesmo tempo, sem mexer na real, e sai sempre igual', () => {
    const real = JSON.stringify(v), guardado = JSON.stringify(m);
    const outra = m.opcoes.find(o => o.id !== m.escolha && !o.bloqueio)!;
    const correr = () => { let x = ramificar69(m, outra.id)!; const g = guiaDe69(diario, m.t); for (let k = 0; k < 60 && !x.morte && x.t < v.t; k++) { const t = x.t; x = anoDaOutraVida69(x, g); expect(x.morte || x.t > t).toBeTruthy(); } return x; };
    const a = correr(), b = correr();
    expect(a.ramo69).toBe(`${m.t}-${outra.id}`);
    expect(JSON.stringify(resumo69(a, m.t))).toBe(JSON.stringify(resumo69(b, m.t)));
    expect(JSON.stringify(v)).toBe(real);
    expect(JSON.stringify(m)).toBe(guardado);
    expect(resumo69(a, m.t).lugar.length).toBeGreaterThan(2);
    expect(Array.isArray(soDeUmLado69(v, a).perdidas)).toBe(true);
  }, 400000);
});
