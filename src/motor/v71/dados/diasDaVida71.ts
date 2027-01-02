/**
 * VIDA 71 · o que ESTA pessoa faz nos dias de desastre: sai do ofício, do que ela tem em casa, dos bichos, de quem ela conhece
 * na rua, da época e do país. O comum (juntar água, poupar vela) só completa o que faltar (`desastre/dias71`).
 */
import type { Pessoa } from '../../tipos';
import type { Efeito70 } from '../../v70/efeitos70';
import { quem71, Quem71, type Ctx71 } from '../desastre/ctx71';

export type Jogo71 = 'casa' | 'calor' | 'fumaca' | 'seca';
export interface DaVida71 { id: string; em: Jogo71; q: (c: Ctx71) => boolean; rotulo: (c: Ctx71) => string; sobre: string; med: Record<string, number>; e?: Efeito70; conto: (c: Ctx71) => string; quem?: (c: Ctx71) => Pessoa | undefined }
type T = string | ((c: Ctx71) => string);
const l: DaVida71[] = [], AVES: readonly string[] = ['papagaio', 'calopsita', 'periquito', 'canario', 'arara'];
const fn = (t: T) => (typeof t === 'string' ? () => t : t);
const por = (em: Jogo71, id: string, q: (c: Ctx71) => boolean, rotulo: T, sobre: string, med: Record<string, number>, conto: T, e?: Efeito70, quem?: (c: Ctx71) => Pessoa | undefined) => { l.push({ id, em, q, rotulo: fn(rotulo), sobre, med, conto: fn(conto), ...(e ? { e } : {}), ...(quem ? { quem } : {}) }); };
const faz = (...t: string[]) => (c: Ctx71) => !!c.trilha && t.includes(c.trilha);
const tem = (...t: string[]) => (c: Ctx71) => t.some(k => c.coisas.has(k));
const em = (...t: string[]) => (c: Ctx71) => t.includes(c.pais);
const amigo = (c: Ctx71) => c.conhecido;
const nome = (c: Ctx71) => quem71(c.v, c.conhecido!), Nome = (c: Ctx71) => Quem71(c.v, c.conhecido!);
const ave = (c: Ctx71) => !!c.outros[0] && AVES.includes(c.outros[0].especie ?? '');
const onde = (c: Ctx71) => (c.casa ? 'na calçada' : 'no patamar da escada');

