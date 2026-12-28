/**
 * VIDA 70 · AS VIDAS DESAFIO (dados). Uma vida já no meio do caminho e uma coisa a cumprir. Folha sem motor: a tela
 * inicial lê daqui antes de o jogo carregar. A montagem mora em `v70/desafios70`; a conferência, em `sistemas/desafio70`.
 */
import type { Genero } from '../tipos';

export type DesafioId70 = 'primeira' | 'garagem' | 'zero' | 'herdeira' | 'recomeco' | 'ultima' | 'fazenda' | 'estrada'
  // VIDA 71
  | 'enderecos' | 'junho' | 'galpao' | 'estrela' | 'agua' | 'patente' | 'verba' | 'parque';
export type PecaId70 = 'ex70_vagalume' | 'ex70_estereo' | 'ex70_cometa' | 'ex70_constelacao' | 'ex70_retalhos' | 'ex70_camisa10' | 'ex70_jatoba' | 'ex70_casinha'
  | 'ex71_metades' | 'ex71_postal' | 'ex71_relampago' | 'ex71_dragao' | 'ex71_garca' | 'ex71_chaleira' | 'ex71_sol' | 'ex71_gigante';

export interface Desafio70 {
  id: DesafioId70; titulo: string; idade: number; situacao: string; objetivo: string; nivel: 'Fácil' | 'Médio' | 'Difícil';
  peca: PecaId70; comeca: string[]; dica: string; /** VIDA 71: das oito mais novas. */ nova?: true;
  nome: string; sobrenome: string; genero: Genero; municipioId: string; onde: string; semente: number; classe: 'vulneravel' | 'trabalhadora' | 'media_baixa' | 'media' | 'alta';
}

