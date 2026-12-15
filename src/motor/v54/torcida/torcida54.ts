/**
 * VIDA 54 · A SEDE COM SALAS, O SAMBA E O CLUBE (completa a torcida das VIDAS 40, 41, 51 e 53).
 *
 *   a sede          cada sala tem o que fazer: a QUADRA (a feijoada, o ensaio aberto, o mural da fachada, o samba), o
 *                   DEPÓSITO (a faixa nova, o bandeirão, as folhas do mosaico, o inventário), a LOJA (o balcão em dia de
 *                   jogo, a camisa nova), a SALA DA DIRETORIA (a reunião, a prestação de contas, o apoio a uma chapa na
 *                   eleição do clube, a torcida na assembleia do conselho). Cada ação, uma vez por ano, e cada uma deixa
 *                   marca no desenho (a arquibancada e a sede);
 *   o samba         em São Paulo, organizadas viraram escolas de samba [A: a partir dos anos 1970, com desfiles oficiais
 *                   depois]; em qualquer cidade do Brasil, a torcida monta a sua ala numa escola do bairro. A escola da
 *                   torcida sobe e desce de grupo com o desfile;
 *   o clube         a torcida pesa na política do clube (`v41/clube/socio41`): apoiar a situação ou a oposição mexe na
 *                   força dos grupos no conselho e na relação da torcida com a diretoria; o sócio que é da torcida leva a
 *                   bancada da arquibancada para a assembleia. [A] o peso exato é uma abstração.
 */
import type { Vida } from '../../tipos';
import { clamp, rngDe } from '../../rng';
import { escrever, idade } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro as fmt } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { economiaLocal, municipio } from '../../dados/lugares';
import { pagar, vereditoDePagar } from '../../sistemas/dinheiro';
import { CARGOS40, marcarTorcida54, torcidaAtiva40, type TipoMarca54, type Torcida40 } from '../../sistemas/torcida40';
import { socioAtivo41, type Socio41 } from '../../v41/clube/socio41';
import { t41De } from '../../v41/torcida/torcida41';
import { registrarExtra38 } from '../../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../../sistemas/ganchosDoAno39';

export type Sala54 = 'quadra' | 'deposito' | 'loja' | 'diretoria';
export interface T54 {
  /** O que já se fez no ano (ids das ações da sede). */
  feito?: { ano: number; ids: string[] };
  /** A escola de samba da torcida (São Paulo) ou a ala numa escola do bairro. */
  samba?: { tipo: 'escola' | 'ala'; desde: number; grupo: 0 | 1 | 2; ensaio?: number; investido?: number; ultimo?: { ano: number; colocacao: number; texto: string } };
  /** A chapa que a torcida apoiou na eleição do clube (e quando). */
  chapa?: { ano: number; lado: 'situacao' | 'oposicao' };
  /** A cor da camisa nova (a arquibancada pinta com ela). */
  camisa?: string;
}
export const t54De = (t: Torcida40): T54 => (t.t54 ??= {});

export interface AcaoSede54 {
  id: string; sala: Sala54; nome: string; sobre: string; cargo: number;
  /** Custo em valores de base (× custo de vida); `caixa` quando sai do caixa da torcida (só a presidência). */
  custo?: number; caixa?: boolean;
  /** A marca que deixa no desenho. */
  marca?: TipoMarca54;
  cabe?: (v: Vida, t: Torcida40) => string | undefined;
}

const ano = (v: Vida) => anoDe(v.t);
const k = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 10) * 10;
const nota = (t: Torcida40, texto: string, quando: number) => { t.historico.push({ t: quando, texto }); if (t.historico.length > 40) t.historico.splice(0, t.historico.length - 40); };
const socioDoClube = (v: Vida, t: Torcida40): Socio41 | undefined => { const s = socioAtivo41(v); return s && s.clube === t.clube ? s : undefined; };
const noBrasil = (t: Torcida40) => t.pais === 'BR';
const emSaoPaulo = (v: Vida) => municipio(v.moradia.municipioId).uf === 'SP';

