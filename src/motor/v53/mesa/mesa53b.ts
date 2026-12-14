/**
 * VIDA 53 · Fase 5.3 — A MESA DO TÉCNICO, DA CAMPANHA E DO DONO, ampliada. Modelo: Mesa.
 *
 * Eram 8 + 6 + 7 assuntos; com dois a quatro por ano, o técnico via tudo em três temporadas. Aqui entram outros oito
 * de cada (o auxiliar que quer o seu lugar, o vestiário rachado, o jogador com problema em casa, o empresário que
 * oferece jogador com comissão, a análise de desempenho; o debate, o apoio de um famoso, o comício esvaziado, a
 * denúncia contra o vice; o fornecedor que atrasa, o concorrente que abre ao lado, o fiscal, o sócio que quer sair, o
 * golpe do boleto, o prêmio do setor). Entram na mesma lista e na mesma memória (nada volta antes de seis anos).
 */
import { idade } from '../../nucleo';
import { dinheiro } from '../../texto';
import { nome42 } from '../../v42/comum42';
import { MODELOS43, VERBOS_MESA43, type Ctx, type Modelo43 } from '../../v43/mesa43';

const { op, arco, tor, pressao, vest, ajuste, rep, nomeDe, camp, apoio, din, caixa, repEmp, movEmp, temEmp, nomeEmp, umaEmp } = VERBOS_MESA43;
const tecnico = (c: Ctx) => !!c.tec;
const campanha = (c: Ctx) => !!c.pol;

