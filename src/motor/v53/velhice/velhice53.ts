/**
 * VIDA 53 · Fase 5.3 — A VELHICE, ampliada. Modelo: Travessia (um momento por ano) + Laço (o cônjuge, os netos).
 *
 * A velhice dura vinte, trinta anos, um momento por ano, e o meio tinha quatro momentos que se repetiam (o corpo, o neto,
 * os anos a dois, o bico) e cinco de uma vez só. Aqui entram outros catorze: a queda, a carteira de motorista, o golpe
 * pelo telefone, o grupo da igreja ou do clube, o reencontro com a turma da escola, o neto adolescente, a bisneta, a
 * cuidadora, o bairro que mudou, o animal de estimação, a vacina, o computador do neto, o aniversário de casamento, o
 * baile da terceira idade. Entram na mesma travessia, com a mesma memória (seis anos para voltar; os marcos, uma vez).
 */
import '../../v44/travessia/velhice44';
import type { Pessoa, Vida } from '../../tipos';
import { clamp } from '../../rng';
import { idade, idadePessoa, parceiro, vinculosVivos } from '../../nucleo';
import { anoTemporada42, mudar } from '../../v42/comum42';
import { sm44 } from '../../v44/criacao/criacao44';
import { tipoTrav44, type ModeloTrav44 } from '../../v44/travessia/travessia44';

const netos = (v: Vida): Pessoa[] => vinculosVivos(v).filter(x => x.vin.parentesco === 'neto' || x.vin.parentesco === 'bisneto').map(x => x.p);
const corpo = (v: Vida, saude: number, forma = 0) => { v.corpo.saude = Math.round(clamp(v.corpo.saude + saude, 0, 100)); v.corpo.forma = Math.round(clamp(v.corpo.forma + forma, 0, 100)); };
const cabeca = (v: Vida, humor: number, estresse = 0) => { v.mente.felicidade = Math.round(clamp(v.mente.felicidade + humor, 0, 100)); v.mente.estresse = Math.round(clamp(v.mente.estresse + estresse, 0, 100)); };
const aproximar = (v: Vida, ps: Pessoa[], d: number) => { for (const p of ps) { const vin = v.vinculos[p.id]; if (vin) vin.proximidade = mudar(vin.proximidade, d); } };
const ano = (v: Vida) => anoTemporada42(v);
const nomeDoPar = (v: Vida) => parceiro(v)?.p.nome ?? 'quem divide a vida com você';

