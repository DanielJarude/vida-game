/**
 * VIDA 67 · OS ÍCONES DAS ABAS. Um desenho por assunto, achado pelo nome da aba (o mesmo assunto tem o mesmo desenho em
 * qualquer área). Uma fileira só mostra ícones quando todas as abas dela têm um: nunca metade com e metade sem.
 */
import type { ReactNode } from 'react';

const D = {
  casa: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  sofa: 'M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM6 18v2M18 18v2',
  chave: 'M14.5 9.5a4.5 4.5 0 1 0-4.2 4.5L12 15.500h2v2h2v2h4v-3.500l-5.800-5.300M8.500 8.500h.01',
  dinheiro: 'M3 7h18v10H3zM12 9.5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M6 10v4M18 10v4',
  sacola: 'M5 8h14l-1.200 11.200a1 1 0 0 1-1 .8H7.200a1 1 0 0 1-1-.8zM9 8V6a3 3 0 0 1 6 0v2',
  cofre: 'M4 5h16v13H4zM7 18v2M17 18v2M12 8.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 8.500v3',
  cidade: 'M3 21V10l5-3v14M8 21V5l6 3v13M14 21v-9l7 3v6M2 21h20',
  aviao: 'M10 3.500l2 0 3 6.500h4.500a1.500 1.500 0 0 1 0 3H15l-3 6.500h-2l1.500-6.500H7l-2 2H3l1.500-3.500L3 8h2l2 2h4.500z',
  campo: 'M12 21v-9M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2.500-5-6-5 0 3 2.500 5 6 5zM5 21h14',
  dado: 'M5 4h14v16H5zM9 8h.01M15 8h.01M12 12h.01M9 16h.01M15 16h.01',
  agenda: 'M4 6.500h16V20H4zM4 10.500h16M8.500 4v4M15.500 4v4M8 14h3M13 14h3M8 17h3',
  relogio: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8v4l3 2',
  coracao: 'M12 20C6 15.500 3.500 12.500 3.500 9A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 20.500 9c0 3.500-2.500 6.500-8.500 11z',
  pulso: 'M3 12h4l2.500-6 4 12 2.500-6h5',
  paleta: 'M12 4a8 8 0 1 0 0 16c1.500 0 2-1 1.500-2-.6-1.200.2-2.500 1.500-2.500h2a3 3 0 0 0 3-3C20 7.500 16.500 4 12 4zM8 11h.01M11 8h.01M15 8.500h.01',
  bandeira: 'M6 21V4M6 5c4-2.500 7 2.500 12 0v8c-5 2.500-8-2.500-12 0',
  copo: 'M6 4h12l-1 7a5 5 0 0 1-10 0zM12 16v4M8.500 20h7',
  celular: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  livro: 'M12 7c-2-1.700-5-2-8-1.500V18c3-.5 6-.2 8 1.500 2-1.700 5-2 8-1.500V5.500C17 5 14 5.300 12 7zM12 7v12.500',
  formatura: 'M2.500 9.500L12 5l9.500 4.500L12 14zM6.500 11.500V16c3 2.500 8 2.500 11 0v-4.500M21.500 9.500V15',
  maleta: 'M4 8h16v11H4zM9 8V5.500h6V8M4 13h16M12 12v2',
  coluna: 'M3 9l9-5 9 5zM5 9v9M10 9v9M14 9v9M19 9v9M3 20h18',
  trofeu: 'M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.500c0 3 1.500 4.500 3.700 4.700M16 6h3.500c0 3-1.500 4.500-3.700 4.700M12 14v4M8.500 20h7',
  rotas: 'M12 21v-7M12 14l-6-6M12 14l6-6M6 8V4M18 8V4M4 6l2-2 2 2M16 6l2-2 2 2',
  mascara: 'M4 9h16l-1.500 4.500a3 3 0 0 1-5.300.5L12 12.500 10.800 14a3 3 0 0 1-5.300-.5zM6 9c1-3 3-4 6-4s5 1 6 4',
  grafico: 'M4 20h16M7 17v-5M12 17V6M17 17v-8',
  lupa: 'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500L20 20',
  historia: 'M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4M12 8v4l3 2',
  pessoa: 'M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM4.500 21a7.500 7.500 0 0 1 15 0',
  pessoas: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.500a4 4 0 0 1 0 7.500M22 21a7 7 0 0 0-4-6.300',
  estrela: 'M12 4l2.400 5 5.600.7-4.100 3.800 1.100 5.500-5-2.700-5 2.700 1.100-5.500L4 9.700 9.600 9z',
  alvo: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7M12 12h.01',
  mundo: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17',
  ficha: 'M5 4h14v16H5zM8.500 9h7M8.500 12.500h7M8.500 16h4',
  carro: 'M4 16v-3.500l2-5h12l2 5V16zM4 12.500h16M7.500 16v2.500M16.500 16v2.500M7.500 14.300h.01M16.500 14.300h.01',
  predio: 'M6 21V4h12v17M3.500 21h17M9.500 8h1M13.500 8h1M9.500 12h1M13.500 12h1M10.500 21v-4h3v4',
  quadro: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9h.01',
  caixa: 'M12 3.500l8 4v9l-8 4-8-4v-9zM4 7.500l8 4 8-4M12 11.500v9',
  argola: 'M9.500 6.500a6.500 6.500 0 1 0 5 0M12 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  fios: 'M6 20c0-6 1-10 3-14M11 20c0-5 .5-9 2-13M16 20c0-5 1-8 3-11',
  rosto: 'M12 3.500c-4 0-6.500 3-6.500 7.500S8.500 20.500 12 20.500s6.500-5 6.500-9.500S16 3.500 12 3.500M9 10.500h.01M15 10.500h.01M9.500 15.500c1.500 1.200 3.500 1.200 5 0',
  tesoura: 'M6.500 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M6.500 14a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M8.500 9L20 17M8.500 15L20 7',
  camisa: 'M8.500 4L3.500 7l2 4L8 10v10h8V10l2.500 1 2-4-5-3a3.500 3.500 0 0 1-7 0z',
  joia: 'M7 5h10l4 5-9 10L3 10zM3 10h18M9.500 10L12 20l2.500-10L12 5z',
  gota: 'M12 4c4 5 6 7.500 6 10.500a6 6 0 0 1-12 0C6 11.500 8 9 12 4z',
  pincel: 'M20 4L10.500 13.500M9 13a3 3 0 0 1 2.500 3c0 2.500-2.500 4-7 4 1.500-1.500 1-2.500 1.300-4A3 3 0 0 1 9 13z',
  lista: 'M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01',
  martelo: 'M13 4l7 7-2.500 2.500-7-7zM11.500 10L4 17.500 6.500 20l7.500-7.500',
  escudo: 'M12 3.500l7.500 3V12c0 4.500-3 7.500-7.500 9-4.500-1.500-7.500-4.500-7.500-9V6.500z',
  aperto: 'M3 8l4-2 5 2 5-2 4 2v7l-3 1-4 3.500L7 16l-4-1zM12 8l-3 3.500c1 1.200 2.500 1 3.500 0l1-.8L18 15',
  escada: 'M4 20h4v-4h4v-4h4V8h4',
  balao: 'M4 5h16v11h-9l-4 3.500V16H4z',
  bola: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M12 8l3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 8V3.500M15.800 10.800l4.300-1.400M14.300 15.200l2.700 3.700M9.700 15.200L7 18.900M8.200 10.800L3.900 9.400',
  controle: 'M7 8h10a4.500 4.500 0 0 1 4 5.500c-.5 3-2.500 4-4.500 1.500L15.500 14h-7l-1 1C5.500 17.500 3.500 16.500 3 13.500A4.500 4.500 0 0 1 7 8zM8 10v3M6.500 11.500h3M15.500 11h.01M17.500 12.500h.01',
  vela: 'M9 10h6v10H9zM12 10V8M12 8c-1.500-1-1.500-2.500 0-4.500 1.500 2 1.500 3.500 0 4.500M6 20h12',
  musica: 'M9 18V6l10-2v12M6.500 15.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M16.500 13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5',
  bilhete: 'M3 7h18v3.500a1.500 1.500 0 0 0 0 3V17H3v-3.500a1.500 1.500 0 0 0 0-3zM14 7v10',
  ferradura: 'M7 4c-3 4-3.500 9-1 13.500L8.500 20l1.500-2c-2-4-2-8 0-12h4c2 4 2 8 0 12l1.500 2 2.500-2.500C20.500 13 20 8 17 4z',
  mais: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8.500v7M8.500 12h7',
  sol: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  corpo: 'M12 3a2.200 2.200 0 1 0 0 4.400A2.200 2.200 0 0 0 12 3M5 10h14M9.500 10v11M14.500 10v11M9.500 15.500h5',
  pata: 'M12 12c-3 0-5 3-5 5 0 1.700 1.300 2.500 2.500 2.500 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c1.200 0 2.500-.8 2.500-2.500 0-2-2-5-5-5zM6 9.500v1M18 9.500v1M9.500 5v1.500M14.500 5v1.500',
  raio: 'M13 3L5 13.500h6L10 21l8-10.500h-6z',
  bebe: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M12 5c-1.500 1.500 0 3 1 2M9.500 11.500h.01M14.500 11.500h.01M10 15c1.300 1 2.700 1 4 0'
} as const;
type Nome = keyof typeof D;

