/** Nascer: o jogador escolhe o que uma pessoa não escolhe — e o resto é sorte. */

import { BONUS77, type Nascer77 } from '../../motor/dados77/premios77';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ControleVida } from '../useVida';
import type { Classe, Genero, Visual } from '../../motor/tipos';
import { NOTA_DO_BERCO56 } from '../../motor/sistemas/origem';
import { municipio } from '../../motor/dados/lugares';
import { corteCoerente, diasNoMes, previaDoNascimento, sortearNascimento } from '../../motor/criacao';
import { carregarMundo } from '../../motor/mundo/carregar';
import { LugarDeNascimento, notaDoLugar } from '../jogo/Mundo';
import { sortearNome, sobrenomeNoGenero, sortearSobrenome } from '../../motor/dados/nomes';
import { criarRng } from '../../motor/rng';
import { limparNome73, TAMANHO_DO_NOME73, type NomesDaFamilia73, type Parente73 } from '../../motor/dados73/nomes73';
import '../v73/nomes73.css';
import { CABELOS_F, CABELOS_M, CABELOS_N, visualAleatorio } from '../../motor/pessoas';
import { Retrato } from '../avatar/Retrato';
import { BARBAS } from '../../motor/dados/estilo';
import { Escolha } from '../comum';
import { nomeDoPais, paisesVivenciaveis } from '../../motor/mundo/registro';
import { ATRIBUTOS, type Atributo } from '../../motor/sistemas/predisposicao';
import { AO_NASCER, NOME_ATRIBUTO, O_QUE_E } from '../atributos';
import { EscolhaDaEpoca, type Epoca } from '../eras/EscolhaDaEpoca';
import { sortearMunicipio } from '../../motor/dados/lugares';
import { CorpoDeNascenca, type EscolhaDoCorpo } from './CorpoDeNascenca';
import { RostoECorpo54 } from '../v54/RostoECorpo54';
import { Abas67 } from '../v67/Abas67';
import { MESES } from '../../motor/tempo';
import '../v67/criacao67.css';

/** VIDA 67 · as partes do nascimento, na ordem em que se decide. Dá para nascer de qualquer uma. */
type Passo67 = 'voce' | 'onde' | 'familia' | 'aparencia' | 'corpo' | 'atributos';
const PASSOS67: { id: Passo67; rotulo: string; oque: string }[] = [
  { id: 'voce', rotulo: 'Você', oque: 'Já dá para nascer assim. Ou mude o que quiser, uma parte por vez.' },
  { id: 'onde', rotulo: 'Onde e quando', oque: 'O lugar e a época mudam a escola, o trabalho, os preços e o que existe no mundo.' },
  { id: 'familia', rotulo: 'Família', oque: 'O berço decide de onde você parte, não aonde você chega.' },
  { id: 'aparencia', rotulo: 'Aparência', oque: 'O rosto de nascença. Os seus filhos podem puxar.' },
  { id: 'corpo', rotulo: 'Corpo', oque: 'A estrutura e as tendências do corpo. O treino, a comida e a idade fazem o resto.' },
  { id: 'atributos', rotulo: 'Atributos', oque: 'O ponto de partida. A vida muda cada um deles.' }
];
const ROTULO_FAMILIA67: Record<Classe | 'sorte' | 'milionaria' | 'bilionaria', string> = { sorte: 'ao acaso', vulneravel: 'pobre', trabalhadora: 'trabalhadora', media_baixa: 'média baixa', media: 'média', alta: 'rica', milionaria: 'milionária', bilionaria: 'bilionária' };

const ROTULO_CABELO: Record<string, string> = {
  raspado: 'Raspado', curto: 'Curto', curto_lado: 'Curto de lado', ondulado: 'Ondulado', crespo_curto: 'Crespo curto', cacheado: 'Cacheado',
  longo_liso: 'Longo liso', longo_ondulado: 'Longo ondulado', cacheado_longo: 'Cacheado longo', black: 'Black', chanel: 'Chanel',
  coque: 'Coque', trancas: 'Tranças', rabo: 'Rabo de cavalo', topete: 'Topete', pixie: 'Pixie', locs: 'Dreads (locs)'
};

const aleatorio = () => criarRng(Math.floor(Math.random() * 2 ** 31));

