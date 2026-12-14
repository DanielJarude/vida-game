/**
 * VIDA 53 · Fase 6 — A PORTA DO CINEMA. Modelo: Escada (a entrada na carreira).
 *
 * O diretor de cinema não se candidata num anúncio: alguém chama. O ator com estrada (cinco trabalhos ou um nome), o
 * produtor audiovisual e o fotógrafo com portfólio recebem um dia o convite para dirigir um curta — a porta de entrada
 * de `v53/arte/obra53` (o curta, o assistente de direção, o primeiro longa…). Também o escritor com livros: o
 * produtor quer o autor dirigindo a adaptação.
 */
import type { Conteudo, Ctx } from './base';
import { idade } from '../nucleo';
import { ocupacao, ocupacaoOuNula } from '../dados/ocupacoes';
import { contratar } from '../sistemas/trabalho';
import { nomePor } from '../sistemas/notoriedade';
import { anoDe } from '../tempo';
import { cidadeDoCarnaval53, escolaDoBairro53 } from '../v53/carnaval/tiposCarnaval53';

const oc = (c: Ctx) => c.v.trabalho.atual?.ocupacaoId;
const trabalhosDeCena = (c: Ctx) => (c.v.caminhos.curriculo ?? []).filter(x => ['serie', 'novela', 'filme', 'curta', 'teatro'].includes(x.tipo)).length;
const livros = (c: Ctx) => (c.v.obra53?.perfil === 'escrita' ? c.v.obra53.feitos.filter(f => f.resultado !== 'fracasso').length : 0);

function quemPodeDirigir(c: Ctx): 'ator' | 'imagem' | 'escrita' | undefined {
  const o = oc(c);
  if (!o || o === 'diretor_cinema' || idade(c.v) < 20 || idade(c.v) > 62) return undefined;
  const tr = ocupacaoOuNula(o)?.trilha;
  if (tr === 'cena' && (trabalhosDeCena(c) >= 5 || nomePor(c.v, 'arte') >= 35)) return 'ator';
  if ((o === 'produtor_audiovisual' || o === 'fotografo') && (c.v.obra53?.oc === o ? c.v.obra53.feitos.length : 0) >= 3) return 'imagem';
  if (o === 'escritor' && livros(c) >= 2) return 'escrita';
  return undefined;
}

const PORTA: Conteudo = {
  id: 'cinema53_convite', tipo: 'decisao', idade: [20, 62], tema: 'trabalho', repetir: 8, peso: 1.2,
  quando: c => !!quemPodeDirigir(c),
  titulo: 'O convite para dirigir',
  texto: c => {
    const q = quemPodeDirigir(c);
    return q === 'ator' ? 'No fim de uma filmagem, o produtor puxou você de lado: "você vê o set inteiro, não só a sua cena. Já pensou em dirigir? Tenho um curta sem diretor."'
      : q === 'escrita' ? 'Uma produtora quer adaptar o seu livro para o cinema — e quer que você mesmo dirija. "Ninguém conhece essa história como você."'
      : 'Um amigo roteirista viu o seu portfólio: "o seu olho é de cinema. Dirige o meu curta? Não tem dinheiro, mas tem história."';
  },
  opcoes: [
    { id: 'aceitar', texto: c => (c.v.eu.genero === 'feminino' ? 'Aceitar e virar diretora de cinema' : 'Aceitar e virar diretor de cinema'), comportamento: { coragem: 1 },
      consequencia: () => 'Você deixa o trabalho de agora: começa pelo curta, ganha pouco, e cada filme é uma escada (assistente de direção, o primeiro longa, o diretor estabelecido).',
      resolver: c => ({ texto: 'Você disse sim. Na semana seguinte, estava num set com uma claquete na mão e ninguém dizendo o que fazer — porque agora quem diz é você.', memoria: 'Aceitou o convite para dirigir o primeiro filme.', relevancia: 'marco', efeito: () => { contratar(c.v, c.r, ocupacao('diretor_cinema'), 'convite'); } }) },
    { id: 'recusar', texto: 'Agradecer e seguir no que faz',
      consequencia: () => 'Nada muda. O convite pode voltar daqui a uns anos.',
      resolver: () => ({ texto: 'Você agradeceu. Disse que, por enquanto, o seu lugar é onde está.', memoria: null }) }
  ]
};

/**
 * VIDA 53 · Fase 7.2 — A ESCOLA DO BAIRRO (Rio e São Paulo): o convite para sair na ala; daí em diante, o ciclo do
 * carnaval mora em `v53/carnaval`.
 */
const ESCOLA: Conteudo = {
  id: 'carnaval53_convite', tipo: 'decisao', idade: [12, 75], tema: 'lazer', repetir: 6, peso: 1.5,
  quando: c => !!cidadeDoCarnaval53(c.v.moradia.municipioId) && anoDe(c.v.t) >= 1935 && (!c.v.carnaval53 || c.v.carnaval53.saiu !== undefined),
  titulo: 'A escola do bairro',
  texto: c => `A vizinha costura fantasia na sala desde setembro. "Sai com a gente na ${escolaDoBairro53(c.v.id, c.v.moradia.municipioId)}? Tem lugar na ala — e a quadra é logo ali."`,
  opcoes: [
    { id: 'entrar', texto: 'Entrar na escola e sair na ala', comportamento: { coragem: 1 },
      consequencia: () => 'Todo ano: o enredo, a disputa de samba, o barracão, os ensaios, o desfile e a apuração. E, com o tempo, os cargos (a bateria, o casal de bandeira, o samba, a presidência).',
      resolver: c => ({ texto: 'Na primeira sexta na quadra, você já sabia o refrão. Na segunda, tinha apelido.', memoria: 'Entrou para a escola de samba do bairro.', relevancia: 'biografia', efeito: () => {
        const cidade = cidadeDoCarnaval53(c.v.moradia.municipioId)!;
        const a = anoDe(c.v.t);
        c.v.carnaval53 = { escola: escolaDoBairro53(c.v.id, c.v.moradia.municipioId), cidade, grupo: c.r.int(0, 2), cargo: 'componente', desde: a, historico: [], tentativas: {}, livro: [{ ano: a, texto: 'Entrou para a escola.' }] };
      } }) },
    { id: 'ver', texto: 'Ver o desfile da arquibancada (ou pela TV)', resolver: () => ({ texto: 'Você assistiu. Na hora da bateria, arrepiou do mesmo jeito.', memoria: null }) }
  ]
};

export const ACONTECIMENTOS_53_ARTES: Conteudo[] = [PORTA, ESCOLA];
