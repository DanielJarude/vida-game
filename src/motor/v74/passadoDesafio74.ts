/**
 * VIDA 74 · O PASSADO DAS VIDAS DESAFIO. Os anos antes do desafio eram sorteados e a situação era colada por cima: quem
 * "passou seis anos preso" tinha estado na Aeronáutica, quem "assinou o primeiro contrato" tinha 33 anos. Agora:
 *
 *   durante   o piloto não é chamado ao quartel nem abre outra história (`PILOTO74`, lido pelo alistamento).
 *   depois    `arrumarPassado74` guarda do sorteio só o que serve em qualquer vida (nascer, os primeiros anos, as mortes,
 *             a escola), apaga os rastros do resto e escreve o passado daquela pessoa, na idade certa.
 */
import type { Entrada, Pessoa, Tema, Vida } from '../tipos';
import type { DesafioId70 } from '../dados/desafios70';
import { filhos, novoId } from '../nucleo';

/** Marca de que a vida ainda está sendo montada. Some antes de a vida ser entregue. */
export const PILOTO74 = 'piloto74';

type Fato = readonly [idade: number, texto: string, tema: Tema, quem?: (Pessoa | undefined)[]];
interface Ctx { v: Vida; m: string; p: string; mae?: Pessoa; pai?: Pessoa; alvo?: Pessoa; ex?: Pessoa; par?: Pessoa; avo?: string; irmao?: Pessoa; clube: string; fs: Pessoa[]; bem: string }
const quando = (v: Vida, p: Pessoa) => Math.floor((p.tNasc - v.eu.tNasc) / 12);