/**
 * REWORK 9.6 · NASC-01: o formulário NASCE sorteado (antes começava sempre em "Mulher · Salvador": valores fixos no
 * estado inicial da tela, não um viés do sorteio). O mesmo sorteio do "Tudo ao acaso" — o mundo, o gênero meio a meio,
 * o nome do lugar e da família, a aparência dos pais.
 */
function sortearFormulario(r = aleatorio()) {
  const n = sortearNascimento(r);
  const vis = visualAleatorio(r, n.genero);
  let cabelo = vis.cabelo;
  try { cabelo = corteCoerente(r, n.genero, previaDoNascimento({ nome: n.nome, sobrenome: n.sobrenome, genero: n.genero, municipioId: n.municipioId, visual: vis, herdarCores: true, semente: n.semente }).eu.textura, vis.cabelo); } catch { /* fica o sorteado */ }
  return { ...n, visual: { ...vis, cabelo } };
}

/** VIDA 73: a família que esta vida vai ter, com o nome de cada um para trocar. O campo vazio fica com o nome sorteado. */
const PARENTE73: Record<string, string> = { mae: 'Mãe', pai: 'Pai', avo_materna: 'Avó materna', avo_materno: 'Avô materno', avo_paterna: 'Avó paterna', avo_paterno: 'Avô paterno' };
function NomesDaFamilia({ familia, nomes, mudar }: { familia: { quem: Parente73; nome: string; genero: Genero }[]; nomes: NomesDaFamilia73; mudar: (x: NomesDaFamilia73) => void }) {
  const irmaos = familia.filter(x => x.quem.startsWith('irmao'));
  const rotulo = (x: (typeof familia)[number]) => PARENTE73[x.quem] ?? (x.quem === 'gemeo' ? (x.genero === 'feminino' ? 'Irmã gêmea' : 'Irmão gêmeo') : `${x.genero === 'feminino' ? 'Irmã' : 'Irmão'}${irmaos.length > 1 ? ` ${irmaos.indexOf(x) + 1}` : ''}`);
  return (
    <fieldset className="campo">
      <legend className="campo__rotulo">Os nomes da sua família</legend>
      <p className="nota">Esta é a família que o sorteio deu. Escreva por cima para trocar um nome.</p>
      <div className="familia73">
        {familia.map(x => (
          <label key={x.quem} className="campo">
            <span className="campo__rotulo">{rotulo(x)}</span>
            <input value={nomes[x.quem] ?? x.nome} maxLength={TAMANHO_DO_NOME73} autoComplete="off" data-parente73={x.quem}
              onChange={e => mudar({ ...nomes, [x.quem]: e.target.value })}
              onBlur={() => { if (nomes[x.quem] !== undefined && !limparNome73(nomes[x.quem])) { const { [x.quem]: _fora, ...resto } = nomes; void _fora; mudar(resto); } }} />
          </label>
        ))}
      </div>
      {Object.keys(nomes).length > 0 && <button type="button" className="botao botao--discreto" onClick={() => mudar({})}>Voltar aos nomes sorteados</button>}
    </fieldset>
  );
}

