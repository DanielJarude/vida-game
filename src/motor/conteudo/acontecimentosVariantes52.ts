/**
 * VIDA 52 · as listas de versões das cenas que mais se repetiam (a alfabetização, os destinos da excursão). Moram aqui,
 * e não em `infancia`/`mundo`, porque este nome cai no pacote dos acontecimentos (`vite.config`): o `motor-textos`
 * estava no limite de 800 kB.
 */
import type { Ctx } from './base';
import { anoDe } from '../tempo';
import { municipio } from '../dados/lugares';

/** VIDA 52: as versões da alfabetização (pelo desempenho, pela época, pela casa). */
export function alfabetizacao52(c: Ctx, d: number): string[] {
  const ano = anoDe(c.v.t);
  const simples = c.v.origem.classe === 'vulneravel' || c.v.origem.classe === 'trabalhadora';
  const o = c.g('o', 'a', 'e');
  if (d >= 70) return [
    'Aprendeu a ler antes da maior parte da turma e passou a ler placa de ônibus em voz alta.',
    'Leu o primeiro livro inteiro sozinh' + o + ' e quis ler de novo, no mesmo dia.',
    'Aprendeu a ler com gibi, escondido debaixo da coberta.',
    'Leu em voz alta, para a família inteira, a bula de um remédio — sem errar uma palavra difícil.',
    ...(ano < 1995 ? ['A cartilha acabou antes do fim do ano: a professora arrumou outra, de uma série acima.'] : []),
    ...(ano >= 2012 ? ['Aprendeu a ler sozinh' + o + ' tentando entender os nomes dos jogos no celular dos adultos.'] : []),
    ...(simples ? ['Aprendeu a ler com o jornal velho que forrava a mesa da cozinha.'] : ['Ganhou uma coleção de livros quando aprendeu a ler — e terminou todos antes do Natal.'])
  ];
  if (d >= 45) return [
    'Aprendeu a ler no ritmo da turma, juntando sílaba por sílaba no caderno de caligrafia.',
    'A leitura veio devagar e ficou: primeiro as placas, depois os rótulos, depois as legendas.',
    'Aprendeu a ler lendo o nome das ruas no caminho da escola.',
    'A primeira frase que leu inteira foi a de um outdoor, de dentro do ônibus. Leu três vezes, para ter certeza.',
    ...(ano >= 1975 ? ['Aprendeu a ler tentando acompanhar as legendas do desenho na televisão.'] : ['Aprendeu a ler com o catecismo, nas tardes de domingo.']),
    ...(simples ? ['Quem ensinou a juntar as letras, em casa, foi um irmão mais velho, com paciência pouca e giz no chão.'] : ['Uma professora particular duas vezes por semana ajudou a leitura a engrenar.'])
  ];
  return [
    'A leitura demorou a engrenar. A professora mandou bilhete pedindo reforço em casa.',
    'As letras custaram a fazer sentido; um dia, fizeram. Ninguém lembra direito quando.',
    'As letras trocavam de lugar na página. Só anos depois alguém falou em dislexia.',
    'Ficou um ano a mais na alfabetização. Na segunda vez, deu certo.'
  ];
}

/** VIDA 52: para onde a escola leva — o interior vai à cidade grande; a cidade grande vai ao campo; o litoral, ao mar. */
export function destinosDeExcursao52(c: Ctx): string[] {
  const m = municipio(c.v.moradia.municipioId);
  const ano = anoDe(c.v.t);
  const xs = ['a um museu na capital', 'a uma usina hidrelétrica', 'a um sítio arqueológico'];
  if (m.perfil === 'pequena' || m.perfil === 'polo') xs.push('à capital, para conhecer o centro histórico e um shopping pela primeira vez', 'a uma universidade, para ver um laboratório de verdade');
  else xs.push('a uma fazenda, para ver ordenha e plantação', 'a uma reserva florestal, com trilha e guia');
  if (m.litoral) xs.push('a um aquário, e depois à praia, com a turma inteira de uniforme na areia');
  if (ano >= 1990) xs.push('a um parque aquático');
  if (ano >= 2000) xs.push('a um museu interativo de ciências');
  if (m.regiao === 'Norte') xs.push('de barco, a uma comunidade ribeirinha');
  if (m.regiao === 'Nordeste') xs.push('a uma praia histórica, com aula de história no forte');
  if (m.regiao === 'Sul') xs.push('a uma colônia de imigrantes, com almoço de família no fim');
  return xs;
}