export const DESAFIOS70: readonly Desafio70[] = [
  { id: 'primeira', titulo: 'A primeira da família', idade: 12, situacao: 'Ninguém em casa terminou a escola. A professora diz que você pode.', objetivo: 'Terminar uma faculdade antes dos 27', nivel: 'Médio', peca: 'ex70_vagalume',
    comeca: ['Família sem folga nenhuma', 'Escola pública', 'Uma professora que acredita em você'], dica: 'Estudo, bolsa e auxílio ficam em Carreira · Estudos.', nome: 'Jandira', sobrenome: 'Queiroz', genero: 'feminino', municipioId: 'recife-pe', onde: 'Recife', semente: 7001, classe: 'vulneravel' },
  { id: 'garagem', titulo: 'A garagem', idade: 17, situacao: 'Uma guitarra emprestada e vizinhos que reclamam.', objetivo: 'Ser conhecido no país inteiro antes dos 32', nivel: 'Difícil', peca: 'ex70_estereo',
    comeca: ['Toca bem para a idade', 'R$ 600 na conta', 'Ninguém conhece você'], dica: 'A carreira artística fica em Carreira · Esporte, arte e fé.', nome: 'Caio', sobrenome: 'Bittencourt', genero: 'masculino', municipioId: 'porto-alegre-rs', onde: 'Porto Alegre', semente: 7002, classe: 'media_baixa' },
  { id: 'zero', titulo: 'Do zero', idade: 22, situacao: 'Uma mochila, R$ 300 e ninguém para ligar.', objetivo: 'Ter casa própria antes dos 35', nivel: 'Médio', peca: 'ex70_cometa',
    comeca: ['Pai e mãe mortos, tios só de nome', 'Um quarto alugado', 'Ensino médio completo'], dica: 'O primeiro emprego está em Carreira · Trabalho; a casa, em Dinheiro e lugares · Compras.', nome: 'Davi', sobrenome: 'Serrano', genero: 'masculino', municipioId: 'campinas-sp', onde: 'Campinas', semente: 7003, classe: 'trabalhadora' },
  { id: 'herdeira', titulo: 'A herdeira sem herança', idade: 26, situacao: 'A mansão é sua. As contas também.', objetivo: 'Manter a casa da família por oito anos', nivel: 'Médio', peca: 'ex70_constelacao',
    comeca: ['Uma mansão com três dívidas', 'Pais falecidos', 'Sem emprego'], dica: 'As dívidas ficam em Dinheiro e lugares · Patrimônio.', nome: 'Cecília', sobrenome: 'Vasconcelos', genero: 'feminino', municipioId: 'curitiba-pr', onde: 'Curitiba', semente: 7004, classe: 'alta' },
  { id: 'recomeco', titulo: 'O portão abriu', idade: 29, situacao: 'Seis anos sem liberdade. Sua filha tem sete.', objetivo: 'Dez anos sem crime e a filha por perto', nivel: 'Difícil', peca: 'ex70_retalhos',
    comeca: ['Ficha suja', 'A filha mora com a mãe dela', 'R$ 800 e um endereço emprestado'], dica: 'A filha está em Pessoas. O que aproxima é aparecer, ano após ano.', nome: 'Wesley', sobrenome: 'Damasceno', genero: 'masculino', municipioId: 'belo-horizonte-mg', onde: 'Belo Horizonte', semente: 7005, classe: 'trabalhadora' },
  { id: 'ultima', titulo: 'A última temporada', idade: 33, situacao: 'O joelho dói e o contrato acaba este ano.', objetivo: 'Ganhar um título antes de parar', nivel: 'Difícil', peca: 'ex70_camisa10',
    comeca: ['Atleta profissional de futebol', 'Joelho operado duas vezes', 'Começa no banco'], dica: 'A carreira está em Carreira · Trabalho, na parte Agora.', nome: 'Rogério', sobrenome: 'Pacheco', genero: 'masculino', municipioId: 'ribeirao-preto-sp', onde: 'Ribeirão Preto', semente: 16006, classe: 'trabalhadora' },
  { id: 'fazenda', titulo: 'A viúva da fazenda', idade: 41, situacao: 'Dois filhos, duzentas vacas e uma dívida no banco.', objetivo: 'Quitar a dívida em cinco anos sem perder a terra nem o gado', nivel: 'Difícil', peca: 'ex70_jatoba',
    comeca: ['Fazenda de gado funcionando', 'Uma dívida grande no banco', 'Dois filhos em casa'], dica: 'A terra fica em Dinheiro e lugares · Campo.', nome: 'Dalva', sobrenome: 'Moreira', genero: 'feminino', municipioId: 'uberaba-mg', onde: 'Uberaba', semente: 7007, classe: 'media' },
  { id: 'estrada', titulo: 'Sessenta e um e uma chave', idade: 61, situacao: 'Aposentadoria saiu ontem. O motor pegou hoje.', objetivo: 'Conhecer dez países antes dos 70', nivel: 'Fácil', peca: 'ex70_casinha',
    comeca: ['Aposentadoria e uma reserva', 'Um motorhome velho', 'Filhos preocupados'], dica: 'Viagens fica em Dinheiro e lugares. A grande viagem passa por vários países num ano só.', nome: 'Marta', sobrenome: 'Lacerda', genero: 'feminino', municipioId: 'florianopolis-sc', onde: 'Florianópolis', semente: 7008, classe: 'media' },
  // VIDA 71: cada uma começa dentro de uma frente nova (a montagem em `v71/desafiosMontar71`, as conversas em `v71/desafios71`).
  { id: 'enderecos', titulo: 'Dois endereços', idade: 15, situacao: 'Duas camas, duas escovas de dente e o caderno sempre na outra casa.', objetivo: 'Se formar com o pai e a mãe na mesma fileira', nivel: 'Fácil', peca: 'ex71_metades', nova: true,
    comeca: ['Pais separados há um ano', 'Uma casa de cada lado da cidade', 'Eles só se falam por você'], dica: 'Seu pai e sua mãe ficam em Pessoas. Todo ano tem uma conversa esperando no Hoje.', nome: 'Jéssica', sobrenome: 'Salles', genero: 'feminino', municipioId: 'santos-sp', onde: 'Santos', semente: 7101, classe: 'media' },
  { id: 'junho', titulo: 'Volta em junho', idade: 17, situacao: 'Dez meses na Irlanda do Norte. Você sabe dizer "obrigada" e "chuva".', objetivo: 'Voltar falando a língua e rever a família anfitriã antes dos 25', nivel: 'Fácil', peca: 'ex71_postal', nova: true,
    comeca: ['Intercâmbio começando agora', 'Inglês de escola', 'Uma família que você nunca viu'], dica: 'O intercâmbio fica em Carreira, na parte Estudos.', nome: 'Malu', sobrenome: 'Barreto', genero: 'feminino', municipioId: 'maringa-pr', onde: 'Maringá', semente: 7102, classe: 'media' },
  { id: 'galpao', titulo: 'O galpão do avô', idade: 24, situacao: 'Ele deixou uma chave, um carro em mil pedaços e cinco meses de aluguel.', objetivo: 'Terminar o carro e ganhar o encontro de antigos em cinco anos', nivel: 'Médio', peca: 'ex71_relampago', nova: true,
    comeca: ['Carro de 1933 desmontado', 'Aluguel do galpão atrasado', 'Emprego numa oficina mecânica'], dica: 'O carro fica em Dinheiro e lugares, em Patrimônio, na Garagem.', nome: 'Léo', sobrenome: 'Pontes', genero: 'masculino', municipioId: 'chapeco-sc', onde: 'Chapecó', semente: 7213, classe: 'trabalhadora' },
  { id: 'estrela', titulo: 'A casa lotou e o chef saiu', idade: 31, situacao: 'Ele tirou o avental às oito da noite. Ficaram sessenta mesas e você.', objetivo: 'Ganhar a primeira estrela antes dos 40', nivel: 'Difícil', peca: 'ex71_dragao', nova: true,
    comeca: ['Subchefe há quatro anos', 'Uma cozinha sem chefe', 'Um crítico que ainda não provou nada'], dica: 'A cozinha fica em Carreira, na parte Trabalho. O guia só visita quem abre as noites da casa.', nome: 'Nair', sobrenome: 'Okada', genero: 'feminino', municipioId: 'sao-paulo-sp', onde: 'São Paulo', semente: 7107, classe: 'trabalhadora' },
  { id: 'agua', titulo: 'A água levou a rua', idade: 38, situacao: 'Ficou a parede da cozinha, com a marca da água na altura do relógio.', objetivo: 'Ter de novo uma casa sua, paga, com os filhos junto, em seis anos', nivel: 'Difícil', peca: 'ex71_garca', nova: true,
    comeca: ['Uma casa perdida', 'Dois filhos no abrigo com você', 'O emprego também alagou'], dica: 'O trabalho fica em Carreira; a casa, em Dinheiro e lugares. A prefeitura também vai chamar, no Hoje.', nome: 'Joana', sobrenome: 'Teixeira', genero: 'feminino', municipioId: 'blumenau-sc', onde: 'Blumenau', semente: 7307, classe: 'trabalhadora' },
  { id: 'patente', titulo: 'Demitido com uma ideia', idade: 45, situacao: 'Vinte anos de fábrica, uma caixa de papelão e um desenho no guardanapo.', objetivo: 'Patentear a invenção e viver dela por dois anos', nivel: 'Médio', peca: 'ex71_chaleira', nova: true,
    comeca: ['Rescisão no banco', 'Uma oficina na garagem', 'Uma ideia que ninguém entendeu'], dica: 'A invenção fica em Semana, na parte Hobbies: A oficina.', nome: 'Wagner', sobrenome: 'Fontoura', genero: 'masculino', municipioId: 'joinville-sc', onde: 'Joinville', semente: 7300, classe: 'media_baixa' },
  { id: 'verba', titulo: 'A última verba', idade: 52, situacao: 'Trinta anos cavando no lugar errado. Agora você acha que é o certo.', objetivo: 'Levar um achado seu ao museu antes dos 60', nivel: 'Médio', peca: 'ex71_sol', nova: true,
    comeca: ['Coordena a arqueologia da universidade', 'Verba para uma temporada', 'Um aluno que acredita em você'], dica: 'A escavação fica em Carreira, na parte Trabalho: Expedições.', nome: 'Inês', sobrenome: 'Ferraz', genero: 'feminino', municipioId: 'teresina-pi', onde: 'Teresina', semente: 7107, classe: 'media' },
  { id: 'parque', titulo: 'O parque enferrujado', idade: 58, situacao: 'Seu irmão deixou uma roda-gigante parada e um portão que range em fá.', objetivo: 'Reabrir e passar três temporadas sem acidente', nivel: 'Médio', peca: 'ex71_gigante', nova: true,
    comeca: ['Parque fechado há nove anos', 'Quatro brinquedos, um funciona', 'Uma cidade com saudade'], dica: 'O parque fica em Dinheiro e lugares, em Patrimônio, nas suas empresas.', nome: 'Vera', sobrenome: 'Lombardi', genero: 'feminino', municipioId: 'pocos-de-caldas-mg', onde: 'Poços de Caldas', semente: 7130, classe: 'media' }
];
export const desafio70 = (id: string | undefined): Desafio70 | undefined => DESAFIOS70.find(d => d.id === id);
export const desafioDaPeca70 = (peca: string): Desafio70 | undefined => DESAFIOS70.find(d => d.peca === peca);

