/**
 * VIDA 71 · O NOME DO OFÍCIO EM CADA ÉPOCA (dados puros). A ocupação é a mesma (salário, porta de entrada, trilha); muda como se dizia.
 * "Catadora de recicláveis" em 1945 catava papel; o "operador de produção" era operário; júnior, pleno e sênior vieram com as firmas do
 * fim do século. Quem lê é `dados/ocupacoes`, na hora: o que já foi escrito numa pessoa ou na biografia fica como estava.
 * Os anos com lei estão em `docs/notas/FONTES-71-jovem.md`; os outros são APROXIMAÇÕES do uso corrente.
 */
import { mesHistoricoCorrente, paisHistoricoCorrente } from './moedas';

/** [último ano, nome no masculino, no feminino, só no Brasil?] — em ordem: vale o primeiro que ainda cabe. */
type Nome = readonly [ate: number, m: string, f: string, soBR?: true];
const N = (ate: number, m: string, f = m, soBR?: true): Nome => (soBR ? [ate, m, f, soBR] : [ate, m, f]);

export const NOMES_NO_TEMPO: Readonly<Record<string, readonly Nome[]>> = {
  // A rua, a casa, a obra, o campo.
  catador: [N(1989, 'catador de papel', 'catadora de papel')],
  trabalhador_domestico: [N(1987, 'empregado doméstico', 'empregada doméstica')],
  aux_limpeza: [N(1979, 'faxineiro', 'faxineira')], lider_limpeza: [N(1979, 'encarregado da faxina', 'encarregada da faxina')],
  ajudante_obras: [N(1989, 'servente de obras')], trabalhador_rural: [N(1962, 'lavrador', 'lavradora')],
  aux_manutencao: [N(1979, 'ajudante de manutenção')], supervisor_manutencao: [N(1979, 'chefe da manutenção')],
  cuidador: [N(1989, 'acompanhante de idosos')],
  // A fábrica, a loja, o escritório.
  operador_producao: [N(1989, 'operário de fábrica', 'operária de fábrica')], lider_producao: [N(1989, 'contramestre de fábrica', 'contramestra de fábrica')],
  tecnico_automacao: [N(1979, 'técnico em instrumentos', 'técnica em instrumentos')],
  atendente: [N(1979, 'balconista')], caixa: [N(1979, 'caixa de loja')], supervisor_loja: [N(1969, 'encarregado de loja', 'encarregada de loja')],
  estoquista: [N(1969, 'ajudante de depósito')], representante: [N(1964, 'caixeiro-viajante', 'caixeira-viajante')],
  dono_lanchonete: [N(1959, 'dono de botequim', 'dona de botequim')],
  estagio_adm: [N(1966, 'praticante de escritório')], aux_adm: [N(1979, 'auxiliar de escritório')], assistente_adm: [N(1979, 'escriturário', 'escriturária')],
  analista_adm: [N(1979, 'correspondente comercial')], coordenador_adm: [N(1979, 'chefe de seção')],
  analista_rh: [N(1979, 'encarregado do departamento de pessoal', 'encarregada do departamento de pessoal')], analista_financeiro: [N(1979, 'encarregado da tesouraria', 'encarregada da tesouraria')],
  contador: [N(1945, 'guarda-livros', 'guarda-livros', true)], contador_socio: [N(1945, 'guarda-livros com escritório próprio', 'guarda-livros com escritório próprio', true)],
  coordenador_contabil: [N(1979, 'chefe da contabilidade')],
  // O computador antes do microcomputador.
  estagio_ti: [N(1999, 'estagiário de processamento de dados', 'estagiária de processamento de dados')],
  dev_jr: [N(1989, 'programador principiante', 'programadora principiante')], dev_pleno: [N(1989, 'programador', 'programadora')],
  dev_senior: [N(1989, 'analista de sistemas')], tech_lead: [N(1989, 'chefe de programação')],
  // O diploma.
  estagio_direito: [N(1966, 'auxiliar de advogado')], advogado_jr: [N(1979, 'advogado principiante', 'advogada principiante')], advogado_pleno: [N(1979, 'advogado contratado', 'advogada contratada')],
  estagio_eng: [N(1966, 'praticante de engenharia')], eng_jr: [N(1979, 'engenheiro auxiliar', 'engenheira auxiliar')], eng_industrial_jr: [N(1979, 'engenheiro auxiliar de fábrica', 'engenheira auxiliar de fábrica')],
  designer_jr: [N(1989, 'desenhista auxiliar')], designer: [N(1989, 'desenhista')], produtor_audiovisual: [N(1989, 'produtor de cinema', 'produtora de cinema')],
  tec_enfermagem: [N(1948, 'atendente de enfermagem'), N(1985, 'auxiliar de enfermagem')],
  // A escola: o primário, o 1º grau (1972 a 1996), o fundamental.
  professor_fund: [N(1971, 'professor primário', 'professora primária', true), N(1996, 'professor de 1º grau', 'professora de 1º grau', true)],
  professor_infantil: [N(1996, 'professor de jardim de infância', 'professora de jardim de infância')], aux_creche: [N(1988, 'pajem de creche')],
  coordenador_ped: [N(1971, 'orientador do ensino', 'orientadora do ensino')], pesquisador: [N(1950, 'assistente de pesquisa')],
  // A vigilância e o serviço público.
  vigilante: [N(1982, 'vigia')], supervisor_vigilancia: [N(1982, 'chefe dos vigias')],
  auditor_fiscal: [N(1984, 'fiscal de rendas')], analista_judiciario: [N(1996, 'oficial judiciário', 'oficiala judiciária', true)],
  tecnico_publico: [N(1989, 'funcionário público', 'funcionária pública')], chefe_setor: [N(1979, 'chefe de repartição pública')]
};

/** O ramo que um conhecido abre: os que têm ano para começar (APROXIMAÇÕES; o estúdio de tatuagem é de 1959, em Santos). */
const RAMO_DESDE: readonly (readonly [RegExp, number])[] = [[/software/, 1980], [/pet shop/, 1985], [/tatuagem/, 1959], [/lanchonete/, 1950], [/cafeteria/, 1990], [/academia/, 1970], [/on-?line/, 2000]];
/** Os ramos que cabem no mês da vida que o motor está processando (vida de hoje: a lista inteira). */
export function ramosDeAgora(ramos: readonly string[]): string[] {
  const t = mesHistoricoCorrente();
  return ramos.filter(x => t === null || !RAMO_DESDE.some(([re, desde]) => re.test(x) && t < desde * 12));
}

/** Os nomes do ofício no mês da vida que o motor está processando (vida de hoje: os de sempre). */
export function nomesDoOficio(id: string, hoje: [string, string]): [string, string] {
  const t = mesHistoricoCorrente();
  if (t === null) return hoje;
  const ano = Math.floor(t / 12), br = paisHistoricoCorrente() === 'BR';
  const n = NOMES_NO_TEMPO[id]?.find(([ate, , , soBR]) => ano <= ate && (!soBR || br));
  return n ? [n[1], n[2]] : hoje;
}
