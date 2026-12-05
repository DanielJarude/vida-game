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
import { ACABAMENTOS40, ARMAS40, NOMES_MODALIDADE40, PROVAS_DE_TIRO40, type AcabId40, type ArmaId40, type Modalidade40, type NivelProva40 } from '../../motor/dados/armas40';
import {
  acabamentosDe40, anuidadeDoClube40, armaParaModalidade40, armasDeFogo40, cacaAqui40, leiAqui40, limiteDeArmas40, porteFuncional40, precoArma40, precoLicencaCaca40, precoProva40, precosArmas40, proibido40, valorDeRevenda40, type Cr40
} from '../../motor/v40/armas40';
import { Ilustracao } from '../ilustracao/nucleo';
import { amostraDaArma403 } from '../ilustracao/armas403';
import { paisDaCidade } from '../../motor/dados/lugares';
import { anoDe } from '../../motor/tempo';
import { Equipamentos40 } from './Equipamentos40';

type Props = { vida: Vida; agir: (a: Acao) => boolean };
const P = (op: Extract<Acao, { tipo: 'personalizar' }>['op']): Acao => ({ tipo: 'personalizar', op });
const palavraDaMira = (n: number) => (n >= 85 ? 'de elite' : n >= 65 ? 'atirador de competição' : n >= 40 ? 'firme' : n >= 20 ? 'aprendendo' : 'iniciante');
const NOME_CR: Record<Cr40, string> = { atirador: 'Atirador desportivo', cacador: 'Caçador', colecionador: 'Colecionador' };

const USOS = (id: ArmaId40) => {
  const x = ARMAS40[id];
  return [x.defesa ? 'defesa em casa' : undefined, x.caca === 'grande' ? 'caça grande' : x.caca === 'pequena' ? 'caça pequena' : undefined, ...x.modalidades.map(m => NOMES_MODALIDADE40[m]), x.colecao ? 'coleção (valoriza)' : undefined].filter(Boolean).join(' · ');
};
const CLASSES: { titulo: string; filtro: (id: ArmaId40) => boolean }[] = [
  { titulo: 'Armas curtas', filtro: id => ARMAS40[id].classe === 'curta' && !ARMAS40[id].colecao },
  { titulo: 'Armas longas', filtro: id => ARMAS40[id].classe === 'longa' && !ARMAS40[id].colecao },
  { titulo: 'Pressão (não é arma de fogo)', filtro: id => ARMAS40[id].classe === 'pressao' },
  { titulo: 'Coleção', filtro: id => !!ARMAS40[id].colecao }
];

function CartaoDaArma({ vida, agir, id }: Props & { id: ArmaId40 }) {
  const opcoes = acabamentosDe40(vida, id);
  const [acab, setAcab] = useState<AcabId40>(opcoes[0]);
  const x = ARMAS40[id];
  const escolhido = opcoes.includes(acab) ? acab : opcoes[0];
  const proib = proibido40(vida, id);
  return (
    <li className="arsenal40__cartao" data-arma={id}>
      <Ilustracao a={amostraDaArma403(id, escolhido)} largura={220} rotulo={`${x.nome}, ${ACABAMENTOS40[escolhido].nome}`} className="arsenal40__desenho" />
      <strong>{x.nome}</strong>
      <span className="nota">{x.calibre}{x.restritoBR && paisDaCidade(vida.moradia.municipioId).toUpperCase() === 'BR' ? ' · calibre restrito no Brasil (exceto 2019–2022)' : ''}</span>
      <span className="arsenal40__usos">{USOS(id) || 'sem uso esportivo'}</span>
      <p className="nota">{x.sobre}</p>
      {opcoes.length > 1 && (
        <div className="arsenal40__acabamentos" role="group" aria-label="Acabamento">
          {opcoes.map(o => {
            const c = ACABAMENTOS40[o];
            return (
              <button key={o} type="button" className={`arsenal40__amostra${o === escolhido ? ' arsenal40__amostra--atual' : ''}`} aria-pressed={o === escolhido} title={c.nome} aria-label={c.nome} onClick={() => setAcab(o)}>
                <span style={{ background: `linear-gradient(135deg, ${c.metal} 0 50%, ${x.madeira && !['fde', 'oliva', 'grafite'].includes(o) ? c.madeira : c.armacao} 50% 100%)` }} />
              </button>
            );
          })}
          <span className="nota">{ACABAMENTOS40[escolhido].nome}</span>
        </div>
      )}
      {proib ? <p className="nota arsenal40__proibido">{proib}</p> : (
        <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'comprar', arma: id, acab: escolhido })} variante="secundario">{`Comprar (${fmt(precoArma40(vida, id, escolhido))})`}</BotaoAcao>
      )}
    </li>
  );
}

