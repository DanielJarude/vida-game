/**
 * VIDA 69 · UM ANO COMO OUTRA PESSOA (em teste). Você vive o ano de quem mora no seu coração: a parceria, um filho ou uma
 * filha. São três cenas, decididas por essa pessoa: como ela vê você, o que faz da própria vida e o que ainda não disse. O
 * que ela escolhe vale: muda a vida dela e a relação de vocês. O calendário não anda por isso; o ano é o mesmo, visto do
 * outro lado.
 *
 * O retrato que ela faz de você sai de dados reais (o trabalho, o cansaço, a presença, a última briga). Estado: `v.ano69`.
 */
import type { Pessoa, Vida } from '../tipos';
import { clamp, rngDe } from '../rng';
import { escrever, filhos, idade, idadePessoa, lembrarCom, parceiro } from '../nucleo';
import { flex } from '../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../plausibilidade';
import { registrarExtra38 } from '../sistemas/extras38';

export interface Ano69 { pessoa: string; t: number; feitas: { cena: string; escolha: string; texto: string }[]; fim?: boolean }
export type OpAno69 = { o: 'ano69'; acao: 'comecar'; pessoa: string } | { o: 'ano69'; acao: 'escolher'; escolha: string } | { o: 'ano69'; acao: 'voltar' };
export interface Cena69 { id: string; titulo: string; texto: string; opcoes: { id: string; rotulo: string; efeito: string }[] }

export function quemPodeSer69(v: Vida): Pessoa[] {
  if (idade(v) < 18) return [];
  const par = parceiro(v)?.p;
  // No trisal, as duas pessoas contam.
  const outra = v.trisal ? [v.pessoas[v.trisal.a], v.pessoas[v.trisal.b]] : [];
  return [...new Set([...(par ? [par] : []), ...outra, ...filhos(v).filter(f => idadePessoa(v, f) >= 10)])].filter(p => p?.vivo && !!p.nome && !!v.vinculos[p.id] && !v.vinculos[p.id].ruptura);
}

/** Como a pessoa vê você: frases tiradas do que é verdade hoje. */
export function comoVeVoce69(v: Vida, p: Pessoa): string[] {
  const vin = v.vinculos[p.id], n = v.eu.nome, out: string[] = [];
  const junto = vin.convivio.includes('casa');
  if (v.trabalho.atual && v.mente.estresse >= 60) out.push(junto ? `${n} chega do trabalho e demora para falar.` : `Quando liga, ${n} fala do trabalho antes de perguntar de mim.`);
  else if (v.trabalho.atual && junto) out.push(`${n} sai para o trabalho e deixa o café passado.`);
  if (v.mente.felicidade < 40) out.push(`${n} diz que está tudo bem, e não está.`);
  else if (v.mente.felicidade >= 70) out.push(`${n} anda leve. Dá para ouvir pela casa.`.replace('pela casa', junto ? 'pela casa' : 'na voz'));
  if (vin.confianca >= 70) out.push(`Se alguma coisa der errado, é para ${n} que eu ligo.`);
  else if (vin.confianca < 40) out.push(`Tem coisa que eu já não conto para ${n}.`);
  if (vin.tensao >= 45) out.push('A última briga ainda está no ar.');
  if (vin.proximidade < 45) out.push(`A gente se fala pouco. Nem sei se ${n} percebeu.`);
  else if (vin.proximidade >= 80) out.push(`Conheço ${n} pelo jeito de fechar a porta.`);
  if (!junto && p.municipioId !== v.moradia.municipioId) out.push('A distância pesa mais no domingo.');
  return out.slice(0, 3);
}

const adulta = (v: Vida, p: Pessoa) => idadePessoa(v, p) >= 18;

