/**
 * VIDA 53 · O QUE MUDOU. "Em situações importantes, eu clico numa opção e parece que ela não muda." As escolhas mexiam
 * em números que a tela nunca mostrava (a relação com a pessoa, a torcida, a confiança de quem nomeou, a pressão da
 * diretoria), e o resultado aparecia só num aviso de quatro segundos. Agora, toda ação passa por aqui: um retrato
 * antes, outro depois, e a diferença dita em palavras — "Mais perto de Ana", "A torcida: bem mais a favor",
 * "A pressão da diretoria: um pouco maior" — ou em números, quando o número é o que se vê (os seguidores).
 *
 * Os valores de 0 a 100 do jogo nunca aparecem como número (a relação não tem nota; a pressão, o vestiário, a torcida
 * são escondidos por desenho): diz-se a direção e o tamanho. Um sistema dos pacotes de extensão registra o seu medidor
 * com `registrarMedidor53`.
 */
import type { Vida } from '../tipos';

/** `sobe` (VIDA 77): para onde o número foi. A cor diz se é bom; a seta diz a direção (antes, o estresse que caía vinha com a seta para cima). */
export interface Delta53 { texto: string; tom: 'bom' | 'ruim'; sobe?: boolean }

interface Medida { rotulo: string; valor: number; /** sobe = bom? */ bom: boolean; tipo: 'escala' | 'contagem'; frase?: (subiu: boolean, quanto: string) => string }
type Leitor = (v: Vida) => Record<string, Medida>;

const LEITORES: Leitor[] = [];
export function registrarMedidor53(f: Leitor): void { if (!LEITORES.includes(f)) LEITORES.push(f); }

const escala = (rotulo: string, valor: number | undefined, bom = true, frase?: Medida['frase']): Medida | undefined =>
  typeof valor === 'number' && Number.isFinite(valor) ? { rotulo, valor, bom, tipo: 'escala', ...(frase ? { frase } : {}) } : undefined;

function somaSeguidores(v: Vida): number {
  let s = 0;
  for (const c of Object.values(v.redes?.contas ?? {})) if (c && c.apagada === undefined) s += Math.max(0, c.seguidores - (c.comprados ?? 0));
  return s;
}

/** Os medidores da base do jogo. */
registrarMedidor53(v => {
  const out: Record<string, Medida | undefined> = {
    humor: escala('O humor', v.mente.felicidade, true, (s, q) => (s ? `Ânimo ${q} melhor` : `Ânimo ${q} pior`)),
    estresse: escala('O estresse', v.mente.estresse, false, (s, q) => (s ? `Estresse ${q} maior` : `Estresse ${q} menor`)),
    saude: escala('A saúde', v.corpo.saude, true, (s, q) => (s ? `Saúde ${q} melhor` : `Saúde ${q} pior`)),
    fama: escala('A fama', v.notoriedade?.valor, true, (s, q) => (s ? `Mais conhecido: ${q}` : `Menos conhecido: ${q}`))
  };
  const seg = somaSeguidores(v);
  if (seg > 0 || v.redes) out.seguidores = { rotulo: 'Seguidores', valor: seg, bom: true, tipo: 'contagem' };
  const p = v.caminhos.politica;
  if (p && p.fase !== 'encerrada') {
    out.pol_apoio = escala('O apoio político', p.apoio, true, (s, q) => (s ? `Apoio político ${q} maior` : `Apoio político ${q} menor`));
    out.pol_nome = escala('O nome na política', p.reputacao, true, (s, q) => (s ? `Nome na política ${q} mais forte` : `Nome na política ${q} mais fraco`));
    out.pol_desgaste = escala('O desgaste', p.desgaste, false, (s, q) => (s ? `Desgaste ${q} maior` : `Desgaste ${q} menor`));
    if (p.mandato) out.pol_aprov = escala('A aprovação', p.mandato.aprovacao, true, (s, q) => (s ? `Aprovação do mandato ${q} maior` : `Aprovação do mandato ${q} menor`));
  }
  const g = v.pol41?.governo;
  if (g) {
    out.gov_conf = escala('A confiança de quem nomeou', g.confianca, true, (s, q) => (s ? `Quem nomeou confia ${q} mais` : `Quem nomeou confia ${q} menos`));
    out.gov_verba = escala('A verba da pasta', g.verba, true, (s, q) => (s ? `Verba da pasta ${q} maior` : `Verba da pasta ${q} menor`));
  }
  const esp = v.c42?.esp;
  if (esp) {
    out.esp_torcida = escala('A torcida', esp.torcida, true, (s, q) => (s ? `A torcida ${q} mais a favor` : `A torcida ${q} mais contra`));
    out.esp_conf = escala('A confiança do técnico', esp.confianca, true, (s, q) => (s ? `O técnico confia ${q} mais` : `O técnico confia ${q} menos`));
    out.esp_moral = escala('O lugar no vestiário', esp.moral, true, (s, q) => (s ? `Mais respeito no vestiário (${q})` : `Menos respeito no vestiário (${q})`));
  }
  const tec = v.caminhos.tecnico?.passagens?.find(x => x.ate === undefined);
  if (tec) {
    out.tec_pressao = escala('A pressão da diretoria', tec.pressao, false, (s, q) => (s ? `Pressão da diretoria ${q} maior` : `Pressão da diretoria ${q} menor`));
    out.tec_vest = escala('O vestiário', tec.vestiario, true, (s, q) => (s ? `Vestiário ${q} mais com você` : `Vestiário ${q} menos com você`));
  }
  // As pessoas: a relação dita em palavras (sem nota, como o laço pede).
  for (const [id, vin] of Object.entries(v.vinculos ?? {})) {
    const pe = v.pessoas[id];
    if (!pe || pe.tMorte !== undefined || !vin) continue;
    const nome = pe.nome.split(' ')[0];
    out[`prox:${id}`] = escala(`Proximidade com ${nome}`, vin.proximidade, true, (s, q) => (s ? `${q === 'um pouco' ? 'Um pouco mais' : q === 'bem' ? 'Bem mais' : 'Muito mais'} perto de ${nome}` : `${q === 'um pouco' ? 'Um pouco mais' : q === 'bem' ? 'Bem mais' : 'Muito mais'} longe de ${nome}`));
    out[`conf:${id}`] = escala(`Confiança de ${nome}`, vin.confianca, true, (s, q) => (s ? `${nome} confia ${q} mais em você` : `${nome} confia ${q} menos em você`));
    out[`tens:${id}`] = escala(`Tensão com ${nome}`, vin.tensao, false, (s, q) => (s ? `Tensão com ${nome} ${q} maior` : `Tensão com ${nome} ${q} menor`));
  }
  return Object.fromEntries(Object.entries(out).filter(([, m]) => m)) as Record<string, Medida>;
});