export function Criacao({ c }: { c: ControleVida }) {
  const [inicial] = useState(() => sortearFormulario());
  const [passo, setPasso] = useState<Passo67>('voce');
  const [idadeVista, setIdadeVista] = useState<number>(30);
  const topo = useRef<HTMLFormElement>(null);
  const [genero, setGenero] = useState<Genero>(inicial.genero);
  const [tratamento, setTratamento] = useState<Genero>('nao_binario');
  const [podeGestar, setPodeGestar] = useState(false);
  const [nome, setNome] = useState(inicial.nome);
  const [sobrenome, setSobrenome] = useState(inicial.sobrenome);
  const [cidade, setCidade] = useState(inicial.municipioId);
  // O nome sugerido é do lugar onde se nasce: trocar de país sugere outro (a não ser que o jogador já tenha escrito o seu).
  const [nomeEscrito, setNomeEscrito] = useState(false);
  // O jogador já mexeu em algo? (o sorteio inicial só se refaz, quando o mundo inteiro chega, se ninguém tocou nele)
  const tocado = useRef(false);
  // VIDA 65: ao trocar de país, o nome e a cidade mudam junto; o jogo diz o que mudou (antes, mudava sem explicação).
  const [avisoPais, setAvisoPais] = useState('');
  const mudarCidade = (id: string) => {
    tocado.current = true;
    const antes = municipio(cidade).pais;
    setCidade(id);
    const m = municipio(id);
    if (m.pais !== antes) {
      let novoNome = '';
      if (!nomeEscrito) {
        const r = aleatorio();
        const n = sortearNome(r, genero, anoNasc, m.pais, m.uf), s = sortearSobrenome(r, m.pais, m.uf, genero);
        setNome(n); setSobrenome(s); novoNome = `${n} ${s}`;
      }
      setAvisoPais(`Você trocou de país: a cidade ficou em ${m.nome}, a maior do país${novoNome ? ` e o nome virou ${novoNome}, comum por lá` : ''}. Mude nos campos se preferir.`);
    }
  };
  // ERAS HISTÓRICAS: quando e onde se nasce. "Hoje" é o VIDA de sempre (2026, o mundo todo); ERAS v3: um país com época e
  // uma década (de 1900 a 2020), com o ano, o mês e o dia.
  const [epoca, setEpoca] = useState<Epoca>('hoje');
  const [anoNasc, setAnoNasc] = useState(2026);
  const [mesNasc, setMesNasc] = useState<number | undefined>(undefined);
  const [diaNasc, setDiaNasc] = useState<number | undefined>(undefined);
  const historica = epoca !== 'hoje';
  const escolherEpoca = (e: Epoca, ano: number) => {
    tocado.current = true;
    setEpoca(e);
    setAnoNasc(ano);
    if (diaNasc !== undefined && mesNasc !== undefined) setDiaNasc(Math.min(diaNasc, diasNoMes(ano, mesNasc)));
    // A vida histórica nasce no país escolhido: se a cidade era de outro país, sorteia uma cidade dele.
    let m = municipio(cidade);
    if (e !== 'hoje' && m.pais !== e.pais) {
      const r = aleatorio();
      const id = sortearMunicipio(() => r.next(), e.pais).id;
      setCidade(id);
      m = municipio(id);
      if (!nomeEscrito) setSobrenome(sortearSobrenome(r, e.pais, m.uf, genero));
    }
    // O nome sugerido é o da época (os nomes da moda mudam com os anos).
    if (!nomeEscrito) setNome(sortearNome(aleatorio(), genero, ano, m.pais, m.uf));
  };
  const [classe, setClasse] = useState<Classe | 'sorte' | 'milionaria' | 'bilionaria'>('sorte');
  const [visual, setVisual] = useState<Visual>(inicial.visual);
  const [heranca, setHeranca] = useState(true);
  // VIDA 54: o rosto que veio dos pais quando o jogador passou a escolher (o "voltar ao dos pais").
  const [dosPais, setDosPais] = useState<Visual | undefined>(undefined);
  // A semente do nascimento é da tela: a prévia (o bebê e os pais) é o MESMO nascimento que "Nascer" vai criar.
  const [semente, setSemente] = useState(inicial.semente);
  // REWORK 9.6 · ATR-01: os atributos iniciais — ao acaso (da semente) ou escolhidos um a um, sem orçamento de pontos.
  const [modoAtributos, setModoAtributos] = useState<'acaso' | 'escolher'>('acaso');
  const [atributos, setAtributos] = useState<Record<Atributo, number> | null>(null);
  // VIDA 24: a constituição de nascença (as predisposições do corpo): dos pais, escolhida ou ao acaso.
  const [corpo, setCorpo] = useState<EscolhaDoCorpo>({ modo: 'heranca' });
  // VIDA 70: o irmão gêmeo e a chegada por adoção (ao acaso, a chance é a da vida).
  const [gemeo, setGemeo] = useState<'acaso' | 'nao' | 'identico' | 'diferente'>('acaso');
  const [chegada, setChegada] = useState<'acaso' | 'nasceu' | 'adocao'>('acaso');
  // VIDA 77: o começo que uma conquista liberou.
  const [comeco, setComeco] = useState<Nascer77 | undefined>(undefined);
  const comecos = BONUS77.filter(b => b.tipo === 'nascer' && !!c.estatisticas?.conquistas76?.[b.conquista]);
  // VIDA 73: os nomes que o jogador escreveu para a família (quem ficou em branco tem o nome sorteado).
  const [nomesFamilia, setNomesFamilia] = useState<NomesDaFamilia73>({});
  const opcoes = {
    ...(Object.values(nomesFamilia).some(n => limparNome73(n)) ? { nomes73: nomesFamilia } : {}),
    ...(comeco ? { nascer77: comeco } : {}),
    ...(gemeo === 'acaso' ? {} : { gemeo70: gemeo }), ...(chegada === 'acaso' ? {} : { adotado70: chegada === 'adocao' }),
    nome: nome.trim() || 'Ana', sobrenome: sobrenome.trim() || 'Silva', genero, municipioId: cidade,
    classe: classe === 'sorte' || classe === 'milionaria' || classe === 'bilionaria' ? undefined : classe,
    fortuna: classe === 'milionaria' || classe === 'bilionaria' ? classe : undefined,
    podeGestar: genero === 'nao_binario' ? podeGestar : undefined,
    tratamento: genero === 'nao_binario' ? tratamento : undefined,
    visual,
    herdarCores: heranca,
    semente,
    atributos: modoAtributos === 'escolher' && atributos ? atributos : undefined,
    corpo24: corpo.modo === 'escolher' ? { modo: 'escolher' as const, c: corpo.c, pelos: corpo.pelos } : { modo: corpo.modo },
    ...(historica ? { ano: anoNasc, era: true, ...(mesNasc !== undefined ? { mes: mesNasc } : {}), ...(diaNasc !== undefined ? { dia: diaNasc } : {}) } : {})
  };
  const previa = useMemo(() => {
    try { return previaDoNascimento(opcoes); } catch { return null; }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opcoes.nome, opcoes.sobrenome, genero, cidade, classe, podeGestar, tratamento, visual, heranca, semente, modoAtributos, atributos, historica, anoNasc, mesNasc, diaNasc, corpo, gemeo, chegada, comeco, nomesFamilia]);
  const visualDoBebe = previa?.eu ?? visual;

  // O mundo inteiro chega depois da tela (os pacotes de países): se o sorteio inicial só pôde escolher entre os países
  // que já estavam aqui e ninguém mexeu no formulário, sorteia de novo — agora no mundo.
  useEffect(() => {
    let vivo = true;
    const antes = paisesVivenciaveis().length;
    carregarMundo().catch(() => undefined).then(() => {
      if (!vivo || tocado.current || paisesVivenciaveis().length <= antes) return;
      const f = sortearFormulario();
      setGenero(f.genero); setNome(f.nome); setSobrenome(f.sobrenome); setCidade(f.municipioId); setVisual(f.visual); setSemente(f.semente);
    });
    return () => { vivo = false; };
  }, []);

  const cabelos = genero === 'masculino' ? CABELOS_M : genero === 'feminino' ? CABELOS_F : [...new Set([...CABELOS_N, ...CABELOS_M, ...CABELOS_F])];

  const trocarGenero = (g: Genero) => {
    tocado.current = true;
    setGenero(g);
    if (!nomeEscrito) { const m = municipio(cidade); setNome(sortearNome(aleatorio(), g, anoNasc, m.pais, m.uf)); setSobrenome(s => sobrenomeNoGenero(s, g, m.pais)); }
    const v = visualAleatorio(aleatorio(), g);
    setVisual(atual => ({ ...atual, cabelo: v.cabelo, barba: g === 'masculino' ? v.barba : undefined }));
  };
  // Tudo ao acaso é o MUNDO (os pacotes de países chegam antes do sorteio; sem eles, o que já está aqui) — e é TUDO:
  // a identidade, a origem, a família, a aparência e os atributos (os escolhidos voltam ao acaso). Nenhum campo
  // escondido fica com o valor de antes.
  const tudoAleatorio = async () => {
    tocado.current = true;
    try { await carregarMundo(); } catch { /* sem rede e sem cache: sorteia entre os países que já chegaram */ }
    const f = sortearFormulario();
    // ERAS HISTÓRICAS: com uma década escolhida, o acaso fica no Brasil e no ano escolhido (a época não é sorteada).
    if (historica) {
      const r = aleatorio();
      const m = sortearMunicipio(() => r.next(), 'BR');
      f.municipioId = m.id;
      f.sobrenome = sortearSobrenome(r, 'BR', m.uf);
      f.nome = sortearNome(r, f.genero, anoNasc, 'BR', m.uf, f.sobrenome);
    }
    setGenero(f.genero);
    setNome(f.nome);
    setSobrenome(f.sobrenome);
    setNomeEscrito(false);
    setCidade(f.municipioId);
    setClasse('sorte');
    setVisual(f.visual);
    setHeranca(true);
    setSemente(f.semente);
    setTratamento('nao_binario');
    setPodeGestar(false);
    setModoAtributos('acaso');
    setAtributos(null);
    setCorpo({ modo: 'heranca' });
    setGemeo('acaso');
    setChegada('acaso');
    setNomesFamilia({});
  };
  const escolherAtributos = (m: 'acaso' | 'escolher') => {
    tocado.current = true;
    // Escolher começa dos valores que o acaso deu a esta pessoa (o jogador ajusta a partir deles).
    if (m === 'escolher' && !atributos && previa?.atributos) setAtributos(previa.atributos);
    setModoAtributos(m);
  };
  const nascer = () => c.nascer(opcoes);
  // VIDA 58: a vida viva que este nascimento vai substituir (a do espaço em uso).
  const substitui = c.salva && !c.salva.morta ? c.salva.nome : undefined;

  const ir = (p: Passo67) => {
    setPasso(p);
    const el = topo.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView?.({ block: 'start' });
  };
  const k = PASSOS67.findIndex(p => p.id === passo);
  const antes = PASSOS67[k - 1], depois = PASSOS67[k + 1];
  const lugar = municipio(cidade);
  const quando = historica ? `${diaNasc !== undefined && mesNasc !== undefined ? `${diaNasc} de ` : ''}${mesNasc !== undefined ? `${MESES[mesNasc]} de ` : ''}${anoNasc}` : '2026';
  const IDADES = [[1, 'bebê'], [9, 'aos 9'], [30, 'aos 30'], [75, 'aos 75']] as const;

  return (
    <div className={`criacao criacao67 criacao67--${passo}`}>
      <header className="criacao__cabeca">
        <button type="button" className="botao botao--discreto" onClick={() => c.setTela('inicio')}>← Voltar</button>
        <h1>Nascer</h1>
        <button type="button" className="botao botao--discreto" onClick={tudoAleatorio}>Tudo ao acaso</button>
      </header>

      <div className="criacao__corpo">
        {/* VIDA 67: quem vai nascer, sempre à vista: o rosto na idade escolhida e a ficha, que muda a cada escolha. */}
        <aside className="criacao__retratos cri67-ficha" aria-label="Quem vai nascer">
          <div className="cri67-ficha__rosto" aria-hidden><Retrato visual={visualDoBebe} genero={genero} idade={idadeVista} semente="eu" tamanho={200} /></div>
          <div className="cri67-ficha__texto">
            <p className="cri67-ficha__nome">{opcoes.nome} {opcoes.sobrenome}</p>
            <dl className="cri67-ficha__linhas">
              <div><dt>Nasce em</dt><dd>{lugar.nome}, {nomeDoPais(lugar.pais)}</dd></div>
              <div><dt>Quando</dt><dd>{quando}</dd></div>
              <div><dt>Família</dt><dd>{ROTULO_FAMILIA67[classe]}</dd></div>
              {previa && <div><dt>Altura adulta</dt><dd>{(previa.estatura / 100).toFixed(2).replace('.', ',')} m</dd></div>}
            </dl>
          </div>
          <div className="cri67-ficha__idades" role="group" aria-label="Ver em outra idade">
            {IDADES.map(([i, r]) => (
              <button key={i} type="button" className="criacao__retrato" aria-pressed={idadeVista === i} onClick={() => setIdadeVista(i)}>
                <span aria-hidden><Retrato visual={visualDoBebe} genero={genero} idade={i} semente="eu" tamanho={52} /></span><span>{r}{historica ? ` · ${i === 1 ? anoNasc : anoNasc + i}` : ''}</span>
              </button>
            ))}
          </div>
          {heranca && chegada !== 'adocao' && previa && (previa.mae || previa.pai) && (
            <div className="cri67-ficha__pais">
              <p className="criacao__legenda">De quem vêm os traços</p>
              <div className="criacao__fileira criacao__fileira--pais" aria-hidden>
                {previa.mae && <figure className="criacao__retrato"><Retrato visual={previa.mae} genero="feminino" idade={29} semente="mae" tamanho={64} /><figcaption>{previa.familia73.find(x => x.quem === 'mae')?.nome ?? 'mãe'}<small>mãe</small></figcaption></figure>}
                {previa.pai && <figure className="criacao__retrato"><Retrato visual={previa.pai} genero="masculino" idade={31} semente="pai" tamanho={64} /><figcaption>{previa.familia73.find(x => x.quem === 'pai')?.nome ?? 'pai'}<small>pai</small></figcaption></figure>}
              </div>
            </div>
          )}
        </aside>

        {/* VIDA 67: uma parte por vez (antes, mais de cinco telas de celular seguidas). Enter num campo não faz nascer. */}
        <form className="criacao__form" ref={topo} onSubmit={e => e.preventDefault()}>
          <Abas67 rotulo="Partes do nascimento" itens={PASSOS67} atual={passo} aoMudar={ir} idAba={id => `cri67-aba-${id}`} idPainel={id => `cri67-${id}`} />
          <div role="tabpanel" id={`cri67-${passo}`} aria-labelledby={`cri67-aba-${passo}`} className="cri67-painel" data-passo67={passo}>
          <p className="cri67-painel__dica">{PASSOS67[k].oque}</p>
          {passo === 'voce' && <>
          <fieldset className="campo">
            <legend className="campo__rotulo">Gênero</legend>
            <Escolha rotulo="Gênero" valor={genero} aoMudar={trocarGenero} opcoes={[{ id: 'feminino', rotulo: 'Mulher' }, { id: 'masculino', rotulo: 'Homem' }, { id: 'nao_binario', rotulo: 'Não binária' }]} />
          </fieldset>
          {genero === 'nao_binario' && (
            <>
              <fieldset className="campo">
                <legend className="campo__rotulo">Como o texto fala de você</legend>
                <Escolha rotulo="Tratamento" valor={tratamento} aoMudar={setTratamento} opcoes={[{ id: 'nao_binario', rotulo: 'Neutro (elu)' }, { id: 'feminino', rotulo: 'Feminino (ela)' }, { id: 'masculino', rotulo: 'Masculino (ele)' }]} />
              </fieldset>
              <label className="campo campo--check">
                <input type="checkbox" checked={podeGestar} onChange={e => setPodeGestar(e.target.checked)} />
                <span>Tenho um corpo que pode engravidar</span>
              </label>
            </>
          )}
          <div className="campos-linha">
            <label className="campo">
              <span className="campo__rotulo">Nome</span>
              <input value={nome} onChange={e => { setNome(e.target.value); setNomeEscrito(true); tocado.current = true; }} maxLength={30} autoComplete="off" />
            </label>
            <label className="campo">
              <span className="campo__rotulo">Sobrenome</span>
              <input value={sobrenome} onChange={e => { setSobrenome(e.target.value); setNomeEscrito(true); tocado.current = true; }} maxLength={30} autoComplete="off" />
            </label>
          </div>
          </>}
          {passo === 'onde' && <>
          <EscolhaDaEpoca epoca={epoca} ano={anoNasc} mes={mesNasc} dia={diaNasc} aoMudar={escolherEpoca} aoMudarData={(m, d) => { tocado.current = true; setMesNasc(m); setDiaNasc(d); }} />
          <fieldset className="campo">
            <legend className="campo__rotulo">Onde você nasce</legend>
            <LugarDeNascimento cidade={cidade} aoMudar={mudarCidade} soBrasil={historica} />
          </fieldset>
          {avisoPais && <p className="nota" role="status" data-aviso-pais>{avisoPais}</p>}
          <p className="nota">{notaDoLugar(cidade, historica ? anoNasc : undefined)}</p>
          </>}
          {passo === 'familia' && <>
          <fieldset className="campo">
            <legend className="campo__rotulo">Família em que você nasce</legend>
            <Escolha rotulo="Classe social" valor={classe} aoMudar={x => { tocado.current = true; setClasse(x); }} opcoes={[
              { id: 'sorte', rotulo: 'Deixar ao acaso' }, { id: 'vulneravel', rotulo: 'Pobre' }, { id: 'trabalhadora', rotulo: 'Trabalhadora' },
              { id: 'media_baixa', rotulo: 'Média baixa' }, { id: 'media', rotulo: 'Média' }, { id: 'alta', rotulo: 'Rica' },
              { id: 'milionaria', rotulo: 'Milionária' }, { id: 'bilionaria', rotulo: 'Bilionária' }
            ]} />
            {/* VIDA 56 · fase 8: o que cada berço muda, dito antes de nascer. */}
            <p className="nota" data-berco56-nota={classe}>{NOTA_DO_BERCO56[classe]}</p>
          </fieldset>
          <fieldset className="campo">
            <legend className="campo__rotulo">Irmão gêmeo</legend>
            <Escolha rotulo="Irmão gêmeo" valor={gemeo} aoMudar={x => { tocado.current = true; setGemeo(x); }} opcoes={[{ id: 'acaso', rotulo: 'Deixar ao acaso' }, { id: 'nao', rotulo: 'Não' }, { id: 'identico', rotulo: 'Idêntico' }, { id: 'diferente', rotulo: 'Diferente' }]} />
          </fieldset>
          <fieldset className="campo">
            <legend className="campo__rotulo">Como você chega à família</legend>
            <Escolha rotulo="Como você chega à família" valor={chegada} aoMudar={x => { tocado.current = true; setChegada(x); }} opcoes={[{ id: 'acaso', rotulo: 'Deixar ao acaso' }, { id: 'nasceu', rotulo: 'Nasce nela' }, { id: 'adocao', rotulo: 'Por adoção' }]} />
            {chegada === 'adocao' && <p className="nota">Você cresce sabendo. Mais tarde, pode procurar quem gerou você.</p>}
          </fieldset>
          {comecos.length > 0 && <fieldset className="campo">
            <legend className="campo__rotulo">Um começo de conquista</legend>
            <Escolha rotulo="Um começo de conquista" valor={comeco ?? 'nenhum'} aoMudar={x => { tocado.current = true; setComeco(x === 'nenhum' ? undefined : x as Nascer77); }} opcoes={[{ id: 'nenhum', rotulo: 'Nenhum' }, ...comecos.map(b => ({ id: b.id.slice(5), rotulo: b.nome }))]} />
            {comeco && <p className="nota">{BONUS77.find(b => b.id === `cq77_${comeco}`)?.oque}.</p>}
          </fieldset>}
          {previa && previa.familia73.length > 0 && <NomesDaFamilia familia={previa.familia73} nomes={nomesFamilia} mudar={x => { tocado.current = true; setNomesFamilia(x); }} />}
          </>}
          {passo === 'aparencia' && <>
          <fieldset className="campo">
            <legend className="campo__rotulo">Aparência</legend>
            {/* VIDA 54: puxar os pais, ou escolher traço por traço (rosto, olhos, nariz, boca, cabelo, pele) com miniaturas. */}
            <Escolha rotulo="Aparência" valor={heranca ? 'pais' : 'escolher'} aoMudar={x => {
              tocado.current = true;
              if (x === 'pais') { setHeranca(true); return; }
              // Escolher começa do rosto que os pais dariam (o jogador ajusta a partir dele).
              const base = { ...visualDoBebe, cabelo: visual.cabelo, barba: visual.barba };
              setDosPais(base); setVisual(base); setHeranca(false);
            }} opcoes={[{ id: 'pais', rotulo: 'Puxar os pais' }, { id: 'escolher', rotulo: 'Escolher o rosto' }]} />
            {heranca && <p className="nota">Pele, rosto, olhos e cabelo vêm da mãe e do pai, misturados.</p>}
            {!heranca && <RostoECorpo54 visual={visual} genero={genero} aoMudar={v => { tocado.current = true; setVisual(v); }} dosPais={dosPais} />}
            <label className="campo">
              <span className="campo__rotulo">Cabelo quando crescer</span>
              <select value={visual.cabelo} onChange={e => setVisual(v => ({ ...v, cabelo: e.target.value }))}>
                {cabelos.map(cb => <option key={cb} value={cb}>{ROTULO_CABELO[cb]}</option>)}
              </select>
            </label>
            {genero === 'masculino' && (
              <label className="campo">
                <span className="campo__rotulo">Barba quando adulto</span>
                <select value={visual.barba ?? ''} onChange={e => setVisual(v => ({ ...v, barba: e.target.value || undefined }))}>
                  {BARBAS.map(b => <option key={b.id} value={b.id === 'nenhuma' ? '' : b.id}>{b.nome}</option>)}
                </select>
              </label>
            )}
          </fieldset>
          </>}
          {passo === 'corpo' && <>
          <CorpoDeNascenca escolha={corpo} aoMudar={x => { tocado.current = true; setCorpo(x); }} genero={genero} previa={previa ?? undefined} visual={visualDoBebe} />
          </>}
          {passo === 'atributos' && <>
          <fieldset className="campo atributos-iniciais">
            <legend className="campo__rotulo">Atributos iniciais</legend>
            <Escolha rotulo="Atributos iniciais" valor={modoAtributos} aoMudar={escolherAtributos} opcoes={[{ id: 'acaso', rotulo: 'Ao acaso' }, { id: 'escolher', rotulo: 'Escolher' }]} />
            <p className="nota">{modoAtributos === 'acaso' ? 'Cada pessoa nasce diferente. Estes são os de quem vai nascer agora — e são ponto de partida: a vida (treino, estudo, cuidados, o que acontecer) muda cada um.' : 'Escolha livremente, sem orçamento de pontos. São ponto de partida e predisposição; a vida muda cada um. “Tudo ao acaso” volta a sortear também os atributos.'}</p>
            <ul className="atributos-iniciais__lista">
              {ATRIBUTOS.map(a => {
                const valor = (modoAtributos === 'escolher' && atributos ? atributos[a] : previa?.atributos?.[a]) ?? 50;
                return (
                  <li key={a} className="atributo-inicial" data-atributo={a}>
                    <label className="atributo-inicial__cabeca" htmlFor={`atributo-${a}`}>
                      <span className="atributo-inicial__nome">{NOME_ATRIBUTO[a]}</span>
                      <output className="atributo-inicial__valor" htmlFor={`atributo-${a}`}>{valor}</output>
                    </label>
                    <input id={`atributo-${a}`} type="range" min={0} max={100} step={1} value={valor} disabled={modoAtributos === 'acaso'} aria-describedby={`atributo-${a}-oque`}
                      onChange={e => { tocado.current = true; const x = Number(e.target.value); setAtributos(at => ({ ...(at ?? previa?.atributos ?? { saude: 86, fisico: 50, felicidade: 72, beleza: 55, inteligencia: 55 }), [a]: x })); }} />
                    <p id={`atributo-${a}-oque`} className="atributo-inicial__oque">{O_QUE_E[a]} <span className="atributo-inicial__nascer">Ao nascer: {AO_NASCER[a].charAt(0).toLowerCase() + AO_NASCER[a].slice(1)}</span></p>
                  </li>
                );
              })}
            </ul>
          </fieldset>
          </>}
          </div>

          {/* VIDA 58: o aviso de substituição também aqui, junto do botão (antes, só em letra pequena na tela inicial). */}
          {substitui && <p className="nota criacao__substitui" role="note" data-substitui58>Esta vida nasce na Vida {c.espaco} e substitui {substitui}. Para guardar as duas, volte e escolha antes um espaço vazio.</p>}
          <div className="cri67-barra">
            {antes && <button type="button" className="botao botao--secundario" aria-label={`Parte anterior: ${antes.rotulo}`} onClick={() => ir(antes.id)}>←<span className="cri67-barra__nome"> {antes.rotulo}</span></button>}
            {depois && <button type="button" className="botao botao--secundario" aria-label={`Próxima parte: ${depois.rotulo}`} onClick={() => ir(depois.id)}>{depois.rotulo} →</button>}
            <button type="button" className="botao botao--principal criacao__nascer" onClick={nascer}>{substitui ? `Nascer e substituir ${substitui}` : 'Nascer'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
