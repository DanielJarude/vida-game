import '../../src/motor/sistemas/extrasCarregar38'; import '../../src/motor/sistemas/extrasCarregar40'; import '../../src/motor/sistemas/extrasCarregar41'; import '../../src/motor/sistemas/extrasCarregar42'; import '../../src/motor/sistemas/extrasCarregar57';
import { writeFileSync } from 'node:fs';
import { carregarMundo } from '../../src/motor/mundo/carregar'; import { definirPaisCorrente } from '../../src/motor/mundo/moeda';
import { adulto } from '../../src/motor/__tests__/cenarios'; import { transacao } from '../../src/motor/nucleo'; import { criarRng } from '../../src/motor/rng';
import { entrarNaBase, profissionalizar } from '../../src/motor/sistemas/esporte'; import { garantirFrente } from '../../src/motor/sistemas/frentes'; import { esp42De, jogar42 } from '../../src/motor/v42/esporte/temporada42';
import * as S from '../../src/motor/save'; import type { Vida } from '../../src/motor/tipos';
(async () => {
  await carregarMundo(); definirPaisCorrente('BR');
  let v!: Vida;
  for (let s = 1; s < 30; s++) {
    v = transacao(adulto(24, { semente: 7300 + s, genero: 'feminino', municipioId: 'rio-de-janeiro-rj' }), x => { const dt = 2024 * 12 + 1 - x.t; x.t += dt; x.eu.tNasc += dt; garantirFrente(x, 'natacao'); Object.assign(x.caminhos.frentes.natacao!, { habilidade: 99, interesse: 95, meses: 140, auge: 100 }); x.corpo.forma = 95; x.trabalho.atual = undefined; x.caminhos.oportunidades = []; x.caminhos.esporte = undefined; x.educacao.matricula = undefined; x.educacao.basica = undefined; entrarNaBase(x, 'natacao', x.moradia.municipioId, 'equipe de natação'); profissionalizar(x, criarRng(s), 4); x.financas.conta = 60000; for (const j of [...esp42De(x)!.jogos]) jogar42(x, j.id, 'tudo'); }).vida;
    if (v.c42!.esp!.jogos.find(j => j.tipo === 'olimpiada')?.feito?.medalha === 1) break;
  }
  v.momento = undefined; v.fila = [] as never;
  S.salvar(v, { getItem: () => null, removeItem() {}, setItem(k: string, x: string) { if (k === S.CHAVE_SAVE) writeFileSync('C:/Daniel/vida-prototipo-73/telas/atleta.json', x); } } as never);
  console.log((v.caminhos.palmares ?? []).map(c => c.texto).join(' | '));
})();
