/**
 * VIDA 71 · o que se vê de longe (na grande viagem ou no ano de intercâmbio): os clubes e a política sem as portas que pedem
 * presença. Fica o que você é lá e o que ainda dá para fazer por telefone; o resto espera a volta, dito uma vez só.
 */
import type { ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { anoDe } from '../../motor/tempo';
import { bloqueioDaEstrada70 } from '../../motor/sistemas/estrada70';
import { fora71 } from '../../motor/sistemas/fora71';
import { nomeDoCargo40, torcidaAtiva40 } from '../../motor/sistemas/torcida40';
import { leituraDasAliancas } from '../../motor/sistemas/aliancas';
import { leituraPolitica } from '../../motor/sistemas/politica';
import { nomeDoCargo41, socioAtivo41 } from '../../motor/v41/clube/socio41';
import { NOME_CARGO53 } from '../../motor/v53/carnaval/carnaval53';
import { AcoesVivas, BotaoAcao, Dado, type AcaoViva } from '../comum';
import '../v70/lar70.css';

type P = { vida: Vida; agir: (a: Acao) => boolean };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const op = (o: string, acao: string) => ({ tipo: 'personalizar', op: { o, acao } } as unknown as Acao);
const onde = (v: Vida) => (fora71(v) ? 'no intercâmbio' : 'na estrada');

function Linha({ titulo, sub, children }: { titulo: string; sub: string; children?: ReactNode }) {
  return <li className="linha70"><div className="linha70__a"><span className="linha70__t"><b>{titulo}</b><small>{sub}</small></span></div>{children && <div className="linha70__acoes">{children}</div>}</li>;
}

export function Socio71({ vida, agir }: P) {
  const s = socioAtivo41(vida);
  if (!s) return <p className="nota">Para virar sócio de um clube é preciso ir à sede: espera a volta.</p>;
  return <ul className="linhas70"><Linha titulo={s.clube} sub={`${cap(nomeDoCargo41(s))}. A anuidade continua; quem não aparece perde um pouco de prestígio.`}>
    {s.convite && <BotaoAcao vida={vida} agir={agir} acao={op('socio41', 'recusar_convite')} variante="discreto" ocultarBloqueado>Recusar o convite da diretoria</BotaoAcao>}
    {s.cargo === 2 && <BotaoAcao vida={vida} agir={agir} acao={op('socio41', 'deixar_pasta')} variante="discreto" ocultarBloqueado>Deixar a pasta</BotaoAcao>}
    {s.cargo === 4 && <BotaoAcao vida={vida} agir={agir} acao={op('socio41', 'renunciar')} variante="discreto" ocultarBloqueado>Renunciar à presidência</BotaoAcao>}
    <BotaoAcao vida={vida} agir={agir} acao={op('socio41', 'sair')} variante="discreto" ocultarBloqueado>Deixar de ser sócio</BotaoAcao>
  </Linha></ul>;
}

export function ClubesDeLonge71({ vida, agir }: P) {
  const t = torcidaAtiva40(vida), c = vida.carnaval53 && vida.carnaval53.saiu === undefined ? vida.carnaval53 : undefined, tiro = vida.armas40?.clube;
  return (
    <section className="cotidiano38" aria-labelledby="titulo-clubes71" data-de-longe71="clubes">
      <h2 id="titulo-clubes71" className="secao-fio">O que é seu e ficou lá</h2>
      {t || c || tiro ? <><p>Você está {onde(vida)}. Os jogos, os ensaios e os treinos seguem sem você, e o seu lugar espera a volta.</p>
        <ul className="linhas70">
          {t && <Linha titulo={t.nome} sub={`${cap(nomeDoCargo40(t))} desde ${anoDe(t.tCargo)}`}><BotaoAcao vida={vida} agir={agir} acao={op('torcida40', 'sair')} variante="discreto" ocultarBloqueado>Sair da torcida</BotaoAcao></Linha>}
          {c && <Linha titulo={c.escola} sub={`${cap(NOME_CARGO53[c.cargo](vida))}. O desfile deste ano acontece sem você`}><BotaoAcao vida={vida} agir={agir} acao={op('carnaval53', 'sair')} variante="discreto" ocultarBloqueado>Deixar a escola</BotaoAcao></Linha>}
          {tiro && <Linha titulo={tiro.nome} sub="A anuidade continua; a mira perde um pouco sem treino"><BotaoAcao vida={vida} agir={agir} acao={op('armas40', 'sair')} variante="discreto" ocultarBloqueado>Sair do clube de tiro</BotaoAcao></Linha>}
        </ul></>
        : <p>Você ainda não faz parte de nenhum clube, e {onde(vida)} não dá para entrar. A arquibancada, a quadra e o estande esperam a volta.</p>}
    </section>
  );
}

export function PoliticaDeLonge71({ vida, agir, acoes = [], ir }: P & { acoes?: AcaoViva[]; ir?: (d: string) => void }) {
  const l = leituraPolitica(vida);
  if (!l) return <p className="nota" data-de-longe71="politica">A política começa com gente da sua cidade: reunião, porta de casa, filiação. Você está {onde(vida)}, e isso espera a volta.</p>;
  const dao = acoes.filter(x => x.acao && !x.bloqueado && !bloqueioDaEstrada70(vida, x.acao));
  const ativas = leituraDasAliancas(vida).aliancas.filter(a => a.rompida === undefined);
  return (
    <section className="divisao__secao" aria-labelledby="titulo-politica71" data-de-longe71="politica">
      <h2 id="titulo-politica71" className="secao-fio">{l.titulo}</h2>
      <p>Você está {onde(vida)}. Reunião, rua e candidatura pedem presença e esperam a volta; o seu nome continua no jogo.</p>
      <dl className="dados">
        {l.partido && <Dado rotulo="Partido">{l.partido}</Dado>}
        <Dado rotulo="Como político">{l.reputacao}</Dado>
        <Dado rotulo="Base de apoio">{l.apoio}</Dado>
        {l.desgaste && <Dado rotulo="Desgaste">{l.desgaste}</Dado>}
      </dl>
      {dao.length > 0 && <div id="acoes-vida-publica"><AcoesVivas acoes={dao} agir={agir} ir={ir} rotulo="O que dá para fazer de longe" titulo="O que dá para fazer de longe" /></div>}
      {ativas.length > 0 && <><h3>Alianças</h3><ul className="linhas70">{ativas.map(a => <Linha key={a.id} titulo={a.nome} sub={`${a.grupo}, desde ${a.desde}`}><BotaoAcao vida={vida} agir={agir} acao={{ tipo: 'alianca', oque: 'romper', id: a.id }} variante="discreto" ocultarBloqueado>Romper a aliança</BotaoAcao></Linha>)}</ul></>}
    </section>
  );
}
