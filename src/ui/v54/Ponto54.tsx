/**
 * VIDA 54 · O PONTO DO NEGÓCIO, desenhado (auditoria visual, manual seção 9): o tamanho (em casa, um ponto, ampliado,
 * grande, mais frentes), a fila na porta (o movimento contra o que o ponto comporta), a equipe atrás do balcão (uma
 * figura por pessoa), as estrelas da placa (o nome), o jeito de vender (o cartaz de promoção, o toldo de qualidade, o
 * letreiro da marca, a moto da entrega), as melhorias (a estrutura, a especialidade, a agenda on-line), o concorrente
 * ao lado e o aperto (a placa de "liquida"). Cada decisão do negócio muda alguma coisa aqui.
 */
import type { Negocio } from '../../motor/tipos';
import type { PresencaNegocio } from '../../motor/dados/negocios';
import './vida54.css';

const TINTA = '#2e3440';

export function Ponto54({ n, teto, presenca }: { n: Negocio; teto: number; presenca: PresencaNegocio }) {
  const porte = n.emCasa ? 0 : n.porte ?? 1;
  const largura = [70, 100, 140, 180][porte];
  const x0 = 160 - largura / 2;
  const fila = Math.round(Math.max(0, Math.min(10, n.clientela / 10)));
  const cheio = n.clientela >= teto - 3;
  const equipe = Math.min(8, (n.equipe ?? []).length);
  const est = n.estrategia;
  const mel = new Set(n.melhorias ?? []);
  const estrelas = Math.round(Math.max(0, Math.min(5, (n.reputacao ?? 40) / 20)));
  const apertado = n.estado === 'apertado' || (n.caixa ?? 0) < 0;
  const frentes = Math.min(4, (n.unidades ?? 1) - 1);
  const corParede = mel.has('estrutura2') ? '#e8dcc4' : mel.has('estrutura1') ? '#ece4d4' : '#d8d2c6';
  const partes = [
    n.emCasa ? 'em casa' : ['', 'um ponto pequeno', 'um ponto ampliado', 'um ponto grande'][porte],
    fila ? `${fila} ${fila === 1 ? 'pessoa' : 'pessoas'} na porta${cheio ? ' (no limite do que o ponto comporta)' : ''}` : 'ninguém na porta',
    equipe ? `${equipe} na equipe` : 'você sozinho no balcão',
    `${estrelas} ${estrelas === 1 ? 'estrela' : 'estrelas'} na placa`,
    est === 'preco' ? 'cartaz de promoção' : est === 'qualidade' ? 'toldo de qualidade' : est === 'marca' ? 'letreiro da marca' : est === 'online' || mel.has('delivery') ? 'a moto da entrega' : '',
    frentes ? `mais ${frentes} ${frentes === 1 ? 'frente' : 'frentes'}` : '',
    n.concorrente !== undefined ? 'um concorrente ao lado' : '',
    apertado ? 'a placa de liquidação' : ''
  ].filter(Boolean);
  return (
    <figure className="ponto54" data-ponto54={`${porte}|${fila}|${equipe}|${estrelas}|${est ?? ''}`}>
      <svg viewBox="0 0 320 130" role="img" aria-label={`O ${n.nome}: ${partes.join(', ')}.`}>
        <rect x="0" y="0" width="320" height="104" fill="#dfe9f1" />
        <rect x="0" y="104" width="320" height="26" fill="#b9b4aa" />
        {/* as outras frentes (pequenas, ao fundo) */}
        {[...Array(frentes)].map((_, i) => <g key={i} transform={`translate(${i % 2 ? 250 + (i >> 1) * 30 : 8 + (i >> 1) * 30} 70)`}><rect width="26" height="34" fill={corParede} stroke={TINTA} strokeWidth="0.6" /><rect x="4" y="4" width="18" height="5" fill="var(--acao)" /><rect x="7" y="14" width="12" height="20" fill="#9cc3dd" /></g>)}
        {/* o concorrente ao lado */}
        {n.concorrente !== undefined && <g transform={`translate(${x0 + largura + 8} 54)`}><rect width="46" height="50" fill="#cfc7d9" stroke={TINTA} strokeWidth="0.6" /><rect x="4" y="4" width="38" height="8" fill="#7b5ea7" /><text x="23" y="10.5" textAnchor="middle" fontSize="5" fill="#fff">CONCORRENTE</text><rect x="12" y="20" width="22" height="30" fill="#9cc3dd" /></g>}
        {/* o ponto */}
        {n.emCasa ? (
          <g>
            <path d={`M${x0 - 6} 50 L160 26 L${x0 + largura + 6} 50 Z`} fill="#b5653f" />
            <rect x={x0} y="50" width={largura} height="54" fill={corParede} stroke={TINTA} strokeWidth="0.8" />
            <rect x={x0 + 8} y="62" width="22" height="18" fill="#9cc3dd" stroke={TINTA} strokeWidth="0.6" />
            <rect x={x0 + largura - 26} y="70" width="16" height="34" fill="#8b5e3c" />
            <rect x={x0 + 6} y="84" width="30" height="10" fill="#fff" stroke={TINTA} strokeWidth="0.5" /><text x={x0 + 21} y="91" textAnchor="middle" fontSize="4.5" fill={TINTA}>{n.nome.slice(0, 14).toUpperCase()}</text>
          </g>
        ) : (
          <g>
            <rect x={x0} y={40 - porte * 6} width={largura} height={64 + porte * 6} fill={corParede} stroke={TINTA} strokeWidth="0.8" />
            {/* a placa (com as estrelas) */}
            <rect x={x0 + 6} y={44 - porte * 6} width={largura - 12} height="14" fill={est === 'marca' ? '#1d1f24' : 'var(--acao)'} />
            <text x="160" y={53 - porte * 6} textAnchor="middle" fontSize="7" fill={est === 'marca' ? '#f6e27a' : '#fff'}>{n.nome.slice(0, 24).toUpperCase()}</text>
            {[...Array(estrelas)].map((_, i) => <text key={i} x={160 - (estrelas - 1) * 4 + i * 8} y={66 - porte * 6} textAnchor="middle" fontSize="7" fill="#e5a50a">★</text>)}
            {/* o toldo da qualidade */}
            {est === 'qualidade' && <path d={`M${x0 + 4} 70 L${x0 + largura - 4} 70 L${x0 + largura - 10} 78 L${x0 + 10} 78 Z`} fill="#2a6f4f" />}
            {/* a vitrine e a porta */}
            <rect x={x0 + 8} y="78" width={largura * 0.55} height="26" fill="#9cc3dd" stroke={TINTA} strokeWidth="0.6" />
            <rect x={x0 + largura - 26} y="74" width="18" height="30" fill="#8b5e3c" />
            {/* a equipe, atrás do balcão (na vitrine) */}
            {[...Array(equipe)].map((_, i) => <g key={i} transform={`translate(${x0 + 14 + i * Math.min(10, (largura * 0.55 - 12) / Math.max(1, equipe))} 84)`}><circle cx="0" cy="0" r="2.6" fill={TINTA} /><rect x="-2.2" y="2.6" width="4.4" height="7" fill="var(--acao)" /></g>)}
            <rect x={x0 + 8} y="96" width={largura * 0.55} height="4" fill="#8b5e3c" />
            {/* a especialidade e a agenda on-line */}
            {mel.has('especialidade') && <g transform={`translate(${x0 + largura - 40} 62)`}><circle r="5" fill="#e5a50a" /><text y="2" textAnchor="middle" fontSize="6" fill="#fff">!</text></g>}
            {mel.has('agenda') && <g transform={`translate(${x0 + largura - 54} 58)`}><rect width="8" height="11" rx="1" fill={TINTA} /><rect x="1" y="1.5" width="6" height="7" fill="#7fb2f0" /></g>}
          </g>
        )}
        {/* a promoção */}
        {est === 'preco' && <g transform={`rotate(-8 ${x0 + 30} 88)`}><rect x={x0 + 12} y="80" width="38" height="14" fill="#f6e27a" stroke="#c2413b" /><text x={x0 + 31} y="89.5" textAnchor="middle" fontSize="6" fill="#c2413b">PROMOÇÃO</text></g>}
        {/* a entrega */}
        {(est === 'online' || mel.has('delivery') || presenca === 'online') && <g transform="translate(30 104)"><circle cx="-6" cy="-3" r="3.5" fill="none" stroke={TINTA} strokeWidth="1.2" /><circle cx="8" cy="-3" r="3.5" fill="none" stroke={TINTA} strokeWidth="1.2" /><path d="M-6 -3 L0 -10 L8 -3" stroke={TINTA} strokeWidth="1.2" fill="none" /><rect x="-3" y="-17" width="8" height="7" fill="#c2413b" /></g>}
        {/* o aperto */}
        {apertado && <g transform={`rotate(6 ${x0 + largura - 10} 66)`}><rect x={x0 + largura - 34} y="60" width="40" height="12" fill="#fff" stroke="#c2413b" /><text x={x0 + largura - 14} y="68.5" textAnchor="middle" fontSize="5.5" fill="#c2413b">LIQUIDA TUDO</text></g>}
        {/* a fila na porta */}
        {[...Array(fila)].map((_, i) => <g key={i} transform={`translate(${x0 + largura + (n.concorrente !== undefined ? -14 : 4) + (i % 5) * 7 - (i >= 5 ? 3 : 0)} ${108 + (i >= 5 ? 9 : 0)})`}><circle cx="0" cy="-8" r="2.4" fill="#4c566a" /><rect x="-2" y="-5.6" width="4" height="7" fill={i % 3 ? '#4c566a' : '#7b8794'} /></g>)}
      </svg>
      <figcaption className="nota">{partes.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' · ')}.</figcaption>
    </figure>
  );
}
