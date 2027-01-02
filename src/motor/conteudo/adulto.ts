/** Vida adulta (18–59). */

import { celularNaEpoca } from '../eras/base/contexto';
import { faixaDaCasa58 } from '../sistemas/posse58';
import { dinheiro as moeda, dinheiroCurto as moedaCurta } from '../texto';
import { familiaDaTrilha } from '../dados/carreiras';
import { pagar as pagarGuardado } from '../sistemas/dinheiro';
import type { Conteudo, Ctx } from './base';
import type { Veiculo } from '../tipos';
import * as P from './papeis';
import { dinheiro, envolvimento, estresse, fato, feliz, gp, prox, saude, tensao, custa, local } from './efeitos';
import { idadePessoa, temFato, marcarFato, lembrarCom } from '../nucleo';
import { economiaLocal, municipio } from '../dados/lugares';
import { paisDaVida, perfilDaVida } from '../mundo/vida';
import { oPais, paraPais } from '../mundo/registro';
import { redeDeSaude } from '../sistemas/saude';
import { cidadesDaVida, deEscritorio, temFesta, transferencia } from './local';
import { nomeOcupacaoId, encerrarEmprego, elegibilidade, degrausAcima } from '../sistemas/trabalho';
import { editaisAbertos } from '../sistemas/concurso';
import { contratarComAnalise, noServicoInicial, propor } from '../sistemas/compromissos';
import { NEGOCIOS, donoIntegral } from '../sistemas/negocio';
import { marcar } from '../sistemas/marcas';
import { ocupacao } from '../dados/ocupacoes';
import { mudarAgora } from '../sistemas/processos';
import { criarPessoa, vincular } from '../pessoas';
import { anoDe } from '../tempo';
import { comChefia } from '../sistemas/ritmo';
import { noTrabalho } from '../sistemas/ambiente';
import { ehCompetidor } from '../sistemas/mercados';
import { categoriaDoVeiculo, textoVeiculo } from '../sistemas/veiculos';
import { contaDaBatida66 } from '../v66/dinheiro/regras66';

/** VIDA 66: a batida paga pela regra do seguro escolhido; sem escolha, a de sempre (o carro custa a franquia comum; a moto, só o tombo). */
const batido66 = (c: Ctx, moto: boolean) => c.v.financas.bens.filter((b): b is Veiculo => b.tipo === 'veiculo' && categoriaDoVeiculo(b) === (moto ? 'moto' : 'carro') && !b.parado).sort((a, b) => Number(b.id === c.v.financas.veiculoPrincipal) - Number(a.id === c.v.financas.veiculoPrincipal))[0];
const batida66 = (c: Ctx, moto: boolean) => { const b = batido66(c, moto); return b?.seguro66 ? { s: b.seguro66, ...contaDaBatida66(b.valor, local(c, 1800), b.seguro66) } : undefined; };
const contaBatida66 = (c: Ctx, moto: boolean) => batida66(c, moto)?.seu ?? (moto ? 0 : local(c, 1800));
const ditoDaBatida66 = (c: Ctx, moto: boolean) => { const k = batida66(c, moto); return !k ? '' : k.s === 'completo' ? ` O conserto era de ${moeda(k.conserto)}; com o seguro completo, você pagou ${moeda(k.seu)}.` : ` ${k.s === 'roubo' ? 'O seguro era só contra roubo' : 'Não havia seguro'}: os ${moeda(k.conserto)} do conserto saíram do seu bolso.`; };

// Emprego comum: o atleta (contrato especial, Lei Pelé) tem as próprias situações — clube, contrato, banco.
/** "Uma fábrica foi vendida", "um escritório foi vendido": pelo artigo do empregador. */
const vendid = (empregador: string) => (/^(uma|a) /i.test(empregador) ? 'vendida' : 'vendido');
// VIDA 28: o jogador de e-sports e o piloto têm contrato 'autonomo' no papel, mas não trabalham "por conta" (têm equipe).
const porConta = (c: Ctx) => c.v.trabalho.atual?.contrato === 'autonomo' && !ehCompetidor(ocupacao(c.v.trabalho.atual.ocupacaoId));
const empregado = (c: Ctx) => !!c.v.trabalho.atual && c.v.trabalho.atual.contrato !== 'informal' && !ehCompetidor(ocupacao(c.v.trabalho.atual.ocupacaoId));
const mora = (c: Ctx) => municipio(c.v.moradia.municipioId);

