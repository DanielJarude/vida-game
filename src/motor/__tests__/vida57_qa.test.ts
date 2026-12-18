/**
 * VIDA 57 · as vidas de teste (docs/vida57-qa): só grava quando pedido (VIDA_QA=1), para não reescrever os arquivos a
 * cada bateria. Importar pelo menu do jogo, ou pôr no espaço de save pelo roteiro de capturas.
 */
import '../sistemas/extrasCarregar38';
import '../sistemas/extrasCarregar57';
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { adulto, comFilho } from './cenarios';
import { idade, transacao } from '../nucleo';
import { executar } from '../acoes';
import { criarVida } from '../criacao';
import { montarVida57 } from '../v57/dev/dev57';
import { dispEstrada57, fazerEstrada57, temCat57, type OpEstrada57 } from '../v57/estrada/estrada57';
import { viradaDoCrime57 } from '../v57/crime/ficha57';
import { caminhoComum57, correrTrecho57 } from '../v57/rapido/rapido57';
import { desafioDaSemana57 } from '../v57/link/desafio57';
import { codificarNoLimite57 } from '../v57/link/codigo57';
import { vidaParaLer57 } from '../v57/link/resumo57';
import type { Vida } from '../tipos';

const gravar = (n: string, v: Vida) => { if (!v.morte) { v.momento = null; delete (v as { fila?: unknown }).fila; } writeFileSync(`docs/vida57-qa/vida57-${n}.json`, JSON.stringify(v)); };
const E = (o: Record<string, unknown>) => ({ o: 'estrada57', ...o }) as OpEstrada57;

describe('VIDA 57 · vidas de teste', () => {
  it.skipIf(!process.env.VIDA_QA)('grava as vidas', () => {
    // 1. O jogador profissional aos 20 (a Copa, o clube, o nome): pela montagem do modo dev.
    gravar('jogador', montarVida57({ nome: 'Caio', sobrenome: 'Lima', genero: 'masculino', municipioId: 'campinas-sp', semente: 5701, largada: 'jogador' }).vida);

    // 2. O caminhoneiro: carteira C e um toco usado na garagem.
    let c = transacao(adulto(30, { semente: 601, municipioId: 'campinas-sp' }), x => {
      if (!x.trabalho.licencas.includes('cnh')) x.trabalho.licencas.push('cnh');
      x.fatos['cnh57_t'] = x.t - 60; x.trabalho.atual = undefined; x.financas.conta = 400000; x.financas.negativado = false; x.mente.cognicao = 99; x.mente.estresse = 10;
    }).vida;
    const faz = (o: OpEstrada57) => { c = transacao(c, x => { expect(dispEstrada57(x, o).grau, dispEstrada57(x, o).motivo).toBe('permitido'); fazerEstrada57(x, o); }).vida; };
    for (let k = 0; k < 12 && !temCat57(c, 'C'); k++) { faz(E({ acao: 'tirar', cat: 'C' })); c = transacao(c, x => { x.t += 1; }).vida; }
    faz(E({ acao: 'comprar', modelo: 'toco', idade: 6 }));
    gravar('caminhoneiro', c);

    // 3. A velhice: aposentada aos 68, com filho adulto, neto e dinheiro para o testamento.
    const velha = transacao(adulto(68, { semente: 5980 }), x => {
      (x.trabalho as unknown as { atual?: unknown }).atual = undefined;
      x.trabalho.aposentadoria = { t: x.t - 36, beneficio: 3200 };
      x.financas.conta = 260000; x.financas.negativado = false; x.momento = null;
      const f = comFilho(x, 40, { casa: false }); f.vin.proximidade = 62;
      const n = comFilho(x, 9, { casa: false }); x.vinculos[n.p.id].parentesco = 'neto'; n.p.genitores = [f.p.id]; n.vin.proximidade = 60;
    }).vida;
    gravar('velhice', velha);

    // 4. Quem saiu da prisão há um mês: a condicional com as regras, a ficha e quem dá uma chance.
    type J = NonNullable<Vida['justica']>;
    const egresso = transacao(adulto(30, { semente: 6041 }), x => {
      x.momento = null;
      x.justica = { antecedentes: [{ t: x.t - 1 - 36, categoria: 'fraude', desfecho: 'prisao', anos: 3 }], tSaida: x.t - 1 } as J;
      (x.trabalho as unknown as { atual?: unknown }).atual = undefined; x.financas.conta = 3000;
      viradaDoCrime57(x);
    }).vida;
    gravar('egresso', egresso);

    // 5. Uma vida do desafio da semana, jogada inteira no modo rápido: a tela final com a marca e o link.
    const d = desafioDaSemana57('2026-S51');
    let r = criarVida({ nome: d.nome, sobrenome: d.sobrenome, genero: d.genero, municipioId: d.municipioId, classe: d.classe, ano: d.ano, semente: d.semente, desafio57: { semana: d.semana, objetivo: d.objetivo } });
    for (let k = 0; k < 600 && !r.morte; k++) {
      const t = correrTrecho57(r); r = t.vida;
      if (t.parou === 'decisao' && r.momento) { const depois = executar(r, { tipo: 'decidir', opcaoId: caminhoComum57(r.momento) ?? r.momento.opcoes[0].id }).vida; if (depois === r) break; r = depois; }
      else if (t.parou === 'aviso') break;
    }
    expect(r.morte).toBeTruthy();
    gravar('fim-rapida', r);
    // E o link dessa vida (para a captura da vida aberta pelo endereço).
    const { codigo } = codificarNoLimite57(vidaParaLer57(r));
    writeFileSync('docs/vida57-qa/vida57-link.txt', `#vida=${codigo}\n`);
    console.log(`[VIDA 57 · QA] fim-rapida: ${idade(r)} anos, ${r.rapido57?.paradas} paradas, link com ${codigo.length} letras`);
  }, 900000);
});
