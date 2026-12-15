/**
 * VIDA 54 · a torcida desenhada pelo que se fez (manual, seção 9): as marcas na arquibancada (o mosaico do clássico, o
 * torto também; a faixa nova no alambrado, a faixa contra o rival, o bandeirão, a festa de papel picado, a bateria na
 * frente, a camisa nova, o protesto) e a SEDE com salas clicáveis — cada sala abre o que dá para fazer nela, e o que se
 * faz aparece no desenho da sala (a quadra cheia, o mural, o carro do carnaval, as faixas no depósito, a camisa na
 * vitrine, a bancada no conselho). Na sala da diretoria, o plenário do conselho do clube.
 */
import { useState, type KeyboardEvent } from 'react';
import type { Acao } from '../../motor/acoes';
import type { Vida } from '../../motor/tipos';
import { BotaoAcao } from '../comum';
import { anoDe } from '../../motor/tempo';
import { dinheiro } from '../../motor/texto';
import { marcasVisiveis54, type MarcaTorcida54, type Torcida40 } from '../../motor/sistemas/torcida40';
import { ACOES_TORCIDA404, acoesDoCargo404, feitaNoAno404, precoDaAcao404, type AcaoTorcida404 } from '../../motor/v40/torcida404';
import { socioAtivo41 } from '../../motor/v41/clube/socio41';
import { acoesDaSala54, feitaSede54, NOME_GRUPO54, NOME_SALA54, precoSede54, type Sala54 } from '../../motor/v54/torcida/torcida54';
import './vida54.css';

type Agir = (a: Acao) => boolean;
const P = (op: Record<string, unknown>): Acao => ({ tipo: 'personalizar', op } as Acao);
const tem = (ms: MarcaTorcida54[], tipo: MarcaTorcida54['tipo']) => ms.find(m => m.tipo === tipo);

/** O que as marcas dizem, em palavras (para o leitor de tela e para a legenda). */
const PALAVRA_MARCA: Record<MarcaTorcida54['tipo'], string> = {
  mosaico: 'o mosaico do clássico (subiu certo)', mosaico_torto: 'o mosaico torto do clássico', faixa: 'a faixa nova no alambrado', faixa_rival: 'a faixa provocando o rival',
  bandeirao: 'o bandeirão novo', festa: 'a festa de papel picado', bateria: 'a bateria na frente do setor', camisa: 'a camisa nova na arquibancada',
  quadra_cheia: 'a quadra cheia', mural: 'o mural da fachada', carro: 'o carro do carnaval', bancada: 'a bancada da torcida no conselho', protesto: 'o protesto contra a diretoria', folhas: 'as folhas do mosaico no depósito'
};
const NA_ARQUIBANCADA = new Set(['mosaico', 'mosaico_torto', 'faixa', 'faixa_rival', 'bandeirao', 'festa', 'bateria', 'camisa', 'protesto']);
export const legendaArquibancada54 = (t: Torcida40, agora: number) => marcasVisiveis54(t, agora).filter(m => NA_ARQUIBANCADA.has(m.tipo)).map(m => PALAVRA_MARCA[m.tipo]);

