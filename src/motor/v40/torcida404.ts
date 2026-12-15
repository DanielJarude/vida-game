/**
 * VIDA 40.4 · A TORCIDA POR CARGO. Antes, do integrante ao vice-presidente, as mesmas três ações (ir ao jogo, ir na
 * caravana, ajudar na sede); só o presidente tinha algo a mais. Agora cada cargo tem o que é dele — o que um ritmista, um
 * organizador de caravana, um diretor e um vice de verdade fazem — e a arquibancada comum muda com o cargo: quem
 * organiza a caravana não "vai na caravana", organiza; o diretor não pinta bandeirão, decide o mosaico.
 *
 *   INTEGRANTE         vender rifa e camisa no bairro · fazer o teste para a bateria
 *   RITMISTA           ensaiar na quadra · compor um canto novo · levar a bateria a um evento
 *   ORGANIZADOR        organizar a caravana (com escolta combinada ou pela rota própria) · negociar os ingressos do setor
 *                      visitante · trazer gente nova do bairro
 *   DIRETOR            o mosaico do clássico · a reunião com a PM antes do jogo · apaziguar uma briga interna · punir
 *                      quem brigou
 *   VICE-PRESIDENTE    representar a torcida na diretoria do clube · responder ao Ministério Público · montar a chapa
 *   PRESIDENTE         (além da prioridade do ano) a festa de aniversário · a cota de ingressos · o cadastro dos
 *                      integrantes · a loja da torcida · a aliança com a organizada de outro clube · afastar um diretor
 *
 * Cada ação, uma vez por ano. O que ela muda é o que já existe: a reputação lá dentro, os amigos (vínculos de verdade), a
 * cabeça, o dinheiro, e — na presidência — o caixa, os sócios, o humor da arquibancada e a relação com a diretoria do
 * clube. Algumas mudam o risco do ano, que `torcida40` lê (a reunião com a PM e o cadastro reduzem confusão e punição; a
 * chapa montada ajuda na eleição).
 *
 * Fatos de época: o Estatuto de Defesa do Torcedor é a Lei 10.671, de 15/5/2003; a Lei 12.299, de 2010, acrescentou a
 * responsabilidade das organizadas pelos danos e o afastamento de até três anos dos estádios. Antes de 2003, o "chamado
 * do Ministério Público" é um depoimento na delegacia; o cadastro só existe a partir de 2003.
 */
import type { Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, idade } from '../nucleo';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { economiaLocal } from '../dados/lugares';
import { oClube } from '../dados/clubes';
import { anoDe } from '../tempo';
import { dinheiro as fmt } from '../texto';
import { habilidade } from '../sistemas/frentes';
import { pagar, vereditoDePagar } from '../sistemas/dinheiro';
import { criarPessoa, vincular } from '../pessoas';
import { CARGOS40, confusaoNaTorcida40, dadosDoGrupo40, gruposDoClube40, marcarTorcida54, torcidaAtiva40, type Torcida40 } from '../sistemas/torcida40';

export type AcaoTorcida404 =
  | 'rifa' | 'teste_bateria'
  | 'ensaio' | 'compor' | 'evento'
  | 'caravana_escolta' | 'caravana_propria' | 'ingressos' | 'recrutar'
  | 'mosaico' | 'reuniao_pm' | 'apaziguar' | 'punir'
  | 'diretoria_clube' | 'ministerio' | 'chapa'
  | 'aniversario' | 'cota' | 'cadastro' | 'loja' | 'alianca' | 'afastar_diretor';

export interface DefAcaoTorcida404 { cargo: number; nome: string; sobre: string; /** custo em valores de base (× custo de vida do lugar); `caixa` quando sai do caixa da torcida */ custo?: number; caixa?: boolean; desde?: number; idade?: number }

