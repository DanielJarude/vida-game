// @vitest-environment jsdom
/** VIDA 66 · expansão das telas: responder no Agora, o E-mail que se resolve ali, avisos com destino, o pescoço, o miolo de cada rede. */
import '../../motor/sistemas/extrasCarregar38';
import '../../motor/sistemas/extrasCarregar57';
import '../../motor/sistemas/extrasCarregar64';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { useState } from 'react';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { precarregar } from '../App';
import { adulto, comParceiro } from '../../motor/__tests__/cenarios';
import { transacao } from '../../motor/nucleo';
import { executar, type Acao } from '../../motor/acoes';
import { exportarVida, importarVida } from '../../motor/save';
import { feed19, type Post19 } from '../../motor/v19/conectada/feed19';
import type { Vida } from '../../motor/tipos';
import Celular, { type App15 } from '../v15/celular/Celular';
import { FilaAgora64 } from '../v64/FilaAgora64';
import { filaAgora64, quantosPedem64 } from '../v64/fila64';
import { selosDoCelular64 } from '../v64/seloCelular64';
import { UltimosAvisos } from '../jogo/Atalhos';
import { avisosDe, guardarAviso } from '../atalhos';
import { ondeAinda66, ondeFoi66 } from '../v66/telas/ondeFoi66';
import { MeuMiolo66, MioloDaRede66 } from '../v66/telas/MioloDaRede66';
import { RetratoDoJogador17 } from '../avatar/RetratoDoJogador17';

beforeAll(async () => { await precarregar(); });
beforeEach(() => localStorage.clear());
afterEach(cleanup);
const nada = () => undefined;
let atual: Vida;
const reabrir = (v: Vida): Vida => { const r = importarVida(exportarVida(v)); if (r.tipo === 'invalido') throw new Error(r.motivo); return (r as { vida: Vida }).vida; };

const msg = (v: Vida, o: object) => ({ id: 'x1', t: v.t, tipo: 'saudade', texto: '"Sumiu, hein? Como você está?"', onda: 0, ...o });
/** Uma vida com as mensagens dadas (`de` da parceria quando não há remetente) e nada mais esperando. */
const com = (msgs: object[], mexer?: (x: Vida, pid: string) => void): Vida => transacao(adulto(34, { semente: 6614 }), x => {
  const { p } = comParceiro(x, {});
  for (const vin of Object.values(x.vinculos)) delete vin.chamado;
  x.caminhos.oportunidades = [];
  x.financas.conta = 5000;
  x.celular15 = { ano: Math.floor(x.t / 12), msgs: msgs.map((m, k) => msg(x, { id: `x${k}`, ...('remetente' in m ? {} : { de: p.id }), ...m })) } as never;
  mexer?.(x, p.id);
}).vida;
const porta = (x: Vida) => { x.caminhos.oportunidades = [{ id: 'op66', tipo: 'curso', titulo: 'Uma oficina de fotografia', texto: 'Duas noites por semana, no centro cultural.', tInicio: x.t, tFim: x.t + 6 } as never]; };

function PalcoCelular({ v0, app }: { v0: Vida; app: App15 }) {
  const [v, setV] = useState(v0);
  atual = v;
  return <Celular vida={v} agir={a => { const r = executar(v, a); setV(r.vida); return r.vida !== v; }} aoFechar={nada} irPara={nada} irLugar={nada} abrirPessoa={nada} appInicial={app} />;
}
function PalcoFila({ v0 }: { v0: Vida }) {
  const [v, setV] = useState(v0);
  atual = v;
  return <FilaAgora64 vida={v} agir={a => { const r = executar(v, a); setV(r.vida); return r.vida !== v; }} irPara={nada} abrirPessoa={nada} abrirCelular={nada} />;
}
const tudoAberto = () => { const m = screen.queryByRole('button', { name: /^Mais \d+$/ }); if (m) fireEvent.click(m); };
const cartao = (id: string) => document.querySelector<HTMLElement>(`[data-fila64="${id}"]`);

