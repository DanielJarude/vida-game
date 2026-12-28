/**
 * VIDA 73 — A BUSCA FORA DAS PRATELEIRAS: veículos, caminhões, bichos, peças de coleção e os lugares de Compras (a
 * imobiliária, o banco…). Antes, a busca só achava roupa e objeto. Cada achado abre já na página dele.
 */
import type { ReactNode } from 'react';
import type { Vida } from '../../motor/tipos';
import { idade } from '../../motor/nucleo';
import { normalizarBusca } from '../../motor/sistemas/lojas';
import { filtrarComCorrecao55 } from '../../motor/v55/buscaParecida55';
import { animaisDoAbrigo, catalogoDeVeiculos, lojaNaCidade, ofertaDeVeiculo, ofertasDePets, type OfertaVeiculo } from '../../motor/sistemas/mercado';
import { formaDaVersao, modeloVeiculo, nomeDaVersao, versaoVeiculo, NOME_FORMA } from '../../motor/dados/bens';
import { fichaDoVeiculo } from '../../motor/sistemas/vitrineDeVeiculos36';
import { LOJAS_DE_COLECAO, NOME_CATEGORIA_COLECAO, type LojaDeColecao } from '../../motor/dados/colecionaveis';
import { lojaDeColecaoNaCidade, ofertasDeColecao } from '../../motor/sistemas/colecao';
import { lojaDeExoticosNaCidade, ofertasExoticas } from '../../motor/sistemas/exoticos';
import { palavraDoBicho } from '../../motor/dados/animais';
import { anoDe } from '../../motor/tempo';
import { pesadosAVenda66 } from '../v66/Pesados66';
import { DesenhoPesado66 } from '../v66/DesenhoPesado66';
import { DesenhoVeiculo } from '../jogo/material/Desenhos';
import { Retrato } from '../avatar/Retrato';
import { dinheiroCurto } from '../leituraMaterial';
import { abrirNoProduto69 } from '../v69/loja/estado69';
import type { QualLugar } from '../jogo/material/Lugares';

interface Achado { chave: string; nome: string; sub: string; busca: string; preco?: number; semPreco?: string; lugar: QualLugar; loja: string; produto: string; img: () => ReactNode }
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function catalogo(v: Vida): Achado[] {
  const i = idade(v), cidade = v.moradia.municipioId, out: Achado[] = [];
  const LOJAS: { l: OfertaVeiculo['lugar']; nome: string; min: number; tem: boolean }[] = [
    { l: 'concessionaria', nome: 'concessionária', min: 18, tem: true }, { l: 'usados', nome: 'carros usados', min: 18, tem: true }, { l: 'motos', nome: 'motos e bicicletas', min: 8, tem: true },
    { l: 'nautica', nome: 'loja náutica', min: 18, tem: lojaNaCidade(cidade, 'nautica') }, { l: 'aeroclube', nome: 'aeroclube', min: 18, tem: lojaNaCidade(cidade, 'aeroclube') }, { l: 'colecionador', nome: 'garagem de colecionador', min: 18, tem: lojaNaCidade(cidade, 'colecionador') }
  ];
  for (const { l, nome, min, tem } of LOJAS) {
    if (!tem || i < min) continue;
    for (const x of catalogoDeVeiculos(v, l)) {
      const o = ofertaDeVeiculo(v, x.id) ?? x, ver = versaoVeiculo(o.versaoId), forma = formaDaVersao(ver, o.modeloId), f = fichaDoVeiculo(o);
      out.push({ chave: `v:${o.id}`, nome: ver ? nomeDaVersao(ver) : cap(modeloVeiculo(o.modeloId).nome), sub: `${o.anoFabricacao} · ${o.usado ? 'usado' : 'zero km'} · ${nome}`, busca: `${f.classe} ${f.categoria} ${NOME_FORMA[forma]} ${modeloVeiculo(o.modeloId).categoria} ${o.usado ? 'usado usada' : 'novo nova zero'}`,
        preco: o.preco, lugar: l as QualLugar, loja: `veiculos:${l}`, produto: o.id, img: () => <DesenhoVeiculo forma={forma} semente={o.versaoId ?? o.modeloId} versaoId={o.versaoId} cor={o.cor} estado={o.estado} largura={72} /> });
    }
  }
  if (i < 18) return out;
  for (const m of pesadosAVenda66(v)) out.push({ chave: `p:${m.id}`, nome: cap(m.nome), sub: 'caminhões e ônibus', busca: `${m.descricao} ${m.uso === 'carga' ? 'caminhao carga' : 'onibus van passageiros'}`, semPreco: 'ver preços', lugar: 'pesados', loja: 'pesados', produto: m.id, img: () => <DesenhoPesado66 modelo={m.id} anoFab={anoDe(v.t)} largura={72} /> });
  const bicho = (b: { id: string; especie: Parameters<typeof palavraDoBicho>[0]; genero: 'masculino' | 'feminino' }) => () => <Retrato visual={undefined} genero={b.genero} idade={2} semente={b.id} tamanho={52} especie={b.especie} rotulo="" />;
  for (const a of animaisDoAbrigo(v)) out.push({ chave: `a:${a.id}`, nome: a.nome, sub: `${palavraDoBicho(a.especie, a.genero, false)} · abrigo`, busca: `${palavraDoBicho(a.especie, a.genero, false)} ${a.especie} bicho animal pet adotar`, semPreco: 'adoção', lugar: 'abrigo', loja: 'abrigo', produto: a.id, img: bicho(a) });
  for (const o of ofertasDePets(v)) out.push({ chave: `b:${o.id}`, nome: cap(palavraDoBicho(o.especie, o.genero, false)), sub: 'loja de animais', busca: `${o.especie} bicho animal pet`, preco: o.preco, lugar: 'pets', loja: 'pets', produto: o.id, img: bicho(o) });
  if (lojaDeExoticosNaCidade(cidade)) for (const o of ofertasExoticas(v)) out.push({ chave: `e:${o.id}`, nome: cap(palavraDoBicho(o.especie, o.genero, false)), sub: 'animais exóticos', busca: `${o.especie} bicho animal exotico`, preco: o.preco + o.licenca, lugar: 'exoticos', loja: 'exoticos', produto: o.id, img: bicho(o) });
  for (const l of Object.keys(LOJAS_DE_COLECAO) as LojaDeColecao[]) {
    if (!lojaDeColecaoNaCidade(cidade, l)) continue;
    for (const o of ofertasDeColecao(v, l)) out.push({ chave: `c:${l}:${o.id}`, nome: cap(o.nome), sub: LOJAS_DE_COLECAO[l].nome.toLowerCase(), busca: `${o.fabricante ?? ''} ${o.material ?? ''} ${NOME_CATEGORIA_COLECAO[o.categoria].varios} colecao luxo`, preco: o.preco, lugar: l as QualLugar, loja: `colecao:${l}`, produto: o.id, img: () => <span className="busca-compras__selo">{cap(NOME_CATEGORIA_COLECAO[o.categoria].um).slice(0, 1)}</span> });
  }
  return out;
}

