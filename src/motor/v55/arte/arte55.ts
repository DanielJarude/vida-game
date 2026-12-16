/**
 * VIDA 55 · sugestão 14 (itens 125 e 126) — VIVER DA ARTE, COM O QUE FALTA À VISTA, e a fama que se faz com as mãos.
 *
 * Antes, o convite para viver disso era um sorteio de 1% a 4,5% por ano, depois de dois limites que a tela nunca dizia.
 * Agora os dois limites aparecem com os números desta vida e, passados os dois, a decisão é de quem joga. E o público
 * cresce também por escolha: a música avulsa, a versão de um sucesso, a participação com outro artista (uma de cada por
 * ano, com custo e com chance de passar em branco).
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal } from '../../dados/lugares';
import { ocupacao, ocupacaoOuNula } from '../../dados/ocupacoes';
import { habilidade } from '../../sistemas/frentes';
import { crescerPublico, degrauNaArte } from '../../sistemas/cena';
import { alcanceNoPalco, cacheDeApresentacao, datasEsperadas, parteDosCustos } from '../../sistemas/palco';
import { somarAoNome } from '../../sistemas/notoriedade';
import { contratar } from '../../sistemas/trabalho';
import { lancar } from '../../sistemas/extrato';
import { registrarExtra38 } from '../../sistemas/extras38';
import { anoTemporada42, feitaNoAno, mudar, nome42 } from '../../v42/comum42';
import { art42De, artistaAtivo42, publicoDe42 } from '../../v42/arte/arte42';
import { DOMINIO_DA_LINGUAGEM42 } from '../../v42/arte/projeto42';

/** Os limites para viver disso: os mesmos do convite (`sistemas/arte`). */
const LIMITES = {
  musica: { oc: 'musico_profissional', tecnica: 78, publico: 72 }, teatro: { oc: 'ator', tecnica: 68, publico: 58 }, danca: { oc: 'bailarino', tecnica: 78, publico: 72 }
} as const;

export interface ViverDaArte55 { oc: string; tecnica: number; pedeTecnica: number; publico: number; pedePublico: number; porMes: number; pronto: boolean; vive: boolean }

export function viverDaArte55(v: Vida): ViverDaArte55 | undefined {
  const a = artistaAtivo42(v);
  if (!a || a.ling === 'escrita') return undefined;
  const d = DOMINIO_DA_LINGUAGEM42[a.ling];
  const lim = LIMITES[d as keyof typeof LIMITES];
  if (!lim) return undefined;
  const tecnica = Math.round(habilidade(v, d)), publico = Math.round(publicoDe42(v));
  const porMes = Math.round(cacheDeApresentacao(v, d) * datasEsperadas(v, d) * (1 - parteDosCustos(alcanceNoPalco(v, d))) / 12 / 10) * 10;
  return {
    oc: lim.oc, tecnica, pedeTecnica: lim.tecnica, publico, pedePublico: lim.publico, porMes,
    pronto: tecnica >= lim.tecnica && publico >= lim.publico, vive: degrauNaArte(v, d) >= (ocupacaoOuNula(lim.oc)?.nivel ?? 0)
  };
}

export type Lancamento55 = 'single' | 'versao' | 'participacao';
export type OpArte55 = { o: 'arte55'; acao: 'viver' } | { o: 'arte55'; acao: 'lancar'; qual: Lancamento55 };

/** O nome da coisa na época: o compacto, a música avulsa; o dueto, a participação; a versão no rádio e na internet. */
export function lancamentos55(v: Vida): { id: Lancamento55; rotulo: string; sobre: string; custo: number }[] {
  const ano = anoDe(v.t), k = economiaLocal(v.moradia.municipioId).custo;
  const c = (n: number) => Math.round(n * k / 50) * 50;
  return [
    { id: 'single', rotulo: ano < 1990 ? 'Gravar um compacto' : 'Lançar uma música avulsa', sobre: 'Uma faixa só, sem esperar o álbum. Se pegar, traz público e fãs; se não, o dinheiro foi.', custo: c(1800) },
    { id: 'versao', rotulo: ano < 2006 ? 'Regravar um sucesso antigo' : 'Gravar a versão de um sucesso e pôr na internet', sobre: 'Barato e fácil de tocar por aí. Traz público, mas não faz o seu nome.', custo: c(500) },
    { id: 'participacao', rotulo: ano < 2000 ? 'Propor um dueto a outro artista' : 'Propor uma participação a outro artista', sobre: 'O público de um conhece o outro. Quem é maior pode dizer não.', custo: 0 }
  ];
}