export const ADULTO: Conteudo[] = [
  /* ============================================================ TRABALHO */
  {
    id: 'adu_chefe_novo', tipo: 'acontecimento', idade: [19, 64], tema: 'trabalho', repetir: 6,
    quando: c => empregado(c) && deEscritorio(c.v) && comChefia(c.v.trabalho.atual) && noTrabalho(c.v, 'organizacao', 'colegas'),
    narrar: c => {
      const bom = c.r.chance(0.5);
      const e = c.v.trabalho.atual!;
      const chefe = criarPessoa(c.v, c.r, { idade: c.r.int(Math.max(28, c.idade - 5), Math.min(62, c.idade + 18)), municipioId: c.v.moradia.municipioId });
      chefe.ocupacao = chefe.genero === 'feminino' ? 'gestora' : 'gestor';
      chefe.renda = Math.round(e.salario * 1.8);
      const vin = vincular(c.v, chefe, { origem: 'trabalho', proximidade: bom ? 30 : 12, convivio: ['trabalho'], estagio: 'colega' });
      vin.ambiente = `trabalho:${e.empregador}:${e.tInicio}`;
      if (!bom) vin.tensao = 25;
      // REWORK 12.3 · E1: a chefia nova é a da equipe (não um nome solto): quem chefiava sai do dia a dia.
      if (e.equipe) { const ant = e.equipe.chefeId; if (ant && c.v.vinculos[ant]) c.v.vinculos[ant].convivio = c.v.vinculos[ant].convivio.filter(x => x !== 'trabalho'); e.equipe.chefeId = chefe.id; }
      const jeito = bom
        ? c.r.pick(['passou a elogiar em público e cobrar em particular', 'chegou ouvindo todo mundo antes de mudar qualquer coisa', 'brigou pela equipe na primeira reunião com a diretoria'])
        : c.r.pick(['chegou mudando tudo e desconfiando de todo mundo', anoDe(c.v.t) >= 2009 ? 'começou a mandar mensagem às dez da noite' : anoDe(c.v.t) >= 1975 ? 'começou a telefonar para a casa dos outros às dez da noite' : 'começou a mandar recado à casa dos outros às dez da noite', 'passou a controlar o horário de almoço no relógio']);
      return {
        texto: `${chefe.nome} assumiu a chefia do setor e ${jeito}.`,
        relevancia: 'cotidiano', efeito: () => { e.desempenho += bom ? 5 : -5; estresse(c, bom ? -2 : 6); }
      };
    }
  },
  {
    id: 'adu_colega_demitido', tipo: 'decisao', idade: [19, 64], tema: 'trabalho', repetir: 6,
    papeis: { colega: P.genteDe('trabalho') },
    // "O corte de fim de ano" é de empresa com equipe (não de quem trabalha por conta nem em casa de família).
    quando: c => c.v.trabalho.atual?.contrato === 'clt' && noTrabalho(c.v, 'organizacao', 'colegas'),
    titulo: 'Corte',
    texto: c => `${c.p.colega.nome} foi demitid${gp(c, 'colega', 'o', 'a')} no corte de fim de ano. ${gp(c, 'colega', 'Ele', 'Ela')} tem dois filhos e mandou mensagem perguntando se você sabe de alguma vaga.`,
    opcoes: [
      { id: 'indicar', texto: 'Mandar o currículo para conhecidos', comportamento: { generosidade: 1, empatia: 1 },
        resolver: c => ({ texto: c.r.chance(0.4) ? `Um conhecido chamou ${c.p.colega.nome} para uma entrevista. Deu certo.` : 'Você mandou para todo mundo que conhecia. Ninguém respondeu, mas a mensagem foi agradecida.', memoria: `Ajudou ${c.p.colega.nome} a procurar emprego depois de uma demissão.`, efeito: () => prox(c, 'colega', 15), lembrar: ['colega', 'Você ajudou a procurar emprego depois da demissão.'] }) },
      { id: 'consolar', texto: 'Mandar uma mensagem de força', resolver: c => ({ texto: `${c.p.colega.nome} agradeceu com um emoji.`, memoria: null, efeito: () => prox(c, 'colega', 3) }) },
      { id: 'nada', texto: 'Não responder', resolver: c => ({ texto: 'A mensagem ficou sem resposta.', memoria: null, efeito: () => prox(c, 'colega', -8) }) }
    ]
  },
  {
    id: 'adu_proposta_outra_cidade', tipo: 'decisao', idade: [22, 55], tema: 'trabalho', repetir: 8,
    quando: c => empregado(c) && c.v.trabalho.atual!.contrato === 'clt' && !c.v.caminhos.negocio?.estado?.match(/firme|comecando|apertado/) && ocupacao(c.v.trabalho.atual!.ocupacaoId).nivel >= 2,
    titulo: 'A proposta',
    texto: c => {
      const destino = destinoDaProposta(c);
      const par = P.conjuge(c.v)[0];
      const topa = par ? parceriaTopa(c) : true;
      const filhosEscola = Object.values(c.v.vinculos).some(x => x.parentesco === 'filho' && x.convivio.includes('casa'));
      return `Uma empresa de outra cidade, ${destino.nome}, ofereceu um cargo melhor, com salário uns 30% maior. Seria preciso mudar de cidade em poucos meses.${par ? (topa ? ` ${par.nome} topa ir${filhosEscola ? ', mesmo com as crianças mudando de escola' : ''}.` : ` ${par.nome} não quer sair da cidade: ${par.renda > 0 ? `o trabalho ${par.genero === 'feminino' ? 'dela' : par.genero === 'masculino' ? 'dele' : 'delu'} está aqui` : 'a família e a vida estão aqui'}.`) : ''}`;
    },
    papeis: {},
    opcoes: [
      { id: 'aceitar', texto: c => (P.conjuge(c.v)[0] ? 'Aceitar e ir todos juntos' : 'Aceitar e se mudar'), comportamento: { coragem: 1 },
        resolver: c => {
          const destino = destinoDaProposta(c);
          const par = P.conjuge(c.v)[0];
          const vai = !par || parceriaTopa(c) || c.v.vinculos[par.id].romance!.envolvimento >= 55;
          return {
            texto: vai ? `Caixas, despedidas, um caminhão de mudança. Recomeço em ${destino.nome}.` : `${par!.nome} disse que não ia. Você foi assim mesmo, com uma mala e uma conversa pendente.`,
            memoria: null,
            efeito: () => mudarPorProposta(c, destino.id, vai)
          };
        } },
      { id: 'sozinho', texto: 'Aceitar e ir na frente, sem a família por enquanto', disponivel: c => (P.conjuge(c.v)[0] ? true : false), comportamento: { independencia: 1 },
        resolver: c => ({ texto: 'Semana lá, fim de semana cá — pelo menos no começo.', memoria: null, efeito: () => mudarPorProposta(c, destinoDaProposta(c).id, false) }) },
      { id: 'recusar', texto: 'Ficar onde está', comportamento: { familia: 1 }, resolver: () => ({ texto: 'Você agradeceu e recusou. A vida seguiu no mesmo endereço.', memoria: null }) },
      { id: 'negociar', texto: 'Usar a proposta para pedir aumento', comportamento: { coragem: 1 },
        resolver: c => c.r.chance(0.45)
          ? { texto: 'A empresa cobriu parte da oferta para você ficar.', memoria: 'Usou uma proposta de fora para conseguir um aumento.', efeito: () => { c.v.trabalho.atual!.salario = Math.round(c.v.trabalho.atual!.salario * 1.12 / 10) * 10; } }
          : { texto: 'Disseram que não iam cobrir. O clima azedou.', memoria: null, efeito: () => { c.v.trabalho.atual!.desempenho -= 8; } } }
    ]
  },
  {
    id: 'adu_burnout', tipo: 'decisao', idade: [22, 64], tema: 'trabalho', repetir: 5,
    quando: c => empregado(c) && c.v.mente.estresse >= 70,
    titulo: 'Domingo à noite',
    texto: c => `Faz meses que o domingo à noite dá aperto no peito. Você esquece coisas simples e acorda ${c.g('cansado', 'cansada')}.`,
    opcoes: [
      { id: 'medico', texto: 'Procurar um médico e pedir afastamento', comportamento: { coragem: 1 },
        resolver: c => ({ texto: 'O médico deu quinze dias de atestado e encaminhou para terapia.', memoria: 'Foi afastad' + c.g('o', 'a', 'e') + ' do trabalho por esgotamento.', efeito: () => { estresse(c, -30); if (c.v.trabalho.atual) c.v.trabalho.atual.desempenho -= 5; } }) },
      { id: 'aguentar', texto: 'Aguentar firme', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: 'Você aguentou. O corpo começou a cobrar.', memoria: null, efeito: () => { saude(c, -6); estresse(c, 5); } }) },
      // Dono não pede demissão de si mesmo; quem trabalha por conta também não entrega carta a ninguém.
      { id: 'pedir_conta', texto: c => (donoIntegral(c.v) ? `Largar o dia a dia de ${donoIntegral(c.v)!.nome}` : porConta(c) ? 'Parar de trabalhar por um tempo' : 'Pedir demissão'), comportamento: { impulsividade: 1, independencia: 1 },
        // No serviço militar inicial não há demissão: sair seria deserção (Lei 4.375/1964; CPM, art. 187).
        disponivel: c => (noServicoInicial(c.v) ? 'No serviço militar inicial, não existe pedir para sair.' : true),
        consequencia: c => (donoIntegral(c.v) ? `${donoIntegral(c.v)!.nome} continua seu, nas horas vagas; a retirada fixa acaba.` : 'O salário acaba. O descanso, não se sabe quanto dura.'),
        resolver: c => {
          const n = donoIntegral(c.v);
          if (n) return { texto: 'Você passou a chave do dia a dia. O alívio veio antes do medo.', memoria: `No limite do esgotamento, largou o dia a dia de ${n.nome}.`, relevancia: 'marco', efeito: () => { encerrarEmprego(c.v, 'esgotamento'); estresse(c, -35); } };
          if (porConta(c)) return { texto: `Você desmarcou tudo e ${celularNaEpoca(c.v) ? 'desligou o celular' : 'não atendeu mais ninguém'}. O alívio veio antes do medo.`, memoria: 'Parou de trabalhar, no limite do esgotamento.', relevancia: 'marco', efeito: () => { encerrarEmprego(c.v, 'parou por esgotamento'); estresse(c, -35); } };
          return { texto: 'Você entregou a carta na segunda de manhã. O alívio veio antes do medo.', memoria: 'Pediu demissão, no limite do esgotamento.', relevancia: 'marco', efeito: () => { encerrarEmprego(c.v, 'pediu demissão'); estresse(c, -35); } };
        } }
    ]
  },
  {
    id: 'adu_empresa_fecha', tipo: 'acontecimento', idade: [18, 64], tema: 'trabalho', repetir: 15,
    // Clube de futebol (real, do catálogo) não "fecha as portas" no VIDA: o banco e o elenco têm o próprio fim (`tecnico`, `esporte`).
    quando: c => empregado(c) && ['clt'].includes(c.v.trabalho.atual!.contrato) && ocupacao(c.v.trabalho.atual!.ocupacaoId).setor !== 'esporte' && noTrabalho(c.v, 'organizacao') && c.r.chance(0.3),
    narrar: c => ({
      texto: (() => {
        const e = c.v.trabalho.atual!;
        const lugar = `${e.empregador.charAt(0).toUpperCase()}${e.empregador.slice(1)}`;
        const fam = familiaDaTrilha(ocupacao(e.ocupacaoId).trilha).id;
        if (fam === 'rural') return `${lugar} foi ${vendid(e.empregador)}, e o dono novo trouxe a própria gente.`;
        if (fam === 'industria') return `${lugar} fechou a unidade da cidade e levou a produção para outro estado.`;
        if (fam === 'cuidado') return 'A família para quem você trabalhava se mudou de cidade. O acerto veio com um abraço.';
        return c.r.pick([`${lugar} fechou as portas. A notícia veio por e-mail numa sexta-feira.`, `${lugar} fechou. A notícia veio numa reunião de cinco minutos.`, `${lugar} foi ${vendid(e.empregador)}, e o dono novo fechou o seu setor.`]);
      })(),
      relevancia: 'marco', tom: 'ruim',
      efeito: () => { const s = c.v.trabalho.atual!.salario; encerrarEmprego(c.v, 'empresa fechou'); dinheiro(c, s * 3); estresse(c, 12); }
    })
  },
  {
    id: 'adu_festa_firma', tipo: 'decisao', idade: [20, 64], tema: 'trabalho', repetir: 4,
    papeis: { colega: P.genteDe('trabalho') },
    quando: c => empregado(c) && deEscritorio(c.v) && comChefia(c.v.trabalho.atual) && noTrabalho(c.v, 'organizacao', 'colegas'),
    titulo: 'Confraternização',
    texto: c => `Festa de fim de ano da firma, open bar. ${c.p.colega.nome} já bebeu demais e está falando mal da diretoria em voz alta, perto do diretor.`,
    opcoes: [
      { id: 'tirar', texto: c => `Tirar ${c.p.colega.nome} dali com uma desculpa`, comportamento: { empatia: 1 },
        resolver: c => ({ texto: `Você levou ${c.p.colega.nome} para fora "para tomar um ar". Na segunda, ${gp(c, 'colega', 'ele', 'ela')} agradeceu, morto de vergonha.`.replace('morto', gp(c, 'colega', 'morto', 'morta')), memoria: null, efeito: () => prox(c, 'colega', 12) }) },
      { id: 'rir', texto: 'Rir junto', comportamento: { impulsividade: 1 }, resolver: c => ({ texto: 'O diretor olhou para os dois. Ninguém comentou nada depois — o que foi pior.', memoria: null, efeito: () => { if (c.v.trabalho.atual) c.v.trabalho.atual.desempenho -= 4; prox(c, 'colega', 5); } }) },
      { id: 'sair', texto: 'Ir para o outro lado do salão', resolver: () => ({ texto: 'Você foi buscar mais um salgadinho.', memoria: null }) }
    ]
  },
  {
    id: 'adu_concurso_aberto', tipo: 'acontecimento', idade: [17, 55], tema: 'trabalho', repetir: 3,
    quando: c => editaisAbertos(c.v).some(oc => elegibilidade(c.v, oc).grau !== 'requisito' || c.v.rotinas.some(r => r.id === 'estudar_concurso')),
    narrar: c => {
      const lista = editaisAbertos(c.v).filter(oc => elegibilidade(c.v, oc).grau !== 'requisito');
      const oc = lista.length ? c.r.pick(lista) : c.r.pick(editaisAbertos(c.v));
      return { texto: `Saiu o edital para ${nomeOcupacaoId(c.v, oc.id)}. Os grupos de estudo lotaram.`, relevancia: 'cotidiano', efeito: () => fato(c, 'aviso_concurso') };
    }
  },

  /* ============================================================= DINHEIRO */
  {
    id: 'adu_golpe_pix', tipo: 'decisao', idade: [18, 90], tema: 'dinheiro', repetir: 6,
    quando: c => c.v.financas.conta > 800,
    titulo: 'Mensagem do banco',
    texto: c => `Chega um SMS "do seu banco": compra suspeita de ${moeda(local(c, 2890))} aprovada. Um número para ligar e cancelar. Do outro lado, uma voz educada pede um código que chegou no seu celular.`,
    opcoes: [
      { id: 'passar', texto: 'Passar o código para cancelar logo', comportamento: { impulsividade: 1 },
        resolver: c => { const perda = Math.min(c.v.financas.conta, c.r.int(1500, 6000)); return { texto: `Em dez minutos, ${moeda(perda)} saíram por transferência instantânea para uma conta desconhecida. O banco disse que não podia fazer nada.`, memoria: `Caiu no golpe do falso atendente e perdeu ${moeda(perda)}.`, tom: 'ruim', efeito: () => { dinheiro(c, -perda); estresse(c, 10); } }; } },
      { id: 'desligar', texto: 'Desligar e ligar para o número do cartão', comportamento: { disciplina: 1 },
        resolver: () => ({ texto: 'No número oficial, confirmaram: não havia compra nenhuma. Era golpe.', memoria: null }) }
    ]
  },
  {
    id: 'adu_amigo_emprestimo', tipo: 'decisao', idade: [18, 80], tema: 'amizade', repetir: 6,
    papeis: { amigo: P.amigo },
    quando: c => c.v.financas.conta > 3000,
    titulo: c => `${c.p.amigo.nome} precisa de dinheiro`,
    texto: c => `${c.p.amigo.nome} liga constrangid${gp(c, 'amigo', 'o', 'a')}: o aluguel atrasou e o dono ameaçou despejo. Precisa de ${moeda(local(c, 3000))} e jura que devolve em três meses.`,
    opcoes: [
      { id: 'emprestar', texto: 'Emprestar', comportamento: { generosidade: 2 },
        resolver: c => {
          const devolve = c.r.chance(0.55);
          return { texto: devolve ? `${c.p.amigo.nome} devolveu tudo, com atraso de dois meses e uma garrafa de vinho.` : `Os três meses viraram um ano. O assunto ficou pesado entre vocês.`, memoria: `Emprestou ${moeda(local(c, 3000))} para ${c.p.amigo.nome}${devolve ? '' : ', que nunca devolveu'}.`, efeito: () => { if (!devolve) { dinheiro(c, -local(c, 3000)); tensao(c, 'amigo', 30); } else prox(c, 'amigo', 10); } };
        } },
      { id: 'parte', texto: 'Dar uma parte, sem cobrar', comportamento: { generosidade: 1 },
        resolver: c => ({ texto: `Você mandou ${moeda(local(c, 1000))} e disse que não precisava devolver.`, memoria: null, efeito: () => { dinheiro(c, -local(c, 1000)); prox(c, 'amigo', 8); } }) },
      { id: 'negar', texto: 'Dizer que não pode', resolver: c => ({ texto: `${c.p.amigo.nome} disse que entendia.`, memoria: null, efeito: () => prox(c, 'amigo', -6) }) }
    ]
  },
  {
    // Substituído pelo sistema de veículos (problemas com conserto, adiamento, venda): fica para saves antigos.
    id: 'adu_carro_quebra', tipo: 'acontecimento', idade: [18, 85], tema: 'dinheiro', repetir: 4, manual: true,
    quando: () => false,
    narrar: c => {
      const carro = c.v.financas.bens.find(b => b.tipo === 'veiculo' && categoriaDoVeiculo(b) === 'carro')!;
      const oCarro = textoVeiculo(carro as never);
      const OCarro = oCarro.charAt(0).toUpperCase() + oCarro.slice(1);
      const grave = carro.estado < 40;
      const custo = grave ? c.r.int(2500, 6000) : c.r.int(800, 2200);
      const peca = c.r.pick(['a embreagem', 'a suspensão', 'o radiador', 'a bomba de combustível', 'os freios']);
      const texto = c.vezes === 0
        ? grave ? `${OCarro} deixou você na mão no meio da avenida. O mecânico falou em motor: ${moeda(custo)}.` : `${OCarro} foi para a oficina trocar ${peca}: ${moeda(custo)}.`
        : grave
          ? c.r.pick([`De novo na oficina, e desta vez era o motor. ${OCarro} já não era o mesmo.`, `${OCarro} ferveu na estrada e voltou de guincho.`, `O mecânico já chamava você pelo nome. Mais ${moeda(custo)} em ${oCarro}.`])
          : `Mais uma ida à oficina: ${peca}, ${moeda(custo)}.`;
      return { texto, relevancia: 'cotidiano', tom: 'ruim', efeito: () => { dinheiro(c, -custo); carro.estado = Math.min(100, carro.estado + 30); } };
    }
  },
  {
    id: 'adu_acidente_transito', tipo: 'acontecimento', idade: [18, 85], tema: 'saude', repetir: 12,
    quando: c => c.v.financas.bens.some(b => b.tipo === 'veiculo' && categoriaDoVeiculo(b) !== 'bicicleta'),
    peso: c => (c.v.financas.bens.some(b => b.tipo === 'veiculo' && categoriaDoVeiculo(b) === 'moto') ? 3 : 1),
    narrar: c => {
      const moto = c.v.financas.bens.some(b => b.tipo === 'veiculo' && categoriaDoVeiculo(b) === 'moto');
      return {
        texto: moto
          ? c.vezes === 0 ? `Um carro fechou a moto num cruzamento. Foram dois meses de gesso na perna e fisioterapia ${redeDeSaude(c.v).pelo}.${ditoDaBatida66(c, moto)}` : `Outro tombo de moto, outra vez no asfalto. Desta vez foi o braço.${ditoDaBatida66(c, moto)}`
          : c.vezes === 0 ? 'Um motorista avançou o sinal e bateu na lateral do carro. Ninguém se machucou; o conserto levou três semanas.' + ditoDaBatida66(c, moto) : 'Levou uma batida na traseira parado no semáforo. Mais três semanas sem carro.' + ditoDaBatida66(c, moto),
        relevancia: c.vezes === 0 || moto ? 'biografia' : 'cotidiano', tom: 'ruim',
        efeito: () => { if (moto) { saude(c, -8); estresse(c, 8); } const seu = contaBatida66(c, moto); if (seu) dinheiro(c, -seu); }
      };
    }
  },
  {
    id: 'adu_infiltracao', tipo: 'acontecimento', idade: [20, 90], tema: 'casa', repetir: 7, manual: true,
    // Substituído pela manutenção espaçada dos imóveis (`sistemas/imoveis`).
    quando: () => false,
    narrar: c => {
      const custo = c.r.int(3000, 12000);
      const problema = c.r.pick([
        ['Uma infiltração apareceu na parede do quarto', 'trocar o encanamento'],
        ['O telhado começou a pingar nas chuvas', 'refazer o telhado'],
        ['O piso da cozinha estufou', 'trocar o piso'],
        ['A fiação velha derrubou a energia da casa', 'refazer a parte elétrica']
      ]);
      return { texto: `${problema[0]}. ${problema[1][0].toUpperCase() + problema[1].slice(1)} custou ${moeda(custo)} e um mês de pó.`, relevancia: 'cotidiano', tom: 'ruim', efeito: () => dinheiro(c, -custo) };
    }
  },
  {
    id: 'adu_aluguel_reajuste', tipo: 'acontecimento', idade: [18, 90], tema: 'casa', repetir: 5,
    quando: c => c.v.moradia.tipo === 'aluguel',
    narrar: c => {
      const alto = c.r.chance(0.4);
      return {
        texto: alto ? `O dono do imóvel pediu um reajuste bem acima da inflação no aluguel. Não teve conversa.` : 'Veio o reajuste do aluguel, um pouco acima da inflação.',
        relevancia: alto ? 'cotidiano' : 'tecnico',
        efeito: () => { c.v.moradia.aluguel = Math.round(c.v.moradia.aluguel * (alto ? 1.08 : 1.01) / 10) * 10; }
      };
    }
  },
  {
    id: 'adu_vizinho', tipo: 'decisao', idade: [18, 90], tema: 'casa', repetir: 6,
    quando: c => c.v.moradia.tipo !== 'pais',
    titulo: 'O vizinho de cima',
    texto: () => 'O vizinho de cima faz festa toda sexta até as três da manhã. Já é o quarto fim de semana seguido.',
    opcoes: [
      { id: 'conversar', texto: 'Subir e conversar', comportamento: { coragem: 1 }, resolver: c => ({ texto: c.r.chance(0.6) ? 'Ele pediu desculpas e o som baixou — por um tempo.' : 'Ele disse que em casa dele faz o que quer.', memoria: null }) },
      { id: 'sindico', texto: 'Reclamar com o síndico', comportamento: { disciplina: 1 }, resolver: () => ({ texto: 'Veio uma advertência por escrito. O vizinho passou a não cumprimentar ninguém.', memoria: null }) },
      { id: 'aguentar', texto: 'Comprar protetor de ouvido', resolver: c => ({ texto: 'Você passou a dormir de protetor.', memoria: null, efeito: () => estresse(c, 3) }) }
    ]
  },

  /* ======================================================= AMIGOS E GENTE */
  {
    id: 'adu_amigo_casa', tipo: 'decisao', idade: [20, 60], tema: 'amizade',
    papeis: { amigo: P.amigo },
    quando: c => idadePessoa(c.v, c.p.amigo) >= 22 && !c.p.amigo.parceiroId,
    titulo: c => `O casamento de ${c.p.amigo.nome}`,
    texto: c => `${c.p.amigo.nome} vai casar e chamou você para ser ${c.g('padrinho', 'madrinha', 'padrinhe')}. Traje, presente e despedida de solteiro inclusos.`,
    opcoes: [
      { id: 'aceitar', texto: 'Aceitar', comportamento: { sociabilidade: 1 },
        resolver: c => ({ texto: 'Você chorou no altar mais do que os noivos.', memoria: `Foi ${c.g('padrinho', 'madrinha', 'padrinhe')} no casamento de ${c.p.amigo.nome}.`, efeito: () => { dinheiro(c, -local(c, 1200)); prox(c, 'amigo', 12); c.p.amigo.parceiroId = 'fora'; }, lembrar: ['amigo', `Você foi ${c.g('padrinho', 'madrinha', 'padrinhe')} do casamento.`] }) },
      { id: 'recusar', texto: 'Agradecer e dizer que não pode', resolver: c => ({ texto: `${c.p.amigo.nome} escolheu outra pessoa. Você foi como convidad${c.g('o', 'a', 'e')}.`, memoria: null, efeito: () => { prox(c, 'amigo', -6); c.p.amigo.parceiroId = 'fora'; } }) }
    ]
  },
  {
    id: 'adu_amigo_filho', tipo: 'acontecimento', idade: [22, 60], tema: 'amizade',
    papeis: { amigo: P.amigo },
    quando: c => idadePessoa(c.v, c.p.amigo) >= 23 && idadePessoa(c.v, c.p.amigo) <= 42,
    narrar: c => { const f = c.r.chance(0.5) ? 'um filho' : 'uma filha'; return { texto: `${c.p.amigo.nome} teve ${f}. As mensagens no grupo passaram a ser fotos de bebê.`, relevancia: 'cotidiano', efeito: () => { c.v.vinculos[c.p.amigo.id].tensao = 0; }, lembrar: ['amigo', `Teve ${f}.`, 'antigo'] }; }
  },
  {
    id: 'adu_reencontro', tipo: 'acontecimento', idade: [25, 90], tema: 'amizade', repetir: 6,
    papeis: { antigo: (v) => Object.values(v.vinculos).filter(x => x.estagio === 'afastado' && v.pessoas[x.pessoaId]?.vivo && x.historia.length > 0 && v.t - x.tUltimoContato >= 36 /* VIDA 77: "anos sem se ver" só para quem ficou anos sem se ver */ && !x.historia.some(h => h.tipo === 'reconciliacao' && v.t - h.t < 180)).map(x => v.pessoas[x.pessoaId]) },
    narrar: c => ({
      texto: `Esbarrou em ${c.p.antigo.nome} ${c.r.pick(['numa fila de banco', 'num velório de um conhecido', 'numa festa de aniversário', 'no mercado'])}. Anos sem se ver; conversaram como se tivesse sido ontem, e trocaram telefone.`,
      relevancia: 'biografia', tom: 'bom',
      efeito: () => { const vin = c.v.vinculos[c.p.antigo.id]; vin.proximidade = Math.max(vin.proximidade, 40); vin.tUltimoContato = c.v.t; vin.estagio = 'amigo'; },
      lembrar: ['antigo', 'Reencontraram-se por acaso depois de anos.', 'reconciliacao']
    })
  },
  {
    id: 'adu_ex_reaparece', tipo: 'decisao', idade: [20, 70], tema: 'amor', repetir: 8,
    papeis: { ex: (v) => Object.values(v.vinculos).filter(x => x.romance?.estagio === 'ex' && x.romance.fim !== 'morte' && v.pessoas[x.pessoaId]?.vivo && x.proximidade >= 25 && !v.pessoas[x.pessoaId].parceiroId && (v.fatos[`ex55_${x.pessoaId}`] === undefined || v.t - v.fatos[`ex55_${x.pessoaId}`]! >= 240)).map(x => v.pessoas[x.pessoaId]) },
    quando: c => !P.parceiro(c.v).length && !P.saindoCom(c.v).length,
    titulo: c => `${c.p.ex.nome}`,
    texto: c => `Mensagem de ${c.p.ex.nome}, depois de muito tempo: "Tava pensando em você. Café?"`,
    opcoes: [
      { id: 'cafe', texto: 'Aceitar o café', resolver: c => {
        const vin = c.v.vinculos[c.p.ex.id];
        const volta = c.r.chance(0.4);
        // VIDA 55: a mesma história não bate na porta a cada poucos anos (era a mesma mensagem aos 64, 65, 67, 77 e 78).
        c.v.fatos[`ex55_${c.p.ex.id}`] = c.v.t;
        return { texto: volta ? 'O café virou jantar. O jantar virou outra coisa.' : 'Foi bom, e foi só isso. Cada um seguiu.', memoria: volta ? `Reatou com ${c.p.ex.nome}.` : null, efeito: () => { if (volta) { vin.romance = { ...vin.romance!, estagio: 'saindo', tEstagio: c.v.t, envolvimento: 58, fim: undefined }; lembrarCom(c.v, c.p.ex.id, 'Voltaram, anos depois.', 'reconciliacao', 2); } else prox(c, 'ex', 5); } };
      } },
      { id: 'ignorar', texto: 'Visualizar e não responder', comportamento: { independencia: 1 }, resolver: c => ({ texto: 'O "visto" ficou lá.', memoria: null, efeito: () => { c.v.fatos[`ex55_${c.p.ex.id}`] = c.v.t; } }) }
    ]
  },

  /* =============================================================== FILHOS */
  {
    id: 'adu_filho_passos', tipo: 'acontecimento', idade: [16, 70], tema: 'filhos', marco: { chave: 'primeiros_passos', papel: 'filho' },
    papeis: { filho: P.filho(1, 1) },
    repetir: 0,
    quando: c => !temFato(c.v, `passos_${c.p.filho.id}`),
    narrar: c => ({ texto: `${c.p.filho.nome} deu os primeiros passos na sala, na sua direção.`, relevancia: 'biografia', tom: 'bom', efeito: () => { fato(c, `passos_${c.p.filho.id}`); prox(c, 'filho', 6); feliz(c, 5); }, lembrar: ['filho', 'Deu os primeiros passos na sua direção.'] })
  },
  {
    id: 'adu_filho_escola', tipo: 'acontecimento', idade: [18, 75], tema: 'filhos', repetir: 0, marco: { chave: 'primeiro_dia_de_aula', papel: 'filho' },
    papeis: { filho: P.filhoEmCasa(6, 6) },
    quando: c => !temFato(c.v, `escola_${c.p.filho.id}`),
    narrar: c => ({ texto: `Primeiro dia de aula de ${c.p.filho.nome}. ${gp(c, 'filho', 'Ele', 'Ela')} entrou sem olhar para trás; quem ficou no portão foi você.`, relevancia: 'biografia', efeito: () => fato(c, `escola_${c.p.filho.id}`), lembrar: ['filho', 'O primeiro dia de aula: você ficou no portão.'] })
  },
  {
    id: 'adu_filho_doente', tipo: 'acontecimento', idade: [18, 75], tema: 'filhos', repetir: 4,
    papeis: { filho: P.filhoEmCasa(0, 10) },
    narrar: c => ({ texto: c.v.financas.planoDeSaude ? `${c.p.filho.nome} teve pneumonia e passou três dias internad${gp(c, 'filho', 'o', 'a')}. O plano cobriu o hospital.` : faixaDaCasa58(c.v) >= 2 ? `${c.p.filho.nome} teve pneumonia e passou três dias internad${gp(c, 'filho', 'o', 'a')} num hospital particular. Sem plano, a conta veio inteira, e a casa pagou.` : `${c.p.filho.nome} teve pneumonia. Foram duas noites no corredor do hospital público até sair o leito.`, relevancia: 'biografia', tom: 'ruim', efeito: () => estresse(c, 10) })
  },
  {
    id: 'adu_filho_briga_escola', tipo: 'decisao', idade: [25, 70], tema: 'filhos', repetir: 4,
    papeis: { filho: P.filhoEmCasa(7, 14) },
    titulo: 'Bilhete da escola',
    texto: c => `A coordenação chamou você: ${c.p.filho.nome} brigou no recreio e deixou outra criança com o nariz sangrando.`,
    opcoes: [
      { id: 'ouvir', texto: c => `Ouvir a versão de ${c.p.filho.nome} antes de tudo`, comportamento: { empatia: 1 },
        resolver: c => ({ texto: `${c.p.filho.nome} contou que a outra criança vinha zoando ${gp(c, 'filho', 'ele', 'ela')} havia meses. Vocês foram juntos conversar com a escola.`, memoria: null, efeito: () => prox(c, 'filho', 6) }) },
      { id: 'castigo', texto: 'Castigo exemplar', comportamento: { disciplina: 1 },
        resolver: c => ({ texto: `${c.p.filho.nome} ficou um mês sem videogame, sem entender direito o porquê.`, memoria: null, efeito: () => { prox(c, 'filho', -4); tensao(c, 'filho', 10); } }) },
      { id: 'defender', texto: 'Defender seu filho na frente da coordenação', comportamento: { familia: 1, impulsividade: 1 },
        resolver: c => ({ texto: 'A reunião acabou com a coordenadora pedindo calma a você.', memoria: null, efeito: () => prox(c, 'filho', 3) }) }
    ]
  },

  /* ============================================================== FAMÍLIA */
  {
    id: 'adu_pais_ajuda', tipo: 'decisao', idade: [22, 70], tema: 'familia', repetir: 6,
    papeis: { pai: P.genitor },
    quando: c => c.p.pai.renda < 2500 && idadePessoa(c.v, c.p.pai) >= 55 && c.v.moradia.tipo !== 'pais' && c.v.financas.conta > 1500
      && !c.v.vinculos[c.p.pai.id].convivio.includes('casa') && c.v.fatos[`ajuda_mensal_${c.p.pai.id}`] === undefined,
    titulo: c => `${c.p.pai.nome}`,
    texto: c => `${c.p.pai.nome} ligou com a voz baixa: a aposentadoria não está fechando o mês e os remédios subiram.`,
    opcoes: [
      { id: 'mensal', texto: 'Mandar um valor todo mês', comportamento: { familia: 2, generosidade: 1 },
        resolver: c => ({ texto: `Todo começo de mês, ${transferencia(c.v)} para ${c.p.pai.nome}.`, memoria: `Passou a ajudar ${c.p.pai.nome} com dinheiro todo mês.`, efeito: () => { prox(c, 'pai', 10); fato(c, `ajuda_mensal_${c.p.pai.id}`); } }) },
      { id: 'uma_vez', texto: 'Ajudar desta vez', comportamento: { familia: 1 }, resolver: c => ({ texto: 'Você mandou o suficiente para aquele mês.', memoria: null, efeito: () => { dinheiro(c, -local(c, 1200)); prox(c, 'pai', 4); } }) },
      { id: 'nao', texto: 'Explicar que não dá', resolver: c => ({ texto: `${c.p.pai.nome} disse que se virava.`, memoria: null, efeito: () => prox(c, 'pai', -5) }) }
    ]
  },
  {
    id: 'adu_natal_familia', tipo: 'acontecimento', idade: [18, 80], tema: 'familia', repetir: 5,
    papeis: { quem: P.qualquer(P.genitor, P.irmao) },
    narrar: c => {
      const criancas = P.filho(0, 10)(c.v);
      const cenas = [
        `O Natal foi na casa de ${c.p.quem.nome}: amigo-secreto, comida demais e uma discussão sobre política que ninguém venceu.`,
        (temFesta(c.v, 'reveillon') ? `Passou o Ano-Novo com a família de ${c.p.quem.nome}, na praia, todo mundo de branco num apartamento alugado para doze.` : `Passou o Ano-Novo com a família de ${c.p.quem.nome}, todo mundo num apartamento alugado para doze.`),
        `O almoço de Páscoa juntou a família toda pela primeira vez em anos, na casa de ${c.p.quem.nome}.`,
        criancas.length ? `No Natal, ${criancas[0].nome} descobriu quem era o Papai Noel: ${c.p.quem.nome}, com a barba de algodão torta.` : `O Natal na casa de ${c.p.quem.nome} foi pequeno este ano: pouca gente, muita comida, conversa até tarde.`,
        `A ceia de Natal acabou em briga por causa de uma herança antiga. ${c.p.quem.nome} foi a primeira pessoa a pedir desculpas.`,
        `O aniversário de ${c.p.quem.nome} virou festa-surpresa organizada no grupo da família, com bolo de padaria e parente que ninguém via fazia anos.`,
        temFesta(c.v, 'reveillon') ? `Passaram o réveillon na laje de ${c.p.quem.nome}, vendo os fogos da cidade inteira.` : `Passaram a virada do ano no terraço de ${c.p.quem.nome}, vendo os fogos da cidade.`
      ];
      return { texto: cenas[(c.vezes * 3 + c.r.int(0, 2)) % cenas.length], relevancia: 'cotidiano', efeito: () => prox(c, 'quem', 5) };
    }
  },
  {
    id: 'adu_heranca_briga', tipo: 'decisao', idade: [30, 90], tema: 'familia',
    papeis: { irmao: P.irmao },
    quando: c => P.genitor(c.v).length === 0 && ['media_baixa', 'media', 'alta'].includes(c.v.origem.classe) && !temFato(c.v, 'partilha_feita'),
    titulo: 'A casa dos pais',
    texto: c => `Com os pais já falecidos, sobrou a casa da família. ${c.p.irmao.nome} quer vender logo; você cresceu naquela casa.`,
    opcoes: [
      { id: 'vender', texto: 'Aceitar vender e dividir', resolver: c => ({ texto: 'A casa foi vendida para uma família com crianças pequenas.', memoria: 'A casa da família foi vendida e o dinheiro, dividido entre os irmãos.', efeito: () => { fato(c, 'partilha_feita'); dinheiro(c, Math.round(({ media_baixa: 60000, media: 180000, alta: 600000 } as Record<string, number>)[c.v.origem.classe] / (1 + P.irmao(c.v).length))); } }) },
      { id: 'comprar', texto: c => `Comprar a parte de ${c.p.irmao.nome}`, disponivel: c => custa(c, local(c, 80000), 'Não há dinheiro para comprar a parte.'), comportamento: { familia: 1 },
        resolver: c => ({ texto: 'A casa continuou na família — agora sua.', memoria: 'Comprou dos irmãos a casa onde cresceu.', efeito: () => { fato(c, 'partilha_feita'); pagarGuardado(c.v, local(c, 80000)); c.v.financas.bens.push({ id: `imovel${c.v.seq++}`, tipo: 'imovel', modeloId: 'casa_3q', nome: 'casa da família', valor: 200000, precoPago: 80000, tCompra: c.v.t, municipioId: c.v.eu.municipioNatal, estado: 55, herdado: true, dono: 'eu', historia: [{ t: c.v.t, texto: 'Comprou dos irmãos a parte deles.' }] }); } }) },
      { id: 'brigar', texto: 'Não aceitar vender', comportamento: { familia: -1, impulsividade: 1 },
        resolver: c => ({ texto: 'Virou inventário na Justiça. Vocês passaram a se falar por advogado.', memoria: `Brigou na Justiça com ${c.p.irmao.nome} pela casa dos pais.`, efeito: () => { fato(c, 'partilha_feita'); tensao(c, 'irmao', 60); prox(c, 'irmao', -30); } }) }
    ]
  },

  /* =================================================== LAZER E O MUNDO */
  {
    id: 'adu_ferias', tipo: 'decisao', idade: [18, 80], tema: 'lazer', repetir: 3,
    // REWORK 10.6 · EVT-09: o atleta em temporada e quem está num mandato não têm "uns dias de folga" sobrando assim.
    quando: c => (c.v.financas.conta > 2500 && c.v.moradia.tipo !== 'pais' || (c.v.moradia.tipo === 'pais' && c.v.financas.conta > 4000)) && c.v.caminhos.esporte?.fase !== 'profissional' && c.v.trabalho.atual?.contrato !== 'eletivo',
    titulo: 'Férias',
    texto: c => `Pela primeira vez em muito tempo, sobraram uns dias de folga${P.parceiro(c.v)[0] ? ` junto com ${P.parceiro(c.v)[0].nome}` : ''} e algum dinheiro na conta.`,
    opcoes: [
      { id: 'praia', texto: c => (!mora(c).regiao ? 'Uma semana numa praia' : mora(c).regiao === 'Nordeste' ? 'Uma semana numa praia do interior do estado' : 'Uma semana no Nordeste'), resolver: c => ({ texto: mora(c).regiao ? 'Sol, água de coco e nenhum e-mail.' : 'Sol, mar e nenhum e-mail.', memoria: !mora(c).regiao || mora(c).regiao === 'Nordeste' ? 'Tirou uma semana de férias numa praia tranquila.' : 'Tirou férias no Nordeste.', efeito: () => { dinheiro(c, -local(c, 3500)); feliz(c, 8); estresse(c, -15); for (const par of P.parceiro(c.v)) { const rom = c.v.vinculos[par.id].romance; if (rom) rom.envolvimento = Math.min(100, rom.envolvimento + 6); } } }) },
      { id: 'familia', texto: 'Visitar a família', resolver: c => ({ texto: 'Dias de comida caseira e conversa na varanda.', memoria: null, efeito: () => { dinheiro(c, -local(c, 800)); estresse(c, -8); for (const p of P.genitor(c.v)) { const vin = c.v.vinculos[p.id]; vin.proximidade = Math.min(100, vin.proximidade + 6); vin.tUltimoContato = c.v.t; } } }) },
      { id: 'guardar', texto: 'Ficar em casa e guardar o dinheiro', comportamento: { disciplina: 1 }, resolver: c => ({ texto: 'Você maratonou séries e dormiu até tarde.', memoria: null, efeito: () => estresse(c, -4) }) }
    ]
  },
  {
    id: 'adu_copa', tipo: 'acontecimento', idade: [5, 95], tema: 'lazer', repetir: 4,
    // A Copa é de quem mora onde o futebol é paixão nacional (a popularidade do perfil); a seleção é a do país onde se mora.
    quando: c => [2030, 2034, 2038, 2042, 2046, 2050, 2054, 2058, 2062, 2066, 2070, 2074, 2078, 2082, 2086, 2090, 2094, 2098, 2102, 2106].includes(anoDe(c.v.t))
      && (perfilDaVida(c.v).esporte.popularidade.futebol ?? 1) >= 1.2,
    narrar: c => ({ texto: c.r.chance(0.2) ? `Em ${anoDe(c.v.t)} ${oPais(paisDaVida(c.v))} ganhou a Copa. A rua virou festa até de manhã.` : `A Copa de ${anoDe(c.v.t)} acabou ${paraPais(paisDaVida(c.v))} nas ${c.r.pick(['oitavas', 'quartas', 'semifinais'])}. O bairro inteiro tinha bandeirinha na janela.`, relevancia: 'cotidiano' })
  },
  {
    id: 'adu_sus_fila', tipo: 'acontecimento', idade: [20, 90], tema: 'saude', repetir: 5,
    quando: c => !c.v.financas.planoDeSaude && c.v.corpo.saude < 60,
    narrar: c => ({ texto: redeDeSaude(c.v).sistema === 'seguro' ? 'Uma dor no joelho virou pedido de ressonância. Sem plano, o preço do exame fez você adiar.' : `Uma dor no joelho virou pedido de ressonância ${redeDeSaude(c.v).pelo}. A marcação saiu para dali a ${redeDeSaude(c.v).sistema === 'universal' ? 'dois' : 'oito'} meses.`, relevancia: 'cotidiano', efeito: () => estresse(c, 3) })
  },
  {
    id: 'adu_negocio_proprio', tipo: 'decisao', idade: [23, 60], tema: 'trabalho', repetir: 10,
    papeis: { socio: P.qualquer(P.amigo, P.irmao) },
    // REWORK 10.6 · EVT-09: "trabalhar junto" no balcão não é proposta para o atleta profissional, nem para quem está num mandato ou na farda.
    quando: c => (!c.v.caminhos.negocio || c.v.caminhos.negocio.estado === 'fechado') && c.v.caminhos.esporte?.fase !== 'profissional' && !['eletivo', 'militar'].includes(c.v.trabalho.atual?.contrato ?? ''),
    titulo: 'O negócio',
    texto: c => { const t = tipoDoSocio(c); return `${c.p.socio.nome} quer abrir ${t.nome} e chama você para sócio${c.g('', 'a', 'e')}: entrar com uns ${moedaCurta(t.capital * 0.5)} e trabalhar junto. ${c.p.socio.nome} entende do ramo; você entraria com o dinheiro e o braço.`; },
    opcoes: [
      { id: 'entrar', texto: 'Entrar de sócio', comportamento: { coragem: 2 },
        disponivel: c => custa(c, tipoDoSocio(c).capital * 0.5, 'Não há dinheiro guardado para a sua parte.'),
        consequencia: c => (c.v.trabalho.atual ? 'Se não couber com o trabalho de hoje, a próxima pergunta é essa: horas vagas ou dedicação.' : undefined),
        // Entrar de sócio não é pedir demissão: se houver trabalho, a vida pergunta como fica (`compromissos`).
        resolver: c => ({ texto: 'Vocês assinaram o contrato social numa lanchonete, com um guardanapo de testemunha.', memoria: null, efeito: () => { const t = tipoDoSocio(c); const extra = t.capital * 0.5; c.v.financas.conta += extra; lembrarCom(c.v, c.p.socio.id, `Combinaram abrir ${t.nome} juntos.`, 'trabalho', 3); propor(c.v, c.r, { tipo: 'negocio', negocioId: t.id, modo: 'socio', socioId: c.p.socio.id }); } }) },
      { id: 'recusar', texto: 'Recusar', comportamento: { disciplina: 1 }, resolver: () => ({ texto: 'Você desejou boa sorte e não entrou.', memoria: null }) }
    ]
  }
];

