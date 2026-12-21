/**
 * VIDA 65 · MAIS A FAZER COM O BICHO. A ficha do animal só oferecia veterinário, cuidador e entregar. Agora há o dia a
 * dia: passear, brincar, ensinar um truque, banho e tosa, vacina, castrar, microchip, uma foto para a rede, o parque
 * com um amigo e o hotel para a viagem. Cada ação tem espera própria (nada de passear dez vezes no mesmo mês), custo
 * em salários mínimos quando custa, e um efeito que aparece: vínculo, humor, saúde do bicho, a rede.
 *
 * O que cabe depende da espécie (peixe não passeia; gato não vai ao parque de coleira).
 */
import type { Especie, Pessoa, Vida } from '../tipos';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { escrever, idade, vinculosVivos } from '../nucleo';
import { clamp } from '../rng';
import { rodizio53 } from '../v53/vistos53';
import { pagar } from '../sistemas/dinheiro';
import { infoPet } from '../sistemas/pets';
import { paisDaVida } from '../mundo/vida';
import { salarioMinimoDoPais } from '../mundo/economia';
/** Quantos salários mínimos do país (igual a `sm44`, sem puxar o pacote da v44 para dentro das ações). */
const sm44 = (v: Vida, n: number) => Math.round(salarioMinimoDoPais(paisDaVida(v)) * n);

export type OpPet65 = 'passear' | 'brincar' | 'truque' | 'banho' | 'vacina' | 'castrar' | 'microchip' | 'foto' | 'parque' | 'hotel';

interface Def65 { rotulo: string; sobre: string; espera: number; custo?: number; quem: (e: Especie | undefined) => boolean; unica?: boolean }

const CAO = (e?: Especie) => e === 'cachorro';
const GATO = (e?: Especie) => e === 'gato';
const PELUDO = (e?: Especie) => ['cachorro', 'gato', 'coelho', 'porquinho', 'hamster', 'chinchila'].includes(e ?? '');
const AVE = (e?: Especie) => ['calopsita', 'periquito', 'canario', 'papagaio'].includes(e ?? '');
const DOMESTICO = (e?: Especie) => CAO(e) || GATO(e);
const QUALQUER = (e?: Especie) => !!e && !['peixe', 'betta'].includes(e);

export const DEFS_PET65: Record<OpPet65, Def65> = {
  passear: { rotulo: 'Passear com ele', sobre: 'De graça: faz bem ao bicho, a você e ao vínculo.', espera: 1, quem: CAO },
  brincar: { rotulo: 'Brincar um tempo', sobre: 'Bolinha, corda, laser: o que o bicho mais gosta.', espera: 1, quem: e => QUALQUER(e) },
  truque: { rotulo: 'Ensinar um truque novo', sobre: 'Dá trabalho e deixa o bicho mais confiante.', espera: 6, quem: e => CAO(e) || AVE(e) || e === 'coelho' },
  banho: { rotulo: 'Levar para o banho e a tosa', sobre: 'Limpeza, unha e pelo: um custo pequeno.', espera: 3, custo: 0.35, quem: e => PELUDO(e) },
  vacina: { rotulo: 'Vacinar e vermifugar', sobre: 'Reduz o risco de doença no ano.', espera: 12, custo: 0.5, quem: DOMESTICO },
  castrar: { rotulo: 'Castrar', sobre: 'Evita ninhadas e alguns problemas de saúde; é uma vez só.', espera: 999, custo: 1.2, quem: DOMESTICO, unica: true },
  microchip: { rotulo: 'Colocar microchip', sobre: 'Identifica o bicho se ele se perder: o contato é o seu.', espera: 999, custo: 0.3, quem: DOMESTICO, unica: true },
  foto: { rotulo: 'Tirar uma foto para a rede', sobre: 'O bicho faz mais sucesso do que você.', espera: 2, quem: e => QUALQUER(e) },
  parque: { rotulo: 'Levar ao parque com um amigo', sobre: 'Une o bicho, a amizade e um domingo.', espera: 3, quem: CAO },
  hotel: { rotulo: 'Deixar no hotelzinho do bicho para viajar', sobre: 'Cuidado profissional enquanto você está fora.', espera: 4, custo: 0.8, quem: DOMESTICO }
};

