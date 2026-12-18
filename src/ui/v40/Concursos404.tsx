/**
 * VIDA 40.4 · A CENTRAL DE CONCURSOS. Antes: uma lista corrida de parágrafos (o edital, o preparo e três fatores em
 * frases soltas, um debaixo do outro), o estudo noutra divisão (Estudos), os editais que não cabiam escondidos num
 * "detalhes", e o histórico das provas espalhado. Agora, num lugar só e em quatro partes:
 *
 *   EDITAIS      cada edital como um edital: quem abriu, o cargo, vagas, inscritos, concorrência, o que a prova cobra, o
 *                teste físico, o salário, o seu preparo numa régua e a chance — com filtros por área e por esfera e,
 *                à parte, os que ainda não cabem no seu perfil (com o que falta)
 *   PREPARAÇÃO   o estudo (começar, o ritmo, a área — o mesmo painel de Estudos, aqui) e o mapa dos cargos de cada área
 *                com o seu preparo, abra ou não edital este ano
 *   INSCRIÇÕES   as provas que vêm (mês do resultado) e o cadastro reserva
 *   RESULTADOS   o que já se tentou, com a colocação e o que pesou
 *
 * As contas são as de sempre (`sistemas/concurso`): nada aqui muda chance, edital ou preparo — só o que se vê e onde.
 */
import { Portoes57 } from '../v57/Portoes57';
import { salarioAnunciado55 } from '../../motor/sistemas/trabalho';
import { useState } from 'react';
import type { Acao } from '../../motor/acoes';
import type { FocoConcurso, Vida } from '../../motor/tipos';
import type { Ocupacao } from '../../motor/dados/ocupacoes';
import { OCUPACOES, ocupacao, ocupacaoOuNula, existeNoPais } from '../../motor/dados/ocupacoes';
import { editaisAbertos, editalAberto, editalDe, FOCO_DO_CARGO, lerPreparo, NOME_FOCO, nivelDoPreparo, PALAVRA_PREPARO, perfilConcurso } from '../../motor/sistemas/concurso';
import { elegibilidade, nomeOcupacao } from '../../motor/sistemas/trabalho';
import { podeTentar } from '../../motor/plausibilidade';
import { municipio } from '../../motor/dados/lugares';
import { paisDaVida, perfilDaVida } from '../../motor/mundo/vida';
import { nomeDaMateria } from '../../motor/mundo/materias';
import { anoDe, mesDe } from '../../motor/tempo';
import { BotaoAcao } from '../comum';
import { dinheiroCurto } from '../leituraMaterial';
import { EstudoParaConcurso } from '../jogo/Estudos';
import type { Aba } from '../navegacao';

type Parte = 'editais' | 'preparo' | 'inscricoes' | 'resultados';
type Esfera = 'todas' | 'municipal' | 'estadual' | 'federal';
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const AREAS: { id: FocoConcurso | 'todas'; rotulo: string }[] = [
  { id: 'todas', rotulo: 'Todas as áreas' }, { id: 'policial', rotulo: 'Polícias e Forças' }, { id: 'administrativo', rotulo: 'Prefeitura e tribunais' }, { id: 'fiscal', rotulo: 'Fiscal' },
  { id: 'bancario', rotulo: 'Bancos públicos' }, { id: 'educacao', rotulo: 'Magistério' }, { id: 'saude', rotulo: 'Saúde' }, { id: 'academico', rotulo: 'Universidade' }
];
const materia = (m: string) => (m === 'exatas' ? 'matemática e raciocínio lógico' : m === 'linguagens' ? nomeDaMateria('linguagens').toLowerCase() : m === 'humanas' ? 'conhecimentos gerais e legislação' : m === 'ciencias' ? 'conhecimentos específicos' : m === 'musica' ? 'prova prática no instrumento' : m);

