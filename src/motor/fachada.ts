/**
 * A fachada do motor para a interface: o que o controle da vida (`ui/useVida`)
 * chama. Existe para o motor inteiro poder ser carregado SOB DEMANDA
 * (`import()`), fora do pacote inicial — a primeira tela abre só com o React
 * e a interface, e o motor chega em seguida.
 */
export { criarVida, type OpcoesCriacao } from './criacao';
export { avancarAno } from './ano';
export { executar } from './acoes';
export { apagarSave, exportarVida, importarVida, ler, lerEstatisticas, memoriaDasUltimasVidas, registrarVidaPassada, registrarDesbloqueio70, registrarConquistas76, registrarVidaRecomecada, registrarConversas72, registrarLidos76, salvar, vistosDaVida } from './save';
export { VERSAO_SAVE } from './save'; // VIDA 71: a cópia de tudo
export { conferirDesafio70 } from './sistemas/desafio70'; // VIDA 70
export { desafio70 } from './dados/desafios70'; // VIDA 70
export { aparelho76, conquistasDoPassado76, novasConquistas76 } from './v76/conquistas76'; // VIDA 76
export { premiosDe76 } from './dados76/conquistas76'; // VIDA 76
export { bonusDe77 } from './dados77/premios77'; // VIDA 77
export { idade } from './nucleo';
export { patrimonio } from './sistemas/dinheiro';
export { nomeLugar, paisDaCidade } from './dados/lugares';
export { descricaoEmprego } from './sistemas/trabalho';
export { anoDe } from './tempo';
export { continuarComo, decidirHeranca, encerrarHistoria } from './sistemas/sucessao';
// VIDA 57 · fase 19: o modo rápido (o mesmo motor, andando sozinho até a decisão que pesa).
export { passoRapido57, resumoDoTrecho57, motivoEmPalavras57, TRECHO57 } from './v57/rapido/rapido57';
