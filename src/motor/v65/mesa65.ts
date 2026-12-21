/**
 * VIDA 65 · A MESA DO ATLETA COM MAIS ASSUNTOS. A mesa (`v42/mesa42`) tinha 21 assuntos de esporte e, com seis anos de
 * espera entre repetições, uma carreira de quinze anos via os mesmos dez. Aqui entram mais vinte: a torcida (a faixa, a
 * caravana, o ídolo antigo, o cântico, o centenário, o torcedor de sempre), o vestiário, o técnico, o corpo, a família, a
 * vida fora de campo. Todos passam pela memória única (`v53/vistos53`): o que as últimas vidas viram pesa muito menos.
 */
import { clamp } from '../rng';
import { economiaLocal } from '../dados/lugares';
import { idade } from '../nucleo';
import { pagar } from '../sistemas/dinheiro';
import { somarAoNome } from '../sistemas/notoriedade';
import { lesaoAtiva } from '../sistemas/lesoes';
import { MODELOS42, type Ctx, type Modelo42, type Resposta42 } from '../v42/mesa42';
import { mudar, vivos42 } from '../v42/comum42';

const op = (id: string, rotulo: string, efeito: string, fazer: Resposta42['fazer']): Resposta42 => ({ id, rotulo, efeito, fazer });
const escala = (c: Ctx, base: number) => Math.round(base * economiaLocal(c.v.moradia.municipioId).custo / 100) * 100;
const R = (n: number) => n.toLocaleString('pt-BR');
const din = (c: Ctx, n: number) => { if (n >= 0) c.v.financas.conta += n; else pagar(c.v, -n); return n; };
const tor = (c: Ctx, d: number) => { if (c.esp) c.esp.torcida = mudar(c.esp.torcida, d); };
const mor = (c: Ctx, d: number) => { if (c.esp) c.esp.moral = mudar(c.esp.moral, d); };
const conf = (c: Ctx, d: number) => { if (c.esp) c.esp.confianca = mudar(c.esp.confianca, d); };
const grupo = (c: Ctx, d: number, re?: RegExp) => { for (const p of vivos42(c.esp?.grupo ?? [])) if (!re || re.test(p.papel)) p.relacao = mudar(p.relacao, d); };
const estresse = (c: Ctx, d: number) => { c.v.mente.estresse = clamp(c.v.mente.estresse + d); };
const felic = (c: Ctx, d: number) => { c.v.mente.felicidade = clamp(c.v.mente.felicidade + d); };
const coletivo = (c: Ctx) => c.fam === 'coletivo';
const clube = (c: Ctx) => c.esp?.clube ?? 'o clube';
const tem = (c: Ctx) => !!c.esp;