export type Retrato53 = Record<string, Medida>;

export function retrato53(v: Vida): Retrato53 {
  const out: Retrato53 = {};
  for (const f of LEITORES) {
    try { Object.assign(out, f(v)); } catch { /* um sistema que não existe nesta vida não mede */ }
  }
  return out;
}

const tamanho = (d: number) => (d < 5 ? 'um pouco' : d < 12 ? 'bem' : 'muito');
const fmtN = (n: number) => (n >= 1e6 ? `${(n / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi` : n >= 1e4 ? `${Math.round(n / 1e3)} mil` : n.toLocaleString('pt-BR'));

/** O que mudou entre os dois retratos (o mais importante primeiro; no máximo oito). */
export function comparar53(antes: Retrato53 | undefined, v: Vida): Delta53[] {
  if (!antes) return [];
  const depois = retrato53(v);
  const out: { d: Delta53; peso: number; laco?: string }[] = [];
  for (const [k, a] of Object.entries(antes)) {
    const b = depois[k];
    if (!b) continue;
    const d = b.valor - a.valor;
    if (a.tipo === 'contagem') {
      if (Math.abs(d) < Math.max(20, a.valor * 0.01)) continue;
      const bom = d > 0 === a.bom;
      out.push({ d: { texto: `${a.rotulo}: ${d > 0 ? '+' : '−'}${fmtN(Math.abs(Math.round(d)))} (agora ${fmtN(Math.round(b.valor))})`, tom: bom ? 'bom' : 'ruim', sobe: d > 0 }, peso: 50 });
      continue;
    }
    if (Math.abs(d) < 2) continue;
    const subiu = d > 0;
    const q = tamanho(Math.abs(d));
    out.push({ d: { texto: a.frase ? a.frase(subiu, q) : `${a.rotulo}: ${q} ${subiu ? 'maior' : 'menor'}`, tom: subiu === a.bom ? 'bom' : 'ruim', sobe: subiu }, peso: Math.abs(d) + (k.includes(':') ? 5 : 0), ...(k.startsWith('prox:') ? { laco: `${subiu}${q}` } : {}) });
  }
  // VIDA 71: a mesma mudança com quatro ou mais pessoas é uma linha só ("Um pouco mais perto de 9 pessoas").
  for (const laco of new Set(out.map(x => x.laco))) {
    const iguais = laco ? out.filter(x => x.laco === laco) : [];
    if (iguais.length < 4) continue;
    const um = iguais[0], corte = um.d.texto.lastIndexOf(' de ');
    if (corte < 0) continue;
    for (const x of iguais) out.splice(out.indexOf(x), 1);
    out.push({ d: { ...um.d, texto: `${um.d.texto.slice(0, corte)} de ${iguais.length} pessoas` }, peso: um.peso + 1 });
  }
  return out.sort((x, y) => y.peso - x.peso).slice(0, 8).map(x => x.d);
}
