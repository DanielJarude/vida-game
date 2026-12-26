/**
 * VIDA 42 · as ações do artista (a data marcante, o projeto em etapas, o grupo) e o fechamento do ano artístico.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { emProducao, receberDaCena71 } from '../../sistemas/audiovisual';
import type { Art42, TipoProjeto42 } from '../tipos42';
import { ano42, anoQueFecha42, anoTemporada42, feitaNoAno } from '../comum42';
import { obraUnica71 } from '../../v53/arte/tiposObra53';
import { art42De, artistaAtivo42, anoDoGrupoArte42, escolhasDaData42, fazerData42, fazerGrupoArte42, type AcaoGrupoArte42 } from './arte42';
import { etapasPorAno71, papelAPreparar71, PROJETO_DA_LINGUAGEM42, abandonarProjeto42, comecarProjeto42, custoBase42, etapaAtual42, etapasNoAno42, fazerEtapa42, opcoesDaEtapa42, type Linguagem42 } from './projeto42';

export type OpArte42 =
  | { o: 'arte42'; acao: 'data'; id: string; escolha: string }
  | { o: 'arte42'; acao: 'comecar'; tipo: TipoProjeto42; titulo?: string }
  | { o: 'arte42'; acao: 'etapa'; escolha: string }
  | { o: 'arte42'; acao: 'abandonar' }
  | { o: 'arte42'; acao: 'grupo'; grupo: AcaoGrupoArte42; alvo?: string };

/** Os projetos que cabem na linguagem: o próprio (o álbum, a peça, o espetáculo, o livro) e, na atuação, o papel da produção. */
export function projetosPossiveis42(v: Vida, ling: Linguagem42): TipoProjeto42[] {
  const l: TipoProjeto42[] = [PROJETO_DA_LINGUAGEM42[ling]];
  if (ling === 'cena' && emProducao(v).length) l.push('papel');
  return l;
}

export function disponibilidadeArte42(v: Vida, op: OpArte42): Veredito {
  const a = artistaAtivo42(v);
  if (!a) return bloqueio('requisito', 'Só para quem vive (ou tenta viver) da arte.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Preso, não há palco.');
  const x = art42De(v)!;
  const ano = anoTemporada42(v);
  switch (op.acao) {
    case 'data': {
      const k = x.datas.findIndex(d => d.id === op.id);
      if (k < 0) return bloqueio('impossivel', 'Essa data não é deste ano.');
      if (x.datas[k].feito) return bloqueio('incompativel', 'Essa já foi.');
      if (x.datas.slice(0, k).some(d => !d.feito)) return bloqueio('incompativel', 'Uma de cada vez, na ordem da agenda.');
      if (!escolhasDaData42(a.ling, x.datas[k]).some(o => o.id === op.escolha)) return bloqueio('impossivel', 'Essa escolha não cabe aqui.');
      return PERMITIDO;
    }
    case 'comecar': {
      if (obraUnica71(v)) return bloqueio('incompativel', 'A obra se começa na parte "A obra" do seu ofício.');
      if (x.projeto) return bloqueio('incompativel', 'Um projeto de cada vez: termine (ou engavete) o atual.');
      // VIDA 71: o livro (ou a temporada) do ofício e o daqui são o mesmo tempo de trabalho: dava para escrever dois livros juntos.
      if ((op.tipo === 'livro' || op.tipo === 'espetaculo') && v.obra53?.projeto && v.obra53.oc === v.trabalho.atual?.ocupacaoId) return bloqueio('incompativel', `"${v.obra53.projeto.titulo}" ainda está em curso: termine antes.`);
      if (!projetosPossiveis42(v, a.ling).includes(op.tipo)) return bloqueio('impossivel', op.tipo === 'papel' ? 'O papel é de uma produção em andamento — e não há nenhuma agora.' : 'Esse projeto não é da sua linguagem.');
      if (op.tipo === 'papel' && !papelAPreparar71(v, x)) return bloqueio('incompativel', 'Esse papel já foi preparado.');
      return PERMITIDO;
    }
    case 'etapa': {
      const p = x.projeto;
      if (!p) return bloqueio('requisito', 'Comece um projeto antes.');
      if (etapasNoAno42(p, ano) >= etapasPorAno71(p)) return bloqueio('incompativel', p.tipo === 'papel' ? 'As três etapas do papel já foram feitas neste ano.' : 'Duas etapas por ano: o resto do tempo é para viver (e o trabalho amadurece).');
      const ops = opcoesDaEtapa42(p.tipo, etapaAtual42(p), ano42(v));
      const o = ops.find(y => y.id === op.escolha);
      if (!o) return bloqueio('impossivel', 'Essa escolha não cabe nessa etapa (ou não existe na época).');
      const custo = Math.round(custoBase42(v) * o.custo / 100) * 100;
      if (custo > v.financas.conta) return bloqueio('requisito', `Custa ${custo.toLocaleString('pt-BR')} — e não há esse dinheiro na conta.`);
      return PERMITIDO;
    }
    case 'abandonar': return x.projeto ? PERMITIDO : bloqueio('requisito', 'Não há projeto em andamento.');
    case 'grupo': {
      const chave = op.grupo === 'aproximar' ? `aproximar:${op.alvo}` : op.grupo;
      if (feitaNoAno(x.feitas, chave, ano)) return bloqueio('incompativel', 'Já foi feito neste ano.');
      if (op.grupo === 'aproximar' && !x.grupo.some(p => p.id === op.alvo && p.saiu === undefined)) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
      if (op.grupo === 'creditos' && a.ling === 'escrita') return bloqueio('impossivel', 'O livro é seu: não há direitos a dividir com o grupo.');
      return PERMITIDO;
    }
  }
}