/* ------------------------------------------------------------------ ilhado, ou sem luz depois do vento: o ofício */
por('casa', 'v_eletrica', faz('eletrica', 'tecnico_industrial'), 'Ligar uma lâmpada numa bateria de carro', 'Você sabe qual fio é qual', { luz: 26 }, 'Uma lâmpada só, no meio da sala. Vieram vê-la como quem visita um bebê.');
por('casa', 'v_mecanica', faz('mecanica', 'automobilismo'), 'Fazer um motor parado virar gerador', 'Um motor de moto, uma correia e paciência', { luz: 24 }, 'O motor pegou na nona tentativa. Um rádio, duas lâmpadas e um inalador fizeram fila.', { saude: -1 });
por('casa', 'v_hidraulica', faz('hidraulica', 'predial', 'manutencao', 'reparos'), 'Puxar com a mangueira o resto da caixa-d’água', 'A água desce sozinha, se souberem pedir', { agua: 26 }, 'Você chupou a ponta da mangueira, cuspiu ferrugem e a água veio. Deu para todos os baldes.');
por('casa', 'v_cozinha', faz('alimentacao', 'confeitaria', 'nutricao'), 'Cozinhar com o que cada um trouxe', 'Uma panela só, como no serviço', { comida: 24 }, 'Ervilha, pão velho, meia linguiça e um tomate. Pediram a receita, e não havia receita.', { feliz: 4 });
por('casa', 'v_costura', faz('costura'), 'Costurar dois lençóis para apanhar chuva', 'Com bico no meio, para cair no balde', { agua: 24 }, 'O pano encheu como vela de barco e despejou tudo no balde, sem perder uma gota.');
por('casa', 'v_marcenaria', faz('marcenaria', 'artesanato'), 'Transformar uma porta em balsa', 'Porta, quatro galões e corda', { comida: 20 }, 'A balsa foi até a esquina e voltou com pão. Na volta, trouxe também o padeiro.', { feliz: 4 });
por('casa', 'v_beleza', faz('beleza'), c => `Cortar cabelo ${onde(c)}`, 'A tesoura não precisa de tomada', { comida: 14 }, 'Onze cortes, pagos em bolacha, sardinha e fofoca. A rua inteira ficou bonita sem ter aonde ir.', { feliz: 5 });
por('casa', 'v_venda', faz('comercio', 'vendas', 'atendimento'), 'Montar um balcão de trocas', 'Você sabe o que as pessoas querem', { comida: 18, luz: 6 }, 'Três velas valiam um pacote de arroz. No fim do dia, valiam dois, e você fechou o balcão.', { estresse: 2 });
por('casa', 'v_jornal', faz('comunicacao', 'literatura', 'conteudo', 'imagem'), 'Escrever o jornal da rua numa folha só', 'Copiado à mão, preso na porta', { comida: 8 }, 'Manchete: "A água baixou dois dedos". Na coluna social, um gato teve quatro filhotes.', { feliz: 7 });
por('casa', 'v_papeis', faz('direito', 'contabil', 'administrativo', 'publico', 'defensoria'), 'Fazer a lista do que cada um perdeu', 'Com data, nome e assinatura', { comida: 10 }, 'Meses depois, a sua lista foi a única que ninguém conseguiu contestar.', { feliz: 4, estresse: 2 });
por('casa', 'v_psico', faz('psicologia', 'cuidado'), 'Sentar com quem não parou de falar desde ontem', 'Ou com quem parou', { luz: -3 }, 'Você quase não disse nada. No fim, agradeceram pelo conselho.', { feliz: 5, estresse: 2 });
por('casa', 'v_vet', faz('veterinaria'), 'Atender os bichos da vizinhança', 'Numa mesa, com fila', { comida: 12 }, 'Sete cachorros, dois gatos e um papagaio que imitava a sirene. Pagaram em arroz.', { feliz: 6 });
por('casa', 'v_pesca', faz('pesca'), 'Emprestar os braços ao barco', 'Você lê a água melhor do que eles', { comida: 20 }, 'Você avisou da correnteza na esquina do banco. Depois disso, o piloto não fez curva sem olhar para você.', { saude: -2, feliz: 4 });
por('casa', 'v_agro', faz('agro', 'campo'), 'Secar ao sol o que ia estragar', 'Sal, fio e janela', { comida: 24 }, 'Tomate, carne e banana num varal só. Durou mais do que a falta de luz.');
por('casa', 'v_ti', c => faz('ti', 'dados')(c) && c.celular, 'Juntar os recados de todos num telefone só', 'Uma bateria, uma lista, um envio por dia', { luz: 20 }, 'Às seis da tarde você mandava tudo: "a do 3 está bem", "o do 7 quer cigarro". Chegou resposta para quase todos.', { feliz: 3 });
por('casa', 'v_musica', faz('musica', 'orquestra', 'ensino_musica', 'cena', 'danca', 'ensino_danca'), c => `Ensaiar ${onde(c)}`, 'O público não tem para onde ir', { comida: 12 }, 'Pediram bis quatro vezes. Na quinta, alguém pagou com um pote de doce para você parar.', { feliz: 7 });
por('casa', 'v_obra', faz('construcao', 'engenharia', 'arquitetura'), 'Olhar as rachaduras dos vizinhos', 'Eles querem ouvir de quem entende', { comida: 14 }, 'De nove rachaduras, oito eram tinta velha. Na nona, você mandou todo mundo dormir no outro quarto.', { feliz: 3 });
por('casa', 'v_carga', faz('transporte', 'logistica', 'estrada'), 'Organizar a subida das doações', 'Quem carrega, quem conta, quem entrega', { comida: 22 }, 'Quarenta caixas em vinte minutos, em corrente. Você só disse "gira" e "próxima".', { saude: -1, feliz: 3 });

/* --- o que há em casa */
por('casa', 'v_violao', tem('violao', 'cavaquinho'), c => `Tocar ${c.coisas.has('violao') ? 'violão' : 'cavaquinho'} no escuro`, 'Quem toca não vê, e quem ouve não liga', { comida: 10, luz: -2 }, 'Você tocou as cinco que sabe. Alguém trouxe bolo para ouvir a primeira de novo.', { feliz: 7 });
por('casa', 'v_sanfona', tem('sanfona'), 'Abrir a sanfona na janela', 'Ela ecoa na rua cheia', { comida: 12 }, 'Da janela em frente, um casal dançou no espaço entre a mesa e a parede.', { feliz: 8 });
por('casa', 'v_piano', tem('piano', 'teclado'), c => (c.coisas.has('piano') ? 'Tocar piano no escuro' : 'Tocar no teclado desligado para as crianças adivinharem'), 'De cor, porque não há outro jeito', { luz: -2 }, c => (c.coisas.has('piano') ? 'As notas erradas também foram aplaudidas.' : 'Erraram todas. Uma apostou que era o hino.'), { feliz: 7, estresse: -3 });
por('casa', 'v_livros', tem('livros', 'livros_estudo'), 'Ler em voz alta, um capítulo por noite', 'Uma vela serve para todo mundo', { luz: 14 }, c => (c.R.so ? 'No segundo capítulo havia três vizinhos no seu sofá. Ninguém tinha batido.' : 'A luz voltou no penúltimo capítulo. Pediram para apagar.'), { feliz: 5 });
por('casa', 'v_jogos', tem('jogos_tabuleiro', 'tabuleiro', 'mesa_jogos'), 'Abrir o campeonato de mesa', 'Aposta-se bolacha', { comida: 12, luz: -4 }, 'Você perdeu a final e onze bolachas para uma senhora de óculos escuros.', { feliz: 6 });
por('casa', 'v_camping', tem('camping'), 'Tirar o fogareiro do saco da barraca', 'O equipamento que ninguém deixava você usar', { agua: 16, luz: 12 }, 'Fogareiro, cantil, lampião a gás. Pela primeira vez, ninguém perguntou por que você guarda aquilo.', { feliz: 4 });
por('casa', 'v_ferramentas', tem('ferramentas', 'bancada_ferramentas'), 'Emprestar a caixa de ferramentas, com lista', 'Quem leva assina', { agua: 10, comida: 12 }, 'Voltou tudo, menos a chave de dez, que nunca volta.', { feliz: 2 });
por('casa', 'v_vasos', tem('vasos_grandes', 'plantas'), 'Pôr os vasos para apanhar chuva', 'As plantas dividem com vocês', { agua: 20 }, 'A samambaia ficou com o primeiro gole, por direito.');
por('casa', 'v_churrasco', c => c.casa && c.x?.forma === 'vento' && tem('churrasqueira', 'espaco_gourmet', 'forno_pizza')(c), 'Acender o fogo do quintal para a rua', 'O carvão não depende da companhia de luz', { comida: 22, luz: 4 }, 'Cada um trouxe o que descongelava. Teve camarão com salsicha, e ninguém estranhou.', { feliz: 6 });
por('casa', 'v_camera', tem('camera'), 'Fotografar a rua como ela está', 'Uma por dia, da mesma janela', { luz: -2 }, 'Em fila, as fotos mostram a água indo embora. Na última há um homem varrendo.', { feliz: 5, estresse: -2 });
por('casa', 'v_piscina', c => c.casa && tem('kit_piscina', 'capa_piscina', 'cascata')(c), 'Usar a água da piscina no banheiro', 'Beber, não. O resto, sim', { agua: 20 }, 'O banheiro ficou com cheiro de clube.');

