/** Cenários montados à mão para os testes (FIX #4): adulto, parceria, filhos, netos, pais. */

import { nova, viverAte } from './ajuda';
import { idade } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { criarRng } from '../rng';
import { garantirVida } from '../sistemas/filhos';
import { calcularHeranca } from '../sistemas/partilha';
import type { Genero, Imovel, Parentesco, Pessoa, Vida, Vinculo } from '../tipos';

/** Uma vida adulta, sem romance nem trabalho, morando por conta própria. */
export function adulto(i: number, o: { semente?: number; genero?: Genero; municipioId?: string; /** Nascer numa época. */ ano?: number } = {}): Vida {
  let s = o.semente ?? 11;
  const municipioId = o.municipioId ?? 'recife-pe', era = o.ano ? { ano: o.ano, era: true } : {};
  let v = viverAte(nova({ semente: s, genero: o.genero ?? 'feminino', municipioId, ...era }), i);
  while (v.morte) v = viverAte(nova({ semente: ++s, genero: o.genero ?? 'feminino', municipioId, ...era }), i);
  v.momento = null;
  v.caminhos.pendente = undefined;
  for (const vin of Object.values(v.vinculos)) if (vin.romance) vin.romance = undefined;
  if (v.moradia.tipo === 'pais' || v.moradia.tipo === 'parente') {
    v.moradia = { tipo: 'aluguel', municipioId: v.moradia.municipioId, modeloId: 'apto_2q', aluguel: 1500, padrao: 3, tInicio: v.t };
    for (const vin of Object.values(v.vinculos)) vin.convivio = vin.convivio.filter(c => c !== 'casa');
  }
  return v;
}

export function pessoaNova(v: Vida, idadeP: number, genero: Genero = 'masculino', extra: Partial<Pessoa> = {}): Pessoa {
  const p = criarPessoa(v, criarRng(v.seq + 7), { idade: idadeP, genero, municipioId: v.moradia.municipioId });
  Object.assign(p, extra);
  return p;
}

export function comParceiro(v: Vida, o: { idade?: number; estagio?: 'namoro' | 'morando_junto' | 'casamento'; anos?: number; genero?: Genero } = {}): { p: Pessoa; vin: Vinculo } {
  const p = pessoaNova(v, o.idade ?? idade(v), o.genero ?? 'masculino', { atracao: 'mulheres', querFilhos: 'sim' });
  const vin = vincular(v, p, { origem: 'romance', proximidade: 80, convivio: o.estagio && o.estagio !== 'namoro' ? ['casa'] : ['casa'] });
  const anos = o.anos ?? 5;
  vin.tInicio = v.t - anos * 12;
  vin.romance = { estagio: o.estagio ?? 'casamento', tEstagio: v.t - anos * 12, tInicio: v.t - anos * 12, envolvimento: 80, planoFilhos: 'evitando' };
  if ((o.estagio ?? 'casamento') === 'casamento') vin.historia.push({ t: v.t - (anos - 1) * 12, texto: 'Casaram-se.', tipo: 'casamento', peso: 3 });
  return { p, vin };
}

export function comFilho(v: Vida, i: number, o: { casa?: boolean; outroId?: string; genero?: Genero } = {}): { p: Pessoa; vin: Vinculo } {
  const p = pessoaNova(v, i, o.genero ?? 'masculino', { sobrenome: v.eu.sobrenome, genitores: ['eu', ...(o.outroId ? [o.outroId] : [])] });
  const vin = vincular(v, p, { parentesco: 'filho', origem: 'familia', proximidade: 70, convivio: o.casa ?? i < 18 ? ['casa'] : [] });
  vin.tInicio = p.tNasc;
  if (i >= 4 && i < 18) p.ocupacao = i >= 6 ? 'estudante' : 'na pré-escola';
  garantirVida(p);
  return { p, vin };
}