/** Quem abre o edital (no Brasil, o órgão pelo nome do tipo; fora, a esfera e o lugar). */
function orgao(v: Vida, oc: Ocupacao): string {
  const m = municipio(v.moradia.municipioId);
  const esf = perfilConcurso(oc.id).esfera;
  if (paisDaVida(v) !== 'BR') return esf === 'municipal' ? `Município de ${m.nome}` : esf === 'estadual' ? 'Governo regional' : 'Governo nacional';
  const uf = m.uf;
  const ano = anoDe(v.t);
  const ORG: Record<string, string> = {
    agente_saude: `Prefeitura de ${m.nome} · Saúde`, guarda_municipal: `Prefeitura de ${m.nome} · Guarda Municipal`, tecnico_publico: `Prefeitura de ${m.nome}`,
    escriturario_banco: 'Banco público federal', professor_concursado: `Secretaria de Educação · ${uf}`, professor_substituto: `Rede estadual de ensino · ${uf}`,
    aluno_pm: `Polícia Militar · ${uf}`, aluno_oficial_pm: `Polícia Militar · ${uf} · oficiais`, aluno_policia: `Polícia Civil · ${uf}`, policial_civil: `Polícia Civil · ${uf}`, delegado: `Polícia Civil · ${uf} · delegados`,
    aluno_bombeiro: `Corpo de Bombeiros Militar · ${uf}`, aluno_sargento: 'Forças Armadas · escola de sargentos', cadete: 'Forças Armadas · academia militar', aluno_oficial_tecnico: 'Forças Armadas · quadro técnico',
    analista_judiciario: 'Justiça Federal · tribunal', auditor_fiscal: 'Receita Federal', professor_univ: 'Universidade federal', pesquisador_instituto: 'Instituto federal de pesquisa',
    musico_orquestra: `Orquestra sinfônica do estado · ${uf}`, policial_penal: ano >= 2020 ? `Polícia Penal · ${uf}` : `Sistema prisional · ${uf}`, perito_criminal: `Polícia Científica · ${uf}`, policial_rodoviario: 'Polícia Rodoviária Federal'
  };
  return ORG[oc.id] ?? (esf === 'municipal' ? `Prefeitura de ${m.nome}` : esf === 'estadual' ? `Governo do estado · ${uf}` : 'Governo federal');
}

/** A régua do preparo (0 sem preparo … 4 muito competitivo). */
function Regua({ nivel }: { nivel: number }) {
  return (
    <span className="conc404-regua" role="meter" aria-label={`Preparo: ${PALAVRA_PREPARO[nivel]}`} aria-valuemin={0} aria-valuemax={4} aria-valuenow={nivel}>
      {PALAVRA_PREPARO.map((p, i) => <span key={p} className={`conc404-regua__passo${i <= nivel ? ' conc404-regua__passo--cheio' : ''}`} title={p} />)}
    </span>
  );
}

let parteLembrada: Parte = 'editais';
const filtrosLembrados: { area: FocoConcurso | 'todas'; esfera: Esfera } = { area: 'todas', esfera: 'todas' };

