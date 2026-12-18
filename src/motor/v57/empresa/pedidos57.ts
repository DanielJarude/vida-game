/**
 * VIDA 57 · fase 5: o funcionário com nome e pedido. Uma pessoa da equipe pede alguma coisa (aumento, folga, um
 * adiantamento); a resposta fica guardada e, no ano seguinte, a mesma pessoa volta com o que a resposta produziu: quem
 * teve o pedido negado procura outro emprego; quem foi atendido devolve em trabalho ou pede o passo seguinte.
 *
 * No negócio de dono, a pessoa é da equipe de verdade (`Negocio.equipe`): o aumento sobe o salário dela na folha e a
 * saída a tira da equipe. Na empresa do patrimônio, onde a equipe é um número, o efeito vai no caixa e no nome.
 */
import type { Vida } from '../../tipos';
import type { Rng } from '../../rng';
import { VERBOS_MESA43, type Ctx, type Dados, type Modelo43 } from '../../v43/mesa43';
import type { Alvo43 } from '../../v43/empresa/empresa43';
import { equipe57 } from './ramo57';

const { op, arco, caixa, repEmp, movEmp } = VERBOS_MESA43;

type Pedido = 'aumento' | 'folga' | 'adiantamento';
const PEDIDOS: Pedido[] = ['aumento', 'folga', 'adiantamento'];

/** Quem da equipe faz o pedido: no negócio de dono, uma pessoa viva da equipe; na empresa, alguém do quadro. */
function quemPede(v: Vida, a: Alvo43, r: Rng): { nome: string; pessoaId?: string } {
  if (a.n) {
    const vivos = (a.n.equipe ?? []).filter(f => v.pessoas[f.pessoaId]?.vivo);
    if (vivos.length) { const f = r.pick(vivos); return { nome: v.pessoas[f.pessoaId].nome, pessoaId: f.pessoaId }; }
  }
  return { nome: r.pick(['Cícero', 'Marlene', 'Joaquim', 'Rosângela', 'Valdir', 'Neusa', 'Edson', 'Cleide']) };
}

const alvo = (c: Ctx, d: Dados) => c.emps.find(a => a.chave === String(d.chave));
const naEquipe = (c: Ctx, d: Dados) => { const a = alvo(c, d); return a?.n?.equipe?.find(f => f.pessoaId === String(d.pessoaId ?? '')); };
/** O aumento de verdade: sobe o salário de quem pediu (a folha do negócio cresce); na empresa, sai do caixa. */
function aumentar(c: Ctx, d: Dados, fracao: number): void {
  const f = naEquipe(c, d);
  if (f) f.salario = Math.round(f.salario * (1 + fracao) / 10) * 10; else caixa(c, d, -fracao * 5);
}
/** A saída de verdade: a pessoa deixa a equipe do negócio; na empresa, o movimento sente. */
function sair(c: Ctx, d: Dados): void {
  const a = alvo(c, d), f = naEquipe(c, d);
  if (a?.n && f) a.n.equipe = a.n.equipe!.filter(x => x !== f);
  movEmp(c, d, -3);
}

const TEXTO_PEDIDO: Record<Pedido, (nome: string, firma: string) => string> = {
  aumento: (n, f) => `${n} pediu uma conversa no fim do expediente em ${f}: o aluguel subiu, e o salário é o mesmo há dois anos. Quer um aumento.`,
  folga: (n, f) => `${n} precisa de duas semanas fora de ${f}: a mãe vai operar em outra cidade e não há mais ninguém para acompanhar. As férias já foram tiradas.`,
  adiantamento: (n, f) => `${n} pediu um adiantamento de dois salários em ${f}: uma dívida apertou. Promete descontar aos poucos.`
};