const chave = (op: OpPet65, petId: string) => `pet65:${op}:${petId}`;

export function opsDoPet65(p: Pessoa): OpPet65[] {
  return (Object.keys(DEFS_PET65) as OpPet65[]).filter(o => DEFS_PET65[o].quem(p.especie));
}

export function dispPet65(v: Vida, petId: string, op: OpPet65): Veredito {
  const p = v.pessoas[petId];
  const d = DEFS_PET65[op];
  if (!p || !p.especie || !p.vivo || !d) return bloqueio('impossivel', 'Esse bicho não está aqui.');
  const info = infoPet(v, p);
  if (info.fugiu !== undefined || info.instituicao) return bloqueio('impossivel', 'Ele não está com você.');
  if (info.tutor !== 'eu') return bloqueio('incompativel', 'Quem cuida dele é a família.');
  if (!d.quem(p.especie)) return bloqueio('incompativel', 'Isso não serve para esse tipo de bicho.');
  if (idade(v) < 8) return bloqueio('incompativel', 'Isso é com os adultos da casa.');
  if (info.doenca && ['passear', 'parque', 'truque'].includes(op)) return bloqueio('incompativel', 'Está doente: antes, o veterinário.');
  const ult = v.fatos[chave(op, petId)];
  if (d.unica && ult !== undefined) return bloqueio('incompativel', op === 'castrar' ? 'Já foi castrado.' : 'Já tem microchip.');
  if (ult !== undefined && v.t - ult < d.espera) return bloqueio('incompativel', d.espera <= 1 ? 'Já fez isso este mês.' : `Só daqui a alguns meses (feito há ${v.t - ult}).`);
  const custo = d.custo ? sm44(v, d.custo) : 0;
  if (custo && v.financas.conta < custo) return bloqueio('requisito', 'Sem dinheiro para isso agora.');
  if (op === 'parque' && !amigos(v).length) return bloqueio('requisito', 'Falta um amigo para ir junto.');
  return PERMITIDO;
}

const amigos = (v: Vida) => vinculosVivos(v).filter(x => !x.p.especie && ['amigo', 'melhor_amigo'].includes(x.vin.parentesco ?? '') && x.vin.proximidade >= 35);

