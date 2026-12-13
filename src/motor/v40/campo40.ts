/**
 * VIDA 40 · item 7 — A VIDA NO CAMPO, além do negócio da fazenda. A VIDA 18–30 fez da propriedade rural um negócio
 * completo (plantar, criar, máquinas, cooperativa, seguro, festas para ir); faltava o dia a dia de quem vive na roça:
 *
 *   A LIDA       tirar o leite, montar a cavalo, pescar no açude, cuidar da horta e do pomar, consertar a cerca e lidar
 *                com o gado — cada uma pede o que existe na propriedade (a vaca, o cavalo, a represa, a horta) e tem efeito
 *                no corpo, na cabeça, no dinheiro, ou na própria fazenda
 *   A COMUNIDADE o mutirão (os vizinhos com nome viram compadres), a banca na feira do produtor
 *   AS PROVAS    competir no rodeio, no laço, no tambor ou na vaquejada (Nordeste): a montaria se aprende com o tempo,
 *                o prêmio é pequeno, a queda é de verdade
 *   A CAÇA       só onde a lei deixa: no Brasil, o controle do javali com autorização do Ibama (Instrução Normativa 3/2013);
 *                nos Estados Unidos e no Canadá, a temporada com licença. No resto, não aparece
 *   A LIDA DO ANO as situações que o campo traz (a geada, a seca, a onça no gado, o vizinho que avançou a cerca, o
 *                granizo, a enchente do rio) — cada uma com escolhas, custo e consequência, resolvidas na tela
 *
 * Quem vive no campo: quem mora numa propriedade rural, quem vive de produzir ou quem está passando a temporada nela.
 * Sorteios derivados (`rngDe`).
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { bloqueio, PERMITIDO, podeTentar, type Veredito } from '../plausibilidade';
import { escrever, idade } from '../nucleo';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { criarPessoa, vincular } from '../pessoas';
import { regiaoRural, todasAsPropriedades, qtdEstrutura, custoLocal, type PropriedadeRural18 } from '../v18/rural/fazenda18';
import { machucarNaBriga } from '../sistemas/lesoes';
import { cacaAqui40, disponibilidadeArmas40, fazerArmas40 } from './armas40';

export type LidaId40 = 'ordenhar' | 'cavalgar' | 'pescar' | 'horta' | 'cerca' | 'mutirao' | 'feira' | 'caca';
export type Prova40 = 'rodeio' | 'laco' | 'tambor' | 'vaquejada';
export type OpCampo40 =
  | { o: 'campo40'; acao: 'lida'; lida: LidaId40 }
  | { o: 'campo40'; acao: 'competir'; prova: Prova40 }
  | { o: 'campo40'; acao: 'responder'; id: string; opcao: string };

export interface SituacaoDoCampo40 { id: string; tipo: string; titulo: string; texto: string; opcoes: { id: string; texto: string; dica: string }[]; t: number }
export interface Campo40 {
  /** A montaria (0..100): sobe com o cavalo e as provas. */
  montaria: number;
  provas: number; premios: number; quedas: number;
  compadres: string[];
  /** O que já se fez em cada ano (uma vez por ano cada lida; as provas, até três). */
  feito?: { ano: number; lidas: LidaId40[]; provas: number };
  situacoes: SituacaoDoCampo40[];
  historico: { t: number; texto: string }[];
}

const ano = (v: Vida) => anoDe(v.t);
const garantir = (v: Vida): Campo40 => (v.campo40 ??= { montaria: 10, provas: 0, premios: 0, quedas: 0, compadres: [], situacoes: [], historico: [] });
const feitoDoAno = (c: Campo40, a: number) => (c.feito && c.feito.ano === a ? c.feito : (c.feito = { ano: a, lidas: [], provas: 0 }));
const nota = (c: Campo40, t: number, texto: string) => { c.historico.push({ t, texto }); if (c.historico.length > 40) c.historico.splice(0, c.historico.length - 40); };

