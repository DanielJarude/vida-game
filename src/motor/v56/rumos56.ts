/**
 * VIDA 56 · as três carreiras novas na busca de caminhos (Outros Caminhos e o Menu): a administração da universidade, o
 * sindicato e a direção do hospital, cada uma com o que esta vida já tem e o que falta para entrar. Só lê o estado e as
 * regras de entrada (as mesmas que os módulos cobram); não importa os módulos da 56 (este arquivo vai com a busca).
 */
import type { Vida } from '../tipos';
import { anoDe } from '../tempo';
import { paisDaVida } from '../mundo/vida';
import type { EstadoDoTrajeto, Trajeto26 } from '../v26/carreira/trajetorias26';

type Falta = { ok: boolean; texto: string };
const NO_HOSPITAL = new Set(['medico', 'medico_hospital', 'cirurgiao', 'enfermeiro', 'enfermeiro_chefe']);
const estadoDe = (ativo: boolean, passou: boolean, pronto: boolean, agora: string, antes: string, pode: string): [EstadoDoTrajeto, string] =>
  ativo ? ['andamento', agora] : pronto ? ['disponivel', pode] : passou ? ['encerrado', antes] : ['futuro', 'Veja o que falta.'];

function reitoria(v?: Vida): Trajeto26 {
  const e = v?.trabalho.atual;
  const prof = e?.ocupacaoId === 'professor_univ' && !e.formacaoAte;
  const x = v?.reit56 && e && v.reit56.chave === e.tInicio ? v.reit56 : undefined;
  const ativo = !!x && x.cargo !== 'docente';
  const passou = !!v?.passado56?.reitoria?.length || !!x?.foi.length;
  const anosDeCasa = e ? Math.floor((v!.t - e.tInicio) / 12) : 0;
  const faltam: Falta[] = [
    { ok: !!prof, texto: 'Ser professor de universidade (o cargo se conquista com doutorado e concurso)' },
    { ok: !!prof && anosDeCasa >= 3, texto: `Três anos de casa para disputar a chefia do departamento (você tem ${prof ? anosDeCasa : 0})` }
  ];
  const [estado, porque] = estadoDe(ativo, passou, faltam.every(f => f.ok), 'Você tem um cargo na administração da universidade.', 'Você já teve cargo na universidade.', 'Dá para disputar a chefia do departamento na próxima eleição.');
  return {
    id: 'rumo_reitoria', grupo: 'rumos', nome: 'Reitoria (a administração da universidade)', area: 'educação · a universidade', estado, porque,
    entradas: ['A eleição do departamento, entre os colegas', 'O convite do reitor para uma pró-reitoria'], ...(v && !ativo ? { faltam } : {}),
    ir: { rotulo: prof ? 'Ver a universidade' : 'Ver o trabalho', destino: 'trabalho' },
    chaves: 'reitor reitora reitoria universidade pro-reitor pro reitor diretor de unidade chefe de departamento conselho universitario campus lista triplice faculdade administracao academica decano',
    comeco: 'Começa como professor da universidade. Os cargos são eleitos ou nomeados, com mandato.',
    etapas: [
      { nome: 'Chefe de departamento', como: 'Eleito pelos colegas, por dois anos.' },
      { nome: 'Diretor de unidade', como: 'Quatro anos à frente da faculdade ou do instituto.' },
      { nome: 'Pró-reitor', como: 'Nomeado pelo reitor: a graduação, a pesquisa, o orçamento.' },
      { nome: 'Reitor', como: 'A consulta aos três segmentos, a lista e a nomeação — a regra muda com a época e com o país.' }
    ],
    fatores: ['O apoio dos docentes, dos técnicos e dos estudantes.', 'O caixa da universidade e as obras entregues.', 'A greve e a ocupação, quando vêm.'],
    destinos: ['chefia', 'direção', 'pró-reitoria', 'reitoria'], depois: ['voltar à sala de aula', 'a política'], alternativas: ['Seguir só com a pesquisa e as turmas.'], meu: ativo
  };
}

