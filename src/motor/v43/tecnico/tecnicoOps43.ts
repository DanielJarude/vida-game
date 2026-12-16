/**
 * VIDA 43 · as ações do técnico: o plano e o intervalo dos jogos marcantes, o elenco (conversar, a braçadeira, barrar
 * quem não rende, subir o garoto, a reunião do grupo) e a torcida (a coletiva, a dedicatória, responder às vaias).
 */
import type { Vida } from '../../tipos';
import { clamp } from '../../rng';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoAntesDoAno43, registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';
import { escrever } from '../../nucleo';
import { habilidade } from '../../sistemas/frentes';
import { oClube } from '../../dados/clubes';
import { anoQueFecha42, anoTemporada42, mudar } from '../../v42/comum42';
import { DESENHOS55, NOME_POSICAO43, desenhosDaEpoca55, onze43, refazerForcas55, anoDoTec43, simularPendentesTec43, jogarIntervalo43, jogarPlano43, planos43, statusTorcidaTec43, tec43De, tecnicoAtivo43, trocas43 } from './tecnico43';

export type AcaoElenco43 = 'conversar' | 'capitao' | 'barrar' | 'promover' | 'reuniao' | 'escalar';
export type AcaoTorcidaTec43 = 'coletiva' | 'dedicar' | 'responder';

export type OpTecnico43 =
  | { o: 'tecnico43'; acao: 'plano'; id: string; plano: string }
  | { o: 'tecnico43'; acao: 'intervalo'; id: string; troca: string }
  | { o: 'tecnico43'; acao: 'elenco'; elenco: AcaoElenco43; alvo?: string }
  | { o: 'tecnico43'; acao: 'desenho'; desenho: string }
  | { o: 'tecnico43'; acao: 'torcida'; torcida: AcaoTorcidaTec43 };

const feita = (f: Record<string, number>, k: string, ano: number) => f[k] === ano;

export function disponibilidadeTecnico43(v: Vida, op: OpTecnico43): Veredito {
  const p = tecnicoAtivo43(v);
  if (!p) return bloqueio('requisito', 'Só para quem está no comando de um clube.');
  const x = tec43De(v)!;
  const ano = anoTemporada42(v);
  switch (op.acao) {
    case 'plano': {
      const k = x.jogos.findIndex(j => j.id === op.id);
      if (k < 0) return bloqueio('impossivel', 'Esse jogo não é desta temporada.');
      const j = x.jogos[k];
      if (j.feito || j.meio) return bloqueio('incompativel', 'O plano deste jogo já foi escolhido.');
      if (x.jogos.slice(0, k).some(y => !y.feito)) return bloqueio('incompativel', 'Um jogo de cada vez, na ordem do calendário.');
      if (!planos43(x, j).some(o => o.id === op.plano)) return bloqueio('impossivel', 'Esse plano não cabe aqui.');
      return PERMITIDO;
    }
    case 'intervalo': {
      const j = x.jogos.find(y => y.id === op.id);
      if (!j || !j.meio || j.feito) return bloqueio('incompativel', 'O intervalo é depois do primeiro tempo.');
      if (!trocas43(j).some(o => o.id === op.troca)) return bloqueio('impossivel', 'A regra da época não permite essa troca.');
      return PERMITIDO;
    }
    case 'elenco': {
      if (op.elenco === 'escalar') {
        const e = x.elenco.find(y => y.id === op.alvo && y.saiu === undefined);
        if (!e?.posicao) return bloqueio('impossivel', 'Essa pessoa não está mais no grupo.');
        if (onze43(x, ano).some(y => y.id === e.id)) return bloqueio('incompativel', 'Ele já está entre os onze.');
        return PERMITIDO;
      }
      const chave = op.elenco === 'conversar' ? `conversar:${op.alvo}` : op.elenco;
      if (feita(x.feitas, chave, ano)) return bloqueio('incompativel', 'Já foi feito nesta temporada.');
      if (op.elenco === 'reuniao') return PERMITIDO;
      const a = x.elenco.find(y => y.id === op.alvo && y.saiu === undefined) ?? (op.elenco === 'conversar' ? x.staff.find(y => y.id === op.alvo) : undefined);
      if (!a) return bloqueio('impossivel', 'Essa pessoa não está mais no grupo.');
      if (op.elenco === 'capitao' && x.capitao === a.id) return bloqueio('incompativel', 'Ele já é o capitão.');
      if (op.elenco === 'barrar' && a.barrado === ano) return bloqueio('incompativel', 'Ele já está fora do time.');
      if (op.elenco === 'promover' && a.papel !== 'garoto da base') return bloqueio('impossivel', 'Só o garoto da base sobe para o time de cima.');
      return PERMITIDO;
    }
    case 'desenho': {
      if (!desenhosDaEpoca55(ano).some(d => d.id === op.desenho)) return bloqueio('impossivel', 'Ninguém joga assim nesta época.');
      if ((x.desenho ?? DESENHOS55[0].id) === op.desenho) return bloqueio('incompativel', 'O time já joga assim.');
      return PERMITIDO;
    }
    case 'torcida': {
      if (feita(x.feitas, `torcida:${op.torcida}`, ano)) return bloqueio('incompativel', 'Já foi feito nesta temporada.');
      const st = statusTorcidaTec43(x.torcida);
      if (op.torcida === 'responder' && st !== 'desconfiada' && st !== 'burro') return bloqueio('incompativel', 'A torcida não está contra você — não há vaia para responder.');
      if (op.torcida === 'dedicar' && !x.jogos.some(j => j.feito?.resultado === 'v')) return bloqueio('incompativel', 'Falta uma vitória para dedicar.');
      return PERMITIDO;
    }
  }
}