/** As marcas desenhadas por cima da arquibancada da VIDA 41 (mesmo viewBox: 320 × 140). */
export function MarcasArquibancada54({ t, agora }: { t: Torcida40; agora: number }) {
  const ms = marcasVisiveis54(t, agora);
  const inicial = (t.clube.replace(/^(o|a|os|as) /i, '')[0] ?? 'T').toUpperCase();
  const mos = tem(ms, 'mosaico');
  const torto = tem(ms, 'mosaico_torto');
  const camisa = t.t54?.camisa;
  return (
    <g data-marcas54={ms.map(m => m.tipo).join(' ')}>
      {camisa && tem(ms, 'camisa') && [...Array(7)].map((_, i) => <rect key={i} x="6" y={36 + i * 12} width="308" height="5" fill={camisa === 'branca' ? '#ffffff' : camisa === 'preta' ? '#111' : camisa === 'listrada' ? (i % 2 ? '#111' : '#fff') : camisa === 'camuflada' ? '#5b6b3a' : camisa === 'retrô' ? '#c9a26b' : 'var(--acao)'} opacity="0.35" />)}
      {(mos || torto) && (
        <g opacity={mos ? 0.95 : 0.8}>
          {[...Array(6)].map((_, f) => [...Array(16)].map((__, c) => {
            const falha = !!torto && ((f * 7 + c * 3) % 5 === 0);
            return falha ? null : <rect key={`${f}-${c}`} x={36 + c * 15 + (torto && f % 2 ? 4 : 0)} y={38 + f * 13} width="14" height="12" fill={(c + f) % 2 ? 'var(--acao)' : 'var(--tinta)'} transform={torto && c % 4 === 0 ? `rotate(8 ${43 + c * 15} ${44 + f * 13})` : undefined} />;
          }))}
          <text x="160" y="104" textAnchor="middle" fontSize="62" fontWeight="700" fill="#fff" opacity={mos ? 1 : 0.6} transform={torto ? 'rotate(-6 160 80)' : undefined}>{inicial}</text>
        </g>
      )}
      {tem(ms, 'bandeirao') && <path d="M190 36 Q230 30 300 38 L300 92 Q250 84 190 92 Z" fill="var(--tom)" stroke="var(--tinta)" strokeWidth="0.6" opacity="0.92" />}
      {tem(ms, 'bandeirao') && <text x="245" y="68" textAnchor="middle" fontSize="9" fill="var(--tinta)">{t.nome.split(' ').slice(0, 2).join(' ').toUpperCase()}</text>}
      {tem(ms, 'festa') && [...Array(40)].map((_, i) => <rect key={i} x={10 + ((i * 53) % 300)} y={8 + ((i * 29) % 110)} width="2.5" height="2.5" fill={i % 3 ? '#fff' : 'var(--tom)'} transform={`rotate(${i * 37} ${11 + ((i * 53) % 300)} ${9 + ((i * 29) % 110)})`} />)}
      {tem(ms, 'bateria') && [...Array(7)].map((_, i) => <g key={i}><circle cx={110 + i * 16} cy="116" r="5.5" fill="#d9d2c3" stroke="var(--tinta)" strokeWidth="0.8" /><line x1={106 + i * 16} y1="108" x2={110 + i * 16} y2="113" stroke="var(--tinta)" /></g>)}
      {tem(ms, 'faixa') && <g><rect x="16" y="110" width="128" height="11" fill="#fff" stroke="var(--tinta)" strokeWidth="0.6" /><text x="80" y="118.5" textAnchor="middle" fontSize="7" fill="var(--tinta)">{t.nome.toUpperCase().slice(0, 28)}</text></g>}
      {tem(ms, 'faixa_rival') && <g><rect x="176" y="110" width="128" height="11" fill="var(--ruim)" /><text x="240" y="118.5" textAnchor="middle" fontSize="6.5" fill="#fff">{`${(tem(ms, 'faixa_rival')!.texto ?? 'RIVAL').toUpperCase().slice(0, 18)}, VOCÊS NÃO PASSAM`}</text></g>}
      {tem(ms, 'protesto') && <g><rect x="70" y="4" width="180" height="13" fill="#111" /><text x="160" y="13.5" textAnchor="middle" fontSize="8" fill="#fff">VERGONHA · DIRETORIA, ACORDA</text></g>}
    </g>
  );
}

/* ------------------------------------------------------------------ a sede */

const SALAS: Sala54[] = ['quadra', 'deposito', 'loja', 'diretoria'];
/** As ações da VIDA 40 (as do cargo) que moram em cada sala. */
const DA_SALA404: Record<Sala54, AcaoTorcida404[]> = {
  quadra: ['teste_bateria', 'ensaio', 'compor', 'evento', 'aniversario'],
  deposito: ['mosaico', 'recrutar'],
  loja: ['rifa', 'loja', 'cota', 'ingressos'],
  diretoria: ['reuniao_pm', 'apaziguar', 'punir', 'diretoria_clube', 'ministerio', 'chapa', 'cadastro', 'alianca', 'afastar_diretor']
};