export const MODELOS_VELHICE53: ModeloTrav44[] = [
  { tipo: 'v53_queda', quando: v => idade(v) >= 72,
    titulo: () => 'A queda no banheiro', intro: () => 'Escorregou no banheiro. Nada quebrado, por sorte — mas a perna ficou roxa e o susto, grande.',
    escolhas: v => [
      { id: 'barra', rotulo: 'Pôr barras e piso antiderrapante', sobre: 'Uma obra pequena; a casa fica segura.', custo: sm44(v, 1), ef: { vigor: 8, legado: 2 }, efeito: v2 => { corpo(v2, 2); } },
      { id: 'contar', rotulo: 'Contar aos filhos', sobre: 'Vão se preocupar — e aparecer mais.', ef: { gente: 6 }, efeito: v2 => { aproximar(v2, vinculosVivos(v2).filter(x => x.vin.parentesco === 'filho').map(x => x.p), 4); } },
      { id: 'esconder', rotulo: 'Não contar a ninguém', sobre: 'Ninguém precisa saber. Até a próxima.', ef: { vigor: -6 }, efeito: v2 => { corpo(v2, -2); }, padrao: true }
    ] },
  { tipo: 'v53_carteira', unico: true, quando: v => idade(v) >= 75,
    titulo: () => 'A carteira de motorista', intro: () => 'Na renovação da carteira, o médico do exame hesitou. A família já falava que você "não devia mais dirigir de noite".',
    escolhas: () => [
      { id: 'parar', rotulo: 'Parar de dirigir', sobre: 'Seguro. E uma liberdade a menos.', ef: { vigor: 2, sentido: -6 }, efeito: v => { cabeca(v, -3); }, padrao: true },
      { id: 'dia', rotulo: 'Dirigir só de dia, perto de casa', sobre: 'O meio-termo.', ef: { sentido: 2 } },
      { id: 'teimar', rotulo: 'Renovar e seguir como sempre', sobre: 'Você dirige há cinquenta anos.', ef: { sentido: 4, vigor: -4 } }
    ] },
  { tipo: 'v53_golpe', quando: v => ano(v) >= 1995,
    titulo: () => 'O telefonema', intro: () => 'Uma voz chorando ao telefone: "Vó? Vô? Me sequestraram, não conta para ninguém, manda o dinheiro agora".',
    escolhas: v => [
      { id: 'desligar', rotulo: 'Desligar e ligar para o neto', sobre: 'Ele estava na escola, bem.', ef: { sentido: 2 }, efeito: v2 => { cabeca(v2, 0, 6); }, padrao: true },
      { id: 'pagar', rotulo: 'Pagar, no desespero', sobre: 'O dinheiro some. A vergonha fica.', ef: { legado: -6, sentido: -4 }, efeito: v2 => { v2.financas.conta = Math.max(0, v2.financas.conta - sm44(v, 3)); cabeca(v2, -6, 12); } }
    ] },
  { tipo: 'v53_grupo',
    titulo: () => 'O grupo da quinta-feira', intro: () => 'A vizinha chama para o grupo que se encontra toda quinta: na igreja, no clube ou no centro de convivência. Bingo, café e conversa.',
    escolhas: () => [
      { id: 'ir', rotulo: 'Ir toda semana', sobre: 'Uma agenda com gente dentro.', ef: { gente: 10, sentido: 4 }, grupo: { papel: 'grupo', d: 8 }, efeito: v => { cabeca(v, 4, -3); } },
      { id: 'as_vezes', rotulo: 'Ir quando der vontade', sobre: 'Sem compromisso.', ef: { gente: 3 } },
      { id: 'nao', rotulo: 'Não é para você', sobre: '"Bingo é coisa de velho."', ef: { gente: -4 }, padrao: true }
    ] },
  { tipo: 'v53_turma', unico: true,
    titulo: () => 'Os cinquenta anos de formatura', intro: () => 'Alguém achou o seu contato: a turma da escola vai se reunir, cinquenta anos depois. Metade você não reconheceria.',
    escolhas: v => [
      { id: 'ir', rotulo: 'Ir', sobre: 'Os apelidos voltam todos.', custo: sm44(v, 0.3), ef: { gente: 8, sentido: 6 }, efeito: v2 => { cabeca(v2, 6); } },
      { id: 'nao', rotulo: 'Não ir', sobre: 'Melhor lembrar como eram.', ef: { gente: -2 }, padrao: true }
    ] },
  { tipo: 'v53_neto_adolescente', quando: v => netos(v).some(n => idadePessoa(v, n) >= 14 && idadePessoa(v, n) <= 19),
    titulo: () => 'O neto que sumiu', intro: v => { const n = netos(v).find(x => idadePessoa(v, x) >= 14 && idadePessoa(v, x) <= 19)!; return `${n.nome} já não vem aos almoços de domingo. Cresceu, tem os amigos, o celular. Você sente falta.`; },
    escolhas: () => [
      { id: 'ligar', rotulo: 'Mandar mensagem perguntando da vida dele', sobre: 'Sem cobrar.', ef: { gente: 6 }, efeito: v => { aproximar(v, netos(v), 5); } },
      { id: 'convite', rotulo: 'Convidar para algo que ele goste', sobre: 'O jogo de futebol, o restaurante de hambúrguer.', ef: { gente: 8, legado: 4 }, efeito: v => { aproximar(v, netos(v), 7); v.financas.conta = Math.max(0, v.financas.conta - sm44(v, 0.2)); } },
      { id: 'esperar', rotulo: 'Esperar que ele volte', sobre: 'Os netos voltam. Quase sempre.', ef: { gente: -3 }, padrao: true }
    ] },
  { tipo: 'v53_bisneto', unico: true, quando: v => vinculosVivos(v).some(x => x.vin.parentesco === 'bisneto'),
    titulo: () => 'O bisneto', intro: () => 'Colocaram o bisneto no seu colo. Quatro gerações na mesma foto.',
    escolhas: () => [
      { id: 'foto', rotulo: 'Pedir a foto das quatro gerações', sobre: 'Na parede da sala para sempre.', ef: { legado: 10, gente: 6 }, efeito: v => { cabeca(v, 8); }, padrao: true },
      { id: 'presente', rotulo: 'Dar um presente que dure', sobre: 'A medalhinha, a caderneta de poupança.', ef: { legado: 8 }, efeito: v => { v.financas.conta = Math.max(0, v.financas.conta - sm44(v, 1)); } }
    ] },
  { tipo: 'v53_cuidadora', quando: v => idade(v) >= 78 && v.corpo.saude < 55,
    titulo: () => 'Alguém para ajudar', intro: () => 'Os filhos querem contratar uma cuidadora para ficar com você durante o dia.',
    escolhas: v => [
      { id: 'aceitar', rotulo: 'Aceitar', sobre: 'Uma estranha em casa — que pode virar amiga.', custo: sm44(v, 2), ef: { vigor: 10, gente: 4 }, efeito: v2 => { corpo(v2, 4); } },
      { id: 'meio', rotulo: 'Só três vezes por semana', sobre: 'Um pouco de ajuda; um pouco de independência.', custo: sm44(v, 1), ef: { vigor: 5 } },
      { id: 'recusar', rotulo: 'Recusar: você se vira', sobre: 'Até quando der.', ef: { vigor: -6, sentido: 3 }, padrao: true }
    ] },
  { tipo: 'v53_bairro',
    titulo: () => 'O bairro que mudou', intro: () => 'A padaria virou farmácia, o vizinho de quarenta anos se mudou, a rua tem prédios onde havia casas. Você anda e não reconhece.',
    escolhas: () => [
      { id: 'conhecer', rotulo: 'Puxar conversa com os novos', sobre: 'O bairro é de quem chega também.', ef: { gente: 6 }, efeito: v => { cabeca(v, 3); } },
      { id: 'lembrar', rotulo: 'Escrever como era a rua', sobre: 'Alguém vai querer saber.', ef: { legado: 6 } },
      { id: 'fechar', rotulo: 'Ficar mais em casa', sobre: 'O mundo lá fora ficou estranho.', ef: { gente: -5 }, padrao: true }
    ] },
  { tipo: 'v53_bicho', unico: true,
    titulo: () => 'Um bicho para a casa', intro: () => 'A neta aparece com um cachorrinho no colo: "ele precisa de casa, e você precisa de companhia".',
    escolhas: () => [
      { id: 'ficar', rotulo: 'Ficar com ele', sobre: 'Passeio todo dia; alguém esperando na porta.', ef: { vigor: 6, gente: 4, sentido: 6 }, efeito: v => { corpo(v, 2, 3); cabeca(v, 6); } },
      { id: 'nao', rotulo: 'Agradecer e recusar', sobre: 'Não dá mais para cuidar de ninguém.', ef: { sentido: -2 }, padrao: true }
    ] },
  { tipo: 'v53_vacina', quando: v => ano(v) >= 1999,
    titulo: () => 'A campanha da vacina', intro: () => 'Começou a campanha de vacinação para idosos. O posto está com fila desde as seis.',
    escolhas: () => [
      { id: 'ir', rotulo: 'Ir cedo, de cadeira dobrável', sobre: 'Proteção para o inverno.', ef: { vigor: 6 }, efeito: v => { corpo(v, 3); }, padrao: true },
      { id: 'nao', rotulo: 'Não ir: "nunca tive nada"', sobre: 'Até ter.', ef: { vigor: -4 } }
    ] },
  { tipo: 'v53_tecnologia', quando: v => ano(v) >= 2008,
    titulo: () => 'A aula do neto', intro: () => 'O neto se ofereceu para te ensinar a fazer chamada de vídeo e pagar conta pelo celular.',
    escolhas: () => [
      { id: 'aprender', rotulo: 'Aprender, com paciência dos dois', sobre: 'Uma tarde inteira — e uma independência nova.', ef: { sentido: 6, gente: 6 }, efeito: v => { aproximar(v, netos(v), 4); } },
      { id: 'nao', rotulo: 'Pedir que ele faça por você', sobre: 'Mais rápido. Sempre dependendo.', ef: { sentido: -2 }, padrao: true }
    ] },
  { tipo: 'v53_bodas', quando: v => !!parceiro(v) && idade(v) >= 70,
    titulo: () => 'As bodas', intro: v => `Mais um aniversário de casamento com ${nomeDoPar(v)}. Os filhos perguntam se vai ter festa.`,
    escolhas: v => [
      { id: 'festa', rotulo: 'Renovar os votos, com a família toda', sobre: 'A igreja, o bolo, os netos de daminha.', custo: sm44(v, 2), ef: { gente: 10, legado: 6 }, efeito: v2 => { const p = parceiro(v2); if (p) aproximar(v2, [p.p], 8); cabeca(v2, 8); } },
      { id: 'jantar', rotulo: 'Um jantar a dois', sobre: 'O restaurante de sempre.', ef: { gente: 5 }, efeito: v2 => { const p = parceiro(v2); if (p) aproximar(v2, [p.p], 5); }, padrao: true }
    ] },
  { tipo: 'v53_baile',
    titulo: () => 'O baile da terceira idade', intro: () => 'Toda sexta tem baile no clube: bolero, forró, samba de gafieira. Dizem que tem gente de oitenta dançando a noite toda.',
    escolhas: () => [
      { id: 'dancar', rotulo: 'Ir dançar', sobre: 'O joelho reclama no dia seguinte. Vale.', ef: { vigor: 6, gente: 8, sentido: 4 }, grupo: { papel: 'grupo', d: 6 }, efeito: v => { corpo(v, 2, 3); cabeca(v, 6); } },
      { id: 'olhar', rotulo: 'Ir só para olhar', sobre: 'Com um guaraná na mão.', ef: { gente: 4 } },
      { id: 'nao', rotulo: 'Ficar em casa', sobre: 'A novela das nove.', ef: { gente: -3 }, padrao: true }
    ] }
];

const def = tipoTrav44('velhice');
if (def) for (const m of MODELOS_VELHICE53) if (!def.modelos.some(x => x.tipo === m.tipo)) def.modelos.splice(def.modelos.length - 1, 0, m);

export const VELHICE53 = MODELOS_VELHICE53.length;
