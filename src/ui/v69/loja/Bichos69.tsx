/**
 * VIDA 69 · OS BICHOS na forma comum das lojas: o abrigo (adotar), a loja de animais e a de exóticos (com as instalações
 * que cada espécie pede). Nada aqui calcula regra: vem de `sistemas/mercado`, `sistemas/exoticos` e `sistemas/relevancia`.
 */
import type { ReactNode } from 'react';
import type { Especie, Vida } from '../../../motor/tipos';
import type { Acao } from '../../../motor/acoes';
import { animal, palavraDoBicho, type Animal } from '../../../motor/dados/animais';
import { economiaLocal } from '../../../motor/dados/lugares';
import { textoLocal } from '../../../motor/mundo/locais';
import { idade, idadePessoa, vinculosVivos } from '../../../motor/nucleo';
import { EXOTICOS, INSTALACOES, instalacao, lojaDeExoticosNaCidade, ofertasExoticas, precoDaInstalacao, proibidosAqui, temInstalacao } from '../../../motor/sistemas/exoticos';
import { ofertasDePets, type AnimalDoAbrigo } from '../../../motor/sistemas/mercado';
import { animaisParaVoce } from '../../../motor/sistemas/relevancia';
import { moraComFamiliaDeOrigem } from '../../../motor/sistemas/domicilio';
import { BotaoAcao } from '../../comum';
import { Retrato } from '../../avatar/Retrato';
import { dinheiroCurto } from '../../leituraMaterial';
import { Loja69, type Agir69, type Item69, type Secao69 } from './Loja69';

