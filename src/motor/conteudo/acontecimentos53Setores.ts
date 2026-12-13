/**
 * VIDA 53 · Fase 3 — os grandes setores pedem resposta. Modelo: Campo (o setor) + Mesa (o assunto do ano).
 *
 * Os acasos de cada setor (o recall, a inadimplência, o embargo) já aconteciam sozinhos (`empresas129`). Agora, uma vez
 * por ano, a empresa grande da pessoa traz um assunto do setor que é DECISÃO: o defeito que só a engenharia viu (chamar
 * o recall antes da manchete?), a carteira de crédito que cresce rápido demais, a rota que não fecha a conta, o
 * distrato em onda. Dois assuntos por setor, nos dez setores; cada um uma vez por vida (memória da Fase 0); cada saída
 * diz antes o que custa (em parte da receita do ano) e o que muda no nome.
 */
import type { Conteudo, Ctx } from './base';
import { clamp, rngDe } from '../rng';
import { anoDe } from '../tempo';
import { dinheiro } from '../texto';
import { empresasAtivas } from '../sistemas/empresas';
import { setorGrande } from '../dados/empresas129';
import { marcarVisto53, sortear53 } from '../v53/vistos53';
import type { Empresa } from '../tipos';

interface SaidaSetor53 { id: string; texto: string; consequencia: string; /** Parte da receita do ano (negativo: custa). */ caixa?: number; reputacao?: number; /** Chance de dar certo (o resto: `senao`). */ chance?: number; senao?: { caixa?: number; reputacao?: number; texto: string } }
interface SitSetor53 { id: string; titulo: string; texto: string; desde?: number; saidas: SaidaSetor53[] }

