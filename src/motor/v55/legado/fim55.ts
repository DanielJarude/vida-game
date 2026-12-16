/** VIDA 55 · como a pessoa estava no fim (só a tela final lê). */
import type { Vida } from '../../tipos';
import { anoDe } from '../../tempo';
import { nomeDoObjetivo14 } from '../../v14/conquistas/objetivos';

/* ------------------------------------------------------------------ como a pessoa estava no fim */

export interface FimDaVida55 { medidas: { id: string; rotulo: string; valor: number; texto: string }[]; conquistas: string[] }

/** VIDA 55: os atributos do último ano e o que foi conquistado (a tela final contava a história, não o estado). */
export function comoEstava55(v: Vida): FimDaVida55 {
  const n = (x: number) => Math.max(0, Math.min(100, Math.round(x)));
  const medidas = [
    { id: 'saude', rotulo: 'Saúde', valor: n(v.corpo.saude) }, { id: 'forma', rotulo: 'Forma', valor: n(v.corpo.forma) },
    { id: 'felicidade', rotulo: 'Felicidade', valor: n(v.mente.felicidade) }, { id: 'estresse', rotulo: 'Estresse', valor: n(v.mente.estresse) },
    { id: 'inteligencia', rotulo: 'Inteligência', valor: n(v.mente.cognicao) }
  ].map(x => ({ ...x, texto: String(x.valor) }));
  const conquistas = [
    ...(v.conquistas14?.objetivos ?? []).filter(o => o.estado === 'concluido').map(o => `Objetivo cumprido: ${nomeDoObjetivo14(v, o.tipo).toLowerCase()}`),
    ...(v.conquistas14?.reconhecimentos ?? []).filter(r => r.peso === 2).map(r => `${r.texto.replace(/\.$/, '')} (${anoDe(r.t)})`),
    ...(v.caminhos.palmares ?? []).filter(c => c.tipo === 'titulo' || c.tipo === 'premio').map(c => `${c.tipo === 'titulo' ? 'Título' : 'Prêmio'}: ${c.competicao} (${anoDe(c.t)})`)
  ];
  return { medidas, conquistas: [...new Set(conquistas)].slice(0, 12) };
}