/** Vida → Compras → Armas e equipamentos. */
export function LojaDeArmas40({ vida, agir }: Props) {
  const [aba, setAba] = useState<'armas' | 'equipamentos' | 'suas'>('armas');
  const l = leiAqui40(vida);
  const minhas = vida.armas40?.armas ?? [];
  const porteF = porteFuncional40(vida);
  const ano = anoDe(vida.t);
  const existem = (Object.keys(ARMAS40) as ArmaId40[]).filter(id => ano >= ARMAS40[id].desde);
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
      {aba === 'armas' && CLASSES.map(c => {
        const ids = existem.filter(c.filtro);
        if (!ids.length) return null;
        return (
          <div key={c.titulo}>
            <h3 className="crime40__sub">{c.titulo}</h3>
            <ul className="arsenal40__grade">{ids.map(id => <CartaoDaArma key={id} vida={vida} agir={agir} id={id} />)}</ul>
          </div>
        );
      })}
      {aba === 'equipamentos' && <>
        <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="tiro" titulo="Tiro e caça" />
        <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="dia" titulo="Para o dia a dia, o campo e a trilha" />
        {idade(vida) >= 18 && <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="seguranca" titulo="Segurança" />}
      </>}
      {aba === 'suas' && (
        <div>
          <p className="nota">{porteF ?? (vida.armas40?.porte ? `Porte desde ${vida.armas40.porte}.` : `Porte: ${l.porteSobre}`)}</p>
          {l.porteCivil && !porteF && !vida.armas40?.porte && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'porte' })} variante="secundario">{`Tirar o porte (${fmt(precosArmas40.porte(vida))})`}</BotaoAcao>}
          {minhas.length ? (
            <ul className="arsenal40__grade">
              {minhas.map(a => {
                const x = ARMAS40[a.arma];
                const acab = ACABAMENTOS40[a.acab ?? x.acabamentos[0]];
                return (
                  <li key={a.uid} className="arsenal40__cartao" data-arma={a.arma}>
                    <Ilustracao a={amostraDaArma403(a.arma, acab.id)} largura={220} rotulo={`${x.nome}, ${acab.nome}`} className="arsenal40__desenho" />
                    <strong>{x.nome}</strong>
                    <span className="nota">{x.calibre} · {acab.nome} · desde {a.ano} · {a.lei}</span>
                    <span className="arsenal40__usos">{USOS(a.arma)}</span>
                    <div className="grupo-acoes grupo-acoes--linha">
                      <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'vender', uid: a.uid })} variante="discreto">{`${x.colecao ? 'Vender a um colecionador' : 'Vender pela loja'} (${fmt(valorDeRevenda40(vida, a))})`}</BotaoAcao>
                      {l.entrega && x.classe !== 'pressao' && <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'entregar', uid: a.uid })} variante="discreto">Entregar na campanha do desarmamento</BotaoAcao>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : <p className="vazio">Nenhuma arma em seu nome.</p>}
          {armasDeFogo40(vida).length > 0 && (
            <div className="arsenal40__postura">
              <h3 className="crime40__sub">Se entrarem em casa</h3>
              <p className="nota">Decida agora, com calma — na hora não dá tempo. {vida.armas40?.postura === 'reagir' ? 'O combinado hoje: reagir.' : vida.armas40?.postura === 'nao_reagir' ? 'O combinado hoje: não reagir.' : 'Ainda não há combinado (sem combinado, ninguém reage).'}{vida.armas40?.invasoes ? ` Já entraram ${vida.armas40.invasoes === 1 ? 'uma vez' : `${vida.armas40.invasoes} vezes`}.` : ''}</p>
              <div className="grupo-acoes grupo-acoes--linha">
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'postura', postura: 'nao_reagir' })} variante="discreto" ocultarBloqueado>Não reagir: a arma fica no cofre</BotaoAcao>
                <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'postura', postura: 'reagir' })} variante="discreto" ocultarBloqueado>Reagir (mais risco; a mira e a lanterna contam)</BotaoAcao>
              </div>
            </div>
          )}
          {armasDeFogo40(vida).length > 0 && !vida.equip40?.cofre && <p className="nota">Sem cofre em casa, a arma fica ao alcance de quem não devia — das crianças e de quem entrar.</p>}
        </div>
      )}
      <p className="nota">O clube de tiro e a caça ficam em Semana. O que não tem registro só se consegue no Submundo.</p>
    </section>
  );
}

/** Semana: o clube de tiro (treino, provas, o CR) e a caça. */
export function ClubeDeTiro40({ vida, agir }: Props) {
  const [mod, setMod] = useState<Modalidade40>('precisao');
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
          <div className="crime40__abas" role="group" aria-label="Modalidade">
            {(Object.keys(NOMES_MODALIDADE40) as Modalidade40[]).map(m => {
              const arma = armaParaModalidade40(vida, m);
              return <button key={m} type="button" className={`crime40__aba${mod === m ? ' crime40__aba--atual' : ''}`} aria-pressed={mod === m} onClick={() => setMod(m)}>{NOMES_MODALIDADE40[m]}{arma ? ` · ${ARMAS40[arma.arma].nome.toLowerCase()}` : ' · arma do clube'}</button>;
            })}
          </div>
          {!armaParaModalidade40(vida, mod) && <p className="nota">Sem arma própria para {NOMES_MODALIDADE40[mod]}, vai a do clube: rende menos nas provas.</p>}
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'treinar', modalidade: mod })} variante="secundario">{`Treinar ${NOMES_MODALIDADE40[mod]} (${fmt(precosArmas40.treino(vida))})`}</BotaoAcao>
            {(Object.keys(PROVAS_DE_TIRO40) as NivelProva40[]).map(n => (
              <BotaoAcao key={n} vida={vida} agir={agir} acao={P({ o: 'armas40', acao: 'competir', nivel: n, modalidade: mod })} variante="discreto" ocultarBloqueado={n === 'internacional' && (a!.mira < 60)}>{`${PROVAS_DE_TIRO40[n].nome} (${fmt(precoProva40(vida, n))})`}</BotaoAcao>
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