export function fazerPet65(v: Vida, petId: string, op: OpPet65): string {
  const p = v.pessoas[petId];
  const d = DEFS_PET65[op];
  const vin = v.vinculos[petId];
  const info = infoPet(v, p);
  v.fatos[chave(op, petId)] = v.t;
  const custo = d.custo ? sm44(v, d.custo) : 0;
  if (custo) pagar(v, custo);
  const sobe = (n: number) => { if (vin) vin.proximidade = clamp(vin.proximidade + n, 0, 100); };
  const feliz = (n: number) => { v.mente.felicidade = clamp(v.mente.felicidade + n); };
  const calma = (n: number) => { v.mente.estresse = clamp(v.mente.estresse - n); };
  const nome = p.nome;
  const ele = p.genero === 'feminino' ? 'ela' : 'ele';
  switch (op) {
    case 'passear': {
      sobe(4); feliz(2); calma(3); v.corpo.saude = clamp(v.corpo.saude + 1);
      return rodizio53(v, 'pet65_passear', [
        `Uma volta no quarteirão com ${nome}: ${ele} cheirou cada poste e puxou a coleira em todo cachorro novo.`,
        `${nome} esperou na porta a tarde inteira. Quando você pegou a guia, a casa tremeu de alegria.`,
        `Você passeou com ${nome} no fim do dia. Pelo caminho, duas pessoas pararam para fazer festa nele.`,
        `Um passeio sem pressa. ${nome} voltou cansad${p.genero === 'feminino' ? 'a' : 'o'} e dormiu nos seus pés.`
      ]);
    }
    case 'brincar': {
      sobe(3); feliz(2); calma(2);
      const gato = p.especie === 'gato', ave = AVE(p.especie);
      return rodizio53(v, `pet65_brincar_${gato ? 'g' : ave ? 'a' : 'o'}`, gato ? [
        `Você arrastou um barbante pelo corredor e ${nome} caçou até cansar.`,
        `${nome} descobriu uma caixa de papelão e decidiu que era dele.`.replace('dele', p.genero === 'feminino' ? 'dela' : 'dele')
      ] : ave ? [
        `${nome} aprendeu a pousar no seu ombro e a assobiar parte de uma música.`,
        `Você deixou a gaiola aberta com a janela fechada, e ${nome} deu três voltas pela sala.`
      ] : [
        `Meia hora de bolinha: ${nome} trouxe de volta nas duas primeiras vezes, depois decidiu que o jogo era outro.`,
        `Uma brincadeira de cabo de guerra, e quem ganhou foi ${nome}.`
      ]);
    }
    case 'truque': {
      sobe(4); feliz(2);
      info.jeito = info.jeito.includes('esperto') ? info.jeito : `${info.jeito}, esperto`;
      return rodizio53(v, 'pet65_truque', [
        `Depois de quatro dias de petisco, ${nome} aprendeu a dar a pata. Você fez um vídeo.`,
        `${nome} aprendeu a esperar o prato até você dizer "pode". Foi uma vitória dos dois.`,
        `Um truque novo: ${nome} aprendeu a rolar. E exigiu o petisco antes de repetir.`
      ]);
    }
    case 'banho':
      sobe(1); feliz(1); v.corpo.saude = clamp(v.corpo.saude + 0);
      return `${nome} voltou do banho e tosa cheiroso e ofendido. Pagou ${(custo).toLocaleString('pt-BR')} e foi dormir no sofá.`;
    case 'vacina':
      info.tVeterinario = v.t;
      return `${nome} tomou as vacinas e o vermífugo. O veterinário avisou: "ano que vem, de novo". O risco de doença do ano caiu.`;
    case 'castrar':
      sobe(1);
      return `${nome} foi castrad${p.genero === 'feminino' ? 'a' : 'o'}. Voltou ao fim do dia, de cone no pescoço, com cara de quem vai cobrar isso por semanas.`;
    case 'microchip':
      return `${nome} ganhou um microchip, do tamanho de um grão de arroz. Se alguém o encontrar um dia, o contato no registro é o seu.`;
    case 'foto': {
      const bom = (idade(v) + (p.nome?.length ?? 0)) % 3 !== 0;
      feliz(1);
      if (bom) escrever(v, { texto: `Uma foto de ${nome} deitado ao sol rendeu mais curtidas do que qualquer foto sua.`, relevancia: 'cotidiano', tema: 'familia' });
      return bom ? `Você tirou uma foto de ${nome} ao sol e postou. Rendeu mais curtidas do que qualquer selfie sua.` : `${nome} se recusou a ficar parad${p.genero === 'feminino' ? 'a' : 'o'}. A melhor foto foi a do borrão.`;
    }
    case 'parque': {
      const a = amigos(v)[0];
      sobe(3); feliz(3); calma(2);
      if (a) a.vin.proximidade = clamp(a.vin.proximidade + 4, 0, 100);
      return `Um domingo no parque com ${a ? a.p.nome : 'um amigo'}: os bichos correram, vocês conversaram. ${nome} voltou exausto${p.genero === 'feminino' ? 'a' : ''} e feliz.`;
    }
    case 'hotel':
      v.mente.estresse = clamp(v.mente.estresse - 1);
      return `${nome} ficou no hotelzinho do bicho enquanto você viajava. Mandaram uma foto por dia, e você relaxou mais.`;
  }
}

/** O quanto a vacina e o microchip pesam no risco do ano (lido por `processarPets`). */
export const vacinadoEmDia65 = (v: Vida, petId: string): boolean => { const u = v.fatos[chave('vacina', petId)]; return u !== undefined && v.t - u < 14; };
export const temMicrochip65 = (v: Vida, petId: string): boolean => v.fatos[chave('microchip', petId)] !== undefined;
