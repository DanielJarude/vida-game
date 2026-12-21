/**
 * VIDA 64 · A PROVA DO ANO. O ENEM (e o exame que cada país tem) existia só como um botão fundo em Estudos: quem mirava
 * a faculdade e fazia cursinho nunca era chamado, e o cursinho se desfazia sozinho "sem prova à vista". Agora a prova
 * tem data (novembro, abstração de gameplay [A]), aparece na fila "Agora" do Hoje enquanto não foi feita e, se o ano
 * fecha sem a prova de quem se preparava, a vida registra que passou (e o cursinho esfria de verdade).
 *
 * Modelo: Temporada (o ciclo da prova) com apoio de Projeto em etapas (preparar, inscrever, fazer, ver o resultado).
 */
import type { Vida } from '../tipos';
import { escrever, idade } from '../nucleo';
import { anoDe, mesDe } from '../tempo';
import { educacaoDaVida } from '../mundo/vida';
import { notasDaqui, podeFazerEnem } from '../sistemas/escola';
import { fazCursinho, objetivoCurso } from '../sistemas/vestibular';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';


/** O mês (0 a 11) da prova: novembro. */
export const MES_DA_PROVA64 = 10;

export interface ProvaDoAno64 {
  ano: number;
  nome: string;
  /** Pode fazer agora (o motor libera). */
  pode: boolean;
  /** Já fez neste ano. */
  feita: boolean;
  /** Meses até a prova (0 em novembro; negativo depois). */
  faltam: number;
  /** Em preparo (cursinho, objetivo) ou terminando o médio: a prova é o próximo degrau. */
  rumo: boolean;
}

/** A prova deste ano para quem vai para a universidade por exame; ausente onde não há prova a fazer. */
export function provaDoAno64(v: Vida): ProvaDoAno64 | undefined {
  const ed = educacaoDaVida(v);
  if (ed.aberto || ed.exame.prova === false || idade(v) < 15) return undefined;
  const e = v.educacao;
  if (e.matricula || ['superior', 'pos', 'mestrado', 'doutorado'].includes(e.escolaridade)) return undefined;
  const terminando = ((e.escolaridade === 'medio' || e.escolaridade === 'tecnico') && idade(v) <= 20) || (e.basica?.etapa === 'medio' && e.basica.serie >= 3);
  const rumo = !!objetivoCurso(v) || fazCursinho(v) || terminando;
  if (!rumo) return undefined;
  const ano = anoDe(v.t);
  const feita = notasDaqui(v).some(x => anoDe(x.t) === ano);
  return { ano, nome: ed.nome, pode: podeFazerEnem(v).grau === 'permitido', feita, faltam: MES_DA_PROVA64 - mesDe(v.t), rumo };
}

// O ano que fecha sem a prova de quem se preparava: fica na vida (uma vez por ano) e o cursinho sente.
registrarGanchoDoAno39(v => {
  const ed = educacaoDaVida(v);
  if (ed.aberto || ed.exame.prova === false) return;
  // O gancho roda depois de o relógio andar: o ano que fechou é o anterior.
  const t0 = v.t - 12;
  const ano = anoDe(t0);
  if (!objetivoCurso(v) && !fazCursinho(v)) return;
  if (v.educacao.matricula || notasDaqui(v).some(x => anoDe(x.t) === ano)) return;
  const chave = `enem64_passou_${ano}`;
  if (v.fatos[chave]) return;
  v.fatos[chave] = v.t;
  escrever(v, { texto: `${ed.O} de ${ano} passou sem você prestar. A preparação continua, mas a vaga fica para o ano que vem.`, relevancia: 'cotidiano', tema: 'estudo', tom: 'ruim' });
});