/** A propriedade onde se vive (ou se passa a temporada), quando há. */
export function propriedadeDoCampo40(v: Vida): PropriedadeRural18 | undefined {
  const lista = todasAsPropriedades(v);
  const mora = lista.find(x => x.imovel && v.moradia.imovelId === x.imovel.id);
  if (mora) return mora.p;
  if (v.trabalho.atual?.ocupacaoId === 'produtor_rural' || v.caminhos.rural) return lista.find(x => x.p.uso === 'producao')?.p ?? lista[0]?.p;
  if (v.fatos[`temporada18:${ano(v)}`] !== undefined) return lista[0]?.p;
  return undefined;
}
export const vivenoCampo40 = (v: Vida) => !!propriedadeDoCampo40(v);

const temRebanho = (p: PropriedadeRural18, e: string) => p.rebanhos.some(r => r.especie === e && r.cabecas > 0);
const temHorta = (p: PropriedadeRural18) => p.talhoes.some(t => t.cultura === 'horta' || t.cultura === 'frutas');
// VIDA 40 (armas): a caça segue a lei do lugar e da época, pede arma longa registrada e licença (armas40).
const podeCacar = (v: Vida) => cacaAqui40(v).pode;

export const LIDAS40: Record<LidaId40, { nome: string; sobre: string }> = {
  ordenhar: { nome: 'Tirar o leite de madrugada', sobre: 'Antes do sol: o balde, o bezerro amarrado, o café depois.' },
  cavalgar: { nome: 'Montar a cavalo pela propriedade', sobre: 'Ver as cercas, o pasto e a água a cavalo. A montaria melhora.' },
  pescar: { nome: 'Pescar no açude', sobre: 'Uma tarde de vara e silêncio; às vezes, a janta.' },
  horta: { nome: 'Cuidar da horta e do pomar', sobre: 'Terra na mão: menos feira no mês, mais saúde.' },
  cerca: { nome: 'Consertar a cerca e lidar com o gado', sobre: 'Trabalho pesado de um dia: o rebanho não foge, a peãozada respeita.' },
  mutirao: { nome: 'Chamar um mutirão com os vizinhos', sobre: 'Um dia de trabalho junto e um almoço grande: vizinho vira compadre.' },
  feira: { nome: 'Vender na feira do produtor', sobre: 'Banca no sábado de manhã: o que sobrou da horta e do quintal vira dinheiro.' },
  caca: { nome: 'Sair para caçar', sobre: 'Só com licença e onde a lei permite.' }
};
export const PROVAS40: Record<Prova40, { nome: string; premio: number; risco: number }> = {
  rodeio: { nome: 'Montaria em touro no rodeio', premio: 3000, risco: 0.22 },
  laco: { nome: 'Prova de laço', premio: 1800, risco: 0.08 },
  tambor: { nome: 'Três tambores', premio: 1500, risco: 0.06 },
  vaquejada: { nome: 'Vaquejada (a dupla na faixa)', premio: 2500, risco: 0.12 }
};

export function lidasPossiveis40(v: Vida): LidaId40[] {
  const p = propriedadeDoCampo40(v);
  if (!p) return [];
  const out: LidaId40[] = ['cerca', 'mutirao'];
  if (temRebanho(p, 'leite')) out.unshift('ordenhar');
  if (temRebanho(p, 'cavalos') || qtdEstrutura(p, 'cocheiras') > 0) out.push('cavalgar');
  if (qtdEstrutura(p, 'represa') > 0 || qtdEstrutura(p, 'tanques') > 0 || temRebanho(p, 'tilapia') || temRebanho(p, 'tambaqui')) out.push('pescar');
  if (temHorta(p) || p.uso === 'residencia') out.push('horta', 'feira');
  if (podeCacar(v)) out.push('caca');
  return out;
}
export function provasPossiveis40(v: Vida): Prova40[] {
  const p = propriedadeDoCampo40(v);
  if (!p || !(temRebanho(p, 'cavalos') || qtdEstrutura(p, 'cocheiras') > 0)) return [];
  return regiaoRural(v.moradia.municipioId) === 'Nordeste' ? ['vaquejada', 'laco', 'tambor'] : ['rodeio', 'laco', 'tambor'];
}