export function CentralDeConcursos404({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }) {
  const [parte, setParteLocal] = useState<Parte>(parteLembrada);
  const setParte = (p: Parte) => { parteLembrada = p; setParteLocal(p); };
  const todos = editaisAbertos(vida).map(oc => ({ oc, d: elegibilidade(vida, oc) }));
  const cabem = todos.filter(x => podeTentar(x.d));
  const inscricoes = vida.trabalho.candidaturas.filter(c => c.concurso);
  const resultados = vida.caminhos.devolutivas.filter(d => d.tipo === 'concurso');
  const c = vida.caminhos.concurso;
  const estudando = vida.rotinas.some(r => r.id === 'estudar_concurso');
  if (!perfilDaVida(vida).trabalho.concurso && !inscricoes.length && !resultados.length) return <p className="vazio">Aqui, o serviço público não entra por concurso de provas: as vagas públicas são como as outras (em Vagas).</p>;
  const PARTES: { id: Parte; rotulo: string; conta?: number; sub: string }[] = [
    { id: 'editais', rotulo: 'Editais', conta: cabem.length, sub: cabem.length ? `${cabem.length} ${cabem.length === 1 ? 'aberto' : 'abertos'} para você` : 'nenhum para você este ano' },
    { id: 'preparo', rotulo: 'Preparação', sub: estudando ? `estudando${c.foco ? ` · ${NOME_FOCO[c.foco]}` : ''}` : 'sem estudar agora' },
    { id: 'inscricoes', rotulo: 'Inscrições', conta: inscricoes.length + (c.reserva ? 1 : 0), sub: inscricoes.length ? `${inscricoes.length} ${inscricoes.length === 1 ? 'prova' : 'provas'} pela frente` : c.reserva ? 'no cadastro reserva' : 'nenhuma' },
    { id: 'resultados', rotulo: 'Resultados', sub: c.tentativas ? `${c.tentativas} ${c.tentativas === 1 ? 'tentativa' : 'tentativas'}, ${c.aprovacoes} ${c.aprovacoes === 1 ? 'aprovação' : 'aprovações'}` : 'nenhuma prova ainda' }
  ];
  return (
    <div className="conc404">
      <div className="conc404-partes" role="tablist" aria-label="Concursos">
        {PARTES.map(p => (
          <button key={p.id} type="button" role="tab" id={`conc404-aba-${p.id}`} aria-selected={parte === p.id} aria-controls="conc404-painel" className={`conc404-parte${parte === p.id ? ' conc404-parte--ativa' : ''}`} onClick={() => setParte(p.id)}>
            <span className="conc404-parte__rotulo">{p.rotulo}{p.conta ? <span className="subnav__conta">{p.conta}</span> : null}</span>
            <span className="conc404-parte__sub">{p.sub}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id="conc404-painel" aria-labelledby={`conc404-aba-${parte}`}>
        {parte === 'editais' && <Editais vida={vida} agir={agir} irParte={setParte} />}
        {parte === 'preparo' && <Preparacao vida={vida} agir={agir} irPara={irPara} />}
        {parte === 'inscricoes' && <Inscricoes vida={vida} />}
        {parte === 'resultados' && <Resultados vida={vida} />}
      </div>
    </div>
  );
}

/* ================================================================ editais */

function Editais({ vida, agir, irParte }: { vida: Vida; agir: (a: Acao) => boolean; irParte: (p: Parte) => void }) {
  const [f, setF] = useState({ ...filtrosLembrados });
  const mudar = (x: Partial<typeof f>) => { Object.assign(filtrosLembrados, x); setF(s => ({ ...s, ...x })); };
  const todos = editaisAbertos(vida).map(oc => ({ oc, d: elegibilidade(vida, oc) }));
  const passa = (oc: Ocupacao) => (f.area === 'todas' || FOCO_DO_CARGO[oc.id] === f.area) && (f.esfera === 'todas' || perfilConcurso(oc.id).esfera === f.esfera);
  const cabem = todos.filter(x => podeTentar(x.d));
  const fora = todos.filter(x => !podeTentar(x.d) && x.d.grau !== 'impossivel');
  const lista = cabem.filter(x => passa(x.oc)).sort((a, b) => nivelDoPreparo(vida, b.oc) - nivelDoPreparo(vida, a.oc));
  const foraF = fora.filter(x => passa(x.oc));
  const estudando = vida.rotinas.some(r => r.id === 'estudar_concurso');
  const areasComEdital = new Set(todos.map(x => FOCO_DO_CARGO[x.oc.id]).filter(Boolean));
  return (
    <>
      {!estudando && <p className="conc404-dica">{vida.caminhos.concurso.meses >= 6 ? 'Você não estuda agora: o preparo esfria a cada ano parado.' : 'Concurso pede preparo: sem estudo, é quase loteria.'} <button type="button" className="link" onClick={() => irParte('preparo')}>Começar a estudar →</button></p>}
      <div className="conc404-filtros" role="group" aria-label="Área">
        {AREAS.filter(a => a.id === 'todas' || areasComEdital.has(a.id as FocoConcurso)).map(a => <button key={a.id} type="button" className={`loja404-chip${f.area === a.id ? ' loja404-chip--ativo' : ''}`} aria-pressed={f.area === a.id} onClick={() => mudar({ area: a.id })}>{a.rotulo}</button>)}
      </div>
      <div className="conc404-filtros" role="group" aria-label="Esfera">
        {(['todas', 'municipal', 'estadual', 'federal'] as Esfera[]).map(e => <button key={e} type="button" className={`loja404-chip${f.esfera === e ? ' loja404-chip--ativo' : ''}`} aria-pressed={f.esfera === e} onClick={() => mudar({ esfera: e })}>{e === 'todas' ? 'Todas as esferas' : cap(e)}</button>)}
      </div>
      <Portoes57 vida={vida} area="Concurso" titulo="Os editais da sua área de estudo" />
      {!lista.length && <p className="vazio">{cabem.length ? 'Nenhum edital aberto com esses filtros.' : 'Nenhum edital aberto que caiba no seu perfil este ano. Os concursos abrem em anos diferentes.'}</p>}
      <ul className="conc404-editais">{lista.map(({ oc }) => <Edital key={oc.id} vida={vida} agir={agir} oc={oc} />)}</ul>
      {foraF.length > 0 && (
        <section className="conc404-fora" aria-labelledby="conc404-fora">
          <h3 id="conc404-fora" className="conc404-sub">Abertos, mas ainda não cabem no seu perfil ({foraF.length})</h3>
          <ul className="conc404-fora__lista">{foraF.map(({ oc, d }) => <li key={oc.id}><span className="conc404-fora__orgao">{orgao(vida, oc)}</span><strong>{cap(nomeOcupacao(vida, oc))}</strong><span className="conc404-fora__falta">{d.motivo}</span></li>)}</ul>
        </section>
      )}
    </>
  );
}

function Edital({ vida, agir, oc }: { vida: Vida; agir: (a: Acao) => boolean; oc: Ocupacao }) {
  const [aberto, setAberto] = useState(false);
  const ed = editalDe(vida, oc);
  const l = lerPreparo(vida, oc);
  const p = perfilConcurso(oc.id);
  const foco = FOCO_DO_CARGO[oc.id];
  const ano = anoDe(vida.t);
  return (
    <li className="conc404-edital">
      <header className="conc404-edital__cabeca">
        <span className="conc404-edital__orgao">{orgao(vida, oc)}</span>
        <span className="conc404-edital__tipo">{ed.modalidade === 'processo_seletivo' ? 'Processo seletivo' : 'Concurso público'} · {ano}</span>
      </header>
      <h4 className="conc404-edital__cargo">{cap(nomeOcupacao(vida, oc))}</h4>
      <dl className="conc404-edital__dados">
        <div><dt>Vagas</dt><dd>{ed.vagas.toLocaleString('pt-BR')}</dd></div>
        <div><dt>Inscritos</dt><dd>~{ed.inscritos.toLocaleString('pt-BR')}</dd></div>
        <div><dt>Por vaga</dt><dd>{ed.porVaga}</dd></div>
        <div><dt>Salário inicial</dt><dd>{dinheiroCurto(salarioAnunciado55(vida, oc))}</dd></div>
      </dl>
      <p className="conc404-edital__prova"><strong>A prova:</strong> {p.materias.map(materia).join(', ')}{oc.forma ? '; teste físico' : ''}{foco === 'academico' ? '; prova de títulos' : ''}.</p>
      <div className="conc404-edital__preparo">
        <span>Seu preparo</span>
        <Regua nivel={l.nivel} />
        <strong>{l.palavra}</strong>
      </div>
      <p className="nota">{l.frase}{l.desde ? ` ${l.desde}` : ''}</p>
      {(l.fatores.length > 0) && (
        <>
          <button type="button" className="link conc404-edital__mais" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>{aberto ? 'Esconder o que pesa' : `O que pesa (${l.fatores.length})`}</button>
          {aberto && <ul className="conc404-fatores">{l.fatores.map((x, k) => <li key={k}>{x}</li>)}</ul>}
        </>
      )}
      <div className="grupo-acoes grupo-acoes--linha">
        <BotaoAcao vida={vida} acao={{ tipo: 'candidatar', ocupacaoId: oc.id }} agir={agir} mostrarChance>Inscrever-se</BotaoAcao>
        <span className="nota">Aprovação não é posse: depois vêm a classificação e a convocação.</span>
      </div>
    </li>
  );
}

/* ================================================================ preparação */

function Preparacao({ vida, agir, irPara }: { vida: Vida; agir: (a: Acao) => boolean; irPara: (a: Aba) => void }) {
  const pais = paisDaVida(vida);
  const cargos = OCUPACOES.filter(oc => oc.concurso && existeNoPais(oc, pais) && FOCO_DO_CARGO[oc.id]);
  const porArea = AREAS.filter(a => a.id !== 'todas').map(a => ({ ...a, cargos: cargos.filter(oc => FOCO_DO_CARGO[oc.id] === a.id) })).filter(a => a.cargos.length);
  return (
    <>
      <section className="conc404-bloco" aria-label="O estudo">
        <EstudoParaConcurso vida={vida} agir={agir} />
      </section>
      <section className="conc404-bloco" aria-labelledby="conc404-mapa">
        <h3 id="conc404-mapa" className="conc404-sub">Os cargos e o seu preparo</h3>
        <p className="nota">Mesmo sem edital aberto: onde o seu estudo e a sua estrada já chegam. O edital abre em anos diferentes para cada cargo.</p>
        <div className="conc404-mapa">
          {porArea.map(a => (
            <div key={a.id} className="conc404-area">
              <h4 className="conc404-area__titulo">{a.rotulo}</h4>
              <ul className="conc404-area__lista">
                {a.cargos.map(oc => {
                  const n = nivelDoPreparo(vida, oc);
                  const aberto = editalAberto(vida, oc);
                  return <li key={oc.id}><span className="conc404-area__cargo">{cap(nomeOcupacao(vida, oc))}</span><Regua nivel={n} /><span className={`conc404-edital-sel${aberto ? ' conc404-edital-sel--aberto' : ''}`}>{aberto ? 'edital aberto' : 'sem edital'}</span></li>;
                })}
              </ul>
            </div>
          ))}
        </div>
        <button type="button" className="link" onClick={() => irPara('estudos')}>Os outros estudos (cursos, faculdade), em Estudos →</button>
      </section>
    </>
  );
}

/* ================================================================ inscrições e resultados */

function Inscricoes({ vida }: { vida: Vida }) {
  const xs = vida.trabalho.candidaturas.filter(c => c.concurso);
  const r = vida.caminhos.concurso.reserva;
  return (
    <>
      {!xs.length && !r && <p className="vazio">Nenhuma inscrição em andamento.</p>}
      <ul className="conc404-lista">
        {xs.map(c => {
          const oc = ocupacaoOuNula(c.ocupacaoId);
          return <li key={c.id} className="conc404-inscricao"><strong>{oc ? cap(nomeOcupacao(vida, oc)) : c.ocupacaoId}</strong><span className="nota">{oc ? orgao(vida, oc) : ''}{c.edital ? ` · ${c.edital.vagas} vagas, ~${c.edital.inscritos.toLocaleString('pt-BR')} inscritos` : ''}</span><span>Resultado em {MESES[mesDe(c.tResultado)]} de {anoDe(c.tResultado)}.</span></li>;
        })}
        {r && <li className="conc404-inscricao"><strong>Cadastro reserva · {cap(nomeOcupacao(vida, ocupacao(r.ocupacaoId)))}</strong><span className="nota">{r.posicao ? `${r.posicao}º lugar para ${r.vagas} vagas` : 'fora das vagas'}</span><span>Pode ser chamado até {anoDe(r.tAte)}.</span></li>}
      </ul>
    </>
  );
}

function Resultados({ vida }: { vida: Vida }) {
  const xs = [...vida.caminhos.devolutivas].filter(d => d.tipo === 'concurso').reverse();
  const c = vida.caminhos.concurso;
  return (
    <>
      <p className="nota">{c.tentativas ? `${c.tentativas} ${c.tentativas === 1 ? 'prova prestada' : 'provas prestadas'}, ${c.aprovacoes} ${c.aprovacoes === 1 ? 'aprovação' : 'aprovações'}.` : 'Nenhuma prova prestada ainda.'}</p>
      {xs.length > 0 && (
        <ol className="cc404-linha-do-tempo">
          {xs.slice(0, 20).map((d, k) => <li key={k} className={d.passou ? undefined : 'conc404-reprovado'}><span className="cc404-data">{anoDe(d.t)}</span><span><strong>{d.titulo}</strong> — {d.passou ? 'aprovado' : d.perto ? 'perto da nota de corte' : 'não passou'}{d.nivel !== undefined ? ` · preparo: ${PALAVRA_PREPARO[d.nivel]}` : ''}. <span className="nota">{d.texto}</span></span></li>)}
        </ol>
      )}
    </>
  );
}
