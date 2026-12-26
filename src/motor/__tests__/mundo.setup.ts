/** Os testes vivem no mundo inteiro: os pacotes de países carregam antes de cada arquivo (como na interface). */
import { carregarMundo } from '../mundo/carregar';

await carregarMundo();

// Os testes de interface montam telas que buscam outras sob demanda: o arquivo só fecha depois que essas cargas
// terminam (uma carga que chega depois do fim do arquivo vira erro solto na rodada, com todos os testes passando).
if (typeof document !== 'undefined') {
  // Computador dividido (um núcleo para tudo): a espera por uma tela sob demanda pode crescer sem mudar o que o teste exige.
  const espera = Number(process.env.VIDA_ESPERA_TELA);
  if (espera > 0) (await import('@testing-library/react')).configure({ asyncUtilTimeout: espera });
  const { afterAll } = await import('vitest');
  afterAll(async () => { const { cargasAssentadas } = await import('../../ui/util/sobDemanda'); await cargasAssentadas(); });
}
