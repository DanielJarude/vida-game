/**
 * VIDA 68 · O CARTÃO DE DECISÃO: um só para o jogo todo (a negociação da agência, a mesa da carreira, os casos do ofício).
 * Fechado, uma linha: o que é e de quem. Aberto, a situação e as opções lado a lado, cada uma com o efeito dentro do botão.
 * Escolheu: o resultado aparece no próprio cartão, e "Próxima decisão" abre a que falta. Abre a primeira pendente sozinha.
 * Só desenho: as opções são as ações de sempre (`BotaoAcao`), com os mesmos bloqueios e motivos.
 */
import { useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { ResultadoNoLugar68, useNoAr68 } from './contexto68';
import './v68.css';

export interface Opcao68 { id: string; rotulo: string; efeito?: ReactNode; acao: Acao; ocultarImpossivel?: boolean }
export interface Decisao68 {
  id: string; titulo: string; sobre?: ReactNode;
  /** A situação: o texto, o desenho, os números. */
  corpo?: ReactNode;
  opcoes: Opcao68[];
  /** Já decidida (o motor guarda o que houve): a linha fica, com o resultado. */
  feito?: ReactNode;
  /** Atributos do item (os seletores de sempre). */
  dados?: Record<string, string>;
}
interface Feita { id: string; titulo: string; escolha: string; texto?: string; mudancas?: string[]; esperando: boolean; t: number }

const Seta = () => <svg className="dec68__seta" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>;
const Ok = () => <svg className="dec68__ok" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>;

export function Decisoes68({ vida, agir, itens, titulo = 'Pede decisão', nivel = 'h3', classeItem = '' }: {
  vida: Vida; agir: (a: Acao) => boolean; itens: Decisao68[]; titulo?: string | null; nivel?: 'h2' | 'h3' | 'h4'; classeItem?: string;
}) {
  const base = useId();
  const lugar = useContext(ResultadoNoLugar68), noAr = useNoAr68(lugar);
  const [feitas, setFeitas] = useState<Feita[]>([]);
  // `undefined`: ninguém mexeu, a primeira pendente está aberta; `null`: o jogador fechou.
  const [aberta, setAberta] = useState<string | null | undefined>(undefined);
  const ordem = useRef<string[]>([]);
  const lista = useRef<HTMLUListElement>(null);
  for (const x of itens) if (!ordem.current.includes(x.id)) ordem.current.push(x.id);

  // A resposta do motor chega no mesmo desenho da tela: o cartão guarda o texto e libera a folha.
  const espera = feitas.some(f => f.esperando);
  useEffect(() => {
    if (!espera) return;
    const s = lugar?.saida;
    setFeitas(fs => fs.map(f => (f.esperando ? { ...f, esperando: false, texto: s?.texto, mudancas: s?.mudancas?.filter(m => m !== s.texto) } : f)));
    noAr.current = false;
    lugar?.soltar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [espera]);

  const doAno = feitas.filter(f => f.t === vida.t);
  const feita = (id: string) => doAno.find(f => f.id === id);
  const pendentes = itens.filter(x => !x.feito && !feita(x.id));
  const vistos = ordem.current.filter(id => itens.some(x => x.id === id) || feita(id));
  if (!vistos.length) return null;
  // O que estava aberto num ano que já passou não segura a vez da primeira pendente.
  const atual = aberta === undefined || (aberta !== null && !vistos.includes(aberta)) ? pendentes[0]?.id : aberta;

  const escolher = (x: Decisao68, o: Opcao68) => (a: Acao) => {
    lugar?.capturar();
    const deu = agir(a);
    if (!deu) { lugar?.soltar(); return false; }
    noAr.current = true;
    setFeitas(fs => [...fs.filter(f => f.id !== x.id), { id: x.id, titulo: x.titulo, escolha: o.rotulo, esperando: true, t: vida.t }]);
    setAberta(x.id);
    return true;
  };
  const focar = (id: string) => requestAnimationFrame(() => {
    const b = lista.current?.querySelector<HTMLElement>(`[data-dec68="${CSS.escape(id)}"] > .dec68__linha`);
    b?.focus({ preventScroll: true }); b?.scrollIntoView?.({ block: 'nearest' });
  });
  const proxima = () => { const p = pendentes[0]; if (p) { setAberta(p.id); focar(p.id); } };
  const T = nivel;
  return (
    <section className="dec68" aria-labelledby={titulo ? `${base}-t` : undefined} aria-label={titulo ? undefined : 'Decisões'}>
      {titulo && <T id={`${base}-t`} className="dec68__titulo">{pendentes.length ? titulo : 'Tudo decidido por aqui'}{pendentes.length > 0 && <> <span className="conta68">{pendentes.length}</span></>}</T>}
      <ul className="dec68__lista" ref={lista}>
        {vistos.map(id => {
          const x = itens.find(y => y.id === id);
          const f = feita(id);
          const pronta = !!f || !!x?.feito;
          const on = atual === id;
          return (
            <li key={id} data-dec68={id} className={`dec68__item${pronta ? ' dec68__item--feita' : ` ${classeItem}`}`} {...(pronta ? {} : x?.dados)}>
              <button type="button" className="dec68__linha" aria-expanded={on} aria-controls={on ? `${base}-${id}` : undefined} onClick={() => setAberta(on ? null : id)}>
                <span className="dec68__nome"><b>{f?.titulo ?? x!.titulo}</b>{f ? <small>{f.escolha}</small> : x?.sobre && <small>{x.sobre}</small>}</span>
                {pronta ? <Ok /> : <Seta />}
              </button>
              {on && (
                <div className="dec68__dentro" id={`${base}-${id}`}>
                  {f ? (
                    <div className="dec68__resultado" role="status">
                      <p>{f.texto ?? (typeof x?.feito === 'string' ? x.feito : `Você escolheu: ${f.escolha}.`)}</p>
                      {!!f.mudancas?.length && <ul className="dec68__mudou">{f.mudancas.map((m, k) => <li key={k}>{m}</li>)}</ul>}
                      {pendentes.length > 0 && <button type="button" className="botao botao--principal" onClick={proxima}>Próxima decisão</button>}
                    </div>
                  ) : x!.feito ? <>{x!.corpo}<div className="dec68__resultado">{typeof x!.feito === 'string' ? <p>{x!.feito}</p> : x!.feito}</div></> : (
                    <>
                      {x!.corpo}
                      <div className="opcoes68">
                        {x!.opcoes.map(o => (
                          <BotaoAcao key={o.id} vida={vida} agir={escolher(x!, o)} acao={o.acao} ocultarImpossivel={o.ocultarImpossivel}>
                            <b>{o.rotulo}</b>{o.efeito && <small>{o.efeito}</small>}
                          </BotaoAcao>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
