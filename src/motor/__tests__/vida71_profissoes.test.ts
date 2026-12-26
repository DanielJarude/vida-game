/** VIDA 71 · o exame das profissões: portas fechadas, degraus que a tela negava, cenas do ofício errado, textos e datas. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar42';
import '../sistemas/extrasCarregar53';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar71';
import { leiDaDemissao71 } from '../sistemas/leiDaDemissao71';
import { perfilDoPais } from '../mundo/registro';
import { comecarProjeto42, opcoesDaEtapa42 } from '../v42/arte/projeto42';
import { art42De } from '../v42/arte/arte42';
import { CAMINHOS } from '../conteudo/caminhos';
import { carregarMundo } from '../mundo/carregar';
import { adulto } from './cenarios';
import { disponibilidade, executar } from '../acoes';
import { acoesDoTrabalho } from '../sistemas/profissao';
import { anoDe } from '../tempo';
import { criarRng } from '../rng';
import type { Dominio, Vida } from '../tipos';
import { obra53De, fazerObra53, PROJETOS53 } from '../v53/arte/obra53';
import { rendaDasObras71 } from '../v53/arte/cinema71';
import { livrosPublicados70, premios70 } from '../sistemas/verificar70';
import { livros55 } from '../v55/rumos/portas55';
import { lancarObra } from '../sistemas/arte';
import { OCUPACOES, ROTULO_TRILHA, ocupacao } from '../dados/ocupacoes';
import { contratar, degrausAcima, horizonte, processarTrabalho, voceTem71 } from '../sistemas/trabalho';
import { CAUSAS71, candidatosDoAno, trajetoriaDeSituacao } from '../sistemas/situacoes';
import { MODELOS_71 } from '../sistemas/situacoes71';
import { garantirFrente } from '../sistemas/frentes';
import { comArtigo, naOrganizacao } from '../sistemas/organizacoes';
import { outroLugar71 } from '../sistemas/equipe';
import { nomePerfilChefe, perfilDoChefe } from '../sistemas/jeito';
import { ocupacaoAindaNaoExiste } from '../eras/base/profissoes';
import { comPreposicao } from '../texto';
import { dispBater71, portaPedida71, portasQueAbrem71 } from '../v71/bater71';
import { podeTentar } from '../plausibilidade';

const base = adulto(32, { semente: 11, genero: 'feminino', municipioId: 'sao-paulo-sp', ano: 1992 });
const nova = (id: string) => { const v = structuredClone(base); v.id = `p71_${id}`; return v; };
const em = (id: string, anos = 6): Vida => { const v = nova(id); v.trabalho.atual = undefined; contratar(v, criarRng(1), ocupacao(id), 'oportunidade'); const e = v.trabalho.atual!; e.tInicio -= anos * 12; e.desempenho = 70; delete e.formacaoAte; return v; };
const cenas = (v: Vida) => { const t = trajetoriaDeSituacao(v); return t ? candidatosDoAno(v, t).map(c => c.m.id) : []; };
const saber = (v: Vida, d: Dominio, h: number) => { const f = garantirFrente(v, d); f.habilidade = f.auge = h; f.meses = 60; f.tUltimo = v.t; };
const bater = (v: Vida, oc: string) => executar(v, { tipo: 'personalizar', op: { o: 'bater71', acao: 'tentar', oc } } as never).vida;

describe('as portas próprias', () => {
  it('quem escreve muito bem bate na porta das editoras até abrir, uma vez por ano, e aceita pelo caminho de sempre', () => {
    let v = nova('escritor'); saber(v, 'escrita', 82);
    expect(portasQueAbrem71(v).map(p => p.oc)).toContain('escritor');
    let anos = 0;
    while (!v.caminhos.oportunidades.some(o => o.ocupacaoId === 'escritor') && anos < 25) {
      v = bater(v, 'escritor'); anos++;
      expect(podeTentar(dispBater71(v, { o: 'bater71', acao: 'tentar', oc: 'escritor' }))).toBe(false);
      if (!v.caminhos.oportunidades.some(o => o.ocupacaoId === 'escritor')) v.t += 12;
    }
    expect(anos).toBeLessThan(15);
    const o = v.caminhos.oportunidades.find(x => x.ocupacaoId === 'escritor')!;
    v = executar(v, { tipo: 'oportunidade', id: o.id, aceitar: true }).vida;
    expect(v.trabalho.atual?.ocupacaoId).toBe('escritor');
  });
  it('sem o que a porta pede, ela diz o que falta', () => {
    const v = nova('falta'); saber(v, 'escrita', 40);
    const d = dispBater71(v, { o: 'bater71', acao: 'tentar', oc: 'escritor' });
    expect(podeTentar(d)).toBe(false); expect(d.motivo).toMatch(/técnica 72; a sua é 40/);
  });
  it('a professora de escolinha chega à comissão sem ter sido atleta', () => {
    const v = em('treinador_escolinha'); v.trabalho.experiencia.treino = 60; saber(v, 'futebol', 50);
    expect(portasQueAbrem71(v).map(p => p.oc)).toContain('auxiliar_tecnico');
  });
  it('quem já tem público pagante procura uma agência, sem esperar a sorte', () => {
    const v = nova('redes'); const c = { plataforma: 'youtube', arroba: 'x', tCriada: v.t - 60, seguidores: 80000, credibilidade: 70, publicacoes: [], totais: {} } as never as NonNullable<Vida['redes']>['contas'][string];
    v.redes = { contas: { youtube: c } };
    expect(portasQueAbrem71(v).map(p => p.oc)).not.toContain('criador_conteudo');
    c.monetizada = v.t - 12;
    expect(portasQueAbrem71(v).map(p => p.oc)).toContain('criador_conteudo');
  });
  it('toda porta escreve o que pede e como se entra', () => {
    const v = nova('todas');
    for (const o of OCUPACOES) { const p = portaPedida71(v, o.id); if (p) { expect(p.pede.length + p.ou.length, o.id).toBeGreaterThan(0); expect(p.como.length).toBeGreaterThan(20); } }
  });
});

describe('os degraus', () => {
  it('o trabalhador rural sabe que operar máquina é outra vaga', () => { expect(horizonte(em('trabalhador_rural'))).toMatch(/outra vaga/); });
  it.each([['cozinheiro', 'chef'], ['aux_creche', 'professor_infantil']])('de %s se chega a %s', (de, para) => {
    expect(degrausAcima(ocupacao(de)).map(x => x.id)).toEqual([para]);
    expect(horizonte(em(de)) ?? '').not.toMatch(/Não há cargo acima/);
  });
});

it('quando o degrau de cima é outra vaga, a tela diz qual', () => { expect(horizonte(em('fotografo_estudio'))).toMatch(/outra vaga, e dá para se candidatar/); expect(horizonte(em('fotografo_estudio'))).toMatch(/fotógrafa/); });

describe('a cena certa para o ofício', () => {
  it.each(['psicologo_clinico', 'arbitro', 'dublador', 'guia_turismo', 'corretor_imoveis', 'criador_conteudo', 'pescador'])('%s não recebe orçamento de condomínio', id => {
    const c = cenas(em(id)); expect(c).not.toContain('aut_orcamento'); expect(c).not.toContain('aut_cliente'); expect(c.length).toBeGreaterThan(0);
  });
  it.each(['juiz_direito', 'promotor', 'comissario_voo', 'barman', 'bombeiro_civil'])('%s não apresenta à diretoria', id => { expect(cenas(em(id)).filter(x => x.startsWith('emp_') || x === 'col126_vaga' && id === 'juiz_direito')).toEqual([]); });
  it.each(['soldado_pm', 'capitao_pm', 'bombeiro'])('%s recebe as ocorrências', id => { expect(cenas(em(id))).toContain(id === 'bombeiro' ? 'v71_bmb_elevador' : 'seg_ocorrencia'); expect(cenas(em(id)).filter(x => x.startsWith('emp_'))).toEqual([]); });
  it('o escritor tem cenas de escritor', () => { expect(cenas(em('escritor')).length).toBeGreaterThan(3); });
  it('o professor particular não faz chamada; o criador de conteúdo não tem chefia que corta o texto', () => {
    expect(cenas(em('professor_musica')).filter(x => x.startsWith('doc_'))).toEqual([]); expect(cenas(em('criador_conteudo')).filter(x => x.startsWith('esc_'))).toEqual([]);
  });
  it('a causa combina com o cliente; nutricionista e agente de saúde não rendem plantão', () => {
    const v = em('advogado_jr'); v.trabalho.atual!.especialidade = 'Direito criminal';
    for (let k = 0; k < 60; k++) { const m = candidatosDoAno(v, trajetoriaDeSituacao(v)!).find(x => x.m.id === 'dir_audiencia')?.m; expect(m).toBeDefined(); expect(JSON.stringify(m!.contexto!(v, criarRng(k)))).toMatch(/criminal.*(furto|motorista)/); }
    expect(CAUSAS71.length).toBe(6);
    for (const id of ['nutricionista', 'agente_saude', 'psicologo']) expect(cenas(em(id)), id).not.toContain('sau_plantao');
    expect(cenas(em('tec_enfermagem'))).toContain('sau_plantao');
  });
  it('o porteiro não leva calote de cliente de obra; o eletricista por conta leva', () => {
    expect(cenas(em('porteiro')).filter(x => x.startsWith('obr'))).toEqual([]);
    expect(cenas(em('eletricista'))).toContain('obr125_calote_aut');
  });
  it('nenhum emprego comum fica sem cena do ofício', () => {
    const proprias = ['espaco', 'magistratura', 'ministerio_publico', 'defensoria', 'inteligencia', 'arqueologia'];
    const sem = OCUPACOES.filter(o => !o.foraDe && !o.paises && !o.formacaoInicial && !['estagio', 'eletivo'].includes(o.contrato) && o.entrada !== 'negocio' && !proprias.includes(o.trilha))
      .filter(o => { const v = em(o.id), t = trajetoriaDeSituacao(v); return (t === 'emprego' || t === 'autonomo') && !cenas(v).length; });
    expect(sem.map(o => o.id)).toEqual([]);
  });
  it('as cenas novas têm os quatro desfechos, sem travessão e sem supor o gênero de quem joga', () => {
    const v = em('corretor_imoveis');
    for (const m of MODELOS_71) for (const i of m.intencoes as Exclude<typeof m.intencoes, Function>) {
      const ts = [m.texto(v, {}), i.texto, i.dica ?? '', ...Object.values(i.desfechos).map(d => String(d.texto))];
      expect(ts.length).toBe(7);
      for (const t of ts) expect(t, m.id).not.toMatch(/—|undefined|\bvocê (ficou|estava|está) (sozinho|cansado|pronto)\b/);
    }
  });
});

describe('os textos', () => {
  it('artigo, órgão e concordância', () => {
    expect(comArtigo('Lojas Zenit')).toBe('a rede Lojas Zenit'); expect(naOrganizacao('Lojas Zenit')).toBe('na rede Lojas Zenit'); expect(naOrganizacao('Banco Sela')).toBe('no Banco Sela');
    expect(comPreposicao('em', 'por conta própria')).toBe('por conta própria');
    expect(outroLugar71(em('juiz_direito').trabalho.atual!)).toBe('outro órgão');
    expect(voceTem71(0)).toBe('você ainda não tem nada'); expect(voceTem71(24)).toBe('você tem 2 anos');
    expect(OCUPACOES.filter(o => !ROTULO_TRILHA[o.trilha]).map(o => o.trilha)).toEqual([]);
  });
  it('a chefe autoritária é autoritária', () => {
    const t = { calor: 10, energia: 60, estabilidade: 40, abertura: 20 };
    for (let k = 0; k < 40; k++) for (const calor of [10, 50, 90]) {
      const p = { id: `c${k}`, temperamento: { ...t, calor, ...(base.eu as never as { temperamento?: object }).temperamento } as never, genero: 'feminino' as const };
      if (perfilDoChefe(p) !== 'neutro') expect(nomePerfilChefe(p)).not.toMatch(/(injusto|autoritário|desorganizado|compreensivo|incentivador)$/);
    }
  });
});

it('ninguém trabalha em "uma empresa" quando o ofício diz onde', () => {
  for (const id of ['comentarista_esportivo', 'analista_desempenho', 'gerente_esportivo', 'analista_esports', 'aux_limpeza', 'chefe_setor', 'astronauta', 'juiz_direito']) expect(em(id).trabalho.atual!.empregador, id).not.toMatch(/^uma empresa$|^o serviço público$/);
});

describe('a época', () => {
  it('em 1905 não há narrador de e-sports nem comentarista de rádio', () => {
    const v = nova('1905'); v.era = { pais: 'BR' } as never; v.t = v.t - 0; const ano = (1905 - 2024) * 12; v.t += ano;
    for (const id of ['caster_esports', 'comentarista_esportivo', 'comentarista_tv', 'analista_desempenho', 'policial_rodoviario', 'treinador_pilotos']) expect(ocupacaoAindaNaoExiste(v, id), id).toBeGreaterThan(1905);
  });
});

describe('as artes e quem trabalha por conta', () => {
  const livro = (v: Vida, r: 'sucesso' | 'fracasso' = 'sucesso', a = anoDe(v.t)) => { const x = obra53De(v)!; x.feitos.push({ titulo: `Livro ${x.feitos.length}`, tipo: 'livro', ano: a, resultado: r, texto: '', renda: 2, ate: a + 4, premio: 'um prêmio literário nacional' }); return x; };
  const acoes = (v: Vida) => { const a = acoesDoTrabalho(v, disponibilidade); return [...a.agora, ...a.mais].map(x => x.id); };
  const anos = (v: Vida, n: number, s = 0) => { let k = 0; for (; k < n && v.trabalho.atual; k++) { v.t += 12; processarTrabalho(v, criarRng(900 + s * 97 + k)); } return k; };

  it.each(['tatuador', 'ilustrador', 'fotografo', 'produtor_audiovisual', 'dublador', 'criador_conteudo', 'produtor_musical', 'escritor'])('%s não sai em turnê nem faz temporada', id => {
    const v = em(id); if (v.trabalho.atual!.clientela !== undefined) v.trabalho.atual!.clientela = 70;
    for (const x of ['estrada', 'lancar', 'apresentar', 'pequeno', 'audicao']) expect(acoes(v), x).not.toContain(x);
  });
  it('os direitos do livro seguem pagando depois de trocar de trabalho', () => {
    const v = em('escritor'); livro(v); v.trabalho.atual = undefined; contratar(v, criarRng(1), ocupacao('aux_adm'), 'curriculo');
    v.t += 12; const antes = v.financas.conta; rendaDasObras71(v, anoDe(v.t)); expect(v.financas.conta).toBeGreaterThan(antes);
    contratar(v, criarRng(2), ocupacao('ilustrador'), 'curriculo'); obra53De(v);
    const c = v.financas.conta; rendaDasObras71(v, anoDe(v.t)); expect(v.financas.conta).toBeGreaterThan(c);
    expect(livrosPublicados70(v)).toBe(1); expect(premios70(v)).toBe(1); expect(livros55(v)).toBe(1);
  });
  it('quem escreve e publica não perde o ofício no meio do livro; quem para de publicar, um dia, sim', () => {
    for (let s = 0; s < 12; s++) { const v = em('escritor'); v.id = `esc${s}`; const x = obra53De(v)!; for (let k = 0; k < 20; k++) livro(v, 'sucesso', anoDe(v.t) + k); expect(anos(v, 20, s), String(s)).toBe(20); expect(x.oc).toBe('escritor'); }
    const parados = Array.from({ length: 12 }, (_, s) => { const v = em('escritor'); v.id = `par${s}`; v.trabalho.atual!.desempenho = 40; let k = 0; for (; k < 40 && v.trabalho.atual; k++) { v.t += 12; processarTrabalho(v, criarRng(s * 100 + k)); } return k; });
    expect(parados.some(k => k < 40)).toBe(true);
  });
  it('a agenda do criador de conteúdo segue o público dele', () => {
    const agenda = (seg: number) => { const v = em('criador_conteudo'); v.trabalho.atual!.clientela = 45; v.trabalho.atual!.desempenho = 70; if (seg) v.redes = { contas: { youtube: { plataforma: 'youtube', seguidores: seg, credibilidade: 70, tInicio: v.t - 60, nicho: 'viagem' } } } as never; for (let k = 0; k < 6 && v.trabalho.atual; k++) { v.t += 12; processarTrabalho(v, criarRng(30 + k)); } return v.trabalho.atual?.clientela ?? 0; };
    expect(agenda(0)).toBeLessThan(25); expect(agenda(3_000_000)).toBeGreaterThan(65);
  });
  it('quem pesca, planta ou trabalha por conta atravessa os primeiros anos, mesmo na crise', () => {
    const ficam = (id: string, crise: boolean) => Array.from({ length: 30 }, (_, s) => { const v = em(id, 0); v.id = `ini${s}`; if (crise) v.economia = { ...v.economia!, fase: 'crise' }; const oc = ocupacao(id); if (oc.habilidade) saber(v, oc.habilidade.dominio, oc.habilidade.minimo + 5); for (let k = 0; k < 3 && v.trabalho.atual; k++) { v.t += 12; processarTrabalho(v, criarRng(s * 50 + k + 7)); } return !!v.trabalho.atual; }).filter(Boolean).length;
    for (const id of ['pescador', 'agronomo_consultor', 'produtor_rural']) expect(ficam(id, false), id).toBeGreaterThan(21);
    for (const id of ['encanador', 'manicure', 'cabeleireiro']) expect(ficam(id, true), id).toBeGreaterThan(18);
  });
  it('sem concurso no país, a carreira pública não fala em concurso; e quem escreve não tem mesa nem crachá', async () => {
    await carregarMundo();
    const v = em('chefe_setor'); v.trabalho.atual!.contrato = 'servidor'; expect(horizonte(v)).toMatch(/outro concurso/);
    v.moradia.municipioId = 'us:chicago'; expect(horizonte(v)).not.toMatch(/concurso/);
    const parado = CAMINHOS.find(x => x.id === 'car_estagnacao')!; const cabe = (id: string) => { const w = em(id); w.trabalho.atual!.tInicio = w.trabalho.atual!.tPosto = w.t - 120; return parado.quando!({ v: w } as never); };
    expect(cabe('escritor')).toBe(false); expect(cabe('bailarino')).toBe(false); expect(cabe('caixa')).toBe(true);
  });
  it('a lei da demissão em cada época e país: a multa do fundo muda em 1988, e nada é afirmado sem data', async () => {
    await carregarMundo();
    const pais = (id: string) => perfilDoPais(id).trabalho; const L = (id: string, ano: number, anos = 10) => leiDaDemissao71(id, pais(id), ano, anos);
    expect(Math.round(L('BR', 1980).meses * 100)).toBe(1056); expect(Math.round(L('BR', 1995).meses * 100)).toBe(1344); expect(L('BR', 1950).meses).toBe(10); expect(L('BR', 1920).meses).toBe(0);
    for (const [id, antes, depois] of [['PT', 1970, 1980], ['US', 1930, 1950], ['GB', 1905, 1930], ['FR', 1950, 1965], ['ES', 1955, 1970], ['AR', 1985, 1995], ['TR', 1990, 2010]] as const) { expect(L(id, antes).seguro, id).toBe(undefined); expect(!!L(id, depois).seguro, id).toBe(true); }
    for (const id of ['PT', 'CL', 'KR', 'ZA']) { expect(L(id, 1950).nome).toBe('acerto de contas'); expect(L(id, 1950).meses).toBe(1); expect(L(id, 2020).nome).toBe(pais(id).rescisao.nome); }
    expect(L('US', 1950).meses).toBe(0);
  });
  it('a demissão paga o que a lei da época mandava: 1930, 1946, 1975 e 2010', () => {
    const sai = (ano: number) => { for (let s = 0; s < 400; s++) { const v = em('caixa', 0); v.id = `dem${s}`; const i = v.t - v.eu.tNasc; v.t = ano * 12 + 6; v.eu.tNasc = v.t - i; Object.assign(v.trabalho.atual!, { tInicio: v.t - 36, tPosto: v.t - 36, desempenho: 20, contrato: 'clt' }); v.trabalho.seguroDesemprego = undefined; processarTrabalho(v, criarRng(s)); if (!v.trabalho.atual) return { v, lei: JSON.stringify(v.financas).match(/Rescisão: ([^"]*)/)?.[1] }; } throw new Error('ninguém saiu'); };
    expect(sai(1930).lei).toBe(undefined); expect(sai(1946).lei).toMatch(/tempo de casa/); expect(sai(1975).lei).toMatch(/FGTS/);
    expect(sai(1946).v.trabalho.seguroDesemprego).toBe(undefined); expect(sai(1975).v.trabalho.seguroDesemprego).toBe(undefined); expect(!!sai(2010).v.trabalho.seguroDesemprego).toBe(true);
  });
  it('quem escreve ou dança tem uma obra só: começa na do ofício, e o livro que já andava no painel antigo ainda se termina', () => {
    const A = { tipo: 'personalizar', op: { o: 'arte42', acao: 'comecar', tipo: 'livro' } } as never, B = { tipo: 'personalizar', op: { o: 'obra53', acao: 'comecar', tipo: 'livro' } } as never;
    const v = em('escritor'); v.financas.conta = 200000; expect(podeTentar(disponibilidade(v, A))).toBe(false); expect(podeTentar(disponibilidade(v, B))).toBe(true);
    comecarProjeto42(v, art42De(v)!, 'livro', 'O antigo'); expect(podeTentar(disponibilidade(v, B))).toBe(false);
    const et = opcoesDaEtapa42('livro', 0, 2022)[0].id; expect(podeTentar(disponibilidade(v, { tipo: 'personalizar', op: { o: 'arte42', acao: 'etapa', escolha: et } } as never))).toBe(true);
  });
  it('a bolsa de pesquisa acaba no prazo, não "mingua"', () => { for (let s = 0; s < 30; s++) { const v = em('pesquisador', 0); v.t += 12; processarTrabalho(v, criarRng(s)); expect(v.trabalho.atual, String(s)).toBeDefined(); } });
  it('o degrau de quem vive de encomenda aumenta a renda, e o aumento fica no ano seguinte', () => {
    const v = em('ilustrador'), w = structuredClone(v); obra53De(v)!.degrau = 2; obra53De(w);
    for (const y of [v, w]) { y.trabalho.atual!.clientela = 50; y.t += 12; processarTrabalho(y, criarRng(4)); }
    expect(v.trabalho.atual!.salario).toBeGreaterThan(w.trabalho.atual!.salario * 1.15);
  });
  it('sair da companhia corta a renda pela metade, e a volta não dobra o que já tinha voltado', () => {
    const v = em('bailarino'); obra53De(v); const cheio = v.trabalho.atual!.salario;
    fazerObra53(v, { o: 'obra53', acao: 'especial', id: 'independente' }); v.t += 12; processarTrabalho(v, criarRng(5));
    expect(v.trabalho.atual!.salario).toBeLessThan(cheio * 0.8);
    const x = obra53De(v)!; x.degrau = 3; for (let k = 0; k < 40 && x.vinculo !== 'companhia'; k++) { x.feitos.push({ titulo: 't' + k, tipo: 'temporada', ano: 1, resultado: 'fracasso', texto: '' }); fazerObra53(v, { o: 'obra53', acao: 'especial', id: 'companhia' }); }
    expect(x.vinculo).toBe('companhia'); expect(v.trabalho.atual!.salario).toBeLessThan(cheio * 1.5);
  });
  it('Carreira diz o degrau da obra, no gênero certo, e não "é o topo" a quem acabou de entrar', () => {
    const v = em('escritor'); v.eu.genero = 'feminino'; expect(horizonte(v)).toMatch(/autora inédita/i); expect(horizonte(v)).not.toMatch(/topo/);
    expect(horizonte(em('bailarino'))).toMatch(/solista/i);
  });
  it('os títulos dos livros não voltam, e a encomenda respeita a época', () => {
    const v = em('escritor'); const vistos = new Set<string>();
    for (let k = 0; k < 30; k++) { const x = obra53De(v)!; const t = PROJETOS53.escrita[0].titulo(v, x, criarRng(k)).titulo; expect(vistos.has(t), t).toBe(false); vistos.add(t); x.feitos.push({ titulo: t, tipo: 'livro', ano: 2000, resultado: 'morno', texto: '' }); }
    const d = em('designer'); const recuo = (anoDe(d.t) - 1955) * 12; d.t -= recuo; d.eu.tNasc -= recuo; const y = obra53De(d)!;
    for (let k = 0; k < 40; k++) expect(PROJETOS53.visual[0].titulo(d, y, criarRng(k)).titulo).not.toBe('O site');
  });
  it('o livro que repercute não vira convite para subir ao palco', () => {
    for (let k = 0; k < 25; k++) { const v = em('escritor'); v.t += k * 12; saber(v, 'escrita', 95); lancarObra(v, criarRng(k), { linguagem: 'escrita', critica: 0.4 }); expect(v.caminhos.oportunidades.some(o => o.tipo === 'edital_cultura')).toBe(false); }
  });
});