const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
interface Bicho { id: string; especie: Especie; genero: 'masculino' | 'feminino'; idade: number; nome: string; porte?: AnimalDoAbrigo['porte'] }
const Foto = ({ b, l }: { b: Bicho; l: number }) => <Retrato visual={undefined} genero={b.genero} idade={b.idade} semente={b.id} tamanho={l} especie={b.especie} porte={b.porte} rotulo={b.nome} />;
const GRUPOS: Record<Animal['grupo'], string> = { cao: 'Cães', gato: 'Gatos', ave: 'Aves', roedor: 'Roedores', coelho: 'Coelhos', peixe: 'Peixes', reptil: 'Répteis', mamifero: 'Pequenos mamíferos', primata: 'Primatas' } as Record<Animal['grupo'], string>;
const secoesDe = (itens: Item69[], contar?: (n: number) => string): Secao69[] => Object.entries(GRUPOS).filter(([g]) => itens.some(x => x.secoes.includes(g))).map(([id, nome]) => ({ id, nome, ...(contar ? { nota: contar(itens.filter(x => x.secoes.includes(id)).length) } : {}) }));
const Pagina = ({ foto, children }: { foto: ReactNode; children: ReactNode }) => <div className="produto69__corpo"><div className="produto69__img">{foto}</div><div className="produto69__texto">{children}</div></div>;
const Fatos = ({ l }: { l: [string, ReactNode][] }) => <dl className="produto69__fatos">{l.filter(x => x[1]).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
const anos = (n: number) => (n === 0 ? 'filhote' : `${n} ${n === 1 ? 'ano' : 'anos'}`);
const tempo = (a: Animal) => (a.semana >= 0.15 ? 'Pede tempo todo dia' : a.semana > 0 ? 'Pede um pouco de tempo' : 'Pede pouco tempo');
const espaco = (a: Animal) => (a.espaco === 'quintal' ? 'Precisa de quintal' : a.espaco === 'espaco' ? 'Precisa de espaço' : 'Cabe em qualquer casa');
const PORTE = { pequeno: 'Pequeno', medio: 'Médio', grande: 'Grande' };

export function Abrigo69({ vida, agir }: { vida: Vida; agir: Agir69 }) {
  const { para, resto } = animaisParaVoce(vida);
  const custo = economiaLocal(vida.moradia.municipioId).custo;
  const lista = [...para.map(x => x.item), ...resto];
  const motivo = (id: string) => para.find(x => x.item.id === id && x.pontos > 0)?.motivo;
  const familia = vinculosVivos(vida).filter(x => x.p.especie && !x.vin.convivio.includes('casa') && x.p.pet?.tutor !== 'eu' && x.p.municipioId === vida.moradia.municipioId && x.vin.proximidade >= 30 && idadePessoa(vida, x.p) >= 0);
  const itens: Item69[] = lista.map(a => ({
    id: a.id, nome: a.nome, secoes: [animal(a.especie).grupo], sub: `${cap(palavraDoBicho(a.especie, a.genero, false))} · ${anos(a.idade)}`, selo: motivo(a.id) ? 'Combina com você' : undefined, preco: 'Adoção',
    busca: `${palavraDoBicho(a.especie, a.genero, false)} ${a.jeito} ${a.historia}`, ofertas: [{ preco: 0 }], atr: { idade: a.idade === 0 ? 'filhote' : a.idade < 7 ? 'adulto' : 'idoso', ...(a.especie === 'cachorro' ? { porte: a.porte } : {}) },
    img: l => <Foto b={a} l={Math.min(l, 120)} />, dados: { bicho: a.id }
  }));
  return (
    <Loja69 vida={vida} agir={agir} loja="abrigo" itens={itens} secoes={secoesDe(itens, n => `${n} à espera de uma casa`)} um="bicho" varios="bichos" semPreco
      filtros={[{ id: 'idade', rotulo: 'Idade', todos: 'Todas', opcoes: [{ id: 'filhote', rotulo: 'Filhotes' }, { id: 'adulto', rotulo: 'Adultos' }, { id: 'idoso', rotulo: 'Mais velhos' }] }, { id: 'porte', rotulo: 'Porte', opcoes: Object.entries(PORTE).map(([id, rotulo]) => ({ id, rotulo })) }]}
      intro={<>
        <p className="nota">Um bicho não é um objeto: mora junto, pede tempo, ração, vacina, veterinário, e vive bem menos que a gente.{idade(vida) < 18 ? '' : ' Adotar é de graça; cuidar, não.'}</p>
        {familia.length > 0 && !moraComFamiliaDeOrigem(vida) && <div className="aviso-suave">{familia.map(x => <BotaoAcao key={x.p.id} vida={vida} acao={{ tipo: 'levar_pet', petId: x.p.id }} agir={agir} variante="discreto">{`Trazer ${x.p.nome}, que ficou na casa da família`}</BotaoAcao>)}</div>}
      </>}
      pagina={x => {
        const b = lista.find(y => y.id === x.id)!, a = animal(b.especie);
        return (
          <Pagina foto={<Foto b={b} l={200} />}>
            <p>{cap(b.jeito)}. {cap(b.historia)}.</p>
            {motivo(b.id) && <p className="nota">{motivo(b.id)}</p>}
            <div className="produto69__acoes"><BotaoAcao vida={vida} acao={{ tipo: 'adotar_pet', animalId: b.id }} agir={agir} variante="principal">Adotar</BotaoAcao></div>
            <Fatos l={[['Bicho', cap(palavraDoBicho(b.especie, b.genero, false))], ['Idade', cap(anos(b.idade))], ['Porte', b.especie === 'cachorro' && PORTE[b.porte]], ['Vive', `uns ${a.vida[0]} a ${a.vida[1]} anos`], ['Custa', `uns ${dinheiroCurto(a.custo * custo)}/mês`], ['Tempo', tempo(a)], ['Lugar', espaco(a)]]} />
          </Pagina>
        );
      }} />
  );
}

export function LojaDeAnimais69({ vida, agir }: { vida: Vida; agir: Agir69 }) {
  const lista = ofertasDePets(vida);
  const custo = economiaLocal(vida.moradia.municipioId).custo;
  if (!lista.length) return <p className="nota">Nada à venda por aqui este ano.</p>;
  const itens: Item69[] = lista.map(o => ({
    id: o.id, nome: cap(palavraDoBicho(o.especie, o.genero, false)), secoes: [animal(o.especie).grupo], sub: `Uns ${dinheiroCurto(animal(o.especie).custo * custo)}/mês`, selo: o.documentos ? 'Com documento' : undefined,
    busca: animal(o.especie).descricao, ofertas: [{ preco: o.preco }], img: l => <Foto b={o} l={Math.min(l, 120)} />, dados: { bicho: o.id }
  }));
  return (
    <Loja69 vida={vida} agir={agir} loja="pets" itens={itens} secoes={secoesDe(itens)} um="bicho" varios="bichos"
      intro={<p className="nota">Aqui só se vende o que a lei permite: aves domésticas, roedores, coelhos, peixes, e silvestres de criadouro autorizado {textoLocal(vida, 'orgaoAmbiental').replace(/^o /, 'pelo ').replace(/^a /, 'pela ')}, com nota fiscal e marcação. Bicho tirado do mato não se compra: é crime ({textoLocal(vida, 'leiDeFauna')}).</p>}
      pagina={x => {
        const o = lista.find(y => y.id === x.id)!, a = animal(o.especie);
        return (
          <Pagina foto={<Foto b={o} l={200} />}>
            <p className="produto69__preco">{dinheiroCurto(o.preco)}</p>
            <p>{a.descricao}</p>
            <div className="produto69__acoes"><BotaoAcao vida={vida} acao={{ tipo: 'comprar_pet', ofertaId: o.id }} agir={agir} variante="principal">Comprar</BotaoAcao></div>
            <Fatos l={[['Vive', `uns ${a.vida[0]} a ${a.vida[1]} anos`], ['Custa', `uns ${dinheiroCurto(a.custo * custo)}/mês`], ['Tempo', tempo(a)], ['Lugar', espaco(a)], ['Documentos', o.documentos]]} />
          </Pagina>
        );
      }} />
  );
}

/** O desenho simples de uma instalação: a caixa de vidro, a tela ou a água. */
function DesenhoDaInstalacao({ id, l }: { id: string; l: number }) {
  const agua = id.startsWith('aquario'), vidro = id.startsWith('terrario');
  return (
    <svg viewBox="0 0 120 120" width={l} height={l} role="img" aria-label={instalacao(id)?.nome}>
      <rect x="12" y="26" width="96" height="74" rx="4" fill={agua ? '#a9d3e6' : vidro ? '#efe0b8' : '#dfe8d4'} stroke="#5b6472" strokeWidth="4" />
      {agua ? <><path d="M14 40c12-8 20 8 32 0s20 8 32 0 18 6 28 0" fill="none" stroke="#ffffff" strokeWidth="3" /><path d="M34 98c-6-18 6-22 0-38M46 98c-4-12 4-16 0-26M88 98c-5-16 5-20 0-34" fill="none" stroke="#3d7a4f" strokeWidth="5" strokeLinecap="round" /></>
        : vidro ? <><path d="M14 88c20-10 34 4 52-3s26 3 40-1v14H14z" fill="#c69a5c" /><path d="M30 84l26-28M44 69l-10-8" stroke="#6b4a2f" strokeWidth="5" strokeLinecap="round" /><circle cx="90" cy="42" r="8" fill="#f2b33d" /></>
          : <><path d="M30 26v74M48 26v74M66 26v74M84 26v74" stroke="#5b6472" strokeWidth="2.5" /><path d="M18 62h84" stroke="#6b4a2f" strokeWidth="6" strokeLinecap="round" /></>}
    </svg>
  );
}

export function Exoticos69({ vida, agir, agirSemFechar }: { vida: Vida; agir: Agir69; agirSemFechar: (a: Acao) => boolean }) {
  const lista = ofertasExoticas(vida), proibidos = proibidosAqui(vida), c = economiaLocal(vida.moradia.municipioId).custo;
  if (!lojaDeExoticosNaCidade(vida.moradia.municipioId)) return <p className="nota">Loja de exóticos, criadouro autorizado e veterinário que conheça a espécie, só nas cidades grandes.</p>;
  const itens: Item69[] = [
    ...lista.map((o): Item69 => ({
      id: o.id, nome: cap(palavraDoBicho(o.especie, o.genero, false)), secoes: [animal(o.especie).grupo], sub: `Precisa de: ${instalacao(o.instalacao)!.nome.toLowerCase()}`, selo: o.legal === 'licenca' ? 'Pede licença' : undefined,
      busca: animal(o.especie).descricao, ofertas: [{ preco: o.preco + o.licenca }], atr: { pronto: temInstalacao(vida, o.instalacao) ? 'sim' : 'nao' }, img: l => <Foto b={o} l={Math.min(l, 120)} />, dados: { bicho: o.id }
    })),
    ...INSTALACOES.map((x): Item69 => ({
      id: `inst:${x.id}`, nome: x.nome, secoes: ['instalacoes'], sub: `Depois, uns ${dinheiroCurto(x.mensal * c)}/mês`, meu: temInstalacao(vida, x.id) ? 'Você já tem' : undefined, ofertas: [{ preco: precoDaInstalacao(vida, x.id) }],
      busca: x.descricao, img: l => <DesenhoDaInstalacao id={x.id} l={Math.min(l, 120)} />, dados: { instalacao: x.id }
    }))
  ];
  return (
    <Loja69 vida={vida} agir={agirSemFechar} loja="exoticos" itens={itens} secoes={[...secoesDe(itens), { id: 'instalacoes', nome: 'Instalações' }]} um="item" varios="itens"
      filtros={[{ id: 'pronto', rotulo: 'Instalação', opcoes: [{ id: 'sim', rotulo: 'Já tenho a instalação' }, { id: 'nao', rotulo: 'Falta a instalação' }] }]}
      intro={<>
        <p className="nota">Só o que a lei daqui deixa vender, de criadouro autorizado e com documento. Monte a instalação antes: sem ela, a loja não vende.{lista.length ? '' : ' Este ano, nenhum bicho à venda.'}</p>
        {proibidos.length > 0 && <details className="detalhes"><summary>Não se vende aqui ({proibidos.length})</summary><ul>{proibidos.map(p => <li key={p.especie}><strong>{cap(p.nome)}</strong>: {p.porque}.</li>)}</ul></details>}
      </>}
      pagina={x => {
        const montar = (id: string) => <BotaoAcao vida={vida} acao={{ tipo: 'instalacao_comprar', instalacao: id }} agir={agirSemFechar} variante={x.id.startsWith('inst:') ? 'principal' : 'secundario'}>{x.id.startsWith('inst:') ? 'Montar' : `Montar antes: ${instalacao(id)!.nome.toLowerCase()} (${dinheiroCurto(precoDaInstalacao(vida, id))})`}</BotaoAcao>;
        if (x.id.startsWith('inst:')) {
          const i = instalacao(x.id.slice(5))!;
          return (
            <Pagina foto={<DesenhoDaInstalacao id={i.id} l={220} />}>
              <p className="produto69__preco">{dinheiroCurto(precoDaInstalacao(vida, i.id))}</p>
              <p>{i.descricao}</p>
              <div className="produto69__acoes">{temInstalacao(vida, i.id) ? <p className="nota">Você já tem.</p> : montar(i.id)}</div>
              <Fatos l={[['Por mês', `uns ${dinheiroCurto(i.mensal * c)} de luz, filtro e manutenção`], ['Serve para', cap(Object.entries(EXOTICOS).filter(([, r]) => r!.instalacao === i.id).map(([e]) => palavraDoBicho(e as Especie, 'masculino', false)).join(', '))]]} />
            </Pagina>
          );
        }
        const o = lista.find(y => y.id === x.id)!, a = animal(o.especie), r = EXOTICOS[o.especie]!, tem = temInstalacao(vida, o.instalacao);
        return (
          <Pagina foto={<Foto b={o} l={200} />}>
            <p className="produto69__preco">{dinheiroCurto(o.preco + o.licenca)}{o.licenca > 0 && <small className="nota"> com a licença de mantenedor ({dinheiroCurto(o.licenca)})</small>}</p>
            <p>{a.descricao}</p>
            <div className="produto69__acoes">{!tem && montar(o.instalacao)}<BotaoAcao vida={vida} acao={{ tipo: 'exotico_comprar', ofertaId: o.id }} agir={agir} variante="principal">Comprar</BotaoAcao></div>
            <Fatos l={[['Instalação', `${instalacao(o.instalacao)!.nome}${tem ? ' (você já tem)' : ''}`], ['Vive', `uns ${a.vida[0]} a ${a.vida[1]} anos`], ['Custa', `uns ${dinheiroCurto(a.custo * c)}/mês`], ['Come', cap(r.alimentacao)], ['Companhia', cap(r.social)], ['Veterinário', r.especialista ? 'Só o de exóticos' : 'O comum'],
              ['Riscos', cap(`${r.riscos.fuga >= 0.05 ? 'foge pela menor fresta' : r.riscos.fuga > 0 ? 'fuga rara' : 'não foge'}${r.riscos.acidente ? ', pode machucar uma visita' : ''}`)], ['Documentos', o.documentos]]} />
          </Pagina>
        );
      }} />
  );
}
