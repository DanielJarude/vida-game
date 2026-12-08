/**
 * VIDA 51 · A CARAVANA QUE NÃO SE REPETE. As quatro etapas da VIDA 41 (a saída, a parada, a chegada, a volta) tinham as
 * mesmas três escolhas em toda viagem. Agora, em cada etapa, pode acontecer um imprevisto (o ônibus que não veio, a blitz,
 * o ônibus da rival no mesmo posto, os ingressos que acabaram, as pedras na saída) — e então as escolhas são as dele.
 * Os imprevistos dependem do jogo (clássico ou não), do cargo e da época, e os já vividos nesta vida ficam para depois.
 * Só dados: quem sorteia e aplica é `torcida41`.
 */
import type { TipoAla41 } from './torcida41';

export interface OpcaoIncidente51 {
  id: string;
  nome: string;
  risco: number;
  festa: number;
  /** Multiplica o preço-base de uma despesa da viagem (só quem organiza paga). */
  custo?: number;
  so?: 'classico' | 'organiza';
  /** O que fica, com a chance de ficar (sem `chance`, sempre). */
  efeito?: { chance?: number; texto: string; dinheiro?: number; rep?: number; ala?: [TipoAla41, number]; marca?: string; estresse?: number };
}
export interface Incidente51 {
  id: string;
  etapa: 0 | 1 | 2 | 3;
  texto: string;
  so?: 'classico' | 'organiza';
  anoMin?: number;
  anoMax?: number;
  opcoes: OpcaoIncidente51[];
}

