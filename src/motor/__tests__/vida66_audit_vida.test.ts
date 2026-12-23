/**
 * VIDA 66 · AUDITORIA DA VIDA — vidas inteiras com decisões ao acaso (cinco países, de 1905 a 2010), cobrando a cada ano
 * que nada se contradiga: textos sem buraco, números finitos, morto que não casa, filho mais novo que os pais, coisa que
 * ainda não existia, sistema brasileiro fora do Brasil. `SIM66=<segundos>` alonga a busca; o padrão é curto.
 */
import '../sistemas/extrasCarregar38'; import '../sistemas/extrasCarregar39'; import '../sistemas/extrasCarregar40'; import '../sistemas/extrasCarregar41'; import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar43'; import '../sistemas/extrasCarregar44'; import '../sistemas/extrasCarregar53'; import '../sistemas/extrasCarregar54'; import '../sistemas/extrasCarregar56';
import '../sistemas/extrasCarregar57'; import '../sistemas/extrasCarregar59'; import '../sistemas/extrasCarregar64'; import '../sistemas/extrasCarregar66';
import { beforeAll, describe, expect, it } from 'vitest';
import { criarVida } from '../criacao';
import { avancarAno } from '../ano';
import { executar, type Acao } from '../acoes';
import { entrarNaVida } from '../mundo/vida';
import { carregarMundo } from '../mundo/carregar';
import { carregarEras } from '../eras/paises/carregar';
import { paisDoId } from '../mundo/registro';
import { idade, parceiro } from '../nucleo';
import { disponibilidadeInteracao, interacoesPara } from '../sistemas/interacoes';
import { cidadesDoPais } from '../dados/lugares';
import { criarRng, type Rng } from '../rng';
import type { Vida } from '../tipos';
import { emAnos } from '../texto';
import { textoDaEpoca } from '../eras/base/anacronismos';
import { encerrarLacosDoMorto, registrarMortes } from '../sistemas/luto';
import { ocasioesDoPresente } from '../sistemas/presentes';
import { adulto, comParceiro } from './cenarios';

const SEG = Number(process.env.SIM66 ?? 20);
const INICIO = Number(process.env.SIM66_S ?? 0);
const LUGARES: [string, number][] = [['sao-paulo-sp', 1990], ['recife-pe', 1960], ['goiania-go', 2010], ['porto-alegre-rs', 1930], ['US', 1970], ['GB', 1950], ['JP', 1985], ['AR', 1965], ['belo-horizonte-mg', 1905], ['DE', 1940], ['manaus-am', 1975]];
beforeAll(async () => { await carregarMundo(); await carregarEras(); }, 120000);

