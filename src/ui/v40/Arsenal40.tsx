/**
 * VIDA 40 · ARMAS NA VIDA LEGAL — a loja de armas e equipamentos (Dinheiro e lugares → Compras) e o clube de tiro com a caça (Semana).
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
type Classe404 = 'todas' | 'curta' | 'longa' | 'pressao' | 'colecao';
type Uso404 = 'qualquer' | 'defesa' | 'caca' | 'esporte' | 'colecao';
type Ordem404 = 'preco' | 'preco_desc' | 'nome' | 'antigas';
const CLASSES: { id: Classe404; titulo: string; filtro: (id: ArmaId40) => boolean }[] = [
  { id: 'todas', titulo: 'Todas', filtro: () => true },
  { id: 'curta', titulo: 'Curtas', filtro: id => ARMAS40[id].classe === 'curta' && !ARMAS40[id].colecao },
  { id: 'longa', titulo: 'Longas', filtro: id => ARMAS40[id].classe === 'longa' && !ARMAS40[id].colecao },
  { id: 'pressao', titulo: 'Pressão (não é de fogo)', filtro: id => ARMAS40[id].classe === 'pressao' },
  { id: 'colecao', titulo: 'Coleção', filtro: id => !!ARMAS40[id].colecao }
];
const USOS404: { id: Uso404; titulo: string; filtro: (id: ArmaId40) => boolean }[] = [
  { id: 'qualquer', titulo: 'Qualquer uso', filtro: () => true },
  { id: 'defesa', titulo: 'Defesa em casa', filtro: id => !!ARMAS40[id].defesa },
  { id: 'caca', titulo: 'Caça', filtro: id => !!ARMAS40[id].caca },
  { id: 'esporte', titulo: 'Tiro esportivo', filtro: id => ARMAS40[id].modalidades.length > 0 },
  { id: 'colecao', titulo: 'Coleção', filtro: id => !!ARMAS40[id].colecao }
];
/** VIDA 40.4: os filtros da loja ficam na memória enquanto o jogo está aberto (comprar e voltar não zera a busca). */
const memoriaDaLoja404: { classe: Classe404; uso: Uso404; ordem: Ordem404; busca: string; soPossiveis: boolean; aba: 'armas' | 'equipamentos' | 'suas' } = { classe: 'todas', uso: 'qualquer', ordem: 'preco', busca: '', soPossiveis: false, aba: 'armas' };
const semAcento = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function CartaoDaArma({ vida, agir, id }: Props & { id: ArmaId40 }) {
  const opcoes = acabamentosDe40(vida, id);
  const [acab, setAcab] = useState<AcabId40>(opcoes[0]);
  const [aberto, setAberto] = useState(false);
  const x = ARMAS40[id];
  const escolhido = opcoes.includes(acab) ? acab : opcoes[0];
  const proib = proibido40(vida, id);
  const tenho = (vida.armas40?.armas ?? []).filter(a => a.arma === id).length;
  return (
    <li className={`arsenal40__cartao loja404-cartao${proib ? ' loja404-cartao--fora' : ''}`} data-arma={id}>
      <div className="loja404-cartao__topo">
        <span className="loja404-preco">{fmt(precoArma40(vida, id, escolhido))}</span>
        {tenho > 0 && <span className="loja404-selo loja404-selo--tem">{tenho === 1 ? 'Você tem uma' : `Você tem ${tenho}`}</span>}
        {proib && <span className="loja404-selo">Não pode comprar</span>}
      </div>
      <Ilustracao a={amostraDaArma403(id, escolhido)} largura={200} rotulo={`${x.nome}, ${ACABAMENTOS40[escolhido].nome}`} className="arsenal40__desenho" />
      <strong>{x.nome}</strong>
      <span className="nota">{x.calibre}{x.restritoBR && paisDaCidade(vida.moradia.municipioId).toUpperCase() === 'BR' ? ' · calibre restrito no Brasil (exceto 2019–2022)' : ''} · desde {x.desde}</span>
      <span className="arsenal40__usos">{USOS(id) || 'sem uso esportivo'}</span>
      <button type="button" className="link loja404-detalhe" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>{aberto ? 'Menos detalhes' : 'Mais detalhes'}</button>
      {aberto && <p className="nota">{x.sobre}</p>}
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

/**
 * VIDA 40.4 · a vitrine navegável: antes, as vinte armas numa coluna só, em quatro blocos, com o desenho grande e o
 * texto inteiro — rolar até achar. Agora: busca (nome ou calibre), o tipo e o uso em botões com a contagem, "só o que
 * posso comprar agora", a ordem, e o detalhe sob demanda. O preço e o estado (você tem, não pode comprar) no alto do cartão.
 */
function VitrineDeArmas404({ vida, agir, existem }: Props & { existem: ArmaId40[] }) {
  const [f, setF] = useState({ ...memoriaDaLoja404 });
  const mudar = (x: Partial<typeof f>) => { Object.assign(memoriaDaLoja404, x); setF(s => ({ ...s, ...x })); };
  const classe = CLASSES.find(c => c.id === f.classe)!;
  const uso = USOS404.find(u => u.id === f.uso)!;
  const termo = semAcento(f.busca.trim());
  const base = existem.filter(id => !termo || semAcento(`${ARMAS40[id].nome} ${ARMAS40[id].calibre}`).includes(termo)).filter(id => !f.soPossiveis || !proibido40(vida, id));
  const lista = base.filter(classe.filtro).filter(uso.filtro).sort((a, b) => {
    if (f.ordem === 'nome') return ARMAS40[a].nome.localeCompare(ARMAS40[b].nome);
    if (f.ordem === 'antigas') return ARMAS40[a].desde - ARMAS40[b].desde;
    const pa = precoArma40(vida, a, acabamentosDe40(vida, a)[0]), pb = precoArma40(vida, b, acabamentosDe40(vida, b)[0]);
    return f.ordem === 'preco_desc' ? pb - pa : pa - pb;
  });
  const limpar = () => mudar({ classe: 'todas', uso: 'qualquer', busca: '', soPossiveis: false });
  const filtrando = f.classe !== 'todas' || f.uso !== 'qualquer' || !!f.busca || f.soPossiveis;
  return (
    <div className="loja404">
      <div className="loja404-barra">
        <label className="loja404-busca"><span className="sr-only">Buscar arma</span><input type="search" placeholder="Buscar por nome ou calibre (.22, 9mm, 12...)" value={f.busca} onChange={e => mudar({ busca: e.target.value })} /></label>
        <label className="loja404-ordem"><span className="campo__rotulo">Ordem</span>
          <select value={f.ordem} onChange={e => mudar({ ordem: e.target.value as Ordem404 })}>
            <option value="preco">Mais baratas primeiro</option><option value="preco_desc">Mais caras primeiro</option><option value="nome">Pelo nome</option><option value="antigas">Mais antigas primeiro</option>
          </select>
        </label>
      </div>
      <div className="loja404-filtros" role="group" aria-label="Tipo de arma">
        {CLASSES.map(c => { const n = base.filter(c.filtro).filter(uso.filtro).length; return <button key={c.id} type="button" className={`loja404-chip${f.classe === c.id ? ' loja404-chip--ativo' : ''}`} aria-pressed={f.classe === c.id} disabled={!n && f.classe !== c.id} onClick={() => mudar({ classe: c.id })}>{c.titulo} <span className="loja404-conta">{n}</span></button>; })}
      </div>
      <div className="loja404-filtros" role="group" aria-label="Para que serve">
        {USOS404.map(u => { const n = base.filter(classe.filtro).filter(u.filtro).length; return <button key={u.id} type="button" className={`loja404-chip${f.uso === u.id ? ' loja404-chip--ativo' : ''}`} aria-pressed={f.uso === u.id} disabled={!n && f.uso !== u.id} onClick={() => mudar({ uso: u.id })}>{u.titulo} <span className="loja404-conta">{n}</span></button>; })}
        <label className="loja404-so"><input type="checkbox" checked={f.soPossiveis} onChange={e => mudar({ soPossiveis: e.target.checked })} /> Só o que posso comprar agora</label>
      </div>
      <p className="loja404-resumo" aria-live="polite">{lista.length === 1 ? '1 arma' : `${lista.length} armas`}{filtrando ? ` de ${existem.length}` : ' à venda nesta época'}{filtrando && <> · <button type="button" className="link" onClick={limpar}>limpar filtros</button></>}</p>
      {lista.length ? <ul className="arsenal40__grade loja404-grade">{lista.map(id => <CartaoDaArma key={id} vida={vida} agir={agir} id={id} />)}</ul> : <p className="vazio">Nenhuma arma com esses filtros.</p>}
    </div>
  );
}

/** Dinheiro e lugares → Compras → Armas e equipamentos. */
export function LojaDeArmas40({ vida, agir }: Props) {
  const [aba, setAbaLocal] = useState(memoriaDaLoja404.aba);
  const setAba = (x: typeof aba) => { memoriaDaLoja404.aba = x; setAbaLocal(x); };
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
      {aba === 'armas' && <VitrineDeArmas404 vida={vida} agir={agir} existem={existem} />}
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