export const ACOES_TORCIDA404: Record<AcaoTorcida404, DefAcaoTorcida404> = {
  rifa: { cargo: 0, nome: 'Vender rifa e camisa da torcida no bairro', sobre: 'Um sábado de porta em porta: a torcida ganha uns trocados, você ganha nome com quem manda.' },
  teste_bateria: { cargo: 0, nome: 'Fazer o teste para a bateria', sobre: 'Ritmo e ouvido contam (a música que você já tem). Passando, você vira ritmista.' },
  ensaio: { cargo: 1, nome: 'Ensaiar com a bateria na quadra', sobre: 'Toda quarta, até tarde: a bateria fica mais firme e o seu nome também.' },
  compor: { cargo: 1, nome: 'Compor um canto novo', sobre: 'Se a arquibancada pegar, o canto é seu para sempre. Se não pegar, ninguém lembra.' },
  evento: { cargo: 1, nome: 'Levar a bateria a um evento', sobre: 'Aniversário de sócio, festa do bairro, quadra de samba: um cachê e gente nova vendo a torcida.' },
  caravana_escolta: { cargo: 2, nome: 'Organizar a caravana, com a saída combinada com a PM', sobre: 'Ônibus fretados, lista de passageiros, escolta na estrada: custa mais, briga quase não acontece.', custo: 900, idade: 18 },
  caravana_propria: { cargo: 2, nome: 'Organizar a caravana pela rota própria', sobre: 'Mais barato e sem horário marcado — e sem ninguém entre a sua caravana e a dos rivais.', custo: 400, idade: 18 },
  ingressos: { cargo: 2, nome: 'Negociar os ingressos do setor visitante', sobre: 'Ligar para o clube adversário, brigar por cada bilhete: quem consegue ingresso tem nome.' },
  recrutar: { cargo: 2, nome: 'Trazer gente nova do bairro', sobre: 'Os moleques da rua de baixo querem entrar: quem traz responde por eles.' },
  mosaico: { cargo: 3, nome: 'Fazer o mosaico do clássico', sobre: 'Milhares de folhas, uma noite inteira no estádio: se subir certo, o país vê. Custa.', custo: 1500 },
  reuniao_pm: { cargo: 3, nome: 'Reunião com a PM antes do clássico', sobre: 'Combinar chegada, saída e escolta: o ano tem menos confusão. Os mais radicais chamam de fraqueza.' },
  apaziguar: { cargo: 3, nome: 'Apaziguar uma briga interna', sobre: 'Duas alas se estranhando por espaço e dinheiro: dá para juntar — ou sair queimado dos dois lados.' },
  punir: { cargo: 3, nome: 'Punir quem brigou e sujou o nome da torcida', sobre: 'Afastar quem arrumou confusão: a diretoria do clube aprova; um amigo pode virar a cara.' },
  diretoria_clube: { cargo: 4, nome: 'Representar a torcida na diretoria do clube', sobre: 'Espaço no estádio, ingresso, a sala para guardar material: o que se arranca da diretoria conta voto.' },
  ministerio: { cargo: 4, nome: 'Responder ao chamado do Ministério Público', sobre: 'Explicar a última briga, assinar o termo de compromisso: menos punição, menos aplauso.' },
  chapa: { cargo: 4, nome: 'Montar a chapa para a eleição', sobre: 'Juntar os diretores certos antes da assembleia: a eleição fica mais perto.' },
  aniversario: { cargo: 5, nome: 'A festa de aniversário da torcida', sobre: 'Quadra lotada, bateria, sócios antigos: o humor sobe e os sócios voltam. Sai do caixa.', custo: 12000, caixa: true },
  cota: { cargo: 5, nome: 'Negociar a cota de ingressos com o clube', sobre: 'Com a diretoria em paz, a cota sobe (e o caixa); em guerra, a conversa piora tudo.' },
  cadastro: { cargo: 5, nome: 'Cadastrar os integrantes', sobre: 'Lista com nome e documento, como a lei pede: menos punição para a torcida; parte da arquibancada não gosta.', desde: 2003 },
  loja: { cargo: 5, nome: 'Reformar a loja da torcida', sobre: 'Camisa, boné, bandeira: o investimento volta no caixa ao longo dos anos.', custo: 20000, caixa: true },
  alianca: { cargo: 5, nome: 'Fechar aliança com a organizada de outro clube', sobre: 'Amigos em outra cidade, apoio nas caravanas — e os inimigos deles passam a ser seus.' },
  afastar_diretor: { cargo: 5, nome: 'Afastar um diretor que fala demais', sobre: 'Quem fala com a imprensa sem combinar sai: a direção fica firme; a ala dele, magoada.' }
};

export type OpTorcida404 = { o: 'torcida404'; acao: AcaoTorcida404 };