const PASSADO: Record<DesafioId70, (c: Ctx) => Fato[]> = {
  primeira: c => [
    [7, `Aprendeu a ler com a lista de compras. ${c.m} pedia que você conferisse o troco.`, 'escola', [c.mae]],
    [9, 'Passou a ler as cartas do posto de saúde para a rua inteira. Dona Zefa pagava em bolo.', 'escola'],
    [10, `${c.m} contou que parou de estudar para cuidar dos irmãos. Contou rindo e mudou de assunto.`, 'familia', [c.mae]],
    [11, 'A escola ficou três semanas sem professor de matemática. Você explicou fração para quatro colegas, com uma laranja.', 'escola'],
    [12, 'A professora Rute escreveu no canto da prova: "Já pensou em faculdade?". Você perguntou quanto custava.', 'escola']
  ],
  garagem: () => [
    [9, 'Fez uma bateria com latas de tinta. Durou dois dias e uma reclamação.', 'infancia'],
    [13, 'Aprendeu três acordes num vídeo que travava sempre no mesmo lugar. Até hoje toca com aquela pausa.', 'lazer'],
    [15, 'Montou uma banda com dois colegas. Tinham quatro nomes e uma música.', 'lazer'],
    [16, 'Tocou na festa junina da escola. Faltou luz no refrão, e cantaram no escuro até o fim.', 'lazer'],
    [17, 'Seu Ênio, da casa ao lado, emprestou a guitarra que estava no armário havia vinte anos. A garagem virou o lugar de ensaiar.', 'lazer']
  ],
  zero: c => [
    [17, `${c.m} ficou doente no seu último ano de escola. Você estudou para as provas no corredor do hospital.`, 'familia', [c.mae]],
    [18, `${c.m} morreu em março. A casa era alugada, e nela ficaram você, ${c.p} e um quarto fechado.`, 'perda', [c.mae]],
    [19, 'Entrou no balcão de uma loja de tintas. Aprendeu duzentos nomes de branco.', 'trabalho'],
    [20, `Largou o balcão para cuidar de ${c.p}, que já não descia a escada sem ajuda.`, 'familia', [c.pai]],
    [21, `${c.p} morreu dormindo, num domingo. Os tios mandaram flores e um endereço errado para o agradecimento.`, 'perda', [c.pai]],
    [22, 'Vendeu a geladeira e o sofá para acertar os aluguéis atrasados e entregou a chave da casa.', 'casa']
  ],
  herdeira: c => [
    [8, 'Perdeu-se dentro da própria casa, atrás da cortina da biblioteca. Só acharam você na hora do jantar.', 'infancia'],
    [16, `Viu ${c.p} vender o primeiro quadro. Ele disse que era para abrir espaço.`, 'familia', [c.pai]],
    [20, 'Começou uma faculdade e largou no segundo semestre. Em casa ninguém perguntou quanto custava, e devia.', 'escola'],
    [23, `O telhado dos fundos cedeu numa chuva. ${c.p} chamou de obra e pôs um balde.`, 'casa', [c.pai]],
    [25, `${c.m} e ${c.p} morreram num acidente, na descida da serra. Voltavam de um casamento.`, 'perda', [c.mae, c.pai]],
    [25, 'O advogado abriu quatro pastas na mesa. Uma era a casa. As outras três eram dívidas.', 'dinheiro']
  ],
  recomeco: c => [
    [19, 'Começou de servente numa obra. Em um ano já assentava azulejo sem ajuda.', 'trabalho'],
    [20, `Conheceu ${c.ex?.nome ?? 'alguém'} no ônibus das seis. Foram morar num quarto nos fundos de uma casa.`, 'amor', [c.ex]],
    [22, `${c.alvo?.nome ?? 'Sua filha'} nasceu. Você saiu da maternidade com medo de atravessar a rua.`, 'filhos', [c.alvo]],
    [22, 'Brigou na saída de um bar por causa de oitenta reais. O outro homem ficou com uma bengala. Você, com uma pena de seis anos.', 'escolha'],
    [25, `${c.alvo?.nome ?? 'Sua filha'} veio numa visita e dormiu no seu colo. ${c.ex?.nome ?? 'A mãe dela'} disse que não a traria mais.`, 'filhos', [c.alvo]],
    [27, 'Aprendeu a encadernar livros na oficina da prisão. Fez um caderno para a sua filha e não sabia para onde mandar.', 'trabalho']
  ],
  ultima: c => [
    [12, 'Jogava com uma chuteira emprestada, um número maior, com algodão na ponta.', 'infancia'],
    [16, `Entrou para a base do ${c.clube}.`, 'trabalho'],
    [19, `Assinou o primeiro contrato profissional, pelo ${c.clube}. Em casa, emolduraram a cópia.`, 'trabalho'],
    [22, 'Foi titular a temporada inteira. Um menino pediu a sua camisa, e você descobriu que só tinha aquela.', 'trabalho'],
    [26, 'Perdeu uma final nos pênaltis. O seu entrou. Não adiantou.', 'trabalho'],
    [29, 'Operou o joelho pela primeira vez. O médico disse "novo em folha", olhando para o papel.', 'saude'],
    [31, 'Voltou mais lento e aprendeu a chegar antes de correr.', 'trabalho']
  ],
  fazenda: c => [
    [23, `Conheceu ${c.par?.nome ?? 'alguém'} num leilão. Os dois deram lance no mesmo bezerro.`, 'amor', [c.par]],
    [24, `Casou com ${c.par?.nome ?? 'alguém'}. O bezerro foi à festa.`, 'amor', [c.par]],
    [26, `Compraram a ${c.bem}, com a casa sem forro e trinta vacas.`, 'casa', [c.par]],
    ...c.fs.map((f, k): Fato => [quando(c.v, f), `Nasceu ${f.nome}. ${[`${c.par?.nome ?? 'O pai'} tirou o leite atrasado naquele dia, e as vacas reclamaram.`, 'Choveu a semana inteira, e ninguém achou ruim.', 'O veterinário chegou antes do médico e ajudou no que sabia.'][k % 3]}`, 'filhos', [f]]),
    [38, `Fizeram o empréstimo da ordenha nova. ${c.par?.nome ?? 'Ele'} assinou e disse que em dez anos ririam daquilo.`, 'dinheiro', [c.par]],
    [40, `${c.par?.nome ?? 'Seu marido'} morreu no curral, do coração, antes de o sol sair. As vacas ficaram esperando em fila.`, 'perda', [c.par]]
  ],
  estrada: c => [
    [27, 'Passou no teste para dirigir ônibus. Era a única mulher da garagem, e a garagem não tinha banheiro para ela.', 'trabalho'],
    ...c.fs.map((f, k): Fato => [quando(c.v, f), `Nasceu ${f.nome}. ${['Voltou ao volante quatro meses depois, na linha do hospital.', 'A garagem inteira fez uma lista de nomes. Você escolheu outro.', 'Desta vez, a viagem até a maternidade foi no seu ônibus.'][k % 3]}`, 'filhos', [f]]),
    [44, 'Completou um milhão de quilômetros sem sair de Santa Catarina.', 'trabalho'],
    [52, 'Começou a colar no painel os postais que os passageiros mandavam. Nenhum era seu.', 'trabalho'],
    [60, 'Achou o motorhome num anúncio com a foto tremida. O dono chorou na hora de entregar a chave.', 'dinheiro']
  ],
  enderecos: c => [
    [12, 'Aprendeu a saber do humor da casa pelo barulho da louça.', 'familia'],
    [13, 'Naquelas férias, a família foi à praia em dois carros.', 'familia', [c.mae, c.pai]],
    [14, `${c.p} levou três caixas e a cafeteira. No dia seguinte voltou para buscar você para almoçar.`, 'familia', [c.pai]]
  ],
  junho: c => [
    [15, 'Decorou uma música em inglês inteira. Descobriu depois que era sobre um cortador de grama.', 'lazer'],
    [16, 'Viu o cartaz da bolsa no mural da escola, embaixo do aviso da dengue. Voltou no recreio para ler de novo.', 'escola'],
    [17, `Fez a prova da bolsa com uma caneta emprestada. ${c.m} acendeu uma vela, e a escola ligou numa terça.`, 'escola', [c.mae]]
  ],
  galpao: c => [
    [10, `${c.avo} deixou você segurar a lanterna enquanto desmontava um motor. Só a lanterna.`, 'familia'],
    [14, 'Passou as férias no galpão, separando parafusos em latas de leite.', 'familia'],
    [18, `${c.avo} trouxe para o galpão um carro de 1933, em duas viagens de caminhão. "Está inteiro", ele disse. "Só não está junto."`, 'familia'],
    [20, 'Começou numa oficina, varrendo. No terceiro mês, deixaram você trocar um filtro.', 'trabalho'],
    [23, `As mãos de ${c.avo} começaram a tremer. Você passou a apertar os parafusos, e ele, a dizer quanto.`, 'familia']
  ],
  estrela: () => [
    [20, 'Entrou numa cozinha do centro para lavar panela e acabou a noite cortando cebola para duzentos.', 'trabalho'],
    [23, 'Queimou o braço no forno e terminou o serviço. A cicatriz tem o formato do Acre.', 'trabalho'],
    [27, 'Virou subchefe. O chefe entregou a você a lista de compras e a culpa por ela.', 'trabalho'],
    [29, 'Pôs no cardápio o arroz da sua avó, com um nome em francês. Foi o prato que mais saiu.', 'trabalho']
  ],
  agua: c => [
    [22, `Conheceu ${c.ex?.nome ?? 'alguém'} numa festa de igreja. Ele consertou o som, e o som parou de vez.`, 'amor', [c.ex]],
    ...c.fs.map((f, k): Fato => [quando(c.v, f), k ? `Nasceu ${f.nome}, com pressa, no corredor.` : `Nasceu ${f.nome}. A casa tinha dois cômodos e ficou com um só, cheio de fralda.`, 'filhos', [f]]),
    [28, 'Entrou para a confecção na beira do rio. Da sua máquina dava para ver a água, lá embaixo, quieta.', 'trabalho'],
    [33, `${c.ex?.nome ?? 'O pai das crianças'} foi trabalhar em Florianópolis e ficou por lá. A separação saiu pelo correio.`, 'amor', [c.ex]],
    [35, 'Fez a cozinha nova no carnê: armário, granito e azulejo azul. Convidou a rua para ver.', 'casa'],
    [37, 'O rio subiu até a calçada. Todo mundo disse que aquele era o limite dele.', 'lugar']
  ],
  patente: c => [
    [25, 'Entrou na fábrica de refrigeradores, no turno da noite.', 'trabalho'],
    [31, 'Assinou as prestações de uma casa com garagem. Nunca houve carro nela: virou oficina.', 'casa'],
    ...(c.par ? [[27, `Conheceu ${c.par.nome} na fila do relógio de ponto. Entravam na hora em que todo mundo saía.`, 'amor', [c.par]] as Fato] : []),
    ...c.fs.map((f, k): Fato => [quando(c.v, f), `Nasceu ${f.nome}. ${['Você fez o berço com madeira de palete, e o berço balançava sozinho.', 'O berço de palete ganhou um remendo e mais um dono.', 'O nome foi escolhido na sorte, com papel dobrado dentro de um capacete.'][k % 3]}`, 'filhos', [f]]),
    [36, 'Fez para a linha um gancho que evitava dedo preso. Na placa, puseram o nome do gerente.', 'trabalho'],
    [41, 'Consertou o rádio, o ventilador e o portão da rua inteira. Cobrou em café.', 'lazer'],
    [44, 'A fábrica passou a apagar metade das luzes para economizar. Trabalhava-se na outra metade.', 'trabalho']
  ],
  verba: c => [
    [21, 'Entrou na primeira escavação, com uma colher de pedreiro e um pincel de bolo.', 'escola'],
    [24, `Formou-se em Arqueologia. ${c.m} perguntou se aquilo tinha vaga.`, 'escola', [c.mae]],
    [30, 'Achou um caco com a marca de um polegar de mil anos. O seu cabia nela.', 'trabalho'],
    [39, 'Cavou seis meses num morro. Era um morro.', 'trabalho'],
    [49, 'Fechou a escavação da serra sem nada para a vitrine. A sala reservada no museu virou depósito de cadeira.', 'trabalho'],
    [51, 'Davi, seu aluno, recusou um emprego certo para ficar na equipe. Você disse que era loucura e agradeceu.', 'trabalho']
  ],
  parque: c => [
    [9, `Passava os domingos na bilheteria do parque da família com ${c.irmao?.nome ?? 'o irmão'}, contando moeda.`, 'infancia', [c.irmao]],
    [20, `${c.irmao?.nome ?? 'Seu irmão'} ficou com o parque. Você ficou com a máquina de costura, e achou que tinha ganhado.`, 'familia', [c.irmao]],
    [33, 'Abriu um ateliê de costura na sala de casa. A primeira encomenda foi uma cortina de circo.', 'trabalho'],
    [49, 'A roda-gigante parou com gente em cima, numa noite de janeiro. Ninguém se feriu. O parque não abriu no dia seguinte, nem depois.', 'trabalho', [c.irmao]],
    [57, `${c.irmao?.nome ?? 'Seu irmão'} morreu em agosto. No bolso do paletó estava a chave do portão.`, 'perda', [c.irmao]]
  ]
};