function DesenhoSala({ sala, t, vida, ms }: { sala: Sala54; t: Torcida40; vida: Vida; ms: MarcaTorcida54[] }) {
  const s = t.t54?.samba;
  switch (sala) {
    case 'quadra': return (
      <g>
        <rect x="6" y="56" width="58" height="10" fill="var(--bom)" opacity="0.35" />
        {tem(ms, 'quadra_cheia') && [...Array(26)].map((_, i) => <circle key={i} cx={10 + (i % 13) * 4.2} cy={36 + Math.floor(i / 13) * 8 + (i % 2) * 2} r="1.8" fill="var(--tinta)" opacity="0.75" />)}
        {tem(ms, 'bateria') && [...Array(4)].map((_, i) => <circle key={i} cx={14 + i * 12} cy="62" r="3.4" fill="#d9d2c3" stroke="var(--tinta)" strokeWidth="0.6" />)}
        {(tem(ms, 'carro') || s) && <g transform="translate(36 48)"><rect x="-12" y="-4" width="24" height="9" rx="2" fill={tem(ms, 'carro') ? 'var(--tom)' : 'var(--fio)'} /><path d="M-8 -4 L-2 -16 L4 -4 Z" fill={tem(ms, 'carro') ? 'var(--acao)' : 'var(--fio)'} /><circle cx="-7" cy="6" r="2" fill="var(--tinta)" /><circle cx="7" cy="6" r="2" fill="var(--tinta)" /></g>}
      </g>
    );
    case 'deposito': {
      const faixas = (tem(ms, 'faixa') ? 2 : 0) + (tem(ms, 'faixa_rival') ? 1 : 0) + 1;
      return (
        <g>
          {[...Array(faixas)].map((_, i) => <rect key={i} x={8 + i * 9} y="44" width="7" height="22" rx="3" fill={i % 2 ? '#fff' : 'var(--acao)'} stroke="var(--tinta)" strokeWidth="0.5" />)}
          {tem(ms, 'bandeirao') && <rect x="40" y="52" width="20" height="14" rx="2" fill="var(--tom)" stroke="var(--tinta)" strokeWidth="0.5" />}
          {tem(ms, 'folhas') && [...Array(4)].map((_, i) => <rect key={i} x="40" y={34 + i * 4} width="18" height="3" fill={i % 2 ? '#fff' : 'var(--acao)'} stroke="var(--tinta)" strokeWidth="0.3" />)}
        </g>
      );
    }
    case 'loja': {
      const reformada = vida.fatos['torcida404:loja_desde'] !== undefined;
      const camisa = tem(ms, 'camisa') ? t.t54?.camisa : undefined;
      return (
        <g>
          <rect x="8" y="34" width="50" height="8" fill={reformada ? 'var(--acao)' : 'var(--fio)'} />
          <text x="33" y="40" textAnchor="middle" fontSize="5.5" fill="#fff">{reformada ? 'LOJA OFICIAL' : 'LOJA'}</text>
          <path d="M22 48 L28 46 L38 46 L44 48 L42 54 L39 53 L39 66 L27 66 L27 53 L24 54 Z" fill={camisa === 'branca' ? '#fff' : camisa === 'listrada' ? 'url(#tor54-listra)' : camisa === 'camuflada' ? '#5b6b3a' : camisa === 'retrô' ? '#c9a26b' : camisa ? '#111' : 'var(--fio)'} stroke="var(--tinta)" strokeWidth="0.6" />
        </g>
      );
    }
    case 'diretoria': return (
      <g>
        <rect x="14" y="54" width="38" height="6" fill="#8b5e3c" />
        {[0, 1, 2, 3].map(i => <rect key={i} x={16 + i * 9} y="62" width="5" height="5" fill="var(--tinta-2)" />)}
        {tem(ms, 'bancada') && <path d="M12 46 A22 14 0 0 1 56 46" fill="none" stroke="var(--acao)" strokeWidth="3" strokeDasharray="3 2" />}
      </g>
    );
  }
}

