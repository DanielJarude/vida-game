/**
 * VIDA 40 · ARMAS NA VIDA LEGAL — a loja de armas e equipamentos (Vida → Compras) e o clube de tiro com a caça (Semana).
 * A lei do lugar e da época aparece antes de tudo: o que pede, a idade, o limite. O mercado ilegal fica no Submundo.
 */
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { dinheiro as fmt } from '../../motor/texto';
import { BotaoAcao } from '../comum';
import { ARMAS40, PROVAS_DE_TIRO40, type ArmaId40, type ClasseArma40, type NivelProva40 } from '../../motor/dados/armas40';
import {
  anuidadeDoClube40, armasDeFogo40, cacaAqui40, leiAqui40, limiteDeArmas40, porteFuncional40, precoArma40, precoLicencaCaca40, precoProva40, precosArmas40, type Cr40
} from '../../motor/v40/armas40';
import { Equipamentos40 } from './Equipamentos40';

type Props = { vida: Vida; agir: (a: Acao) => boolean };
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const palavraDaMira = (n: number) => (n >= 85 ? 'de elite' : n >= 65 ? 'atirador de competição' : n >= 40 ? 'firme' : n >= 20 ? 'aprendendo' : 'iniciante');
const NOME_CR: Record<Cr40, string> = { atirador: 'Atirador desportivo', cacador: 'Caçador', colecionador: 'Colecionador' };

/** Uma silhueta simples de cada tipo (sem detalhe mecânico). */
function Silhueta({ classe, id }: { classe: ClasseArma40; id: ArmaId40 }) {
  const longa = classe === 'longa' || id === 'pressao';
  return (
    <svg className="arsenal40__silhueta" viewBox="0 0 120 40" width={96} height={32} aria-hidden="true">
      {longa ? (
        <g fill="currentColor">
          <rect x="6" y="16" width="86" height="5" rx="2" />
          <path d="M60 15 h30 l18 4 v8 l-6 7 h-12 l-6 -9 h-24 z" opacity=".85" />
          {id === 'carabina' && <rect x="44" y="9" width="22" height="5" rx="2" />}
        </g>
      ) : (
        <g fill="currentColor">
          <rect x="30" y="10" width="50" height="9" rx="2" />
          <path d="M62 18 h16 l-4 20 h-12 z" />
          {id === 'revolver' && <rect x="52" y="12" width="14" height="10" rx="3" opacity=".8" />}
        </g>
      )}
    </svg>
  );
}

/** Vida → Compras → Armas e equipamentos. */
export function LojaDeArmas40({ vida, agir }: Props) {
  const [aba, setAba] = useState<'armas' | 'equipamentos' | 'suas'>('armas');
  const l = leiAqui40(vida);
  const minhas = vida.armas40?.armas ?? [];
  const porteF = porteFuncional40(vida);
  return (
    <section className="arsenal40" aria-labelledby="titulo-arsenal40">
      <h2 id="titulo-arsenal40" className="vitrines__titulo">Armas e equipamentos</h2>
      <div className="arsenal40__lei">
        <strong>A lei aqui: {l.nome}.</strong> {l.resumo}
        <span className="nota"> Arma curta a partir dos {l.idadeCurta}, longa a partir dos {l.idadeLonga}. Até {limiteDeArmas40(vida)} armas de fogo. Papelada: {l.papelada}</span>
      </div>
      <div className="crime40__abas" role="group" aria-label="Seções da loja">
        {([['armas', 'Loja de armas'], ['equipamentos', 'Equipamentos'], ['suas', `As suas (${minhas.length})`]] as const).map(([id, nome]) => (
          <button key={id} type="button" className={`crime40__aba${aba === id ? ' crime40__aba--atual' : ''}`} aria-pressed={aba === id} onClick={() => setAba(id)}>{nome}</button>
        ))}
      </div>
      {aba === 'armas' && (
        <ul className="arsenal40__grade">
          {(Object.keys(ARMAS40) as ArmaId40[]).map(id => {
            const x = ARMAS40[id];
            return (
              <li key={id} className="arsenal40__cartao">
                <Silhueta classe={x.classe} id={id} />
                <strong>{x.nome}</strong>
                <span className="nota">{x.classe === 'curta' ? 'Arma curta' : x.classe === 'longa' ? 'Arma longa' : 'Pressão (não é arma de fogo)'}{x.caca ? ' · caça' : ''}{x.esporte ? ' · tiro esportivo' : ''}</span>
                <p className="nota">{x.sobre}</p>
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'comprar', arma: id })} variante="secundario">{`Comprar (${fmt(precoArma40(vida, id))})`}</BotaoAcao>
              </li>
            );
          })}
        </ul>
      )}
      {aba === 'equipamentos' && <>
        <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="dia" titulo="Para o dia a dia, o campo e a trilha" />
        {idade(vida) >= 18 && <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="seguranca" titulo="Segurança" />}
      </>}
      {aba === 'suas' && (
        <div>
          <p className="nota">{porteF ?? (vida.armas40?.porte ? `Porte desde ${vida.armas40.porte}.` : `Porte: ${l.porteSobre}`)}</p>
          {l.porteCivil && !porteF && !vida.armas40?.porte && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'porte' })} variante="secundario">{`Tirar o porte (${fmt(precosArmas40.porte(vida))})`}</BotaoAcao>}
          {minhas.length ? (
            <ul className="crime40__lista">
              {minhas.map(a => (
                <li key={a.uid} className="crime40__cartao">
                  <strong>{ARMAS40[a.arma].nome}</strong> · desde {a.ano} · {a.lei}
                  <div className="grupo-acoes grupo-acoes--linha">
                    <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'vender', uid: a.uid })} variante="discreto">Vender pela loja</BotaoAcao>
                    {l.entrega && ARMAS40[a.arma].classe !== 'pressao' && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'entregar', uid: a.uid })} variante="discreto">Entregar na campanha do desarmamento</BotaoAcao>}
                  </div>
                </li>
              ))}
            </ul>
          ) : <p className="vazio">Nenhuma arma em seu nome.</p>}
          {armasDeFogo40(vida).length > 0 && !vida.equip40?.cofre && <p className="nota">Sem cofre em casa, a arma fica ao alcance de quem não devia.</p>}
        </div>
      )}
      <p className="nota">O clube de tiro e a caça ficam em Semana. O que não tem registro só se consegue no Submundo.</p>
    </section>
  );
}

