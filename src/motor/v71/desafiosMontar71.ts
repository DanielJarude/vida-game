/**
 * VIDA 71 · A SITUAÇÃO DE PARTIDA DAS OITO VIDAS DESAFIO NOVAS: a pessoa chega vivida ano a ano (`v70/desafios70`) e aqui a
 * frente é posta em pé com as peças dela mesma: o convite do intercâmbio, a obra na garagem, a cozinha, a expedição.
 */
import type { Empresa, Pessoa, Vida } from '../tipos';
import { desafio70, type Desafio70, type DesafioId70 } from '../dados/desafios70';
import { filhos, irmaos, lembrarCom, mae, moraCom, pai, parceiro, parentes } from '../nucleo';
import { criarPessoa, vincular } from '../pessoas';
import { clamp, rngDe, type Rng } from '../rng';
import { ocupacao } from '../dados/ocupacoes';
import { modeloMoradia } from '../dados/bens';
import { contratar } from '../sistemas/trabalho';
import { abrirEmpresa } from '../sistemas/empresas';
import { precoDeImovel } from '../sistemas/mercado';
import { u71 } from '../sistemas/parqueConta71';
import '../sistemas/extrasCarregar71';
import { lar71 } from './dados/jovemBase71';
import { convidar71, podeIntercambio71 } from '../sistemas/fora71';
import { fazerIntercambio71, objetos71 } from './intercambio71';
import { destino71 } from './dados/destinos71';
import { fazerRestauro71, obra71 } from './restauro71';
import { chefDe71, fazerChef71 } from './chef71';
import { dispInventor71, ofertas71 } from './inventor71';
import { estadoArq71, type OpArqueologia71 } from './arqueologia71';
import { ALUGUEL71, CARNE71 } from './desafios71';
import { contar, crianca, divida, morar, perder, semTrabalho, solteiro, trabalhou } from '../v70/desafios70';
import { fazerExtra38 } from '../sistemas/extras38';

type Estado = NonNullable<Vida['desafio70']>;
/** Marca de que a situação não coube na vida que nasceu. */
export const NAO_COUBE71 = '-';

export function serve71(v: Vida, id: DesafioId70): boolean {
  if (v.moradia.municipioId !== desafio70(id)!.municipioId) return false; // mudou de cidade no caminho: a situação é daquele lugar
  if (Object.keys(v.dependencias14?.lista ?? {}).length) return false; // uma outra história, que pediria o desafio inteiro
  const escola = !!v.educacao.basica && v.moradia.tipo === 'pais' && !v.moradia.acolhimento, livre = !filhos(v).length && parceiro(v)?.vin.romance?.estagio !== 'casamento';
  switch (id) {
    case 'enderecos': return escola && !!mae(v)?.vivo && !!pai(v)?.vivo && moraCom(v).includes(mae(v)!) && pai(v)!.municipioId === v.moradia.municipioId;
    case 'junho': return escola && podeIntercambio71(v);
    case 'galpao': case 'estrela': case 'agua': return livre;
    case 'verba': case 'parque': return v.corpo.saude >= 45;
    default: return true;
  }
}
const casaSua = (v: Vida, modeloId: string, bairro: string, anos: number) => {
  const m = modeloMoradia(modeloId), mun = v.moradia.municipioId, valor = precoDeImovel(v, m, mun), id = `i${v.seq++}`;
  v.financas.bens = [...v.financas.bens.filter(b => b.tipo !== 'imovel'), { id, tipo: 'imovel', modeloId, nome: m.nome, valor, precoPago: valor, tCompra: v.t - anos * 12, municipioId: mun, estado: 74, bairro, dono: 'eu', historia: [{ t: v.t - anos * 12, texto: 'Comprada em prestações.' }] }];
  v.moradia = { tipo: 'propria', municipioId: mun, imovelId: id, modeloId, aluguel: 0, padrao: m.padrao, tInicio: v.t - anos * 12, bairro, aceitaPet: true };
};
const formar = (v: Vida, cursoId: string, nome: string, area: string, anos: number) => {
  v.educacao.escolaridade = 'superior'; v.educacao.matricula = undefined;
  v.educacao.concluidos.push({ cursoId, nome, nivel: 'superior', area, tFim: v.t - anos * 12, instituicao: 'Universidade Federal' } as never);
};

