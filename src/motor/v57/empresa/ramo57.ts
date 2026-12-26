/**
 * VIDA 57 · fase 5: o porte e o ramo de uma empresa, para a mesa do dono deixar de tratar o MEI e a montadora como a
 * mesma coisa. O porte sai da escada que já existia (`degrauAtual43`, pelo faturamento); o ramo sai do tipo do negócio
 * ou da empresa. Só leitura: nada aqui muda a vida.
 */
import type { Vida } from '../../tipos';
import { degrauAtual43, type Alvo43 } from '../../v43/empresa/empresa43';

/** As três faixas de porte da mesa: pequena (por conta própria e microempresa), média (pequeno porte e média) e grande (S.A.). */
export type Faixa57 = 'p' | 'm' | 'g';
export const NOME_FAIXA57: Record<Faixa57, string> = { p: 'pequena', m: 'média', g: 'grande' };
export const faixa57 = (v: Vida, a: Alvo43): Faixa57 => { const d = degrauAtual43(v, a); return d <= 1 ? 'p' : d <= 3 ? 'm' : 'g'; };

export type Familia57 = 'comida' | 'loja' | 'transporte' | 'saude' | 'servico' | 'oficina' | 'obra' | 'online' | 'industria' | 'hospedagem' | 'veiculos' | 'combustivel' | 'campo' | 'cultura' | 'financa';
export const NOME_FAMILIA57: Record<Familia57, string> = {
  comida: 'comida e bebida', loja: 'comércio', transporte: 'transporte', saude: 'saúde', servico: 'serviços', oficina: 'oficina', obra: 'construção', online: 'venda on-line',
  industria: 'indústria', hospedagem: 'hospedagem e viagens', veiculos: 'veículos', combustivel: 'combustível', campo: 'campo', cultura: 'cultura e lazer', financa: 'finanças'
};

const POR_TIPO: Record<string, Familia57> = {
  // os negócios de dono (`dados/negocios`)
  salao: 'servico', oficina: 'oficina', lanchonete: 'comida', comercio: 'loja', loja_online: 'online', empreiteira: 'obra', marcenaria: 'oficina', estudio: 'servico', produtora: 'cultura',
  consultoria_ti: 'servico', escritorio_contabil: 'servico', consultorio_psicologia: 'saude', consultorio_odonto: 'saude', escritorio_advocacia: 'servico', clinica_fisio: 'saude', clinica_vet: 'saude',
  // VIDA 57: os doze ramos novos (`dados57/ramos57`)
  transportadora: 'transporte', empresa_onibus: 'transporte', padaria: 'comida', mercado: 'loja', farmacia: 'loja', posto: 'combustivel', bar: 'comida', pet_shop: 'loja', autoescola: 'servico',
  agencia_viagens: 'hospedagem', revenda_veiculos: 'veiculos', confeccao: 'industria',
  // as empresas de público (`dados/empresas`)
  restaurante: 'comida', clinica: 'saude', academia: 'servico', hotel: 'hospedagem', loja: 'loja', museu: 'cultura', zoologico: 'cultura', parque: 'cultura', agroindustria: 'campo', laticinio: 'campo',
  // os ramos grandes (`dados/empresas129`)
  tecnologia: 'online', construtora: 'obra', industria: 'industria', montadora: 'veiculos', banco: 'financa', aerea: 'transporte', aeroespacial: 'industria', semicondutores: 'industria', energia: 'combustivel', infraestrutura: 'obra'
};

/** O tipo cru (o id do catálogo de onde a empresa veio). */
export const tipoCru57 = (a: Alvo43): string => String(a.n?.tipo ?? a.e?.tipo ?? '');

export const familia57 = (a: Alvo43): Familia57 => POR_TIPO[tipoCru57(a)] ?? 'servico';

/** Quanta gente trabalha na empresa (o negócio de dono tem a equipe com nome; a empresa do patrimônio, o número). */
export const equipe57 = (a: Alvo43): number => (a.n ? a.n.equipe?.length ?? 0 : Number(a.e?.equipe ?? 0));