export const CORES_CAMISA54 = ['preta', 'branca', 'listrada', 'da cor do clube', 'camuflada', 'retrô'];

export const ACOES_SEDE54: AcaoSede54[] = [
  /* a quadra */
  { id: 'feijoada', sala: 'quadra', nome: 'Fazer a feijoada da torcida na quadra', sobre: 'Sábado, panelão, bateria tocando: sócio antigo volta, gente nova entra. Sai do bolso de quem organiza.', cargo: 1, custo: 500, marca: 'quadra_cheia' },
  { id: 'ensaio_aberto', sala: 'quadra', nome: 'Ensaio aberto da bateria', sobre: 'Portão aberto para o bairro: quem passa entra, quem toca aparece.', cargo: 0, marca: 'bateria' },
  { id: 'mural', sala: 'quadra', nome: 'Pintar o mural da fachada', sobre: 'O símbolo da torcida, o escudo do clube e os que se foram, em seis metros de parede. Fica anos.', cargo: 2, custo: 900, marca: 'mural' },
  { id: 'ala_samba', sala: 'quadra', nome: 'Montar a ala da torcida numa escola de samba', sobre: 'Fantasia com as cores do clube, cem integrantes, ensaio de quadra no verão.', cargo: 3, custo: 800,
    cabe: (v, t) => (!noBrasil(t) ? 'O carnaval de escola de samba é coisa do Brasil.' : t54De(t).samba ? 'A torcida já desfila.' : idade(v) < 16 ? 'A partir dos 16.' : undefined) },
  { id: 'fundar_escola', sala: 'quadra', nome: 'Fundar a escola de samba da torcida', sobre: 'Em São Paulo, organizadas viraram escolas: começa no último grupo, com a quadra da torcida de barracão.', cargo: 5, custo: 30000, caixa: true,
    cabe: (v, t) => (!noBrasil(t) || !emSaoPaulo(v) ? 'Escola de samba de torcida é coisa de São Paulo; aqui, a torcida monta uma ala numa escola do bairro.' : ano(v) < 1975 ? 'Ainda não: as torcidas de São Paulo só foram para o samba a partir dos anos 1970.' : t54De(t).samba?.tipo === 'escola' ? 'A torcida já tem escola.' : undefined) },
  { id: 'ensaio_carnaval', sala: 'quadra', nome: 'Os ensaios do carnaval', sobre: 'Quadra cheia de quarta a domingo, do fim do ano ao desfile: sem ensaio, o desfile é fraco.', cargo: 1, custo: 300, marca: 'carro',
    cabe: (_v, t) => (!t54De(t).samba ? 'A torcida ainda não desfila: primeiro, a ala ou a escola.' : undefined) },
  /* o depósito */
  { id: 'faixa', sala: 'deposito', nome: 'Pintar uma faixa nova', sobre: 'Lona, tinta, o nome da torcida em letras de um metro: vai no alambrado do próximo jogo.', cargo: 1, custo: 300, marca: 'faixa' },
  { id: 'bandeirao', sala: 'deposito', nome: 'Costurar um bandeirão novo', sobre: 'Quarenta metros de pano, um mês de costura no depósito: cobre o setor inteiro na entrada do time.', cargo: 3, custo: 2500, marca: 'bandeirao' },
  { id: 'folhas', sala: 'deposito', nome: 'Preparar as folhas do mosaico com antecedência', sobre: 'Contar, numerar e embalar milhares de folhas por fileira: o mosaico do ano sobe certo com muito mais chance.', cargo: 2, marca: 'folhas' },
  { id: 'inventario', sala: 'deposito', nome: 'Fazer o inventário do material', sobre: 'Contar bumbo, bandeira e faixa — e descobrir o que sumiu. Quem sumiu com o material não vai gostar.', cargo: 4 },
  /* a loja */
  { id: 'balcao', sala: 'loja', nome: 'Trabalhar no balcão num dia de jogo', sobre: 'Camisa, boné, adesivo: quatro horas de fila e de conversa com todo mundo que passa.', cargo: 0 },
  { id: 'camisa', sala: 'loja', nome: 'Lançar a camisa nova da torcida', sobre: 'Um desenho novo: se pegar, a arquibancada inteira veste — e o caixa agradece.', cargo: 3, custo: 1200, marca: 'camisa' },
  /* a sala da diretoria */
  { id: 'reuniao', sala: 'diretoria', nome: 'Reunião da diretoria da torcida', sobre: 'Os líderes das alas na mesma mesa: as diferenças aparecem na sala, não no estádio.', cargo: 3 },
  { id: 'contas', sala: 'diretoria', nome: 'Abrir as contas aos sócios', sobre: 'Cada real do caixa num quadro na parede: a desconfiança cai; quem vivia do caixa, não gosta.', cargo: 5 },
  { id: 'apoiar_situacao', sala: 'diretoria', nome: 'Apoiar a situação na eleição do clube', sobre: 'A torcida fecha com quem está no poder: a diretoria abre as portas; a oposição anota.', cargo: 3, marca: 'bancada',
    cabe: (v, t) => (t54De(t).chapa?.ano === ano(v) ? 'A torcida já escolheu um lado este ano.' : undefined) },
  { id: 'apoiar_oposicao', sala: 'diretoria', nome: 'Apoiar a oposição na eleição do clube', sobre: 'A torcida contra a diretoria, nas faixas e nos votos dos sócios: se a oposição vence, a torcida vence junto.', cargo: 3, marca: 'bancada',
    cabe: (v, t) => (t54De(t).chapa?.ano === ano(v) ? 'A torcida já escolheu um lado este ano.' : undefined) },
  { id: 'assembleia', sala: 'diretoria', nome: 'Levar a torcida à assembleia do conselho', sobre: 'Você é sócio e é da torcida: a bancada da arquibancada lota a galeria do conselho do clube.', cargo: 2, marca: 'bancada',
    cabe: (v, t) => (!socioDoClube(v, t) ? 'Só quem é sócio do clube entra na assembleia (Clube · Ser sócio).' : undefined) }
];
export const acoesDaSala54 = (sala: Sala54) => ACOES_SEDE54.filter(a => a.sala === sala);
export const NOME_SALA54: Record<Sala54, string> = { quadra: 'A quadra', deposito: 'O depósito', loja: 'A loja', diretoria: 'A sala da diretoria' };
export const precoSede54 = (v: Vida, a: AcaoSede54) => arred((a.custo ?? 0) * k(v));
export const feitaSede54 = (v: Vida, t: Torcida40, id: string) => { const f = t.t54?.feito; return !!f && f.ano === ano(v) && f.ids.includes(id); };

