/** VIDA 66 · a braçadeira com função: a briga do vestiário, a pauta com a diretoria e o salário que o clube deve. */
import type { Vida } from '../../../motor/tipos';
import { BotaoAcao } from '../../comum';
import { dinheiro, flex, ge } from '../../../motor/texto';
import { anoTemporada42 } from '../../../motor/v42/comum42';
import { cap66, emDez66, papelNoGrupo66 } from '../../../motor/v66/esporte/comum66';
import { oClube } from '../../../motor/dados/clubes';
import { COBRANCAS66, PAUTAS66, brigaDoAno66, capitaoDe66, chanceDaCobranca66, chanceDaPauta66, chanceDeMediar66, type Cobranca66, type Pauta66 } from '../../../motor/v66/esporte/capitao66';
import { P42, type Agir } from '../../v42/Comum42';
import './esporte66.css';

/** O salário atrasado, no alto de Trabalho: é dinheiro seu parado e só vale até a virada. */
export function SalarioAtrasado66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = capitaoDe66(vida), d = c?.f.atraso;
  if (!c || !d) return null;
  return (
    <section className="esp66 mesa42__assunto" data-atraso66 aria-labelledby="atraso66-titulo">
      <h3 id="atraso66-titulo" className="subtitulo">O clube deve {d.meses} meses de salário</h3>
      <p>{cap66(oClube(c.clube))} deve ao elenco inteiro; {dinheiro(d.valor)} são seus. Quem usa a braçadeira é quem cobra. Sem cobrança até a virada, vem a metade, e a sua moral cai.</p>
      <div className="mesa42__opcoes">
        {(Object.keys(COBRANCAS66) as Cobranca66[]).map(k => <BotaoAcao key={k} vida={vida} agir={agir} acao={P42({ o: 'capitao66', acao: 'salario', como: k })}>{COBRANCAS66[k].nome}<small className="mesa42__efeito">Dá certo: {emDez66(chanceDaCobranca66(c.x, k))}. {COBRANCAS66[k].sobre}</small></BotaoAcao>)}
      </div>
    </section>
  );
}

/** No vestiário: o que se espera de quem usa a braçadeira neste ano. */
export function Bracadeira66({ vida, agir }: { vida: Vida; agir: Agir }) {
  const c = capitaoDe66(vida);
  if (!c) return null;
  const ano = anoTemporada42(vida), b = brigaDoAno66(vida, c.x);
  const mediou = c.f.feitas['mediar'] === ano, foi = c.f.feitas['diretoria'] === ano;
  const nota = (i: string) => <small className="mesa42__efeito">{i}</small>;
  const doAno = c.f.historia.filter(h => h.ano === ano);
  return (
    <section className="esp42__bloco esp66" data-capitao66 aria-labelledby="capitao66-titulo">
      <h4 id="capitao66-titulo">A braçadeira · {flex(ge(vida), 'capitão', 'capitã', 'capitão')}</h4>
      {doAno.map((h, k) => <p key={k} className="esp66__volta">{h.texto}</p>)}
      {!mediou && b && (
        <>
          <p>{b.a.nome} ({papelNoGrupo66(b.a.papel, true)}) e {b.b.nome} ({papelNoGrupo66(b.b.papel, true)}) brigaram {b.motivo}. O grupo espera você. Sem resposta, a briga passa sozinha.</p>
          <div className="mesa42__opcoes">
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'capitao66', acao: 'mediar', lado: 'ouvir' })}>Conversar a portas fechadas, todo mundo junto{nota(`Dá certo: ${emDez66(chanceDeMediar66(c.x))}. Moral +6 e as duas relações sobem; se falhar, tudo cai 3.`)}</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'capitao66', acao: 'mediar', lado: 'a' })}>Dar razão a {b.a.nome}{nota('Ganha um lado e perde o outro, que cobra no ano que vem.')}</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'capitao66', acao: 'mediar', lado: 'b' })}>Dar razão a {b.b.nome}{nota('Ganha um lado e perde o outro, que cobra no ano que vem.')}</BotaoAcao>
            <BotaoAcao vida={vida} agir={agir} acao={P42({ o: 'capitao66', acao: 'mediar', lado: 'tecnico' })}>Levar ao técnico{nota('Resolve com multa: a confiança do técnico sobe, a moral cai 5.')}</BotaoAcao>
          </div>
        </>
      )}
      {!foi && (
        <>
          <p className="nota42">Uma pauta por temporada com a diretoria. A moral no vestiário pesa na resposta.</p>
          <div className="mesa42__opcoes">
            {(Object.keys(PAUTAS66) as Pauta66[]).map(p => <BotaoAcao key={p} vida={vida} agir={agir} ocultarImpossivel acao={P42({ o: 'capitao66', acao: 'diretoria', pauta: p })}>{PAUTAS66[p].nome}{nota(`Aceitam: ${emDez66(chanceDaPauta66(vida, c.x, p))}. ${PAUTAS66[p].sobre}`)}</BotaoAcao>)}
          </div>
        </>
      )}
      {mediou && foi && !doAno.length && <p className="nota42">O ano de quem lidera já está resolvido.</p>}
    </section>
  );
}
