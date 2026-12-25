/** VIDA 69 · os segredos, em Pessoas: o que vazou e pede resposta, o que confiaram a você, a quem contar o seu e quem sabe. */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { confiados69, confidentes69, quemVazou69, risco69, riscoEmPalavras69, segredos69De, seusSegredos69, textoDoSegredo69, vazados69, type Tema69 } from '../../motor/v69/segredos69';
import { BotaoAcao, Secao } from '../comum';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import './v69.css';

const op = (x: object): Acao => ({ tipo: 'personalizar', op: { o: 'segredo69', ...x } } as Acao);
const maiuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const oSegredo = (t: string) => maiuscula(t.replace(/^que /, ''));

export function Segredos69({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const [tema, setTema] = useState<Tema69 | null>(null);
  const nome = (id?: string) => (id ? vida.pessoas[id]?.nome ?? 'alguém' : 'alguém');
  const vazados = vazados69(vida), confiados = confiados69(vida), seus = seusSegredos69(vida);
  const guardados = segredos69De(vida).filter(s => s.de === 'eu' && s.estado === 'guardado');
  if (!vazados.length && !confiados.length && !seus.length && !guardados.length) return null;
  const aContar = seus.find(s => s.tema === tema) ?? (seus.length === 1 ? seus[0] : undefined);
  const gente = aContar ? confidentes69(vida, aContar.naoDevia) : [];
  const itens: Decisao68[] = [
    ...vazados.map((s): Decisao68 => {
      const q = nome(s.naoDevia), fonte = quemVazou69(s), torto = !!s.sabem[s.naoDevia!]?.torto;
      return {
        id: s.id, titulo: `${q} soube do seu segredo`, sobre: 'A história chegou por outra pessoa',
        corpo: <><p>{q} ouviu {textoDoSegredo69(vida, s, torto)}{torto ? '. Não era bem isso' : ''}.</p>{fonte && <p>Você só tinha contado para {nome(fonte)}. {!s.cobrou && <BotaoAcao vida={vida} agir={agir} acao={op({ acao: 'cobrar', id: s.id })} variante="discreto" ocultarBloqueado>Cobrar {nome(fonte)}</BotaoAcao>}</p>}</>,
        opcoes: [{ id: 'verdade', rotulo: 'Contar a verdade', efeito: 'A confiança volta aos poucos.', acao: op({ acao: 'responder', id: s.id, como: 'verdade' }) }, { id: 'negar', rotulo: 'Negar', efeito: 'Se não colar, a confiança cai bastante.', acao: op({ acao: 'responder', id: s.id, como: 'negar' }) }, { id: 'depois', rotulo: 'Deixar para depois', efeito: 'Gera atrito.', acao: op({ acao: 'responder', id: s.id, como: 'depois' }) }]
      };
    }),
    ...confiados.map((s): Decisao68 => ({
      id: s.id, titulo: `${nome(s.de)} contou um segredo a você`, sobre: 'O que você faz com isso?',
      corpo: <p>{oSegredo(textoDoSegredo69(vida, s))}. {nome(s.naoDevia)} não sabe.</p>,
      opcoes: [{ id: 'guardar', rotulo: 'Guardar', efeito: `${nome(s.de)} confia mais em você.`, acao: op({ acao: 'guardar', id: s.id }) }, { id: 'espalhar', rotulo: `Contar para ${nome(s.naoDevia)}`, efeito: `Aproxima vocês. Se ${nome(s.de)} descobrir, a confiança cai muito.`, acao: op({ acao: 'espalhar', id: s.id }) }]
    }))
  ];
  return (
    <Secao titulo="Segredos" recolhivel aberta={itens.length > 0}>
      <div className="seg69">
        <Decisoes68 vida={vida} agir={agir} itens={itens} titulo={null} />
        {seus.length > 0 && <>
          <fieldset><legend>O que você ainda não contou a ninguém</legend>{seus.map(s => <button key={s.tema} type="button" className="botao botao--secundario" aria-pressed={aContar?.tema === s.tema} onClick={() => setTema(s.tema)}>{oSegredo(textoDoSegredo69(vida, { tema: s.tema, de: 'eu' }))}</button>)}</fieldset>
          {aContar && (gente.length ? <>
            <p>Contar alivia. Para quem?{aContar.naoDevia ? ` ${nome(aContar.naoDevia)} não deveria saber.` : ''}</p>
            <div className="opcoes68">{gente.map(p => <BotaoAcao key={p.id} vida={vida} agir={agir} acao={op({ acao: 'contar', pessoa: p.id, tema: aContar.tema })}><b>{p.nome}</b><small>{maiuscula(riscoEmPalavras69(risco69(vida, p.id)))}</small></BotaoAcao>)}</div>
          </> : <p className="nota">Não há ninguém próximo o bastante para ouvir isso agora.</p>)}
        </>}
        {guardados.length > 0 && <><h3>Quem sabe</h3><ul className="seg69__guardados">{guardados.map(s => <li key={s.id}>{oSegredo(textoDoSegredo69(vida, s))}: {Object.keys(s.sabem).filter(id => s.sabem[id].via === 'eu').map(nome).join(', ')}.</li>)}</ul></>}
      </div>
    </Secao>
  );
}