export function dispArte55(v: Vida, op: OpArte55): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não há palco nem estúdio.');
  if (op.acao === 'viver') {
    const x = viverDaArte55(v);
    if (!x) return bloqueio('requisito', 'Só para quem já se apresenta.');
    if (x.vive) return bloqueio('incompativel', 'Você já vive disso.');
    if (idade(v) < 18) return bloqueio('requisito', 'A partir dos 18.');
    if (!x.pronto) return bloqueio('requisito', `Pede técnica ${x.pedeTecnica} (a sua é ${x.tecnica}) e público ${x.pedePublico} (o seu é ${x.publico}).`);
    return PERMITIDO;
  }
  const a = artistaAtivo42(v);
  if (a?.ling !== 'musica') return bloqueio('requisito', 'Só para quem faz música.');
  const x = art42De(v)!;
  if (feitaNoAno(x.feitas, `l55:${op.qual}`, anoTemporada42(v))) return bloqueio('incompativel', 'Já foi feito neste ano.');
  const l = lancamentos55(v).find(y => y.id === op.qual);
  if (!l) return bloqueio('impossivel', 'Isso não existe nesta época.');
  if (l.custo > v.financas.conta) return bloqueio('requisito', `Custa ${dinheiro(l.custo)}, e não há esse dinheiro na conta.`);
  return PERMITIDO;
}

export function fazerArte55(v: Vida, op: OpArte55): string {
  if (op.acao === 'viver') {
    const x = viverDaArte55(v)!;
    const antes = v.trabalho.atual ? ocupacaoOuNula(v.trabalho.atual.ocupacaoId)?.nome[v.eu.genero === 'feminino' ? 1 : 0] : undefined;
    contratar(v, rngDe(v.id, 'arte55_viver', v.t), ocupacao(x.oc), 'convite');
    escrever(v, { texto: `${antes ? `Largou o trabalho de ${antes} para viver` : 'Passou a viver'} da própria arte.`, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
    return 'A partir de agora, a conta do mês depende de quem compra ingresso.';
  }
  const x = art42De(v)!;
  const ano = anoTemporada42(v);
  const l = lancamentos55(v).find(y => y.id === op.qual)!;
  x.feitas[`l55:${op.qual}`] = ano;
  if (l.custo) { v.financas.conta -= l.custo; lancar(v, op.qual === 'single' ? 'Gravação de uma música' : 'Gravação de uma versão', 'despesa', -l.custo); }
  const r = rngDe(v.id, 'arte55', op.qual, ano);
  const h = habilidade(v, 'musica'), pub = publicoDe42(v);
  if (op.qual === 'participacao') {
    const outro = nome42(v, `feat55_${ano}`, Math.max(20, idade(v)));
    const maior = r.chance(0.5);
    if (!r.chance(clamp((maior ? 0.2 : 0.6) + (h - 55) / 120 + pub / 250, 0.08, 0.9))) return `${outro} ouviu, agradeceu e disse que a agenda está cheia.`;
    crescerPublico(v, maior ? 9 : 5); x.fas = mudar(x.fas, maior ? 4 : 2); somarAoNome(v, 'arte', maior ? 2 : 1);
    const t = `Gravou uma música com ${outro}${maior ? ', que tinha muito mais público' : ''}.`;
    escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
    return `${t} Gente que nunca tinha ouvido o seu nome apareceu no show seguinte.`;
  }
  const q = (h - 55) / 60 + (x.fas - 40) / 200 + r.normal() * 0.35;
  const pegou = q >= 0.75 ? 2 : q >= 0.2 ? 1 : 0;
  crescerPublico(v, (op.qual === 'single' ? [0, 5, 13] : [1, 4, 8])[pegou]);
  x.fas = mudar(x.fas, (op.qual === 'single' ? [-1, 2, 7] : [0, 1, 2])[pegou]);
  if (op.qual === 'single' && pegou) somarAoNome(v, 'arte', pegou * 1.5);
  const renda = pegou ? Math.round(l.custo * (pegou === 2 ? 3.5 : 0.8) / 50) * 50 : 0;
  if (renda) { v.financas.conta += renda; lancar(v, 'Direitos de uma música', 'renda', renda); }
  const texto = op.qual === 'single'
    ? ['A música saiu e quase ninguém ouviu.', 'A música saiu e tocou por aí: no bar, no carro, na festa de alguém.', 'A música pegou. Gente que não sabia o seu nome sabia o refrão.'][pegou]
    : ['A versão ficou igual à original, e para isso já havia a original.', 'A versão agradou: pediram nos shows.', 'A versão correu mais do que a original, por umas semanas.'][pegou];
  if (pegou === 2) escrever(v, { texto, relevancia: 'biografia', tema: 'trabalho', tom: 'bom', escolha: true });
  return `${texto}${renda ? ` Rendeu ${dinheiro(renda)}.` : ''}`;
}

registrarExtra38(['arte55'], dispArte55 as never, fazerArte55 as never);
