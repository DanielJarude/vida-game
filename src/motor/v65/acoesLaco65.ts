/**
 * VIDA 65 · as ações da criação: o que o jogador pode PROPOR ao filho que ainda cresce (a aba "O laço" só tinha ações para
 * adultos). Entram em `ACOES_LACO53['filho:menor']`, escolhidas por `acoesDoLaco53` para menores de 18.
 */
import { ACOES_LACO53, type AcaoLaco53 } from '../v53/laco/laco53';
import { sm44 } from '../v44/criacao/criacao44';
import { idadePessoa } from '../nucleo';

const nome = (p: { nome: string }) => p.nome;

const CRIANCA: AcaoLaco53[] = [
  { id: 'k65_ler_juntos', rotulo: p => `Ler uma história com ${nome(p)} antes de dormir`, sobre: 'Dez minutos que viram o melhor do dia.', quando: (v, p) => idadePessoa(v, p) <= 11, bom: { prox: 6, conf: 4 }, tBom: p => `${nome(p)} escolheu o livro e dormiu no meio da página, abraçado a você.` },
  { id: 'k65_parque', rotulo: p => `Passar a tarde de sábado no parque com ${nome(p)}`, sobre: 'Sem celular, sem pressa.', chance: 0.9, bom: { prox: 7 }, ruim: { prox: 1 }, tBom: p => `${nome(p)} subiu em tudo e pediu "mais cinco minutos" três vezes.`, tRuim: () => 'Choveu, e vocês voltaram para casa cedo.' },
  { id: 'k65_cozinhar', rotulo: p => `Cozinhar com ${nome(p)}`, sobre: 'Farinha na casa toda e um bolo meio torto.', custo: v => sm44(v, 0.05), bom: { prox: 6, conf: 3 }, tBom: p => `O bolo solou. ${nome(p)} comeu mesmo assim e contou para a escola inteira.` },
  { id: 'k65_dever', rotulo: p => `Sentar com ${nome(p)} para fazer o dever de casa`, sobre: 'Mais paciência do que ciência.', chance: 0.8, bom: { conf: 7, prox: 3 }, ruim: { tensao: 4 }, tBom: p => `${nome(p)} entendeu a conta de dividir e quis fazer mais uma.`, tRuim: p => `${nome(p)} chorou de frustração, e você também quase.` },
  { id: 'k65_cinema', rotulo: p => `Levar ${nome(p)} ao cinema`, sobre: 'Pipoca, escuro e um filme de criança.', custo: v => sm44(v, 0.25), bom: { prox: 6 }, tBom: p => `${nome(p)} gritou na hora do susto e riu até o fim.` }
];

const ADOLESCENTE: AcaoLaco53[] = [
  { id: 'k65_carona', rotulo: p => `Levar ${nome(p)} de carro e deixar a conversa solta`, sobre: 'Adolescente fala no carro, olhando para a frente.', chance: 0.75, bom: { conf: 8, prox: 4 }, ruim: { prox: 1 }, quando: (v, p) => idadePessoa(v, p) >= 12, tBom: p => `No caminho, ${nome(p)} contou uma coisa que não contava há meses.`, tRuim: () => 'Foram em silêncio, com a música alta.' },
  { id: 'k65_show', rotulo: p => `Ir a um show com ${nome(p)}`, sobre: 'A banda dele — você faz de conta que gosta.', chance: 0.85, custo: v => sm44(v, 0.6), quando: (v, p) => idadePessoa(v, p) >= 12, bom: { prox: 9, conf: 4 }, ruim: { prox: 2 }, tBom: p => `${nome(p)} cantou tudo e, no fim, abraçou você diante de todo mundo.`, tRuim: () => 'A fila foi longa e o som estava ruim, mas valeu a história.' },
  { id: 'k65_conversa_franca', rotulo: p => `Ter uma conversa franca com ${nome(p)} sobre o que preocupa`, sobre: 'Sexo, drogas, internet, medo: sem sermão.', chance: 0.65, quando: (v, p) => idadePessoa(v, p) >= 13, bom: { conf: 10, prox: 4 }, ruim: { tensao: 5 }, tBom: p => `${nome(p)} fez as perguntas que tinha vergonha de fazer.`, tRuim: p => `${nome(p)} revirou os olhos e saiu da sala.` },
  { id: 'k65_dar_autonomia', rotulo: p => `Dar a ${nome(p)} uma responsabilidade que era sua`, sobre: 'Cuidar de uma conta, de um dia, de uma decisão.', chance: 0.8, quando: (v, p) => idadePessoa(v, p) >= 14, bom: { conf: 9, prox: 3 }, ruim: { tensao: 3 }, tBom: p => `${nome(p)} fez direito e ficou dois centímetros mais alto.`, tRuim: p => `${nome(p)} esqueceu. Aprendeu — e você também.` },
  { id: 'k65_viagem_dois', rotulo: p => `Uma viagem só com ${nome(p)}`, sobre: 'Poucos dias, sem irmãos nem agenda.', chance: 0.9, custo: v => sm44(v, 1), quando: (v, p) => idadePessoa(v, p) >= 10, bom: { prox: 10, conf: 5 }, ruim: { prox: 2 }, tBom: p => `${nome(p)} falou das dúvidas à beira do mar, como nunca em casa.`, tRuim: () => 'Choveu todos os dias. Jogaram baralho e riram do mesmo jeito.' }
];

ACOES_LACO53['filho:menor'] = [...CRIANCA, ...ADOLESCENTE];