export function disponibilidadeCampo40(v: Vida, op: OpCampo40): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const p = propriedadeDoCampo40(v);
  if (!p) return bloqueio('impossivel', 'Isso é de quem vive no campo.');
  const c = v.campo40;
  const f = c?.feito?.ano === ano(v) ? c.feito : undefined;
  if (op.acao === 'responder') return c?.situacoes.some(s => s.id === op.id && s.opcoes.some(o => o.id === op.opcao)) ? PERMITIDO : bloqueio('impossivel', 'Isso já foi resolvido.');
  if (op.acao === 'competir') {
    if (idade(v) < 16) return bloqueio('requisito', 'As provas pedem 16 anos (e a autorização dos pais até os 18).');
    if (!provasPossiveis40(v).includes(op.prova)) return bloqueio('requisito', 'Precisa de cavalo (e, para a vaquejada, de estar no Nordeste).');
    if ((f?.provas ?? 0) >= 3) return bloqueio('incompativel', 'Três provas por ano já é o calendário inteiro.');
    return PERMITIDO;
  }
  if (!lidasPossiveis40(v).includes(op.lida)) return bloqueio('requisito', op.lida === 'caca' ? 'Aqui a caça é proibida ou muito restrita.' : 'A propriedade não tem o que isso pede.');
  if (f?.lidas.includes(op.lida)) return bloqueio('incompativel', 'Já fez isso este ano.');
  if (op.lida === 'caca') { const d = disponibilidadeArmas40(v, { o: 'armas40', acao: 'cacar' }); if (!podeTentar(d)) return d; }
  if (idade(v) < 10 && (op.lida === 'cerca' || op.lida === 'ordenhar')) return bloqueio('requisito', 'Ainda é pequeno para isso: ajuda olhando.');
  return PERMITIDO;
}