const custo = (v: Vida) => economiaLocal(v.moradia.municipioId).custo;
const arred = (x: number) => Math.round(x / 10) * 10;
const chave = (a: AcaoTorcida404) => `torcida404:${a}`;
export const feitaNoAno404 = (v: Vida, a: AcaoTorcida404) => v.fatos[chave(a)] === anoDe(v.t);
export const precoDaAcao404 = (v: Vida, a: AcaoTorcida404) => arred((ACOES_TORCIDA404[a].custo ?? 0) * custo(v) * (ACOES_TORCIDA404[a].caixa ? 1 : 1));
/** As ações de um cargo que existem no ano (o cadastro, só depois do Estatuto do Torcedor). */
export const acoesDoCargo404 = (cargo: number, ano: number) => (Object.keys(ACOES_TORCIDA404) as AcaoTorcida404[]).filter(a => ACOES_TORCIDA404[a].cargo === cargo && (!ACOES_TORCIDA404[a].desde || ano >= ACOES_TORCIDA404[a].desde!));

const nota = (t: Torcida40, texto: string, quando: number) => { t.historico.push({ t: quando, texto }); if (t.historico.length > 40) t.historico.splice(0, t.historico.length - 40); };

export function disponibilidadeTorcida404(v: Vida, op: OpTorcida404): Veredito {
  if (v.justica?.prisao) return bloqueio('incompativel', 'Na prisão, não.');
  const t = torcidaAtiva40(v);
  if (!t) return bloqueio('incompativel', 'Você não é de nenhuma torcida organizada.');
  const d = ACOES_TORCIDA404[op.acao];
  if (!d) return bloqueio('impossivel', 'Isso não existe.');
  if (t.cargo !== d.cargo) return bloqueio('requisito', `É coisa de ${CARGOS40[d.cargo]}.`);
  if (d.desde && anoDe(v.t) < d.desde) return bloqueio('impossivel', 'Ainda não existe essa exigência.');
  if (d.idade && idade(v) < d.idade) return bloqueio('requisito', `A partir dos ${d.idade} anos (responder por um ônibus de gente).`);
  if (feitaNoAno404(v, op.acao)) return bloqueio('incompativel', 'Já foi feito este ano.');
  const banido = t.banidoAte !== undefined && v.t < t.banidoAte;
  if (banido && ['caravana_escolta', 'caravana_propria', 'mosaico'].includes(op.acao)) return bloqueio('incompativel', 'Você está fora do estádio por decisão da Justiça.');
  if (d.caixa) {
    const g = t.gestao;
    if (!g) return bloqueio('requisito', 'Só a presidência mexe no caixa.');
    return g.caixa >= precoDaAcao404(v, op.acao) ? PERMITIDO : bloqueio('requisito', `O caixa da torcida não tem ${fmt(precoDaAcao404(v, op.acao))}.`);
  }
  if (d.custo) return vereditoDePagar(v, precoDaAcao404(v, op.acao), 'Custa');
  return PERMITIDO;
}

function amigoNovo(v: Vida, t: Torcida40, k: string): string {
  const r = rngDe(v.id, 'torcida404:amigo', k, v.t);
  const p = criarPessoa(v, r, { idade: clamp(idade(v) + r.int(-6, 10), 15, 70), municipioId: v.moradia.municipioId, ocupacao: 'da torcida' });
  vincular(v, p, { origem: 'apresentado', proximidade: 35 + r.int(0, 15), estagio: 'conhecido' });
  t.amigos.push(p.id);
  return p.nome;
}