export const INCIDENTES51: Incidente51[] = [
  /* ----------------------------------------------------------- a saída */
  { id: 'onibus_faltou', etapa: 0, texto: 'O ônibus fretado não apareceu: a empresa desmarcou na véspera e não atende o telefone.', opcoes: [
    { id: 'vans_pressa', nome: 'Alugar vans às pressas, pagando o dobro', risco: 0.02, festa: 0, custo: 1.8 },
    { id: 'comboio', nome: 'Ir em comboio de carros, cada um com quem cabe', risco: 0.04, festa: -1 },
    { id: 'linha', nome: 'Pegar o ônibus de linha, cada um por si', risco: 0.07, festa: -1, efeito: { chance: 0.4, texto: 'Sem o grupo, uns se perderam na rodoviária: chegaram no segundo tempo.', rep: -2 } }
  ] },
  { id: 'revista_saida', etapa: 0, anoMin: 1995, texto: 'A PM apareceu na sede antes da saída para revistar bolsas e o porta-malas.', opcoes: [
    { id: 'abrir_tudo', nome: 'Abrir tudo: não há nada a esconder', risco: -0.06, festa: -1 },
    { id: 'esconder', nome: 'Esconder os sinalizadores no forro do ônibus', risco: 0.05, festa: 1, efeito: { chance: 0.35, texto: 'Acharam os sinalizadores: apreendidos, e o seu nome anotado no boletim.', marca: 'Sinalizadores apreendidos na revista da caravana.', rep: -2 } },
    { id: 'comandante', nome: 'Conversar com o comandante e combinar o trajeto', risco: -0.03, festa: 0, so: 'organiza', efeito: { texto: 'O comandante gostou da conversa: o trajeto ficou combinado.', rep: 2 } }
  ] },
  { id: 'lotado', etapa: 0, texto: 'Apareceu gente demais: sobram doze para os lugares do ônibus.', opcoes: [
    { id: 'corredor', nome: 'Levar todo mundo, em pé no corredor', risco: 0.05, festa: 1, efeito: { chance: 0.4, texto: 'A Polícia Rodoviária parou o ônibus pela lotação: multa para quem organizou.', dinheiro: 2.5 } },
    { id: 'deixar', nome: 'Deixar os últimos a chegar para trás', risco: -0.01, festa: 0, efeito: { texto: 'Os que ficaram eram da pista. Lembraram disso.', ala: ['pista', -6] } },
    { id: 'segundo', nome: 'Fretar um segundo ônibus', risco: 0, festa: 1, custo: 1.4, so: 'organiza', efeito: { texto: 'Dois ônibus: a caravana virou notícia na torcida.', rep: 3, ala: ['pista', 4] } }
  ] },
  { id: 'menor', etapa: 0, texto: 'Um menino de quinze anos, filho de um velho conhecido, quer ir de qualquer jeito.', opcoes: [
    { id: 'levar', nome: 'Levar, e ficar de olho nele', risco: 0.03, festa: 0, efeito: { chance: 0.3, texto: 'O Conselho Tutelar soube: menor de idade numa caravana de organizada. A sede recebeu uma notificação.', rep: -3, estresse: 5 } },
    { id: 'casa', nome: 'Mandar para casa: daqui a três anos', risco: 0, festa: 0, efeito: { texto: 'O pai agradeceu depois. A velha guarda também.', ala: ['velha', 3] } },
    { id: 'ligar_pai', nome: 'Ligar para o pai e levar com autorização assinada', risco: 0.01, festa: 0, efeito: { texto: 'Autorização assinada, menino na primeira fila: ninguém reclamou.', ala: ['bairro', 2] } }
  ] },
  { id: 'chuva_saida', etapa: 0, texto: 'Chove a cântaros desde a madrugada: metade da lista não apareceu.', opcoes: [
    { id: 'esperar', nome: 'Esperar uma hora pelos atrasados', risco: 0.01, festa: 0, efeito: { texto: 'Chegaram quase todos. A estrada vai ser mais corrida.' } },
    { id: 'sair_hora', nome: 'Sair na hora, com quem veio', risco: -0.02, festa: -1 }
  ] },
  /* ----------------------------------------------------------- a parada */
  { id: 'blitz', etapa: 1, anoMin: 1975, texto: 'Blitz da Polícia Rodoviária: o ônibus para no acostamento e o guarda pede os documentos do motorista.', opcoes: [
    { id: 'tudo_certo', nome: 'Esperar a revisão completa, sem conversa', risco: -0.02, festa: -1 },
    { id: 'jeitinho', nome: 'Deixar o motorista "resolver" com o guarda', risco: 0.02, festa: 0, efeito: { chance: 0.25, texto: 'O guarda não era desses: o motorista foi autuado e a viagem atrasou duas horas.', estresse: 4 } },
    { id: 'cantar_blitz', nome: 'Cantar o hino do clube enquanto esperam', risco: 0, festa: 1 }
  ] },
  { id: 'aliada', etapa: 1, texto: 'No posto, um ônibus de uma torcida aliada, de outro estado, indo para outro jogo.', opcoes: [
    { id: 'confraternizar', nome: 'Descer, trocar faixas e cantar juntos', risco: 0.01, festa: 2, efeito: { texto: 'A troca de faixas com a aliada foi parar nas fotos da torcida.', rep: 3 } },
    { id: 'seguir', nome: 'Acenar e seguir viagem', risco: -0.01, festa: 0 }
  ] },
  { id: 'rival_no_posto', etapa: 1, texto: 'Um ônibus da torcida rival parou no mesmo posto, cinco minutos depois de vocês.', so: 'classico', opcoes: [
    { id: 'ficar_dentro', nome: 'Todo mundo dentro do ônibus, portas fechadas', risco: -0.03, festa: -1 },
    { id: 'encarar', nome: 'Descer e encarar', risco: 0.16, festa: 1 },
    { id: 'sair_ja', nome: 'Sair do posto na hora, sem abastecer', risco: -0.01, festa: 0, efeito: { chance: 0.3, texto: 'Sem abastecer, o ônibus parou a vinte quilômetros do estádio. Chegaram atrasados.', rep: -1 } }
  ] },
  { id: 'pneu', etapa: 1, texto: 'Pneu estourado no meio da serra, sem posto à vista.', opcoes: [
    { id: 'todos_ajudam', nome: 'Todo mundo desce para ajudar o motorista', risco: 0, festa: 1, efeito: { texto: 'Trocar pneu cantando: a história que vão contar por anos.' } },
    { id: 'socorro', nome: 'Esperar o socorro da empresa', risco: -0.01, festa: -1, efeito: { texto: 'Três horas na serra. Chegaram com o jogo começado.' } }
  ] },
  { id: 'bar_estrada', etapa: 1, texto: 'O dono do restaurante da estrada diz que da última vez uma torcida saiu sem pagar.', opcoes: [
    { id: 'pagar_adiantado', nome: 'Pagar adiantado, do caixa da caravana', risco: -0.01, festa: 0, custo: 0.6 },
    { id: 'outro_lugar', nome: 'Ir comer em outro lugar', risco: 0, festa: -1 },
    { id: 'confusao_bar', nome: 'Discutir com o dono', risco: 0.06, festa: 0, efeito: { chance: 0.4, texto: 'A discussão terminou com cadeira voando e um boletim de ocorrência.', rep: -2, estresse: 6 } }
  ] },
  /* ----------------------------------------------------------- a chegada */
  { id: 'ingresso_acabou', etapa: 2, texto: 'Os ingressos do setor visitante acabaram: metade da caravana está sem entrada.', opcoes: [
    { id: 'cambista', nome: 'Comprar dos cambistas, pelo triplo', risco: 0.01, festa: 0, custo: 1.5 },
    { id: 'forcar', nome: 'Forçar o portão com todo mundo junto', risco: 0.15, festa: 1 },
    { id: 'fora', nome: 'Ficar do lado de fora, cantando para quem entrou', risco: 0.02, festa: -1, efeito: { texto: 'Do lado de fora, ouvindo pelo rádio: quem estava lá dentro disse que deu para ouvir vocês.' } }
  ] },
  { id: 'terminal', etapa: 2, anoMin: 1990, texto: 'A PM segura a caravana uma hora no terminal, "por segurança".', opcoes: [
    { id: 'cantar_espera', nome: 'Esperar cantando, sem confusão', risco: -0.02, festa: 1 },
    { id: 'reclamar', nome: 'Reclamar com o oficial', risco: 0.05, festa: 0, efeito: { chance: 0.3, texto: 'A reclamação virou empurra-empurra; dois foram levados.', rep: -1 } }
  ] },
  { id: 'chuva_setor', etapa: 2, texto: 'Temporal, e o setor visitante é descoberto.', opcoes: [
    { id: 'cantar_chuva', nome: 'Tirar a camisa e cantar na chuva', risco: 0, festa: 2 },
    { id: 'abrigar', nome: 'Abrigar-se na marquise até parar', risco: -0.01, festa: -1 }
  ] },
  { id: 'faixa_barrada', etapa: 2, anoMin: 2003, texto: 'Na revista do estádio, barraram o bandeirão: "não está cadastrado".', opcoes: [
    { id: 'deixar_faixa', nome: 'Deixar o bandeirão no ônibus', risco: -0.01, festa: -1 },
    { id: 'passar_escondido', nome: 'Passar dobrado, por partes', risco: 0.04, festa: 2, efeito: { chance: 0.3, texto: 'O bandeirão foi apreendido no meio do jogo — e não voltou.', ala: ['bateria', -4] } },
    { id: 'negociar_faixa', nome: 'Negociar com a segurança do clube', risco: 0, festa: 1, so: 'organiza' }
  ] },
  { id: 'imprensa', etapa: 2, anoMin: 1970, texto: 'Uma equipe de TV quer filmar a chegada da caravana.', opcoes: [
    { id: 'show', nome: 'Fazer festa para a câmera', risco: 0.02, festa: 2, efeito: { texto: 'A chegada passou no jornal da noite.', rep: 3 } },
    { id: 'sem_camera', nome: 'Pedir para não filmar os rostos', risco: -0.01, festa: 0 }
  ] },
  /* ----------------------------------------------------------- a volta */
  { id: 'pedras', etapa: 3, texto: 'Na saída da cidade, pedras no ônibus: uma janela estoura.', opcoes: [
    { id: 'seguir', nome: 'Seguir sem parar', risco: -0.02, festa: 0, efeito: { texto: 'Viagem de volta com vento na cara e caco de vidro no chão.', estresse: 3 } },
    { id: 'descer', nome: 'Parar e ir atrás de quem jogou', risco: 0.2, festa: 1 },
    { id: 'ocorrencia', nome: 'Parar no posto policial e registrar', risco: -0.04, festa: -1, efeito: { texto: 'O boletim de ocorrência serviu para a empresa de ônibus cobrar o vidro do seguro.', rep: 1 } }
  ] },
  { id: 'motorista', etapa: 3, texto: 'O motorista está cochilando ao volante: ele dirigiu a noite toda.', opcoes: [
    { id: 'parar_dormir', nome: 'Parar duas horas para ele dormir', risco: -0.03, festa: -1, efeito: { texto: 'Chegaram de manhã, mas inteiros.' } },
    { id: 'conversar', nome: 'Alguém senta do lado e vai conversando com ele', risco: 0.03, festa: 0 }
  ] },
  { id: 'esquecido', etapa: 3, texto: 'Na contagem, falta um: ficou para trás perto do estádio.', opcoes: [
    { id: 'voltar', nome: 'Voltar para buscar', risco: 0.06, festa: 0, efeito: { texto: 'Acharam o rapaz escondido num bar. Voltou de cabeça baixa e devendo uma.', ala: ['bairro', 3] } },
    { id: 'ligar', nome: 'Ligar e mandar ele pegar o ônibus de linha', risco: 0, festa: 0 }
  ] },
  { id: 'festa_estrada', etapa: 3, texto: 'O grupo quer parar num bar de estrada para comemorar até de manhã.', opcoes: [
    { id: 'parar_festa', nome: 'Parar: hoje é dia', risco: 0.04, festa: 2 },
    { id: 'direto_casa', nome: 'Direto para casa', risco: -0.02, festa: -1 }
  ] }
];
