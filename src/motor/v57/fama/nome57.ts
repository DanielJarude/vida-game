/**
 * VIDA 57 · fase 10: UMA LEITURA SÓ DO NOME. O jogo tinha sete camadas de fama escritas em versões diferentes (a
 * notoriedade, a ficha da fama, o reconhecimento, o reconhecimento local, a agenda, o meio dos famosos, o alcance do
 * nome). Elas continuam como FONTE; esta função é a leitura única, em quatro camadas (o bairro, a cidade, o país, o
 * mundo), com a origem, a imagem e o que falta, em número, para subir à próxima.
 */
import type { FonteDoNome, Vida } from '../../tipos';
import { imagemPublica, origemDoNome, porOrigem, type PalavraImagem } from '../../sistemas/notoriedade';
import { alcanceDoNome53 } from '../../v53/fama/alcance53';

export type Camada57 = 'ninguem' | 'bairro' | 'cidade' | 'pais' | 'mundo';
export const CAMADAS57: readonly Camada57[] = ['ninguem', 'bairro', 'cidade', 'pais', 'mundo'];
export const NOME_CAMADA57: Record<Camada57, string> = { ninguem: 'ninguém conhece', bairro: 'conhecido no bairro', cidade: 'conhecido na cidade', pais: 'conhecido no país', mundo: 'conhecido no mundo' };
/** O reconhecimento (0 a 100) que cada camada pede. */
export const PEDE_CAMADA57: Record<Camada57, number> = { ninguem: 0, bairro: 10, cidade: 28, pais: 50, mundo: 70 };

export interface FaltaDoNome57 { o: string; tem?: number; precisa?: number; como?: string }
export interface Nome57 {
  camada: Camada57;
  /** 0 (ninguém) a 4 (o mundo). */
  indice: number;
  valor: number;
  origem?: FonteDoNome;
  /** "pelo futebol", "pela música"... */
  por: string;
  imagem?: PalavraImagem;
  /** A próxima camada e o que falta para chegar a ela (ausente no topo). */
  proxima?: { camada: Camada57; faltas: FaltaDoNome57[] };
}

export function nome57(v: Vida): Nome57 {
  const valor = Math.round(v.notoriedade?.valor ?? 0);
  const alc = alcanceDoNome53(v).alcance;
  const camada: Camada57 = valor >= PEDE_CAMADA57.mundo && alc === 'mundial' ? 'mundo' : valor >= PEDE_CAMADA57.pais && alc !== 'local' ? 'pais' : valor >= PEDE_CAMADA57.cidade ? 'cidade' : valor >= PEDE_CAMADA57.bairro ? 'bairro' : 'ninguem';
  const indice = CAMADAS57.indexOf(camada);
  const origem = origemDoNome(v);
  const im = imagemPublica(v);
  const out: Nome57 = { camada, indice, valor, ...(origem ? { origem } : {}), por: origem ? porOrigem(v, origem) : '', ...(im ? { imagem: im.palavra } : {}) };
  if (camada !== 'mundo') {
    const prox = CAMADAS57[indice + 1];
    const faltas: FaltaDoNome57[] = [];
    if (valor < PEDE_CAMADA57[prox]) faltas.push({ o: 'Reconhecimento', tem: valor, precisa: PEDE_CAMADA57[prox], como: 'sobe com o que a carreira entrega (a temporada, a obra, o mandato) e com o que você faz com o nome (a entrevista, a campanha)' });
    if (prox === 'pais' && alc === 'local') faltas.push({ o: 'Sair do alcance local', como: 'a elite do esporte, a convocação, a obra que roda o país ou o cargo de fora da cidade' });
    if (prox === 'mundo' && alc !== 'mundial') faltas.push({ o: 'Um feito de alcance mundial', tem: 0, precisa: 1, como: 'a Copa do Mundo, a medalha olímpica, o título ou o prêmio mundial' });
    out.proxima = { camada: prox, faltas };
  }
  return out;
}

/** A falta em palavras ("Reconhecimento: 41 de 50"). */
export const faltaDoNomeEmPalavras57 = (f: FaltaDoNome57) => (f.tem !== undefined ? `${f.o}: ${f.tem} de ${f.precisa}` : f.o);
/** A camada em palavras, para toda tela ("conhecido no país pelo futebol"). */
export function nomeEmPalavras57(v: Vida): string {
  const n = nome57(v);
  return n.camada === 'ninguem' ? 'Ninguém conhece fora de quem convive' : `${NOME_CAMADA57[n.camada].charAt(0).toUpperCase()}${NOME_CAMADA57[n.camada].slice(1)}${n.por ? ` ${n.por}` : ''}`;
}