/* --- quem você conhece, os bichos, a época */
por('casa', 'v_conhecido', c => !!amigo(c), c => `Juntar a despensa com a de ${nome(c)}`, 'O que falta numa sobra na outra', { comida: 20 }, c => `${Nome(c)} tinha macarrão, e você, molho. Era quase um plano.`, { a: 5 }, amigo);
por('casa', 'v_conhecido2', c => !!amigo(c) && !c.crianca, c => `Combinar um sinal com ${nome(c)}`, 'Pano branco: tudo bem. Vermelho: vem', { luz: 6 }, c => `O pano branco apareceu todo dia às oito. Numa manhã veio às nove, e você já estava de sapato quando ${nome(c)} acenou.`, { a: 4, estresse: -4 }, amigo);
por('casa', 'v_aves', ave, c => `Pôr ${c.outros[0].nome} no canto mais claro`, 'Bicho pequeno sente antes', { luz: -2 }, c => `${c.outros[0].nome} acordou às cinco, como sempre, e foi o relógio da casa.`, { feliz: 4 });
por('casa', 'v_barro', c => c.ano < 1955, 'Encher os potes de barro da cozinha', 'O pano na boca, contra mosquito', { agua: 22 }, 'A água de pote ficou fresca até o último dia, com gosto de chão molhado.');
por('casa', 'v_lampiao', c => c.ano < 1950, 'Aparar o pavio do lampião', 'Pavio torto bebe querosene', { luz: 22 }, 'A chama ficou do tamanho de uma unha e deu para costurar perto dela.');
por('casa', 'v_radio', c => c.radio && c.ano >= 1955 && c.ano < 2005, 'Ligar o rádio de pilha só às sete', 'As notícias e uma música', { luz: 10 }, 'Leram o nome da sua rua. Todos aumentaram o volume, como se a rua pudesse ouvir.', { estresse: -4 });
por('casa', 'v_bateria', c => c.internet, 'Pôr o telefone no modo mínimo e avisar a família', 'Um recado por dia, na mesma hora', { luz: 16 }, 'Um "estamos bem" às oito da manhã. Do outro lado, onze corações em um minuto.', { estresse: -3 });

