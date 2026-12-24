/**
 * VIDA 59 · a família da casa que tem, na tela: as contas de todo mês com nome (e como encerrar), quem você chamaria
 * de sócio, quem da família toca o dia a dia do negócio, e o capital próprio na agência de atletas.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { dinheiro } from '../../motor/texto';
import { anoDe } from '../../motor/tempo';
import { economiaLocal } from '../../motor/dados/lugares';
import { negocioAberto } from '../../motor/sistemas/negocio';
import { empresario54De } from '../../motor/v54/empresario/empresario54';
import { sociosDaFamilia59 } from '../../motor/v59/crise59';
import { candidatosAGerente59, contasDaFamilia59, custoDoAporte59, gerenteDaFamilia59, jeitoDoGerente59, ROTULO_DA_CONTA59, salarioDoGerente59, socioPreferido59 } from '../../motor/v59/familia59';
import { ListaDeAcoes68 } from '../v68/Acoes68';
import './v59.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op: { o: 'familia59', ...op } } as unknown as Acao);

/** As contas da família que entram no mês, cada uma com o fim dito e o botão de encerrar. */
export function ContasDaFamilia59({ vida, agir }: { vida: Vida; agir: Agir }) {
  const contas = contasDaFamilia59(vida);
  if (!contas.length) return null;
  const c = economiaLocal(vida.moradia.municipioId).custo;
  return (
    <section className="contas59" aria-labelledby="contas59-titulo" data-contas59={contas.length}>
      <h4 id="contas59-titulo">As contas da família</h4>
      <ul className="contas59__lista">
        {contas.map(k => (
          <li key={`${k.tipo}:${k.pessoa}`}>
            <span><strong>{ROTULO_DA_CONTA59[k.tipo](vida.pessoas[k.pessoa].nome)}</strong> · {dinheiro(Math.round(k.mes * c / 10) * 10)} por mês, até {anoDe(k.ate)}</span>
            <BotaoAcao vida={vida} agir={agir} variante="discreto" acao={P({ acao: 'encerrar', pessoa: k.pessoa, tipo: k.tipo })}>Encerrar</BotaoAcao>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Quem você chamaria de sócio ao abrir um negócio (a parceria, um filho adulto, um parente). */
export function SocioPreferido59({ vida, agir }: { vida: Vida; agir: Agir }) {
  const familia = sociosDaFamilia59(vida);
  if (!familia.length) return null;
  const atual = socioPreferido59(vida)?.id ?? '';
  return (
    <label className="campo socio59" data-socio59={atual || 'nenhum'}>
      <span className="campo__rotulo">Se for abrir com sócio, quem você chama</span>
      <select value={atual} onChange={e => { agir(P({ acao: 'socio', ...(e.target.value ? { pessoa: e.target.value } : {}) })); }}>
        <option value="">O amigo em quem você mais confia</option>
        {familia.map(p => <option key={p.id} value={p.id}>{p.nome} (da família)</option>)}
      </select>
      <small className="dica">Vale para o próximo "Pensar em abrir". A pessoa ainda pode dizer não.</small>
    </label>
  );
}

/** O gerente da família no seu negócio. */
export function Gerente59({ vida, agir }: { vida: Vida; agir: Agir }) {
  const n = negocioAberto(vida);
  const [quem, setQuem] = useState('');
  if (!n) return null;
  const g = gerenteDaFamilia59(vida);
  if (g) return <p className="nota" data-gerente59={g.id}>{g.nome} toca o dia a dia de {n.nome} (está na equipe, como gerente). Para tirar, é a demissão de sempre, na equipe.</p>;
  const cand = candidatosAGerente59(vida);
  if (!cand.length) return null;
  const p = cand.find(x => x.id === quem) ?? cand[0];
  const j = jeitoDoGerente59(p);
  return (
    <section className="gerente59" aria-labelledby="gerente59-titulo" data-gerente59="vago">
      <h4 id="gerente59-titulo">Alguém da família na gerência</h4>
      <label className="campo"><span className="campo__rotulo">Quem</span>
        <select value={p.id} onChange={e => setQuem(e.target.value)}>{cand.map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</select>
      </label>
      <BotaoAcao vida={vida} agir={agir} acao={P({ acao: 'gerente', pessoa: p.id })}>
        Pôr {p.nome.split(' ')[0]} para tocar o dia a dia
        <small className="mesa42__efeito">{dinheiro(salarioDoGerente59(vida))} por mês na folha. Por ano: o seu estresse cai 4; o movimento {j > 0 ? `sobe ${j}` : j < 0 ? `cai ${-j}` : 'não muda'} pelo jeito {p.genero === 'feminino' ? 'dela' : 'dele'}; uma chance em {j < 0 ? 'três' : 'sete'} de atrito entre vocês.</small>
      </BotaoAcao>
    </section>
  );
}

/** O capital próprio na agência de atletas. */
export function Aporte59({ vida, agir }: { vida: Vida; agir: Agir }) {
  if (!empresario54De(vida)) return null;
  return (
    <ListaDeAcoes68 vida={vida} agir={agir} itens={[{ id: 'aporte', rotulo: `Pôr capital próprio na agência (${dinheiro(custoDoAporte59(vida))})`, sobre: 'O nome no mercado sobe 10, e até dois atletas já firmados assinam com você (se couberem na carteira). Um aporte por ano.', acao: P({ acao: 'aporte' }) }]} />
  );
}
