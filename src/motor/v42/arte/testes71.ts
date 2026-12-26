/**
 * VIDA 71 · OS TESTES DO ANO de quem atua. Antes eram os mesmos cinco, todo ano ("Um teste para uma série de TV" em 1931),
 * e a leitura do longa e a primeira leitura do elenco dividiam o mesmo nome. Aqui, um banco com época e país; cada teste diz
 * que tipo de produção abre, e a agenda guarda o que veio nos últimos anos.
 */
import type { ItemCurriculo, Vida } from '../../tipos';
import { anoDe } from '../../tempo';
import { idade } from '../../nucleo';
import { haNovela, haPlataforma, haTV } from '../../sistemas/midias71';
import { paisDaVida } from '../../mundo/vida';

export interface Teste71 { id: string; abre: ItemCurriculo['tipo']; titulo: string; lugar: string; peso: 1 | 2 | 3; cabe?: (v: Vida, ano: number) => boolean }

const br = (v: Vida) => paisDaVida(v) === 'BR';
export const TESTES71: Teste71[] = [
  { id: 't_serie', abre: 'serie', titulo: 'Um teste para uma série de TV', lugar: 'uma produtora', peso: 2, cabe: v => haTV(v) },
  { id: 't_plataforma', abre: 'serie', titulo: 'Um teste para a série de uma plataforma', lugar: 'uma sala alugada, com câmera fixa', peso: 2, cabe: v => haPlataforma(v) },
  { id: 't_video', abre: 'serie', titulo: 'Um teste gravado em casa, pelo celular', lugar: 'a parede branca da sua sala', peso: 1, cabe: (_v, a) => a >= 2016 },
  { id: 't_novela', abre: 'novela', titulo: 'Um teste para novela', lugar: 'uma emissora', peso: 3, cabe: v => haNovela(v) },
  { id: 't_novela_rabo', abre: 'novela', titulo: 'Um teste para entrar no meio de uma novela que já está no ar', lugar: 'uma emissora', peso: 2, cabe: v => haNovela(v) },
  { id: 't_teleteatro', abre: 'teatro', titulo: 'Um teste para o teleteatro, ao vivo', lugar: 'o estúdio da emissora', peso: 2, cabe: (v, a) => haTV(v) && a <= 1968 },
  { id: 't_radioteatro', abre: 'teatro', titulo: 'Um teste para o elenco de radioteatro', lugar: 'a rádio da cidade', peso: 2, cabe: (_v, a) => a >= 1930 && a <= 1965 },
  { id: 't_longa', abre: 'filme', titulo: 'A leitura de um roteiro de longa', lugar: 'uma produtora de cinema', peso: 2 },
  { id: 't_estreante', abre: 'filme', titulo: 'O longa de uma diretora estreante, sem dinheiro', lugar: 'o apartamento dela', peso: 1, cabe: (_v, a) => a >= 1975 },
  { id: 't_estudio', abre: 'filme', titulo: 'O teste de câmera de um estúdio', lugar: 'o galpão do estúdio', peso: 2, cabe: (_v, a) => a <= 1962 },
  { id: 't_coproducao', abre: 'filme', titulo: 'Um teste para uma coprodução, em outra língua', lugar: 'um hotel do centro', peso: 3, cabe: (_v, a) => a >= 1965 },
  { id: 't_curta', abre: 'curta', titulo: 'O curta de uma turma de cinema', lugar: 'a faculdade', peso: 1, cabe: (_v, a) => a >= 1968 },
  { id: 't_mostra', abre: 'curta', titulo: 'Um festival de curtas, atrás de elenco', lugar: 'o festival', peso: 1, cabe: (_v, a) => a >= 1980 },
  { id: 't_companhia', abre: 'teatro', titulo: 'A audição de uma companhia de repertório', lugar: 'a sala de ensaio da companhia', peso: 2 },
  { id: 't_teatro_grande', abre: 'teatro', titulo: 'Um teste para teatro grande', lugar: 'um teatro da capital', peso: 3 },
  { id: 't_musical', abre: 'teatro', titulo: 'Uma audição de musical: cantar, dançar e dizer o texto', lugar: 'um teatro da capital', peso: 2, cabe: (_v, a) => a >= 1940 },
  { id: 't_infantil', abre: 'teatro', titulo: 'Uma peça infantil, domingo às onze', lugar: 'o teatro de um colégio', peso: 1, cabe: (_v, a) => a >= 1948 },
  { id: 't_variedades', abre: 'teatro', titulo: 'Uma casa de variedades quer uma cena curta entre dois números', lugar: 'o fundo de um café, à tarde', peso: 1, cabe: (_v, a) => a <= 1955 },
  { id: 't_voz_tela', abre: 'filme', titulo: 'O teste de voz: o cinema agora fala', lugar: 'um estúdio forrado de cobertor', peso: 3, cabe: (_v, a) => a >= 1929 && a <= 1938 },
  { id: 't_substituir', abre: 'teatro', titulo: 'Alguém adoeceu, e a peça é na sexta', lugar: 'o camarim de quem adoeceu', peso: 2 },
  { id: 't_revista', abre: 'teatro', titulo: 'O teatro de revista procura gente nova', lugar: 'um teatro da praça', peso: 2, cabe: (v, a) => br(v) && a <= 1960 },
  { id: 't_excursao', abre: 'teatro', titulo: 'Uma companhia que sai em excursão pelo interior', lugar: 'o saguão de um hotel', peso: 1, cabe: (_v, a) => a <= 1985 },
  { id: 't_escola', abre: 'teatro', titulo: 'O espetáculo que roda as escolas, de van', lugar: 'um centro cultural', peso: 1, cabe: (_v, a) => a >= 1985 },
  { id: 't_classico', abre: 'teatro', titulo: 'O elenco de um clássico: seis papéis para trezentos candidatos', lugar: 'o teatro municipal', peso: 3 },
  { id: 'comercial', abre: 'publicidade', titulo: 'Um teste de comercial', lugar: 'uma agência de publicidade', peso: 1, cabe: v => haTV(v) },
  { id: 'comercial_radio', abre: 'publicidade', titulo: 'Um teste de voz para anúncio de rádio', lugar: 'a rádio da cidade', peso: 1, cabe: (v, a) => a >= 1930 && (!haTV(v) || a <= 1970) },
  { id: 'comercial_mao', abre: 'publicidade', titulo: 'Um comercial em que só aparecem as suas mãos', lugar: 'uma agência de publicidade', peso: 1, cabe: v => haTV(v) },
  { id: 'comercial_familia', abre: 'publicidade', titulo: 'Um comercial de margarina: você faz quem toma o café', lugar: 'uma cozinha de estúdio', peso: 1, cabe: (v, a) => haTV(v) && a >= 1970 && idade(v) >= 25 }
];
const POR_ID = new Map(TESTES71.map(t => [t.id, t]));
/** O teste da data (inclusive os das agendas de antes da 71, guardadas em jogos salvos). */
export const testeDaData71 = (tipo: string): Teste71 | undefined => POR_ID.get(tipo) ?? ANTIGOS[tipo];
const ANTIGOS: Record<string, Teste71> = {
  teste: { id: 'teste', abre: 'serie', titulo: '', lugar: '', peso: 2 }, leitura: { id: 'leitura', abre: 'filme', titulo: '', lugar: '', peso: 2 },
  curta: { id: 'curta', abre: 'curta', titulo: '', lugar: '', peso: 1 }, novela: { id: 'novela', abre: 'novela', titulo: '', lugar: '', peso: 3 }
};
export const testesDoAno71 = (v: Vida) => TESTES71.filter(t => !t.cabe || t.cabe(v, anoDe(v.t)));