export type TipoPeca70 = 'carro' | 'moto' | 'roupa' | 'joia' | 'instrumento' | 'casa';
export interface Peca70 { id: PecaId70; tipo: TipoPeca70; nome: string; oque: string; preco: number }
/** As peças que só um desafio cumprido libera. Liberar não é ganhar: em cada vida, a peça ainda precisa ser comprada. */
export const PECAS70: readonly Peca70[] = [
  { id: 'ex70_vagalume', tipo: 'roupa', nome: 'Tênis Vaga-lume', oque: 'A sola acende a cada passo', preco: 1900 },
  { id: 'ex70_estereo', tipo: 'carro', nome: 'Van Estéreo', oque: 'Dezesseis caixas de som na lateral', preco: 310000 },
  { id: 'ex70_cometa', tipo: 'carro', nome: 'Cometa 58', oque: 'Carro com cúpula de vidro', preco: 420000 },
  { id: 'ex70_constelacao', tipo: 'roupa', nome: 'Vestido Constelação', oque: 'Bordado com o céu de uma noite', preco: 28000 },
  { id: 'ex70_retalhos', tipo: 'roupa', nome: 'Jaqueta de Retalhos', oque: 'Cada pedaço veio de um lugar', preco: 3400 },
  { id: 'ex70_camisa10', tipo: 'roupa', nome: 'Jaqueta Camisa 10', oque: 'Dourada, com o número no peito', preco: 8900 },
  { id: 'ex70_jatoba', tipo: 'carro', nome: 'Caminhonete Jatobá', oque: 'Carroceria de madeira feita à mão', preco: 260000 },
  { id: 'ex70_casinha', tipo: 'carro', nome: 'Casinha sobre Rodas', oque: 'Com chaminé e horta no teto', preco: 380000 },
  { id: 'ex71_metades', tipo: 'roupa', nome: 'Casaco Duas Metades', oque: 'Um lado de cada casa, uma chave em cada bolso', preco: 4200 },
  { id: 'ex71_postal', tipo: 'instrumento', nome: 'Violão Cartão-Postal', oque: 'Cada selo no tampo é de um lugar', preco: 6800 },
  { id: 'ex71_relampago', tipo: 'carro', nome: 'Relâmpago 33', oque: 'Motor à mostra e fogo pintado à mão', preco: 540000 },
  { id: 'ex71_dragao', tipo: 'casa', nome: 'Fogão Dragão', oque: 'Seis bocas, uma cauda e um forno que ruge', preco: 62000 },
  { id: 'ex71_garca', tipo: 'carro', nome: 'Carro Anfíbio Garça', oque: 'Anda na rua e, se precisar, no rio', preco: 480000 },
  { id: 'ex71_chaleira', tipo: 'moto', nome: 'Triciclo Chaleira', oque: 'Anda a vapor e apita quando chega', preco: 96000 },
  { id: 'ex71_sol', tipo: 'joia', nome: 'Colar do Sol de Barro', oque: 'Cópia de uma peça que sorri há mil anos', preco: 14500 },
  { id: 'ex71_gigante', tipo: 'casa', nome: 'Abajur Roda-Gigante', oque: 'Gira devagar e acende uma cabine por vez', preco: 5600 }
];
/** Onde a peça aparece à venda. */
export const LOJA_DA_PECA70: Record<TipoPeca70, string> = { carro: 'na concessionária', moto: 'na loja de motos', roupa: 'nas lojas de roupa e de calçado', joia: 'nas joalherias', instrumento: 'nas lojas de instrumentos', casa: 'nas lojas de casa' };
export const peca70 = (id: string): Peca70 | undefined => PECAS70.find(p => p.id === id);
export const ehPeca70 = (id: string | undefined): boolean => !!id && PECAS70.some(p => p.id === id);
export const pecasValidas70 = (xs: unknown): string[] => (Array.isArray(xs) ? [...new Set(xs.filter((x): x is string => typeof x === 'string' && ehPeca70(x)))] : []);
