/**
 * VIDA 66 · o lugar de trabalho das carreiras novas, no mesmo quadro de `v56/Lugar56` (360 × 150; o chão em y=110; quem
 * trabalha em x≈181; a chefia em x≈26; as marcas à direita, a partir de x≈236). Nada aqui é botão.
 */
export const CENA66: Record<string, string> = {
  voo: 'o aeroporto, com o avião no pátio', trilhos: 'a plataforma, com o trem parado', turismo: 'o centro histórico', eventos: 'o palco em montagem', bar: 'o balcão do bar',
  brigada: 'o posto da brigada', estudio: 'o estúdio de dublagem', assistencia: 'a sala de atendimento', campo_bio: 'a base de campo na mata'
};

const LINHA = '#37474f';

/** O cenário de cada família nova (o que há no lugar, sem depender do estado). */
export function Cenario66({ f }: { f: string }) {
  switch (f) {
    case 'voo': return <g>
      <rect x="44" y="22" width="112" height="70" rx="3" fill="#cfe6f5" stroke={LINHA} />
      <path d="M44 78 H156 V92 H44 Z" fill="#90a4ae" /><path d="M56 85 h12 M82 85 h12 M108 85 h12 M134 85 h12" stroke="#fff" strokeWidth="1.4" />
      <path d="M58 66 q4 -9 16 -9 h54 q14 1 18 10 q-2 5 -12 5 H68 q-10 0 -10 -6 Z" fill="#fff" stroke={LINHA} />
      <path d="M62 58 l-8 -18 h9 l14 17 Z" fill="#1565c0" stroke={LINHA} /><path d="M92 66 l-8 15 h9 l20 -15 Z" fill="#b0bec5" stroke={LINHA} />
      {[0, 1, 2, 3, 4, 5].map(k => <rect key={k} x={80 + k * 8} y="60.5" width="3.6" height="3.6" rx="1.4" fill="#546e7a" />)}<path d="M137 60 l6 4 h-8 Z" fill="#546e7a" />
      <path d="M72 72 v6 M130 72 v6" stroke={LINHA} strokeWidth="1.6" /><circle cx="72" cy="79" r="2.4" fill="#263238" /><circle cx="130" cy="79" r="2.4" fill="#263238" />
      <path d="M100 22 v35 M44 45 h112" stroke={LINHA} strokeWidth="0.9" opacity="0.5" />
    </g>;
    case 'trilhos': return <g>
      <rect x="40" y="18" width="118" height="10" fill="#1565c0" /><text x="99" y="25.6" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="700">CENTRO</text>
      <path d="M42 46 q0 -8 9 -8 H156 V100 H42 Z" fill="#eceff1" stroke={LINHA} /><path d="M42 84 H156 V91 H42 Z" fill="#c62828" />
      <rect x="48" y="46" width="20" height="24" rx="3" fill="#4a6572" stroke={LINHA} /><path d="M52 66 l10 -16" stroke="#fff" strokeWidth="1.2" opacity="0.5" />
      {[78, 124].map(x => <g key={x}><rect x={x} y="44" width="22" height="52" fill="#dfe5e8" stroke={LINHA} /><path d={`M${x + 11} 44 v52`} stroke={LINHA} /><rect x={x + 2.5} y="49" width="6.5" height="18" fill="#607d8b" /><rect x={x + 13} y="49" width="6.5" height="18" fill="#607d8b" /></g>)}
      <rect x="104" y="49" width="15" height="18" rx="2" fill="#607d8b" stroke={LINHA} /><circle cx="48" cy="95" r="2.4" fill="#fff59d" stroke={LINHA} strokeWidth="0.6" />
      <path d="M36 106 H160" stroke="#fdd835" strokeWidth="3" />
    </g>;
    case 'turismo': return <g>
      <rect x="42" y="18" width="116" height="92" fill="#d6ecf7" />
      <path d="M44 110 V56 h32 v54 Z" fill="#f4c95d" stroke={LINHA} /><path d="M40 57 L60 42 L80 57 Z" fill="#b5533c" stroke={LINHA} /><path d="M80 110 V62 h28 v48 Z" fill="#7fb2a6" stroke={LINHA} /><path d="M77 63 h34 v-6 h-34 Z" fill="#b5533c" stroke={LINHA} />
      <path d="M116 110 V48 h30 v62 Z" fill="#fbfaf5" stroke={LINHA} /><path d="M114 48 L131 24 L148 48 Z" fill="#fbfaf5" stroke={LINHA} /><path d="M131 24 v-9 M127.5 18 h7" stroke={LINHA} strokeWidth="1.6" /><circle cx="131" cy="40" r="4" fill="#ffd54f" stroke={LINHA} />
      <path d="M125 110 V90 q6 -9 12 0 v20 Z M54 110 V92 h11 v18 Z M88 110 V92 h11 v18 Z" fill="#6d4c41" stroke={LINHA} />{[49, 65, 85, 97].map(x => <rect key={x} x={x} y="68" width="7" height="12" fill="#fff" stroke={LINHA} strokeWidth="0.8" />)}
    </g>;
    case 'eventos': return <g>
      <rect x="44" y="84" width="112" height="16" fill="#4e342e" stroke={LINHA} /><path d="M48 100 v10 M100 100 v10 M152 100 v10" stroke={LINHA} strokeWidth="2.4" />
      <path d="M48 84 V22 H152 V84" fill="none" stroke="#78909c" strokeWidth="4" /><path d="M48 32 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10" fill="none" stroke="#90a4ae" strokeWidth="0.9" />
      <rect x="66" y="42" width="68" height="34" fill="#1a237e" stroke={LINHA} /><path d="M74 66 l14 -14 l10 8 l12 -12 l16 18" fill="none" stroke="#ffca28" strokeWidth="2" />
      {[62, 88, 112, 138].map((x, k) => <g key={x}><rect x={x - 4} y="27" width="8" height="7" fill="#263238" /><path d={`M${x - 3} 34 l-7 42 h20 l-7 -42 Z`} fill={['#ffeb3b', '#ff8a65', '#81d4fa', '#ce93d8'][k]} opacity="0.22" /></g>)}
      <rect x="50" y="62" width="11" height="22" fill="#263238" /><circle cx="55.5" cy="68" r="2.6" fill="#78909c" /><circle cx="55.5" cy="77" r="3.8" fill="#78909c" />
    </g>;
    case 'bar': return <g>
      <rect x="44" y="18" width="112" height="60" fill="#5d4037" stroke={LINHA} />{[36, 56, 76].map(y => <rect key={y} x="46" y={y} width="108" height="2.6" fill="#a1887f" />)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => <g key={k}><path d={`M${50 + k * 10.4} 36 v-9 l1.6 -2.4 v-4 h2.8 v4 l1.6 2.4 v9 Z`} fill={['#2e7d32', '#c62828', '#ffb300', '#6a1b9a', '#eceff1'][k % 5]} stroke="#3e2723" strokeWidth="0.5" /><path d={`M${50 + k * 10.4} 56 v-9 l1.6 -2.4 v-4 h2.8 v4 l1.6 2.4 v9 Z`} fill={['#ffb300', '#1565c0', '#eceff1', '#2e7d32', '#c62828'][k % 5]} stroke="#3e2723" strokeWidth="0.5" /></g>)}
      {[54, 70, 86, 118, 134].map(x => <path key={x} d={`M${x} 62 h10 l-3.4 7 v5 h2.6 v1.4 h-8.4 V74 h2.6 v-5 Z`} fill="#e3f2fd" stroke="#546e7a" strokeWidth="0.5" />)}
      <rect x="38" y="86" width="108" height="5" fill="#8d6e63" stroke={LINHA} /><rect x="42" y="91" width="100" height="19" fill="#6d4c41" stroke={LINHA} />{[60, 88, 116].map(x => <g key={x}><ellipse cx={x} cy="98" rx="7" ry="2.4" fill="#c62828" /><path d={`M${x} 100 v14 M${x - 5} 114 h10`} stroke="#263238" strokeWidth="1.6" /></g>)}
    </g>;
    case 'brigada': return <g>
      <rect x="44" y="26" width="62" height="58" fill="#c62828" stroke={LINHA} /><rect x="48" y="30" width="54" height="50" fill="#e57373" /><circle cx="75" cy="55" r="19" fill="#fdf1d7" stroke="#8d6e63" strokeWidth="1.6" /><circle cx="75" cy="55" r="13" fill="none" stroke="#c9b48a" strokeWidth="3.4" /><circle cx="75" cy="55" r="5" fill="#8d6e63" /><path d="M91 62 q8 6 6 14" fill="none" stroke="#fdf1d7" strokeWidth="3" />
      {[116, 134].map(x => <g key={x}><rect x={x} y="78" width="11" height="28" rx="4" fill="#d32f2f" stroke={LINHA} /><path d={`M${x + 3} 78 v-5 h5 v5 M${x + 8} 74 q8 3 5 16`} fill="none" stroke="#263238" strokeWidth="1.6" /><rect x={x + 2} y="87" width="7" height="8" fill="#fff" /></g>)}
      <path d="M116 46 q12 -15 25 0 l3 6 h-31 Z" fill="#fbc02d" stroke={LINHA} /><path d="M112 52 h33" stroke={LINHA} strokeWidth="2" />
    </g>;
    case 'estudio': return <g>
      <rect x="44" y="18" width="112" height="90" fill="#37333d" stroke={LINHA} />{Array.from({ length: 24 }, (_, k) => <path key={k} d={`M${46 + (k % 8) * 14} ${22 + Math.floor(k / 8) * 28} l6 5 l-6 5 Z`} fill="#4c4655" />)}
      <rect x="70" y="24" width="70" height="40" rx="2" fill="#90caf9" stroke="#111" strokeWidth="2" /><circle cx="106" cy="42" r="11" fill="#c08a5b" /><path d="M95 40 q11 -16 22 0" fill="#5d4037" /><circle cx="102" cy="42" r="1.5" fill="#111" /><circle cx="110" cy="42" r="1.5" fill="#111" /><ellipse cx="106" cy="48.5" rx="3.4" ry="2.2" fill="#7b1f1f" /><rect x="74" y="56.5" width="62" height="5" fill="#111" opacity="0.7" /><path d="M80 59 h50" stroke="#ffeb3b" strokeWidth="1.3" />
      <path d="M142 108 V84 l-12 -8" fill="none" stroke="#cfd8dc" strokeWidth="2" /><rect x="120" y="69" width="13" height="8" rx="4" fill="#eceff1" stroke="#111" /><path d="M56 108 V84 M48 84 h16 l-2 -13 h-12 Z" fill="#fff" stroke="#cfd8dc" strokeWidth="1.4" />
    </g>;
    case 'assistencia': return <g>
      <rect x="44" y="24" width="50" height="38" fill="#fff" stroke={LINHA} /><path d="M48 30 h42 M48 36 h30 M48 42 h38 M48 48 h22" stroke="#b0bec5" /><path d="M82 46 q3 -5 6 0 q3 -5 6 0 q0 5 -6 9 q-6 -4 -6 -9" fill="#e53935" transform="translate(-6 2)" />
      <rect x="104" y="22" width="44" height="42" fill="#cfe6f5" stroke={LINHA} /><path d="M126 22 v42 M104 43 h44" stroke={LINHA} strokeWidth="0.8" />
      {[52, 78, 104].map((x, k) => <g key={x}><path d={`M${x} 108 V84 h18 v24 M${x} 96 h18`} fill="none" stroke="#546e7a" strokeWidth="2.2" /><rect x={x - 1} y="93" width="20" height="4" fill="#26a69a" />{k < 2 && <g><circle cx={x + 9} cy={k ? 80 : 74} r={k ? 4.6 : 6} fill={k ? '#8d6e63' : '#a9745b'} /><rect x={x + (k ? 5 : 2)} y={k ? 85 : 80} width={k ? 8 : 14} height={k ? 9 : 14} rx="3" fill={k ? '#ffb74d' : '#7e57c2'} /></g>}</g>)}
    </g>;
    default: return <g>
      <rect x="40" y="18" width="118" height="92" fill="#dcefd9" />{[46, 64, 88, 112, 136].map((x, k) => <g key={x}><rect x={x + 5} y="46" width="5" height="64" fill="#795548" /><path d={`M${x - 8} ${58 - (k % 2) * 6} q16 -44 32 0 Z`} fill={k % 2 ? '#2e7d32' : '#43a047'} /></g>)}
      <path d="M52 110 L76 72 L100 110 Z" fill="#ef6c00" stroke={LINHA} /><path d="M70 110 L76 82 L84 110 Z" fill="#5d4037" stroke={LINHA} />
      <rect x="120" y="70" width="9" height="13" rx="1.5" fill="#455a64" stroke="#1b2a30" /><circle cx="124.5" cy="75" r="2.4" fill="#90caf9" /><path d="M118 73 h13 M118 80 h13" stroke="#263238" strokeWidth="1.2" />
      <path d="M108 110 q4 -9 8 0 M140 110 q4 -11 9 0" fill="none" stroke="#2e7d32" strokeWidth="2" />
    </g>;
  }
}

