/**
 * VIDA 54 · as capturas de antes e depois (manual, seção 9): renderiza os desenhos novos em dois estados — antes e depois
 * da ação — e grava cada um como SVG em docs/vida54-capturas/ (abre no navegador e no GitHub).
 *
 *   bash sim.sh scripts/capturas54.tsx
 */
import '../src/motor/sistemas/extrasCarregar38';
import '../src/motor/sistemas/extrasCarregar40';
import '../src/motor/sistemas/extrasCarregar41';
import '../src/motor/sistemas/extrasCarregar53';
import '../src/motor/sistemas/extrasCarregar54';
import { writeFileSync } from 'node:fs';
import { createElement as h, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { carregarMundo } from '../src/motor/mundo/carregar';
import { adulto } from '../src/motor/__tests__/cenarios';
import { executar, type Acao } from '../src/motor/acoes';
import type { Negocio, Vida } from '../src/motor/tipos';
import { t41De } from '../src/motor/v41/torcida/torcida41';
import { Ponto54 } from '../src/ui/v54/Ponto54';
import { Escada54, Juri54View, Pilha54 } from '../src/ui/v54/Justica54';
import { Cartao54, MesaNeg54 } from '../src/ui/v54/Empresario54';
import { MarcasArquibancada54 } from '../src/ui/v54/Torcida54';
import { Arquibancada41 } from '../src/ui/v41/Torcida41';
import { Retrato } from '../src/ui/avatar/Retrato';
import { sortearRosto54 } from '../src/ui/v54/RostoECorpo54';
import type { Atleta54, Neg54 } from '../src/motor/v54/empresario/empresario54';

await carregarMundo();
const DIR = 'docs/vida54-capturas';
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const so = (html: string) => { const m = /<svg[\s\S]*<\/svg>/.exec(html); return (m ? m[0] : html).replace(/^<svg /, '<svg xmlns="http://www.w3.org/2000/svg" '); };
const gravar = (nome: string, el: ReactElement) => { writeFileSync(`${DIR}/${nome}.svg`, so(renderToStaticMarkup(el))); console.log(nome); };

// O ponto do negócio: o dia da abertura e depois de contratar, ampliar, mudar o jeito de vender e pôr a entrega.
const n0: Negocio = { tipo: 'restaurante', nome: 'Cantina da Rua', ocupacaoId: 'dono_restaurante', tInicio: 24000, capital: 50000, clientela: 6, estado: 'firme', anosNoVermelho: 0, reputacao: 30 };
gravar('ponto_antes', h(Ponto54, { n: n0, teto: 80, presenca: 'rua' }));
gravar('ponto_depois', h(Ponto54, { n: { ...n0, clientela: 74, reputacao: 88, porte: 3, estrategia: 'marca', melhorias: ['delivery'], equipe: [{ pessoaId: 'a', tInicio: 0 }, { pessoaId: 'b', tInicio: 0 }, { pessoaId: 'c', tInicio: 0 }] as Negocio['equipe'] }, teto: 80, presenca: 'rua' }));

// A Justiça: a pilha antes e depois do mutirão (papel), a tela depois de 2012, a escada, o júri.
gravar('pilha_antes_mutirao', h(Pilha54, { pilha: 2400, ano: 2008 }));
gravar('pilha_depois_mutirao', h(Pilha54, { pilha: 1680, ano: 2008 }));
gravar('pilha_eletronica', h(Pilha54, { pilha: 1680, ano: 2020 }));
const degraus = ['Juiz substituto', 'Entrância inicial', 'Intermediária', 'Final', 'Tribunal'];
gravar('escada_inicio', h(Escada54, { nomes: degraus, atual: 0 }));
gravar('escada_promovido', h(Escada54, { nomes: degraus, atual: 3 }));
gravar('juri', h(Juri54View, { j: { ano: 2019, votos: [true, true, false, true, true, false, false], condenou: true, papel: 'promotor', parou: 5, titulo: 'A tribuna da acusação' } }));

// O empresário: o cartão antes e depois da venda; a mesa da negociação.
const v0 = adulto(34, { semente: 54 });
v0.t = 2018 * 12 + 3;
const at: Atleta54 = { id: 'a1', nome: 'Davi Moreira', nasc: 1997, pos: 'meia', forca: 74, pot: 86, nivel: 3, clube: 'Guarani', salario: 42000, ate: 2019, confianca: 62, comissao: 0.1, desde: 2015 };
gravar('cartao_antes_venda', h(Cartao54, { vida: v0, a: at }));
const neg: Neg54 = { id: 'n1', atleta: 'a1', tipo: 'venda', clube: 'Palmeiras', nivel: 4, taxa: 6_800_000, salario: 160000, anos: 4, ano: 2018 };
gravar('negociacao', h(MesaNeg54, { n: neg, a: at }));
gravar('cartao_depois_venda', h(Cartao54, { vida: v0, a: { ...at, clube: 'Palmeiras', nivel: 4, salario: 160000, ate: 2022, confianca: 70 } }));

// A torcida: a arquibancada antes e depois da faixa, do bandeirão e da camisa nova.
let v: Vida = adulto(30, { semente: 54, municipioId: 'sao-paulo-sp' });
{ const i = v.t - v.eu.tNasc; v.t = 2016 * 12 + 3; v.eu.tNasc = v.t - i; }
v.financas.conta = 900000;
v = executar(v, P({ o: 'torcida40', acao: 'entrar', clube: 'Corinthians' })).vida;
v.torcida40!.cargo = 3;
const arq = (w: Vida) => h(Arquibancada41, { t: w.torcida40!, x: t41De(w, w.torcida40!), banida: false, marcas: h(MarcasArquibancada54, { t: w.torcida40!, agora: w.t }) });
gravar('arquibancada_antes', arq(v));
for (const id of ['faixa', 'bandeirao', 'camisa']) v = executar(v, P({ o: 'torcida54', acao: 'sala', id })).vida;
gravar('arquibancada_depois', arq(v));

// O rosto: puxado dos pais (padrão) e escolhido traço por traço.
const vis = { ...v0.eu.visual };
gravar('rosto_padrao', h(Retrato, { visual: vis, genero: 'feminino', idade: 28, semente: 'eu', tamanho: 160, soCabeca: true } as never));
let semente = 7; const sorte = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; };
gravar('rosto_escolhido', h(Retrato, { visual: sortearRosto54(vis, sorte), genero: 'feminino', idade: 28, semente: 'eu', tamanho: 160, soCabeca: true } as never));