export function fazerTecnico43(v: Vida, op: OpTecnico43): string {
  const p = tecnicoAtivo43(v)!;
  const x = tec43De(v)!;
  const ano = anoTemporada42(v);
  switch (op.acao) {
    case 'plano': return jogarPlano43(v, op.id, op.plano);
    case 'intervalo': {
      const f = jogarIntervalo43(v, op.id, op.troca);
      return f ? f.texto : 'O jogo não terminou.';
    }
    case 'desenho': {
      x.desenho = op.desenho;
      refazerForcas55(v, x);
      return `O time passa a jogar no ${op.desenho}. ${DESENHOS55.find(d => d.id === op.desenho)!.sobre}`;
    }
    case 'elenco': {
      if (op.elenco === 'escalar') {
        const e = x.elenco.find(y => y.id === op.alvo)!;
        // Quem sai é o mais fraco do setor; se foi escalado à mão, deixa de ser.
        const sai = onze43(x, ano).filter(y => y.posicao === e.posicao).sort((a, b) => (a.forca ?? 0) - (b.forca ?? 0))[0];
        x.escalados = [...(x.escalados ?? []).filter(id => id !== sai?.id), e.id];
        e.barrado = undefined;
        e.relacao = mudar(e.relacao, 5);
        if (sai) sai.relacao = mudar(sai.relacao, -4);
        refazerForcas55(v, x);
        return `${e.nome} entra no time (${NOME_POSICAO43[e.posicao!]}, bola ${e.forca})${sai ? `; ${sai.nome} (bola ${sai.forca}) vai para o banco` : ''}.`;
      }
      x.feitas[op.elenco === 'conversar' ? `conversar:${op.alvo}` : op.elenco] = ano;
      const a = x.elenco.find(y => y.id === op.alvo) ?? x.staff.find(y => y.id === op.alvo);
      const lid = habilidade(v, 'lideranca');
      switch (op.elenco) {
        case 'conversar': {
          a!.relacao = mudar(a!.relacao, 6 + lid / 25);
          if (a!.papel === 'o presidente do clube' || a!.papel === 'o diretor de futebol') { p.pressao = Math.round(clamp(p.pressao - 4)); return `O café com ${a!.nome} (${a!.papel}) acalmou a sala da diretoria por um tempo.`; }
          if (a!.traco === 'encrenqueiro') { p.vestiario = Math.round(clamp(p.vestiario + 2)); return `Você chamou ${a!.nome} para conversar a sós. Ele ouviu — e parou de reclamar no treino.`; }
          return `Uma conversa longa com ${a!.nome}, ${a!.papel}. Ele saiu dizendo que entendeu o que você quer dele.`;
        }
        case 'capitao': {
          const antigo = x.elenco.find(y => y.id === x.capitao);
          if (antigo) { antigo.relacao = mudar(antigo.relacao, -10); if (antigo.papel === 'o capitão') antigo.papel = 'titular'; }
          x.capitao = a!.id;
          if (a!.papel !== 'o craque') a!.papel = 'o capitão';
          a!.relacao = mudar(a!.relacao, 10);
          p.vestiario = Math.round(clamp(p.vestiario + ((a!.idade ?? 25) >= 28 ? 2 : -2)));
          return `A braçadeira agora é de ${a!.nome}.${antigo ? ` ${antigo.nome} soube pelo jornal — e não gostou.` : ''}`;
        }
        case 'barrar': {
          a!.barrado = ano;
          x.escalados = x.escalados?.filter(id => id !== a!.id);
          refazerForcas55(v, x);
          a!.relacao = mudar(a!.relacao, -18);
          const craque = a!.papel === 'o craque';
          p.vestiario = Math.round(clamp(p.vestiario + (craque ? (lid >= 55 ? 3 : -5) : 1)));
          const t = craque ? `Você barrou ${a!.nome}, o craque. ${lid >= 55 ? 'O grupo entendeu o recado: aqui, joga quem treina.' : 'Metade do vestiário ficou do lado dele.'}` : `${a!.nome} foi para o banco. Ninguém reclamou em voz alta.`;
          if (craque) escrever(v, { texto: t, relevancia: 'biografia', tema: 'trabalho' });
          return t;
        }
        case 'promover': {
          a!.papel = 'titular';
          a!.relacao = mudar(a!.relacao, 12);
          a!.forca = Math.round(clamp((a!.forca ?? 55) + 2, 30, 95));
          x.torcida = mudar(x.torcida, 2);
          return `${a!.nome} subiu de vez para o time de cima. A torcida gosta de ver o garoto da casa.`;
        }
        case 'reuniao': {
          const deu = p.vestiario >= 45 || lid >= 55;
          p.vestiario = Math.round(clamp(p.vestiario + (deu ? 6 : -2)));
          for (const y of x.elenco) if (y.saiu === undefined) y.relacao = mudar(y.relacao, deu ? 3 : -1);
          return deu ? 'A reunião do grupo, sem a diretoria, acabou com o time abraçado no centro do campo.' : 'A reunião do grupo virou cobrança de um contra o outro. Você encerrou antes da hora.';
        }
      }
      return '';
    }
    case 'torcida': {
      x.feitas[`torcida:${op.torcida}`] = ano;
      switch (op.torcida) {
        case 'coletiva': { x.torcida = mudar(x.torcida, 3); p.pressao = Math.round(clamp(p.pressao - 2)); return 'Na coletiva, você assumiu os erros e defendeu os jogadores. Na arquibancada, gostaram.'; }
        case 'dedicar': { x.torcida = mudar(x.torcida, 4); return `Você dedicou a vitória à torcida ${oClube(x.clube).replace(/^o /, 'do ')}. Viralizou no grupo dos torcedores.`; }
        case 'responder': {
          const deu = habilidade(v, 'lideranca') >= 50 && x.torcida >= 20;
          x.torcida = mudar(x.torcida, deu ? 6 : -6);
          return deu ? 'Você foi até a grade conversar com a organizada. Saiu de lá com um prazo — e com respeito.' : 'O gesto para a arquibancada depois do gol foi filmado. A torcida não esqueceu.';
        }
      }
    }
  }
}

registrarExtra38(['tecnico43'], disponibilidadeTecnico43 as never, fazerTecnico43 as never);
// Antes do ano andar (e de a diretoria julgar), os jogos que ficaram sem decisão são jogados: a temporada inteira conta.
registrarGanchoAntesDoAno43(v => { const p = tecnicoAtivo43(v); if (p && v.c43?.tec?.clube === p.clube) simularPendentesTec43(v, anoQueFecha42(v)); });
registrarGanchoDoAno39(v => { if (v.c43?.tec) anoDoTec43(v); });