export function fazerCampo40(v: Vida, op: OpCampo40): string {
  const c = garantir(v);
  const a = ano(v);
  const f = feitoDoAno(c, a);
  const p = propriedadeDoCampo40(v)!;
  const r = rngDe(v.id, 'campo40', op.acao, a, f.lidas.length + f.provas);
  const k = custoLocal(v.moradia.municipioId);
  if (op.acao === 'responder') return responder(v, c, op.id, op.opcao);
  if (op.acao === 'competir') {
    f.provas++; c.provas++;
    const pr = PROVAS40[op.prova];
    c.montaria = clamp(c.montaria + 4);
    const chance = clamp(0.08 + c.montaria / 160 + (v.corpo.forma - 50) / 300, 0.05, 0.75);
    if (r.chance(pr.risco * (1.2 - c.montaria / 150))) {
      c.quedas++;
      const lesao = machucarNaBriga(v, r, op.prova === 'rodeio' ? 2 : 1);
      nota(c, v.t, `Caiu na ${pr.nome.toLowerCase()}.`);
      return `${pr.nome}: a queda veio antes do apito.${lesao ? ' Machucou de verdade.' : ' Levantou da areia com a arquibancada aplaudindo.'}`;
    }
    if (r.chance(chance)) {
      const premio = Math.round(pr.premio * k / 10) * 10;
      v.financas.conta += premio; c.premios++;
      v.mente.felicidade = clamp(v.mente.felicidade + 5);
      nota(c, v.t, `Venceu a ${pr.nome.toLowerCase()} (${fmt(premio)}).`);
      if (c.premios === 1) escrever(v, { texto: `O primeiro prêmio numa prova: ${pr.nome.toLowerCase()}, ${fmt(premio)} e a fivela.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
      return `${pr.nome}: o melhor tempo da tarde. ${fmt(premio)} e a fivela.`;
    }
    v.mente.felicidade = clamp(v.mente.felicidade + 2);
    return `${pr.nome}: uma passagem limpa, sem prêmio. A montaria vai ficando sua.`;
  }
  f.lidas.push(op.lida);
  switch (op.lida) {
    case 'ordenhar':
      v.mente.estresse = clamp(v.mente.estresse - 2); v.corpo.forma = clamp(v.corpo.forma + 1);
      return 'De madrugada, no curral: o leite morno no balde, a vaca paciente, o dia começando antes de todo mundo.';
    case 'cavalgar':
      c.montaria = clamp(c.montaria + 6); v.mente.estresse = clamp(v.mente.estresse - 3); v.mente.felicidade = clamp(v.mente.felicidade + 2);
      return 'Uma volta inteira na propriedade a cavalo: a cerca do fundo, a aguada, o pasto que pede descanso.';
    case 'pescar': {
      v.mente.estresse = clamp(v.mente.estresse - 4);
      const peixe = r.chance(0.6);
      return peixe ? 'Três tilápias no balde e o sol baixando no açude: a janta resolvida.' : 'Nem uma beliscada. A tarde valeu do mesmo jeito.';
    }
    case 'horta': {
      const economia = Math.round(120 * k / 10) * 10;
      v.financas.conta += economia; v.corpo.saude = clamp(v.corpo.saude + 1);
      return `Alface, couve, tomate e as laranjas do pé: uns ${fmt(economia)} a menos no mercado do mês.`;
    }
    case 'cerca': {
      v.corpo.forma = clamp(v.corpo.forma + 2); v.mente.estresse = clamp(v.mente.estresse + 1);
      for (const rb of p.rebanhos) rb.sanidade = clamp(rb.sanidade + 2);
      return 'Um dia de arame, mourão e gado no curral: o rebanho fica onde deve, e a peãozada viu quem pôs a mão na massa.';
    }
    case 'mutirao': {
      const custo = Math.round(400 * k / 10) * 10;
      v.financas.conta -= custo;
      let quem: string | undefined;
      if (c.compadres.length < 4) {
        const rr = rngDe(v.id, 'campo40:compadre', a);
        const pe = criarPessoa(v, rr, { idade: clamp(idade(v) + rr.int(-10, 15), 20, 80), municipioId: v.moradia.municipioId, ocupacao: 'produtor da vizinhança' });
        vincular(v, pe, { origem: 'apresentado', proximidade: 45, estagio: 'amigo' });
        c.compadres.push(pe.id); quem = pe.nome;
      }
      v.mente.felicidade = clamp(v.mente.felicidade + 3);
      return `Mutirão para o paiol: dez vizinhos, um porco no rolete (${fmt(custo)}) e o trabalho de um mês feito num sábado.${quem ? ` ${quem} ficou até o fim — compadre daqui para a frente.` : ''}`;
    }
    case 'feira': {
      const ganho = Math.round((200 + r.next() * 300) * k / 10) * 10;
      v.financas.conta += ganho;
      return `Banca na feira do produtor: queijo, ovos, verdura e doce de leite. ${fmt(ganho)} no bolso e freguês novo.`;
    }
    case 'caca': return fazerArmas40(v, { o: 'armas40', acao: 'cacar' });
  }
}

/* ------------------------------------------------------------------ a lida do ano: as situações */

interface Molde {
  tipo: string; mes: number[]; regioes?: string[]; titulo: string; texto: string; opcoes: { id: string; texto: string; dica: string }[];
  /** VIDA 53: a memória (anos até voltar; uma vez na vida). */
  espera?: number; unica?: boolean;
}
const MOLDES: Molde[] = [
  { tipo: 'geada', mes: [5, 6, 7], regioes: ['Sul', 'Sudeste'], titulo: 'Previsão de geada', texto: 'O rádio avisou: geada forte nas próximas noites. O café e a horta estão expostos.',
    opcoes: [{ id: 'proteger', texto: 'Cobrir o que der e fazer fogo nas bordas', dica: 'Custa uma noite em claro e algum dinheiro; salva parte.' }, { id: 'esperar', texto: 'Rezar e esperar', dica: 'De graça; pode perder muito.' }] },
  { tipo: 'seca', mes: [8, 9, 10], titulo: 'A seca apertou', texto: 'Faz meses que não chove. O açude baixou e o pasto amarelou.',
    opcoes: [{ id: 'racao', texto: 'Comprar ração e caminhão-pipa', dica: 'Caro, mas o rebanho aguenta.' }, { id: 'vender', texto: 'Vender parte do gado antes que emagreça', dica: 'Entra dinheiro, a criação diminui.' }, { id: 'aguentar', texto: 'Aguentar', dica: 'Sem gasto; o gado sofre.' }] },
  { tipo: 'onca', mes: [1, 2, 3, 4, 10, 11], regioes: ['Centro-Oeste', 'Norte'], titulo: 'Onça no gado', texto: 'Apareceu um bezerro morto no fundo da mata, com marca de onça. A onça-pintada é protegida por lei.',
    opcoes: [{ id: 'cerca', texto: 'Reforçar a cerca e recolher o gado à noite', dica: 'Custa trabalho e dinheiro; a convivência é a saída legal.' }, { id: 'ibama', texto: 'Avisar o órgão ambiental e pedir orientação', dica: 'Lento, mas certo.' }, { id: 'abater', texto: 'Mandar matar a onça', dica: 'Crime ambiental: multa e processo se alguém souber.' }] },
  { tipo: 'divisa', mes: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], titulo: 'O vizinho avançou a cerca', texto: 'A cerca nova do vizinho entrou uns vinte metros na sua terra. Ele jura que a divisa é ali.',
    opcoes: [{ id: 'conversar', texto: 'Conversar com o vizinho, com o mapa na mão', dica: 'Pode resolver — ou azedar.' }, { id: 'agrimensor', texto: 'Chamar um agrimensor e registrar', dica: 'Custa; resolve de vez.' }, { id: 'deixar', texto: 'Deixar para lá', dica: 'Sem briga; a terra fica com ele.' }] },
  { tipo: 'granizo', mes: [9, 10, 11, 12], regioes: ['Sul', 'Sudeste', 'Centro-Oeste'], titulo: 'Chuva de granizo', texto: 'Em dez minutos, pedras de gelo do tamanho de bola de gude. A lavoura e o telhado sentiram.',
    opcoes: [{ id: 'consertar', texto: 'Consertar o telhado e replantar o que der', dica: 'Custa agora; salva o ano.' }, { id: 'seguro', texto: 'Acionar o seguro (se tiver) e esperar', dica: 'Sem seguro, quase nada volta.' }] },
  { tipo: 'enchente', mes: [1, 2, 3], regioes: ['Norte', 'Sul', 'Sudeste'], titulo: 'O rio subiu', texto: 'A cheia veio de uma vez: a várzea virou rio, e o gado está ilhado no baixo.',
    opcoes: [{ id: 'resgatar', texto: 'Tirar o gado de barco com os vizinhos', dica: 'Perigoso; salva o rebanho.' }, { id: 'esperar', texto: 'Esperar a água baixar', dica: 'Seguro para você; o gado arrisca.' }] }
];

/** Abre a situação do ano (no máximo uma; só para quem vive no campo). */
export function anoDoCampo40(v: Vida): void {
  const p = propriedadeDoCampo40(v);
  if (!p) return;
  const c = garantir(v);
  const a = ano(v);
  c.situacoes = c.situacoes.filter(s => anoDe(s.t) >= a - 1);
  // A que ficou sem resposta cobra: o ano decide por quem não decidiu.
  for (const s of c.situacoes.filter(x => anoDe(x.t) < a)) responder(v, c, s.id, s.opcoes[s.opcoes.length - 1].id);
  const r = rngDe(v.id, 'campo40:situacao', a);
  if (!r.chance(0.55)) return;
  const reg = regiaoRural(v.moradia.municipioId);
  const cabem = MOLDES.filter(m => !m.regioes || m.regioes.includes(reg) || (reg === 'outro' && m.tipo !== 'onca'));
  if (!cabem.length) return;
  // VIDA 53: a memória única (`v53/vistos53`): o mesmo problema do campo não volta antes de seis anos.
  const m = sortear53(v, 'campo40', cabem, m => m.tipo, r, a, { regra: m => ({ espera: m.espera, unica: m.unica }) });
  if (!m) return;
  c.situacoes.push({ id: `${m.tipo}-${a}`, tipo: m.tipo, titulo: m.titulo, texto: m.texto, opcoes: m.opcoes, t: v.t });
}

function responder(v: Vida, c: Campo40, id: string, opcao: string): string {
  const s = c.situacoes.find(x => x.id === id);
  if (!s) return '';
  c.situacoes = c.situacoes.filter(x => x.id !== id);
  const p = propriedadeDoCampo40(v);
  const k = custoLocal(v.moradia.municipioId);
  const r = rngDe(v.id, 'campo40:resposta', id);
  const custo = (n: number) => { const x = Math.round(n * k / 10) * 10; v.financas.conta -= x; return x; };
  const rebanho = (f: number) => { if (p) for (const rb of p.rebanhos) rb.cabecas = Math.max(0, Math.round(rb.cabecas * f)); };
  const sanidade = (d: number) => { if (p) for (const rb of p.rebanhos) rb.sanidade = clamp(rb.sanidade + d); };
  let texto = '';
  switch (`${s.tipo}:${opcao}`) {
    case 'geada:proteger': texto = `Uma noite em claro e ${fmt(custo(1500))} em lona e lenha: o grosso da lavoura passou pela geada.`; v.mente.estresse = clamp(v.mente.estresse + 3); break;
    case 'geada:esperar': texto = 'Amanheceu tudo branco. A horta foi embora; o café vai sentir na próxima safra.'; v.mente.felicidade = clamp(v.mente.felicidade - 3); break;
    case 'seca:racao': texto = `Ração e caminhão-pipa: ${fmt(custo(8000))}. O gado atravessou a seca inteiro.`; break;
    case 'seca:vender': { rebanho(0.8); const x = Math.round(5000 * k / 10) * 10; v.financas.conta += x; texto = `Vendeu um quinto do gado antes que emagrecesse: ${fmt(x)}. O pasto agradece.`; break; }
    case 'seca:aguentar': sanidade(-12); rebanho(0.95); texto = 'O gado emagreceu e alguns não aguentaram. Quando a chuva voltou, o pasto voltou antes do rebanho.'; v.mente.estresse = clamp(v.mente.estresse + 5); break;
    case 'onca:cerca': texto = `Cerca elétrica no fundo e o gado recolhido à noite: ${fmt(custo(3000))}. A onça seguiu caminho.`; break;
    case 'onca:ibama': texto = 'O técnico veio, orientou e marcou a onça para monitoramento. Mais um bezerro se perdeu antes da solução.'; rebanho(0.99); break;
    case 'onca:abater': {
      const pego = r.chance(0.3);
      texto = pego ? 'A notícia correu e a fiscalização chegou: multa pesada por abate de animal silvestre protegido, e um processo.' : 'Ninguém ficou sabendo. A mata ficou mais quieta, e você também.';
      if (pego) { custo(25000); escrever(v, { texto: 'Multado por mandar matar uma onça-pintada (crime ambiental).', relevancia: 'biografia', tema: 'escolha', tom: 'ruim' }); }
      v.mente.estresse = clamp(v.mente.estresse + 4); break;
    }
    case 'divisa:conversar': { const ok = r.chance(0.55); texto = ok ? 'Mapa na mesa, café, e a cerca voltou para o lugar. O vizinho pediu desculpa do jeito dele.' : 'A conversa azedou. A cerca ficou, e o bom-dia acabou.'; if (!ok) v.mente.estresse = clamp(v.mente.estresse + 4); break; }
    case 'divisa:agrimensor': texto = `O agrimensor mediu e registrou (${fmt(custo(2500))}): a cerca voltou para a divisa certa.`; break;
    case 'divisa:deixar': texto = 'Vinte metros de terra a menos. Pelo menos a paz continua.'; break;
    case 'granizo:consertar': texto = `Telhado novo e replantio: ${fmt(custo(6000))}. O ano foi salvo, apertado.`; break;
    case 'granizo:seguro': texto = p?.seguro ? 'O seguro pagou boa parte da perda. O resto é esperar a próxima safra.' : 'Sem seguro, a perda ficou inteira com você.'; if (!p?.seguro) v.mente.felicidade = clamp(v.mente.felicidade - 3); break;
    case 'enchente:resgatar': { const lesao = r.chance(0.15) ? machucarNaBriga(v, r, 1) : undefined; texto = `Dois dias de barco com os vizinhos: o gado saiu da várzea.${lesao ? ' O resgate deixou marcas no corpo.' : ''}`; break; }
    case 'enchente:esperar': rebanho(0.88); texto = 'A água baixou depois de uma semana. Parte do gado não voltou.'; v.mente.estresse = clamp(v.mente.estresse + 4); break;
    default: texto = 'O campo seguiu.';
  }
  nota(c, v.t, `${s.titulo}: ${texto}`);
  return texto;
}

import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
import { sortear53 } from '../v53/vistos53';
registrarExtra38(['campo40'], disponibilidadeCampo40 as never, fazerCampo40 as never);
registrarGanchoDoAno39(v => anoDoCampo40(v));