const TECNICO53: Modelo43[] = [
  { id: 't53_auxiliar', area: 'tecnico', quando: c => !!c.p, peso: 2,
    montar: c => ({ titulo: 'O auxiliar que quer o seu lugar', texto: `Corre no clube que ${nomeDe(c, /auxiliar/, 'o seu auxiliar')} anda conversando com a diretoria. Se você cair, ele assume.`,
      opcoes: [
        op('conversar', 'Chamar para uma conversa franca', 'Pode virar aliado. Pode virar inimigo declarado.', (c2, _d, r) => { if (r.chance(0.6)) { vest(c2, 3); return 'Ele jurou lealdade. Pelo menos por enquanto, parece verdade.'; } vest(c2, -3); return 'A conversa azedou. O vestiário percebeu o clima.'; }),
        op('trocar', 'Trocar de auxiliar', 'Gente de confiança; o clube não gosta de mudança.', c2 => { pressao(c2, 3); vest(c2, 2); return 'Você trouxe alguém de fora. A diretoria torceu o nariz.'; }),
        op('ignorar', 'Fingir que não sabe', 'Ele segue lá.', c2 => { pressao(c2, 2); return 'Você seguiu trabalhando. O boato seguiu correndo.'; })
      ] }) },
  { id: 't53_racha', area: 'tecnico', quando: c => !!c.p && c.p.vestiario <= 55, peso: 2,
    montar: () => ({ titulo: 'O vestiário rachado', texto: 'Os veteranos de um lado, os novos do outro. No treino, um carrinho mais forte virou empurra-empurra.',
      opcoes: [
        op('juntar', 'Um churrasco do elenco, fora do clube', 'Às vezes junta.', (c2, _d, r) => { vest(c2, r.chance(0.6) ? 8 : 2); return 'O churrasco foi até tarde. Na segunda-feira, o treino estava diferente.'; }),
        op('lider', 'Dar a faixa de capitão a quem une', 'Muda a hierarquia.', c2 => { vest(c2, 5); ajuste(c2, 0.05); return 'O capitão novo chamou os dois lados para conversar. Deu certo.'; }),
        op('punir', 'Multar os dois que brigaram', 'Autoridade; ressentimento.', c2 => { vest(c2, -2); pressao(c2, -2); return 'Multa para os dois. A briga acabou; o silêncio ficou.'; })
      ] }) },
  { id: 't53_casa', area: 'tecnico', quando: c => !!c.tec?.elenco.some(a => a.saiu === undefined),
    dados: c => ({ nome: c.tec!.elenco.find(a => a.saiu === undefined)!.nome }),
    montar: (_c, d) => ({ titulo: 'O problema em casa', texto: `${d.nome} chegou chorando ao treino. O pai está internado, em outra cidade.`,
      opcoes: [
        op('liberar', 'Liberar quanto tempo for preciso', 'Perde o jogador; ganha o elenco.', c2 => { vest(c2, 6); ajuste(c2, -0.05); return `${d.nome} ficou dez dias fora. Voltou e marcou no primeiro jogo — e apontou para o céu.`; }),
        op('jogo', 'Pedir que jogue o próximo e depois vá', 'O jogo é importante.', c2 => { vest(c2, -4); return 'Ele jogou. Mal. Foi para o hospital depois do apito.'; })
      ] }) },
  { id: 't53_empresario', area: 'tecnico', quando: tecnico, espera: 8,
    dados: c => ({ nome: nome42(c.v, `empresario53_${c.ano}`, 48, 'masculino') }),
    montar: (_c, d) => ({ titulo: 'O empresário', texto: `${d.nome}, empresário de jogadores, oferece um atacante "que resolve" — e deixa claro que, se o clube contratar, tem uma comissão para você.`,
      opcoes: [
        op('recusar', 'Recusar e contar à diretoria', 'Limpo; o empresário vira inimigo.', c2 => { rep(c2, 2); return 'Você contou. A diretoria ficou impressionada; o empresário, não.'; }),
        op('avaliar', 'Pedir o jogador para avaliar, sem comissão', 'Se for bom, é bom.', (c2, _d, r) => { if (r.chance(0.5)) { ajuste(c2, 0.08); return 'O atacante era bom de verdade. Sem comissão nenhuma.'; } return 'Era jogador de vídeo de melhores momentos. Você dispensou.'; }),
        op('aceitar', 'Aceitar a comissão', 'Dinheiro por fora. Se vazar, acabou.', (c2, _d, r) => { din(c2, 30000); if (r.chance(0.3)) { rep(c2, -12); tor(c2, -10); pressao(c2, 15); return 'Vazou. A reportagem mostrou o depósito.'; } return 'O dinheiro entrou numa conta que ninguém olha.'; })
      ] }) },
  { id: 't53_analise', area: 'tecnico', quando: c => tecnico(c) && c.ano >= 2005,
    montar: () => ({ titulo: 'O analista de desempenho', texto: 'Um analista jovem, cheio de dados e vídeos, pede uma vaga na comissão. A velha guarda acha bobagem.',
      opcoes: [
        op('contratar', 'Contratar', 'Mais detalhe; mais reunião.', c2 => { ajuste(c2, 0.07); return 'Os relatórios dele mostraram por onde o rival atacava. Funcionou.'; }),
        op('nao', 'Recusar', 'O olho do técnico basta.', () => 'Você recusou. Ele foi para o rival.')
      ] }) },
  { id: 't53_sequencia', area: 'tecnico', quando: c => !!c.p && c.p.pressao >= 45,
    montar: () => ({ titulo: 'Três derrotas seguidas', texto: 'Três derrotas, a imprensa fala em demissão, e o próximo jogo é fora de casa.',
      opcoes: [
        op('mudar', 'Mudar o time inteiro', 'Pode dar choque. Pode afundar.', (c2, _d, r) => { if (r.chance(0.5)) { pressao(c2, -8); return 'O time novo ganhou fora. A imprensa falou em "ousadia".'; } pressao(c2, 6); return 'Perdeu de novo, e agora com o time trocado.'; }),
        op('manter', 'Manter e bancar os jogadores', 'O vestiário agradece.', c2 => { vest(c2, 5); return 'Você bancou o grupo. Eles jogaram por você.'; }),
        op('fechar', 'Fechar o treino e não dar entrevista', 'Silêncio.', c2 => { pressao(c2, 2); return 'Treino fechado a semana toda. Só se ouvia o apito.'; })
      ] }) },
  { id: 't53_base', area: 'tecnico', quando: tecnico,
    montar: () => ({ titulo: 'O menino da base', texto: 'O técnico do sub-17 jura que tem um menino pronto. A diretoria prefere contratar.',
      opcoes: [
        op('subir', 'Subir o menino', 'Pode virar ídolo; pode sumir.', (c2, _d, r) => { if (r.chance(0.4)) { tor(c2, 6); return 'O menino entrou no segundo tempo e decidiu. A torcida já sabe o nome.'; } return 'O menino tremeu. Voltou para a base por mais um ano.'; }),
        op('contratar', 'Pedir a contratação', 'Mais seguro.', c2 => { ajuste(c2, 0.03); return 'Chegou um veterano. Resolveu o problema do momento.'; })
      ] }) },
  { id: 't53_despedida', area: 'tecnico', quando: c => tecnico(c) && idade(c.v) >= 60, unica: true,
    montar: () => ({ titulo: 'A última temporada?', texto: 'Num jantar, alguém da família pergunta quando você para. O telefone ainda toca com propostas.',
      opcoes: [
        op('anunciar', 'Anunciar que esta é a última', 'A temporada vira despedida.', c2 => { tor(c2, 8); vest(c2, 5); return 'Você anunciou. O vestiário prometeu um título de presente.'; }),
        op('seguir', 'Seguir enquanto der', 'O banco é a sua casa.', () => 'Você riu. "Paro quando o banco me tirar."')
      ] }) }
];