/** Do mais específico para o mais geral: vale a primeira que casar com o nome da aba (sem acento, minúsculo). */
const REGRAS: [RegExp, Nome][] = [
  // As seções das áreas
  [/^horarios/, 'relogio'], [/^(agenda|calendario|o ano|a temporada|as datas|o ciclo|a agenda|ano a ano|os anos)/, 'agenda'], [/corpo e mente|^saude|carga e estresse/, 'pulso'], [/hobbies|gostos/, 'paleta'],
  [/procurar|o que procurar/, 'lupa'], [/^(agora|hoje|lembrar)/, 'sol'], [/^(biografia|livro)|as campanhas/, 'livro'], [/retrospectiva|minha carreira|^historico|a carreira|numeros e historia|nossa historia/, 'historia'],
  [/sair e ver gente/, 'copo'], [/redes/, 'celular'], [/torcida|bandeira/, 'bandeira'], [/samba|musica|banda|companhia|elenco da peca/, 'musica'], [/tiro|objetivos/, 'alvo'],
  [/estudos|formacao|faculdade/, 'formatura'], [/^(meu )?trabalho|negocio|carreiras publicas/, 'maleta'], [/vida publica|politica|mandato|governo|supremo|a mesa$|partido/, 'coluna'],
  [/e-?sports|pistas/, 'controle'], [/arte e universidade/, 'paleta'], [/esporte|competic|campeonato|copas|temporada|convocacao/, 'trofeu'], [/caminhos|trajetoria|outros rumos/, 'rotas'], [/submundo/, 'mascara'], [/religios|^fe$/, 'vela'],
  [/campanha|eleic/, 'bandeira'], [/boletim|desempenho|pesquisas|mercado|disputa|lances/, 'grafico'], [/concursos|editais|regras|a lei|escolha|resultados|inscric/, 'ficha'], [/preparacao/, 'livro'],
  // Dinheiro e lugares
  [/^casa$|o lar|a sede|alugar/, 'casa'], [/por dentro|dentro/, 'sofa'], [/imovel|chave|seguranca/, 'chave'], [/apostas|bingo/, 'dado'], [/loterias?/, 'bilhete'], [/turfe/, 'ferradura'], [/cassino/, 'joia'],
  [/^dinheiro|financas|contas|capital|banco|emprest|patrocin/, 'dinheiro'], [/comprar|compras|^inicio$|loja|as suas \(/, 'sacola'], [/patrimonio/, 'cofre'], [/cidade/, 'cidade'], [/viagens|caravanas/, 'aviao'], [/^campo|terras|plantacao|lavoura/, 'campo'],
  [/imoveis/, 'casa'], [/empresa/, 'predio'], [/garagem|carros/, 'carro'], [/colecao/, 'quadro'], [/objetos/, 'caixa'], [/animais|rebanho/, 'pata'], [/construc|estrutura|obra|instalac|estadio/, 'martelo'], [/administra|gestao|diretoria|presidencia|decidir|direcao|o que e de/, 'lista'], [/festas/, 'copo'],
  // Eu e a criação
  [/^resumo|visao geral|as ultimas/, 'ficha'], [/habilidades|^fama|reconhecimento|o que ficou/, 'estrela'], [/no mundo|onde/, 'mundo'], [/cabelo/, 'tesoura'], [/^pele/, 'gota'], [/^pelos/, 'fios'], [/roupas/, 'camisa'], [/piercings/, 'argola'], [/acessorios/, 'joia'], [/tatuagens/, 'pincel'],
  [/quando|epoca/, 'relogio'], [/atributos/, 'raio'], [/rosto|aparencia/, 'rosto'], [/^corpo|como esta/, 'corpo'], [/familia/, 'pessoas'], [/criacao|bebe/, 'bebe'],
  // Pessoas e grupos
  [/laco|voces dois|vestiario|contatos|aliad/, 'coracao'], [/meu circulo|a gente|equipe|elenco|time|alas|vida deles|categorias|base|os outros|jogadores|dirigentes|conselho/, 'pessoas'], [/^voce$|quem e/, 'pessoa'], [/historias|mensagens|imprensa|midia/, 'balao'],
  [/escada|tamanho|crescer|evoluc/, 'escada'], [/jogos|partidas|tatica|treino/, 'bola'], [/marcas|contrato|pedidos|propostas|transfer|mercados|favores/, 'aperto'], [/justica|defesa|processo/, 'escudo'], [/organizac/, 'pessoas'], [/lancar/, 'mais'], [/pratica|atividades|projeto/, 'lista'], [/desenvolvimento/, 'escada'], [/oportunidades/, 'rotas']
];
const limpo = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export function nomeDoIcone67(rotulo: string): Nome | undefined {
  const x = limpo(rotulo);
  return REGRAS.find(([r]) => r.test(x))?.[1];
}

export function Icone67({ nome, tamanho = 20 }: { nome: Nome; tamanho?: number }): ReactNode {
  return <svg className="icone67" viewBox="0 0 24 24" width={tamanho} height={tamanho} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={D[nome]} /></svg>;
}