/** A cena de agora (undefined quando o ano acabou). */
export function cenaDeAgora69(v: Vida): Cena69 | undefined {
  const a = v.ano69, p = a && v.pessoas[a.pessoa];
  if (!a || a.fim || !p?.vivo || a.t !== v.t) return undefined;
  const n = v.eu.nome;
  switch (a.feitas.length) {
    case 0: return { id: 'olhar', titulo: `${n}, visto por ${p.nome}`.replace('visto', flex(v.eu.genero, 'visto', 'vista', 'viste')), texto: comoVeVoce69(v, p).join(' '), opcoes: [
      { id: 'chamar', rotulo: `Chamar ${n} para fazer algo juntos`, efeito: 'Aproxima vocês.' },
      { id: 'cobrar', rotulo: 'Dizer o que incomoda', efeito: 'Gera atrito agora e mais confiança depois.' },
      { id: 'espaco', rotulo: 'Dar espaço', efeito: `Alivia o estresse de ${n}, com um pouco menos de proximidade.` }] };
    case 1: return !adulta(v, p)
      ? { id: 'propria', titulo: `A vida de ${p.nome}`, texto: 'A tarde é sua, e ninguém está olhando.', opcoes: [
        { id: 'estudar', rotulo: 'Estudar para a prova', efeito: `${p.nome} fica mais responsável.` }, { id: 'amigos', rotulo: 'Sair com os amigos', efeito: `${p.nome} fica mais sociável.` }, { id: 'casa', rotulo: 'Ajudar em casa', efeito: 'Aproxima vocês.' }] }
      : { id: 'propria', titulo: `A vida de ${p.nome}`, texto: p.renda > 0 ? `O trabalho${p.ocupacao ? ` como ${p.ocupacao}` : ''} toma a semana. Este ano dá para mudar uma coisa.` : 'A semana anda parecida demais. Este ano dá para mudar uma coisa.', opcoes: [
        ...(p.renda > 0 ? [{ id: 'empenhar', rotulo: 'Dar mais de si no trabalho', efeito: 'A renda sobe um pouco; a saúde sente.' }, { id: 'arriscar', rotulo: 'Pedir algo melhor', efeito: 'Pode subir bem a renda, ou desgastar.' }] : []),
        { id: 'cuidar', rotulo: 'Cuidar da saúde', efeito: 'A saúde melhora.' }, { id: 'amigos', rotulo: 'Voltar a ver os amigos', efeito: `${p.nome} fica mais sociável.` }] };
    case 2: return { id: 'dizer', titulo: `O que ${p.nome} ainda não disse`, texto: v.vinculos[p.id].tensao >= 40 ? `Já é tarde, e ${n} ainda está com a luz acesa. A frase está pronta faz meses.` : `${n} está do outro lado da mesa. Seria simples dizer.`.replace('do outro lado da mesa', v.vinculos[p.id].convivio.includes('casa') ? 'do outro lado da mesa' : 'do outro lado da linha'), opcoes: [
      { id: 'dizer', rotulo: 'Dizer agora', efeito: 'A confiança cresce, e o atrito diminui.' }, { id: 'escrever', rotulo: 'Escrever um bilhete', efeito: 'Aproxima vocês e fica guardado.' }, { id: 'guardar', rotulo: 'Guardar para si', efeito: 'O atrito cresce um pouco.' }] };
    default: return undefined;
  }
}

export function dispAno69(v: Vida, op: OpAno69): Veredito {
  const a = v.ano69;
  const correndo = a && !a.fim && a.t === v.t && v.pessoas[a.pessoa]?.vivo;
  if (op.acao === 'comecar') {
    const p = quemPodeSer69(v).find(x => x.id === op.pessoa);
    if (!p) return bloqueio('requisito', 'Só com a parceria ou um filho a partir dos 10 anos.');
    if (correndo) return bloqueio('incompativel', 'Termine primeiro o ano que você começou.');
    if (a?.t === v.t) return bloqueio('incompativel', 'Um por ano: volte no ano que vem.');
    const u = v.fatos[`ano69:${p.id}`];
    return u !== undefined && v.t - u < 60 ? bloqueio('incompativel', `Você já viveu um ano como ${p.nome} há pouco. De novo, só cinco anos depois.`) : PERMITIDO;
  }
  if (!correndo) return bloqueio('incompativel', 'Nenhum ano de outra pessoa em curso.');
  return op.acao === 'voltar' || cenaDeAgora69(v)?.opcoes.some(o => o.id === op.escolha) ? PERMITIDO : bloqueio('impossivel', 'Essa escolha não está nesta cena.');
}