/** O plenário do conselho do clube: as cadeiras da situação e da oposição; a bancada da torcida na galeria quando ela está lá. */
export function Plenario54({ vida, t }: { vida: Vida; t: Torcida40 }) {
  const s = socioAtivo41(vida);
  const doClube = s && s.clube === t.clube ? s : undefined;
  const situacao = doClube?.situacao ?? 50;
  const n = 41;
  const nSit = Math.round(n * situacao / 100);
  const bancada = marcasVisiveis54(t, vida.t).some(m => m.tipo === 'bancada');
  const lado = t.t54?.chapa?.lado;
  const cadeiras: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const fila = i < 15 ? 0 : i < 28 ? 1 : 2;
    const naFila = fila === 0 ? 15 : 13;
    const j = fila === 0 ? i : fila === 1 ? i - 15 : i - 28;
    const raio = 70 - fila * 16;
    const a = Math.PI * (j + 0.5) / naFila;
    cadeiras.push({ x: 160 - Math.cos(a) * raio * 1.6, y: 96 - Math.sin(a) * raio });
  }
  return (
    <figure className="plenario54">
      <svg viewBox="0 0 320 110" role="img" aria-label={`O conselho do clube: ${doClube ? `a situação tem ${situacao}% das cadeiras` : 'você não é sócio do clube, a torcida pesa de fora'}${bancada ? `; a bancada da torcida na galeria${lado ? `, com a ${lado === 'situacao' ? 'situação' : 'oposição'}` : ''}` : ''}.`}>
        {cadeiras.map((c, i) => <circle key={i} cx={c.x.toFixed(1)} cy={c.y.toFixed(1)} r="4.2" fill={i < nSit ? 'var(--tom)' : 'var(--tinta-2)'} opacity={doClube ? 0.95 : 0.4} />)}
        <rect x="140" y="92" width="40" height="10" rx="2" fill="#8b5e3c" />
        {bancada && <g>{[...Array(18)].map((_, i) => <circle key={i} cx={52 + i * 12} cy="8" r="3" fill="var(--acao)" />)}<text x="160" y="22" textAnchor="middle" fontSize="7" fill="var(--acao)">A TORCIDA NA GALERIA</text></g>}
      </svg>
      <figcaption className="nota"><i className="plenario54__cor" style={{ background: 'var(--tom)' }} />situação · <i className="plenario54__cor" style={{ background: 'var(--tinta-2)' }} />oposição{doClube ? ` · ${situacao}% situação` : ' · sem você no clube, a torcida pesa de fora (no conselho, nas faixas, na diretoria)'}</figcaption>
    </figure>
  );
}

