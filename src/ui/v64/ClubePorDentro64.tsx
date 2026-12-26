/**
 * VIDA 64 · O CLUBE POR DENTRO, para quem acompanha de fora: o conselheiro (com as contas, para votar com base) e o
 * torcedor (só o campeonato). Abas: Contas · Campeonato · Copas e vagas. Tudo é leitura do motor (`ligas`,
 * `competicoes`, `v64/contasDoClube64`); o que a tela mostra é o que o voto e a vaga usam.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { Subnav } from '../comum';
import { dinheiroDoClubeCurto as dinheiroCurto } from '../apresentar';
import { anoDe } from '../../motor/tempo';
import { relatorioDoClube64 } from '../../motor/v64/contasDoClube64';
import { ligaDe, vagasContinentais } from '../../motor/sistemas/ligas';
import { SEM_CATALOGO } from '../../motor/sistemas/tabelaDaLiga';
import { confederacaoDe, idContinental, idDaCopa, idMundialDeClubes, nomeDaCompeticao, vagaContinental64 } from '../../motor/sistemas/competicoes';
import { divisaoDoNivel } from '../../motor/dados/clubes';
import { TabelaDoCampeonato } from '../jogo/Campeonato';
import './v64.css';

type Aba = 'contas' | 'campeonato' | 'copas';
const limpo = (c?: string) => (c ? c.replace(SEM_CATALOGO, '') : '—');
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const POR: Record<string, string> = { liga: 'campeão da liga', copa: 'campeão da copa nacional', continental: 'campeão continental do ano anterior', tabela: 'colocação na tabela' };

export function ClubePorDentro64({ vida, clube, pais, comContas }: { vida: Vida; clube: string; pais: string; comContas: boolean }) {
  const [aba, setAba] = useState<Aba>(comContas ? 'contas' : 'campeonato');
  const rel = relatorioDoClube64(vida, clube, pais);
  const ano = anoDe(vida.t);
  const liga = ligaDe(vida, pais);
  const nivel = rel?.divisao ?? liga.div[clube] ?? 4;
  const itens = [
    ...(comContas ? [{ id: 'contas' as Aba, rotulo: 'As contas', oque: 'Receita, despesa, dívida: o que o conselho vota' }] : []),
    { id: 'campeonato' as Aba, rotulo: 'O campeonato', oque: 'A tabela e o lugar do clube' },
    { id: 'copas' as Aba, rotulo: 'Copas e vagas', oque: 'Títulos por ano e quem vai à copa continental' }
  ];
  const vaga = vagaContinental64(vida, pais, ano, clube);
  const cont = nomeDaCompeticao(idContinental(confederacaoDe(pais)));
  const mundial = nomeDaCompeticao(idMundialDeClubes(ano));
  const anos = (liga.historico ?? []).slice(-10).reverse();
  return (
    <section className="clube64" aria-labelledby="clube64-titulo" data-clube64>
      <h3 id="clube64-titulo" className="subtitulo">{limpo(clube)} por dentro</h3>
      <Subnav rotulo={`Partes de ${limpo(clube)}`} prefixo="clube64" atual={aba} aoMudar={setAba} itens={itens} />
      <div id="clube64-painel" role="tabpanel" aria-labelledby={`clube64-aba-${aba}`}>
        {aba === 'contas' && (rel ? (
          <div className="clube64__contas">
            <p className={`clube64__veredicto clube64__veredicto--${rel.veredicto}`} role="status">
              <strong>{rel.veredicto === 'saudavel' ? 'Contas saudáveis' : rel.veredicto === 'apertada' ? 'Contas apertadas' : 'Contas no vermelho'}</strong> · {rel.leitura}
            </p>
            <ul className="clube64__linhas" aria-label={`Contas da temporada ${rel.ano}`}>
              <li><span>Receita</span><strong>{dinheiroCurto(rel.receita)}</strong></li>
              <li><span>Despesa</span><strong>−{dinheiroCurto(rel.despesa)}</strong></li>
              <li className={rel.resultado >= 0 ? '' : 'clube64__ruim'}><span>Resultado</span><strong>{rel.resultado >= 0 ? '+' : '−'}{dinheiroCurto(Math.abs(rel.resultado))}</strong></li>
              <li className={rel.razaoDaDivida >= 1.2 ? 'clube64__ruim' : ''}><span>Dívida</span><strong>{dinheiroCurto(rel.divida)} · {Math.round(rel.razaoDaDivida * 100)}% da receita</strong></li>
              <li><span>Valor do clube</span><strong>{dinheiroCurto(rel.valor)}</strong></li>
            </ul>
            <p className="nota">
              Temporada {rel.ano}: {divisaoDoNivel(rel.divisao, pais)}{rel.posicao ? `, ${rel.posicao}º de ${rel.de}` : ''}
              {rel.campeao ? ' (campeão)' : ''}{rel.vagaContinental && !rel.campeao ? ' (vaga na copa continental)' : ''}{rel.caiu ? ' (rebaixado)' : ''}. A campanha pesa nas receitas: título e vaga continental ajudam; a queda pesa.
            </p>
            <p className="nota">Como o voto pesa: aprovar contas que fecham, ou reprovar contas no vermelho, rende prestígio; o contrário custa. Números de jogo (abstração), não o balanço de um clube real.</p>
          </div>
        ) : <p className="nota">Este clube não está no catálogo do jogo: não há relatório de contas.</p>)}
        {aba === 'campeonato' && (
          nivel >= 2
            ? <TabelaDoCampeonato vida={vida} paisId={pais} nivel={nivel} destaque={clube} />
            : <p className="nota">O clube joga um campeonato regional: a tabela completa só existe das divisões nacionais para cima.</p>
        )}
        {aba === 'campeonato' && !liga.ultima?.tabelas?.[nivel as 2 | 3 | 4] && nivel >= 2 && <p className="nota">A primeira temporada ainda não fechou: a tabela aparece quando ela terminar.</p>}
        {aba === 'copas' && (
          <div className="clube64__copas">
            <p className={vaga.vaga ? 'clube64__veredicto clube64__veredicto--saudavel' : 'clube64__veredicto'} role="status">
              <strong>{ano}: {vaga.vaga ? `na ${cont}` : `fora da ${cont}`}</strong>
              {vaga.vaga ? ` · vaga por ${POR[vaga.por ?? 'tabela']}.` : ` · as vagas são das ${vagasContinentais(pais)} primeiras colocações da elite, do campeão da ${nomeDaCompeticao(idDaCopa(pais))} e do campeão continental do ano anterior.`}
            </p>
            <p className="nota">Quem vence a {cont} joga o {mundial}.</p>
            {anos.length > 0 && (
              <div className="palmares__historico-rolagem">
                <table className="palmares__historico">
                  <thead><tr><th scope="col">Ano</th><th scope="col">{divisaoDoNivel(4, pais)}</th><th scope="col">{cap(nomeDaCompeticao(idDaCopa(pais)))}</th><th scope="col">{cap(cont)}</th></tr></thead>
                  <tbody>{anos.map(x => (
                    <tr key={x.ano}>
                      <td>{x.ano}</td>
                      {[x.liga, x.copa, x.cont].map((c, k) => <td key={k} className={c === clube ? 'campeonato__seu' : undefined}>{limpo(c)}</td>)}
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