export type OpTorcida54 = { o: 'torcida54'; acao: 'sala'; id: string };

export function dispTorcida54(v: Vida, op: OpTorcida54): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const t = torcidaAtiva40(v);
  if (!t) return bloqueio('incompativel', 'Você não é de nenhuma torcida organizada.');
  const a = ACOES_SEDE54.find(x => x.id === op.id);
  if (!a) return bloqueio('impossivel', 'Isso não existe.');
  if (t.cargo < a.cargo) return bloqueio('requisito', `A partir de ${CARGOS40[a.cargo]}.`);
  if (feitaSede54(v, t, a.id)) return bloqueio('incompativel', 'Já foi feito este ano.');
  const porque = a.cabe?.(v, t);
  if (porque) return bloqueio('requisito', porque);
  const preco = precoSede54(v, a);
  if (a.caixa) {
    if (!t.gestao) return bloqueio('requisito', 'Só a presidência mexe no caixa.');
    return t.gestao.caixa >= preco ? PERMITIDO : bloqueio('requisito', `O caixa da torcida não tem ${fmt(preco)}.`);
  }
  if (preco) return vereditoDePagar(v, preco, 'Custa');
  return PERMITIDO;
}

export function fazerTorcida54(v: Vida, op: OpTorcida54): string {
  const t = torcidaAtiva40(v)!;
  const a = ACOES_SEDE54.find(x => x.id === op.id)!;
  const x = t54De(t);
  const an = ano(v);
  const r = rngDe(v.id, 'torcida54', a.id, an);
  const f = (x.feito = x.feito?.ano === an ? x.feito : { ano: an, ids: [] });
  f.ids.push(a.id);
  const preco = precoSede54(v, a);
  if (preco && a.caixa && t.gestao) t.gestao.caixa -= preco;
  else if (preco) pagar(v, preco);
  const g = t.gestao;
  const x41 = t41De(v, t);
  const ala = (id: string, d: number) => { const al = x41.alas.find(y => y.id === id && y.saiu === undefined); if (al) al.apoio = clamp(al.apoio + d); };
  if (a.marca) marcarTorcida54(t, a.marca, v.t);
  let texto = '';
  switch (a.id) {
    case 'feijoada': {
      t.reputacao = clamp(t.reputacao + 4);
      if (g) { g.humor = clamp(g.humor + 4); g.socios += 40 + r.int(0, 60); g.caixa += arred(800 * k(v)); }
      ala('velha', 4); ala('bairro', 3);
      texto = 'A quadra lotou: panelão de feijoada, a bateria tocando a tarde inteira, sócio antigo trazendo o neto. Na saída, gente nova perguntando como entra.';
      break;
    }
    case 'ensaio_aberto': {
      t.reputacao = clamp(t.reputacao + 2);
      if (g) g.socios += 20 + r.int(0, 30);
      ala('bateria', 5);
      texto = 'Portão aberto: o bairro inteiro parou na calçada para ouvir a bateria. Dois moleques pediram para tentar o tamborim.';
      break;
    }
    case 'mural': {
      t.reputacao = clamp(t.reputacao + 3);
      ala('velha', 5);
      texto = 'Seis metros de parede: o símbolo da torcida, o escudo e, num canto, os nomes dos que já se foram. Velho da velha guarda chorou na inauguração.';
      break;
    }
    case 'ala_samba': {
      x.samba = { tipo: 'ala', desde: an, grupo: 2 };
      t.reputacao = clamp(t.reputacao + 3);
      ala('bairro', 4);
      texto = 'A torcida tem ala no carnaval: cem fantasias com as cores do clube, ensaio de quadra no verão. A escola do bairro recebeu de braços abertos (e de olho nos ingressos).';
      nota(t, 'A torcida montou a sua ala no carnaval.', v.t);
      break;
    }
    case 'fundar_escola': {
      x.samba = { tipo: 'escola', desde: an, grupo: 2 };
      t.reputacao = clamp(t.reputacao + 8);
      if (g) g.humor = clamp(g.humor + 5);
      texto = `Fundada a escola de samba da ${t.nome}: a quadra da torcida vira barracão, a bateria vira bateria de escola. Começa no último grupo do carnaval da cidade.`;
      nota(t, 'Fundou a escola de samba da torcida.', v.t);
      escrever(v, { texto: `Fundou a escola de samba da ${t.nome}.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
      break;
    }
    case 'ensaio_carnaval': {
      const s = x.samba!;
      s.ensaio = an;
      s.investido = (s.investido ?? 0) + 1;
      t.reputacao = clamp(t.reputacao + 2);
      ala('bateria', 3);
      texto = `Quadra cheia de quarta a domingo: ${s.tipo === 'escola' ? 'o samba-enredo pegou na terceira semana' : 'a ala aprendeu a evolução e o refrão'}. O desfile é no começo do ano que vem.`;
      break;
    }
    case 'faixa': {
      t.reputacao = clamp(t.reputacao + 2);
      ala('radicais', 2);
      texto = 'Três noites no depósito: a faixa nova, com o nome da torcida em letras de um metro, vai para o alambrado no próximo jogo.';
      break;
    }
    case 'bandeirao': {
      t.reputacao = clamp(t.reputacao + 5);
      if (g) g.humor = clamp(g.humor + 4);
      texto = 'Um mês de costura no depósito, quarenta metros de pano. Na estreia, o bandeirão cobriu o setor inteiro na entrada do time.';
      escrever(v, { texto: `O bandeirão novo da ${t.nome} subiu pela primeira vez.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'bom' });
      break;
    }
    case 'folhas': {
      t.reputacao = clamp(t.reputacao + 1);
      texto = 'Milhares de folhas contadas, numeradas e embaladas por fileira. Quando vier o mosaico do clássico, cada um vai saber a sua.';
      break;
    }
    case 'inventario': {
      const sumiu = r.chance(0.45);
      if (sumiu) { t.reputacao = clamp(t.reputacao + 3); ala('velha', 4); ala('radicais', -6); if (g) g.caixa += arred(1500 * k(v)); texto = 'O inventário achou o buraco: dois bumbos e uma faixa tinham "sumido" — com um diretor. O material voltou; o diretor, não.'; }
      else { t.reputacao = clamp(t.reputacao + 1); texto = 'Tudo contado, tudo no lugar. A planilha agora fica na parede do depósito.'; }
      break;
    }
    case 'balcao': {
      t.reputacao = clamp(t.reputacao + 1);
      if (g) g.caixa += arred(300 * k(v));
      texto = 'Quatro horas de balcão em dia de jogo: camisa, boné, adesivo e conversa com todo mundo que passou.';
      break;
    }
    case 'camisa': {
      const pegou = r.chance(0.55 + t.reputacao / 300);
      x.camisa = CORES_CAMISA54[r.int(0, CORES_CAMISA54.length - 1)];
      if (pegou) { t.reputacao = clamp(t.reputacao + 4); if (g) g.caixa += arred(4000 * k(v)); texto = `A camisa nova (${x.camisa}) pegou: no clássico, metade da arquibancada estava com ela.`; }
      else { if (g) g.caixa += arred(800 * k(v)); texto = `A camisa nova (${x.camisa}) encalhou no estoque. Uma ou outra aparece no setor.`; }
      break;
    }
    case 'reuniao': {
      for (const al of x41.alas) if (al.saiu === undefined) al.apoio = clamp(al.apoio + 3);
      texto = 'Os líderes das alas na mesma mesa, até tarde. Ninguém saiu feliz — e ninguém saiu brigado.';
      break;
    }
    case 'contas': {
      if (g) g.humor = clamp(g.humor + 6);
      ala('velha', 5); ala('bairro', 4); ala('radicais', -4);
      t.reputacao = clamp(t.reputacao + 3);
      texto = 'Cada real do caixa num quadro na parede da sede. A desconfiança caiu; um ou outro que vivia do caixa sumiu das reuniões.';
      break;
    }
    case 'apoiar_situacao': case 'apoiar_oposicao': {
      const lado = a.id === 'apoiar_situacao' ? 'situacao' : 'oposicao';
      x.chapa = { ano: an, lado };
      const s = socioDoClube(v, t);
      const peso = 3 + t.cargo + Math.round((g?.socios ?? 1500) / 2500);
      if (s) {
        s.situacao = clamp(s.situacao + (lado === 'situacao' ? peso : -peso));
        if (s.campanha?.ano === an && s.grupo === lado) s.campanha.pontos += 2;
      }
      if (g) g.diretoria = clamp(g.diretoria + (lado === 'situacao' ? 8 : -8), -100, 100);
      ala('radicais', lado === 'oposicao' ? 5 : -3);
      texto = lado === 'situacao'
        ? `A ${t.nome} fechou com a situação: faixa de apoio no jogo, a sala do material garantida no estádio.${s ? ' No conselho, a situação sentiu o peso.' : ''}`
        : `A ${t.nome} entrou na eleição do clube contra a diretoria: faixas, votos de sócio, a galeria cheia.${s ? ' No conselho, a oposição cresceu.' : ''}`;
      nota(t, `A torcida apoiou a ${lado === 'situacao' ? 'situação' : 'oposição'} na eleição do clube.`, v.t);
      break;
    }
    case 'assembleia': {
      const s = socioDoClube(v, t)!;
      s.prestigio = clamp(s.prestigio + 5);
      t.reputacao = clamp(t.reputacao + 3);
      texto = 'A galeria do conselho lotada de camisa da torcida: quando você pediu a palavra, a assembleia ouviu em silêncio. Os conselheiros vão lembrar do seu nome — os dois grupos.';
      break;
    }
  }
  nota(t, texto.split(':')[0].split('.')[0] + '.', v.t);
  return texto;
}

