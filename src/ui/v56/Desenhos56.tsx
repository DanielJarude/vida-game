/**
 * VIDA 56 · fase 5, o desenho que muda: as seis áreas que a auditoria da 54 deixou com decisões que só mexiam em número
 * e texto. Cada desenho lê o estado que a decisão altera; nenhum guarda estado próprio, nenhum é botão (as decisões
 * ficam nos botões de sempre, ao lado).
 *
 *   Prancheta56      o técnico (v43): os onze no campo pelo desenho tático, a braçadeira, quem foi escalado à mão, o
 *                    garoto da base, os barrados no banco.
 *   Arquibancada56   o técnico e a torcida: as faixas, os braços para cima ou os polegares para baixo.
 *   Estacao56        os e-sports (v25): o foco de treino na tela, a camisa da equipe, os troféus, a rotina de treino.
 *   Quadro56         o ofício (v16): um cartão por caso, turma, obra ou pauta do ano, na coluna do estado dele.
 *   Carteira56       os estudos: a dedicação, o desempenho e o que você fez neste ano letivo.
 *   Rua56            o submundo: as viaturas (o calor), as janelas acesas (a exposição), a equipe na esquina ou presa,
 *                    as dívidas na porta, o nome no muro.
 *   Planta56         as empresas (v12.9): as unidades, as linhas à venda e em desenvolvimento, a diretoria nas janelas,
 *                    o preço na placa, a dívida, o caixa.
 */
import './vida56.css';

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const junta = (xs: (string | false | undefined)[]) => xs.filter(Boolean).join('; ');

/* ================================================================== o técnico */

export interface NoCampo56 { id: string; nome: string; posicao: 'goleiro' | 'defesa' | 'meio' | 'ataque'; capitao?: boolean; escalado?: boolean; garoto?: boolean }
export interface Prancheta56Props { desenho: string; onze: NoCampo56[]; barrados: string[]; banco: number }