/** Do sorteio fica o que cabe em qualquer vida; o resto contradiz a situação. */
const FICA = /^(Nasceu (seu irmão|sua irmã)|Terminou o fundamental|Concluiu)/;
function serveNoPassado(e: Entrada, sai: ReadonlySet<string>): boolean {
  if (e.fato?.tipo === 'mundo') return false;
  if (e.tema === 'nascimento' || e.idade <= 6) return true;
  if ((e.pessoas ?? []).some(id => sai.has(id))) return false; // a morte escrita à mão não se conta duas vezes
  if (e.tema === 'perda') return e.relevancia === 'marco';
  return FICA.test(e.texto) || (e.tema === 'infancia' && e.idade <= 11);
}
/** Rastros de ofícios, favores e apertos que o piloto viveu e esta pessoa não. */
const RASTRO = /^(serviu_|mil_|envio403_|of21_|promocoes|teve_divida_cartao|ja_foi_negativado|negativacoes|negativado_desde|conta_sem_pagar66|zerou_cartao|plano_faculdade|proposta_|rec64:|recusou_ilicito|ajudou_|ajudas_recebidas|aperto_visto_|crise_|uniao_|primeira_independencia|piloto74)/;
const DO_DESAFIO: Partial<Record<DesafioId70, readonly string[]>> = { agua: ['negativado_desde', 'ja_foi_negativado'] };

