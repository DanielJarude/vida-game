/**
 * VIDA 59 · lote C · O QUE A 58 DEIXOU EM PARTE NA FAMÍLIA. Seis conversas (modelos Laço e Criação):
 *
 *   fil59_escola        a escola do filho de 5 a 7 anos: pública, particular ou bilíngue (a conta entra no mês).
 *   fil59_curso         o que o filho de 15 a 17 vai estudar: você sugere; ele aceita, negocia ou recusa.
 *   fil59_intercambio   seis meses ou um ano fora, pagos pela casa.
 *   fil59_consultorio   o filho formado e o primeiro consultório, escritório ou loja: dado, emprestado ou não.
 *   par59_estudo        a faculdade de quem vive com você, paga pela casa: quatro anos e uma carreira nova.
 *   fam59_parentes      os parentes e o genro em aperto numa casa rica: mesada, ajuda de uma vez ou nada.
 *
 * Todas leem `sistemas/posse58`. As contas de todo mês ficam em `v59/familia59` e aparecem no orçamento com nome.
 * Mensalidades e chances são abstração do jogo (`docs/VIDA59-FONTES.md`).
 */
import type { Conteudo, Ctx } from './base';
import type { Pessoa, Vida } from '../tipos';
import * as P from './papeis';
import { custa, dinheiro, feliz, gp, local, prox, tensao, envolvimento } from './efeitos';
import { filhos, idadePessoa, vinculosVivos } from '../nucleo';
import { clamp } from '../rng';
import { dinheiro as moeda, flex } from '../texto';
import { curso } from '../dados/cursos';
import { CURSOS_NPC } from '../sistemas/filhos';
import { escalaDaCasa58, faixaDaCasa58 } from '../sistemas/posse58';
import { salarioMinimoDoPais } from '../mundo/economia';
import { paisDaVida } from '../mundo/vida';
import { abrirConta59, contasDaFamilia59, PRECO_DA_CONTA59 } from '../sistemas/familiaDaCasa59';

const redondo = (x: number) => (x >= 100000 ? Math.round(x / 10000) * 10000 : Math.round(x / 1000) * 1000);
const k = (c: Ctx) => c.p.filho.id;
const visto = (c: Ctx, chave: string) => c.v.fatos[`${chave}_${k(c)}`] !== undefined;
const marcar = (c: Ctx, chave: string, valor = c.v.t) => { c.v.fatos[`${chave}_${k(c)}`] = valor; };
const emDez = (p: number) => `${Math.max(1, Math.min(9, Math.round(p * 10)))} em cada 10`;
const apt = (p: Pessoa, n: number) => { if (p.vida) p.vida.aptidao = clamp(p.vida.aptidao + n, -1, 1); };
const ele = (c: Ctx, papel = 'filho') => gp(c, papel, 'ele', 'ela', 'elu');
const dele = (c: Ctx, papel = 'filho') => gp(c, papel, 'dele', 'dela', 'delu');
/** A chance de o filho aceitar uma sugestão: a proximidade e o jeito dele para o estudo. */
export const aceita59 = (c: Ctx, base: number) => clamp(base + ((c.v.vinculos[k(c)]?.proximidade ?? 50) - 50) / 200 + (c.p.filho.vida?.aptidao ?? 0) * 0.2, 0.1, 0.9);

/* ------------------------------------------------------------------ o curso */

/** As três sugestões e o que o filho contrapropõe quando negocia (um curso vizinho). */
export const SUGESTOES59: { id: string; curso: string; vizinho: string }[] = [
  { id: 'medicina', curso: 'medicina', vizinho: 'odontologia' },
  { id: 'direito', curso: 'direito', vizinho: 'administracao' },
  { id: 'engenharia', curso: 'eng_civil', vizinho: 'arquitetura' }
];
const idx = (id: string) => CURSOS_NPC.indexOf(id);
const nome = (id: string) => curso(id).nome;

