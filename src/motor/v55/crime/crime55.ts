/**
 * VIDA 55 · o crime com a cara de cada carreira (itens 56, 121 e 122): o que se fica sabendo antes fala do trabalho, e não
 * de "um vigia que dorme" em qualquer golpe; o modo de topar tem as palavras daquele ofício. Só texto: a conta é a mesma.
 * Nada aqui ensina coisa alguma — diz o que se soube e o que preocupa, nunca o como.
 */
import type { CarreiraId40, Trabalho40 } from '../../v40/crime/dados40';

/** O que se levanta antes, por carreira e por alvo. `quando` casa com o nome do trabalho; sem ele, vale para a carreira. */
const DETALHES55: Partial<Record<CarreiraId40, { quando?: RegExp; linhas: string[] }[]>> = {
  estelionatario: [
    { quando: /bilhete/, linhas: ['O aposentado saca no dia 5 e anda sempre com a filha — menos às quartas.', 'O gerente do banco já foi avisado desse tipo de conversa. Está de olho.'] },
    { quando: /aluguel|temporada/, linhas: ['A família já pagou sinal errado uma vez. Vai querer ver a chave.', 'O dono de verdade mora longe e não olha anúncio.'] },
    { quando: /empréstimo|consignado|parente/, linhas: ['Quem atende desconfia, mas não gosta de desligar na cara de ninguém.', 'Tem um neto na casa que entende dessas coisas. É ele quem preocupa.'] },
    { quando: /ingresso/, linhas: ['O jogo está esgotado há uma semana, e o cambista da porta não gosta de concorrência.', 'A polícia do estádio prendeu dois no último clássico.'] },
    { quando: /imóvel/, linhas: ['O inventário do imóvel está parado há anos: ninguém da família se fala.', 'O comprador pediu para o cunhado, que é corretor, dar uma olhada.'] },
    { quando: /leilão|cartões|clonag/, linhas: ['Já saiu reportagem sobre isso na semana passada. Quem lê jornal não cai.', 'A loja trocou de segurança neste mês; o novo é atento.'] },
    { quando: /nota fria|licitação|fantasma|prefeitura/, linhas: ['O contador da empresa assina tudo na sexta, depois do almoço.', 'O tribunal de contas pediu os papéis do ano passado. Pode chegar neste.'] },
    { quando: /seguradora/, linhas: ['O perito da região é conhecido por fazer perguntas repetidas e anotar as respostas.', 'A seguradora pagou três casos parecidos neste ano. No quarto, ela olha.'] },
    { quando: /pirâmide|banco fictício|investidores/, linhas: ['Um professor de matemática já escreveu no jornal que a conta não fecha.', 'Os primeiros a entrar trouxeram a família inteira. São os que mais vão perder.'] },
    { quando: /fundo de pensão|balanço/, linhas: ['Uma auditora nova pediu os originais. Ninguém nunca tinha pedido.', 'São onze mil aposentados do outro lado da conta.'] }
  ],
  bicheiro: [
    { quando: /anotar|pule/, linhas: ['A rua joga no cachorro e no elefante; a dona do salão joga todo dia no mesmo milhar.', 'A ronda passa às duas. O resto da tarde é conversa.'] },
    { quando: /resultado|recolher/, linhas: ['O gerente confere na frente de todo mundo, para não haver dúvida.', 'Um menino de bicicleta vem seguindo quem leva o dinheiro.'] },
    { quando: /banca/, linhas: ['O ponto é bom, e é por isso que já teve dono.', 'O bairro confia em quem paga na hora. O anterior demorava.'] },
    { quando: /aposta grande|prêmio/, linhas: ['O cliente acerta pouco, mas quando acerta conta para o bairro inteiro.', 'Não pagar está fora de questão: vale o escrito.'] },
    { quando: /pontos|zona|divisão|estado/, linhas: ['Do outro lado da avenida, os pontos têm dono, e ele janta com o delegado.', 'Dois gerentes do rival andam insatisfeitos com a comissão.'] },
    { quando: /escola|carnaval/, linhas: ['O barracão deve três meses ao ferreiro. Dinheiro, ali, vira gratidão.', 'A velha guarda aceita o dinheiro e não esquece de onde ele vem.'] },
    { quando: /delegado|acerto/, linhas: ['O delegado vai ser transferido no fim do ano. O próximo, ninguém conhece.', 'Ele não fala em valores. Quem fala é o escrivão.'] },
    { quando: /bingo|caça-níquel|máquinas/, linhas: ['O clube está falido e o presidente assina qualquer aluguel.', 'As máquinas entram à noite. A vizinhança conta as caixas pela janela.'] }
  ],
  traficante: [{ linhas: ['A ronda mudou de horário neste mês.', 'Do outro lado da avenida, é gente de outro dono.', 'Tem carro desconhecido parado na esquina há três dias.'] }],
  contrabandista: [{ linhas: ['A fiscalização trocou de posto: a estrada velha está sem ninguém e cheia de buraco.', 'O sócio do outro lado pediu adiantado. Nunca tinha pedido.', 'Dois caminhões ficaram retidos na semana passada.'] }],
  ladrao_veiculos: [{ linhas: ['O dono dorme de janela aberta para a rua.', 'A placa já é conhecida do pátio da polícia: foi roubado antes e voltou.', 'O comprador quer para sexta, e paga menos se atrasar.'] }]
};

