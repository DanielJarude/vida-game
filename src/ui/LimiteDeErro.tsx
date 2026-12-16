/**
 * VIDA 55 · item 106: até aqui, um erro em qualquer cartão apagava a tela inteira (fundo preto, sem saída). Agora o erro
 * fica na parte em que aconteceu, a vida continua salva e há por onde seguir: tentar de novo, outra aba ou recarregar.
 */
import { Component, type ReactNode } from 'react';

export class LimiteDeErro extends Component<{ children: ReactNode; /** Mudou (a aba, a vida): tenta desenhar de novo. */ chave: string; inteira?: boolean }, { erro?: string; chave: string }> {
  state: { erro?: string; chave: string } = { chave: this.props.chave };
  static getDerivedStateFromError(e: unknown) { return { erro: e instanceof Error ? e.message : String(e) }; }
  static getDerivedStateFromProps(props: { chave: string }, state: { erro?: string; chave: string }) {
    return props.chave !== state.chave ? { erro: undefined, chave: props.chave } : null;
  }
  render() {
    if (!this.state.erro) return this.props.children;
    return (
      <section className="erro55" role="alert">
        <h2>Esta parte não abriu</h2>
        <p>Um erro do jogo, e não da sua vida: ela está salva.{this.props.inteira ? '' : ' As outras abas continuam funcionando, e dá para viver o próximo ano.'}</p>
        <div className="grupo-acoes grupo-acoes--linha">
          <button type="button" className="botao botao--secundario" onClick={() => this.setState({ erro: undefined })}>Tentar de novo</button>
          <button type="button" className="botao botao--discreto" onClick={() => location.reload()}>Recarregar o jogo</button>
        </div>
        <details><summary>Para contar a quem faz o jogo</summary><code>{this.state.erro}</code></details>
      </section>
    );
  }
}