// O catálogo só muda com o ano e a cidade: digitar não o refaz.
let guardado: { chave: string; lista: Achado[] } | undefined;
/** O que a busca acha fora das prateleiras: o nome conta antes da descrição; o mais barato primeiro. */
export function acharForaDasPrateleiras73(v: Vida, texto: string, faixa?: { min?: number; max?: number }): Achado[] {
  const q = normalizarBusca(texto);
  if (q.length < 2) return [];
  const chave = `${v.id}|${v.t}|${v.moradia.municipioId}|${Object.keys(v.fatos).length}`;
  if (guardado?.chave !== chave) guardado = { chave, lista: catalogo(v) };
  // "carros" acha "carro": o plural simples não esconde nada.
  const termos = q.split(/\s+/).map(t => (t.length > 4 ? t.replace(/s$/, '') : t));
  const nome = (x: Achado) => normalizarBusca(x.nome), tudo = (x: Achado) => normalizarBusca(`${x.nome} ${x.sub} ${x.busca}`);
  const temPalavra = (t: string, termo: string) => t.split(/[\s,.()/-]+/).some(w => w.startsWith(termo));
  return filtrarComCorrecao55(guardado.lista, q, tudo, x => termos.every(t => temPalavra(tudo(x), t)))
    .filter(x => (faixa?.min === undefined || (x.preco ?? 0) >= faixa.min) && (faixa?.max === undefined || (x.preco ?? 0) <= faixa.max))
    .sort((a, b) => Number(termos.every(t => temPalavra(nome(b), t))) - Number(termos.every(t => temPalavra(nome(a), t))) || (a.preco ?? 0) - (b.preco ?? 0));
}

export function Achados73({ vida, lista, abrir }: { vida: Vida; lista: Achado[]; abrir: (l: QualLugar) => void }) {
  return (
    <ul className="busca-compras__lista" aria-label="Veículos, bichos e coleção">
      {lista.map(x => (
        <li key={x.chave} className="busca-compras__item" data-achado73={x.chave}>
          <span className="busca-compras__desenho" aria-hidden>{x.img()}</span>
          <span className="busca-compras__texto"><strong>{x.nome}</strong><span className="nota">{x.sub}</span></span>
          <span className="oferta__preco">{x.preco !== undefined ? dinheiroCurto(x.preco) : x.semPreco}</span>
          <button type="button" className="botao botao--secundario" aria-label={`Ver ${x.nome}`} onClick={() => { abrirNoProduto69(vida.id, x.loja, x.produto); abrir(x.lugar); }}>Ver</button>
        </li>
      ))}
    </ul>
  );
}