export function montar71(v: Vida, r: Rng, e: Estado, d: Desafio70): void {
  const mun = v.moradia.municipioId;
  switch (d.id) {
    case 'enderecos': {
      const m = mae(v)!, p = pai(v)!;
      m.parceiroId = undefined; p.parceiroId = undefined;
      const vp = v.vinculos[p.id], vm = v.vinculos[m.id];
      vp.convivio = vp.convivio.filter(c => c !== 'casa');
      for (const x of [vp, vm]) { x.proximidade = Math.max(50, Math.min(62, x.proximidade)); x.confianca = Math.max(45, x.confianca); }
      v.fatos[`saiu_de_casa_${p.id}`] = v.t - 12; e.tom = 20;
      contar(v, `Seus pais se separaram há um ano. ${p.nome} foi morar do outro lado da cidade, e o caderno está sempre na outra casa.`, 'familia', [m.id, p.id]);
      if (lar71(v) !== 'duas') e.alvo = NAO_COUBE71;
      break;
    }
    case 'junho': {
      v.financas.conta = Math.min(1900, v.financas.conta); v.intercambio71 = undefined; convidar71(v, 'escola');
      const c = v.intercambio71 as Vida['intercambio71'], dest = destino71('belfast')!, tem = objetos71(v, dest).map(o => o.id);
      if (!c?.convite || tem.length < 3) { e.alvo = NAO_COUBE71; break; }
      c.convite.sim = ['bolsa'];
      fazerIntercambio71(v, { o: 'intercambio71', acao: 'partir', dest: dest.id, paga: 'bolsa', mala: ['dic', ...tem.filter(x => x !== 'dic')].slice(0, 3) });
      const g = v.intercambio71!.atual!.gente;
      ['Moira', 'Declan', 'Aoife'].forEach((n, k) => { v.pessoas[g[k]].nome = n; });
      // A crônica da partida saiu com o nome sorteado: a casa é a da Moira.
      const b = v.biografia[v.biografia.length - 1]; b.texto = b.texto.replace(/na casa de [^.]+\./, 'na casa de Moira.');
      break;
    }
    case 'galpao': {
      solteiro(v);
      const av = parentes(v, 'avo').find(p => p.genero === 'masculino') ?? (() => { const p = criarPessoa(v, r, { idade: 81, genero: 'masculino', municipioId: mun, sobrenome: v.eu.sobrenome }); vincular(v, p, { parentesco: 'avo', origem: 'familia', proximidade: 74 }); return p; })();
      if (av.vivo) perder(v, av, 0);
      semTrabalho(v); contratar(v, rngDe(v.id, 'galpao71'), ocupacao('mecanico'), 'indicacao'); v.trabalho.historico = []; trabalhou(v, 'mecanico', 'uma oficina de bairro', v.t - 48, v.t, 'trocou de oficina');
      if (!v.trabalho.licencas.includes('cnh')) v.trabalho.licencas.push('cnh');
      const id = `ve${v.seq++}`;
      v.financas.bens.push({ id, tipo: 'veiculo', modeloId: 'classico', versaoId: 'epm_chevrolet_master', nome: 'Chevrolet Master', valor: 6000, precoPago: 0, tCompra: v.t, estado: 18, anoFabricacao: 1933, usado: true, herdado: true, parado: true, dono: 'eu', cor: '#26262a', corNome: 'preto', historia: [{ t: v.t, texto: `Era de ${av.nome}, que desmontou inteiro e não teve tempo de montar.` }] } as never);
      fazerRestauro71(v, { o: 'restauro71', acao: 'abrir', bem: id });
      const o = obra71(v)!; o.origem = 'avo'; o.quem = av.id; o.hist = 39;
      fazerRestauro71(v, { o: 'restauro71', acao: 'jeito', pressa: true });
      for (const k of ['lataria', 'motor', 'eletrica', 'interior'] as const) { o.partes[k]!.est = Math.round(clamp(o.partes[k]!.est, 14, 40)); fazerRestauro71(v, { o: 'restauro71', acao: 'tirar', parte: k }); }
      o.m = 0; v.financas.conta = 4200; e.alvo = id;
      divida(v, 3500, 0.01, 10, ALUGUEL71, 'acordo');
      contar(v, `${av.nome} deixou a chave do galpão, um carro de 1933 em mil pedaços e cinco meses de aluguel.`, 'familia', [av.id]);
      break;
    }
    case 'estrela': {
      semTrabalho(v); v.trabalho.historico = []; trabalhou(v, 'cozinheiro', 'um restaurante no centro', v.t - 132, v.t - 48, 'foi ser subchefe'); trabalhou(v, 'cozinheiro', 'a casa onde você ainda está', v.t - 48, v.t, 'assumiu a cozinha');
      contratar(v, rngDe(v.id, 'estrela71'), ocupacao('chef'), 'oportunidade');
      fazerChef71(v, { o: 'chef71', acao: 'comecar' });
      const h = chefDe71(v); if (!h) { e.alvo = NAO_COUBE71; break; }
      h.rep = 36; h.dono = 50; v.financas.conta = Math.max(6000, Math.min(15000, v.financas.conta));
      contar(v, 'O chef tirou o avental às oito da noite e saiu pela porta da frente. Ficaram sessenta mesas, a equipe e você.', 'trabalho');
      break;
    }
    case 'agua': {
      solteiro(v); semTrabalho(v);
      const ex = criarPessoa(v, r, { idade: 41, genero: 'masculino', municipioId: 'florianopolis-sc' }), vx = vincular(v, ex, { origem: 'romance', proximidade: 22, estagio: 'conhecido' });
      vx.tInicio = v.t - 190; vx.romance = { estagio: 'ex', tEstagio: v.t - 60, tInicio: v.t - 190, envolvimento: 5 };
      const a = crianca(v, r, 11, 'feminino', ex.id), b = crianca(v, r, 7, 'masculino', ex.id);
      v.trabalho.historico = []; trabalhou(v, 'operador_confeccao', 'uma confecção na beira do rio', v.t - 110, v.t, 'a água levou as máquinas');
      v.financas.bens = []; v.financas.conta = 2600; divida(v, 19000, 0.01, 60, CARNE71, 'cartao'); v.financas.dividas[0].parcela = 0; v.financas.negativado = true; v.fatos['negativado_desde'] = v.t; v.fatos['ja_foi_negativado'] = v.t;
      morar(v, { tipo: 'cedida', municipioId: mun, aluguel: 0, padrao: 1, tInicio: v.t, bairro: 'no ginásio da escola' });
      for (const p of [a, b]) v.vinculos[p.id].convivio = ['casa'];
      v.desastre71 = { desde: v.t, passados: [{ t: v.t, perigo: 'enchente', forma: 'agua', municipioId: mun, cota: 160, fim: 'A água passou da altura do relógio da cozinha.' }] } as never;
      contar(v, `O rio entrou de madrugada. Ficou a parede da cozinha, com a marca na altura do relógio. ${a.nome} e ${b.nome} dormem com você no ginásio.`, 'casa', [a.id, b.id]);
      break;
    }
    case 'patente': {
      semTrabalho(v); v.trabalho.historico = []; trabalhou(v, 'operador_producao', 'uma fábrica de refrigeradores', v.t - 240, v.t, 'a linha fechou');
      v.trabalho.experiencia['mecanica'] = Math.max(v.trabalho.experiencia['mecanica'] ?? 0, 36);
      if (v.moradia.tipo !== 'propria' || !modeloMoradia(v.moradia.modeloId ?? 'kitnet').casa) casaSua(v, 'casa_2q', 'num bairro de operários', 14);
      v.financas.conta = 46000; v.inventor71 = undefined;
      const l = ofertas71(v), o = ['ronco', 'banheiro', 'poltrona', 'chuva', 'portinha', 'pote'].map(id => l.find(x => x.inv.id === id)).find(Boolean) ?? l[0], op = { o: 'inventor71' as const, acao: 'comecar' as const, id: o?.inv.id ?? '' };
      if (!o || dispInventor71(v, op).grau !== 'permitido') { e.alvo = NAO_COUBE71; break; }
      fazerExtra38(v, op);
      contar(v, 'Vinte anos de fábrica couberam numa caixa de papelão. No fundo, dobrado em quatro, um desenho no guardanapo.', 'trabalho');
      break;
    }
    case 'verba': {
      semTrabalho(v); formar(v, 'arqueologia', 'Arqueologia', 'arqueologia', 28);
      v.trabalho.historico = []; trabalhou(v, 'arqueologo', 'a universidade', v.t - 336, v.t, 'passou a coordenar');
      contratar(v, rngDe(v.id, 'verba71'), ocupacao('arqueologo_coord'), 'oportunidade'); v.trabalho.experiencia['arqueologia'] = 336;
      v.arqueologia71 = undefined; const a = (v.arqueologia71 = estadoArq71(v)) as NonNullable<Vida['arqueologia71']>;
      a.nome = 34; a.gente.des = { ...a.gente.des, nome: 'Davi', genero: 'masculino', idade: 26 };
      a.feitas = [{ s: 'serra', t: v.t - 30, bem: false, conf: 44, hist: 18, sala: [], tem: {}, temas: 0, gasto: 20, verba: 'edital' }];
      const arq = (op: OpArqueologia71) => fazerExtra38(v, op);
      v.financas.conta = Math.max(12000, Math.min(60000, v.financas.conta));
      arq({ o: 'arqueologia71', acao: 'aceitar', s: 'barra' });
      if (!v.arqueologia71?.exp) { e.alvo = NAO_COUBE71; break; }
      arq({ o: 'arqueologia71', acao: 'verba', k: 'edital' });
      contar(v, 'Trinta anos cavando no lugar errado. Saiu a última verba, e desta vez Davi, seu aluno, também acha que é ali.', 'trabalho');
      break;
    }
    case 'parque': {
      let q: Pessoa | undefined = irmaos(v).find(p => p.genero === 'masculino' && p.vivo);
      if (!q) { q = criarPessoa(v, r, { idade: 64, genero: 'masculino', municipioId: mun, sobrenome: v.eu.sobrenome }); vincular(v, q, { parentesco: 'irmao', origem: 'familia', proximidade: 66 }); }
      perder(v, q, 1); lembrarCom(v, q.id, 'Deixou o parque para você, com o portão rangendo.', 'antigo', 3);
      semTrabalho(v); v.trabalho.historico = []; trabalhou(v, 'costureiro', 'por conta própria', v.t - 300, v.t, 'herdou um parque');
      v.financas.empresas = []; const guarda = v.financas.conta;
      abrirEmpresa(v, 'parque', false);
      const m = v.financas.empresas![0] as Empresa, p = m?.setor?.parque71; if (!p) { e.alvo = NAO_COUBE71; break; }
      v.biografia.pop(); v.financas.conta = Math.max(20000, Math.min(60000, guarda));
      m.nome = 'Parque Lombardi'; m.estado = 'operando'; m.investido = 0; m.reputacao = 38; m.qualidade = 30; m.caixa = Math.round(130000 * u71(v, m) / 1000) * 1000;
      p.desde = v.t; p.origem = 'irmao71'; p.quem = q.id; p.linhas = 4; p.preco = 15; p.equipe = 4;
      p.itens = [{ id: 1, t: 'carrossel', x: 2, y: 2, d: 44 }, { id: 2, t: 'roda', x: 0, y: 0, d: 92, lacrado: true }, { id: 3, t: 'bate', x: 4, y: 0, d: 88, lacrado: true }, { id: 4, t: 'barcas', x: 0, y: 3, d: 84, lacrado: true }, { id: 5, t: 'sombra', x: 3, y: 1, d: 0 }, { id: 6, t: 'banheiro', x: 2, y: 0, d: 0 }, { id: 7, t: 'lanche', x: 4, y: 2, d: 0 }]; p.prox = 8;
      e.alvo = m.id;
      contar(v, `${q.nome} deixou para você o parque da família, fechado há nove anos: quatro brinquedos, um que funciona, e um portão que range em fá.`, 'trabalho', [q.id]);
      break;
    }
  }
}