/* --- o que se come e se bebe em cada canto quando falta tudo */
const mesa = (id: string, paises: string[], rotulo: string, sobre: string, med: Record<string, number>, conto: string) => por('casa', `p_${id}`, em(...paises), rotulo, sobre, med, conto, { feliz: 4 });
mesa('br', ['BR'], 'Fazer farofa do que sobrou', 'Farinha não estraga nem precisa de luz', { comida: 22 }, 'Ovo, cebola, meia linguiça e farinha. Repetiram até quem dizia não gostar.');
mesa('jp', ['JP'], 'Fazer bolinhos de arroz para guardar', 'Com sal, embrulhados um a um', { comida: 22 }, 'Vinte e quatro bolinhos em fila. Os seus saíram tortos e acabaram primeiro.');
mesa('mate', ['AR', 'UY', 'PY'], 'Passar o mate de mão em mão', 'Uma garrafa térmica rende a tarde', { agua: -4, comida: 14 }, 'O mate deu a volta por onze pessoas, e as notícias também.');
mesa('mx', ['MX'], 'Esquentar tortilhas direto na chama', 'Feijão, sal, o que houver', { comida: 22 }, 'Uma pilha embrulhada no pano de prato. Ninguém contou quantas comeu.');
mesa('cha', ['GB', 'TR', 'MA', 'IN', 'PK', 'IR', 'EG'], 'Fazer chá para quem bater na porta', 'Uma chaleira, muitos copos', { agua: -4, comida: 16 }, 'Bateram quatorze. Cada um trouxe alguma coisa para acompanhar o chá.');
mesa('conserva', ['PL', 'UA', 'RU', 'KR', 'DE', 'HR', 'CZ', 'RS', 'AT'], 'Abrir os potes de conserva', 'Foi para isso que se encheram', { comida: 24 }, 'Repolho no almoço, repolho no jantar. No terceiro dia, alguém fez um brinde ao repolho.');
mesa('it', ['IT', 'GR', 'PT', 'ES'], 'Fazer almoço de pão velho e azeite', 'Alho, tomate, o fim do pão', { comida: 22 }, 'O pão duro amoleceu no azeite, e a conversa também.');
mesa('norte', ['US', 'CA', 'AU', 'NZ'], 'Pôr gelo nas caixas térmicas e contar as latas', 'O frio dura dois dias, com a tampa fechada', { comida: 22 }, 'A regra era abrir a caixa duas vezes por dia. Alguém abriu três, e houve julgamento.');
mesa('andes', ['PE', 'BO', 'EC', 'CL', 'CO'], 'Cozinhar batata e milho para o dia inteiro', 'Uma panela, uma vez só', { comida: 22 }, 'A panela ficou embrulhada em cobertor e ainda soltava vapor à noite.');
mesa('ph', ['PH', 'ID', 'TH', 'CN', 'SG', 'VN', 'MY'], 'Fazer uma panela de arroz e repartir', 'O arroz de hoje frita amanhã', { comida: 22 }, 'De manhã, o arroz virou outro prato, com alho, e ninguém chamou de sobra.');
mesa('africa', ['NG', 'GH', 'CI', 'CM', 'SN', 'KE', 'ZA', 'AO', 'MZ', 'CV', 'ET'], 'Pôr uma panela grande no fogo para a vizinhança', 'Cada casa traz um punhado', { comida: 24 }, 'A panela era de uma casa, a lenha de outra e a colher, de quem chegasse.');

/* ------------------------------------------------------------------ o calor */
por('calor', 'v_sesta', em('ES', 'PT', 'IT', 'GR', 'MX', 'AR'), 'Baixar as persianas e fazer a sesta', 'A rua inteira faz igual', { folego: 18 }, 'Das duas às cinco, só se ouvia uma torneira e alguém roncando no segundo andar.', { estresse: -3 });
por('calor', 'v_vento', em('JP'), 'Pendurar o sino de vento na janela', 'O som refresca antes do vento', { folego: 13 }, 'Tocou duas vezes a tarde inteira. Nas duas, todo mundo ficou quieto para ouvir.', { feliz: 4 });
por('calor', 'v_esteira', em('IN', 'PK', 'IR', 'EG', 'IQ'), 'Molhar a esteira de palha da janela', 'O vento passa por ela e chega frio', { agua: -4, folego: 18 }, 'A sala ficou com cheiro de palha molhada, que é o cheiro de poder respirar.');
por('calor', 'v_rede', em('BR', 'CO', 'CR', 'DO', 'JM'), 'Armar a rede onde passa vento', 'De um portal ao outro', { folego: 15 }, 'A rede ficou no meio do caminho, e todo mundo passou a semana andando abaixado.', { feliz: 4 });
por('calor', 'v_veneziana', em('FR', 'BE', 'CH', 'DE', 'NL'), 'Fechar as venezianas antes das nove', 'O sol fica do lado de fora', { folego: 16 }, 'De fora, a casa parecia vazia. De dentro, parecia uma adega.');
por('calor', 'v_costura', faz('costura'), 'Fazer roupas largas de um lençol velho', 'Algodão e nada de botão', { folego: 15 }, 'A casa inteira passou a semana vestida do mesmo lençol, em três modelos.', { feliz: 4 });
por('calor', 'v_cozinha', faz('alimentacao', 'confeitaria', 'nutricao'), 'Montar um cardápio sem fogão', 'Melancia, pepino, iogurte', { folego: 14, agua: 5 }, 'Sopa fria de entrada, fruta de almoço e gelo de sobremesa. Ninguém sentiu falta do arroz.', { feliz: 3 });
por('calor', 'v_eletrica', faz('eletrica', 'mecanica', 'reparos', 'manutencao', 'predial'), 'Consertar os ventiladores da rua', 'Uma gota de óleo resolve oito em dez', { folego: 10 }, 'Você pôs onze ventiladores para rodar. Um deles era de 1974 e soprava melhor que os outros.', { feliz: 6 });
por('calor', 'v_livros', tem('livros', 'poltrona', 'livros_estudo'), 'Ler no chão do corredor', 'O lugar mais escuro da casa', { folego: 12 }, 'A história se passava na neve. Você juraria que ajudou.', { feliz: 4 });
por('calor', 'v_banheira', tem('banheira', 'banheira_pedra', 'ducha'), 'Deixar a banheira cheia o dia todo', 'Cinco minutos para cada um, na mesma água', { agua: -8, folego: 20 }, 'Fizeram um rodízio com horário. Alguém dormiu lá dentro e perdeu a vez de propósito.');
por('calor', 'v_jogos', tem('jogos_tabuleiro', 'tabuleiro', 'mesa_jogos'), 'Jogar cartas com os pés na água', 'Quem perde troca a água da bacia', { agua: -3, folego: 13 }, 'Você trocou a água seis vezes. Suspeitou das cartas só na sétima.', { feliz: 5 });
por('calor', 'v_plantas', tem('plantas', 'mudas_flores', 'vasos_grandes'), 'Juntar os vasos na janela do sol', 'Uma parede de folhas', { agua: -5, folego: 13 }, 'A sombra das folhas andou pela sala o dia inteiro, e as cadeiras foram atrás dela.');
por('calor', 'v_conhecido', c => !!amigo(c), c => `Dividir um engradado de água com ${nome(c)}`, 'A dois, o peso é outro', { agua: 22 }, c => `${Nome(c)} segurou de um lado, você do outro. Pararam em todas as sombras do caminho.`, { a: 5 }, amigo);
por('calor', 'v_moringa', c => c.ano < 1960, 'Pôr a moringa na janela, à noite', 'O barro sua, e a água esfria', { agua: 12, folego: 8 }, 'De manhã, a moringa estava suada, e a água, fria como a de poço.');
por('calor', 'v_aves', ave, c => `Mudar ${c.outros[0].nome} para a sombra`, 'Água nova três vezes ao dia', { agua: -3, folego: 4 }, c => `${c.outros[0].nome} bebeu, sacudiu a cabeça e voltou a fazer barulho. Foi um alívio.`, { feliz: 5 });