/** Um parente do jogador com o laço dado (pai, mãe, irmão), sem genitores explícitos. */
export function comParente(v: Vida, parentesco: Parentesco, i: number, genero: Genero = 'masculino', proximidade = 60): { p: Pessoa; vin: Vinculo } {
  const p = pessoaNova(v, i, genero);
  const vin = vincular(v, p, { parentesco, origem: 'familia', proximidade });
  return { p, vin };
}

/** Um neto: filho de um filho do jogador (e, opcionalmente, do genro/nora). */
export function comNeto(v: Vida, filho: Pessoa, i: number, outroId?: string): { p: Pessoa; vin: Vinculo } {
  const p = pessoaNova(v, i, 'feminino', { genitores: [filho.id, ...(outroId ? [outroId] : [])] });
  const vin = vincular(v, p, { parentesco: 'neto', origem: 'familia', proximidade: 55 });
  garantirVida(p);
  return { p, vin };
}

/** Tira todos os pais do jogador (para cenários sem avós). */
export function semPais(v: Vida): void {
  for (const vin of Object.values(v.vinculos)) if (vin.parentesco === 'mae' || vin.parentesco === 'pai') { const p = v.pessoas[vin.pessoaId]; if (p) p.vivo = false; }
}

/* REWORK 12.05 — o caso real que motivou o hotfix, como fixture (não é o save do jogador). */

/** Sem ninguém da família: pais, irmãos, filhos de antes e parcerias saem do mundo da vida (mortos ou apagados). */
export function sozinho(v: Vida): void {
  semPais(v);
  for (const p of Object.values(v.pessoas)) if (p.genitores?.includes('eu')) { delete v.pessoas[p.id]; delete v.vinculos[p.id]; }
  for (const [id, vin] of Object.entries(v.vinculos)) {
    if (vin.parentesco === 'filho' || vin.parentesco === 'neto' || vin.parentesco === 'enteado') { delete v.vinculos[id]; delete v.pessoas[id]; continue; }
    if (vin.parentesco === 'irmao' || vin.parentesco === 'meio_irmao' || vin.parentesco === 'avo' || vin.romance) { if (v.pessoas[id]) v.pessoas[id].vivo = false; }
  }
  for (const p of Object.values(v.pessoas)) if (p.parceiroId) p.parceiroId = undefined;
}

/** René, 52, em Sydney, que adotou Frankie: ela tem 15 e morava com ele. Ninguém mais da família vive. */
export function reneEFrankie(): { v: Vida; frankie: string } {
  const v = adulto(52, { semente: 31, genero: 'masculino', municipioId: 'au:sydney' });
  v.eu.nome = 'René';
  sozinho(v);
  // VIDA 12.9: a vida-base pode ter se mudado de cidade até os 52; o cenário é "em Sydney".
  v.moradia.municipioId = 'au:sydney';
  const { p: f } = comFilho(v, 15, { casa: true, genero: 'feminino' });
  f.nome = 'Frankie';
  v.fatos[`adotado_${f.id}`] = v.t - 9 * 12;
  v.vinculos[f.id].tInicio = v.t - 9 * 12;
  v.vinculos[f.id].historia.push({ t: v.t - 9 * 12, texto: 'Chegou em casa pela adoção.', tipo: 'casa', peso: 3 });
  v.financas.dividas = [];
  v.financas.negativado = false;
  v.financas.conta = 40000;
  const casa: Imovel = { id: 'icasa', tipo: 'imovel', modeloId: 'apto_2q', nome: 'apartamento de dois quartos', valor: 600000, tCompra: v.t - 100, municipioId: v.moradia.municipioId, estado: 70, dono: 'eu' };
  v.financas.bens = [casa];
  v.moradia = { tipo: 'propria', municipioId: v.moradia.municipioId, imovelId: 'icasa', modeloId: 'apto_2q', aluguel: 0, padrao: 3, tInicio: v.t - 100 };
  // Na tela do legado, o apartamento ficou para Frankie (sem isso, a partilha vende o imóvel no inventário).
  v.morte = { t: v.t, causa: 'infarto', heranca: calcularHeranca(v), decisoes: { bens: { icasa: f.id } } };
  return { v, frankie: f.id };
}
