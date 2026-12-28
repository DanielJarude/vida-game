/**
 * Dinheiro e lugares · Cidade: onde se vive — o custo, os salários, o transporte, o seu
 * trajeto — e de onde se muda de cidade, sabendo antes o que fica para trás.
 * As lojas (imobiliária, concessionária, banco, óticas) moram em Compras.
 */

import { ondeDaRotina } from '../../motor/sistemas/rotinasSociais';
import { trilhoDaCidade, trilhoAindaNaoAbriu } from '../../motor/eras/base/cidades';
import { type QualLugar } from './material/Lugares';
import { lojasDaVida } from '../../motor/sistemas/lojas';
import { fachadaDoLugar } from './Compras';
import { Fachada } from '../ilustracao/Fachada';
import { lazy, Suspense, useMemo, useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { vocacoesEmPalavras14 } from '../../motor/dados14/cidades/municipios14';
import { cidadesNoMapa, economiaLocal, municipio, nomeDaDivisao, nomeLugar, siglaDaDivisao } from '../../motor/dados/lugares';
import { perfilDoPais } from '../../motor/mundo/registro';
import { CustoDeViverAqui, MudarDePais } from './Mundo';
import { consequenciasDaMudanca, custoDeMudanca } from '../../motor/sistemas/processos';
import { BotaoAcao, Folio, Percurso, Secao } from '../comum';
import { instituicaoAtual } from '../../motor/sistemas/formacao';
import { redeDeSaude } from '../../motor/sistemas/saude';
import { modeloRotina, nomeDaRotina } from '../../motor/sistemas/rotinas';
import { anoDe } from '../../motor/tempo';
import { deslocamento, NOME_MODO, tempoEmPalavras } from '../../motor/sistemas/transporte';
import { lugarDescrito, dinheiroCurto } from '../apresentar';
import { foraAgora74 } from '../v71/agora74';
import '../material.css';

interface Props { vida: Vida; agir: (a: Acao) => boolean }

const PERFIL: Record<string, string> = { metropole: 'uma metrópole', metropolitana: 'uma cidade colada numa metrópole', capital: 'uma capital de estado', polo: 'uma cidade média, polo da região', pequena: 'uma cidade pequena do interior' };

const CidadeDeFora74 = lazy(() => import('../v71/CidadeDeFora74'));
export function Cidade(p: Props & { irCompras?: () => void; abrir?: (l: QualLugar) => void }) {
  return foraAgora74(p.vida) ? <Suspense fallback={null}><CidadeDeFora74 vida={p.vida} agir={p.agir} /></Suspense> : <CidadeDeCasa {...p} />;
}
function CidadeDeCasa({ vida, agir, irCompras, abrir }: Props & { irCompras?: () => void; abrir?: (l: QualLugar) => void }) {
  const i = idade(vida);
  const m = municipio(vida.moradia.municipioId);
  const ec = economiaLocal(m.id);
  const anos = Math.max(0, Math.floor((vida.t - (vida.fatos['chegou_cidade'] ?? vida.eu.tNasc)) / 12));
  const desl = deslocamento(vida);
  return (
    <div className="cidade material">
      <Folio compacto kicker={<>onde você vive · {siglaDaDivisao(m)}</>} titulo={m.nome} lede={`${PERFIL[m.perfil] ?? 'uma cidade'}${m.capital ? ' — a capital' : ''}. ${anos >= 1 ? `Você vive aqui há ${anos} ${anos === 1 ? 'ano' : 'anos'}.` : 'Você chegou há pouco.'}`} />
      <dl className="dados cidade__dados">
        <div className="dado"><dt>Custo de vida</dt><dd>{ec.custo > 1.15 ? 'alto' : ec.custo < 0.9 ? 'baixo' : 'médio'}</dd></div>
        <div className="dado"><dt>Salários</dt><dd>{ec.salario > 1.1 ? 'acima da média' : ec.salario < 0.9 ? 'abaixo da média' : 'na média'}</dd></div>
        <div className="dado"><dt>Aluguel de referência</dt><dd>{dinheiroCurto(ec.aluguel)}/mês</dd></div>
        <div className="dado"><dt>Transporte público</dt><dd>{ec.transporte === 'bom' ? 'bom: dá para viver sem carro' : ec.transporte === 'ruim' ? 'fraco: o ônibus demora' : 'razoável'}{(() => { const tr = vida.era ? trilhoDaCidade(vida.moradia.municipioId) : undefined; if (!tr) return null; const a = trilhoAindaNaoAbriu(vida.moradia.municipioId); return <small> · {a !== undefined ? `${tr.nome} ainda não existe (abre em ${a})` : `com ${tr.nome} (desde ${tr.de[0]})`}</small>; })()}</dd></div>
        {vocacoesEmPalavras14(m.id).length > 0 && <div className="dado"><dt>O que a cidade faz</dt><dd>{vocacoesEmPalavras14(m.id).join(', ')} — vagas mais comuns nessas áreas</dd></div>}
        {desl && <div className="dado"><dt>O seu trajeto</dt><dd>{NOME_MODO[desl.modo]}{desl.nomeVeiculo ? ` (${desl.nomeVeiculo})` : ''} · {tempoEmPalavras(desl.minutos)}</dd></div>}
      </dl>
      <CustoDeViverAqui vida={vida} />
      <SeusLugares vida={vida} />
      <NaCidade vida={vida} />

      <p className="nota">{i >= 12 ? 'A imobiliária, a concessionária, o banco, as lojas e o abrigo de animais ficam em ' : 'Por enquanto, a cidade é o caminho da escola e a rua de casa. As lojas ficam em '}{irCompras ? <button type="button" className="link" onClick={irCompras}>Dinheiro e lugares · Compras →</button> : 'Dinheiro e lugares · Compras'}.</p>
      {abrir && i >= 10 && (
        <Secao titulo="Lojas da cidade" recolhivel aberta={false}>
          <ul className="lugares">
            {/* 12.4.1: as lojas da vida que existem nesta cidade (`dados/lojas`); o resto, pela internet, em Compras. */}
            {lojasDaVida(vida).filter(e => e.tipo !== 'online').map(e => (
              <li key={e.id}>
                <button type="button" className="lugar-botao" onClick={() => abrir(`loja:${e.id}`)}>
                  <Fachada lugar={fachadaDoLugar(`loja:${e.id}`)} recorte largura={64} className="lugar-botao__fachada" />
                  <span className="lugar-botao__nome">{e.nome}</span>
                  <span className="lugar-botao__oque">{e.tipo === 'departamento' ? `Loja de departamento · aqui em ${m.nome}` : `Aqui em ${m.nome}`}</span>
                </button>
              </li>
            ))}
          </ul>
        </Secao>
      )}
      {i >= 18 && <Mudar vida={vida} agir={agir} />}
      {i >= 18 && <MudarDePais vida={vida} agir={agir} />}
    </div>
  );
}

/**
 * REWORK 7 — os lugares desta vida na cidade: onde estuda, onde trabalha, onde pratica o que pratica, onde se trata.
 * Cada um é o que o motor já sabe (a instituição, o empregador, a rotina, a rede de saúde do país) — a cidade deixa de
 * ser só uma tabela de custo.
 */
function SeusLugares({ vida }: { vida: Vida }) {
  const inst = instituicaoAtual(vida);
  const e = vida.trabalho.atual;
  const saude = redeDeSaude(vida);
  const lugares: { rotulo: string; texto: string }[] = [];
  if (inst) lugares.push({ rotulo: 'Estuda', texto: inst.nome });
  if (e && e.municipioId === vida.moradia.municipioId) lugares.push({ rotulo: 'Trabalha', texto: e.empregador.replace(/^(o|a|os|as) /, x => x.toUpperCase()) });
  for (const r of vida.rotinas) { const onde = ondeDaRotina(vida, r.id); const m = modeloRotina(r.id); if (onde && m && lugares.length < 7) lugares.push({ rotulo: nomeDaRotina(vida, m), texto: onde.charAt(0).toUpperCase() + onde.slice(1) }); }
  lugares.push({ rotulo: 'Saúde', texto: `${saude.nome}${vida.financas.planoDeSaude ? ' · e o plano de saúde' : ''}` });
  return (
    <section className="seus-lugares" aria-labelledby="seus-lugares">
      <h2 id="seus-lugares" className="secao-fio">Os seus lugares aqui</h2>
      <dl className="dados">{lugares.map((x, k) => <div key={k} className="dado"><dt>{x.rotulo}</dt><dd>{x.texto}</dd></div>)}</dl>
    </section>
  );
}

/** O que a cidade viveu nos últimos anos (a festa, a obra, a crise): os acontecimentos do mundo que são DAQUI. */
function NaCidade({ vida }: { vida: Vida }) {
  const locais = vida.biografia.filter(x => !x.escolha && vida.t - x.t <= 60 && ((x.fato?.tipo === 'mundo' && x.fato.dados.categoria === 'cidade') || x.tema === 'lugar')).slice(-5).reverse();
  if (!locais.length) return null;
  return (
    <section className="na-cidade" aria-labelledby="na-cidade">
      <h2 id="na-cidade" className="secao-fio">Na cidade, nos últimos anos</h2>
      <Percurso rotulo="O que a cidade viveu" passos={locais.map(x => ({ chave: x.id, quando: anoDe(x.t), texto: x.texto, peso: x.relevancia === 'marco' ? 2 : 1 }))} />
    </section>
  );
}

/** Mudar de cidade: o destino e, ANTES de mudar, o que acontece com esta vida. */
function Mudar({ vida, agir }: Props) {
  const [uf, setUf] = useState('');
  const [destino, setDestino] = useState('');
  // As cidades do país onde se mora (mudar de país é outra seção: `MudarDePais`).
  const pais = municipio(vida.moradia.municipioId).pais;
  const doPais = cidadesNoMapa(pais);
  const ufs = useMemo(() => [...new Set(doPais.map(m => m.uf))].map(u => ({ u, nome: nomeDaDivisao(doPais.find(m => m.uf === u)!) })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')), [doPais]);
  const cidades = doPais.filter(m => m.uf === uf && m.id !== vida.moradia.municipioId);
  const tipo = perfilDoPais(pais).divisao.tipo[0];
  const aqui = economiaLocal(vida.moradia.municipioId);
  const efeitos = destino ? consequenciasDaMudanca(vida, destino) : [];
  return (
    <Secao titulo="Mudar de cidade" recolhivel aberta={false}>
      <p className="nota">Mudar leva quem mora com você e deixa o resto para trás. Escolha o destino para ver, antes, o que muda.</p>
      <div className="campos-linha">
        <label className="campo">
          <span className="campo__rotulo">{tipo.charAt(0).toUpperCase() + tipo.slice(1)}</span>
          <select value={uf} onChange={e => { setUf(e.target.value); setDestino(''); }}>
            <option value="">Escolha</option>
            {ufs.map(x => <option key={x.u} value={x.u}>{x.nome}</option>)}
          </select>
        </label>
        <label className="campo">
          <span className="campo__rotulo">Cidade</span>
          <select value={destino} onChange={e => setDestino(e.target.value)} disabled={!uf}>
            <option value="">Escolha</option>
            {cidades.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
          </select>
        </label>
      </div>
      {destino && (
        <>
          <p className="nota">{lugarDescrito(destino)}. Custo de vida {economiaLocal(destino).custo > aqui.custo ? 'maior' : 'menor'} que o daqui; salários {economiaLocal(destino).salario > aqui.salario ? 'maiores' : 'menores'}; aluguel de referência {dinheiroCurto(economiaLocal(destino).aluguel)} (aqui, {dinheiroCurto(aqui.aluguel)}). A mudança custa cerca de {dinheiroCurto(custoDeMudanca(vida.moradia.municipioId, destino))}.</p>
          {efeitos.length > 0 && (
            <div className="consequencias">
              <p className="consequencias__titulo">Se você se mudar para {nomeLugar(destino)}:</p>
              <ul>{efeitos.map((x, k) => <li key={k}>{x}</li>)}</ul>
            </div>
          )}
          <BotaoAcao vida={vida} acao={{ tipo: 'mudar_cidade', municipioId: destino }} agir={agir} aoAgir={() => { setUf(''); setDestino(''); }}>Mudar para {nomeLugar(destino)}</BotaoAcao>
        </>
      )}
    </Secao>
  );
}
