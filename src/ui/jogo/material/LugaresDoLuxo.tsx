/**
 * REWORK 12.2 — os lugares novos da cidade: a loja de animais exóticos (o que a lei do lugar deixa, a instalação que
 * cada espécie pede, o cuidado) e os mercados de procedência duvidosa (a feira, o antiquário dos papéis vagos, a
 * negociação privada, o mercado por fora). Nada aqui calcula regra: vem de `sistemas/exoticos` e `sistemas/paralelos`.
 */

import type { Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { custoDeInvestigar, MERCADOS_PARALELOS, ofertaDeAnimalPorFora, ofertasParalelas, resultadoDaInvestigacao, zoologicosParaResgate, type MercadoParalelo } from '../../../motor/sistemas/paralelos';
import { BotaoAcao } from '../../comum';
import { dinheiroCurto } from '../../leituraMaterial';

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

const SINAL_DA_INVESTIGACAO = { legitima: 'nada de errado encontrado', falsificada: 'o especialista diz que é cópia', roubada: 'consta numa lista de peças procuradas', sem_nota: 'entrou no país sem nota' } as const;

export function MercadoParaleloDaCidade({ vida, agir, mercado, aoComprar }: { vida: Vida; agir: (a: Acao) => boolean; mercado: MercadoParalelo; aoComprar?: () => void }) {
  const cfg = MERCADOS_PARALELOS[mercado];
  const lista = ofertasParalelas(vida, mercado);
  const bicho = mercado === 'feira' || mercado === 'por_fora' ? ofertaDeAnimalPorFora(vida) : undefined;
  const zoos = bicho ? zoologicosParaResgate(vida, bicho) : [];
  return (
    <div className={`mercado-incerto mercado-incerto--${mercado}`}>
      <p className="nota">{cfg.frase}</p>
      <p className="nota">{cfg.legal ? 'Comprar aqui não é crime. Mas barato não é garantia: há cópia, há peça roubada — e quem compra o que é roubado perde a peça quando ela é achada.' : 'Aqui, comprar sem perguntar é receptação: a peça pode ser apreendida, e quem comprou sabendo responde.'} Investigar custa e acerta quase sempre — não sempre.</p>
      <ul className="ofertas">
        {lista.map(o => {
          const inv = resultadoDaInvestigacao(vida, o);
          const resolvida = vida.fatos[`pp_feito_${o.id}`] !== undefined;
          return (
            <li key={o.id} className="oferta oferta--estilo mercado-incerto__oferta">
              <span className="oferta__texto">
                <strong>{cap(o.nome)}</strong>
                <span className="nota">Numa loja, com papel, custaria uns {dinheiroCurto(o.precoDeLoja)}; revendida, se for o que dizem, valeria uns {dinheiroCurto(o.valorDeMercado)}.</span>
                <span className="nota">O que se vê: {o.sinais.join('; ')}.</span>
                {inv && <span className={`oferta__motivo${inv === 'legitima' ? '' : ' oferta__motivo--ruim'}`}>A investigação: {SINAL_DA_INVESTIGACAO[inv]}.</span>}
              </span>
              <span className="oferta__preco">{dinheiroCurto(o.preco)}</span>
              <span className="oferta__comprar grupo-acoes">
                {resolvida ? <span className="nota">Resolvido.</span> : <>
                  <BotaoAcao vida={vida} acao={{ tipo: 'paralelo', ofertaId: o.id, oque: 'investigar' }} agir={agir} variante="discreto" ocultarBloqueado>{`Investigar a procedência (${dinheiroCurto(custoDeInvestigar(vida, o))})`}</BotaoAcao>
                  <BotaoAcao vida={vida} acao={{ tipo: 'paralelo', ofertaId: o.id, oque: 'comprar' }} agir={a => { const ok = agir(a); if (ok) aoComprar?.(); return ok; }} variante="secundario">Comprar</BotaoAcao>
                  <BotaoAcao vida={vida} acao={{ tipo: 'paralelo', ofertaId: o.id, oque: 'denunciar' }} agir={agir} variante="discreto">Denunciar</BotaoAcao>
                </>}
              </span>
            </li>
          );
        })}
      </ul>
      {!lista.length && <p className="nota">Nada interessante hoje.</p>}
      {bicho && (
        <div className="mercado-incerto__bicho" role="group" aria-label="Uma oferta de animal">
          <p><strong>Alguém oferece {bicho.bicho}</strong>, {bicho.texto}.</p>
          <p className="nota">Não é produto: é animal tirado da natureza ou trazido sem documento — comprar é crime e alimenta quem tira. Dá para recusar, ou denunciar (o resgate é do órgão ambiental).</p>
          <div className="grupo-acoes grupo-acoes--linha">
            <BotaoAcao vida={vida} acao={{ tipo: 'animal_por_fora', oque: 'recusar' }} agir={agir} variante="discreto" ocultarBloqueado>Recusar</BotaoAcao>
            <BotaoAcao vida={vida} acao={{ tipo: 'animal_por_fora', oque: 'denunciar' }} agir={agir} variante="secundario" ocultarBloqueado>Denunciar à polícia ambiental</BotaoAcao>
            {zoos.map(e => <BotaoAcao key={e.id} vida={vida} acao={{ tipo: 'animal_por_fora', oque: 'acolher', empresaId: e.id }} agir={agir} variante="secundario" ocultarBloqueado>{`Acolher o resgatado no ${e.nome}`}</BotaoAcao>)}
          </div>
        </div>
      )}
    </div>
  );
}