export function Sede54({ vida, agir, t }: { vida: Vida; agir: Agir; t: Torcida40 }) {
  const [sala, setSala] = useState<Sala54>('quadra');
  const ms = marcasVisiveis54(t, vida.t);
  const g = t.gestao;
  const samba = t.t54?.samba;
  const tecla = (s: Sala54) => (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSala(s); } };
  const marcasDaSede = ms.filter(m => !NA_ARQUIBANCADA.has(m.tipo) || m.tipo === 'bandeirao' || m.tipo === 'faixa' || m.tipo === 'bateria' || m.tipo === 'camisa').map(m => PALAVRA_MARCA[m.tipo]);
  const de404 = DA_SALA404[sala].filter(a => acoesDoCargo404(t.cargo, anoDe(vida.t)).includes(a));
  return (
    <div className="sede54">
      <svg viewBox="0 0 320 96" className="sede54__desenho" role="group" aria-label={`A sede da ${t.nome}${marcasDaSede.length ? `: ${marcasDaSede.join(', ')}` : ''}. Escolha uma sala.`}>
        <defs><pattern id="tor54-listra" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#111" /><rect y="2" width="4" height="2" fill="#fff" /></pattern></defs>
        <rect x="4" y="18" width="312" height="74" fill={ms.some(m => m.tipo === 'mural') ? 'var(--tom-wash)' : 'var(--bg-inset)'} stroke="var(--fio)" />
        <path d="M4 18 L160 4 L316 18" fill="none" stroke="var(--tinta-2)" strokeWidth="1.2" />
        {ms.some(m => m.tipo === 'mural') && <g opacity="0.8"><circle cx="160" cy="11" r="5" fill="var(--acao)" /><path d="M120 16 L200 16" stroke="var(--acao)" strokeWidth="2" /></g>}
        {g && g.caixa < 0 && <text x="290" y="14" textAnchor="end" fontSize="7" fill="var(--ruim)">contas atrasadas</text>}
        {SALAS.map((s, i) => (
          <g key={s} role="button" tabIndex={0} aria-pressed={sala === s} aria-label={`${NOME_SALA54[s]}${sala === s ? ' (aberta)' : ''}`} className={`sede54__sala${sala === s ? ' sede54__sala--aberta' : ''}`} transform={`translate(${8 + i * 77} 24)`} onClick={() => setSala(s)} onKeyDown={tecla(s)}>
            <rect x="0" y="0" width="72" height="64" rx="3" className="sede54__porta" />
            <text x="36" y="10" textAnchor="middle" fontSize="7" fill="var(--tinta)">{NOME_SALA54[s].replace(/^(A|O) /, '').replace('sala da ', '')}</text>
            <g transform="translate(3 -24)"><DesenhoSala sala={s} t={t} vida={vida} ms={ms} /></g>
          </g>
        ))}
      </svg>
      <section className="sede54__painel" aria-labelledby="sede54-sala">
        <h4 id="sede54-sala">{NOME_SALA54[sala]}</h4>
        {sala === 'quadra' && samba && <p className="nota">{samba.tipo === 'escola' ? `A escola de samba da torcida está n${NOME_GRUPO54[samba.grupo].slice(1)}.` : 'A torcida desfila com a sua ala numa escola do bairro.'}{samba.ultimo ? ` ${samba.ultimo.texto}` : ''}{samba.ensaio === anoDe(vida.t) ? ' Os ensaios deste ano estão feitos.' : ' Sem os ensaios, o próximo desfile vai ser fraco.'}</p>}
        {sala === 'diretoria' && <Plenario54 vida={vida} t={t} />}
        <ul className="tor404-acoes">
          {acoesDaSala54(sala).map(a => {
            const feita = feitaSede54(vida, t, a.id);
            const preco = precoSede54(vida, a);
            return (
              <li key={a.id} className={`tor404-acao${feita ? ' tor404-acao--feita' : ''}`}>
                <strong>{a.nome}</strong>
                <span className="nota">{a.sobre}</span>
                {feita ? <span className="tor404-feita">Feito este ano</span> : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida54', acao: 'sala', id: a.id })} variante="secundario">{preco ? `Fazer (${dinheiro(preco)}${a.caixa ? ' do caixa' : ''})` : 'Fazer'}</BotaoAcao>}
              </li>
            );
          })}
          {de404.map(a => {
            const d = ACOES_TORCIDA404[a];
            const feita = feitaNoAno404(vida, a);
            const preco = precoDaAcao404(vida, a);
            return (
              <li key={a} className={`tor404-acao${feita ? ' tor404-acao--feita' : ''}`}>
                <strong>{d.nome}</strong>
                <span className="nota">{d.sobre}</span>
                {feita ? <span className="tor404-feita">Feito este ano</span> : <BotaoAcao vida={vida} agir={agir} acao={P({ o: 'torcida404', acao: a })} variante="secundario">{preco ? `Fazer (${dinheiro(preco)}${d.caixa ? ' do caixa' : ''})` : 'Fazer'}</BotaoAcao>}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