function sugerir(c: Ctx, s: typeof SUGESTOES59[number]) {
  marcar(c, 'fil59_curso_visto');
  const x = c.r.next(), p = aceita59(c, 0.4);
  if (x < p) return {
    texto: `${c.p.filho.nome} ficou quieto um tempo e disse que ${nome(s.curso)} não era má ideia. Passou a semana lendo sobre o curso.`.replace('quieto', gp(c, 'filho', 'quieto', 'quieta', 'quiete')), memoria: `Sugeriu ${nome(s.curso)} a ${c.p.filho.nome}, que aceitou.`, tom: 'bom' as const,
    lembrar: ['filho', `${nome(s.curso)} foi sugestão sua, e a escolha acabou sendo minha também.`, 'apoio'] as [string, string, 'apoio'],
    efeito: () => { marcar(c, 'fil59_curso', idx(s.curso)); c.v.fatos[`fil_quer_${k(c)}`] = 1; prox(c, 'filho', 3); }
  };
  if (x < p + 0.3) return {
    texto: `${c.p.filho.nome} disse que ${nome(s.curso)} não, mas ${nome(s.vizinho)} talvez: "é perto do que você quer e é o que eu aguento". Ficou combinado assim.`, memoria: `Sugeriu ${nome(s.curso)} a ${c.p.filho.nome}; fecharam em ${nome(s.vizinho)}.`, tom: 'neutro' as const,
    lembrar: ['filho', `Você queria ${nome(s.curso)}; ficamos em ${nome(s.vizinho)}.`, 'apoio'] as [string, string, 'apoio'],
    efeito: () => { marcar(c, 'fil59_curso', idx(s.vizinho)); c.v.fatos[`fil_quer_${k(c)}`] = 1; prox(c, 'filho', 1); }
  };
  return {
    texto: `${c.p.filho.nome} ouviu e disse que não: a vida é ${dele(c)}, e ${nome(s.curso)} é sonho seu. A conversa acabou ali.`, memoria: `Sugeriu ${nome(s.curso)} a ${c.p.filho.nome}, que recusou.`, tom: 'ruim' as const,
    lembrar: ['filho', `Você quis escolher o meu curso (${nome(s.curso)}).`, 'conflito'] as [string, string, 'conflito'],
    efeito: () => { tensao(c, 'filho', 8); prox(c, 'filho', -3); }
  };
}

/* ------------------------------------------------------------------ o consultório */

const LOCAL_DA_FORMACAO: [RegExp, string][] = [
  [/Medicina|Odontologia|Psicologia|Fisioterapia|Nutrição|Enfermagem|Farmácia/i, 'consultório'], [/Veterinária/i, 'clínica veterinária'], [/Direito/i, 'escritório de advocacia'],
  [/Contábeis|Administração|Economia/i, 'escritório'], [/Arquitetura|Engenharia|Design/i, 'escritório de projetos'], [/Publicidade|Jornalismo/i, 'agência']
];
export const localDaFormacao59 = (formacao?: string): string => LOCAL_DA_FORMACAO.find(([re]) => re.test(formacao ?? ''))?.[1] ?? 'negócio';
export const capitalDoConsultorio59 = (c: Ctx) => redondo(local(c, Math.round(70000 * escalaDaCasa58(c.v))));
const firmar = (c: Ctx, valor: number) => {
  const f = c.p.filho, l = localDaFormacao59(f.formacao);
  f.ocupacaoId = undefined; f.ocupacao = flex(f.genero, `dono do próprio ${l}`, `dona do próprio ${l}`, `done do próprio ${l}`).replace(/do próprio (clínica|agência)/, 'da própria $1');
  f.renda = Math.max(f.renda, Math.round(valor * 0.035 / 10) * 10); f.aperto = undefined;
  marcar(c, 'fil59_proprio');
};

/* ------------------------------------------------------------------ o estudo de quem vive com você */

const par = (c: Ctx) => c.p.pessoa;
const cursoDoPar = (c: Ctx) => CURSOS_NPC[Math.abs([...par(c).id].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) | 0, 11)) % CURSOS_NPC.length] ?? 'administracao';
const mensalidadeDoPar = (c: Ctx) => local(c, curso(cursoDoPar(c)).mensalidade);

/* ------------------------------------------------------------------ os parentes */