/* ------------------------------------------------------------------ o desfile (no fim do ano: o carnaval do começo do ano seguinte) */

export const NOME_GRUPO54 = ['o Grupo Especial', 'o Acesso', 'o último grupo'];
export function desfile54(v: Vida, t: Torcida40): void {
  const s = t.t54?.samba;
  if (!s) return;
  const an = ano(v);
  if (s.ultimo?.ano === an) return;
  const r = rngDe(v.id, 'samba54', an);
  const ensaiou = s.ensaio === an;
  const g = t.gestao;
  const forca = (ensaiou ? 0.25 : -0.2) + (g ? (g.humor - 50) / 200 + Math.min(0.2, g.caixa / (200000 * k(v))) : 0) + t.reputacao / 400 + Math.min(0.15, (s.investido ?? 0) * 0.02) + r.normal() * 0.18;
  const colocacao = clamp(Math.round(7 - forca * 10), 1, 12);
  let texto: string;
  if (s.tipo === 'ala') {
    texto = colocacao <= 4 ? 'No desfile, a ala da torcida foi a mais cantada da escola: a arquibancada do sambódromo pegou o grito do clube.' : colocacao <= 8 ? 'A ala da torcida passou bonita e evoluiu direito.' : 'A ala da torcida atravessou o samba e abriu buraco na evolução. A escola cobrou.';
    t.reputacao = clamp(t.reputacao + (colocacao <= 4 ? 3 : colocacao <= 8 ? 1 : -2));
  } else {
    const sobe = colocacao === 1 && s.grupo > 0;
    const desce = colocacao >= 11 && s.grupo < 2;
    texto = `No desfile, a escola da ${t.nome} ficou em ${colocacao}º lugar n${NOME_GRUPO54[s.grupo].slice(1)}.${sobe ? ` Campeã: sobe para ${NOME_GRUPO54[s.grupo - 1]}!` : desce ? ' Rebaixada.' : ''}`;
    if (sobe) s.grupo = (s.grupo - 1) as 0 | 1;
    if (desce) s.grupo = (s.grupo + 1) as 1 | 2;
    t.reputacao = clamp(t.reputacao + (sobe ? 8 : colocacao <= 5 ? 3 : desce ? -5 : 0));
    if (g) g.humor = clamp(g.humor + (sobe ? 8 : desce ? -6 : 0));
    if (sobe || desce) escrever(v, { texto, relevancia: sobe ? 'biografia' : 'cotidiano', tema: 'lazer', tom: sobe ? 'bom' : 'ruim' });
  }
  s.ultimo = { ano: an, colocacao, texto };
  nota(t, texto, v.t);
}

registrarExtra38(['torcida54'], dispTorcida54 as never, fazerTorcida54 as never);
registrarGanchoDoAno39(v => { const t = torcidaAtiva40(v); if (t?.t54?.samba) desfile54(v, t); });