const RUIM = /undefined|\bNaN\b|\[object|\{[a-z_]+\}|\bnull\b|Infinity| {2,}\S|(?<!\.)\.\.(?!\.)|\(uns \d{2,}\)|(?<![\d.,])[01] (?:anos|meses|dias|filhos|netos|vezes|pessoas|horas)\b|\s[,.;]\s|\b(\w{3,}) \1\b(?<!muito muito)/;
const EPOCA: [RegExp, number][] = [[/\bWhatsApp\b/i, 2009], [/\bPix\b/, 2020], [/\binternet\b/i, 1994], [/\bcelular(es)?\b(?! da| do)/i, 1990], [/\bstreaming\b/i, 2008], [/\bInstagram|\brede social|redes sociais/i, 2004], [/\bSUS\b/, 1988], [/\bENEM\b/, 1998], [/\bFGTS\b/, 1966], [/\baplicativo/i, 2008], [/\btelevisão|\bTV\b/i, 1935], [/\be-mail\b/i, 1990], [/\bCAPS\b/, 1987], [/\bcomputador/i, 1950], [/União estável/i, 1988], [/\bguarda compartilhada/i, 1995], [/\bvideogame/i, 1975]];
const SO_BR = /\bSUS\b|\bCLT\b|\bFGTS\b|\bINSS\b|\bUBS\b|\bDetran\b|\bENEM\b|\bMEI\b|\bSelic\b|\bR\$|\bCAPS\b|\bBrasileirão\b|\bPix\b|\bbafômetro\b/;

function numeros(o: unknown, onde: string, sai: string[], prof = 0): void {
  if (typeof o === 'number') { if (!Number.isFinite(o)) sai.push(`numero:${onde.replace(/p?\d+/g, '#')}`); return; }
  if (!o || typeof o !== 'object' || prof > 7) return;
  for (const [k, x] of Object.entries(o)) numeros(x, `${onde}.${k}`, sai, prof + 1);
}
function textos(v: Vida, t: string, onde: string, sai: string[]): void {
  const ano = Math.floor(v.t / 12);
  const m = RUIM.exec(t); if (m) sai.push(`texto(${m[0]}) ${onde}: ${t.slice(0, 200)}`);
  // O fato histórico é contado em retrospecto ("foi criado em 1964; a partir de 1967…"): quem cita um ano adiante está contando a história.
  const conta = (t.match(/\b(19|20)\d\d\b/g) ?? []).some(a => +a > ano);
  for (const [re, desde] of EPOCA) if (!conta && ano < desde && re.test(t)) sai.push(`época(${re.source.slice(0, 16)}) ${ano} ${onde}: ${t.slice(0, 200)}`);
  if (paisDoId(v.moradia.municipioId) !== 'BR') { const b = SO_BR.exec(t); if (b) sai.push(`Brasil(${b[0]}) fora, ${v.moradia.municipioId} ${onde}: ${t.slice(0, 200)}`); }
}
function coerente(v: Vida, sai: string[]): void {
  numeros(v, 'v', sai);
  const i = idade(v);
  const casados = Object.values(v.vinculos).filter(x => x.romance?.estagio === 'casamento');
  if (casados.length > 1) sai.push('casamento: dois ao mesmo tempo');
  for (const vin of Object.values(v.vinculos)) {
    const p = v.pessoas[vin.pessoaId]; if (!p) { sai.push('vínculo sem pessoa'); continue; }
    const ip = (v.t - p.tNasc) / 12;
    if (vin.romance && !p.vivo && vin.romance.estagio !== 'ex' && vin.romance.fim !== 'morte') sai.push(`romance com quem morreu: ${vin.romance.estagio}`);
    if (vin.romance && ip < 14 && i > 17) sai.push(`romance com criança: ${ip.toFixed(1)} × ${i}`);
    if (vin.romance && i >= 21 && ip < 18) sai.push(`romance de adulto com menor: ${ip.toFixed(1)} × ${i}`);
    if (vin.romance && vin.parentesco && vin.parentesco !== 'conjuge' as never) sai.push(`romance com parente: ${vin.parentesco}`);
    if (p.vivo && ip > 118) sai.push(`pessoa com ${Math.floor(ip)} anos`);
    if (p.vivo && ip < -0.01) sai.push('pessoa que não nasceu');
    if (!p.vivo && vin.convivio.includes('casa')) sai.push(`mora com quem morreu (${vin.parentesco ?? 'outro'})`);
    if (vin.parentesco === 'filho' && !(p as { adotado?: boolean }).adotado && p.genitores?.includes('eu') && p.tNasc - v.eu.tNasc < 12 * 12) sai.push(`filho nascido quando tinha ${((p.tNasc - v.eu.tNasc) / 12).toFixed(1)}`);
    if ((vin.parentesco === 'mae' || vin.parentesco === 'pai') && v.eu.tNasc - p.tNasc < 12 * 13) sai.push(`${vin.parentesco} jovem demais`);
    for (const [k, x] of Object.entries({ proximidade: vin.proximidade, tensao: vin.tensao, confianca: vin.confianca })) if (x < 0 || x > 100) sai.push(`${k} fora de 0–100`);
  }
  for (const [k, x] of Object.entries({ saude: v.corpo.saude, forma: v.corpo.forma, felicidade: v.mente.felicidade, estresse: v.mente.estresse })) if (typeof x === 'number' && (x < 0 || x > 100)) sai.push(`${k} fora de 0–100: ${x}`);
  if (v.justica?.prisao && v.trabalho.atual) sai.push('preso com emprego');
  if (i < 13 && v.trabalho.atual) sai.push(`emprego aos ${i}`);
}

function acoes(v: Vida, r: Rng, veia: number): Acao[] {
  const s: Acao[] = [];
  const gente = Object.values(v.vinculos).filter(x => v.pessoas[x.pessoaId]?.vivo);
  for (let k = 0; k < 3 && gente.length; k++) { const id = r.pick(gente).pessoaId; const op = interacoesPara(v, id).filter(x => disponibilidadeInteracao(v, id, x.id).grau === 'permitido'); if (op.length) s.push({ tipo: 'pessoa', pessoaId: id, interacao: r.pick(op).id }); }
  if (r.chance(0.3)) s.push({ tipo: 'cuidar', cuidado: r.pick(['descansar', 'consulta', 'parar_fumar', 'beber_menos'] as const) });
  if (v.caminhos.oportunidades.length && r.chance(0.6)) s.push({ tipo: 'oportunidade', id: r.pick(v.caminhos.oportunidades).id, aceitar: r.chance(0.7) });
  if (r.chance(0.2)) s.push({ tipo: 'enem' });
  if (r.chance(0.1)) s.push({ tipo: 'adotar' });
  if (r.chance(0.15)) s.push({ tipo: 'candidatar', ocupacaoId: r.pick(['garcom', 'atendente', 'policial', 'professor', 'comissario_bordo', 'recreador', 'bombeiro_civil', 'motorista', 'pedreiro']) });
  if (idade(v) >= 18 && r.chance(0.15)) s.push({ tipo: 'sair_de_casa', modeloId: 'kitnet' });
  if (r.chance(0.03)) s.push({ tipo: 'aposentar' });
  // A veia da vida: um terço vai para o crime, um terço para a política, um terço para a fé (e todas bebem, têm bicho e casa).
  const P = (op: Record<string, unknown>) => s.push({ tipo: 'personalizar', op } as unknown as Acao);
  if (idade(v) >= 16 && veia === 0) {
    P({ o: 'crime40', acao: 'procurar' }); P({ o: 'crime40', acao: 'entrar', carreira: r.pick(['ladrao', 'assaltante', 'matador', 'traficante', 'estelionatario', 'contrabandista', 'agiota', 'bicheiro', 'miliciano']) });
    for (const q of (v.crime40?.propostas ?? []).slice(0, 2)) P({ o: 'crime40', acao: 'trabalho', proposta: q.id, plano: r.pick(['cuidadoso', 'rapido']), confronto: r.chance(0.5), equipe: r.chance(0.5) });
    P({ o: 'crime40', acao: 'recrutar', carreira: Object.keys(v.crime40?.carreiras ?? {})[0] ?? 'ladrao' });
    s.push({ tipo: 'crime', acao: { area: 'justica', oque: r.pick(['advogado_cedo', 'estrategia_contestar', 'audiencia_comparecer', 'audiencia_faltar', 'recorrer', 'apresentar_se'] as const) } });
    s.push({ tipo: 'crime', acao: { area: 'rumo', oque: r.pick(['moita', 'fundo', 'sair_aos_poucos'] as const) } });
  }
  if (idade(v) >= 16 && veia === 1) for (const oque of ['aproximar', 'filiar', 'comunidade', 'candidatura', 'bases', 'propostas'] as const) if (r.chance(0.6)) s.push({ tipo: 'politica', oque } as Acao);
  if (idade(v) >= 12 && veia === 2) {
    s.push({ tipo: 'religiao16', oque: { op: 'entrar', tradicao: r.pick(['catolica', 'evangelica', 'umbanda', 'budismo', 'espirita', 'judaismo'] as const) } }, { tipo: 'religiao16', oque: { op: 'gesto', g: r.pick(['formar', 'servir', 'acolher'] as const) } }, { tipo: 'religiao16', oque: { op: 'avancar' } });
    P({ o: 'fe57', acao: 'prometer', paga: r.pick(['jornada', 'doacao', 'servico']) }); P({ o: 'fe57', acao: 'pagar' });
  }
  if (r.chance(0.3)) P({ o: 'vicio', substancia: r.pick(['alcool', 'cigarro']), acao: r.pick(['usar', 'usar', 'parar']) });
  if (idade(v) > 25 && r.chance(0.2)) P({ o: 'familia57', acao: 'testamento', modelo: 'igual' });
  for (const x of gente) if (x.parentesco === 'pet' && r.chance(0.4)) s.push({ tipo: 'pet65', petId: x.pessoaId, op: r.pick(['passear', 'brincar', 'truque', 'banho', 'vacina', 'castrar', 'parque', 'hotel'] as const) });
  if (v.justica?.prisao) s.push({ tipo: 'prisao', oque: r.pick(['estudar', 'trabalhar', 'conviver', 'visitas', 'defensoria', 'cartas', 'fugir'] as const) });
  return s;
}

describe('VIDA 66 · auditoria da vida', () => {
  it('vidas ao acaso não se contradizem', { timeout: (SEG + 90) * 1000 }, () => {
    const achados = new Map<string, string>(); const feitas = new Map<string, number>(); let vidas = 0, anos = 0;
    const guardar = (sai: string[], quem: string) => { for (const x of sai) { const ch = x.replace(/\d+/g, '#').slice(0, 70); if (!achados.has(ch)) achados.set(ch, `[${quem}] ${x}`); } };
    const fim = Date.now() + SEG * 1000;
    for (let s = INICIO; Date.now() < fim; s++) {
      const [onde, ano] = LUGARES[s % LUGARES.length]; const cidade = onde.length === 2 ? cidadesDoPais(onde)[0].id : onde; const r = criarRng(6600 + s); const quem = `${cidade} ${ano} s${s}`;
      let v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: s % 2 ? 'feminino' : 'masculino', municipioId: cidade, ano, era: ano < 2010, semente: 660000 + s });
      entrarNaVida(v); vidas++;
      const vistas = new Set<unknown>();
      const olhar = (rotulo: string) => {
        const sai: string[] = [];
        for (const e of v.biografia.slice(-25)) { const ch = `${e.t}|${e.texto}`; if (!vistas.has(ch)) { vistas.add(ch); if (e.t >= v.t - 14) textos(v, e.texto, 'biografia', sai); } }
        // Quem já morreu não volta numa decisão (fora a despedida e o luto).
        if (v.momento && v.momento.tema !== 'perda') for (const [papel, id] of Object.entries(v.momento.papeis)) { const p = v.pessoas[id]; if (p && !p.vivo && papel !== 'falecido') sai.push(`morto em cena: ${v.momento.situacaoId}/${papel}, morreu há ${v.t - (p.tMorte ?? 0)} meses: ${v.momento.texto.slice(0, 140)}`); }
        if (v.momento) { textos(v, `${v.momento.titulo ?? ''} — ${v.momento.texto ?? ''}`, `momento ${v.momento.id}`, sai); for (const o of v.momento.opcoes) textos(v, [o.texto, o.detalhe, o.bloqueio].filter(Boolean).join(' | '), `opção ${v.momento.id}/${o.id}`, sai); }
        guardar(sai, `${quem} ${idade(v)}a ${rotulo}`);
      };
      const decidir = () => { for (let k = 0; k < 12 && v.momento && !v.morte; k++) { olhar('decisão'); const livres = v.momento.opcoes.filter(o => !o.bloqueio); v = executar(v, { tipo: 'decidir', opcaoId: r.pick(livres.length ? livres : v.momento.opcoes).id }).vida; } };
      try {
        for (let k = 0; k < 105 && !v.morte && Date.now() < fim; k++) {
          for (const a of acoes(v, r, Math.floor(s / 2) % 4)) { const x = executar(v, a); v = x.vida; if (process.env.SIM66) feitas.set(`${a.tipo}`, (feitas.get(a.tipo) ?? 0) + 1); const sai: string[] = []; for (const msg of [x.aviso?.texto, x.resultado, x.titulo]) if (msg) textos(v, msg, `ação ${a.tipo}/${(a as { interacao?: string }).interacao ?? ''}`, sai); guardar(sai, `${quem} ${idade(v)}a`); decidir(); if (v.morte) break; }
          if (v.morte) break;
          v = avancarAno(v).vida; anos++; decidir(); olhar('ano');
          const sai: string[] = []; if (!v.morte) coerente(v, sai); guardar(sai, `${quem} ${idade(v)}a`);
        }
        if (!v.morte && Date.now() < fim) guardar([`não morreu aos ${idade(v)}`], quem);
      } catch (e) { guardar([`QUEBROU: ${(e as Error).message} ${(e as Error).stack?.split('\n')[1]}`], `${quem} ${idade(v)}a`); }
    }
    console.log(`SIM66 ${vidas} vidas, ${anos} anos` + [...achados.values()].map(x => `\n· ${x}`).join(""));
    expect([...achados.values()]).toEqual([]);
  });
});

