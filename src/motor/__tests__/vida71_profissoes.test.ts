/** VIDA 71 · o exame das profissões: portas fechadas, degraus que a tela negava, cenas do ofício errado, textos e datas. */
import { describe, expect, it } from 'vitest';
import '../sistemas/extrasCarregar57';
import '../sistemas/extrasCarregar71';
import { adulto } from './cenarios';
import { executar } from '../acoes';
import { criarRng } from '../rng';
import type { Dominio, Vida } from '../tipos';
import { OCUPACOES, ROTULO_TRILHA, ocupacao } from '../dados/ocupacoes';
import { contratar, degrausAcima, horizonte, voceTem71 } from '../sistemas/trabalho';
import { candidatosDoAno, trajetoriaDeSituacao } from '../sistemas/situacoes';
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
  it.each([['cozinheiro', 'chef'], ['aux_creche', 'professor_infantil'], ['trabalhador_rural', 'operador_maquinas']])('de %s se chega a %s', (de, para) => {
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
  it('o porteiro não leva calote de cliente de obra; o eletricista por conta leva', () => {
    expect(cenas(em('porteiro')).filter(x => x.startsWith('obr'))).toEqual([]);
    expect(cenas(em('eletricista'))).toContain('obr125_calote_aut');
  });
  it('nenhum emprego comum fica sem cena do ofício', () => {
    const proprias = ['espaco', 'magistratura', 'ministerio_publico', 'defensoria', 'inteligencia'];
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
  for (const id of ['comentarista_esportivo', 'analista_desempenho', 'gerente_esportivo', 'analista_esports', 'aux_limpeza', 'astronauta', 'juiz_direito']) expect(em(id).trabalho.atual!.empregador, id).not.toMatch(/^uma empresa$|^o serviço público$/);
});

describe('a época', () => {
  it('em 1905 não há narrador de e-sports nem comentarista de rádio', () => {
    const v = nova('1905'); v.era = { pais: 'BR' } as never; v.t = v.t - 0; const ano = (1905 - 2024) * 12; v.t += ano;
    for (const id of ['caster_esports', 'comentarista_esportivo', 'comentarista_tv', 'analista_desempenho', 'policial_rodoviario', 'treinador_pilotos']) expect(ocupacaoAindaNaoExiste(v, id), id).toBeGreaterThan(1905);
  });
});
