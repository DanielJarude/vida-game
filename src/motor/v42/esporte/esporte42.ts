/**
 * VIDA 42 · as ações do atleta (jogar um evento marcante, o grupo, a torcida) e o fechamento do ano esportivo.
 */
import type { Vida } from '../../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { escrever } from '../../nucleo';
import { doClube } from '../../dados/clubes';
import { anoQueFecha42, anoTemporada42, feitaNoAno, marca42, mudar } from '../comum42';
import { atletaAtivo42, esp42De, escolhasDo42, fecharLivro42, jogar42, simularPendentes42 } from './temporada42';
import { anoDoGrupo42, fazerGrupo42, type AcaoGrupo42 } from './grupo42';
import { acoesDaTorcida42, fazerTorcida42, sincronizar42, statusDaTorcida42, type AcaoTorcida42 } from './torcida42';

export type OpEsporte42 =
  | { o: 'esporte42'; acao: 'jogar'; id: string; escolha: string }
  | { o: 'esporte42'; acao: 'grupo'; grupo: AcaoGrupo42; alvo?: string }
  | { o: 'esporte42'; acao: 'torcida'; torcida: AcaoTorcida42 };

export function disponibilidadeEsporte42(v: Vida, op: OpEsporte42): Veredito {
  const a = atletaAtivo42(v);
  if (!a) return bloqueio('requisito', 'Só para quem compete como profissional.');
  if (v.justica?.prisao) return bloqueio('incompativel', 'Preso, não se compete.');
  const x = esp42De(v)!;
  const ano = anoTemporada42(v);
  switch (op.acao) {
    case 'jogar': {
      const k = x.jogos.findIndex(j => j.id === op.id);
      if (k < 0) return bloqueio('impossivel', 'Esse evento não é desta temporada.');
      if (x.jogos[k].feito) return bloqueio('incompativel', 'Esse já foi.');
      if (x.jogos.slice(0, k).some(j => !j.feito)) return bloqueio('incompativel', 'Um de cada vez, na ordem do calendário.');
      if (!escolhasDo42(v, x.jogos[k], a.familia).some(o => o.id === op.escolha)) return bloqueio('impossivel', 'Essa escolha não cabe aqui.');
      return PERMITIDO;
    }
    case 'grupo': {
      const g = op.grupo;
      const chave = g === 'aproximar' ? `aproximar:${op.alvo}` : g;
      if (feitaNoAno(x.feitas, chave, ano)) return bloqueio('incompativel', 'Já foi feito neste ano.');
      if (g === 'aproximar' && !x.grupo.some(p => p.id === op.alvo && p.saiu === undefined)) return bloqueio('impossivel', 'Essa pessoa não está mais aqui.');
      if (g === 'defender_jovem' && (a.familia !== 'coletivo' || !x.grupo.some(p => /jovem/.test(p.papel) && p.saiu === undefined))) return bloqueio('impossivel', 'Não há um jovem da base no grupo.');
      if (g === 'pico') {
        if (a.familia !== 'circuito') return bloqueio('impossivel', 'O pico da preparação é de quem compete em circuito.');
        if (x.pico) return bloqueio('incompativel', 'O pico do ano já foi escolhido.');
        if (x.jogos.some(j => j.feito)) return bloqueio('incompativel', 'A temporada já começou: o pico se escolhe antes da primeira prova.');
        if (!x.jogos.some(j => j.id === op.alvo)) return bloqueio('impossivel', 'Escolha uma competição do calendário.');
      }
      if (g === 'corte') {
        if (a.familia !== 'luta') return bloqueio('impossivel', 'O corte de peso é do lutador.');
        if (x.corte && x.jogos.some(j => j.feito)) return bloqueio('incompativel', 'O corte se decide antes da primeira luta do ano.');
        if (!['forte', 'moderado', 'subir'].includes(op.alvo ?? '')) return bloqueio('impossivel', 'Forte, moderado ou subir de categoria.');
      }
      if ((g === 'cobrar' || g === 'defender_jovem') && a.familia === 'circuito') return bloqueio('impossivel', 'No individual, não há vestiário para cobrar.');
      return PERMITIDO;
    }
    case 'torcida': {
      if (!acoesDaTorcida42(x, ano).includes(op.torcida)) return bloqueio('impossivel', 'Isso não cabe na sua fase com a torcida agora.');
      if (feitaNoAno(x.feitas, `torcida:${op.torcida}`, ano)) return bloqueio('incompativel', 'Já foi feito neste ano.');
      if (op.torcida === 'escudo' && x.torcida < 40) return bloqueio('incompativel', 'Com a torcida contra, o beijo no escudo soa falso — e seria vaiado.');
      if (op.torcida === 'responder' && statusDaTorcida42(x.torcida) !== 'cobrado' && statusDaTorcida42(x.torcida) !== 'vaiado') return bloqueio('incompativel', 'A torcida não está contra você — não há vaia para responder.');
      return PERMITIDO;
    }
  }
}