export const SETORES53: Record<string, SitSetor53[]> = {
  tecnologia: [
    { id: 'aquisicao', titulo: 'A gigante quer comprar o time', texto: 'Uma gigante do setor quer contratar os cinco melhores engenheiros de uma vez, com bônus que a empresa não consegue cobrir.', saidas: [
      { id: 'acoes', texto: 'Dar participação na empresa a quem ficar', consequencia: 'Não sai do caixa agora; o time fica e os projetos andam.', reputacao: 2 },
      { id: 'cobrir', texto: 'Cobrir a proposta em dinheiro', consequencia: 'Custa cerca de 3% da receita do ano; o time fica.', caixa: -0.03 },
      { id: 'deixar', texto: 'Deixar ir e contratar de novo', consequencia: 'Não custa agora; os projetos atrasam e o produto sente.', reputacao: -4 }] },
    { id: 'dados', titulo: 'Os dados dos usuários', texto: 'Um anunciante oferece muito dinheiro pelos dados de uso dos clientes, "anonimizados".', desde: 2008, saidas: [
      { id: 'recusar', texto: 'Recusar', consequencia: 'Nada entra; a confiança dos clientes fica intacta.', reputacao: 2 },
      { id: 'vender', texto: 'Vender os dados', consequencia: 'Entra cerca de 4% da receita; se vazar a história, o estrago é grande.', caixa: 0.04, chance: 0.6, senao: { caixa: 0.04, reputacao: -12, texto: 'Um jornalista descobriu a venda. A manchete correu o país.' } }] },
  ],
  construtora: [
    { id: 'lancamento', titulo: 'O lançamento', texto: 'O terreno está comprado e o projeto aprovado. Lançar agora, com juros altos, ou esperar o mercado virar?', saidas: [
      { id: 'lancar', texto: 'Lançar já, com desconto de lançamento', consequencia: 'O dinheiro das vendas entra antes; cada unidade rende menos.', caixa: 0.03 },
      { id: 'esperar', texto: 'Segurar um ano', consequencia: 'O terreno fica parado (custa cerca de 2% da receita); se o mercado melhorar, vende melhor.', caixa: -0.02, chance: 0.55, senao: { caixa: -0.02, texto: 'O mercado não virou: o lançamento saiu no mesmo preço, um ano depois.' } }] },
    { id: 'vicio', titulo: 'A rachadura no prédio entregue', texto: 'Moradores de um prédio entregue há dois anos acharam rachaduras na garagem. O laudo diz que é da obra.', saidas: [
      { id: 'reparar', texto: 'Reparar tudo e assumir', consequencia: 'Custa cerca de 2% da receita; o nome da construtora sai inteiro.', caixa: -0.02, reputacao: 3 },
      { id: 'contestar', texto: 'Contestar o laudo na Justiça', consequencia: 'Não custa agora; os moradores vão à televisão.', reputacao: -7 }] },
  ],
  industria: [
    { id: 'automacao', titulo: 'A linha automatizada', texto: 'Os robôs da linha nova fazem o trabalho de duzentas pessoas. O sindicato pede uma conversa.', desde: 1990, saidas: [
      { id: 'transicao', texto: 'Automatizar aos poucos, recolocando quem der', consequencia: 'Custa cerca de 2% da receita em requalificação; a cidade vê como foi feito.', caixa: -0.02, reputacao: 3 },
      { id: 'tudo', texto: 'Automatizar de uma vez e demitir', consequencia: 'A economia vem rápido (cerca de 3% da receita); a cidade não esquece.', caixa: 0.03, reputacao: -6 }] },
    { id: 'exportar', titulo: 'O pedido de fora', texto: 'Um importador europeu quer um pedido grande, com certificação que a fábrica ainda não tem.', saidas: [
      { id: 'certificar', texto: 'Certificar a fábrica e aceitar', consequencia: 'Custa cerca de 2% da receita; abre a porta para outros pedidos de fora.', caixa: -0.02, reputacao: 4 },
      { id: 'recusar', texto: 'Ficar no mercado interno', consequencia: 'Nada muda.' }] },
  ],
  montadora: [
    { id: 'recall_voluntario', titulo: 'O defeito que só a engenharia viu', texto: 'A engenharia achou um defeito no freio de um modelo vendido há um ano. Ninguém se feriu. Ainda.', saidas: [
      { id: 'chamar', texto: 'Chamar o recall agora, antes de qualquer acidente', consequencia: 'Custa cerca de 3% da receita; a marca sai como quem cuida.', caixa: -0.03, reputacao: 2 },
      { id: 'silencio', texto: 'Corrigir só nos carros novos', consequencia: 'Não custa agora. Se acontecer um acidente, é escândalo.', chance: 0.7, senao: { caixa: -0.06, reputacao: -15, texto: 'Houve um acidente, e a imprensa achou o relatório da engenharia.' } }] },
    { id: 'eletrico', titulo: 'O carro elétrico', texto: 'O mundo está trocando de motor. Desenvolver um elétrico custa caro e leva anos.', desde: 2015, saidas: [
      { id: 'investir', texto: 'Desenvolver o elétrico', consequencia: 'Custa cerca de 4% da receita por agora; a marca fica no futuro.', caixa: -0.04, reputacao: 4 },
      { id: 'licenciar', texto: 'Licenciar a plataforma de uma estrangeira', consequencia: 'Custa menos (cerca de 1,5%); o carro sai, sem ser seu.', caixa: -0.015, reputacao: 1 },
      { id: 'esperar', texto: 'Esperar o mercado amadurecer', consequencia: 'Não custa; a marca começa a parecer velha.', reputacao: -3 }] },
  ],
  banco: [
    { id: 'carteira', titulo: 'O crédito que cresce rápido demais', texto: 'A carteira de crédito pessoal cresceu metade em um ano. A área de risco quer frear; a comercial quer acelerar.', saidas: [
      { id: 'frear', texto: 'Frear e apertar a análise', consequencia: 'Cresce menos (deixa de ganhar cerca de 2% da receita); o calote não vem.', caixa: -0.02 },
      { id: 'acelerar', texto: 'Acelerar', consequencia: 'Ganha mais agora; se a economia virar, o calote vem junto.', caixa: 0.03, chance: 0.6, senao: { caixa: -0.04, texto: 'A economia virou: o calote comeu o que o crédito rendeu.' } }] },
    { id: 'regulador', titulo: 'A inspeção do Banco Central', texto: 'A inspeção encontrou falhas no controle de lavagem de dinheiro. Ainda não é multa: é um prazo.', saidas: [
      { id: 'corrigir', texto: 'Corrigir tudo e contratar auditoria', consequencia: 'Custa cerca de 1% da receita; o assunto morre no prazo.', caixa: -0.01, reputacao: 1 },
      { id: 'minimo', texto: 'Fazer o mínimo para fechar o prazo', consequencia: 'Quase não custa; se a próxima inspeção voltar, vem multa e manchete.', chance: 0.65, senao: { caixa: -0.03, reputacao: -8, texto: 'A segunda inspeção voltou. Desta vez, com multa e nota no jornal.' } }] },
  ],
  aerea: [
    { id: 'rota', titulo: 'A rota que não fecha a conta', texto: 'A rota para uma capital do Norte voa meio vazia há dois anos. O governador pede para não cortar.', saidas: [
      { id: 'manter', texto: 'Manter a rota', consequencia: 'Custa cerca de 1% da receita por ano; a região agradece.', caixa: -0.01, reputacao: 2 },
      { id: 'cortar', texto: 'Cortar e pôr o avião numa rota cheia', consequencia: 'O avião passa a dar lucro (cerca de 1,5% da receita); a região perde o voo.', caixa: 0.015, reputacao: -2 }] },
    { id: 'hedge', titulo: 'O preço do combustível', texto: 'O querosene está barato agora. A tesouraria propõe travar o preço de um ano inteiro.', saidas: [
      { id: 'travar', texto: 'Travar o preço do ano', consequencia: 'Se o petróleo subir, a empresa ganha; se cair, paga mais que os outros.', chance: 0.55, caixa: 0.02, senao: { caixa: -0.02, texto: 'O petróleo caiu. A concorrente voou mais barato o ano inteiro.' } },
      { id: 'mercado', texto: 'Comprar a preço de mercado, como sempre', consequencia: 'Nada muda.' }] },
  ],
  aeroespacial: [
    { id: 'reutilizar', titulo: 'O foguete reutilizável', texto: 'Os engenheiros querem pousar o primeiro estágio para usá-lo de novo. Ninguém ainda conseguiu na empresa.', desde: 2012, saidas: [
      { id: 'tentar', texto: 'Tentar o pouso', consequencia: 'Custa cerca de 3% da receita em testes; se der certo, o lançamento fica muito mais barato.', caixa: -0.03, chance: 0.5, reputacao: 6, senao: { caixa: -0.03, reputacao: -2, texto: 'O estágio caiu no mar em pedaços. A equipe aprendeu; o mercado viu.' } },
      { id: 'nao', texto: 'Seguir com o foguete descartável', consequencia: 'Nada muda.' }] },
    { id: 'militar', titulo: 'O contrato militar', texto: 'As Forças Armadas querem a empresa num programa de satélites de defesa. Contrato longo, sigilo e uma parte da equipe contra.', saidas: [
      { id: 'aceitar', texto: 'Aceitar o contrato', consequencia: 'Entra cerca de 4% da receita; alguns engenheiros saem.', caixa: 0.04, reputacao: -2 },
      { id: 'recusar', texto: 'Ficar no mercado civil', consequencia: 'Nada muda.' }] },
  ],
  semicondutores: [
    { id: 'fabrica', titulo: 'A fábrica nova', texto: 'Falta chip no mundo, e o governo oferece incentivo para uma fábrica nova. Fábrica de chip leva anos e bilhões.', desde: 2020, saidas: [
      { id: 'construir', texto: 'Aceitar o incentivo e construir', consequencia: 'Custa cerca de 3% da receita por agora; se o ciclo virar antes, sobra capacidade.', caixa: -0.03, reputacao: 3 },
      { id: 'nao', texto: 'Esperar o próximo ciclo', consequencia: 'Nada muda.' }] },
    { id: 'cliente', titulo: 'O cliente único', texto: 'Uma fabricante de celulares quer comprar metade da produção, com exclusividade e preço fixo por três anos.', saidas: [
      { id: 'aceitar', texto: 'Fechar a exclusividade', consequencia: 'Venda garantida (cerca de 2% a mais de receita); a empresa fica na mão de um cliente.', caixa: 0.02 },
      { id: 'recusar', texto: 'Vender a quem pagar mais', consequencia: 'Nada muda.' }] },
  ],
  energia: [
    { id: 'solar', titulo: 'O parque solar', texto: 'O sol do semiárido ficou barato de aproveitar. Um parque solar novo pede terra, linha de transmissão e licença.', desde: 2015, saidas: [
      { id: 'construir', texto: 'Construir o parque', consequencia: 'Custa cerca de 3% da receita por agora; a geração fica mais barata e menos dependente da chuva.', caixa: -0.03, reputacao: 4 },
      { id: 'nao', texto: 'Ficar nas usinas que tem', consequencia: 'Nada muda.' }] },
    { id: 'comunidade', titulo: 'A comunidade da barragem', texto: 'Uma comunidade ribeirinha diz que a barragem secou o rio dela, e o Ministério Público abriu inquérito.', saidas: [
      { id: 'acordo', texto: 'Fazer um acordo com a comunidade', consequencia: 'Custa cerca de 1% da receita; o inquérito vira termo de ajuste.', caixa: -0.01, reputacao: 3 },
      { id: 'brigar', texto: 'Defender-se no processo', consequencia: 'Não custa agora; a disputa vai para o noticiário.', reputacao: -5 }] },
  ],
  infraestrutura: [
    { id: 'pedagio', titulo: 'O pedágio', texto: 'A estrada concedida precisa de duplicação. O contrato permite subir o pedágio para pagar a obra.', saidas: [
      { id: 'subir', texto: 'Subir o pedágio e duplicar', consequencia: 'A obra se paga; os motoristas reclamam.', caixa: 0.02, reputacao: -3 },
      { id: 'absorver', texto: 'Duplicar sem subir o pedágio', consequencia: 'Custa cerca de 2% da receita; o governo fica do seu lado na renovação.', caixa: -0.02, reputacao: 3 }] },
    { id: 'aditivo', titulo: 'O aditivo', texto: 'Um assessor do governo sugere um aditivo generoso no contrato do porto — e uma "contribuição" para a campanha.', saidas: [
      { id: 'recusar', texto: 'Recusar', consequencia: 'O aditivo não sai; a empresa dorme tranquila.' },
      { id: 'aceitar', texto: 'Aceitar o aditivo', consequencia: 'Entra cerca de 5% da receita; se virar investigação, é a empresa no centro dela.', caixa: 0.05, chance: 0.5, senao: { caixa: -0.04, reputacao: -15, texto: 'A operação da Polícia Federal chegou à sede numa terça-feira às seis da manhã.' } }] },
  ],
};

