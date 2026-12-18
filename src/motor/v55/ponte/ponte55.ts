/**
 * VIDA 55 · sugestão 15 (item 101) — DO NEGÓCIO PRÓPRIO À EMPRESA. O negócio aberto em Caminhos e as empresas do
 * Patrimônio eram dois mundos: nove anos de lucro num, "nenhuma empresa ainda" no outro. Agora o negócio aparece em
 * Minhas empresas, e o que tem ramo equivalente pode virar empresa: o que ele vale entra como capital, a pessoa completa
 * o que falta, e o nome, a história e quem toca continuam.
 */
import type { TipoEmpresa, Vida } from '../../tipos';
import { escrever } from '../../nucleo';
import { anoDe } from '../../tempo';
import { dinheiro } from '../../texto';
import { bloqueio, PERMITIDO, type Veredito } from '../../plausibilidade';
import { registrarExtra38 } from '../../sistemas/extras38';
import { lancar } from '../../sistemas/extrato';
import { negocioAberto, valorDoNegocio } from '../../sistemas/negocio';
import { abrirEmpresa, empresasAtivas, planoDeAbertura } from '../../sistemas/empresas';
import { encerrarEmprego } from '../../sistemas/trabalho';
import { marcar } from '../../sistemas/marcas';

const VIRA: Record<string, TipoEmpresa> = {
  lanchonete: 'restaurante', comercio: 'loja', loja_online: 'loja', estudio: 'estudio', consultorio_psicologia: 'clinica', consultorio_odonto: 'clinica', clinica_fisio: 'clinica',
  // VIDA 57: os ramos novos que têm empresa equivalente no patrimônio.
  padaria: 'restaurante', bar: 'restaurante', mercado: 'loja', farmacia: 'loja', pet_shop: 'loja', revenda_veiculos: 'loja'
};
export type OpPonte55 = { o: 'ponte55'; acao: 'virar_empresa' };

/** A conta da passagem: o que o negócio vale (com o caixa), o que a empresa pede e o que sai do bolso. */
export function contaDaPonte55(v: Vida): { tipo: TipoEmpresa; vale: number; pede: number; falta: number; motivo?: string } | undefined {
  const n = negocioAberto(v);
  const tipo = n && VIRA[n.tipo];
  if (!n || !tipo) return undefined;
  const p = planoDeAbertura(v, tipo, false);
  const vale = valorDoNegocio(v, n) + Math.max(0, n.caixa ?? 0);
  return { tipo, vale, pede: p.capital, falta: Math.max(0, p.capital - vale), ...(p.motivo ? { motivo: p.motivo } : {}) };
}

export function dispPonte55(v: Vida): Veredito {
  const n = negocioAberto(v), c = contaDaPonte55(v);
  if (!n) return bloqueio('requisito', 'Não há negócio aberto.');
  if (!c) return bloqueio('requisito', 'Este ramo cresce como negócio próprio: não há empresa equivalente.');
  if (n.socioId) return bloqueio('requisito', 'Há um sócio: primeiro, comprar a parte dele.');
  if (v.t - n.tInicio < 24 || n.estado !== 'firme') return bloqueio('requisito', 'O negócio precisa de dois anos de casa e de estar firme.');
  if (c.motivo) return bloqueio('requisito', c.motivo);
  if (v.financas.conta < c.falta) return bloqueio('requisito', `Faltam ${dinheiro(c.falta)} para completar o capital da empresa.`);
  return PERMITIDO;
}

export function fazerPonte55(v: Vida): string {
  const n = negocioAberto(v)!, c = contaDaPonte55(v)!;
  for (const f of n.equipe ?? []) {
    const vin = v.vinculos[f.pessoaId];
    if (vin) { vin.ambiente = undefined; vin.convivio = vin.convivio.filter(x => x !== 'trabalho'); }
  }
  n.equipe = []; n.caixa = 0; n.estado = 'fechado'; n.tFim = v.t;
  if (v.trabalho.atual?.ocupacaoId === n.ocupacaoId) encerrarEmprego(v, 'o negócio virou empresa');
  const contaAntes = v.financas.conta;
  abrirEmpresa(v, c.tipo, false);
  const e = empresasAtivas(v)[empresasAtivas(v).length - 1];
  const provisorio = e.nome;
  // O capital: o negócio paga a parte dele, e só a diferença sai da conta; o que sobra fica no caixa da empresa.
  v.financas.conta = contaAntes - c.falta;
  if (c.falta) lancar(v, `Capital posto em ${n.nome}`, 'despesa', -c.falta);
  e.caixa += Math.max(0, c.vale - c.pede);
  e.nome = n.nome;
  e.reputacao = Math.max(e.reputacao, Math.round(n.reputacao ?? 40));
  if (e.estado === 'abrindo') e.estado = 'operando';
  e.gestao = { quem: 'propria', tInicio: v.t };
  e.historia = [{ t: v.t, texto: `Nasceu do negócio próprio, aberto em ${anoDe(n.tInicio)}.` }];
  const texto = `${n.nome.charAt(0).toUpperCase()}${n.nome.slice(1)} deixou de ser um negócio de uma pessoa só e virou empresa.`;
  // `abrirEmpresa` escreveu a abertura com o nome provisório: a frase certa é esta.
  const ult = v.biografia[v.biografia.length - 1];
  if (ult?.texto.includes(provisorio)) ult.texto = texto;
  else escrever(v, { texto, relevancia: 'marco', tema: 'trabalho', tom: 'bom', escolha: true });
  marcar(v, 'conquista', texto, 3);
  return `${texto} Quem toca é você; o painel dela está em Patrimônio, Minhas empresas.`;
}

registrarExtra38(['ponte55'], dispPonte55 as never, fazerPonte55 as never);