/** Semana: o clube de tiro (treino, provas, o CR) e a caça. */
export function ClubeDeTiro40({ vida, agir }: Props) {
  const i = idade(vida);
  if (i < 14) return null;
  const a = vida.armas40;
  const l = leiAqui40(vida);
  const c = cacaAqui40(vida);
  const clube = a?.clube;
  const medalhas = a?.medalhas ?? [];
  const ouros = medalhas.filter(m => m.lugar === 1).length;
  return (
    <section className="arsenal40" aria-labelledby="titulo-clube-tiro40">
      <h2 id="titulo-clube-tiro40" className="secao-fio">Clube de tiro e caça</h2>
      {!clube ? (
        <>
          <p className="nota">Estande, instrutor e regras de segurança: tiro ao prato, de precisão, prático, carabina de ar. Esporte olímpico desde 1896 — o primeiro ouro olímpico do Brasil foi no tiro, em 1920.{i < 18 ? ' Até os 18, com um responsável junto e a arma do clube.' : ''}</p>
          <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'associar' })} variante="secundario">{`Associar-se a um clube (${fmt(anuidadeDoClube40(vida))} por ano)`}</BotaoAcao>
        </>
      ) : (
        <>
          <div className="crime40__estado">
            <span><strong>{clube.nome}</strong> desde {clube.desde}</span>
            <span>Mira: <strong>{Math.round(a!.mira)}</strong> ({palavraDaMira(a!.mira)})</span>
            <span>{a!.treinos} treinos · {a!.provas} provas</span>
            {medalhas.length > 0 && <span>{medalhas.length} medalha{medalhas.length > 1 ? 's' : ''}{ouros ? ` (${ouros} de ouro)` : ''}</span>}
            {a!.cr?.length ? <span>CR: {a!.cr.map(x => NOME_CR[x]).join(', ')}</span> : null}
          </div>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'treinar' })} variante="secundario">{`Treinar no estande (${fmt(precosArmas40.treino(vida))})`}</BotaoAcao>
            {(Object.keys(PROVAS_DE_TIRO40) as NivelProva40[]).map(n => (
              <BotaoAcao key={n} vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'competir', nivel: n })} variante="discreto" ocultarBloqueado={n === 'internacional' && (a!.mira < 60)}>{`${PROVAS_DE_TIRO40[n].nome} (${fmt(precoProva40(vida, n))})`}</BotaoAcao>
            ))}
          </div>
          {l.cr && (
            <div className="grupo-acoes grupo-acoes--linha">
              {(['atirador', 'cacador', 'colecionador'] as Cr40[]).filter(x => !a!.cr?.includes(x)).map(x => (
                <BotaoAcao key={x} vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'cr', tipo: x })} variante="discreto">{`CR de ${NOME_CR[x].toLowerCase()} (${fmt(precosArmas40.cr(vida))})`}</BotaoAcao>
              ))}
            </div>
          )}
          <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'sair' })} variante="discreto">Sair do clube</BotaoAcao>
        </>
      )}
      {i >= 18 && (
        <div className="arsenal40__caca">
          <h3 className="crime40__sub">Caça</h3>
          <p className="nota"><strong>{c.nome}.</strong> {c.sobre}</p>
          <div className="grupo-acoes grupo-acoes--linha">
            {c.pode && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'licenca_caca' })} variante="discreto" ocultarBloqueado>{`Tirar a licença do ano (${fmt(precoLicencaCaca40(vida))})`}</BotaoAcao>}
            {c.pode && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'cacar' })} variante="secundario">Sair para caçar</BotaoAcao>}
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'cacar', ilegal: true })} variante="discreto" ocultarBloqueado>Caçar sem licença (crime ambiental)</BotaoAcao>
          </div>
        </div>
      )}
    </section>
  );
}