/* ------------------------------------------------------------------ a fumaça */
por('fumaca', 'v_costura', faz('costura'), 'Costurar máscaras de pano duplo', 'Você faz uma em seis minutos', { folego: 18 }, 'Saíram vinte e duas, de uma cortina florida. A rua inteira ficou combinando.', { feliz: 5 });
por('fumaca', 'v_saude', c => c.oficio === 'saude', 'Escutar o peito dos vizinhos', 'O aparelho está na sua bolsa', { folego: 6 }, 'Dois foram ao posto por sua causa e voltaram com bombinha e bronca.', { feliz: 6, estresse: 2 });
por('fumaca', 'v_ensino', c => c.oficio === 'ensino', 'Dar aula com a janela fechada', 'O tema apareceu sozinho', { folego: 10 }, 'Perguntaram por que o sol estava vermelho. A aula de matemática virou outra coisa.', { feliz: 5 });
por('fumaca', 'v_livros', tem('livros', 'jogos_tabuleiro', 'tabuleiro', 'videogame'), 'Fazer do quarto dos fundos a sala da casa', 'Porta fechada, e tudo de bom lá dentro', { folego: 15 }, 'Couberam as cadeiras, os jogos e a preguiça. Foi difícil devolver o quarto.', { feliz: 5 });
por('fumaca', 'v_plantas', tem('plantas', 'mudas_flores', 'vasos_grandes'), 'Lavar as folhas das plantas, uma a uma', 'Elas também respiram', { ar: 13 }, 'A água saiu cor de café. A planta da sala abriu uma folha nova no dia seguinte.', { feliz: 3 });
por('fumaca', 'v_ar', c => c.ar, 'Lavar o filtro do ar-condicionado', 'E deixar a entrada de fora fechada', { ar: 22 }, 'O filtro saiu cinza e voltou branco. Depois de dois dias, estava cinza de novo.');
por('fumaca', 'v_gato', c => !!c.gato, c => `Limpar o pelo de ${c.gato!.nome} com pano úmido`, 'A cinza vai toda para a língua', { folego: 5 }, c => `${c.gato!.nome} aceitou metade e puniu você pela outra metade.`, { feliz: 3 });
por('fumaca', 'v_conhecido', c => !!amigo(c), c => `Buscar ${nome(c)} para dormir no quarto limpo`, 'Do lado de lá a fumaça entra mais', { folego: 9 }, c => `${Nome(c)} trouxe o próprio travesseiro e tossiu só na primeira noite.`, { a: 6 }, amigo);
por('fumaca', 'v_fora', c => c.internet, 'Ver no mapa o melhor horário para abrir a janela', 'O ar muda de hora em hora', { ar: 18 }, 'Às cinco da manhã havia quarenta minutos de ar bom. A casa inteira acordou para respirar.');
por('fumaca', 'v_radio', c => !c.internet, 'Olhar a bandeira do morro para saber do vento', 'Virou para cá, fecha tudo', { ar: 16 }, 'Você aprendeu a ler a bandeira melhor do que o relógio.');

