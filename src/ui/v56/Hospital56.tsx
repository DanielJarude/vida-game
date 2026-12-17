/**
 * VIDA 56 · a direção do hospital na tela (manual, seção 9). A FACHADA mostra o que foi feito e o que está acontecendo:
 * um andar a mais para cada ala de leitos, a ala da UTI com a luz acesa, a placa da tomografia, a entrada nova do
 * pronto-socorro, o selo de acreditação (ficam para sempre); a fila na calçada do tamanho da espera, as macas no
 * corredor quando a ocupação passa de 100%, a faixa do mutirão e a luz do plantão extra (só no ano), e a crise
 * enquanto dura (o surto, a greve, a epidemia, a interdição). Nada no desenho é botão: as ações ficam nas listas.
 */
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { paisDaVida } from '../../motor/mundo/vida';
import {
  NOME_TIPO_HOSP56, OBRAS_HOSP56, ORDEM_HOSP56, casoVisivelHosp56, chanceNaEleicaoClinica56, faltaParaHosp56, hosp56De, noHospital56, nomeCargoHosp56,
  palavraCaixaHosp56, palavraFila56, palavraOcupacao56, quemOHospitalAtende56, type CargoHosp56, type Hosp56
} from '../../motor/v56/hospital/hospital56';
import { Escada56 } from './Reitoria56';
import './vida56.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const num = (n: number) => String(n).replace('.', ',');
const palavra = (n: number) => (n >= 70 ? 'alta' : n >= 50 ? 'em ordem' : n >= 32 ? 'fraca' : 'muito baixa');
const NOME_CRISE = { surto: 'SURTO DE INFECÇÃO', greve: 'ENFERMAGEM EM GREVE', epidemia: 'LEITOS DE CAMPANHA', interdicao: 'DESCREDENCIADO' } as const;