function tipoDoSocio(c: Ctx) {
  // Sociedade com um amigo é em ramo livre: consultório e escritório de profissão regulamentada pedem o registro de quem abre.
  const livres = NEGOCIOS.filter(n => !n.licenca && n.id !== 'consultoria_ti');
  const i = Math.floor(((c.p.socio?.id.length ?? 3) + anoDe(c.v.t)) % livres.length);
  return livres[i];
}

/** A parceria topa mudar? Depende do envolvimento, do trabalho dela e das raízes — não do jogador. */
function parceriaTopa(c: Ctx): boolean {
  const par = P.conjuge(c.v)[0];
  if (!par) return true;
  const rom = c.v.vinculos[par.id].romance!;
  const raiz = par.renda > 4000 ? 20 : par.renda > 0 ? 10 : 0;
  return rom.envolvimento - raiz >= 58;
}

function mudarPorProposta(c: Ctx, destinoId: string, juntos: boolean): void {
  const e = c.v.trabalho.atual!;
  const oc = ocupacao(e.ocupacaoId);
  // O cargo melhor precisa caber no que a pessoa tem (formação, registro): a proposta não fura requisito.
  const prox = degrausAcima(oc).find(x => ['permitido', 'improvavel'].includes(elegibilidade(c.v, x, 'promocao').grau)) ?? oc;
  const salario = Math.round(e.salario * 1.3 * economiaLocal(destinoId).salario / economiaLocal(c.v.moradia.municipioId).salario / 10) * 10;
  const par = P.conjuge(c.v)[0];
  marcarFato(c.v, 'mudou_por_trabalho');
  encerrarEmprego(c.v, 'mudança de cidade');
  // Quem não vai fica: tira a parceria da casa antes da mudança levar todo mundo.
  if (par && !juntos) { const vin = c.v.vinculos[par.id]; vin.convivio = vin.convivio.filter(x => x !== 'casa'); vin.tensao = Math.min(100, vin.tensao + 25); for (const x of Object.values(c.v.vinculos)) if (x.parentesco === 'filho' && x.convivio.includes('casa') && c.v.pessoas[x.pessoaId] && idadePessoa(c.v, c.v.pessoas[x.pessoaId]) < 18) x.convivio = x.convivio.filter(y => y !== 'casa'); }
  mudarAgora(c.v, destinoId, 'por causa de uma proposta de trabalho');
  contratarComAnalise(c.v, c.r, prox, 'proposta', { ajuste: { salarioMinimo: salario } });
  if (par && juntos) { const vin = c.v.vinculos[par.id]; vin.tensao = Math.min(100, vin.tensao + (parceriaTopa(c) ? 5 : 18)); lembrarCom(c.v, par.id, `Mudaram juntos para ${municipio(destinoId).nome}.`, 'casa', 2); }
  marcar(c.v, 'mudanca_cidade', `Mudou-se para ${municipio(destinoId).nome} por uma proposta de trabalho${par && !juntos ? `, sem ${par.nome}` : ''}.`, 3, { trilha: prox.trilha });
}

function destinoDaProposta(c: Ctx) {
  const aqui = municipio(c.v.moradia.municipioId);
  // Propostas vêm de centros maiores, de preferência na mesma região.
  const pontuar = (m: typeof aqui) => (m.regiao && m.regiao === aqui.regiao ? 3 : 0) + (m.perfil === 'metropole' ? 3 : m.perfil === 'capital' ? 1 : 0) + (m.uf === aqui.uf ? 1 : 0) + (m.id === 'sao-paulo-sp' ? 1 : 0);
  const opcoes = cidadesDaVida(c.v).filter(m => m.id !== aqui.id && (m.perfil === 'metropole' || m.perfil === 'capital'))
    .sort((a, b) => pontuar(b) - pontuar(a)).slice(0, 6);
  // Estável entre abrir e resolver a decisão: depende só da vida e do ano.
  let h = anoDe(c.v.t) * 31;
  for (const ch of c.v.id) h = (h * 33 + ch.charCodeAt(0)) >>> 0;
  return opcoes[h % opcoes.length];
}

void nomeOcupacaoId; void envolvimento;