/* ------------------------------------------------------------------ a seca (o que se faz num mês) */
por('seca', 'v_maquina', tem('maquina_lavar'), 'Guardar em tambores a água da máquina de lavar', 'Uma lavagem enche dois', { agua: 24 }, 'O chão do quintal nunca foi tão limpo, nem tão cheiroso.');
por('seca', 'v_hidraulica', faz('hidraulica', 'predial', 'manutencao', 'reparos'), 'Trocar a borracha de todas as torneiras', 'Você ouve um pingo de longe', { agua: 24 }, 'A casa ficou tão quieta à noite que você sentiu falta do pingo.');
por('seca', 'v_cozinha', faz('alimentacao', 'confeitaria', 'nutricao'), 'Cozinhar o mês numa panela só', 'Menos louça, menos água', { agua: 16, folego: 6 }, 'No fim do mês, a panela já sabia o caminho da mesa.', { feliz: 3 });
por('seca', 'v_agro', faz('agro', 'campo'), 'Cobrir a terra com palha', 'A umidade fica embaixo', { agua: 14, folego: 6 }, 'Você enfiou o dedo embaixo da palha e ele saiu sujo. Terra úmida, no quarto mês.', { feliz: 3 });
por('seca', 'v_engenharia', faz('engenharia', 'arquitetura', 'tecnico_industrial', 'eletrica'), 'Desenhar um filtro para a água do banho', 'Areia, cascalho e carvão', { agua: 22 }, 'O terceiro modelo funcionou. O primeiro ainda é lembrado pelo teto da área.', { feliz: 4 });
por('seca', 'v_papeis', faz('direito', 'comunicacao', 'publico', 'politica', 'defensoria'), 'Escrever à companhia em nome da rua', 'Quarenta e duas assinaturas', { agua: 14 }, 'O caminhão passou a vir às terças. Ninguém disse que foi pela carta, e a rua sabe.', { feliz: 5 });
por('seca', 'v_plantas', tem('plantas', 'mudas_flores', 'vasos_grandes'), 'Escolher quais plantas ficam', 'As outras vão para quem tem poço', { agua: 13 }, 'Ficaram três. As que foram embora voltaram maiores, no ano seguinte.', { estresse: 2 });
por('seca', 'v_musica', tem('violao', 'sanfona', 'cavaquinho', 'pandeiro'), 'Fazer música enquanto a caixa enche', 'A água chega quando quer', { folego: 18 }, 'A rua passou a esperar a água com cadeira na calçada. Uma vez ela chegou, e ninguém levantou.', { feliz: 5 });
por('seca', 'v_livros', tem('livros', 'jogos_tabuleiro', 'tabuleiro', 'mesa_jogos', 'videogame'), 'Trocar o banho demorado por outro sossego', 'Meia hora para cada um, sem interrupção', { agua: 8, folego: 15 }, 'O sossego ganhou dono, hora e até fila.', { feliz: 3 });
por('seca', 'v_piscina', tem('capa_piscina', 'kit_piscina'), 'Cobrir a piscina e usar no chão e na descarga', 'Sem capa, o sol bebe um dedo por dia', { agua: 30 }, 'A piscina desceu tanto que apareceu um brinquedo dado como perdido.');
por('seca', 'v_cao', c => !!c.cao, c => `Dar banho a seco em ${c.cao!.nome}`, 'Pano, escova e bicarbonato', { agua: 9, folego: 4 }, c => `${c.cao!.nome} aprovou o novo sistema e espera que seja para sempre.`, { feliz: 4 });
por('seca', 'v_aves', c => c.outros.length > 0, c => `Dividir a caneca com ${c.outros[0].nome}`, 'Bicho pequeno, gole pequeno', { agua: -2, folego: 6 }, c => `${c.outros[0].nome} gastava uma tampinha por dia. Era quem melhor racionava na casa.`, { feliz: 4 });
por('seca', 'v_conhecido', c => !!amigo(c), c => `Combinar com ${nome(c)} quem busca água em cada semana`, 'Uma viagem serve a duas casas', { agua: 24 }, c => `Na semana de ${nome(c)}, os galões chegavam com um bilhete: "faltou um, bebi no caminho".`, { a: 5 }, amigo);
por('seca', 'v_cacimba', c => c.ano < 1955, 'Ir à cacimba antes do sol', 'Lata na cabeça, rodilha de pano', { agua: 24 }, 'O caminho tinha mais gente que feira. A volta era em silêncio, para não derramar.', { saude: -2 });
por('seca', 'v_grupo', c => c.internet, 'Criar o grupo "chegou água"', 'Quem vê primeiro avisa', { agua: 18 }, 'O grupo durou mais que a seca. Hoje só tem aniversário e bom-dia.', { feliz: 3 });
por('seca', 'v_tinaco', em('MX', 'PE', 'BO', 'EC'), 'Subir na laje para medir o tanque', 'Uma batida em cada lado diz onde a água está', { agua: 14 }, 'Você aprendeu a ouvir o tanque: cheio, ele responde grosso.');
por('seca', 'v_cancao', em('ZA', 'AU', 'US', 'ES'), 'Tomar banho em duas canções curtas', 'Acabou a música, acabou o banho', { agua: 18, folego: 4 }, 'Houve quem escolhesse uma ópera. Foi vetado.', { feliz: 4 });
por('seca', 'v_pote', em('BR', 'IN', 'MA', 'SN', 'CM', 'GH', 'KE', 'AO', 'IQ', 'IR'), 'Pôr um pote de beber separado do de lavar', 'Com tampa, concha e uma regra', { agua: 16 }, 'A concha tinha lugar certo. Quem trocava de pote ouvia da casa inteira.');

