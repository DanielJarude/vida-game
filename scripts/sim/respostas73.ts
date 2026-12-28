/** VIDA 73 · quantas respostas diferentes cada botão de relação dá em oito usos com a mesma pessoa (uma vez por ano). */
import { adulto, comFilho, comParceiro, comParente, pessoaNova } from '../../src/motor/__tests__/cenarios';
import { INTERACOES, ctxPessoa, executarInteracao } from '../../src/motor/sistemas/interacoes';
import { transacao } from '../../src/motor/nucleo';
import { vincular } from '../../src/motor/pessoas';
import { carregarMundo } from '../../src/motor/mundo/carregar';
const N = 8;
(async () => {
  await carregarMundo?.();
  const todos = new Map<string, Map<string, number>>();
  const soma = new Map<string, { usos: number; dif: number; pior: string }>();
  for (const [semente, anos] of [[11, 14], [21, 28], [31, 45], [41, 66]] as const) {
    let v = adulto(anos, { semente });
    v = transacao(v, x => {
      x.financas.conta = 3e5;
      if (anos >= 18) { const a = comParceiro(x); const f = comFilho(x, Math.min(8, anos - 18), { outroId: a.p.id }); void f; if (anos > 40) comFilho(x, 19, {}); }
      comParente(x, 'irmao', anos - 2); const am = pessoaNova(x, anos); vincular(x, am, { origem: 'escola', proximidade: 70, convivio: [] } as never).estagio = 'amigo';
      const col = pessoaNova(x, anos); vincular(x, col, { origem: 'trabalho', proximidade: 35, convivio: [] } as never);
    }).vida;
    for (const id of Object.keys(v.vinculos)) for (const def of INTERACOES) {
      const c0 = ctxPessoa(v, id); if (!c0?.p.vivo) continue;
      let ok = false; try { ok = def.quando(c0); } catch { /* */ } if (!ok) continue;
      let u = v; const vistos: string[] = [];
      for (let k = 0; k < N; k++) {
        try {
          u = transacao(u, (x, r) => { const c = ctxPessoa(x, id); if (!c || !def.quando(c)) return; const out = executarInteracao(x, r, id, def.id); if (out.resultado) { vistos.push(out.resultado); const n = Object.values(x.pessoas).sort((p, q) => q.nome.length - p.nome.length).reduce((t, p) => t.split(p.nome).join('{n}'), out.resultado); const m = todos.get(def.id) ?? new Map(); const k = `[${out.tom ?? '-'}] ${n}`; m.set(k, (m.get(k) ?? 0) + 1); todos.set(def.id, m); } x.momento = null; x.t += 1; x.anoAtual.acoes = []; }).vida;
        } catch { break; }
        if (!u.vinculos[id]) break;
      }
      if (vistos.length < 4) continue;
      const dif = new Set(vistos).size, s = soma.get(def.id) ?? { usos: 0, dif: 0, pior: '' };
      s.usos += vistos.length; s.dif += dif; if (dif / vistos.length < 0.4) s.pior = vistos[vistos.length - 1]; soma.set(def.id, s);
    }
  }
  const l = [...soma].map(([id, s]) => ({ id, taxa: s.dif / s.usos, ...s })).sort((a, b) => a.taxa - b.taxa);
  const t = l.reduce((a, x) => ({ u: a.u + x.usos, d: a.d + x.dif }), { u: 0, d: 0 });
  console.log(`botões ${l.length} · usos ${t.u} · respostas diferentes ${(t.d / t.u * 100).toFixed(0)}% · abaixo de metade: ${l.filter(x => x.taxa < 0.5).length}`);
  for (const x of l) console.log(`${(x.taxa * 100).toFixed(0).padStart(3)}% ${x.id.padEnd(24)} ${x.pior.slice(0, 110)}`);
  if (process.env.TUDO) for (const [id, m] of todos) { console.log(`## ${id}`); for (const [k, n] of [...m].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`${n} ${k}`); }
})();
