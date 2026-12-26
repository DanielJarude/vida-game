/** Uma vida separada, com filhos em comum: a base dos testes e das fotos das duas casas. */
import type { Genero, Pessoa, Vida } from '../tipos';
import { adulto, comFilho, comParceiro, sozinho } from './cenarios';

export interface O { idade?: number; eu?: Genero; ex?: Genero; filhos?: [number, Genero, boolean][]; ocup?: string; renda?: number; cidadeEx?: string; semente?: number; quem?: 'jogador' | 'ela'; traicao?: boolean; anos?: number; municipioId?: string; ano?: number }
export function separados(o: O = {}): { v: Vida; ex: Pessoa; fs: Pessoa[] } {
  const v = structuredClone(adulto(o.idade ?? 38, { semente: o.semente ?? 11, genero: o.eu ?? 'feminino', municipioId: o.municipioId, ano: o.ano }));
  sozinho(v);
  v.justica = undefined; v.financas.conta = 60000; v.financas.dividas = []; v.casas71 = undefined;
  const { p: ex, vin } = comParceiro(v, { genero: o.ex ?? 'masculino', anos: 12 });
  ex.nome = 'Rafael'; if (ex.genero === 'feminino') ex.nome = 'Júlia';
  ex.renda = o.renda ?? 5000; ex.ocupacaoId = o.ocup ?? 'analista_adm'; ex.temperamento = { extroversao: 0, afabilidade: 0.2, responsabilidade: 0.3, abertura: 0, estabilidade: 0.2 };
  vin.romance = { ...vin.romance!, estagio: 'ex', fim: 'divorcio', tEstagio: v.t - (o.anos ?? 0) * 12, porque: { quem: o.quem ?? 'jogador', ...(o.traicao ? { motivo: 'traicao' as const } : {}) } };
  vin.convivio = []; vin.proximidade = 50; vin.confianca = 50; vin.tensao = 40;
  if (o.cidadeEx) ex.municipioId = o.cidadeEx;
  const fs = (o.filhos ?? [[10, 'masculino', true], [5, 'feminino', true]]).map(([i, g, casa], k) => { const f = comFilho(v, i, { outroId: ex.id, casa, genero: g }).p; f.nome = ['Caio', 'Lia', 'Davi', 'Nina'][k]; if (!casa) f.municipioId = ex.municipioId; return f; });
  return { v, ex, fs };
}