const POLITICA53: Modelo43[] = [
  { id: 'p53_famoso', area: 'politica', quando: c => campanha(c) && c.ano >= 1985,
    montar: () => ({ titulo: 'O apoio de um famoso', texto: 'Um cantor conhecido quer gravar um vídeo apoiando você. O público dele não é o seu.',
      opcoes: [
        op('aceitar', 'Aceitar', 'Mais gente conhece; alguns estranham.', c2 => { camp(c2, 1); return 'O vídeo rodou. Os comentários eram metade música, metade política.'; }),
        op('recusar', 'Agradecer e recusar', 'Campanha sem palco.', c2 => { camp(c2, 0.2); return 'Você agradeceu. Ele votou em você do mesmo jeito.'; })
      ] }) },
  { id: 'p53_comicio', area: 'politica', quando: campanha,
    montar: () => ({ titulo: 'O comício esvaziado', texto: 'O comício da praça estava marcado para as sete. Às sete e meia, havia oitenta pessoas.',
      opcoes: [
        op('falar', 'Descer do palanque e falar no meio do povo', 'Vira outra coisa.', c2 => { camp(c2, 0.8); return 'Você desceu, pegou o microfone sem fio e falou com cada grupo. A foto ficou bonita.'; }),
        op('cancelar', 'Cancelar com uma desculpa', 'A imprensa repara.', c2 => { camp(c2, -0.6); return 'Choveu um pouco. Você usou a chuva.'; })
      ] }) },
  { id: 'p53_vice', area: 'politica', quando: c => campanha(c) && c.ano >= 1990, espera: 10,
    montar: () => ({ titulo: 'A denúncia contra o vice', texto: 'Um jornal publicou que o seu vice responde a um processo por desvio, de quando era prefeito.',
      opcoes: [
        op('trocar', 'Trocar de vice', 'Corta o mal; mostra fraqueza.', c2 => { camp(c2, -0.5); apoio(c2, 2); return 'O vice saiu. A campanha perdeu uma semana arrumando outro.'; }),
        op('defender', 'Defender o vice', 'Lealdade. Se a coisa crescer, cresce com você.', (c2, _d, r) => { if (r.chance(0.5)) { camp(c2, 0.3); return 'O processo era antigo e frágil. A história morreu em dois dias.'; } camp(c2, -1.5); return 'Apareceu outro documento. Você ficou com a foto ao lado dele.'; })
      ] }) },
  { id: 'p53_debate', area: 'politica', quando: c => campanha(c) && c.ano >= 1982,
    montar: () => ({ titulo: 'A preparação para o debate', texto: 'O debate na TV é na quinta. A equipe quer três dias de treino com perguntas difíceis.',
      opcoes: [
        op('treinar', 'Treinar os três dias', 'Chega preparado; perde três dias de rua.', c2 => { camp(c2, 1); return 'Você respondeu a pergunta mais difícil sem piscar.'; }),
        op('rua', 'Ir para a rua e improvisar no debate', 'Pode brilhar. Pode tropeçar.', (c2, _d, r) => { camp(c2, r.chance(0.5) ? 1.2 : -1.2); return 'Você improvisou.'; })
      ] }) },
  { id: 'p53_cabo', area: 'politica', quando: campanha,
    montar: () => ({ titulo: 'O cabo eleitoral com um pedido', texto: 'O cabo eleitoral mais forte do bairro pede, em troca do apoio, um emprego para o sobrinho "depois da eleição".',
      opcoes: [
        op('nao', 'Recusar', 'Limpo; perde o bairro.', c2 => { camp(c2, -0.4); return 'Ele foi trabalhar para o adversário.'; }),
        op('prometer', 'Prometer sem prometer', 'Ele entende o que quiser.', c2 => { camp(c2, 0.6); return '"Vamos ver depois." Ele entendeu "sim".'; })
      ] }) },
  { id: 'p53_saude', area: 'politica', quando: c => campanha(c) && idade(c.v) >= 55,
    montar: () => ({ titulo: 'O cansaço da campanha', texto: 'Dezoito horas por dia, comida de carro, voz rouca. O médico mandou parar dois dias.',
      opcoes: [
        op('parar', 'Parar dois dias', 'O corpo agradece; a agenda, não.', c2 => { camp(c2, -0.3); c2.v.mente.estresse = Math.max(0, c2.v.mente.estresse - 8); return 'Dois dias em casa, de pijama. Voltou com voz.'; }),
        op('seguir', 'Seguir', 'Até a eleição dá.', c2 => { c2.v.corpo.saude = Math.max(0, c2.v.corpo.saude - 4); camp(c2, 0.3); return 'Você seguiu. Ninguém percebeu — só você.'; })
      ] }) }
];

