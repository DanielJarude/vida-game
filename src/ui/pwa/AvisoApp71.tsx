/** VIDA 71 · "Saiu a VIDA 72": só dentro do app, na tela inicial. O caminho para atualizar fica na Cópia de tudo. */
import { VERSAO_ATUAL } from '../novidadesVersao';
import { useVersaoNova71 } from './versaoNova71';

export function AvisoApp71({ aoVer }: { aoVer: () => void }) {
  const { nova, dispensar } = useVersaoNova71();
  if (!nova) return null;
  return (
    <div className="versao-nova" role="status" aria-label="Versão nova do app">
      <p><b>Saiu a VIDA {nova}.</b> O seu app está na {VERSAO_ATUAL}.</p>
      <div className="versao-nova__acoes">
        <button type="button" className="botao botao--principal" onClick={() => { dispensar(); aoVer(); }}>Ver como atualizar</button>
        <button type="button" className="botao botao--discreto" onClick={dispensar}>Agora não</button>
      </div>
    </div>
  );
}