function sindicato(v?: Vida): Trajeto26 {
  const e = v?.trabalho.atual;
  const ano = v ? anoDe(v.t) : 2020, pais = v ? paisDaVida(v) : 'BR';
  const x = v?.sind56 && e && v.sind56.chave === e.tInicio ? v.sind56 : undefined;
  const servidorSemDireito = e?.contrato === 'servidor' && pais === 'BR' && ano < 1988;
  const faltam: Falta[] = [
    { ok: !!e && !e.formacaoAte, texto: 'Ter um emprego' },
    { ok: !!e && (e.contrato === 'clt' || e.contrato === 'servidor'), texto: 'Ter carteira assinada ou cargo público (quem trabalha por conta, em estágio ou é militar fica de fora)' },
    ...(servidorSemDireito ? [{ ok: false, texto: 'O servidor público só pode se sindicalizar a partir de 1988' }] : [])
  ];
  const [estado, porque] = estadoDe(!!x, !!v?.passado56?.sindicato, faltam.every(f => f.ok), x ? `Você é do ${x.nome}.` : '', 'Você já foi do sindicato.', 'Dá para se filiar hoje, pela tela do trabalho.');
  return {
    id: 'rumo_sindicato', grupo: 'rumos', nome: 'Sindicalista', area: 'trabalho · o sindicato da categoria', estado, porque,
    entradas: ['Filiar-se ao sindicato da sua categoria (Trabalho)', 'Ser escolhido delegado de base pelos colegas'], ...(v && !x ? { faltam } : {}),
    ir: { rotulo: x ? 'Ver o sindicato' : 'Ver o trabalho', destino: 'trabalho' },
    chaves: 'sindicato sindicalista sindical greve piquete assembleia delegado de base diretoria central federacao campanha salarial dissidio data base categoria operario lider trabalhista',
    comeco: 'Começa filiado, ao lado do emprego que você já tem. O cargo no sindicato não tira o emprego.',
    etapas: [
      { nome: 'Filiado', como: 'A mensalidade, a assembleia, o voto.' },
      { nome: 'Delegado de base', como: 'Os colegas escolhem quem fala por eles no local de trabalho.' },
      { nome: 'Diretor do sindicato', como: 'A chapa, a eleição, as alas que disputam a sede.' },
      { nome: 'Presidente', como: 'A campanha salarial todo ano: a pauta, a mesa, a greve ou o acordo.' },
      { nome: 'Federação', como: 'O presidente com base forte chega à direção da federação.' }
    ],
    fatores: ['A base: quantos colegas você filiou e mobilizou.', 'O caixa do sindicato e o resultado da última campanha.', 'A lei da época: há anos em que a greve é crime e a sede pode ser lacrada.'],
    destinos: ['delegado', 'diretoria', 'presidência', 'federação'], depois: ['a política', 'voltar ao chão de fábrica'], alternativas: ['Ficar só filiado.'], meu: !!x
  };
}

function hospital(v?: Vida): Trajeto26 {
  const e = v?.trabalho.atual;
  const dentro = !!e && !e.formacaoAte && NO_HOSPITAL.has(e.ocupacaoId);
  const x = v?.hosp56 && e && v.hosp56.chave === e.tInicio ? v.hosp56 : undefined;
  const anosDeCasa = e ? Math.floor((v!.t - e.tInicio) / 12) : 0;
  const faltam: Falta[] = [
    { ok: dentro, texto: 'Trabalhar num hospital como médico ou na enfermagem (com a formação concluída)' },
    { ok: dentro && anosDeCasa >= 4, texto: `Quatro anos de casa para chefiar um serviço (você tem ${dentro ? anosDeCasa : 0})` }
  ];
  const [estado, porque] = estadoDe(!!x, !!v?.passado56?.hospital, faltam.every(f => f.ok), x ? `Você tem cargo na direção do ${x.nome}.` : '', 'Você já dirigiu um hospital.', 'Dá para disputar a chefia do serviço, pela tela do trabalho.');
  return {
    id: 'rumo_hospital', grupo: 'rumos', nome: 'Direção de hospital', area: 'saúde · o hospital', estado, porque,
    entradas: ['A chefia do serviço em que você trabalha', 'A eleição do corpo clínico', 'A nomeação pela direção ou pelo governo'], ...(v && !x ? { faltam } : {}),
    ir: { rotulo: x ? 'Ver o hospital' : 'Ver o trabalho', destino: 'trabalho' },
    chaves: 'diretor de hospital diretora direcao hospitalar diretor clinico diretor tecnico diretor geral chefe de servico corpo clinico leitos uti pronto socorro acreditacao gestao hospitalar administrador',
    comeco: 'Começa como médico ou enfermeiro do hospital. O cargo de direção soma uma gratificação ao salário.',
    etapas: [
      { nome: 'Chefe de serviço', como: 'A escala, a equipe e os casos difíceis do seu setor.' },
      { nome: 'Diretor clínico', como: 'Eleito pelo corpo clínico. Só médico.' },
      { nome: 'Diretor técnico', como: 'Responde pelo hospital perante o conselho. Só médico.' },
      { nome: 'Diretor geral', como: 'O caixa, as obras, a fila, as crises.' }
    ],
    fatores: ['A ocupação dos leitos e a fila na porta.', 'O caixa e as obras entregues (a UTI, a tomografia, o pronto-socorro).', 'A confiança do corpo clínico e da enfermagem.'],
    destinos: ['chefia', 'direção clínica', 'direção técnica', 'direção geral'], depois: ['voltar ao plantão', 'a secretaria de saúde'], alternativas: ['Seguir só com os pacientes.'], meu: !!x
  };
}

export const rumos56 = (v?: Vida): Trajeto26[] => [reitoria(v), sindicato(v), hospital(v)];