export function fazerEsporte42(v: Vida, op: OpEsporte42): string {
  const x = esp42De(v)!;
  switch (op.acao) {
    case 'jogar': return jogar42(v, op.id, op.escolha)?.texto ?? 'O jogo não aconteceu.';
    case 'grupo': return fazerGrupo42(v, x, op.grupo, op.alvo);
    case 'torcida': return fazerTorcida42(v, x, op.torcida);
  }
}

/** O fechamento do ano esportivo: o que não se jogou é simulado, o livro fecha, o grupo e a torcida andam. */
export function anoDoEsporte42(v: Vida): void {
  const a = atletaAtivo42(v);
  if (!a) { despedida42(v); return; }
  const ano = anoQueFecha42(v);
  simularPendentes42(v, ano);
  fecharLivro42(v, ano);
  const x = v.c42?.esp;
  if (!x) return;
  anoDoGrupo42(v, x, a, ano);
  // A torcida esfria devagar sem jogos grandes — menos o ídolo, que fica.
  if (x.torcida < 85) x.torcida = mudar(x.torcida, x.torcida > 55 ? -2 : x.torcida < 45 ? 2 : 0);
  sincronizar42(x);
}

/** Quem parou de competir: como cada torcida lembra (o ídolo ganha o jogo de despedida; o traidor, o silêncio). Uma vez. */
export function despedida42(v: Vida): void {
  const x = v.c42?.esp;
  if (!x || x.despedida !== undefined || v.caminhos.esporte?.fase === 'profissional') return;
  x.despedida = v.t;
  const ts = Object.entries(x.torcidas ?? {}).filter(([k]) => !k.startsWith('org:') && k !== 'publico');
  const idolo = ts.filter(([, t]) => t.relacao >= 85).map(([c, t]) => (t.apelido ? `${doClube(c)} (que chamava você de "${t.apelido}")` : doClube(c)));
  const traiu = ts.filter(([, t]) => t.relacao < 30).map(([c]) => doClube(c));
  const partes = [
    idolo.length ? `A torcida ${idolo.join(' e a ')} fez um jogo de despedida para você, estádio cheio.` : '',
    traiu.length ? `Na torcida ${traiu.join(' e na ')}, o seu nome ainda é vaiado.` : '',
    !idolo.length && !traiu.length && ts.length ? 'Você parou sem festa: as torcidas por onde passou lembram com respeito.' : ''
  ].filter(Boolean);
  if (!partes.length) return;
  const texto = partes.join(' ');
  escrever(v, { texto, relevancia: idolo.length ? 'marco' : 'biografia', tema: 'trabalho', tom: idolo.length ? 'bom' : traiu.length ? 'ruim' : undefined });
  marca42(v, texto);
}

registrarExtra38(['esporte42'], disponibilidadeEsporte42 as never, fazerEsporte42 as never);
registrarGanchoDoAno39(v => anoDoEsporte42(v));