const ADULTOS = ['irmao', 'meio_irmao', 'pai', 'mae', 'filho', 'neto', 'tio', 'primo'];
/** Os parentes e os genros que passam aperto ou vivem com pouco (até quatro), numa casa que tem muito. */
export function parentesEmAperto59(v: Vida): Pessoa[] {
  const sm = salarioMinimoDoPais(paisDaVida(v));
  const ja = new Set(contasDaFamilia59(v).filter(x => x.tipo === 'mesada').map(x => x.pessoa));
  const precisa = (p: Pessoa) => p.vivo && !p.especie && !ja.has(p.id) && idadePessoa(v, p) >= 21 && !p.estudo && (p.aperto?.tipo === 'desemprego' || p.aperto?.tipo === 'dinheiro' || (p.renda > 0 && p.renda < sm * 1.6 && !(p.ocupacao ?? '').startsWith('aposentad') && v.fatos[`par58_parou_${p.id}`] === undefined));
  const parentes = vinculosVivos(v).filter(x => ADULTOS.includes(x.vin.parentesco ?? '') && !x.vin.ruptura && precisa(x.p)).map(x => x.p);
  const genros = filhos(v).filter(f => f.vivo && f.parceiroId).map(f => v.pessoas[f.parceiroId!]).filter((p): p is Pessoa => !!p && precisa(p));
  return [...new Set([...parentes, ...genros])].slice(0, 4);
}
export const mesadaDeBase59 = (v: Vida) => (faixaDaCasa58(v) >= 4 ? 9000 : 3000);
const nomes = (ps: Pessoa[]) => ps.map(p => p.nome.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' e $1');