export function fazerArte42(v: Vida, op: OpArte42): string {
  const x = art42De(v)!;
  switch (op.acao) {
    case 'data': return fazerData42(v, x, op.id, op.escolha);
    case 'comecar': { const p = comecarProjeto42(v, x, op.tipo, op.titulo); return `Começou ${p.tipo === 'papel' ? `a preparação para "${p.titulo}"` : `"${p.titulo}"`}. Agora, etapa por etapa.`; }
    case 'etapa': return fazerEtapa42(v, x, op.escolha);
    case 'abandonar': return abandonarProjeto42(v, x);
    case 'grupo': return fazerGrupoArte42(v, x, op.grupo, op.alvo);
  }
}

/** O ano que fecha: o que não foi vivido é simulado (com a escolha segura), o livro do ano, o grupo anda. */
export function anoDaArte42(v: Vida): void {
  const a = artistaAtivo42(v);
  const x = v.c42?.art;
  if (!a || !x || x.linguagem !== a.ling) return;
  const ano = anoQueFecha42(v);
  if (x.ano === ano) {
    for (const d of x.datas) if (!d.feito) fazerData42(v, x, d.id, escolhasDaData42(a.ling, d)[0].id, true);
    fecharLivroDaArte42(x, ano);
  }
  anoDoGrupoArte42(v, x, ano);
  // VIDA 71: o contrato fixo de elenco paga o ano (era assinado e nunca mais pagava).
  if (x.contrato?.fixo && ano42(v) <= x.contrato.ate + 1 && ano42(v) > x.contrato.desde) { v.financas.conta += x.contrato.fixo; receberDaCena71(v, x.contrato.fixo, 0, `Contrato com ${x.contrato.nome}`); }
  // O contrato vence: a casa decide (pela mesa) se renova; aqui só acaba.
  if (x.contrato && ano42(v) > x.contrato.ate) x.contrato = undefined;
}

export function fecharLivroDaArte42(x: Art42, ano: number): void {
  if (x.livro.some(l => l.ano === ano && l.linhas.length)) return;
  const ds = x.datas.filter(d => d.feito);
  if (!ds.length) return;
  const media = ds.reduce((s, d) => s + d.feito!.nota, 0) / ds.length;
  const renda = ds.reduce((s, d) => s + d.feito!.renda, 0);
  x.livro.push({
    ano,
    linhas: ds.map(d => ({ titulo: d.titulo, resultado: `${d.feito!.texto.replace(/^[^:]*: /, '')}${d.feito!.simulado ? ' (sem você decidir)' : ''}`, nota: d.feito!.nota })),
    resumo: `${ds.filter(d => d.feito!.marcante).length} noites para lembrar em ${ds.length}; nota média ${media.toFixed(1)}${renda ? `; ${renda.toLocaleString('pt-BR')} de bilheteria` : ''}.`,
    soma: Math.round((media - 6) * 10) / 10
  });
  if (x.livro.length > 25) x.livro.splice(0, x.livro.length - 25);
}

registrarExtra38(['arte42'], disponibilidadeArte42 as never, fazerArte42 as never);
registrarGanchoDoAno39(v => anoDaArte42(v));
