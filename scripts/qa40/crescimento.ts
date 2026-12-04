/** VIDA 40 · item 5 — o crescimento das empresas, medido (antes e depois do ajuste). Uso: npx esbuild ... && node x.cjs [anos] [sementes] */
import { adulto } from '../../src/motor/__tests__/cenarios';
import { abrirEmpresa, processarEmpresas } from '../../src/motor/sistemas/empresas';
import { decidirEmpresa129, disponibilidadeEmpresa129, fundarEmpresa, planoDeFundacao, projetosPossiveis } from '../../src/motor/sistemas/empresas129';
import { decidirEmpresa, disponibilidadeEmpresa } from '../../src/motor/sistemas/empresas';
import { SETORES_GRANDES } from '../../src/motor/dados/empresas129';
import { TIPOS_DE_EMPRESA } from '../../src/motor/dados/empresas';
import { criarRng } from '../../src/motor/rng';
import type { Vida } from '../../src/motor/tipos';

const ANOS = Number(process.argv[2] ?? 25), SEM = Number(process.argv[3] ?? 12), ATIVO = process.argv[4] === 'ativo';
/** O dono ativo: todo ano tenta crescer (linhas novas, ampliar o que vende, capacidade; na pequena, expandir e melhorar). */
function agir(v: Vida) {
  for (const e of v.financas.empresas ?? []) {
    if (e.estado === 'encerrada') continue;
    v.anoAtual.acoes = [];
    const lucrou = (e.historico?.at(-1) ?? 0) > 0;
    const folego = e.caixa > 0 && (e.corp?.divida ?? 0) < Math.max(1, (e.avaliacao ?? 0) * 0.3);
    if (!lucrou && (e.historico?.length ?? 0) >= 2) continue;
    if (!folego) continue;
    if (e.corp) {
      for (const p of projetosPossiveis(v, e).sort((a, b) => a.custo - b.custo).slice(0, 4)) { if (disponibilidadeEmpresa129(v, e, 'linha', p.id).ok) { decidirEmpresa129(v, e, 'linha', p.id); break; } }
      for (const p of e.corp.projetos ?? []) if (disponibilidadeEmpresa129(v, e, 'ampliar', p.id).ok) decidirEmpresa129(v, e, 'ampliar', p.id);
      if (disponibilidadeEmpresa129(v, e, 'capacidade').ok) decidirEmpresa129(v, e, 'capacidade');
      if (process.env.COMPRA && disponibilidadeEmpresa129(v, e, 'concorrente').ok) decidirEmpresa129(v, e, 'concorrente');
    } else {
      if (e.gestao.quem !== 'propria' && disponibilidadeEmpresa(v, e, 'assumir').ok) decidirEmpresa(v, e, 'assumir');
      for (const d of ['expandir', 'melhorar', 'contratar'] as const) if (disponibilidadeEmpresa(v, e, d).ok) decidirEmpresa(v, e, d);
    }
  }
}
const pct = (xs: number[], p: number) => { const s = [...xs].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const fmt = (n: number) => (Math.abs(n) >= 1e9 ? `${(n / 1e9).toFixed(1)} bi` : Math.abs(n) >= 1e6 ? `${(n / 1e6).toFixed(1)} mi` : `${Math.round(n / 1e3)} mil`);
function rodar(abrir: (v: Vida) => void) {
  const fim: number[] = [], x10: number[] = [], inicio: number[] = []; let bi = 0, faliu = 0, anosAteBi: number[] = [];
  for (let s = 1; s <= SEM; s++) {
    const v = adulto(32, { semente: s * 7, municipioId: 'sao-paulo-sp' });
    v.financas.conta = 5e10;
    try { abrir(v); } catch { continue; }
    const e = v.financas.empresas?.at(-1); if (!e) continue;
    const r = criarRng(s * 101);
    const base = Math.max(1, e.investido);
    inicio.push(base);
    let chegouBi = -1;
    for (let a = 1; a <= ANOS; a++) {
      v.t += 12; v.financas.conta = Math.max(v.financas.conta, 1e9);
      if (ATIVO) { try { agir(v); } catch (err) { console.error('agir', (err as Error).message); } }
      try { processarEmpresas(v, r); } catch (err) { console.error('erro', (err as Error).message); break; }
      if (a === 10) x10.push((e.avaliacao ?? 0) / base);
      if (chegouBi < 0 && (e.avaliacao ?? 0) * e.parte >= 1e9) chegouBi = a;
    }
    if (e.estado === 'encerrada') faliu++;
    fim.push((e.avaliacao ?? 0) / base);
    if (chegouBi > 0) { bi++; anosAteBi.push(chegouBi); }
  }
  return { n: fim.length, investido: fmt(pct(inicio, 0.5)), x10_med: pct(x10, 0.5).toFixed(1), x10_p90: pct(x10, 0.9).toFixed(1), fim_med: pct(fim, 0.5).toFixed(1), fim_p90: pct(fim, 0.9).toFixed(1), bilhao: `${bi}/${fim.length}`, anosAteBi: anosAteBi.length ? pct(anosAteBi, 0.5) : '-', faliu };
}
console.log(`anos=${ANOS} sementes=${SEM} ${ATIVO ? 'DONO ATIVO' : 'passivo'} (avaliação ÷ investido)`);
for (const s of SETORES_GRANDES.filter(x => !process.env.SETOR || x.id === process.env.SETOR)) {
  const it = s.itens.find(i => !i.requer)!;
  console.log('GRANDE', s.id.padEnd(16), JSON.stringify(rodar(v => { planoDeFundacao(v, s.id, it.id, false); fundarEmpresa(v, s.id, it.id, false); })));
}
if (!process.env.SETOR) for (const t of TIPOS_DE_EMPRESA.slice(0, 40)) console.log('PEQUENA', t.id.padEnd(16), JSON.stringify(rodar(v => { abrirEmpresa(v, t.id, false); })));