/* ------------------------------------------------------------------ o comum: uma de cada vez, só para completar */
export interface Comum71 { id: string; em: Jogo71; r: string; q?: (c: Ctx71) => boolean; rotulo: T; sobre: string; med: Record<string, number>; e?: Efeito70; conto: T }
export const COMUNS71: readonly Comum71[] = [
  { id: 'chuva', em: 'casa', r: 'agua', rotulo: c => (c.casa ? 'Esticar uma lona para juntar chuva' : 'Pôr um lençol na varanda para juntar chuva'), sobre: 'Um balde embaixo', med: { agua: 20 }, conto: 'O primeiro balde veio com gosto de telhado. Fervido, passou.' },
  { id: 'ferver', em: 'casa', r: 'agua', q: c => c.gas, rotulo: 'Ferver a água turva', sobre: 'Gasta gás e paciência', med: { agua: 17, luz: -3 }, conto: 'Dez minutos de fervura, meia hora esperando esfriar. A sede ensina a esperar.' },
  { id: 'descarga', em: 'casa', r: 'agua', rotulo: 'Lavar a louça numa bacia só', sobre: 'E a mesma água vai para o vaso', med: { agua: 16 }, conto: 'A água serviu três vezes. Na última, ninguém quis olhar.' },
  { id: 'pano', em: 'casa', r: 'agua', rotulo: 'Trocar o banho por pano úmido', sobre: 'Rosto, pescoço e o que der', med: { agua: 18 }, conto: 'Uma caneca por pessoa. O cabelo ficou para depois da crise.' },
  { id: 'escada', em: 'casa', r: 'comida', q: c => c.x?.forma === 'ilhado', rotulo: 'Trocar na escada', sobre: 'Cada andar tem uma coisa sobrando', med: { comida: 18, luz: 8 }, e: { feliz: 3 }, conto: 'Arroz por pilha, pilha por fralda, fralda por notícia. A escada virou feira.' },
  { id: 'despensa', em: 'casa', r: 'comida', q: c => c.x?.forma === 'agua', rotulo: 'Descer com água na cintura até a despensa', sobre: 'As latas de cima estão secas', med: { comida: 22 }, e: { saude: -2 }, conto: 'Voltou com quatro latas sem rótulo. O jantar foi surpresa.' },
  { id: 'sobras', em: 'casa', r: 'comida', rotulo: 'Comer primeiro o que estraga', sobre: 'Hoje o queijo, amanhã a lata', med: { comida: 17 }, e: { feliz: 1 }, conto: 'Café da manhã de queijo, iogurte e meio peixe. Amanhã é dia de lata.' },
  { id: 'montinhos', em: 'casa', r: 'comida', rotulo: 'Dividir a despensa em montinhos', sobre: 'Um para cada dia', med: { comida: 15 }, e: { estresse: -2 }, conto: 'O montinho de quinta foi visitado na quarta. Faltou uma bolacha, e ninguém viu nada.' },
  { id: 'pilha', em: 'casa', r: 'luz', rotulo: c => (c.celular ? 'Ligar um celular só, dez minutos por dia' : 'Uma vela por noite, num cômodo só'), sobre: 'A luz tem de durar', med: { luz: 20 }, conto: c => (c.celular ? 'Dez minutos de celular por dia, em pé, no canto da janela onde pega.' : 'A casa inteira coube num quarto, e as sombras também.') },
  { id: 'cedo', em: 'casa', r: 'luz', rotulo: 'Jantar com a luz do dia e deitar cedo', sobre: 'Como faziam os antigos', med: { luz: 17 }, e: { estresse: -2 }, conto: 'Às sete, a rua inteira estava deitada. Às quatro, a rua inteira estava acordada.' },
  { id: 'azeite', em: 'casa', r: 'luz', rotulo: 'Fazer uma lamparina de copo, óleo e barbante', sobre: 'Cheira a fritura e ilumina', med: { luz: 18, comida: -2 }, conto: 'A lamparina durou a noite toda. A sala ficou com cheiro de pastel e saudade de pastel.' },
  { id: 'espelho', em: 'casa', r: 'luz', rotulo: 'Pôr a vela na frente do espelho', sobre: 'Uma vale por duas', med: { luz: 14 }, e: { feliz: 2 }, conto: 'A sala dobrou de tamanho e de gente.' },
  { id: 'agua', em: 'calor', r: 'agua', rotulo: 'Buscar água na bica', sobre: 'Cedo, antes da fila', med: { agua: 24 }, conto: 'Às cinco da manhã, a fila já tinha apelidos.' },
  { id: 'jarra', em: 'calor', r: 'agua', rotulo: 'Deixar jarras cheias em todos os cômodos', sobre: 'Sede que se vê, se mata', med: { agua: 18 }, conto: 'Uma jarra no banheiro, uma no corredor, uma ao lado da cama. Todas esvaziaram.' },
  { id: 'manha', em: 'calor', r: 'agua', rotulo: 'Encher tudo de madrugada, quando há pressão', sobre: 'O despertador às três', med: { agua: 21 }, e: { saude: -1 }, conto: 'Às três da manhã, dava para ouvir a mesma água correndo em todas as casas da rua.' },
  { id: 'gelo', em: 'calor', r: 'folego', q: c => c.geladeira, rotulo: 'Congelar garrafas para a noite', sobre: 'Uma ao pé de cada cama', med: { agua: -5, folego: 14 }, conto: 'Cada cama tinha uma garrafa gelada no pé. De manhã, bebeu-se a garrafa.' },
  { id: 'sombra', em: 'calor', r: 'folego', rotulo: 'Fechar tudo ao meio-dia e abrir à noite', sobre: 'Lençol molhado na janela', med: { folego: 14 }, conto: 'De dia, a casa virou caverna. À noite, abriu os olhos.' },
  { id: 'fogao', em: 'calor', r: 'folego', rotulo: 'Cozinhar só antes do sol', sobre: 'O fogão também esquenta a casa', med: { folego: 13 }, conto: 'O almoço ficou pronto às cinco e meia da manhã. A cozinha passou o dia de folga.' },
  { id: 'bacia', em: 'calor', r: 'folego', rotulo: 'Pôr bacias para os pés embaixo da mesa', sobre: 'Dez minutos por hora', med: { agua: -3, folego: 14 }, conto: 'A mesa nunca foi tão disputada fora do almoço.' },
  { id: 'vedar', em: 'fumaca', r: 'ar', rotulo: 'Vedar as frestas com pano molhado', sobre: 'Porta, janela, ralo', med: { ar: 24 }, conto: 'A casa ficou com cheiro de pano, que é melhor que cheiro de fogo.' },
  { id: 'bacia', em: 'fumaca', r: 'ar', rotulo: 'Pôr bacias de água nos quartos', sobre: 'O ar seco arranha', med: { ar: 16, folego: 5 }, conto: 'De manhã, cada bacia tinha uma nata cinza. Era o que não foi para o peito.' },
  { id: 'chao', em: 'fumaca', r: 'ar', rotulo: 'Passar pano no chão em vez de varrer', sobre: 'A vassoura levanta a cinza', med: { ar: 18 }, conto: 'O pano ficou preto em um cômodo só. Faltavam os outros.' },
  { id: 'mascara', em: 'fumaca', r: 'folego', rotulo: c => (c.ano >= 2020 ? 'Achar as máscaras no fundo da gaveta' : 'Fazer máscara de pano úmido'), sobre: 'Para ir e voltar', med: { folego: 13 }, conto: c => (c.ano >= 2020 ? 'Estavam onde você jurou que nunca mais ia procurar.' : 'Todo mundo parecia assaltante de trem.') },
  { id: 'colher', em: 'fumaca', r: 'folego', rotulo: 'Fazer chá com mel para a garganta', sobre: 'Uma caneca antes de dormir', med: { folego: 14 }, conto: 'A tosse diminuiu, e o mel acabou antes da fumaça.' },
  { id: 'reuso', em: 'seca', r: 'agua', rotulo: 'A água do banho vira descarga', sobre: 'Bacia embaixo do chuveiro', med: { agua: 22 }, conto: 'A bacia tem dono e lugar. Ninguém mais chuta por acidente.' },
  { id: 'garrafa', em: 'seca', r: 'agua', q: c => c.ano >= 1960, rotulo: 'Pôr uma garrafa cheia dentro da caixa da descarga', sobre: 'Um litro a menos por vez', med: { agua: 16 }, conto: 'Um litro por descarga, vezes a casa inteira, vezes o mês. Você fez a conta e gostou.' },
  { id: 'fila', em: 'seca', r: 'agua', rotulo: 'Buscar água na fila', sobre: 'Toda semana, na mesma hora', med: { agua: 20 }, e: { saude: -1 }, conto: 'Você conhece agora o joelho, o neto e a receita de cada um da fila.' },
  { id: 'louca', em: 'seca', r: 'agua', rotulo: 'Lavar a louça uma vez por dia', sobre: 'Cada um com o seu copo', med: { agua: 17 }, conto: 'Cada copo ganhou uma marca. O seu, uma fita azul.' },
  { id: 'festa', em: 'seca', r: 'folego', rotulo: 'Proibir o assunto da água aos domingos', sobre: 'Baralho e bolo sem calda', med: { folego: 20 }, e: { feliz: 4, a: 2 }, conto: 'O bolo ficou seco. Ninguém disse a palavra.' },
  { id: 'quadro', em: 'seca', r: 'folego', rotulo: 'Pendurar um quadro com o gasto da casa', sobre: 'Um risco por balde', med: { agua: 6, folego: 14 }, conto: 'No fim do mês, o quadro tinha riscos, acusações e um desenho de peixe.' },
  { id: 'rio', em: 'seca', r: 'folego', rotulo: 'Guardar uma tarde para não resolver nada', sobre: 'Sem balde, sem conta, sem lista', med: { folego: 16 }, e: { estresse: -3 }, conto: 'Foi a melhor tarde do mês, e não aconteceu nada nela.' }
];
export const DA_VIDA71: readonly DaVida71[] = l;
export const texto71 = (c: Ctx71, t: T): string => fn(t)(c);