const DONO53: Modelo43[] = [
  { id: 'd53_fornecedor', area: 'dono', quando: temEmp, dados: umaEmp,
    montar: (c, d) => ({ titulo: 'O fornecedor que atrasa', texto: `O principal fornecedor de ${nomeEmp(c, d)} atrasou a entrega pela terceira vez. Os clientes começaram a reclamar.`,
      opcoes: [
        op('trocar', 'Trocar de fornecedor', 'Mais caro no começo; entrega em dia.', (c2, d2) => { caixa(c2, d2, -1); movEmp(c2, d2, 2); return 'O fornecedor novo cobra mais. Entrega no dia.'; }),
        op('cobrar', 'Cobrar multa do contrato', 'Recebe; a relação esfria.', (c2, d2) => { caixa(c2, d2, 0.8); return 'A multa veio. A próxima entrega, também atrasada.'; }),
        op('paciencia', 'Ter paciência: é parceiro antigo', 'Os clientes esperam — ou não.', (c2, d2) => { movEmp(c2, d2, -3); return 'Você esperou. Alguns clientes, não.'; })
      ] }) },
  { id: 'd53_concorrente', area: 'dono', quando: temEmp, dados: umaEmp,
    montar: (c, d) => ({ titulo: 'O concorrente ao lado', texto: `Abriu um concorrente a duas quadras de ${nomeEmp(c, d)}, com preço de inauguração.`,
      opcoes: [
        op('preco', 'Baixar o preço também', 'Guerra de preço: segura os clientes, aperta a margem.', (c2, d2) => { caixa(c2, d2, -2); movEmp(c2, d2, 2); return 'Você baixou. Ele baixou mais. Os dois perderam.'; }),
        op('qualidade', 'Investir no que só você tem', 'Mais lento; mais fiel.', (c2, d2) => { caixa(c2, d2, -1); repEmp(c2, d2, 4); return 'Você melhorou o atendimento. Os de sempre ficaram.'; }),
        op('nada', 'Não fazer nada', 'Às vezes o novo fecha sozinho.', (c2, d2, r) => { if (r.chance(0.5)) return 'Em oito meses, o concorrente fechou.'; movEmp(c2, d2, -4); return 'O concorrente ficou. E levou uma parte da clientela.'; })
      ] }) },
  { id: 'd53_fiscal', area: 'dono', quando: temEmp, dados: umaEmp, espera: 8,
    montar: (c, d, fase) => fase === 1 ? ({ titulo: 'O fiscal voltou', texto: `Passaram os noventa dias. O fiscal voltou a ${nomeEmp(c, d)}.`,
      opcoes: [
        op('pagar', 'Regularizar agora, com multa', 'Mais caro que antes.', (c2, d2) => { const k = caixa(c2, d2, -2.5); return `Regularizado, com multa: ${dinheiro(Math.abs(k))}.`; }),
        op('fechar', 'Deixar interditar por uma semana', 'Uma semana fechado.', (c2, d2) => { movEmp(c2, d2, -5); caixa(c2, d2, -1.5); return 'Uma semana de porta fechada e lacre na entrada.'; })
      ] }) : ({ titulo: 'A fiscalização', texto: `Um fiscal da prefeitura apareceu em ${nomeEmp(c, d)}: o alvará está vencido e há uma irregularidade na saída de emergência.`,
      opcoes: [
        op('regularizar', 'Regularizar tudo', 'Custa; fica em paz.', (c2, d2) => { const k = caixa(c2, d2, -1.5); return `Obra na saída, alvará renovado: ${dinheiro(Math.abs(k))}.`; }),
        op('prazo', 'Pedir prazo', 'Ganha tempo.', (c2, d2) => { arco(c2, 'd53_fiscal', 1, 1, d2); return 'O fiscal deu noventa dias. Ele volta.'; })
      ] }) },
  { id: 'd53_socio', area: 'dono', quando: c => c.emps.some(a => !!a.e), dados: umaEmp, espera: 10,
    montar: (c, d) => ({ titulo: 'O sócio que quer sair', texto: `Um sócio de ${nomeEmp(c, d)} quer vender a parte dele. Já tem comprador — um concorrente.`,
      opcoes: [
        op('comprar', 'Comprar a parte dele', 'Caro; o controle fica com você.', (c2, d2) => { const k = Math.round(c2.v.financas.conta * 0.1 / 100) * 100; din(c2, -k); repEmp(c2, d2, 2); return `Você comprou a parte por ${dinheiro(k)}. A mesa de reunião ficou maior.`; }),
        op('deixar', 'Deixar vender ao concorrente', 'Um olho de fora dentro da empresa.', (c2, d2) => { repEmp(c2, d2, -3); return 'O concorrente entrou. As reuniões ficaram mais curtas e mais frias.'; })
      ] }) },
  { id: 'd53_golpe', area: 'dono', quando: c => temEmp(c) && c.ano >= 2005, dados: umaEmp, espera: 10,
    montar: (c, d) => ({ titulo: 'O boleto falso', texto: `O financeiro de ${nomeEmp(c, d)} pagou um boleto de fornecedor que era golpe.`,
      opcoes: [
        op('banco', 'Brigar com o banco', 'Às vezes devolvem.', (c2, d2, r) => { if (r.chance(0.35)) return 'O banco devolveu. Milagre.'; caixa(c2, d2, -1); return 'O banco não devolveu. Ficou a lição.'; }),
        op('processo', 'Mudar o processo: dois aprovam todo pagamento', 'Mais lento; mais seguro.', (c2, d2) => { caixa(c2, d2, -1); repEmp(c2, d2, 1); return 'Agora dois aprovam tudo. Ninguém gosta; ninguém cai de novo.'; })
      ] }) },
  { id: 'd53_premio', area: 'dono', quando: c => c.emps.some(a => (a.n?.reputacao ?? a.e?.reputacao ?? 0) >= 65), dados: umaEmp,
    montar: (c, d) => ({ titulo: 'O prêmio do setor', texto: `${nomeEmp(c, d)} foi indicada ao prêmio do setor. A cerimônia é num hotel, com jantar e foto.`,
      opcoes: [
        op('ir', 'Ir com a equipe toda', 'A equipe se sente vista.', (c2, d2) => { caixa(c2, d2, -0.5); repEmp(c2, d2, 3); return 'Vocês ganharam. A foto da equipe com o troféu ficou na parede.'; }),
        op('sozinho', 'Ir sozinho', 'Mais barato.', (c2, d2) => { repEmp(c2, d2, 1); return 'Você recebeu o troféu e agradeceu à equipe, que não estava lá.'; })
      ] }) },
  { id: 'd53_funcionario', area: 'dono', quando: c => c.emps.some(a => (a.n?.equipe?.length ?? a.e?.equipe ?? 0) >= 3), dados: umaEmp,
    montar: (c, d) => ({ titulo: 'O melhor funcionário recebeu proposta', texto: `O melhor funcionário de ${nomeEmp(c, d)} recebeu uma proposta da concorrência: trinta por cento a mais.`,
      opcoes: [
        op('cobrir', 'Cobrir a proposta', 'Fica; os outros vão querer o mesmo.', (c2, d2) => { caixa(c2, d2, -1); return 'Ele ficou. Na semana seguinte, mais dois pediram aumento.'; }),
        op('sociedade', 'Oferecer uma pequena participação', 'Vira dono também.', (c2, d2) => { repEmp(c2, d2, 3); return 'Ele aceitou. Trabalha como dono — porque é, um pouco.'; }),
        op('deixar', 'Deixar ir', 'Ninguém é insubstituível. Talvez.', (c2, d2) => { movEmp(c2, d2, -3); return 'Ele foi. Levou dois clientes junto.'; })
      ] }) }
];

for (const m of [...TECNICO53, ...POLITICA53, ...DONO53]) if (!MODELOS43.some(x => x.id === m.id)) MODELOS43.push(m);

export const MESA53B = { tecnico: TECNICO53.length, politica: POLITICA53.length, dono: DONO53.length };
