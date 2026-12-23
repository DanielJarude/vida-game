/**
 * VIDA 52 · o cartão da vida, na tela do fim: criar a imagem (no aparelho), ver, compartilhar ou baixar. O retrato vem
 * do mesmo desenho da tela (um <Retrato> fora da vista, copiado para o canvas).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17'; // VIDA 66: a tatuagem do rosto aparece em todo retrato do jogador
import { compartilhar52, dadosDoCartao52, imagemDoCartao52 } from './cartao52';
import './cartao52.css';

export function CartaoDaVida52({ vida }: { vida: Vida }) {
  const dados = useMemo(() => dadosDoCartao52(vida), [vida]);
  const rosto = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState<{ blob: Blob; url: string } | null>(null);
  const [estado, setEstado] = useState<'' | 'criando' | 'erro' | 'compartilhado' | 'baixado'>('');
  useEffect(() => () => { if (img) URL.revokeObjectURL(img.url); }, [img]);
  const podeCompartilhar = typeof navigator !== 'undefined' && 'share' in navigator;
  const criar = async () => {
    setEstado('criando');
    try {
      const blob = await imagemDoCartao52(dados, rosto.current?.querySelector('svg'));
      setImg({ blob, url: URL.createObjectURL(blob) });
      setEstado('');
    } catch { setEstado('erro'); }
  };
  const enviar = async (soBaixar: boolean) => {
    if (!img) return;
    const r = await compartilhar52(img.blob, dados, soBaixar);
    if (r !== 'cancelado') setEstado(r);
  };
  return (
    <section className="cartao52" aria-labelledby="cartao52-titulo">
      <h2 id="cartao52-titulo">Compartilhar esta vida</h2>
      <p className="nota">Um cartão com a vida de {vida.eu.nome}: os anos, a profissão, o dinheiro que deixou, a família e o que marcou. A imagem é feita aqui, no aparelho.</p>
      <div className="cartao52__rosto" ref={rosto} aria-hidden>
        <RetratoDoJogador17 vida={vida} visual={vida.eu.visual} genero={vida.eu.genero} idade={idade(vida)} semente={vida.eu.semente ?? 'eu'} tamanho={240} rotulo="" />
      </div>
      {!img ? (
        <button type="button" className="botao botao--principal" onClick={criar} disabled={estado === 'criando'} data-cartao52-criar>
          {estado === 'criando' ? 'Criando o cartão…' : 'Criar o cartão da vida'}
        </button>
      ) : (
        <>
          <img className="cartao52__imagem" src={img.url} alt={`O cartão da vida de ${dados.nome}: ${dados.anos}, ${dados.dinheiro.toLowerCase()}.`} width={540} height={675} />
          <div className="cartao52__acoes">
            {podeCompartilhar && <button type="button" className="botao botao--principal" onClick={() => enviar(false)}>Compartilhar</button>}
            <button type="button" className={`botao ${podeCompartilhar ? 'botao--secundario' : 'botao--principal'}`} onClick={() => enviar(true)}>Baixar a imagem</button>
          </div>
        </>
      )}
      <p className="cartao52__estado" role="status">
        {estado === 'erro' ? 'Não deu para criar a imagem neste navegador.' : estado === 'baixado' ? 'A imagem foi salva nos downloads.' : estado === 'compartilhado' ? 'Compartilhado.' : ''}
      </p>
    </section>
  );
}