/** O objeto que cada decisão deixou. */
export function Objeto66({ d }: { d: string }) {
  switch (d) {
    case 'foto_bebe': return <g><rect x="248" y="24" width="32" height="28" fill="#fff" stroke="#6d4c41" strokeWidth="1.6" /><path d="M253 48 q11 -14 22 0 Z" fill="#90caf9" /><circle cx="264" cy="37" r="6" fill="#d7a07a" /><path d="M261 37.5 h1.5 M265.5 37.5 h1.5 M262 40.5 q2 1.6 4 0" stroke="#4e342e" fill="none" /></g>;
    case 'carta_voo': return <g><rect x="290" y="26" width="34" height="23" fill="#fff8e1" stroke="#8d6e63" /><path d="M290 26 l17 12 l17 -12" fill="none" stroke="#8d6e63" /><path d="M311 42 l9 -3.5 l-3 6 l-2 -2 Z" fill="#1565c0" /></g>;
    case 'placa_trem': return <g><rect x="246" y="24" width="38" height="26" rx="2" fill="#c9a227" stroke="#8a6d1b" /><rect x="249" y="27" width="32" height="20" fill="none" stroke="#fff8e1" /><path d="M258 42 v-8 q0 -4 7 -4 q7 0 7 4 v8 Z M260 45 l2 -3 M270 45 l-2 -3" fill="#fff8e1" stroke="#8a6d1b" /></g>;
    case 'relatorio_trem': return <g><rect x="294" y="28" width="24" height="32" fill="#fff" stroke="#607d8b" /><path d="M298 48 h16 M298 52 h16 M298 56 h9" stroke="#90a4ae" /><rect x="302" y="31" width="8" height="14" rx="2" fill="#263238" /><circle cx="306" cy="35" r="2" fill="#e53935" /><circle cx="306" cy="41" r="2" fill="#43a047" /></g>;
    case 'mapa': return <g><path d="M246 26 l13 4 l13 -4 l13 4 v28 l-13 -4 l-13 4 l-13 -4 Z" fill="#e8f0d8" stroke="#6b7d46" /><path d="M259 30 v28 M272 26 v28" stroke="#6b7d46" strokeWidth="0.7" /><path d="M251 50 q7 -14 14 -6 t15 -8" fill="none" stroke="#c62828" strokeWidth="1.6" strokeDasharray="3 2" /><path d="M280 36 m-3 -4 l6 6 m0 -6 l-6 6" stroke="#c62828" strokeWidth="1.6" /></g>;
    case 'tenda': return <g><path d="M252 108 v-22 l22 -14 l22 14 v22" fill="none" stroke="#78909c" strokeWidth="2" /><path d="M249 87 l25 -17 l25 17 q-6 5 -12 0 q-6 5 -13 0 q-7 5 -13 0 q-6 5 -12 0 Z" fill="#fff" stroke="#546e7a" /></g>;
    case 'taca': return <g><path d="M254 62 h26 l-13 17 Z" fill="#ffcc80" stroke="#546e7a" strokeWidth="1.4" /><path d="M267 79 v14 M259 94 h16" stroke="#546e7a" strokeWidth="2" /><circle cx="279" cy="62" r="5" fill="#aed581" stroke="#558b2f" /><path d="M247 101 h40 v8 h-40 Z" fill="#fff8e1" stroke="#8d6e63" /><path d="M252 105 h30" stroke="#8d6e63" /></g>;
    case 'saida': return <g><rect x="252" y="54" width="34" height="56" fill="#eceff1" stroke="#455a64" strokeWidth="1.6" /><path d="M255 84 h28" stroke="#c62828" strokeWidth="3" /><rect x="254" y="38" width="30" height="12" rx="1.5" fill="#2e7d32" stroke="#1b5e20" /><text x="269" y="46.8" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="700">SAÍDA</text></g>;
    case 'boneco': return <g><rect x="246" y="84" width="46" height="4" fill="#8d6e63" /><ellipse cx="269" cy="72" rx="12" ry="12" fill="#b08968" stroke="#5d4037" /><path d="M259 66 q10 -7 20 0 M257 72 q12 -6 24 0 M259 79 q10 -5 20 0" fill="none" stroke="#5d4037" /><circle cx="269" cy="56" r="7" fill="#d9b48f" stroke="#5d4037" /><path d="M264 51 l-2 -6 M274 51 l2 -6" stroke="#5d4037" strokeWidth="2" /><circle cx="266.5" cy="55" r="1.2" fill="#111" /><circle cx="271.5" cy="55" r="1.2" fill="#111" /><path d="M262 62 l7 3 l7 -3 l4 12" fill="none" stroke="#c62828" strokeWidth="2.4" /></g>;
    case 'desenho_crianca': return <g><rect x="246" y="24" width="40" height="32" fill="#fff" stroke="#bbb" transform="rotate(-3 266 40)" /><circle cx="279" cy="31" r="4" fill="#fdd835" /><path d="M251 52 v-10 l7 -6 l7 6 v10 Z" fill="none" stroke="#e53935" strokeWidth="1.6" />{[269, 275, 281].map((x, k) => <path key={x} d={`M${x} ${42 + k} m-1.8 0 a1.8 1.8 0 1 0 3.6 0 a1.8 1.8 0 1 0 -3.6 0 M${x} ${44 + k} v5 l-2 3 m2 -3 l2 3`} fill="none" stroke={['#1565c0', '#8e24aa', '#2e7d32'][k]} strokeWidth="1.2" />)}</g>;
    case 'quadro_bicho': return <g><rect x="246" y="24" width="42" height="32" fill="#1f3b2b" stroke="#6d4c41" strokeWidth="2" /><path d="M252 52 q2 -12 13 -12 h9 l1 -7 l3.5 3 h3 l3 -3 v10 q-3 4 -6 4 l0 6 h-3 l-1 -5 h-11 l-1 5 h-3 v-6" fill="#c9a06b" stroke="#3e2723" strokeWidth="0.8" /><circle cx="279" cy="40" r="1" fill="#e6ff6b" /><circle cx="283" cy="40" r="1" fill="#e6ff6b" /><path d="M262 42 v3 M267 41.5 v3 M272 42 v3" stroke="#5d4037" strokeWidth="1.2" /></g>;
    default: return null;
  }
}