export function fazerTorcida404(v: Vida, op: OpTorcida404): string {
  const t = torcidaAtiva40(v)!;
  const a = op.acao;
  const d = ACOES_TORCIDA404[a];
  const ano = anoDe(v.t);
  const r = rngDe(v.id, 'torcida404', a, ano);
  const k = custo(v);
  v.fatos[chave(a)] = ano;
  const preco = precoDaAcao404(v, a);
  if (d.custo && !d.caixa) pagar(v, preco);
  if (d.custo && d.caixa && t.gestao) t.gestao.caixa -= preco;
  const g = t.gestao;
  const porte = t.generica ? undefined : dadosDoGrupo40(t.clube, t.nome)?.porte;
  let texto = '';
  switch (a) {
    case 'rifa': {
      t.reputacao = clamp(t.reputacao + 3);
      v.mente.estresse = clamp(v.mente.estresse + 1);
      texto = `Um sábado inteiro vendendo rifa e camisa da ${t.nome} no bairro. Quem cuida do material anotou o seu nome.`;
      if (r.chance(0.35)) texto += ` Na volta, ${amigoNovo(v, t, 'rifa')} ofereceu carona e ficou amigo.`;
      break;
    }
    case 'teste_bateria': {
      const ritmo = habilidade(v, 'musica');
      const chance = clamp(0.3 + ritmo / 140 + t.reputacao / 200, 0.2, 0.9);
      if (r.chance(chance)) {
        t.cargo = 1; t.tCargo = v.t; t.reputacao = clamp(Math.max(t.reputacao, 15) + 2);
        nota(t, 'Passou no teste da bateria.', v.t);
        texto = `Passou no teste: agora você é ritmista da bateria da ${t.nome}.${ritmo >= 40 ? ' O ouvido de quem já toca fez diferença.' : ''}`;
        escrever(v, { texto: `Entrou para a bateria da ${t.nome}.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'bom' });
      } else { t.reputacao = clamp(t.reputacao + 1); texto = 'Não passou no teste da bateria desta vez: o mestre mandou voltar no ano que vem, com mais ensaio.'; }
      break;
    }
    case 'ensaio': {
      marcarTorcida54(t, 'bateria', v.t);
      t.reputacao = clamp(t.reputacao + 3);
      v.mente.felicidade = clamp(v.mente.felicidade + 2);
      texto = `Quartas-feiras na quadra até tarde: a bateria da ${t.nome} nunca soou tão firme.`;
      break;
    }
    case 'compor': {
      const jeito = Math.max(habilidade(v, 'musica'), habilidade(v, 'linguagens') * 0.8);
      if (r.chance(clamp(0.18 + jeito / 160, 0.15, 0.7))) {
        t.reputacao = clamp(t.reputacao + 10);
        v.mente.felicidade = clamp(v.mente.felicidade + 6);
        nota(t, 'Compôs um canto que a arquibancada adotou.', v.t);
        texto = `O canto que você compôs pegou: no segundo jogo, a arquibancada inteira já cantava. Na ${t.nome}, ele tem o seu nome.`;
        escrever(v, { texto: `Compôs um canto que a arquibancada ${oClube(t.clube).replace(/^o /, 'do ').replace(/^a /, 'da ')} adotou.`, relevancia: 'biografia', tema: 'lazer', tom: 'bom' });
      } else { t.reputacao = clamp(t.reputacao + 1); texto = 'O canto novo não pegou: a bateria tentou duas vezes, a arquibancada voltou aos de sempre.'; }
      break;
    }
    case 'evento': {
      const cache = arred(400 * k);
      v.financas.conta += cache;
      t.reputacao = clamp(t.reputacao + 2);
      texto = `A bateria tocou numa festa ${r.pick(['de aniversário de um sócio antigo', 'do bairro', 'numa quadra de samba'])}: ${fmt(cache)} de cachê na sua parte e gente nova perguntando como entra.`;
      break;
    }
    case 'caravana_escolta': case 'caravana_propria': {
      const onibus = porte === 'grande' ? r.int(8, 20) : porte === 'pequena' ? r.int(1, 3) : r.int(3, 8);
      t.caravanas++;
      t.reputacao = clamp(t.reputacao + (a === 'caravana_escolta' ? 6 : 8));
      v.mente.estresse = clamp(v.mente.estresse + 3);
      const saldo = arred((a === 'caravana_escolta' ? -1 : 1) * onibus * 120 * k * (0.5 + r.next()));
      v.financas.conta += saldo;
      nota(t, `Organizou uma caravana de ${onibus} ${onibus === 1 ? 'ônibus' : 'ônibus'}.`, v.t);
      texto = `Você organizou a caravana: ${onibus} ônibus para ver ${oClube(t.clube)} fora de casa. ${saldo >= 0 ? `Sobraram ${fmt(saldo)} depois de pagar tudo.` : `Faltaram ${fmt(-saldo)}, que saíram do seu bolso.`}`;
      if (r.chance(a === 'caravana_escolta' ? 0.04 : 0.2)) texto += ` ${confusaoNaTorcida40(v, t, true)}`;
      else texto += a === 'caravana_escolta' ? ' A escolta levou e trouxe todo mundo sem incidente.' : ' Pela estrada de terra, ninguém cruzou com ninguém — desta vez.';
      break;
    }
    case 'ingressos': {
      if (r.chance(0.7)) { t.reputacao = clamp(t.reputacao + 4); texto = 'Depois de vinte ligações, o setor visitante saiu: a torcida inteira foi com ingresso na mão.'; }
      else { t.reputacao = clamp(t.reputacao - 1); v.mente.estresse = clamp(v.mente.estresse + 3); texto = 'O clube adversário segurou a carga de ingressos: metade da caravana ficou sem bilhete, e a culpa caiu em você.'; }
      break;
    }
    case 'recrutar': {
      const n = amigoNovo(v, t, 'recrutar');
      t.reputacao = clamp(t.reputacao + 3);
      texto = `Você trouxe ${n} e mais três da rua de baixo para a ${t.nome}. Quem traz responde por eles.`;
      if (g) g.socios += 4;
      break;
    }
    case 'mosaico': {
      // VIDA 54: as folhas preparadas com antecedência no depósito ajudam o mosaico a subir certo.
      const folhas = (t.marcas54 ?? []).some(m => m.tipo === 'folhas' && anoDe(m.t) === ano) ? 0.2 : 0;
      const ok = r.chance(clamp(0.5 + folhas + t.amigos.length * 0.05 + t.reputacao / 300, 0.4, 0.95));
      marcarTorcida54(t, ok ? 'mosaico' : 'mosaico_torto', v.t);
      if (ok) {
        t.reputacao = clamp(t.reputacao + 8);
        v.mente.felicidade = clamp(v.mente.felicidade + 5);
        nota(t, 'O mosaico do clássico subiu certo.', v.t);
        texto = `O mosaico subiu na entrada dos times: a arquibancada inteira virou uma imagem só. Saiu no jornal no dia seguinte.`;
        escrever(v, { texto: `Montou com a ${t.nome} o mosaico do clássico. Subiu certo.`, relevancia: 'cotidiano', tema: 'lazer', tom: 'bom' });
      } else { t.reputacao = clamp(t.reputacao - 2); v.mente.estresse = clamp(v.mente.estresse + 4); texto = 'Choveu na madrugada e metade das folhas desmanchou: o mosaico subiu torto. Na sede, a conversa foi longa.'; }
      break;
    }
    case 'reuniao_pm': {
      t.reputacao = clamp(t.reputacao + 1);
      texto = 'Reunião no batalhão: chegada, saída e escolta combinadas para o ano. Os mais radicais torceram o nariz.';
      break;
    }
    case 'apaziguar': {
      if (r.chance(clamp(0.45 + t.reputacao / 200, 0.4, 0.85))) { t.reputacao = clamp(t.reputacao + 5); texto = 'Duas alas que não se falavam dividiram a mesma mesa: você segurou a torcida inteira.'; if (r.chance(0.5)) texto += ` ${amigoNovo(v, t, 'apaziguar')} passou a confiar em você.`; }
      else { t.reputacao = clamp(t.reputacao - 3); v.mente.estresse = clamp(v.mente.estresse + 5); texto = 'A conversa desandou: as duas alas saíram achando que você estava do lado da outra.'; }
      break;
    }
    case 'punir': {
      t.reputacao = clamp(t.reputacao + 3);
      if (t.amigos.length && r.chance(0.5)) { const id = t.amigos.splice(r.int(0, t.amigos.length - 1), 1)[0]; const vin = v.vinculos[id]; if (vin) vin.tensao = clamp(vin.tensao + 25); texto = `Você afastou quem arrumou a última briga. ${v.pessoas[id]?.nome ?? 'Um amigo'} achou que você exagerou e parou de falar com você.`; }
      else texto = 'Você afastou quem arrumou a última briga. A diretoria do clube mandou recado: assim, conversa-se.';
      if (g) g.diretoria = clamp(g.diretoria + 5, -100, 100);
      break;
    }
    case 'diretoria_clube': {
      const dono = v.clube20 && v.clube20.nome === t.clube;
      t.reputacao = clamp(t.reputacao + 4);
      texto = dono ? `A reunião foi com você mesmo do outro lado da mesa: o dono do clube e a ${t.nome} acertaram espaço e ingresso. Há quem chame de conflito de interesse.` : r.chance(0.6) ? 'A diretoria do clube cedeu: a sala para o material e a carga de ingressos dos jogos grandes. Na sede, aplausos.' : 'A diretoria ouviu, anotou e não deu nada. Pelo menos agora sabem o seu nome.';
      if (dono) v.clube20!.torcida = clamp(v.clube20!.torcida + 2);
      break;
    }
    case 'ministerio': {
      t.reputacao = clamp(t.reputacao - 1);
      texto = ano >= 2003 ? 'No Ministério Público, você explicou a última briga e assinou o termo de compromisso da torcida (o Estatuto do Torcedor responsabiliza a organizada). Menos risco de punição; menos aplauso.' : 'Na delegacia, você deu a versão da torcida sobre a última briga. Ninguém foi indiciado; o delegado avisou que da próxima vez não seria assim.';
      break;
    }
    case 'chapa': {
      t.reputacao = clamp(t.reputacao + 2);
      texto = 'Os diretores certos fecharam com você: a chapa está montada para a próxima assembleia.';
      break;
    }
    case 'aniversario': {
      marcarTorcida54(t, 'quadra_cheia', v.t);
      g!.humor = clamp(g!.humor + 10); g!.socios = Math.round(g!.socios * 1.04);
      t.reputacao = clamp(t.reputacao + 3);
      texto = `A festa de aniversário da ${t.nome} lotou a quadra: sócios antigos, bateria, bolo gigante. O humor da arquibancada subiu.`;
      break;
    }
    case 'cota': {
      if (g!.diretoria >= 0) { const x = arred(8000 * k * (porte === 'grande' ? 3 : porte === 'pequena' ? 0.4 : 1)); g!.caixa += x; g!.socios = Math.round(g!.socios * 1.03); texto = `A cota de ingressos subiu: ${fmt(x)} a mais no caixa ao longo do ano e mais sócios querendo carteirinha.`; }
      else { g!.diretoria = clamp(g!.diretoria - 10, -100, 100); g!.humor = clamp(g!.humor - 3); texto = 'Com a relação em guerra, a diretoria cortou a cota em vez de aumentar. A arquibancada culpou os dois lados.'; }
      break;
    }
    case 'cadastro': {
      g!.humor = clamp(g!.humor - 4); g!.diretoria = clamp(g!.diretoria + 6, -100, 100);
      texto = 'Os integrantes foram cadastrados com nome e documento, como pede o Estatuto do Torcedor: menos risco de punição para a torcida. Uma parte da arquibancada achou que é entregar gente.';
      break;
    }
    case 'loja': {
      g!.humor = clamp(g!.humor + 2);
      v.fatos['torcida404:loja_desde'] = ano;
      texto = 'A loja da torcida reabriu reformada: camisas novas, bonés, bandeiras. O investimento volta aos poucos no caixa.';
      break;
    }
    case 'alianca': {
      const outro = r.pick(['de outra capital', 'do outro lado do país', 'de um clube amigo de outro estado']);
      g!.humor = clamp(g!.humor + 4); t.reputacao = clamp(t.reputacao + 2);
      nota(t, `Aliança com uma organizada ${outro}.`, v.t);
      texto = `A ${t.nome} fechou aliança com uma organizada ${outro}: faixa trocada, apoio nas caravanas — e os inimigos deles agora também são seus.`;
      v.fatos['torcida404:alianca'] = ano;
      break;
    }
    case 'afastar_diretor': {
      const firme = r.chance(0.6);
      g!.humor = clamp(g!.humor + (firme ? 3 : -6));
      v.mente.estresse = clamp(v.mente.estresse + 4);
      texto = firme ? 'O diretor que falava com a imprensa sem combinar saiu. A direção ficou firme — e mais calada.' : 'O diretor afastado levou a ala dele junto: a assembleia seguinte vai ser quente.';
      break;
    }
  }
  return texto;
}

/** O ano: a loja reformada rende no caixa; a aliança leva a mais uma caravana (e a mais um inimigo). */
export function anoDaTorcida404(v: Vida): void {
  const t = torcidaAtiva40(v);
  const g = t?.gestao;
  if (!t || !g) return;
  const desde = v.fatos['torcida404:loja_desde'];
  if (desde !== undefined && anoDe(v.t) > desde) g.caixa += arred(3500 * custo(v));
}

/** As outras organizadas do clube (para a tela). */
export const outrasDoClube404 = (t: Torcida40, ano: number) => (t.generica ? [] : gruposDoClube40(t.clube, t.pais, ano).filter(x => x.nome !== t.nome));

import { registrarExtra38 } from '../sistemas/extras38';
import { registrarGanchoDoAno39 } from '../sistemas/ganchosDoAno39';
registrarExtra38(['torcida404'], disponibilidadeTorcida404 as never, fazerTorcida404 as never);
registrarGanchoDoAno39(v => anoDaTorcida404(v));