export interface Fachada56Props { leitos: number; ocupacao: number; fila: number; obras: Record<string, number>; mutirao: boolean; plantao: boolean; crise?: Hosp56['crise']; ano: number }
/** A fachada do hospital. */
export function Fachada56({ leitos, ocupacao, fila, obras, mutirao, plantao, crise, ano }: Fachada56Props) {
  const andares = Math.max(2, Math.min(6, Math.round(leitos / 45) + 1));
  const gente = Math.max(0, Math.min(14, Math.round(fila * 1.6)));
  const macas = ocupacao > 100 ? Math.min(4, Math.ceil((ocupacao - 100) / 7)) : 0;
  const topo = 104 - andares * 14;
  const partes = [`${andares} andares`, obras.uti ? 'a ala da UTI' : '', obras.tomografo ? 'a placa da tomografia' : '', obras.ps ? 'a entrada nova do pronto-socorro' : '', obras.acreditacao ? 'o selo de acreditação' : '', obras.ala_particular ? 'a ala particular, com outra porta' : '',
    gente === 0 ? 'ninguém esperando na calçada' : `${gente >= 10 ? 'a fila dobrando a calçada' : gente >= 5 ? 'fila na calçada' : 'pouca gente esperando'}`, macas ? 'macas no corredor' : '', mutirao ? 'a faixa do mutirão de cirurgias' : '', plantao ? 'o plantão reforçado' : '', crise ? NOME_CRISE[crise.tipo].toLowerCase() : ''].filter(Boolean);
  const rotulo = `O hospital: ${partes.join(', ')}`;
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-andares56={andares} data-fila56={gente} data-macas56={macas} data-uti56={obras.uti ? 1 : 0} data-tomografo56={obras.tomografo ? 1 : 0} data-ps56={obras.ps ? 1 : 0} data-selo56={obras.acreditacao ? 1 : 0} data-mutirao56={mutirao ? 1 : 0} data-crise56={crise?.tipo ?? ''}>
        <rect width="360" height="108" fill={ano < 1970 ? '#e9e2d2' : '#dbe8f0'} />
        <rect y="108" width="360" height="42" fill="#9a9a9a" />
        <rect y="104" width="360" height="6" fill="#c9c4b8" />
        {/* o prédio */}
        <rect x="110" y={topo} width="140" height={104 - topo} fill={ano < 1970 ? '#efe6d4' : '#f4f6f7'} stroke="#56616b" />
        {Array.from({ length: andares - 1 }, (_, a) => Array.from({ length: 7 }, (_, j) => (
          <rect key={`${a}-${j}`} x={118 + j * 18} y={topo + 5 + a * 14} width="10" height="7" fill={crise?.tipo === 'interdicao' && a % 2 === 0 ? '#555' : (a + j) % 3 === 0 ? '#f6e7a1' : '#bcd3e0'} />
        )))}
        {/* as macas no corredor: aparecem nas janelas do térreo */}
        {Array.from({ length: macas }, (_, k) => <g key={k}><rect x={120 + k * 30} y="93" width="18" height="3" fill="#fff" stroke="#888" /><circle cx={123 + k * 30} cy="91" r="2" fill="#7a5a43" /></g>)}
        <rect x="170" y={topo - 12} width="20" height="12" fill="#fff" stroke="#56616b" />
        <path d={`M180 ${topo - 10} V${topo - 2} M176 ${topo - 6} H184`} stroke="#c62828" strokeWidth="2.5" />
        {/* a UTI */}
        {obras.uti ? <g><rect x="250" y="62" width="62" height="42" fill="#e3ecf1" stroke="#56616b" /><rect x="256" y="68" width="50" height="10" fill="#fff2a8" /><text x="281" y="92" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1565c0">UTI</text></g> : null}
        {obras.ala_particular ? <g><rect x="318" y="76" width="36" height="28" fill="#f3ead7" stroke="#8a6d4b" /><rect x="330" y="88" width="10" height="16" fill="#8a6d4b" /></g> : null}
        {obras.tomografo ? <g><rect x="118" y={topo + (andares - 1) * 14 - 1} width="52" height="9" fill="#1565c0" /><text x="144" y={topo + (andares - 1) * 14 + 6} textAnchor="middle" fontSize="6" fill="#fff">TOMOGRAFIA</text></g> : null}
        {/* o pronto-socorro */}
        <rect x="48" y={obras.ps ? 70 : 82} width="62" height={obras.ps ? 34 : 22} fill={obras.ps ? '#f7f9fa' : '#d9d2c4'} stroke="#56616b" />
        {obras.ps ? <path d="M40 70 H112 V66 H40 Z" fill="#c62828" /> : null}
        <text x="79" y={obras.ps ? 82 : 91} textAnchor="middle" fontSize="6" fontWeight="bold" fill="#c62828">PRONTO-SOCORRO</text>
        <rect x="72" y="92" width="14" height="12" fill={plantao ? '#fff2a8' : '#7f8a92'} stroke="#444" />
        {obras.acreditacao ? <g><circle cx="200" cy="96" r="6" fill="#c9a227" stroke="#8a6d1b" /><path d="M197 96 l2 2 l4 -4" stroke="#fff" strokeWidth="1.5" fill="none" /></g> : null}
        {mutirao ? <g><rect x="118" y={topo + 1} width="124" height="9" fill="#fff" stroke="#2e7d32" /><text x="180" y={topo + 8} textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#2e7d32">MUTIRÃO DE CIRURGIAS</text></g> : null}
        {crise ? <g><rect x="110" y="110" width="140" height="11" fill={crise.tipo === 'greve' ? '#c62828' : '#f9a825'} /><text x="180" y="118" textAnchor="middle" fontSize="7" fontWeight="bold" fill={crise.tipo === 'greve' ? '#fff' : '#222'}>{NOME_CRISE[crise.tipo]}</text></g> : null}
        {crise?.tipo === 'epidemia' ? <path d="M262 132 l14 -14 l14 14 Z M294 132 l14 -14 l14 14 Z" fill="#fff" stroke="#888" /> : null}
        {/* a ambulância e a fila */}
        <g><rect x="6" y="116" width="34" height="14" rx="2" fill="#fff" stroke="#444" /><rect x="8" y="121" width="30" height="3" fill="#c62828" /><circle cx="14" cy="131" r="3.5" fill="#222" /><circle cx="32" cy="131" r="3.5" fill="#222" /></g>
        {Array.from({ length: gente }, (_, k) => { const x = 54 + k * 9; return <g key={k}><circle cx={x} cy="124" r="3" fill={['#5d4b3c', '#7a5a43', '#3d3d3d'][k % 3]} /><rect x={x - 3} y="127" width="6" height="8" rx="2" fill={['#455a64', '#6d4c41', '#1565c0', '#ad1457'][k % 4]} /></g>; })}
      </svg>
      <figcaption>{rotulo}.</figcaption>
    </figure>
  );
}

export function Hospital56({ vida, agir }: { vida: Vida; agir: Agir }) {
  const ramo = noHospital56(vida);
  if (!ramo) return null;
  const ano = anoDe(vida.t);
  const x = hosp56De(vida);
  if (!x) {
    const falta = faltaParaHosp56(vida, 'chefe');
    return (
      <section className="v56 hosp56" aria-label="A direção do hospital">
        <h3>A direção do hospital</h3>
        <p className="v56-nota">Quem trabalha dentro do hospital pode passar a responder por ele: a chefia {ramo === 'enfermagem' ? 'de enfermagem' : 'de um serviço'} é o primeiro degrau. O emprego continua; o cargo soma uma gratificação ao salário.</p>
        <div className="v56-acoes"><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'hospital56', acao: 'entrar' })}>Aceitar a chefia {ramo === 'enfermagem' ? 'de enfermagem' : 'do serviço'}</BotaoAcao></div>
        {falta.length > 0 && <p className="v56-nota">Falta: {falta.join('; ')}.</p>}
      </section>
    );
  }
  const i = ORDEM_HOSP56.indexOf(x.cargo);
  const casos = x.ano === ano ? x.casos.map(id => ({ id, c: casoVisivelHosp56(vida, id) })).filter(c => c.c) : [];
  const degraus: CargoHosp56[] = ramo === 'enfermagem' ? ['chefe', 'geral'] : ORDEM_HOSP56;
  const proximo = degraus[degraus.indexOf(x.cargo) + 1];
  const faltaProx = proximo ? faltaParaHosp56(vida, proximo) : [];
  return (
    <section className="v56 hosp56" aria-label="A direção do hospital por dentro">
      <h3>{cap(nomeCargoHosp56(vida, x.cargo, x.ramo))} · {x.nome}</h3>
      <p className="v56-nota">{cap(NOME_TIPO_HOSP56[x.tipo])}{x.universitario ? ', da universidade' : ''}. {quemOHospitalAtende56(x.tipo, paisDaVida(vida), ano)}</p>
      <ul className="v56-medidas">
        <li><b>Leitos:</b> {x.leitos}, {x.ocupacao}% ocupados ({palavraOcupacao56(x.ocupacao)})</li>
        <li><b>Pronto-socorro:</b> {palavraFila56(x.fila)}</li>
        <li><b>Caixa:</b> {palavraCaixaHosp56(x.caixa)} ({num(x.caixa)} {x.caixa === 1 ? 'mês' : 'meses'} de despesa)</li>
        <li><b>Qualidade:</b> {palavra(x.qualidade)}</li>
        <li><b>Moral da equipe:</b> {palavra(x.moral)}</li>
        <li><b>Corpo clínico com você:</b> {palavra(x.corpo)}</li>
        <li><b>Confiança de {x.quemMantem}:</b> {palavra(x.mantenedora)}</li>
      </ul>
      <div className="v56-desenhos">
        <Fachada56 leitos={x.leitos} ocupacao={x.ocupacao} fila={x.fila} obras={x.obras} mutirao={x.doAno.mutirao === ano} plantao={x.doAno.plantonistas === ano} crise={x.crise && ano <= x.crise.ate ? x.crise : undefined} ano={ano} />
        <Escada56 nomes={degraus.map(c => nomeCargoHosp56(vida, c, x.ramo))} atual={degraus.indexOf(x.cargo)} />
      </div>

      {casos.length > 0 && <h4>O que chegou à sua mesa em {ano}</h4>}
      {casos.map(({ id, c }) => (
        <article key={id} className="v56-caso" data-caso56={id}>
          <h5>{c!.titulo}</h5>
          <p>{c!.texto}</p>
          <ul>{c!.opcoes.map(o => <li key={o.id}><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'hospital56', acao: 'caso', id, escolha: o.id })}>{o.nome}</BotaoAcao><small>{o.sobre}</small></li>)}</ul>
        </article>
      ))}

      <h4>O que você pode fazer pelo hospital</h4>
      <ul className="v56-lista">
        {OBRAS_HOSP56.filter(ob => ob.desde === undefined || ano >= ob.desde).map(ob => {
          const feito = ob.dura === 'ano' ? x.doAno[ob.id] === ano : ob.id === 'leitos' ? !!x.obras.leitos2 : !!x.obras[ob.id];
          const cedo = ORDEM_HOSP56.indexOf(ob.de) > i;
          return (
            <li key={ob.id}>
              <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'hospital56', acao: 'obra', id: ob.id })}>{ob.nome}{feito ? (ob.dura === 'ano' ? ' (feito este ano)' : ` (feito em ${x.obras[ob.id]})`) : ''}</BotaoAcao>
              <small>{ob.sobre} Custa {num(ob.custo)} {ob.custo === 1 ? 'mês' : 'meses'} do caixa. No desenho: {ob.desenho}{ob.dura === 'fica' ? ', para sempre' : ''}.{cedo ? ` Decisão do ${nomeCargoHosp56(vida, ob.de)} em diante.` : ''}</small>
            </li>
          );
        })}
      </ul>

      <h4>A escada</h4>
      <ul className="v56-lista">
        {proximo && (
          <li>
            <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'hospital56', acao: 'subir', id: proximo })}>{proximo === 'clinico' ? 'Candidatar-se a diretor clínico' : `Aceitar o cargo de ${nomeCargoHosp56(vida, proximo)}`}</BotaoAcao>
            <small>{faltaProx.length ? `Falta: ${faltaProx.join('; ')}.` : proximo === 'clinico' ? `Os médicos votam em urna, voto secreto. Chance de agora: ${chanceNaEleicaoClinica56(x)}%. Uma eleição por ano.` : proximo === 'tecnico' ? `Quem nomeia é ${x.quemMantem}. O diretor técnico responde pelo hospital perante o conselho de medicina.` : `Quem nomeia é ${x.quemMantem}. O hospital inteiro passa a ser seu.`}</small>
          </li>
        )}
        <li><BotaoAcao vida={vida} agir={agir} acao={P({ o: 'hospital56', acao: 'renunciar' })}>Deixar o cargo</BotaoAcao><small>Você volta só ao trabalho de {ramo === 'medicina' ? 'médico' : 'enfermagem'}; a gratificação sai do salário.</small></li>
      </ul>
      {x.livro.length > 0 && (
        <details className="v56-livro"><summary>O que passou pela direção</summary><ul>{x.livro.slice(0, 14).map((l, k) => <li key={k}><b>{l.ano}</b> · {l.texto}</li>)}</ul></details>
      )}
    </section>
  );
}