export function Prancheta56({ desenho, onze, barrados, banco }: Prancheta56Props) {
  const linha = (pos: NoCampo56['posicao']) => onze.filter(a => a.posicao === pos);
  const X: Record<NoCampo56['posicao'], number> = { goleiro: 28, defesa: 92, meio: 170, ataque: 248 };
  const pontos = (['goleiro', 'defesa', 'meio', 'ataque'] as const).flatMap(pos => {
    const l = linha(pos);
    return l.map((a, k) => ({ a, x: X[pos], y: 16 + ((k + 1) * 148) / (l.length + 1) }));
  });
  const capitao = onze.find(a => a.capitao);
  const amao = onze.filter(a => a.escalado).length;
  const garotos = onze.filter(a => a.garoto).length;
  const rotulo = junta([
    `o time no ${desenho}`,
    capitao ? `a braçadeira com ${capitao.nome}` : 'ninguém com a braçadeira',
    amao > 0 && `${amao} ${amao === 1 ? 'escalado' : 'escalados'} por você (contorno amarelo)`,
    garotos > 0 && `${garotos} ${garotos === 1 ? 'garoto' : 'garotos'} da base entre os onze (ponto menor)`,
    barrados.length > 0 ? `${barrados.length} ${barrados.length === 1 ? 'barrado' : 'barrados'} no banco, riscados: ${barrados.join(', ')}` : `${banco} no banco`
  ]);
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 180" role="img" aria-label={rotulo} data-prancheta56={desenho} data-capitao56={capitao?.id ?? ''} data-escalados56={amao} data-barrados56={barrados.length} data-garotos56={garotos}>
        <rect width="300" height="180" fill="#2e7d32" />
        <rect x="6" y="6" width="288" height="168" fill="none" stroke="#fff" strokeWidth="1.5" />
        <path d="M150 6 V174" stroke="#fff" strokeWidth="1.2" /><circle cx="150" cy="90" r="20" fill="none" stroke="#fff" strokeWidth="1.2" />
        <rect x="6" y="52" width="34" height="76" fill="none" stroke="#fff" strokeWidth="1.2" /><rect x="260" y="52" width="34" height="76" fill="none" stroke="#fff" strokeWidth="1.2" />
        {pontos.map(({ a, x, y }) => (
          <g key={a.id}>
            <circle cx={x} cy={y} r={a.garoto ? 6 : 8} fill={a.posicao === 'goleiro' ? '#fdd835' : '#fff'} stroke={a.escalado ? '#ffb300' : '#1b5e20'} strokeWidth={a.escalado ? 3 : 1.2} />
            {a.capitao && <rect x={x + 6} y={y - 3} width="7" height="5" fill="#c62828" stroke="#fff" strokeWidth="0.6" />}
            <text x={x} y={y + 18} textAnchor="middle" fontSize="6.5" fill="#fff">{a.nome.split(' ')[0].slice(0, 9)}</text>
          </g>
        ))}
        {/* o banco */}
        <rect x="300" width="60" height="180" fill="#37474f" />
        <text x="330" y="14" textAnchor="middle" fontSize="7" fill="#cfd8dc">banco</text>
        {Array.from({ length: Math.min(8, banco) }, (_, k) => <circle key={k} cx={318 + (k % 2) * 24} cy={30 + Math.floor(k / 2) * 20} r="6" fill="#90a4ae" />)}
        {barrados.slice(0, 4).map((n, k) => (
          <g key={n + k}>
            <circle cx="318" cy={118 + k * 16} r="6" fill="#b0bec5" /><path d={`M313 ${113 + k * 16} l10 10 M323 ${113 + k * 16} l-10 10`} stroke="#c62828" strokeWidth="2" />
            <text x="328" y={121 + k * 16} fontSize="6" fill="#ffcdd2">{n.split(' ')[0].slice(0, 7)}</text>
          </g>
        ))}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

export function Arquibancada56({ status, gritos, vaias }: { status: 'fica' | 'aprovado' | 'paciente' | 'desconfiada' | 'burro'; gritos: number; vaias: number }) {
  const faixa = status === 'fica' ? 'FICA, PROFESSOR!' : status === 'burro' ? 'FORA!' : status === 'aprovado' ? 'VAMOS!' : '';
  const cor = status === 'fica' || status === 'aprovado' ? '#2e7d32' : status === 'burro' ? '#b03a2e' : '#757575';
  const rotulo = junta([
    status === 'fica' ? 'a arquibancada de braços para cima, com a faixa pedindo que você fique' : status === 'aprovado' ? 'a arquibancada de pé, com faixa de apoio' : status === 'paciente' ? 'a arquibancada sentada, sem faixa' : status === 'desconfiada' ? 'a arquibancada de braços cruzados' : 'a arquibancada com os polegares para baixo e a faixa pedindo a sua saída',
    `${gritos} ${gritos === 1 ? 'jogo' : 'jogos'} com o seu nome gritado`, `${vaias} com vaia`
  ]);
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 120" role="img" aria-label={rotulo} data-arquibancada56={status} data-gritos56={gritos} data-vaias56={vaias}>
        <rect width="360" height="120" fill="#eceff1" />
        {[0, 1, 2].map(f => <rect key={f} x="0" y={44 + f * 24} width="360" height="24" fill={f % 2 ? '#b0bec5' : '#cfd8dc'} />)}
        {Array.from({ length: 36 }, (_, k) => {
          const f = k % 3, x = 14 + Math.floor(k / 3) * 30 + f * 5, y = 52 + f * 24;
          return (
            <g key={k} stroke={cor} strokeWidth="1.6" fill="none">
              <circle cx={x} cy={y} r="4" fill={cor} stroke="none" />
              <path d={`M${x} ${y + 4} v8`} />
              {status === 'fica' && <path d={`M${x} ${y + 6} l-5 -9 M${x} ${y + 6} l5 -9`} />}
              {status === 'aprovado' && <path d={`M${x} ${y + 6} l-5 -5 M${x} ${y + 6} l5 -5`} />}
              {status === 'paciente' && <path d={`M${x} ${y + 6} l-4 4 M${x} ${y + 6} l4 4`} />}
              {status === 'desconfiada' && <path d={`M${x - 4} ${y + 8} h8`} />}
              {status === 'burro' && <path d={`M${x} ${y + 6} l-5 6 M${x} ${y + 6} l5 6`} />}
            </g>
          );
        })}
        {faixa && <g><rect x="90" y="10" width="180" height="24" fill="#fff" stroke={cor} strokeWidth="2" /><text x="180" y="27" textAnchor="middle" fontSize="13" fontWeight="700" fill={cor}>{faixa}</text></g>}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/* ================================================================== os e-sports */

export interface Estacao56Props { foco?: 'mecanica' | 'estrategia' | 'equipe' | 'mental' | 'descanso'; equipe?: string; titular?: boolean; profissional: boolean; titulos: number; intensidade: number; encerrada: boolean }
const FOCO56: Record<NonNullable<Estacao56Props['foco']>, string> = { mecanica: 'o alvo de treino de mira na tela', estrategia: 'a gravação de uma partida na tela, com anotações', equipe: 'a chamada com a equipe na tela', mental: 'a tela apagada e o caderno do psicólogo aberto', descanso: 'a tela apagada e a cadeira vazia' };

export function Estacao56({ foco, equipe, titular, profissional, titulos, intensidade, encerrada }: Estacao56Props) {
  const t = Math.max(0, Math.min(6, titulos));
  const apagada = encerrada || foco === 'mental' || foco === 'descanso';
  const rotulo = encerrada ? `a estação desligada, com ${t} ${t === 1 ? 'troféu' : 'troféus'} na prateleira` : junta([
    foco ? FOCO56[foco] : 'a tela no menu, sem foco de treino escolhido',
    equipe ? `a camisa de ${equipe} na cadeira${titular === false ? ', com o R de reserva' : ''}` : 'cadeira sem camisa de equipe',
    profissional && 'o crachá de profissional pendurado',
    t ? `${t} ${t === 1 ? 'troféu' : 'troféus'} na prateleira` : 'a prateleira vazia',
    intensidade >= 3 ? 'três latas de energético: treino o dia inteiro' : intensidade === 2 ? 'duas latas: treino todo dia' : intensidade === 1 ? 'uma lata: umas horas de treino' : 'poeira no teclado: sem treino'
  ]);
  const sentado = !encerrada && foco !== 'descanso';
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-estacao56={encerrada ? 'encerrada' : foco ?? 'sem'} data-equipe56={equipe ? (titular === false ? 'reserva' : 'titular') : ''} data-trofeus56={t} data-treino56={intensidade} data-pro56={profissional ? '1' : ''}>
        <rect width="360" height="150" fill="#1c2331" />
        <rect y="118" width="360" height="32" fill="#263238" />
        {/* a prateleira dos troféus */}
        <rect x="236" y="42" width="108" height="3" fill="#8d6e63" />
        {Array.from({ length: t }, (_, k) => <path key={k} d={`M${244 + k * 17} 42 h10 v-3 h-3 v-4 q6 -1 6 -10 h-16 q0 9 6 10 v4 h-3 Z`} fill="#c9a227" stroke="#8a6d1b" strokeWidth="0.6" />)}
        {/* a mesa e a tela */}
        <rect x="60" y="100" width="190" height="6" fill="#455a64" /><path d="M70 106 v14 M240 106 v14" stroke="#37474f" strokeWidth="3" />
        <rect x="96" y="40" width="118" height="54" rx="3" fill="#0d1117" stroke="#546e7a" strokeWidth="2" /><rect x="150" y="94" width="10" height="6" fill="#546e7a" />
        {!apagada && <rect x="100" y="44" width="110" height="46" fill="#102a43" />}
        {!apagada && foco === 'mecanica' && <g fill="none" stroke="#ef5350" strokeWidth="1.5"><circle cx="155" cy="67" r="14" /><circle cx="155" cy="67" r="7" /><path d="M155 49 v36 M137 67 h36" /></g>}
        {!apagada && foco === 'estrategia' && <g><rect x="106" y="50" width="60" height="34" fill="#1e88e5" opacity="0.5" /><path d="M112 78 l14 -12 l12 6 l20 -16" stroke="#fdd835" strokeWidth="1.5" fill="none" /><path d="M172 52 h32 M172 60 h32 M172 68 h24" stroke="#90a4ae" /></g>}
        {!apagada && foco === 'equipe' && [0, 1, 2, 3].map(k => <g key={k}><rect x={104 + (k % 2) * 54} y={47 + Math.floor(k / 2) * 21} width="48" height="18" fill="#1e3a5f" stroke="#64b5f6" strokeWidth="0.8" /><circle cx={128 + (k % 2) * 54} cy={54 + Math.floor(k / 2) * 21} r="4" fill="#90caf9" /></g>)}
        {!apagada && !foco && <g><path d="M120 56 h70 M120 66 h70 M120 76 h70" stroke="#546e7a" strokeWidth="3" /></g>}
        {foco === 'mental' && !encerrada && <g><rect x="170" y="92" width="26" height="8" fill="#fff8e1" stroke="#8d6e63" /><path d="M183 92 v8" stroke="#8d6e63" /></g>}
        {intensidade === 0 && !encerrada && <path d="M112 99 h70" stroke="#9e9e9e" strokeWidth="2" strokeDasharray="1 3" />}
        {Array.from({ length: encerrada ? 0 : Math.max(0, Math.min(3, intensidade)) }, (_, k) => <rect key={k} x={222 + k * 9} y="88" width="6" height="12" rx="1" fill="#43a047" stroke="#1b5e20" strokeWidth="0.6" />)}
        {/* a cadeira, a camisa e você */}
        <rect x="18" y="62" width="30" height="46" rx="5" fill="#37474f" /><path d="M33 108 v12 M22 122 h22" stroke="#546e7a" strokeWidth="3" />
        {equipe && <g><path d="M22 66 h22 l5 7 l-5 4 v22 h-22 v-22 l-5 -4 Z" fill="#6a1b9a" stroke="#ce93d8" strokeWidth="0.8" />{titular === false && <text x="33" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">R</text>}</g>}
        {sentado && <g><circle cx="74" cy="66" r="8" fill="#8d6e63" /><rect x="65" y="74" width="18" height="26" rx="5" fill="#455a64" /><path d="M64 60 q10 -12 20 0" stroke="#e53935" strokeWidth="3" fill="none" /></g>}
        {profissional && !encerrada && <g><path d="M300 60 v14" stroke="#90a4ae" /><rect x="292" y="74" width="16" height="22" rx="2" fill="#fff" stroke="#1565c0" /><circle cx="300" cy="82" r="3" fill="#1565c0" /><path d="M295 90 h10" stroke="#1565c0" /></g>}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/* ================================================================== o ofício (v16) */

export interface Cartao56 { id: string; estado: 'aberto' | 'aceito' | 'andamento' | 'resolvido' | 'recusado'; bom?: boolean; preparo?: boolean; recurso?: boolean; escolha?: string }
const COLUNAS56: { id: string; nome: string }[] = [{ id: 'aberto', nome: 'a decidir' }, { id: 'andamento', nome: 'em andamento' }, { id: 'bem', nome: 'deu certo' }, { id: 'mal', nome: 'deu errado' }, { id: 'recusado', nome: 'recusado' }];
const colunaDe56 = (c: Cartao56) => (c.estado === 'aberto' ? 'aberto' : c.estado === 'aceito' || c.estado === 'andamento' ? 'andamento' : c.estado === 'recusado' ? 'recusado' : c.bom === false ? 'mal' : 'bem');

export function Quadro56({ cartoes, plano, feitosBons, feitosMaus }: { cartoes: Cartao56[]; plano?: string; feitosBons: number; feitosMaus: number }) {
  const por = (id: string) => cartoes.filter(c => colunaDe56(c) === id);
  const preparados = cartoes.filter(c => c.preparo).length;
  const recursos = cartoes.filter(c => c.recurso).length;
  const rotulo = junta([
    cartoes.length ? COLUNAS56.map(c => ({ c, n: por(c.id).length })).filter(x => x.n).map(x => `${x.n} ${x.c.nome}`).join(', ') : 'o quadro do ano vazio',
    preparados > 0 && `${preparados} com o clipe de preparado a fundo`,
    recursos > 0 && `${recursos} com a seta do recurso`,
    plano ? `na placa, o combinado do ano: ${plano}` : 'a placa do ano em branco',
    `na estante, ${feitosBons} ${feitosBons === 1 ? 'pasta verde' : 'pastas verdes'} (o que deu certo na carreira) e ${feitosMaus} ${feitosMaus === 1 ? 'vermelha' : 'vermelhas'}`
  ]);
  const cor: Record<string, string> = { aberto: '#fff59d', andamento: '#90caf9', bem: '#a5d6a7', mal: '#ef9a9a', recusado: '#e0e0e0' };
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-quadro56={cartoes.length} data-abertos56={por('aberto').length} data-andamento56={por('andamento').length} data-bem56={por('bem').length} data-mal56={por('mal').length} data-recusados56={por('recusado').length} data-preparo56={preparados} data-plano56={plano ?? ''}>
        <rect width="360" height="150" fill="#efebe9" />
        <rect x="8" y="8" width="268" height="112" fill="#fff" stroke="#8d6e63" strokeWidth="2" />
        {COLUNAS56.map((c, k) => (
          <g key={c.id}>
            {k > 0 && <path d={`M${8 + k * 53.6} 8 V120`} stroke="#d7ccc8" />}
            <text x={8 + k * 53.6 + 26.8} y="19" textAnchor="middle" fontSize="6" fill="#5d4037">{c.nome}</text>
            {por(c.id).slice(0, 8).map((x, n) => {
              const cx = 12 + k * 53.6 + (n % 2) * 24, cy = 24 + Math.floor(n / 2) * 23;
              return (
                <g key={x.id}>
                  <rect x={cx} y={cy} width="21" height="19" fill={cor[c.id]} stroke="#8d6e63" strokeWidth="0.6" />
                  <path d={`M${cx + 3} ${cy + 6} h15 M${cx + 3} ${cy + 10} h11`} stroke="#8d6e63" strokeWidth="0.7" />
                  {x.preparo && <path d={`M${cx + 15} ${cy - 2} v7 q0 2 2 2 q2 0 2 -2 v-6`} stroke="#455a64" strokeWidth="1.2" fill="none" />}
                  {x.recurso && <path d={`M${cx + 4} ${cy + 16} h10 l-3 -3 M${cx + 14} ${cy + 16} l-3 3`} stroke="#6a1b9a" strokeWidth="1.2" fill="none" />}
                </g>
              );
            })}
          </g>
        ))}
        {/* a placa do ano */}
        <rect x="8" y="126" width="268" height="18" fill={plano ? '#fff8e1' : '#fafafa'} stroke="#bcaaa4" />
        <text x="142" y="138" textAnchor="middle" fontSize="7" fill="#5d4037">{plano ? `este ano: ${plano}`.slice(0, 62) : 'este ano: (ainda sem combinado)'}</text>
        {/* a estante da carreira */}
        <rect x="286" y="8" width="66" height="136" fill="#d7ccc8" stroke="#8d6e63" />
        {[0, 1, 2].map(k => <path key={k} d={`M286 ${52 + k * 44} h66`} stroke="#8d6e63" strokeWidth="2" />)}
        {Array.from({ length: Math.min(18, feitosBons) }, (_, k) => <rect key={`b${k}`} x={290 + (k % 9) * 6.6} y={k < 9 ? 22 : 66} width="5" height="29" fill="#43a047" />)}
        {Array.from({ length: Math.min(9, feitosMaus) }, (_, k) => <rect key={`m${k}`} x={290 + k * 6.6} y="110" width="5" height="29" fill="#e53935" />)}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/* ================================================================== os estudos */

export type FeitoLetivo56 = 'estudar' | 'professor' | 'festa' | 'matar' | 'colar' | 'grupo' | 'projeto' | 'congresso' | 'bolsa_atleta';
const LETIVO56: Record<FeitoLetivo56, string> = {
  estudar: 'o livro aberto e marcado (estudou de verdade para as provas)', professor: 'o professor ao lado da carteira (pediu ajuda)', festa: 'as bandeirinhas da festa',
  matar: 'a falta marcada em vermelho no diário (matou aula)', colar: 'o papelzinho dobrado debaixo da carteira (colou)', grupo: 'duas carteiras encostadas na sua (o trabalho em grupo)',
  projeto: 'o frasco do laboratório (o projeto com o professor)', congresso: 'o crachá do congresso', bolsa_atleta: 'o uniforme da faculdade (a bolsa de atleta)'
};

export function Carteira56({ postura, desempenho, feitos, faculdade }: { postura: 'dedicada' | 'normal' | 'relaxada'; desempenho: number; feitos: FeitoLetivo56[]; faculdade: boolean }) {
  const livros = postura === 'dedicada' ? 5 : postura === 'normal' ? 3 : 1;
  const nota = desempenho >= 80 ? 'A' : desempenho >= 62 ? 'B' : desempenho >= 45 ? 'C' : 'D';
  const tem = (f: FeitoLetivo56) => feitos.includes(f);
  const rotulo = junta([
    `${faculdade ? 'a sua mesa na faculdade' : 'a sua carteira na escola'}, com ${livros} ${livros === 1 ? 'livro' : 'livros'} empilhados (${postura === 'dedicada' ? 'você estuda além do pedido' : postura === 'normal' ? 'o dever de sempre' : 'o mínimo'})`,
    `a última prova com ${nota}`,
    ...feitos.map(f => LETIVO56[f]),
    feitos.length === 0 && 'nada marcado neste ano letivo'
  ]);
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-carteira56={postura} data-nota56={nota} data-letivo56={feitos.join(' ')}>
        <rect width="360" height="112" fill="#fdf6e3" /><rect y="112" width="360" height="38" fill="#d7c9a8" />
        {/* a lousa e o diário */}
        <rect x="14" y="14" width="120" height="50" fill="#2e4a3a" stroke="#5d4037" strokeWidth="2" /><path d="M24 30 h60 M24 42 h84" stroke="#e8f5e9" strokeWidth="1.2" />
        <rect x="286" y="16" width="56" height="44" fill="#fff" stroke="#8d6e63" /><text x="314" y="25" textAnchor="middle" fontSize="5.5" fill="#5d4037">DIÁRIO</text>
        {[0, 1, 2, 3].map(k => <path key={k} d={`M291 ${32 + k * 7} h46`} stroke="#d7ccc8" />)}
        {tem('matar') && <g><text x="314" y="49" textAnchor="middle" fontSize="8" fontWeight="700" fill="#c62828">FALTA</text></g>}
        {tem('festa') && <g>{[0, 1, 2, 3, 4, 5, 6].map(k => <path key={k} d={`M${146 + k * 19} 6 l6 12 l6 -12 Z`} fill={['#e53935', '#fdd835', '#1e88e5', '#43a047'][k % 4]} />)}<path d="M140 6 H282" stroke="#5d4037" /></g>}
        {/* a sua carteira */}
        <rect x="150" y="88" width="78" height="6" fill="#a1887f" /><path d="M156 94 v24 M222 94 v24" stroke="#6d4c41" strokeWidth="3" />
        <circle cx="189" cy="62" r="8" fill="#8d6e63" /><rect x="180" y="70" width="18" height="18" rx="4" fill={tem('bolsa_atleta') ? '#1565c0' : '#546e7a'} />
        {tem('bolsa_atleta') && <text x="189" y="83" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">10</text>}
        {Array.from({ length: livros }, (_, k) => <rect key={k} x={154 + (k % 2) * 2} y={83 - k * 5} width="22" height="4.4" fill={['#c62828', '#1565c0', '#2e7d32', '#ef6c00', '#6a1b9a'][k]} />)}
        {tem('estudar') && <g><path d="M202 86 q8 -5 12 0 q4 -5 12 0 v-8 q-8 -5 -12 0 q-4 -5 -12 0 Z" fill="#fff" stroke="#5d4037" /><path d="M208 80 h4" stroke="#fdd835" strokeWidth="2" /></g>}
        {/* a prova com a nota */}
        <rect x="236" y="70" width="24" height="30" fill="#fff" stroke="#8d6e63" transform="rotate(8 248 85)" />
        <text x="249" y="92" textAnchor="middle" fontSize="15" fontWeight="700" fill={nota === 'A' || nota === 'B' ? '#2e7d32' : nota === 'C' ? '#ef6c00' : '#c62828'}>{nota}</text>
        {tem('colar') && <rect x="182" y="97" width="9" height="6" fill="#fff" stroke="#c62828" />}
        {tem('professor') && <g><circle cx="120" cy="76" r="8" fill="#5d4037" /><rect x="111" y="84" width="18" height="30" rx="4" fill="#00695c" /><path d="M129 92 l16 -4" stroke="#00695c" strokeWidth="3" /></g>}
        {tem('grupo') && [0, 1].map(k => <g key={k}><rect x={74 - k * 54} y="96" width="36" height="5" fill="#bcaaa4" /><circle cx={92 - k * 54} cy="82" r="6" fill="#6d4c41" /><rect x={85 - k * 54} y="88" width="14" height="9" rx="3" fill="#78909c" /></g>)}
        {tem('projeto') && <g><path d="M276 92 v-12 h8 v12 l8 14 h-24 Z" fill="#e1f5fe" stroke="#0277bd" /><path d="M271 102 h18" stroke="#4fc3f7" strokeWidth="3" /></g>}
        {tem('congresso') && <g><path d="M320 74 v10" stroke="#90a4ae" /><rect x="310" y="84" width="20" height="24" rx="2" fill="#fff" stroke="#ef6c00" /><path d="M314 92 h12 M314 98 h12" stroke="#ef6c00" /></g>}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/* ================================================================== o submundo */

export interface Rua56Props { calor: number; medo: number; exposicao: number; rep: number; soltos: number; presos: number; dividas: number; investigado: boolean; preso: boolean }

export function Rua56({ calor, medo, exposicao, rep, soltos, presos, dividas, investigado, preso }: Rua56Props) {
  const viaturas = calor >= 75 ? 3 : calor >= 50 ? 2 : calor >= 25 ? 1 : 0;
  const janelas = Math.max(0, Math.min(8, Math.round(exposicao / 12.5)));
  const muro = rep >= 70 ? 3 : rep >= 40 ? 2 : rep >= 15 ? 1 : 0;
  const fechada = medo >= 55;
  const rotulo = preso ? `a rua vista de dentro da cela: grades; lá fora, ${soltos} da equipe na esquina e ${dividas} ${dividas === 1 ? 'cobrança' : 'cobranças'} na porta` : junta([
    viaturas === 0 ? 'a rua sem viatura (ninguém de olho)' : `${viaturas} ${viaturas === 1 ? 'viatura' : 'viaturas'} na rua (o calor)`,
    investigado && 'um carro descaracterizado parado na esquina (há investigação)',
    `${janelas} de 8 janelas acesas (quem sabe de você)`,
    muro === 0 ? 'o muro sem o seu nome' : `o seu nome no muro, ${muro === 3 ? 'em letras grandes' : muro === 2 ? 'visível' : 'pequeno'}`,
    soltos + presos > 0 ? `${soltos} da equipe na esquina${presos ? ` e ${presos} atrás das grades` : ''}` : 'ninguém na esquina: você trabalha só',
    dividas > 0 && `${dividas} ${dividas === 1 ? 'cobrança pregada' : 'cobranças pregadas'} na sua porta`,
    fechada ? 'a sua cortina fechada, com uma fresta (o medo)' : 'a sua janela aberta'
  ]);
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-rua56={preso ? 'cela' : 'rua'} data-viaturas56={viaturas} data-janelas56={janelas} data-muro56={muro} data-soltos56={soltos} data-presos56={presos} data-dividas56={dividas} data-cortina56={fechada ? 'fechada' : 'aberta'} data-investigado56={investigado ? '1' : ''}>
        <rect width="360" height="150" fill="#141a26" />
        <circle cx="330" cy="22" r="10" fill="#eceff1" opacity="0.85" />
        {/* o prédio da frente: as janelas de quem sabe */}
        <rect x="150" y="18" width="110" height="88" fill="#263238" />
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={160 + (k % 4) * 25} y={28 + Math.floor(k / 4) * 34} width="15" height="20" fill={k < janelas ? '#ffd54f' : '#1c2331'} stroke="#37474f" />)}
        {/* a sua casa, a porta e a janela */}
        <rect x="14" y="40" width="92" height="66" fill="#37474f" />
        <rect x="24" y="52" width="30" height="26" fill={fechada ? '#4e342e' : '#ffcc80'} stroke="#212121" />
        {fechada && <path d="M39 52 v26" stroke="#ffcc80" strokeWidth="1.5" />}
        <rect x="70" y="62" width="24" height="44" fill="#5d4037" stroke="#212121" /><circle cx="90" cy="86" r="1.5" fill="#ffd54f" />
        {Array.from({ length: Math.min(4, dividas) }, (_, k) => <rect key={k} x={73 + (k % 2) * 10} y={66 + Math.floor(k / 2) * 12} width="8" height="9" fill="#fff" stroke="#c62828" strokeWidth="1" />)}
        {/* o muro e o nome */}
        <rect x="268" y="58" width="92" height="48" fill="#455a64" />
        {muro > 0 && <path d={muro === 3 ? 'M276 96 l10 -30 l8 30 l8 -30 l8 30 l10 -30 l8 30 l10 -30 l8 30' : muro === 2 ? 'M286 94 l8 -20 l6 20 l6 -20 l6 20 l8 -20 l6 20' : 'M300 92 l5 -10 l4 10 l4 -10 l4 10'} stroke="#ef5350" strokeWidth={muro === 3 ? 3 : 2} fill="none" />}
        {/* a rua */}
        <rect y="106" width="360" height="44" fill="#1c1c1c" /><path d="M0 128 H360" stroke="#fdd835" strokeWidth="1.5" strokeDasharray="14 10" />
        {Array.from({ length: viaturas }, (_, k) => (
          <g key={k} transform={`translate(${150 + k * 66} 110)`}>
            <rect x="0" y="6" width="44" height="12" rx="3" fill="#eceff1" /><rect x="9" y="0" width="24" height="8" rx="2" fill="#90a4ae" /><rect x="17" y="-4" width="5" height="4" fill="#e53935" /><rect x="22" y="-4" width="5" height="4" fill="#1e88e5" />
            <circle cx="10" cy="19" r="4" fill="#212121" /><circle cx="34" cy="19" r="4" fill="#212121" />
          </g>
        ))}
        {investigado && <g transform="translate(96 132)"><rect x="0" y="4" width="40" height="10" rx="3" fill="#424242" /><rect x="8" y="-2" width="22" height="7" rx="2" fill="#616161" /><circle cx="9" cy="15" r="3.5" fill="#000" /><circle cx="31" cy="15" r="3.5" fill="#000" /></g>}
        {/* a equipe */}
        {Array.from({ length: Math.min(5, soltos) }, (_, k) => <g key={k}><circle cx={118 + k * 7} cy={84 + (k % 2) * 3} r="4" fill="#b0bec5" /><rect x={114.5 + k * 7} y={88 + (k % 2) * 3} width="7" height="16" rx="2" fill="#607d8b" /></g>)}
        {presos > 0 && (
          <g>
            <rect x="268" y="14" width="80" height="36" fill="#0d1117" stroke="#78909c" />
            {Array.from({ length: Math.min(4, presos) }, (_, k) => <g key={k}><circle cx={280 + k * 18} cy="28" r="4" fill="#b0bec5" /><rect x={276.5 + k * 18} y="32" width="7" height="14" rx="2" fill="#ef6c00" /></g>)}
            {Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${272 + k * 9} 14 v36`} stroke="#90a4ae" strokeWidth="1.5" />)}
          </g>
        )}
        {preso && Array.from({ length: 13 }, (_, k) => <path key={k} d={`M${12 + k * 28} 0 V150`} stroke="#90a4ae" strokeWidth="4" />)}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}

/* ================================================================== as empresas */

export interface Planta56Props {
  unidades: number; nomeUnidade: string; ativos: number; emDesenvolvimento: number; qualidade: number; preco: 'popular' | 'medio' | 'alto';
  diretoria: string[]; gestao: 'propria' | 'contratada'; delegado: boolean; divida: boolean; caixa: number; estado: 'abrindo' | 'operando' | 'em_crise' | 'interditada' | 'encerrada'; obras: number;
}

export function Planta56(p: Planta56Props) {
  const un = Math.max(1, Math.min(6, p.unidades));
  const estrelas = p.qualidade >= 80 ? 3 : p.qualidade >= 60 ? 2 : p.qualidade >= 40 ? 1 : 0;
  const placa = p.preco === 'popular' ? '$' : p.preco === 'medio' ? '$$' : '$$$';
  const fechada = p.estado === 'encerrada' || p.estado === 'interditada';
  const rotulo = junta([
    `${p.unidades} ${p.unidades === 1 ? p.nomeUnidade : `${p.nomeUnidade}s`}${p.unidades > 6 ? ' (desenhadas seis)' : ''}`,
    p.obras > 0 && `${p.obras} em obra, com andaime`,
    p.ativos ? `${p.ativos} ${p.ativos === 1 ? 'linha à venda (caixa cheia)' : 'linhas à venda (caixas cheias)'}` : 'nenhuma linha à venda',
    p.emDesenvolvimento > 0 && `${p.emDesenvolvimento} em desenvolvimento (caixa pontilhada)`,
    `qualidade: ${estrelas} de 3 estrelas`, `preço na placa: ${placa}`,
    p.gestao === 'contratada' ? 'a sua cadeira vazia: a gestão é contratada' : p.delegado ? 'você na sala, com o dia a dia delegado' : 'você na sala da direção',
    p.diretoria.length ? `na diretoria: ${p.diretoria.join(', ')}` : 'sem diretores',
    p.divida && 'o peso da dívida pendurado', p.caixa < 0 ? 'o cofre no vermelho' : 'o cofre com dinheiro',
    p.estado === 'em_crise' ? 'a luz vermelha de crise acesa' : p.estado === 'interditada' ? 'a faixa de interdição na porta' : p.estado === 'encerrada' ? 'as portas fechadas com tábuas' : p.estado === 'abrindo' ? 'a faixa de inauguração' : ''
  ]);
  return (
    <figure className="v56-fig v56-fig--larga">
      <svg viewBox="0 0 360 150" role="img" aria-label={rotulo} data-planta56={p.estado} data-unidades56={p.unidades} data-linhas56={p.ativos} data-desenv56={p.emDesenvolvimento} data-estrelas56={estrelas} data-preco56={p.preco} data-diretoria56={p.diretoria.length} data-gestao56={p.gestao} data-divida56={p.divida ? '1' : ''} data-obras56={p.obras}>
        <rect width="360" height="116" fill="#e3f2fd" /><rect y="116" width="360" height="34" fill="#b0bec5" />
        {/* a sede: a direção e a diretoria nas janelas */}
        <rect x="10" y="30" width="92" height="86" fill="#eceff1" stroke="#546e7a" />
        <rect x="18" y="12" width="76" height="16" fill="#fff" stroke="#546e7a" /><text x="56" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2e7d32">{placa}</text>
        <rect x="18" y="38" width="30" height="24" fill="#fff" stroke="#546e7a" />
        {p.gestao === 'propria' ? <g opacity={p.delegado ? 0.45 : 1}><circle cx="33" cy="47" r="5" fill="#5d4037" /><rect x="27" y="52" width="12" height="10" rx="2" fill="#1565c0" /></g> : <path d="M27 60 v-10 h12 v10 M27 54 h12" stroke="#90a4ae" strokeWidth="2" fill="none" />}
        {['cfo', 'coo', 'cto'].map((c, k) => (
          <g key={c}><rect x={56 + (k % 2) * 22} y={38 + Math.floor(k / 2) * 30} width="18" height="24" fill="#fff" stroke="#546e7a" />
            {p.diretoria[k] !== undefined && <g><circle cx={65 + (k % 2) * 22} cy={47 + Math.floor(k / 2) * 30} r="4" fill="#6d4c41" /><rect x={60 + (k % 2) * 22} y={51 + Math.floor(k / 2) * 30} width="10" height="11" rx="2" fill="#37474f" /></g>}
          </g>
        ))}
        <rect x="48" y="90" width="18" height="26" fill="#78909c" />
        {p.estado === 'encerrada' && <path d="M46 94 l22 18 M68 94 l-22 18" stroke="#5d4037" strokeWidth="4" />}
        {p.estado === 'interditada' && <rect x="40" y="98" width="34" height="7" fill="#fdd835" stroke="#212121" />}
        {p.estado === 'abrindo' && <path d="M40 92 q17 8 34 0" stroke="#c62828" strokeWidth="3" fill="none" />}
        {p.estado === 'em_crise' && <circle cx="96" cy="36" r="5" fill="#e53935" stroke="#fff" />}
        {/* o cofre e a dívida */}
        <rect x="18" y="68" width="24" height="20" fill={p.caixa < 0 ? '#ffcdd2' : '#c8e6c9'} stroke={p.caixa < 0 ? '#c62828' : '#2e7d32'} strokeWidth="1.5" /><circle cx="30" cy="78" r="4" fill="none" stroke={p.caixa < 0 ? '#c62828' : '#2e7d32'} />
        {p.divida && <g><path d="M104 44 h14 v20" stroke="#424242" strokeWidth="1.5" fill="none" /><path d="M110 64 h16 l3 16 h-22 Z" fill="#424242" /><text x="118" y="76" textAnchor="middle" fontSize="6" fill="#fff">dívida</text></g>}
        {/* as unidades */}
        {Array.from({ length: un }, (_, k) => {
          const x = 136 + (k % 3) * 74, y = k < 3 ? 70 : 22, obra = k >= un - Math.min(un, p.obras);
          return (
            <g key={k} opacity={fechada ? 0.4 : 1}>
              <path d={`M${x} ${y + 46} v-30 l16 -10 v10 l16 -10 v10 l16 -10 v10 h14 v30 Z`} fill={obra ? '#fff3e0' : '#cfd8dc'} stroke="#455a64" />
              <rect x={x + 50} y={y - 6} width="7" height="22" fill="#78909c" />
              {obra && <path d={`M${x - 2} ${y + 46} v-36 M${x + 66} ${y + 46} v-36 M${x - 2} ${y + 20} h68 M${x - 2} ${y + 34} h68`} stroke="#ef6c00" strokeWidth="1.2" />}
            </g>
          );
        })}
        {/* as linhas: caixas na esteira */}
        <path d="M130 136 H352" stroke="#37474f" strokeWidth="3" />
        {Array.from({ length: Math.min(8, p.ativos) }, (_, k) => <rect key={`a${k}`} x={136 + k * 20} y="121" width="15" height="13" fill="#a1887f" stroke="#5d4037" />)}
        {Array.from({ length: Math.min(4, p.emDesenvolvimento) }, (_, k) => <rect key={`d${k}`} x={136 + (Math.min(8, p.ativos) + k) * 20} y="121" width="15" height="13" fill="none" stroke="#5d4037" strokeDasharray="3 2" />)}
        {/* a qualidade */}
        {[0, 1, 2].map(k => <path key={k} d={`M${312 + k * 15} 8 l2.6 5.4 l6 .8 l-4.4 4.2 l1 6 l-5.2 -2.8 l-5.2 2.8 l1 -6 l-4.4 -4.2 l6 -.8 Z`} fill={k < estrelas ? '#fbc02d' : 'none'} stroke="#f9a825" />)}
      </svg>
      <figcaption>{cap(rotulo)}.</figcaption>
    </figure>
  );
}