export function fazerAno69(v: Vida, op: OpAno69): string {
  if (op.acao === 'comecar') {
    v.ano69 = { pessoa: op.pessoa, t: v.t, feitas: [] };
    v.fatos[`ano69:${op.pessoa}`] = v.t;
    return `Por um ano, você é ${v.pessoas[op.pessoa].nome}.`;
  }
  const a = v.ano69!, p = v.pessoas[a.pessoa], vin = v.vinculos[a.pessoa], n = v.eu.nome;
  if (op.acao === 'voltar') { a.fim = true; return `Você voltou a ser ${n}.`; }
  const cena = cenaDeAgora69(v)!;
  const mais = (k: 'proximidade' | 'confianca' | 'tensao', x: number) => { vin[k] = clamp(vin[k] + x); };
  const ele = flex(p.genero, 'ele', 'ela', 'elu');
  let texto = '';
  switch (`${cena.id}:${op.escolha}`) {
    case 'olhar:chamar': mais('proximidade', 6); texto = `${n} aceitou na hora, e ${p.nome} ficou pensando por que não chamou antes.`; break;
    case 'olhar:cobrar': mais('tensao', 5); mais('confianca', 6); texto = `${n} ouviu calado. No dia seguinte, tentou fazer diferente.`.replace('calado', flex(v.eu.genero, 'calado', 'calada', 'calade')); break;
    case 'olhar:espaco': mais('proximidade', -2); v.mente.estresse = clamp(v.mente.estresse - 6); texto = `${n} não percebeu o cuidado, mas dormiu melhor.`; break;
    case 'propria:estudar': p.temperamento.responsabilidade = clamp(p.temperamento.responsabilidade + 0.08, -1, 1); texto = `A prova foi boa. ${p.nome} deixou a nota em cima da mesa, como quem não quer nada.`; break;
    case 'propria:amigos': p.temperamento.extroversao = clamp(p.temperamento.extroversao + 0.08, -1, 1); texto = `${p.nome} voltou tarde e rindo sozinh${flex(p.genero, 'o', 'a', 'e')}.`; break;
    case 'propria:casa': mais('proximidade', 5); texto = `A louça apareceu lavada. ${n} só descobriu quem foi à noite.`; break;
    case 'propria:empenhar': p.renda = Math.round(p.renda * 1.06); p.saude = clamp(p.saude - 3); texto = `O aumento veio, pequeno. O cansaço, nem tanto.`; break;
    case 'propria:arriscar': if (rngDe(v.id, 'ano69', p.id, v.t).chance(0.5)) { p.renda = Math.round(p.renda * 1.15); texto = `${p.nome} pediu, e deram. ${ele.charAt(0).toUpperCase() + ele.slice(1)} contou primeiro para ${n}.`; } else { p.saude = clamp(p.saude - 4); texto = `Disseram não. ${p.nome} passou a semana em silêncio.`; } break;
    case 'propria:cuidar': p.saude = clamp(p.saude + 6); texto = `Exames em dia e uma caminhada por dia. O corpo agradeceu.`; break;
    case 'dizer:dizer': mais('confianca', 9); mais('tensao', -8); texto = `Não saiu bonito, mas saiu. ${n} ficou ali até o fim.`; break;
    case 'dizer:escrever': mais('proximidade', 5); mais('confianca', 4); texto = `O bilhete ficou onde ${n} ia achar.`; break;
    default: mais('tensao', 4); texto = `Ficou para outro dia. Mais uma vez.`;
  }
  a.feitas.push({ cena: cena.titulo, escolha: cena.opcoes.find(o => o.id === op.escolha)!.rotulo, texto });
  if (a.feitas.length >= 3) {
    a.fim = true;
    if (op.escolha !== 'guardar') lembrarCom(v, p.id, op.escolha === 'dizer' ? `${p.nome} disse o que guardava havia tempo.` : `${p.nome} deixou um bilhete que você guardou.`, 'apoio', 2, v.t, 'ela');
    escrever(v, { texto: `Você viu um ano da sua vida pelos olhos de ${p.nome}.`, relevancia: 'biografia', tema: 'familia', tom: 'bom', escolha: true, pessoas: [p.id] });
  }
  return texto;
}
registrarExtra38(['ano69'], dispAno69 as never, fazerAno69 as never);
