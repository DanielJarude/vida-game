/** VIDA 71: o que os trabalhos pagaram, ano a ano (a mesma linha que entra no extrato), e o que os serviços miúdos rendem por mês. */
import type { Vida } from '../../motor/tipos';
import { dinheiro } from '../../motor/texto';

export function DinheiroDaCena71({ vida }: { vida: Vida }) {
  const anos = [...(vida.caminhos.audiovisual?.anos71 ?? [])].slice(-3).reverse(), e = vida.trabalho.atual;
  return <>
    {anos.length ? <ul className="painel-cena__lista">{anos.map(a => <li key={a.ano}><strong>{a.ano}: {dinheiro(a.liquido)}</strong> <span className="nota">{a.trabalhos} {a.trabalhos === 1 ? 'pagamento' : 'pagamentos'}, {dinheiro(a.bruto)} no contrato{a.custos ? `, ${dinheiro(a.custos)} de agente, sala e despesas` : ''}</span></li>)}</ul>
      : <p className="nota">Nenhum cachê ainda. O contrato paga no fim da produção; o comercial, na hora.</p>}
    {e && /^ator/.test(e.ocupacaoId) && <p className="nota">Entre um trabalho e outro, os serviços miúdos (aula, locução, figuração) rendem uns {dinheiro(e.salario)} por mês.</p>}
  </>;
}