/** A linha do que se soube: a do trabalho, a da carreira ou nenhuma (aí vale a geral, por alvo). */
export function detalheDoTrabalho55(id: CarreiraId40, nome: string, sorte: (xs: string[]) => string): string | undefined {
  const xs = DETALHES55[id];
  if (!xs) return undefined;
  const x = xs.find(d => d.quando?.test(nome)) ?? xs.find(d => !d.quando);
  return x && sorte(x.linhas);
}
/** Sem linha própria: o que se soube muda com o tipo de alvo (a pessoa, o lugar, a empresa, a carga). */
export const DETALHES_DO_ALVO55: Record<Trabalho40['alvo'], string[]> = {
  lugar: ['A rotina é sempre a mesma: os horários batem.', 'O lugar fica vazio em dia de jogo.', 'Mudaram a fechadura na semana passada. Alguém se assustou.'],
  pessoa: ['A pessoa faz o mesmo caminho todo dia e cumprimenta todo mundo.', 'Tem sempre alguém junto, menos na terça.', 'Anda desconfiada: já passou por isso.'],
  empresa: ['Há um vigia que dorme das três às cinco, e um gerente que não dorme nunca.', 'A empresa está em briga de sócios: ninguém olha para a porta.', 'O seguro cobre. A investigação da seguradora também é paga.'],
  carga: ['O motorista para sempre no mesmo posto.', 'Puseram escolta depois do último caso.', 'A carga sai com atraso, e o atraso muda tudo.'],
  famoso: ['Segurança particular e câmera em tudo; a rotina muda toda semana.'],
  conhecido: ['Você conhece a rotina — e a pessoa conhece o seu rosto.']
};

/** Como se topa, nas palavras do ofício (o cuidadoso rende um pouco menos e chama menos atenção; o rápido, o contrário). */
export const MODOS55: Partial<Record<CarreiraId40, { cuidadoso: string; rapido: string; equipe: string }>> = {
  bicheiro: { cuidadoso: 'Conferir pule por pule', rapido: 'Aceitar toda aposta que vier', equipe: 'Dividir o ponto com a sua gente' },
  estelionatario: { cuidadoso: 'Sustentar a história pelo tempo que for', rapido: 'Fechar hoje e sumir', equipe: 'Pôr a equipe nos outros papéis' },
  traficante: { cuidadoso: 'Pouco de cada vez', rapido: 'Tudo numa noite', equipe: 'Chamar a equipe' },
  contrabandista: { cuidadoso: 'Esperar a estrada esvaziar', rapido: 'Passar hoje', equipe: 'Levar a equipe na carga' },
  ladrao_veiculos: { cuidadoso: 'Esperar a hora certa', rapido: 'Levar agora', equipe: 'Chamar quem dirige e quem vigia' },
  militante: { cuidadoso: 'Adiar até a rua estar limpa', rapido: 'Fazer hoje, como combinado', equipe: 'Ir com os companheiros' }
};