export function arrumarPassado74(v: Vida, id: DesafioId70): void {
  const e = v.desafio70!, vs = Object.values(v.vinculos), pessoa = (x?: string) => (x ? v.pessoas[x] : undefined);
  // Também quem já morreu (`mae`, `irmaos` e `parentes` só devolvem quem está vivo): é dessas pessoas que o passado fala.
  const dos = (...tipos: string[]) => vs.filter(x => x.parentesco && tipos.includes(x.parentesco)).map(x => v.pessoas[x.pessoaId]).filter(Boolean);
  const m = dos('mae')[0], p = dos('pai')[0], avos = dos('avo').filter(x => x.genero === 'masculino');
  const exs = vs.filter(x => x.romance?.estagio === 'ex').sort((a, b) => b.tInicio - a.tInicio);
  const ex = pessoa(exs.find(x => filhos(v).some(f => f.genitores?.includes(x.pessoaId)))?.pessoaId), par = pessoa(vs.find(x => x.romance && x.romance.estagio !== 'ex')?.pessoaId);
  const irmao = dos('irmao', 'meio_irmao').filter(x => x.genero === 'masculino' && !x.vivo).sort((a, b) => (b.tMorte ?? 0) - (a.tMorte ?? 0))[0], avo = [...avos].sort((a, b) => (b.tMorte ?? 0) - (a.tMorte ?? 0))[0];
  const fs = filhos(v).sort((a, b) => a.tNasc - b.tNasc), ultimo = v.biografia[v.biografia.length - 1];
  const c: Ctx = { v, m: m?.nome ?? 'Sua mãe', p: p?.nome ?? 'Seu pai', mae: m, pai: p, alvo: pessoa(e.alvo), ex, par, irmao, avo: avo?.nome ?? 'Seu avô', clube: v.caminhos.esporte?.clube ?? 'clube da cidade', fs, bem: v.financas.bens.find(b => b.id === e.alvo)?.nome ?? 'fazenda' };
  const fatos = PASSADO[id](c), mortos = new Set(fatos.filter(f => f[2] === 'perda').flatMap(f => (f[3] ?? []).filter(Boolean).map(x => x!.id)));
  // As situações postas por `montar` são do instante do desafio: ficam. O que o piloto viveu passa pela peneira.
  const postas = v.biografia.filter(x => x.t === v.t && x.relevancia === 'marco' && (x === ultimo || (id === 'junho' && x.tema === 'lugar'))), vistos = new Set<string>();
  const antigas = v.biografia.filter(x => !postas.includes(x) && serveNoPassado(x, mortos) && !vistos.has(x.texto) && !!vistos.add(x.texto));
  const novas = fatos.map(([i, texto, tema, quem]): Entrada => {
    const morto = tema === 'perda' ? quem?.find(Boolean) : undefined;
    const t = Math.min(v.t - 1, morto?.tMorte ?? (tema === 'filhos' && quem?.[0] && quando(v, quem[0]) === i ? quem[0].tNasc : v.eu.tNasc + i * 12 + (texto.length % 11)));
    return { id: novoId(v, 'e'), t, idade: Math.floor((t - v.eu.tNasc) / 12), texto, relevancia: 'marco', tema, ...(quem?.some(Boolean) ? { pessoas: quem.filter(Boolean).map(x => x!.id) } : {}) };
  });
  v.biografia = [...antigas, ...novas].map((x, k) => [x, k] as const).sort((a, b) => a[0].t - b[0].t || a[1] - b[1]).map(x => x[0]).concat(postas);
  const guarda = DO_DESAFIO[id] ?? [];
  for (const k of Object.keys(v.fatos)) if (RASTRO.test(k) && !guarda.includes(k)) delete v.fatos[k];
  v.caminhos.marcas = []; v.farda403 = undefined;
  v.rotinas = v.rotinas.filter(r => r.id !== 'cursinho');
}