const NOVOS: Modelo42[] = [
  {
    id: 'c65_faixa_polemica', area: 'esporte', quando: c => tem(c) && coletivo(c) && (c.esp?.torcida ?? 0) >= 40,
    montar: c => ({
      titulo: 'A faixa que passou do ponto', texto: `Uma parte da torcida do ${clube(c)} abriu uma faixa ofendendo um adversário, em seu nome: "o time do ${c.v.eu.nome ?? 'craque'} não perdoa". A liga abriu um processo.`,
      opcoes: [
        op('condenar', 'Condenar a faixa em público', 'Honra o jogo; parte da torcida torce o nariz.', c => { tor(c, -4); somarAoNome(c.v, 'esporte', 1.2); return 'Você disse que o seu nome não é desculpa para ofensa. A organizada ficou em silêncio por duas semanas.'; }),
        op('silencio', 'Não se meter', 'Nada muda agora.', c => { tor(c, 1); mor(c, -1); return 'Você deixou o clube resolver. O caso morreu na liga com uma multa.'; }),
        op('defender', 'Dizer que foi só provocação de arquibancada', 'A torcida ama; a imprensa não perdoa.', c => { tor(c, 5); somarAoNome(c.v, 'esporte', -1); return 'A frase virou manchete. A organizada agradeceu com um coro.'; })
      ]
    })
  },
  {
    id: 'c65_caravana', area: 'esporte', quando: c => tem(c) && coletivo(c),
    montar: c => ({
      titulo: 'A caravana para o jogo fora', texto: `Duzentos torcedores do ${clube(c)} vão de ônibus a um jogo a oito horas de estrada, e pediram para você mandar uma mensagem de apoio antes da viagem.`,
      opcoes: [
        op('video', 'Gravar um vídeo no ônibus, com eles', 'Cola de verdade na torcida.', (c, _d, r) => { tor(c, r.int(5, 8)); felic(c, 2); return 'Você foi até o estacionamento e gravou com eles. O ônibus saiu cantando o seu nome.'; }),
        op('mensagem', 'Mandar um áudio curto', 'Ajuda pouco, custa pouco.', c => { tor(c, 2); return 'O áudio tocou no alto-falante do ônibus no meio da estrada.'; }),
        op('pagar', 'Pagar o combustível da caravana', 'Gesto grande, conta pequena.', c => { const n = din(c, -escala(c, 1800)); tor(c, 7); return `Você pagou o diesel (${R(-n)}). A caravana levou uma faixa com o seu nome.`; })
      ]
    })
  },
  {
    id: 'c65_idolo_antigo', area: 'esporte', quando: c => tem(c) && coletivo(c) && idade(c.v) <= 34, espera: 9,
    montar: c => ({
      titulo: 'O ídolo de antigamente', texto: `Um ex-jogador que a torcida do ${clube(c)} canta até hoje foi ao treino e pediu para conversar com você: "me falaram de você. Quero saber se você entende o que é vestir essa camisa."`,
      opcoes: [
        op('ouvir', 'Sentar e ouvir as histórias', 'Raiz, respeito e uma lição.', c => { tor(c, 6); conf(c, 3); return 'Ele contou três horas de histórias. No jogo seguinte você sentiu o peso da camisa de outro jeito.'; }),
        op('pedir', 'Pedir conselhos de carreira', 'Experiência de quem já passou.', c => { conf(c, 5); mor(c, 2); return 'Ele deu três conselhos práticos e um recado: "descanse mais do que pensa".'; }),
        op('curto', 'Cumprimentar rápido e voltar ao treino', 'Sem estrago, sem ganho.', c => { tor(c, -1); return 'Foi cordial e curto. Ele entendeu — e contou aos amigos.'; })
      ]
    })
  },
  {
    id: 'c65_cantico_rival', area: 'esporte', quando: c => tem(c) && coletivo(c) && (c.esp?.torcida ?? 0) >= 55,
    montar: () => ({
      titulo: 'O cântico contra o rival', texto: `A arquibancada inventou uma música contra o maior rival, e o refrão leva o seu nome. Dizem que a rival vai responder do mesmo jeito.`,
      opcoes: [
        op('rir', 'Entrar na brincadeira, sem ofender', 'Leve, divertido, arriscado.', (c, _d, r) => { tor(c, 4); somarAoNome(c.v, 'esporte', r.chance(0.3) ? -0.5 : 0.8); return 'Você sorriu e cantou o refrão sem a parte pesada. A resposta da rival veio e foi pior.'; }),
        op('pedir', 'Pedir que tirem o nome', 'Evita problema; esfria a torcida.', c => { tor(c, -2); return 'Você pediu, com educação. A música mudou de letra e perdeu a graça.'; }),
        op('ignorar', 'Ignorar', 'Nada, por ora.', c => { tor(c, 1); return 'Você fez de conta que não ouviu. O cântico ficou.'; })
      ]
    })
  },
  {
    id: 'c65_centenario', area: 'esporte', quando: c => tem(c) && coletivo(c), espera: 12, unica: true,
    montar: c => ({
      titulo: 'O centenário do clube', texto: `O ${clube(c)} faz cem anos neste ano, e a diretoria quer o elenco todo numa festa de gala e num jogo comemorativo com os veteranos.`,
      opcoes: [
        op('festa', 'Ir à festa e entrar em campo com os veteranos', 'A noite que vira história.', c => { tor(c, 8); mor(c, 3); felic(c, 3); return 'Você entrou de mãos dadas com um ídolo de 70 anos. A foto ficou na parede do museu.'; }),
        op('so_jogo', 'Só o jogo, sem a festa de gala', 'Equilibrado.', c => { tor(c, 3); return 'Você jogou e foi embora. A festa teve a sua cadeira vazia.'; }),
        op('pular', 'Pedir dispensa por cansaço', 'Pode pesar no clima.', c => { tor(c, -3); mor(c, -2); return 'A dispensa saiu, e o comentário no clube também.'; })
      ]
    })
  },
  {
    id: 'c65_torcedor_de_sempre', area: 'esporte', quando: c => tem(c) && coletivo(c) && (c.esp?.torcida ?? 0) >= 45, espera: 9,
    montar: c => ({
      titulo: 'O senhor da cadeira cativa', texto: `Um torcedor de oitenta anos, que não perde um jogo do ${clube(c)} desde antes de você nascer, deixou um bilhete na portaria do CT: "queria só apertar a sua mão".`,
      opcoes: [
        op('encontro', 'Marcar um encontro depois do treino', 'Poucos minutos, muita lembrança.', c => { tor(c, 6); felic(c, 3); return 'Ele chorou ao apertar sua mão e trouxe uma foto de 1958. O vídeo correu a cidade.'; }),
        op('camisa', 'Mandar uma camisa autografada', 'Um gesto simples.', c => { tor(c, 3); return 'Ele pendurou a camisa na sala, ao lado da bandeira.'; }),
        op('sem_tempo', 'Agradecer por escrito e seguir a rotina', 'Cordial e frio.', c => { tor(c, 0); return 'O bilhete de resposta foi educado. Ele guardou, sem rancor.'; })
      ]
    })
  },
  {
    id: 'c65_hospital_crianca', area: 'esporte', quando: c => tem(c) && c.nivel >= 2, espera: 8,
    montar: () => ({
      titulo: 'Uma visita ao hospital', texto: 'Uma menina internada há semanas pediu para conhecer você. A assessoria do hospital escreveu duas vezes.',
      opcoes: [
        op('ir', 'Ir no dia de folga, sem câmera', 'Um dia que fica.', c => { tor(c, 4); felic(c, 4); estresse(c, -3); return 'Você ficou uma hora, jogou cartas e prometeu ingressos. Não houve foto — só um desenho no armário, mais tarde.'; }),
        op('ir_midia', 'Ir com a imprensa', 'Chega a mais gente, e a história se mistura.', c => { tor(c, 6); somarAoNome(c.v, 'esporte', 1); return 'A visita virou matéria. Parte da torcida desconfiou do show, parte chorou.'; }),
        op('ingressos', 'Mandar camisa e ingressos e não ir', 'Menos entrega.', c => { tor(c, 1); return 'A menina agradeceu num vídeo. Você ficou com a pergunta de como seria ter ido.'; })
      ]
    })
  },
  {
    id: 'c65_briga_vestiario', area: 'esporte', quando: c => tem(c) && coletivo(c) && vivos42(c.esp?.grupo ?? []).length >= 2,
    montar: () => ({
      titulo: 'A discussão no vestiário', texto: 'Dois companheiros trocaram empurrões depois de um treino ruim. Um deles olhou para você, esperando que escolhesse um lado.',
      opcoes: [
        op('separar', 'Separar e pôr os dois para conversar', 'Autoridade silenciosa.', c => { grupo(c, 4); mor(c, 3); return 'Você sentou os dois num banco. Falaram mais alto do que queriam — e saíram se cumprimentando.'; }),
        op('lado', 'Defender o que tem razão, na frente de todos', 'Justo, e custa um amigo.', c => { grupo(c, -3); conf(c, 3); return 'Você disse o que achava. O outro nunca mais te passou a bola com vontade.'; }),
        op('tecnico', 'Chamar o técnico', 'Evita problema; não constrói liderança.', c => { grupo(c, -1); return 'O técnico resolveu rápido e deixou a fama de dedo-duro para você.'; })
      ]
    })
  },
  {
    id: 'c65_tecnico_demitido', area: 'esporte', quando: c => tem(c) && coletivo(c), espera: 8,
    montar: c => ({
      titulo: 'O técnico caiu', texto: `Depois de quatro jogos sem vitória, o ${clube(c)} demitiu o técnico, com quem você tinha boa relação. A diretoria já apresentou o substituto.`,
      opcoes: [
        op('lealdade', 'Defender o ex-técnico em entrevista', 'Lealdade tem preço.', c => { conf(c, -2); grupo(c, 3, /técnico/); return 'Sua defesa foi elogiada pelo elenco e anotada pelo novo técnico, com cara fechada.'; }),
        op('adaptar', 'Se apresentar ao novo e pedir o plano', 'Prático e bem-visto.', c => { conf(c, 4); return 'O novo técnico gostou do jeito: te escalou na mesma semana.'; }),
        op('reclamar', 'Reclamar nos bastidores', 'Alivia; contamina.', c => { mor(c, -3); grupo(c, -3, /técnico/); return 'A reclamação vazou. Você foi chamado para uma conversa sem testemunhas.'; })
      ]
    })
  },
  {
    id: 'c65_proposta_do_rival', area: 'esporte', quando: c => tem(c) && coletivo(c) && c.nivel >= 3, espera: 10,
    montar: c => ({
      titulo: 'A proposta que veio do rival', texto: `O maior rival do ${clube(c)} sondou o seu empresário: salário melhor, mas a torcida de casa iria entender como traição.`,
      opcoes: [
        op('recusar', 'Recusar de vez, em público', 'A torcida agradece.', c => { tor(c, 9); return 'Você disse que sua camisa tem dono. A arquibancada cantou o seu nome por quinze minutos.'; }),
        op('ouvir', 'Ouvir, sem prometer', 'Poder de barganha — e risco de vazamento.', (c, _d, r) => { const vaza = r.chance(0.5); tor(c, vaza ? -9 : 0); const n = din(c, vaza ? 0 : escala(c, 7000)); return vaza ? 'A conversa vazou. A torcida cobrou explicações e você ouviu vaias no jogo seguinte.' : `A conversa rendeu um reajuste do clube atual (${R(n)}).`; }),
        op('aceitar', 'Aceitar, de olho no futuro', 'Dinheiro e ruptura.', c => { tor(c, -22); mor(c, -4); din(c, escala(c, 14000)); return 'Você assinou com o rival. A torcida queimou camisas na porta do CT.'; })
      ]
    })
  },
  {
    id: 'c65_volta_precoce', area: 'esporte', quando: c => tem(c) && !!lesaoAtiva(c.v), espera: 7,
    montar: () => ({
      titulo: 'Voltar antes da hora', texto: 'O jogo é decisivo, o time está desfalcado e o médico diz que mais duas semanas seriam o ideal. O técnico não pediu nada. O elenco olhou para você.',
      opcoes: [
        op('esperar', 'Esperar a liberação completa', 'O corpo agradece.', c => { conf(c, 1); estresse(c, -2); return 'Você assistiu ao jogo de longe. O time perdeu, e a torcida entendeu.'; }),
        op('jogar', 'Jogar no limite, com infiltração', 'Herói — ou lesão pior.', (c, _d, r) => { if (r.chance(0.35)) { c.v.corpo.saude = clamp(c.v.corpo.saude - 6); estresse(c, 4); return 'A lesão voltou no segundo tempo. Você saiu de maca.'; } tor(c, 7); mor(c, 4); return 'Você jogou no sacrifício e o time venceu. A torcida desceu para o gramado.'; }),
        op('parcial', 'Entrar só nos últimos vinte minutos', 'Um meio-termo.', c => { tor(c, 2); return 'Você entrou no fim, sem arriscar. Ajudou pouco e ninguém reclamou.'; })
      ]
    })
  },
  {
    id: 'c65_familia_pede', area: 'esporte', quando: c => tem(c) && c.nivel >= 3, espera: 8,
    montar: () => ({
      titulo: 'A família quer ajuda', texto: `Um primo e um tio, de bairros diferentes, pediram dinheiro no mesmo mês — um para abrir um negócio, outro para quitar uma dívida que ninguém conhece direito.`,
      opcoes: [
        op('negocio', 'Investir no negócio do primo', 'Pode virar sociedade ou virar mágoa.', (c, _d, r) => { const n = din(c, -escala(c, 3500)); if (r.chance(0.45)) { din(c, Math.round(-n * 1.6)); return `O negócio deu certo e devolveu mais do que você pôs (${R(-n)} investidos).`; } return `O negócio fechou em seis meses. Os ${R(-n)} se foram.`; }),
        op('divida', 'Pagar a dívida do tio, com uma condição', 'Resolve um aperto; cria um precedente.', c => { din(c, -escala(c, 2500)); felic(c, 1); return 'Você pagou, e o tio prometeu não pedir de novo. Prometeu.'; }),
        op('planejar', 'Contratar um planejador financeiro e responder com um plano', 'Dói no começo, protege depois.', c => { din(c, -escala(c, 600)); estresse(c, -2); return 'Você ofereceu apoio com limite e orientação. Os dois reclamaram. Um aceitou.'; })
      ]
    })
  },
  {
    id: 'c65_foto_vazada', area: 'esporte', quando: c => tem(c) && c.nivel >= 2 && c.ano >= 2005, espera: 9,
    montar: () => ({
      titulo: 'A foto que não era para sair', texto: 'Uma foto sua numa festa, tirada por um desconhecido, circulou em grupos e perfis de fofoca. Não é crime. É péssimo para a imagem.',
      opcoes: [
        op('assumir', 'Assumir e rir de si mesmo', 'Desarma — com sorte.', (c, _d, r) => { const bom = r.chance(0.6); tor(c, bom ? 3 : -3); somarAoNome(c.v, 'esporte', bom ? 0.8 : -0.5); return bom ? 'Você postou uma foto dos bastidores com legenda leve. Virou meme simpático.' : 'A piada não colou e virou assunto por mais três dias.'; }),
        op('juridico', 'Mandar o jurídico agir', 'Aumenta o barulho, resolve devagar.', c => { din(c, -escala(c, 900)); tor(c, -1); return 'As postagens caíram em uma semana. Outras surgiram.'; }),
        op('sumir', 'Sumir das redes por um tempo', 'A pressão baixa.', c => { estresse(c, -4); tor(c, 0); return 'Você saiu do ar por vinte dias. Voltou, e ninguém lembrou.'; })
      ]
    })
  },
  {
    id: 'c65_escolinha', area: 'esporte', quando: c => tem(c) && c.nivel >= 3 && idade(c.v) >= 26, espera: 12, unica: true,
    montar: () => ({
      titulo: 'Uma escolinha com o seu nome', texto: 'Um empresário do bairro onde você cresceu propõe abrir uma escolinha de base com a sua marca. Você entra com o nome e uma parte do investimento.',
      opcoes: [
        op('topar', 'Entrar como sócio', 'Um legado — e uma conta.', c => { const n = din(c, -escala(c, 5000)); somarAoNome(c.v, 'esporte', 1.5); felic(c, 3); return `A escolinha abriu em março, com 80 crianças. Você entrou com ${R(-n)}.`; }),
        op('nome', 'Só emprestar o nome, sem dinheiro', 'Menos risco, menos controle.', c => { somarAoNome(c.v, 'esporte', 0.6); return 'O nome ficou no muro. A gestão não é sua. O empresário ficou satisfeito.'; }),
        op('recusar', 'Agradecer e recusar', 'Sem dor de cabeça.', c => { felic(c, -1); return 'O empresário seguiu sem você.'; })
      ]
    })
  },
  {
    id: 'c65_mentor_jovem', area: 'esporte', quando: c => tem(c) && idade(c.v) >= 30 && c.fam !== 'esports', espera: 8,
    montar: () => ({
      titulo: 'O garoto que copia você', texto: 'Um jovem de 17 anos do sub-20 imita os seus gestos, o cabelo, a forma de bater o pênalti. Pediu um conselho depois do treino.',
      opcoes: [
        op('mentor', 'Virar mentor do garoto', 'Investimento de tempo.', c => { grupo(c, 4); felic(c, 3); conf(c, 2); return 'Você passou a chegar mais cedo para treinar com ele. Em seis meses, o garoto subiu.'; }),
        op('dica', 'Dar uma dica só e seguir', 'Leve.', c => { grupo(c, 1); return 'Você ensinou um detalhe do chute. O garoto agradeceu como se fosse um segredo de estado.'; }),
        op('distancia', 'Manter distância: concorrência é concorrência', 'Defende a posição.', c => { grupo(c, -2); conf(c, 1); return 'Você respondeu com um sorriso e nada mais. O garoto aprendeu sozinho.'; })
      ]
    })
  },
  {
    id: 'c65_selecao_corte', area: 'esporte', quando: c => tem(c) && c.nivel >= 4 && c.fam !== 'esports' && idade(c.v) <= 36, espera: 10,
    montar: () => ({
      titulo: 'A lista da seleção', texto: 'O técnico da seleção chamou você para uma conversa antes de fechar a lista. Disse que o seu nome está na corda bamba.',
      opcoes: [
        op('treinar', 'Treinar dobrado até a convocação', 'Esforço e risco de lesão.', (c, _d, r) => { conf(c, 3); estresse(c, 4); if (r.chance(0.2)) c.v.corpo.saude = clamp(c.v.corpo.saude - 4); return 'Você forçou um mês inteiro. O técnico percebeu — e o corpo também.'; }),
        op('pedir', 'Pedir feedback franco ao técnico', 'Humilde e útil.', c => { conf(c, 4); return 'Ele listou três pontos. Você corrigiu dois e voltou ao radar.'; }),
        op('resignar', 'Aceitar o que vier', 'Menos peso, menos pista.', c => { estresse(c, -2); return 'Você disse que aceitaria qualquer decisão. A lista saiu sem o seu nome.'; })
      ]
    })
  },
  {
    id: 'c65_doping', area: 'esporte', quando: c => tem(c) && c.fam !== 'esports', espera: 10,
    montar: () => ({
      titulo: 'O suplemento do companheiro', texto: 'Um colega do elenco te ofereceu "um suplemento que muda tudo" — sem rótulo claro. Disse que todo mundo toma.',
      opcoes: [
        op('recusar', 'Recusar e conferir com o médico do clube', 'Seguro.', c => { grupo(c, -1); return 'O médico confirmou: substância proibida. O colega parou de falar com você por um mês.'; }),
        op('denunciar', 'Denunciar ao clube', 'Íntegro, e pesado.', c => { grupo(c, -5); somarAoNome(c.v, 'esporte', 0.6); return 'A denúncia levou a um teste surpresa e a uma suspensão. O vestiário ficou frio com você.'; }),
        op('ignorar', 'Fingir que não ouviu', 'Evita conflito; cria dúvida.', c => { estresse(c, 3); return 'Você não disse nada. Por semanas, ficou desconfiado de cada vitória do colega.'; })
      ]
    })
  },
  {
    id: 'c65_estudar', area: 'esporte', quando: c => tem(c) && idade(c.v) >= 20 && idade(c.v) <= 34 && c.v.educacao.escolaridade !== 'superior', espera: 10, unica: true,
    montar: () => ({
      titulo: 'A faculdade que ficou para depois', texto: 'Num dia de folga, você passou na frente de uma universidade e pensou no que fará quando a carreira acabar — e ela acaba antes do que se imagina.',
      opcoes: [
        op('matricular', 'Se matricular num curso noturno', 'Cansaço agora, segurança depois.', c => { estresse(c, 3); conf(c, 2); return 'Você fez a matrícula e entrou na sala de aula de capuz, para ninguém reconhecer. Funcionou uma semana.'; }),
        op('ead', 'Fazer um curso a distância, no ritmo possível', 'Flexível.', c => { din(c, -escala(c, 400)); return 'Você começou um curso a distância no celular, durante as viagens.'; }),
        op('depois', 'Deixar para a aposentadoria', 'Adia o problema.', c => { felic(c, 0); return 'Você anotou "estudar" na lista de promessas do ano. De novo.'; })
      ]
    })
  },
  {
    id: 'c65_rede_cancelar', area: 'esporte', quando: c => tem(c) && c.ano >= 2012 && c.nivel >= 2, espera: 8,
    montar: () => ({
      titulo: 'Um post antigo', texto: 'Alguém desenterrou um post de uma década atrás em que você fazia uma piada hoje considerada ofensiva. O assunto subiu aos trending topics.',
      opcoes: [
        op('desculpas', 'Pedir desculpas, com nome e sobrenome', 'Honestidade desarma.', (c, _d, r) => { const ok = r.chance(0.7); tor(c, ok ? 2 : -4); return ok ? 'O pedido foi lido como sincero. O assunto morreu em dois dias.' : 'Disseram que foi tarde demais. A página do clube desativou comentários.'; }),
        op('contexto', 'Explicar o contexto', 'Racional; arriscado.', c => { tor(c, -3); return 'A explicação foi cortada e usada contra você. Mais um dia de crise.'; }),
        op('silencio', 'Aguardar em silêncio', 'O clube cuida da imagem.', c => { tor(c, -1); estresse(c, 2); return 'O clube soltou uma nota curta. O assunto esfriou com a próxima partida.'; })
      ]
    })
  },
  {
    id: 'c65_trabalho_voluntario', area: 'esporte', quando: c => tem(c) && c.nivel >= 2, espera: 9,
    montar: () => ({
      titulo: 'A quadra do bairro', texto: `A quadra onde você jogava na infância está caindo aos pedaços. Os moradores fizeram uma vaquinha e um morador pediu para você aparecer na inauguração da reforma.`,
      opcoes: [
        op('pagar', 'Pagar a reforma inteira', 'Um legado.', c => { const n = din(c, -escala(c, 4000)); tor(c, 4); somarAoNome(c.v, 'esporte', 0.8); felic(c, 4); return `Você bancou a reforma (${R(-n)}). A quadra ganhou o seu nome numa placa pequena.`; }),
        op('ajudar', 'Ajudar com uma parte e ir à inauguração', 'Equilíbrio.', c => { din(c, -escala(c, 1200)); felic(c, 3); tor(c, 2); return 'Você levou tinta e bola. A inauguração teve bolo e um jogo de criança contra veterano.'; }),
        op('ir', 'Só ir à inauguração', 'Presença, sem dinheiro.', c => { tor(c, 1); return 'Você apareceu, tirou fotos e foi embora com o carro cheio de abraços.'; })
      ]
    })
  },
  {
    id: 'c65_pressao_titulo', area: 'esporte', quando: c => tem(c) && coletivo(c) && c.nivel >= 3, espera: 8,
    montar: c => ({
      titulo: 'A final que o clube espera há anos', texto: `O ${clube(c)} chegou a uma final depois de uma década de espera. A cidade inteira vive disso, e a pressão pesa mais nos que sabem que a final pode não se repetir.`,
      opcoes: [
        op('rotina', 'Manter a rotina, sem mudar nada', 'Calma.', c => { conf(c, 3); estresse(c, -2); return 'Você dormiu bem, comeu o que sempre come e chegou sem frio na barriga.'; }),
        op('familia', 'Passar a véspera com a família', 'Perspectiva.', c => { felic(c, 3); estresse(c, -3); return 'Você jantou em casa, viu desenho com seu filho e dormiu cedo.'; }),
        op('discurso', 'Falar ao elenco na véspera', 'Liderança — e pressão.', (c, _d, r) => { const ok = r.chance(0.7); mor(c, ok ? 5 : -2); grupo(c, ok ? 3 : -1); return ok ? 'Você disse poucas palavras. O vestiário saiu de lá de queixo erguido.' : 'O discurso saiu longo demais. O elenco se dispersou com o tom errado.'; })
      ]
    })
  }
];

for (const m of NOVOS) if (!MODELOS42.some(x => x.id === m.id)) MODELOS42.push(m);
export const MODELOS_NOVOS65 = NOVOS;

