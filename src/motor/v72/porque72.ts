/** VIDA 72 · o que a pessoa vive agora, em uma frase que sai do estado dela (nada sorteado). */
import type { Vida } from '../tipos';
import { idadePessoa } from '../nucleo';
import { fraseDoPorque72 } from '../sistemas/parentes72';
import { flex } from '../texto';

const META: Record<string, string> = {
  carreira: 'Quer subir no trabalho.', estabilidade: 'Quer a vida em ordem, sem susto.', familia: 'Quer uma família do jeito que imagina.', mudar: 'Anda pensando em mudar de cidade.',
  negocio: 'Quer ter o próprio negócio.', estudar: 'Está com a cabeça nos estudos.', recomecar: 'Está recomeçando.', aposentar: 'Quer envelhecer com calma.'
};
export function vidaDeAgora72(v: Vida, id: string): string[] {
  const p = v.pessoas[id], vin = v.vinculos[id]; if (!p?.vivo || !vin) return [];
  const n = p.npc19, out: string[] = [], ap = p.aperto && !p.aperto.resolvido && v.t - p.aperto.t <= 36 ? p.aperto : undefined;
  if (idadePessoa(v, p) >= 16) {
    if (n && META[n.meta]) out.push(META[n.meta]);
    if (ap) out.push({ desemprego: 'Está sem trabalho.', separacao: `Está se refazendo de uma separação.`, doenca: 'Está cuidando da saúde.', luto: 'Está de luto.', dinheiro: 'O dinheiro não fecha o mês.', fase: 'Atravessa uma fase ruim.' }[ap.tipo]);
    if ((n?.divida ?? 0) > 0 && ap?.tipo !== 'dinheiro') out.push('Tem uma dívida que pesa.');
    if (n?.negocio) out.push(`Toca ${n.negocio.ramo}.`);
    const par = p.parceiroId ? v.pessoas[p.parceiroId] : undefined;
    if (par?.vivo && par.nome && !(vin.romance && vin.romance.estagio !== 'ex')) out.push(`${flex(p.genero, 'Vive', 'Vive')} um amor com ${par.nome}.`.replace('Vive um amor', n?.uniao?.tipo === 'namoro' ? 'Namora' : 'Divide a vida'));
  }
  const pq = fraseDoPorque72(v, p, vin); if (pq) out.push(pq);
  return [...new Set(out)].slice(0, 4);
}