export const ACONTECIMENTOS_59_FAMILIA: Conteudo[] = [
  {
    id: 'fil59_escola', tipo: 'decisao', idade: [20, 80], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { filho: P.filhoEmCasa(5, 7) },
    quando: c => faixaDaCasa58(c.v) >= 2 && !visto(c, 'fil59_escola'),
    titulo: c => `A escola de ${c.p.filho.nome}`,
    texto: c => `${c.p.filho.nome} faz ${idadePessoa(c.v, c.p.filho) + 1} anos e a matrícula do ano que vem tem de ser feita. A escola pública do bairro tem vaga. A particular fica a dez minutos${faixaDaCasa58(c.v) >= 3 ? ', e a bilíngue, do outro lado da cidade, tem lista de espera que dinheiro resolve' : ''}.`,
    opcoes: [
      { id: 'publica', texto: 'A escola pública do bairro', consequencia: () => 'Nada entra no orçamento. A vida escolar segue como a de toda criança da cidade.',
        resolver: c => { marcar(c, 'fil59_escola', 0); return { texto: `${c.p.filho.nome} foi de uniforme novo, a pé, com os vizinhos.`, memoria: null }; } },
      { id: 'particular', texto: c => `A escola particular (${moeda(local(c, PRECO_DA_CONTA59.escola))} por mês)`, disponivel: c => custa(c, local(c, PRECO_DA_CONTA59.escola) * 6, 'A mensalidade não cabe na conta.'),
        consequencia: c => `${moeda(local(c, PRECO_DA_CONTA59.escola))} entram no orçamento todo mês, até os 17 anos (dá para encerrar em Dinheiro). O jeito ${dele(c)} para o estudo sobe um pouco (+0,08 numa escala de −1 a 1): pesa no vestibular e no primeiro emprego.`,
        resolver: c => ({ texto: `${c.p.filho.nome} começou na escola nova. No primeiro mês já trazia lição de casa todo dia.`, memoria: `Pôs ${c.p.filho.nome} na escola particular.`, efeito: () => { marcar(c, 'fil59_escola', 1); apt(c.p.filho, 0.08); abrirConta59(c.v, { tipo: 'escola', pessoa: k(c), mes: PRECO_DA_CONTA59.escola, ate: c.p.filho.tNasc + 18 * 12 }); } }) },
      { id: 'bilingue', texto: c => `A escola bilíngue (${moeda(local(c, PRECO_DA_CONTA59.bilingue))} por mês)`, disponivel: c => (faixaDaCasa58(c.v) >= 3 ? custa(c, local(c, PRECO_DA_CONTA59.bilingue) * 6, 'A mensalidade não cabe na conta.') : false),
        consequencia: c => `${moeda(local(c, PRECO_DA_CONTA59.bilingue))} entram no orçamento todo mês, até os 17 anos (dá para encerrar em Dinheiro). O jeito ${dele(c)} para o estudo sobe mais (+0,14), e ${ele(c)} cresce falando duas línguas.`,
        resolver: c => ({ texto: `${c.p.filho.nome} voltou do primeiro dia contando as cores em outra língua.`, memoria: `Pôs ${c.p.filho.nome} na escola bilíngue.`, efeito: () => { marcar(c, 'fil59_escola', 2); apt(c.p.filho, 0.14); abrirConta59(c.v, { tipo: 'bilingue', pessoa: k(c), mes: PRECO_DA_CONTA59.bilingue, ate: c.p.filho.tNasc + 18 * 12 }); } }) }
    ]
  },
  {
    id: 'fil59_curso', tipo: 'decisao', idade: [32, 90], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { filho: P.filhoEmCasa(15, 17) },
    quando: c => !visto(c, 'fil59_curso_visto') && !c.p.filho.estudo && !c.p.filho.formacao && !c.p.filho.vida?.parouDeEstudar && c.v.fatos[`fil_quer_${k(c)}`] !== 0,
    titulo: c => `O que ${c.p.filho.nome} vai estudar`,
    texto: c => `${c.p.filho.nome}, aos ${idadePessoa(c.v, c.p.filho)}, perguntou no jantar o que você acha que ${ele(c)} devia fazer da vida. Ainda não sabe, e quer ouvir.`,
    opcoes: [
      // A primeira opção é a que não mexe na relação (é o caminho comum de quem não escolhe).
      { id: 'livre', texto: c => `Dizer que a escolha é ${dele(c)}`, comportamento: { empatia: 1 },
        consequencia: () => 'O curso fica pelo que a vida mostrar (o talento da infância ou o acaso). A proximidade sobe 3.',
        resolver: c => { marcar(c, 'fil59_curso_visto'); return { texto: `${c.p.filho.nome} riu: "isso não ajuda". Mas pareceu ${gp(c, 'filho', 'aliviado', 'aliviada', 'aliviade')}.`, memoria: null, lembrar: ['filho', 'Quando perguntei o que estudar, você disse que a escolha era minha.', 'apoio'], efeito: () => { prox(c, 'filho', 3); } }; } },
      ...SUGESTOES59.map(s => ({
        id: s.id, texto: () => `Sugerir ${nome(s.curso)}`,
        consequencia: (c: Ctx) => `Sugestões assim são aceitas ${emDez(aceita59(c, 0.4))} (pesam a proximidade de vocês e o jeito ${dele(c)} para o estudo). Três em cada dez acabam em acordo: ${nome(s.vizinho)}. No resto, ${ele(c)} recusa e a tensão sobe 8.`,
        resolver: (c: Ctx) => sugerir(c, s)
      }))
    ]
  },
  {
    id: 'fil59_intercambio', tipo: 'decisao', idade: [32, 90], tema: 'filhos', repetir: 0,
    papeis: { filho: P.filhoEmCasa(15, 17) },
    quando: c => faixaDaCasa58(c.v) >= 2 && !visto(c, 'fil59_intercambio') && !c.p.filho.vida?.parouDeEstudar,
    titulo: c => `O intercâmbio de ${c.p.filho.nome}`,
    texto: c => `${c.p.filho.nome} chegou da escola com o folheto de uma agência: um semestre ou um ano letivo em outro país, morando com uma família de lá. Deixou o folheto em cima da mesa, do seu lado.`,
    opcoes: [
      { id: 'semestre', texto: c => `Pagar um semestre fora (${moeda(local(c, 30000))})`, disponivel: c => custa(c, local(c, 30000), 'A conta não cobre o intercâmbio.'),
        consequencia: c => `${moeda(local(c, 30000))} saem da conta. ${c.p.filho.nome} passa seis meses fora e volta com outra língua: o jeito ${dele(c)} para o estudo sobe 0,08, e a proximidade sobe 4.`,
        resolver: c => ({ texto: `${c.p.filho.nome} embarcou em agosto e voltou em fevereiro, mais alt${gp(c, 'filho', 'o', 'a', 'e')} e falando no telefone numa língua que você não entende.`, memoria: `Pagou seis meses de intercâmbio para ${c.p.filho.nome}.`, tom: 'bom', lembrar: ['filho', 'Os seis meses fora foram presente seu.', 'apoio'], efeito: () => { marcar(c, 'fil59_intercambio'); dinheiro(c, -local(c, 30000)); apt(c.p.filho, 0.08); prox(c, 'filho', 4); } }) },
      { id: 'ano', texto: c => `Pagar o ano letivo inteiro (${moeda(local(c, 70000))})`, disponivel: c => (faixaDaCasa58(c.v) >= 3 ? custa(c, local(c, 70000), 'A conta não cobre o ano fora.') : false),
        consequencia: c => `${moeda(local(c, 70000))} saem da conta. Um ano fora: o jeito ${dele(c)} para o estudo sobe 0,14 e a proximidade sobe 2 (um ano de casa sem ${c.p.filho.nome}, e a sua felicidade cai 2).`,
        resolver: c => ({ texto: `Um ano inteiro de chamada de vídeo aos domingos. ${c.p.filho.nome} voltou com sotaque e com opinião sobre tudo.`, memoria: `Pagou um ano de intercâmbio para ${c.p.filho.nome}.`, tom: 'bom', lembrar: ['filho', 'O ano fora foi presente seu.', 'apoio'], efeito: () => { marcar(c, 'fil59_intercambio'); dinheiro(c, -local(c, 70000)); apt(c.p.filho, 0.14); prox(c, 'filho', 2); feliz(c, -2); } }) },
      { id: 'nao', texto: 'Dizer que agora não', consequencia: () => 'Nada sai da conta. A proximidade cai 2.',
        resolver: c => ({ texto: `${c.p.filho.nome} guardou o folheto na mochila e não tocou mais no assunto.`, memoria: null, efeito: () => { marcar(c, 'fil59_intercambio'); prox(c, 'filho', -2); } }) }
    ]
  },
  {
    id: 'fil59_consultorio', tipo: 'decisao', idade: [42, 95], tema: 'filhos', prioritario: true, repetir: 0,
    papeis: { filho: P.filho(23, 34) },
    quando: c => faixaDaCasa58(c.v) >= 3 && !!c.p.filho.formacao && !c.p.filho.estudo && !visto(c, 'fil59_consultorio') && !visto(c, 'fil58_negocio') && !/próprio|própria/.test(c.p.filho.ocupacao ?? ''),
    titulo: c => `O ${localDaFormacao59(c.p.filho.formacao)} de ${c.p.filho.nome}`.replace(/^O (clínica|agência)/, 'A $1'),
    texto: c => `${c.p.filho.nome}, formad${gp(c, 'filho', 'o', 'a', 'e')} em ${c.p.filho.formacao}, trabalha para os outros${c.p.filho.renda > 0 ? ` por ${moeda(c.p.filho.renda)} ao mês` : ''}. No almoço de domingo, falou de um ponto que vagou e de quanto custaria montar ${dele(c) === 'dela' ? 'o dela' : 'o dele'}: ${moeda(capitalDoConsultorio59(c))}. Não pediu. Contou.`,
    opcoes: [
      { id: 'dar', texto: c => `Dar os ${moeda(capitalDoConsultorio59(c))}`, comportamento: { generosidade: 2 }, disponivel: c => custa(c, capitalDoConsultorio59(c), 'A conta não cobre esse capital.'),
        consequencia: c => `${moeda(capitalDoConsultorio59(c))} saem da sua conta e não voltam. De cada 10 começos assim, com a formação que ${ele(c)} tem, 8 se firmam: ${c.p.filho.nome} passa a viver do próprio ${localDaFormacao59(c.p.filho.formacao)}.`,
        resolver: c => {
          const valor = capitalDoConsultorio59(c), firmou = c.r.chance(0.8);
          return { texto: firmou ? `${c.p.filho.nome} assinou o aluguel na mesma semana. Seis meses depois, a agenda já não tinha horário vago.` : `${c.p.filho.nome} abriu, penou dois anos e fechou. Voltou a trabalhar para os outros, sem dever nada a ninguém.`,
            memoria: firmou ? `Deu a ${c.p.filho.nome} o capital do primeiro ${localDaFormacao59(c.p.filho.formacao)}, que se firmou.` : `Deu a ${c.p.filho.nome} o capital de um ${localDaFormacao59(c.p.filho.formacao)} que não vingou.`, tom: firmou ? 'bom' : 'neutro',
            lembrar: ['filho', `Você pôs ${moeda(valor)} para eu começar por conta própria.`, 'apoio'], efeito: () => { marcar(c, 'fil59_consultorio'); dinheiro(c, -valor); prox(c, 'filho', firmou ? 10 : 6); if (firmou) firmar(c, valor); } };
        } },
      { id: 'emprestar', texto: 'Emprestar, para devolver em cinco anos', comportamento: { disciplina: 1 }, disponivel: c => custa(c, capitalDoConsultorio59(c), 'A conta não cobre esse capital.'),
        consequencia: c => `${moeda(capitalDoConsultorio59(c))} saem da conta. Firmando (8 em cada 10), ${c.p.filho.nome} devolve ${moeda(Math.round(capitalDoConsultorio59(c) / 5))} por ano, por cinco anos. Não firmando, o dinheiro não volta.`,
        resolver: c => {
          const valor = capitalDoConsultorio59(c), firmou = c.r.chance(0.8);
          return { texto: firmou ? `${c.p.filho.nome} fez questão de assinar um papel. A primeira parcela veio no fim do ano, com um bilhete.` : `${c.p.filho.nome} abriu e fechou em dois anos. Sobre o empréstimo, vocês dois sabem que não há de onde tirar.`,
            memoria: firmou ? `Emprestou a ${c.p.filho.nome} o capital do primeiro ${localDaFormacao59(c.p.filho.formacao)}.` : `Emprestou a ${c.p.filho.nome} um capital que não voltou.`, tom: firmou ? 'bom' : 'ruim',
            lembrar: ['filho', `Você me emprestou ${moeda(valor)} para começar.`, 'apoio'],
            efeito: () => { marcar(c, 'fil59_consultorio'); dinheiro(c, -valor); prox(c, 'filho', firmou ? 6 : 2); if (firmou) { firmar(c, valor); ((c.v.familia59 ??= {}).devolve ??= []).push({ pessoa: k(c), ano: Math.round(valor / 5), ate: c.v.t + 60 }); } } };
        } },
      { id: 'nao', texto: 'Dizer que cada um faz o seu caminho', consequencia: () => 'Nada sai da conta. A proximidade cai 3.',
        resolver: c => ({ texto: `${c.p.filho.nome} mudou de assunto e serviu mais arroz.`, memoria: null, lembrar: ['filho', 'Falei do meu sonho de abrir o meu, e você mudou de assunto.', 'conflito'], efeito: () => { marcar(c, 'fil59_consultorio'); prox(c, 'filho', -3); } }) }
    ]
  },
  {
    id: 'par59_estudo', tipo: 'decisao', idade: [22, 70], tema: 'amor', repetir: 0,
    papeis: { pessoa: P.conjuge },
    quando: c => faixaDaCasa58(c.v) >= 2 && idadePessoa(c.v, par(c)) >= 22 && idadePessoa(c.v, par(c)) <= 52 && !par(c).estudo && par(c).vida?.escolaridade !== 'superior' && c.v.fatos[`par59_estudo_${par(c).id}`] === undefined,
    titulo: c => `A faculdade que ${par(c).nome} não fez`,
    texto: c => `${par(c).nome} parou na vitrine de uma faculdade, leu a lista de cursos até o fim e disse que, se tivesse tido como, teria feito ${nome(cursoDoPar(c))}. Depois riu, como quem já passou da hora.`,
    opcoes: [
      { id: 'pagar', texto: c => `Dizer que a casa paga (${moeda(mensalidadeDoPar(c))} por mês, quatro anos)`, comportamento: { generosidade: 1 }, disponivel: c => custa(c, mensalidadeDoPar(c) * 6, 'A mensalidade não cabe na conta.'),
        consequencia: c => `${par(c).nome} decide: 7 em cada 10 aceitam. Aceitando, ${moeda(mensalidadeDoPar(c))} entram no orçamento todo mês por quatro anos (dá para encerrar em Dinheiro); na formatura, ${gp(c, 'pessoa', 'ele', 'ela', 'elu')} passa ao cargo de entrada da profissão nova.`,
        resolver: c => {
          c.v.fatos[`par59_estudo_${par(c).id}`] = c.v.t;
          if (!c.r.chance(0.7)) return { texto: `${par(c).nome} agradeceu, pensou uma semana e disse que não: gosta da vida que tem.`, memoria: null, efeito: () => { envolvimento(c, 'pessoa', 3); } };
          const id = cursoDoPar(c);
          return { texto: `${par(c).nome} fez a matrícula no dia seguinte. Comprou caderno, como quem tem dezoito.`, memoria: `A casa passou a pagar ${nome(id)} para ${par(c).nome}.`, tom: 'bom', lembrar: ['pessoa', `A faculdade de ${nome(id)} foi ideia sua, quando eu achava que já tinha passado da hora.`, 'apoio'],
            efeito: () => { par(c).estudo = { curso: nome(id), paga: 'familia', tFim: c.v.t + 48, nivel: 'superior' }; abrirConta59(c.v, { tipo: 'faculdade', pessoa: par(c).id, mes: curso(id).mensalidade, ate: c.v.t + 48, curso: nome(id) }); envolvimento(c, 'pessoa', 8); tensao(c, 'pessoa', -4); } };
        } },
      { id: 'nao', texto: 'Rir junto e seguir andando', consequencia: () => 'Nada muda. O assunto não volta.',
        resolver: c => { c.v.fatos[`par59_estudo_${par(c).id}`] = c.v.t; return { texto: 'Vocês atravessaram a rua e falaram de outra coisa.', memoria: null }; } }
    ]
  },
  {
    id: 'fam59_parentes', tipo: 'decisao', idade: [28, 95], tema: 'familia', repetir: 10,
    quando: c => faixaDaCasa58(c.v) >= 3 && parentesEmAperto59(c.v).length > 0 && !c.v.justica?.prisao,
    titulo: 'Os parentes e o dinheiro da casa',
    texto: c => { const ps = parentesEmAperto59(c.v); return `A casa tem muito, e ${nomes(ps)} ${ps.length > 1 ? 'vivem' : 'vive'} contando moeda: ${ps.map(p => `${p.nome.split(' ')[0]} ${p.aperto?.tipo === 'desemprego' ? 'sem emprego' : p.renda > 0 ? `com ${moeda(p.renda)} ao mês${p.ocupacao ? ` (${p.ocupacao})` : ''}` : 'sem renda'}`).join('; ')}. Ninguém pediu nada. Em almoço de família, isso se vê.`; },
    opcoes: [
      { id: 'mesada', texto: c => `Montar uma mesada (${moeda(local(c, mesadaDeBase59(c.v)))} por mês para cada)`, comportamento: { generosidade: 2, familia: 1 }, disponivel: c => custa(c, local(c, mesadaDeBase59(c.v)) * parentesEmAperto59(c.v).length * 6, 'A conta não sustenta a mesada.'),
        consequencia: c => `${moeda(local(c, mesadaDeBase59(c.v)) * parentesEmAperto59(c.v).length)} entram no orçamento todo mês, por dez anos (cada mesada pode ser encerrada em Dinheiro). O aperto de cada um acaba, e a proximidade com quem é do seu convívio sobe 6.`,
        resolver: c => { const ps = parentesEmAperto59(c.v); return { texto: `Você falou com um de cada vez, sem plateia. ${ps.length > 1 ? 'Todos aceitaram' : `${ps[0].nome.split(' ')[0]} aceitou`}, com mais ou menos jeito.`, memoria: `Passou a dar mesada a ${nomes(ps)}.`, tom: 'bom',
          efeito: () => { for (const p of ps) { abrirConta59(c.v, { tipo: 'mesada', pessoa: p.id, mes: mesadaDeBase59(c.v), ate: c.v.t + 120 }); p.aperto = undefined; const vin = c.v.vinculos[p.id]; if (vin) vin.proximidade = clamp(vin.proximidade + 6); } } }; } },
      { id: 'umavez', texto: c => `Ajudar de uma vez (${moeda(local(c, mesadaDeBase59(c.v)) * 6)} para cada)`, comportamento: { generosidade: 1 }, disponivel: c => custa(c, local(c, mesadaDeBase59(c.v)) * 6 * parentesEmAperto59(c.v).length, 'A conta não cobre.'),
        consequencia: c => `${moeda(local(c, mesadaDeBase59(c.v)) * 6 * parentesEmAperto59(c.v).length)} saem da conta agora. O aperto de hoje acaba; o de amanhã, não se sabe. A proximidade sobe 3.`,
        resolver: c => { const ps = parentesEmAperto59(c.v); const total = local(c, mesadaDeBase59(c.v)) * 6 * ps.length; return { texto: 'Um envelope para cada um, entregue em mãos.', memoria: `Ajudou ${nomes(ps)} com dinheiro, de uma vez.`,
          efeito: () => { dinheiro(c, -total); for (const p of ps) { p.aperto = undefined; const vin = c.v.vinculos[p.id]; if (vin) vin.proximidade = clamp(vin.proximidade + 3); } } }; } },
      { id: 'nada', texto: 'Cada um cuida da sua vida', consequencia: () => 'Nada sai da conta. O jogo volta a perguntar daqui a dez anos.',
        resolver: () => ({ texto: 'O almoço seguiu. Você pagou a conta do restaurante, como sempre.', memoria: null }) }
    ]
  }
];