describe('VIDA 66 · o que a auditoria corrigiu', () => {
  const casada = (meses: number) => { const v = adulto(40, { semente: 66 }); const { p, vin } = comParceiro(v, { anos: 5 }); vin.romance!.tEstagio = v.t - meses; vin.historia = [{ t: v.t - meses, texto: 'Casaram-se.', tipo: 'casamento', peso: 3 }]; return { v, p, vin }; };

  it('no ano do casamento não há bodas, e o viúvo recente não lê "1 de casamento"', () => {
    const a = casada(5); expect(ocasioesDoPresente(a.v, a.p.id).some(o => o.id === 'bodas')).toBe(false);
    const b = casada(30); expect(ocasioesDoPresente(b.v, b.p.id).find(o => o.id === 'bodas')?.nome).toContain('2 anos');
    registrarMortes(a.v, criarRng(1), [{ p: a.p, vin: a.vin, causa: 'coração' }], () => {});
    const texto = a.v.biografia.map(e => e.texto).find(t => t.includes(`${a.p.nome} morreu`))!;
    expect(texto).toBeTruthy(); expect(texto).not.toContain('de casamento');
  });

  it('quem morre num serviço do crime sai da casa e do casamento', () => {
    const { v, p, vin } = casada(30); p.vivo = false; p.tMorte = v.t;
    encerrarLacosDoMorto(v, p);
    expect(vin.convivio).toEqual([]); expect(vin.romance?.fim).toBe('morte'); expect(parceiro(v)).toBeFalsy();
  });

  it('enquanto o celular é raridade, o do castigo é o telefone; o que se ganha continua celular', () => {
    const v = criarVida({ nome: 'Rita', sobrenome: 'Lima', genero: 'feminino', municipioId: cidadesDoPais('US')[0].id, ano: 1970, era: true, semente: 669519 }); entrarNaVida(v); v.t = 1985 * 12;
    if (!v.era) throw new Error('a vida do teste precisa ser histórica');
    expect(textoDaEpoca(v, 'Reclamou da bagunça e do celular.')).toBe('Reclamou da bagunça e do telefone.');
    expect(textoDaEpoca(v, 'Ganhou o primeiro celular.')).toBe('Ganhou o primeiro celular.');
    v.t = 2012 * 12; expect(textoDaEpoca(v, 'Reclamou do celular.')).toBe('Reclamou do celular.');
  });

  it('um ano é "1 ano"', () => { expect([emAnos(0), emAnos(1), emAnos(7)]).toEqual(['1 ano', '1 ano', '7 anos']); });
});