describe('VIDA 66 · a página inicial das áreas', () => {
  it('as duas colunas da abertura não vazam para as páginas que usam a mesma classe', () => {
    for (const f of ['v59/v59.css', 'visual31.css']) {
      const css = readFileSync(join(process.cwd(), 'src/ui', f), 'utf8');
      expect(css).not.toMatch(/#root \.inicio31 \{/);
    }
  });
});

describe('VIDA 66 · responder no Agora', () => {
  it('mostra quem escreveu, a frase e os botões; respondida, sai da fila, muda a vida e fica no save', () => {
    const v = com([{}]);
    const pedem = quantosPedem64(v), selo = selosDoCelular64(v).mensagens;
    expect(selo).toBe(1);
    render(<PalcoFila v0={v} />);
    tudoAberto();
    const c = cartao('mensagem')!;
    const nome = v.pessoas[v.celular15!.msgs[0].de!].nome;
    expect(c.textContent).toContain(`${nome} escreveu para você`);
    expect(c.textContent).toContain('Sumiu, hein? Como você está?');
    expect(cartao('celular')?.textContent ?? '').not.toMatch(/^Celular1 novidade/);
    fireEvent.click(within(c).getByRole('button', { name: 'Ligar e conversar com calma' }));
    const m = atual.celular15!.msgs.find(x => x.id === 'x0')!;
    expect(m.resposta?.op).toBe('ligar');
    expect(m.resposta?.texto).toBeTruthy();
    expect(atual).not.toEqual(v);
    expect(quantosPedem64(v)).toBe(pedem);
    expect(reabrir(atual).celular15!.msgs.find(x => x.id === 'x0')!.resposta).toEqual(m.resposta);
  });

  it('com várias, uma por vez: a conta do resto fecha com o selo, e a seguinte entra no lugar', () => {
    const v = com([{ texto: '"Primeira."' }, { texto: '"Segunda."' }, { texto: '"Terceira."' }]);
    render(<PalcoFila v0={v} />);
    tudoAberto();
    expect(selosDoCelular64(v).total).toBe(3);
    expect(cartao('celular')!.textContent).toContain('Mais 2 novidades esperam resposta');
    const frase = () => cartao('mensagem')!.querySelector('blockquote')!.textContent!;
    const antes = frase();
    fireEvent.click(within(cartao('mensagem')!).getByRole('button', { name: 'Responder rapidinho' }));
    tudoAberto();
    expect(frase()).not.toBe(antes);
    expect(filaAgora64(atual).filter(x => x.id === 'mensagem')).toHaveLength(1);
  });

  it('o chamado de alguém que pede ajuda é respondido no próprio cartão', () => {
    const v = com([], (x, pid) => { x.vinculos[pid].chamado = { tipo: 'conversa_casal', texto: 'A gente precisa conversar.', t: x.t } as never; });
    const id = `sinal:${Object.keys(v.vinculos).find(p => v.vinculos[p].chamado)}`;
    render(<PalcoFila v0={v} />);
    tudoAberto();
    const c = cartao(id)!;
    expect(c.querySelector('blockquote')!.textContent).toBe('A gente precisa conversar.');
    const botoes = within(within(c).getByRole('group', { name: 'Responder' })).getAllByRole('button');
    expect(botoes).toHaveLength(2);
    fireEvent.click(botoes[0]);
    expect(Object.values(atual.vinculos).some(x => x.chamado)).toBe(false);
  });

  it('o preço é dito antes; sem dinheiro, o botão diz por quê; quem está preso não responde daqui', () => {
    const caro = com([{ tipo: 'convite', custo: 300, texto: '"Bora jantar?"' }], x => { x.financas.conta = 0; });
    render(<PalcoFila v0={caro} />);
    tudoAberto();
    const c = cartao('mensagem')!;
    expect(c.textContent).toMatch(/Custa uns/);
    expect((within(c).getByRole('button', { name: 'Topar' }) as HTMLButtonElement).disabled).toBe(true);
    expect(c.querySelector('.cel__aviso')!.textContent).toMatch(/custa/i);
    const preso = com([{}], x => { x.justica = { ...(x.justica ?? {}), prisao: { tInicio: x.t, tFim: x.t + 24 } } as never; });
    expect(filaAgora64(preso).some(x => x.destino.tipo === 'mensagem')).toBe(false);
  });
});

describe('VIDA 66 · o E-mail que se resolve ali', () => {
  it('lê, responde e guarda em Respondidos; salvar e carregar não perde', () => {
    const v = com([], porta);
    render(<PalcoCelular v0={v} app="email" />);
    expect(screen.getByRole('button', { name: /^Esperando você/ }).textContent).toContain('1');
    fireEvent.click(within(screen.getByRole('list', { name: 'E-mails esperando você' })).getByRole('button', { name: /oficina de fotografia/ }));
    const carta = document.querySelector('[data-email66="p:op66"]')!;
    expect(carta.textContent).toMatch(/Prazo.*até/);
    expect(carta.textContent).toContain('O que pede');
    fireEvent.click(within(carta as HTMLElement).getByRole('button', { name: 'Deixar passar' }));
    expect(atual.caminhos.oportunidades).toHaveLength(0);
    expect(document.querySelector('.email66__resposta')!.textContent).toMatch(/Você deixou passar.*(Você deixou essa passar|Você disse que não|Desta vez, não|Você agradeceu e recusou)/);
    fireEvent.click(screen.getByRole('button', { name: /Caixa de entrada/ }));
    expect(within(screen.getByRole('list', { name: 'E-mails respondidos' })).getAllByRole('listitem')).toHaveLength(1);
    fireEvent.click(screen.getByRole('button', { name: /^Esperando você/ }));
    expect(document.body.textContent).toContain('Nenhum convite e nenhuma proposta esperando você.');
    const volta = reabrir(atual);
    expect(volta.celular15!.emails66).toEqual(atual.celular15!.emails66);
    expect(volta.celular15!.emails66).toHaveLength(1);
  });

  it('a proposta se responde no E-mail, e o link abre a conversa certa em Mensagens', () => {
    const v = com([{ tipo: 'proposta', assunto: 'extra', texto: '"Tenho um trabalho extra para sábado."' }, { id: 'outra', remetente: 'Fundação Aurora', tipo: 'evento', custo: 0, texto: '"Um jantar beneficente."' }]);
    const nome = v.pessoas[v.celular15!.msgs[0].de!].nome;
    render(<PalcoCelular v0={v} app="email" />);
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Proposta de ${nome}`) }));
    fireEvent.click(screen.getByRole('button', { name: 'Agradecer e recusar' }));
    expect(atual.celular15!.msgs.find(m => m.id === 'x0')!.resposta?.op).toBe('recusar');
    expect(document.querySelector('.email66__resposta')!.textContent).toContain('Você: ');
    fireEvent.click(screen.getByRole('button', { name: 'Ver a conversa em Mensagens' }));
    expect(document.querySelector('.cel__conversa-quem')!.textContent).toContain(nome);
    expect(document.querySelector('.cel__baloes')!.textContent).toContain('Tenho um trabalho extra para sábado.');
    // O remetente que não é uma pessoa da vida também abre a conversa dele.
    cleanup();
    render(<PalcoCelular v0={v} app="email" />);
    fireEvent.click(screen.getByRole('button', { name: /Convite: Fundação Aurora/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Ver a conversa em Mensagens' }));
    expect(document.querySelector('.cel__conversa-quem')!.textContent).toBe('Fundação Aurora');
    expect(document.querySelector('.cel__baloes')!.textContent).toContain('Um jantar beneficente.');
  });

  it('um save antigo (sem a caixa) abre, e uma caixa estragada não derruba o jogo', () => {
    expect(reabrir(com([])).celular15!.emails66).toBeUndefined();
    const ruim = com([], x => { (x.celular15 as unknown as { emails66: unknown }).emails66 = 'nada'; });
    expect(reabrir(ruim).celular15!.emails66).toBeUndefined();
  });
});

describe('VIDA 66 · os últimos avisos dizem onde foi', () => {
  it('a ação dá o destino; o botão leva a ele; sem destino certo, sem botão', () => {
    const v = com([{}]);
    const pid = v.celular15!.msgs[0].de!;
    expect(ondeAinda66(v, ondeFoi66(v, { tipo: 'pedir_aumento' }))?.rotulo).toBe('Carreira · Trabalho · Meu trabalho');
    expect(ondeAinda66(v, ondeFoi66(v, { tipo: 'pessoa', pessoaId: pid, interacao: 'conversar' } as Acao))?.pessoaId).toBe(pid);
    expect(ondeAinda66(v, ondeFoi66(v, { tipo: 'celular15', oque: { op: 'responder', id: 'x0', escolha: 'ligar' } }))?.rotulo).toBe('Celular · Mensagens');
    expect(ondeFoi66(v, { tipo: 'decidir', opcaoId: 'a' })).toBeUndefined();
    guardarAviso(v.id, { texto: 'Decidiu.', ano: 2030, idade: 30 });
    guardarAviso(v.id, { texto: 'Alguém que se foi.', ano: 2030, idade: 30, onde: { pessoaId: 'ninguem' } });
    guardarAviso(v.id, { texto: 'Lugar mexido.', ano: 2030, idade: 30, onde: { lugar: { area: 'marte' } as never } });
    guardarAviso(v.id, { texto: 'Pediu aumento.', ano: 2030, idade: 30, onde: ondeFoi66(v, { tipo: 'pedir_aumento' }) });
    const idas: unknown[] = [];
    render(<UltimosAvisos vida={v} aoFechar={nada} ir={l => idas.push(l)} abrirPessoa={nada} />);
    const botoes = screen.getAllByRole('button', { name: /^Ver onde foi/ });
    expect(botoes).toHaveLength(1);
    fireEvent.click(botoes[0]);
    expect(idas).toEqual([avisosDe(v.id)[0].onde!.lugar]);
  });

  it('numa vida de antes do celular, o aviso não leva ao aparelho que não existe', () => {
    const v = com([{}]);
    const antiga = { ...v, justica: { ...(v.justica ?? {}), prisao: {} } } as never as Vida;
    expect(ondeAinda66(antiga, { lugar: { area: 'pessoas', celular: 'mensagens' } })).toBeUndefined();
  });
});

describe('VIDA 66 · a tatuagem do pescoço no retrato', () => {
  const tatuar = (i: number, regiao: string) => transacao(adulto(i, { semente: 667 }), x => { x.eu.tatuagens = [{ id: 't9', desenho: 'andorinha', local: 'pescoco', regiao, lado: 'e', t: x.t }] as never; }).vida;
  const retrato = (v: Vida, extra = {}) => render(<RetratoDoJogador17 vida={v} visual={v.eu.visual} genero={v.eu.genero} idade={34} semente="eu" tamanho={90} rotulo="Você" {...extra} />).container;
  it('aparece antes do rosto (o queixo a cobre), some na nuca e na figura que só usa a cabeça, e volta do save', () => {
    const v = tatuar(34, 'pescoco');
    const c = retrato(v);
    expect(c.querySelector('[data-regiao="pescoco"]')).toBeTruthy();
    expect(retrato(reabrir(v)).querySelector('[data-regiao="pescoco"]')).toBeTruthy();
    expect(retrato(tatuar(34, 'nuca')).querySelector('.retrato__tatuagens')).toBeNull();
    expect(retrato(v, { soCabeca: true }).querySelector('[data-regiao="pescoco"]')).toBeNull();
    expect(retrato(v, { idade: 8 }).querySelector('[data-regiao="pescoco"]')).toBeNull();
  });
});

describe('VIDA 66 · cada rede com o seu miolo', () => {
  const v = () => com([]);
  const posts = (x: Vida, pl: Post19['plataforma']): Post19[] => [0, 1, 2].map(k => ({ chave: `k${k}`, pid: Object.keys(x.vinculos)[0], t: x.t - k, tipo: 'cotidiano', origem: '', titulo: '', legenda: `Legenda ${k}`, formato: pl === 'x' ? 'texto' : pl === 'tiktok' ? 'video' : 'foto', plataforma: pl, publico: 'publico', curtidas: 10 + k, comentarios: 1, compartilhamentos: 0, destaque: [], famoso: false, dificil: false }));
  const miolo = (pl: Post19['plataforma']) => { const x = v(); return render(<MioloDaRede66 vida={x} id={pl} posts={posts(x, pl)} cartao={p => <li key={p.chave} data-cartao>{p.legenda}</li>} />).container; };
  it('Instagram: a grade abre a publicação e volta', () => {
    const c = miolo('instagram');
    expect(c.querySelectorAll('.grade66__peca')).toHaveLength(3);
    fireEvent.click(c.querySelectorAll('.grade66__peca')[1]);
    expect([...c.querySelectorAll('[data-cartao]')].map(x => x.textContent)).toEqual(['Legenda 1']);
    fireEvent.click(screen.getByRole('button', { name: /Voltar à grade/ }));
    expect(c.querySelectorAll('.grade66__peca')).toHaveLength(3);
  });
  it('TikTok: um vídeo por vez, com a posição', () => {
    const c = miolo('tiktok');
    expect(c.querySelectorAll('[data-cartao]')).toHaveLength(1);
    expect((screen.getByRole('button', { name: 'Anterior' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Próximo' }));
    expect(c.textContent).toContain('Legenda 1');
    expect(c.textContent).toContain('2 de 3');
  });
  it('X: o fio inteiro; YouTube: a lista com os números, e o vídeo abre', () => {
    expect(miolo('x').querySelectorAll('.fio66 [data-cartao]')).toHaveLength(3);
    cleanup();
    const x = v();
    const lista = [{ id: 'a', t: x.t, tema: 'cotidiano', texto: 'Um vlog do dia a dia', alcance: 5200, novos: 12 }, { id: 'b', t: x.t - 3, tema: 'humor', texto: 'Uma piada', alcance: 90, novos: 0 }] as never;
    const c = render(<MeuMiolo66 vida={x} agir={() => true} id="youtube" arroba="eu" lista={lista} />).container;
    expect(c.querySelectorAll('.videos66__item')).toHaveLength(2);
    expect(c.textContent).toMatch(/visualizações/);
    expect(c.textContent).toContain('+12 inscritos');
    fireEvent.click(c.querySelector('.videos66__item')!);
    expect(c.querySelector('.meus30__post')).toBeTruthy();
  });
  it('publicar pelo app cai na forma da rede, e as mesmas ações continuam valendo', async () => {
    const x = transacao(v(), y => { y.financas.conta = 20000; }).vida;
    let w = executar(x, { tipo: 'rede', op: { oque: 'criar', plataforma: 'instagram' } }).vida;
    w = executar(w, { tipo: 'rede', op: { oque: 'publicar', plataforma: 'instagram', tema: 'cotidiano' } }).vida;
    render(<PalcoCelular v0={w} app="instagram" />);
    const perfil = await screen.findByRole('button', { name: 'Perfil' }, { timeout: 60000 });
    await act(async () => { fireEvent.click(perfil); });
    const peca = within(screen.getByRole('list', { name: 'O que você publicou' })).getAllByRole('button');
    expect(peca).toHaveLength(1);
    fireEvent.click(peca[0]);
    expect(document.querySelector('.meus30__post')!.textContent).toContain('alcance');
  });
  it('a época: a rede que ainda não existe não aparece, e o formato é o que havia', () => {
    const em = (ano: number) => { const x = structuredClone(v()); x.era = { inicio: 1980 } as never; const d = ano * 12 + 5 - x.t; x.t += d; for (const p of Object.values(x.pessoas)) if (p.tNasc !== undefined) p.tNasc += d; x.eu.tNasc += d; return x; };
    const de2012 = em(2012);
    for (const p of feed19(de2012)) { expect(p.plataforma).not.toBe('tiktok'); expect(['story', 'album']).not.toContain(p.formato); }
    expect(selosDoCelular64(de2012).redes.tiktok).toBeUndefined();
    expect(selosDoCelular64(em(2019)).redes.tiktok).toBeDefined();
  });
});