/** A empresa grande (da pessoa, que decide) com assunto do setor neste ano. */
function empSetor(c: Ctx): { e: Empresa; s: SitSetor53 } | undefined {
  const ano = anoDe(c.v.t);
  for (const e of empresasAtivas(c.v)) {
    if (e.papel === 'investidor' || !setorGrande(e.tipo) || !SETORES53[e.tipo]) continue;
    if (c.v.t - e.tInicio < 12 || !(e.ultimo?.receita && e.ultimo.receita > 0)) continue;
    const xs = SETORES53[e.tipo].filter(s => !s.desde || ano >= s.desde);
    const s = sortear53(c.v, `emp53_setor_${e.tipo}`, xs, x => x.id, rngDe(c.v.id, 'emp53_setor', e.id, ano), ano, { regra: { unica: true }, marcar: false });
    if (s) return { e, s };
  }
  return undefined;
}
const receitaDe = (e: Empresa) => Math.max(0, e.ultimo?.receita ?? 0);
const valor = (e: Empresa, frac: number) => Math.round(receitaDe(e) * Math.abs(frac) / 1000) * 1000;

function opcaoDoSetor(k: number) {
  return {
    id: `s${k}`,
    texto: (c: Ctx) => empSetor(c)?.s.saidas[k]?.texto ?? '—',
    disponivel: (c: Ctx) => {
      const x = empSetor(c);
      const o = x?.s.saidas[k];
      if (!x || !o) return false;
      return o.caixa && o.caixa < 0 && x.e.caixa < valor(x.e, o.caixa) ? 'O caixa da empresa não cobre agora.' : true;
    },
    consequencia: (c: Ctx) => {
      const x = empSetor(c);
      const o = x?.s.saidas[k];
      return o ? `${o.consequencia}${o.caixa ? ` (${o.caixa < 0 ? 'sai' : 'entra'} perto de ${dinheiro(valor(x!.e, o.caixa))}.)` : ''}` : undefined;
    },
    resolver: (c: Ctx) => {
      const { e, s } = empSetor(c)!;
      const o = s.saidas[k];
      const deu = o.chance === undefined || rngDe(c.v.id, 'emp53_setor_sorte', e.id, s.id).chance(o.chance);
      const fim = deu ? { caixa: o.caixa, reputacao: o.reputacao, texto: '' } : { ...o.senao!, texto: o.senao!.texto };
      return {
        texto: deu ? `${o.texto}. ${o.consequencia}` : fim.texto,
        memoria: null,
        tom: deu ? undefined : ('ruim' as const),
        efeito: () => {
          marcarVisto53(c.v, `emp53_setor_${e.tipo}`, s.id, anoDe(c.v.t));
          c.v.fatos['emp53_setor_ano'] = anoDe(c.v.t);
          if (fim.caixa) e.caixa += (fim.caixa < 0 ? -1 : 1) * valor(e, fim.caixa);
          if (fim.reputacao) e.reputacao = clamp(e.reputacao + fim.reputacao);
          (e.historia ??= []).push({ t: c.v.t, texto: `${s.titulo}: ${o.texto.charAt(0).toLowerCase()}${o.texto.slice(1)}.` });
        }
      };
    }
  };
}

const SETOR: Conteudo = {
  id: 'emp53_setor', tipo: 'decisao', idade: [18, 100], tema: 'trabalho', repetir: 0, peso: 3,
  quando: c => c.v.fatos['emp53_setor_ano'] !== anoDe(c.v.t) && !!empSetor(c),
  titulo: c => { const x = empSetor(c)!; return `${x.e.nome}: ${x.s.titulo.charAt(0).toLowerCase()}${x.s.titulo.slice(1)}`; },
  texto: c => empSetor(c)!.s.texto,
  opcoes: [0, 1, 2].map(opcaoDoSetor)
};

export const ACONTECIMENTOS_53_SETORES: Conteudo[] = [SETOR];
export const ASSUNTOS_POR_SETOR53 = Object.fromEntries(Object.entries(SETORES53).map(([k, xs]) => [k, xs.length]));
