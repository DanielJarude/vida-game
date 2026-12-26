/** VIDA 71 · o dinheiro passa pelo formatador: nenhum "R$" escrito à mão no código, fora do que só existe no Brasil. */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';
import { afterEach, expect, it } from 'vitest';
import '../sistemas/extrasCarregar71';
import { definirPaisCorrente } from '../mundo/moeda';
import { dinheiroPorExtenso } from '../texto';
import { ESCADA43 } from '../v43/empresa/empresa43';
import { CASOS_ESTRADA57 } from '../v57/estrada/casosEstrada57';
import { ROTINAS57 } from '../v57/velhice/velhice57';
import { codificarVida57, decodificarVida57 } from '../v57/link/codigo57';
import { vidaParaLer57 } from '../v57/link/resumo57';
import { base } from './vidas71desastre';

/** Arquivo → quantos "R$" cabem ali, e por quê. Um a mais já falha. */
const EXCECOES: Record<string, [number, string]> = {
  'src/motor/eras/base/moedas.ts': [2, 'a própria tabela das moedas do Brasil'],
  'src/motor/eras/dados/acontecimentosBR.ts': [1, 'a lei do auxílio, com o valor legal'],
  'src/motor/eras/ano.ts': [1, 'o auxílio de 2020, só no Brasil, com o valor legal'],
  'src/motor/mundo/paises/br.ts': [1, 'as fontes do perfil do Brasil'],
  'src/motor/v54/justica/justica54.ts': [3, 'casos do Ministério Público e da Defensoria, cargos só do Brasil'],
  'src/motor/dados/desafios70.ts': [3, 'a largada dos desafios, todas em cidades do Brasil'],
  'src/ui/v70/Desafios70.tsx': [1, 'a vitrine do menu, antes de haver vida'],
  'src/ui/v18/apostas/Apostas18.tsx': [1, 'as loterias da Caixa, com centavos'],
  'src/ui/eras/PainelDaEpoca.tsx': [2, 'o painel de época do Brasil'],
  'src/ui/novidades.ts': [2, 'o que versões antigas mostravam'],
  'src/ui/v57/VidaLida57.tsx': [1, 'links antigos, que não dizem a moeda, e os do Brasil']
};

const arquivos = (d: string): string[] => readdirSync(d).flatMap(f => { const c = join(d, f); return statSync(c).isDirectory() ? (f === '__tests__' ? [] : arquivos(c)) : /\.tsx?$/.test(f) ? [c] : []; });
/** Os textos do arquivo (não os comentários nem as expressões regulares) que trazem o real escrito. */
function fixos(caminho: string): string[] {
  const fonte = readFileSync(caminho, 'utf8');
  if (!fonte.includes('R$')) return [];
  const achados: string[] = [], f = ts.createSourceFile(caminho, fonte, ts.ScriptTarget.Latest, true, caminho.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const ver = (n: ts.Node): void => {
    // "CR$" é o cruzeiro real, não o real.
    if ((ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n) || ts.isJsxText(n)) && /(^|[^C])R\$/.test(n.text)) achados.push(n.text.trim().slice(0, 80));
    ts.forEachChild(n, ver);
  };
  ver(f); return achados;
}
afterEach(() => definirPaisCorrente('BR'));

it('nenhum "R$" escrito à mão além da lista', () => {
  const achou: Record<string, string[]> = {};
  for (const c of [...arquivos('src/motor'), ...arquivos('src/ui')]) { const x = fixos(c); if (x.length) achou[c.replace(/\\/g, '/')] = x; }
  const sobra = Object.entries(achou).filter(([c, x]) => x.length > (EXCECOES[c]?.[0] ?? 0)).map(([c, x]) => `${c}: use dinheiro() de motor/texto em ${x.join(' | ')}`);
  expect(sobra).toEqual([]);
  expect(Object.entries(EXCECOES).filter(([c, [n]]) => (achou[c]?.length ?? 0) < n).map(([c]) => c), 'exceções que já não precisam existir').toEqual([]);
}, 120_000);

const todos = () => [...ESCADA43(2026, 'PT').map(x => x.sobre), ...ROTINAS57.map(r => r.efeito), ...CASOS_ESTRADA57.flatMap(c => c.o.map(o => o.e({ ano: 2026, br: false, bruto: 9000, salario: 3000, revisao: 3000, pneus: 4000 })))].join('\n');
it('a estrada, a velhice e a empresa falam na moeda do lugar', () => {
  definirPaisCorrente('PT'); expect(todos()).toContain('€'); expect(todos()).not.toContain('R$');
  definirPaisCorrente('JP'); expect(todos()).toContain('JP¥'); expect(todos()).not.toContain('R$');
});
it('no Brasil, o texto é o de sempre', () => {
  expect(ESCADA43(2026, 'BR').map(x => x.sobre)).toEqual(['Até R$ 81 mil por ano, um funcionário, imposto fixo por mês.', 'Até R$ 360 mil por ano de faturamento.', 'Até R$ 4,8 milhões por ano.', 'Até R$ 300 milhões por ano: diretoria, auditoria, banco de investimento ligando.', 'Acima de R$ 300 milhões: conselho, balanço publicado, o mercado olhando.']);
  expect(ROTINAS57.find(r => r.id === 'bico')!.efeito).toBe('R$ 9.600 por ano; humor +1; estresse +3; a partir dos 75, saúde −1.');
  expect(CASOS_ESTRADA57.flatMap(c => c.o).find(o => o.id === 'esperar')!.e({} as never)).toBe('Custa R$ 330 de comida e de banho pagos no pátio. Sem risco.');
  expect([dinheiroPorExtenso(1e6), dinheiroPorExtenso(1.5e6), dinheiroPorExtenso(21e6), dinheiroPorExtenso(2e9)]).toEqual(['R$ 1 milhão', 'R$ 1,5 milhão', 'R$ 21 milhões', 'R$ 2 bilhões']);
});
it('a vida mandada por link leva a moeda de fora; o link antigo abre como antes', () => {
  const v = base(35, { municipioId: 'pt:lisboa' }), r = vidaParaLer57(v); expect(r.valor).toMatch(/€/); expect(decodificarVida57(codificarVida57(r))!.valor).toBe(r.valor);
  const br = vidaParaLer57(base(35, { municipioId: 'recife-pe' })); expect('valor' in br).toBe(false); expect(decodificarVida57(codificarVida57(br))).toEqual(br);
});
