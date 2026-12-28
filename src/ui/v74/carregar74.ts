/** VIDA 74: o conteúdo de cada tipo de empresa é um arquivo à parte, buscado só quando a tela daquela empresa abre. */
import { useEffect, useState } from 'react';
import { eco74 } from '../../motor/v74/empresa/registro74';
import { acompanhar } from '../util/sobDemanda';

const ARQUIVOS = import.meta.glob('../../motor/v74/empresa/dados/*.ts') as Record<string, () => Promise<unknown>>;
const buscar = (nome: string) => ARQUIVOS[`../../motor/v74/empresa/dados/${nome}.ts`]?.() ?? Promise.resolve();
export const carregarEco74 = (tipo: string): Promise<unknown> => Promise.all([buscar('comum'), buscar(tipo)]);
export function useEco74(tipo: string): boolean {
  const [, setN] = useState(0), pronto = !!eco74(tipo);
  useEffect(() => { if (pronto) return undefined; let vivo = true; void acompanhar(carregarEco74(tipo)).then(() => { if (vivo) setN(n => n + 1); }); return () => { vivo = false; }; }, [tipo, pronto]);
  return pronto;
}
