/**
 * VIDA 15 · O SUBMUNDO ORGANIZADO — as até dez partes do Submundo (antes, uma fileira de abas que no celular rolava de
 * lado) agrupadas pelo que o jogador procura: VOCÊ NO MEIO (a situação, a carreira, o que ficou), O QUE SE FAZ (as
 * propostas, os negócios, os mercados, os pedidos), GENTE E PODER (os contatos, as organizações) e A LEI (a justiça).
 * Cada parte diz numa linha o que tem; o número é o que pede resposta. As abas continuam abas (mesmos nomes, mesmas
 * setas do teclado): só a arrumação muda.
 */
import type { ItemDeSubnav } from '../../comum';
import { Abas67 } from '../../v67/Abas67';

const GRUPOS: { rotulo: string; ids: string[] }[] = [
  { rotulo: 'Você no meio', ids: ['geral', 'carreira', 'historico'] },
  { rotulo: 'O que se faz', ids: ['atividades', 'negocios', 'mercados', 'pedidos'] },
  { rotulo: 'Gente e poder', ids: ['contatos', 'organizacoes'] },
  { rotulo: 'A lei', ids: ['justica'] }
];
const OQUE: Record<string, string> = {
  geral: 'a situação, o rumo, o dinheiro do ano, a família',
  carreira: 'o patamar, os marcos, as frentes e o risco de cada uma',
  historico: 'o que você viveu, os rumos escolhidos, as anotações',
  atividades: 'as propostas que chegaram, as que correm, encomendar',
  negocios: 'os negócios por fora e a organização própria',
  mercados: 'o que se compra e vende sem nota',
  pedidos: 'pedir a alguém do meio um serviço por fora',
  contatos: 'quem é cada um, o que quer, deve e lembra',
  organizacoes: 'a relação, o posto, a disputa, o território',
  justica: 'a etapa, o processo, a defesa, a pena'
};

/** VIDA 40.4: a Central do Crime usa a mesma navegação com os seus grupos e descrições (`grupos`, `oque`). */
export function NavDoSubmundo15<T extends string>({ itens, atual, aoMudar, grupos: gruposProprios, oque, idBase = 'svivo' }: { itens: ItemDeSubnav<T>[]; atual: T; aoMudar: (id: T) => void; grupos?: { rotulo: string; ids: string[] }[]; oque?: Record<string, string>; idBase?: string }) {
  const por = new Map(itens.map(x => [x.id as string, x]));
  const OQ = oque ?? OQUE;
  // VIDA 67: as mesmas abas do resto do jogo, com o nome do grupo na fileira; a descrição da parte aberta vem embaixo.
  const lista = (gruposProprios ?? GRUPOS).flatMap(g => g.ids.map(id => por.get(id)).filter((x): x is ItemDeSubnav<T> => !!x).map(x => ({ ...x, grupo: g.rotulo, oque: x.oque && x.id === 'contatos' ? x.oque : OQ[x.id] ?? x.oque })));
  const aberta = lista.find(x => x.id === atual);
  return (
    <>
      <Abas67 rotulo="Partes do Submundo" itens={lista} atual={atual} aoMudar={aoMudar} idAba={id => `${idBase}-aba-${id}`} idPainel={() => `${idBase}-painel`} />
      {aberta?.oque && <p className="nota">{aberta.oque.charAt(0).toUpperCase() + aberta.oque.slice(1)}.</p>}
    </>
  );
}