export const PEDIDO57: Modelo43 = {
  id: 'f57_pedido', area: 'dono', peso: 3,
  quando: c => c.emps.some(a => equipe57(a) >= 1),
  dados: (c, r) => {
    const a = r.pick(c.emps.filter(x => equipe57(x) >= 1));
    const q = quemPede(c.v, a, r);
    return { chave: a.chave, nome: a.nome, func: q.nome, pessoaId: q.pessoaId ?? '', pedido: r.pick(PEDIDOS) };
  },
  montar: (c, d, fase) => {
    const nome = String(d.func ?? 'Alguém da equipe'), firma = alvo(c, d)?.nome ?? String(d.nome ?? 'a empresa'), pedido = (d.pedido as Pedido) ?? 'aumento';
    if (fase === 0) {
      const guardar = (c2: Ctx, d2: Dados, resposta: string) => arco(c2, 'f57_pedido', 1, 1, { ...d2, resposta });
      const opcoes = pedido === 'aumento' ? [
        op('sim', 'Dar o aumento', 'A folha sobe: o salário dessa pessoa cresce um décimo, para sempre.', (c2, d2) => { aumentar(c2, d2, 0.1); guardar(c2, d2, 'sim'); return `${nome} recebeu o aumento. Agradeceu sem festa, e passou a chegar antes de todo mundo.`; }),
        op('meio', 'Dar metade agora e prometer o resto', 'A folha sobe menos (um vigésimo). A promessa fica anotada: no ano que vem, será cobrada.', (c2, d2) => { aumentar(c2, d2, 0.05); guardar(c2, d2, 'meio'); return `${nome} aceitou a metade e guardou a data da outra.`; }),
        op('nao', 'Dizer que agora não dá', 'Sem custo. No ano que vem, a pessoa pode ir embora.', (c2, d2) => { guardar(c2, d2, 'nao'); return `${nome} ouviu, disse que entendia e voltou ao trabalho.`; })
      ] : pedido === 'folga' ? [
        op('sim', 'Dar as duas semanas, pagas', 'Custa meio por cento do faturamento em cobertura. A pessoa não esquece.', (c2, d2) => { caixa(c2, d2, -0.5); guardar(c2, d2, 'sim'); return `${nome} foi e voltou no dia combinado. A cirurgia correu bem.`; }),
        op('meio', 'Dar as duas semanas, sem pagar', 'Sem custo. A pessoa vai, com o mês mais curto.', (c2, d2) => { guardar(c2, d2, 'meio'); return `${nome} foi, com duas semanas a menos no salário do mês.`; }),
        op('nao', 'Não liberar', 'Sem custo. No ano que vem, a pessoa pode ir embora.', (c2, d2) => { guardar(c2, d2, 'nao'); return `${nome} ficou. A irmã viajou no lugar. O assunto não voltou à conversa.`; })
      ] : [
        op('sim', 'Adiantar os dois salários', 'Sai do caixa agora (meio por cento do faturamento) e volta em descontos.', (c2, d2) => { caixa(c2, d2, -0.5); guardar(c2, d2, 'sim'); return `${nome} recebeu o adiantamento e assinou o vale.`; }),
        op('meio', 'Adiantar um salário', 'Sai metade disso do caixa. Resolve em parte.', (c2, d2) => { caixa(c2, d2, -0.25); guardar(c2, d2, 'meio'); return `${nome} recebeu um salário adiantado. Não cobria a dívida inteira.`; }),
        op('nao', 'Dizer que a firma não empresta', 'Sem custo. No ano que vem, a pessoa pode ir embora.', (c2, d2) => { guardar(c2, d2, 'nao'); return `${nome} agradeceu e foi procurar o dinheiro em outro lugar.`; })
      ];
      return { titulo: pedido === 'aumento' ? `${nome} pede aumento` : pedido === 'folga' ? `${nome} precisa se ausentar` : `${nome} pede um adiantamento`, texto: TEXTO_PEDIDO[pedido](nome, firma), opcoes };
    }
    // Um ano depois: a mesma pessoa, com o que a resposta produziu.
    const resposta = String(d.resposta ?? 'nao');
    const oque = pedido === 'aumento' ? 'o aumento' : pedido === 'folga' ? 'as duas semanas' : 'o adiantamento';
    if (resposta === 'nao') return {
      titulo: `${nome} vai embora`,
      texto: `Faz um ano que você negou ${oque} a ${nome}. Hoje veio o aviso: há uma proposta de outra firma, pagando mais. Não é ameaça. A carta de demissão já está escrita.`,
      opcoes: [
        op('cobrir', 'Cobrir a proposta', 'A folha sobe: o salário cresce um sexto. Dois terços de chance de a pessoa ficar.', (c2, d2, r) => { if (r.chance(0.67)) { aumentar(c2, d2, 0.17); return `${nome} ficou, com o salário novo. Disse que teria ficado por menos, um ano atrás.`; } sair(c2, d2); return `${nome} agradeceu e foi do mesmo jeito: a decisão tinha sido tomada no dia do não.`; }),
        op('deixar', 'Desejar boa sorte', 'A pessoa sai da equipe. O movimento sente até alguém aprender o serviço.', (c2, d2) => { sair(c2, d2); return `${nome} saiu no fim do mês. Levou junto o que só ela sabia fazer.`; }),
        op('conversa', 'Pedir desculpas pelo ano passado e perguntar o que faria ficar', 'Metade de chance de ficar por um aumento pequeno (um vigésimo); senão, sai.', (c2, d2, r) => { if (r.chance(0.5)) { aumentar(c2, d2, 0.05); repEmp(c2, d2, 1); return `${nome} não esperava o pedido de desculpas. Ficou, por menos do que a outra firma oferecia.`; } sair(c2, d2); return `${nome} ouviu, agradeceu a franqueza e saiu assim mesmo.`; })
      ]
    };
    if (resposta === 'meio') return {
      titulo: `${nome} lembra a promessa`,
      texto: pedido === 'aumento' ? `Faz um ano que ${nome} aceitou metade do aumento, com a promessa da outra metade. Veio lembrar a data.` : `Faz um ano que ${nome} teve ${oque} pela metade. Veio perguntar, sem rodeio, se a firma conta mesmo com quem trabalha nela.`,
      opcoes: [
        op('cumprir', 'Cumprir', 'A folha sobe mais um vigésimo. A palavra da firma passa a valer na equipe.', (c2, d2) => { aumentar(c2, d2, 0.05); repEmp(c2, d2, 2); movEmp(c2, d2, 1); return `Você cumpriu. A equipe inteira soube no mesmo dia.`; }),
        op('adiar', 'Pedir mais um ano', 'Sem custo. Metade de chance de a pessoa sair.', (c2, d2, r) => { if (r.chance(0.5)) { sair(c2, d2); return `${nome} não quis esperar outro ano. Saiu no mês seguinte.`; } return `${nome} aceitou esperar. Foi a última vez que aceitou.`; }),
        op('negar', 'Dizer que as coisas mudaram', 'Sem custo. A pessoa sai, e a equipe aprende quanto vale uma promessa sua.', (c2, d2) => { sair(c2, d2); repEmp(c2, d2, -3); return `${nome} saiu, e contou o motivo a quem perguntou.`; })
      ]
    };
    return {
      titulo: `${nome} quer mais responsabilidade`,
      texto: `Faz um ano que você atendeu ${nome}, que nunca esqueceu ${oque}. Agora veio com uma proposta: quer cuidar de uma parte da firma, abrir e fechar, treinar quem entra.`,
      opcoes: [
        op('promover', 'Promover, com salário de encarregado', 'A folha sobe (um décimo no salário). O movimento e o nome sobem: você deixa de ser o único que resolve.', (c2, d2) => { aumentar(c2, d2, 0.1); movEmp(c2, d2, 3); repEmp(c2, d2, 2); return `${nome} passou a responder por uma parte da firma. Pela primeira vez em anos, você tirou um dia de folga sem o telefone tocar.`; }),
        op('testar', 'Dar a responsabilidade, sem mexer no salário por enquanto', 'Sem custo. Metade de chance de funcionar; metade de a pessoa se sentir usada.', (c2, d2, r) => { if (r.chance(0.5)) { movEmp(c2, d2, 2); return `${nome} assumiu e deu conta. A conversa sobre o salário ficou para depois, e vai voltar.`; } repEmp(c2, d2, -1); return `${nome} assumiu o serviço a mais por três meses e devolveu: sem o salário, não.`; }),
        op('nao', 'Deixar como está', 'Nada muda.', () => `${nome} continuou fazendo o que fazia, bem feito.`)
      ]
    };
  }
};
