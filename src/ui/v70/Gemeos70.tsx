/** VIDA 70 · os gêmeos: os seus filhos (cada um e a dupla) e o seu irmão gêmeo. A decisão do ano vem primeiro. */
import type { Acao } from '../../motor/acoes';
import type { Pessoa, Vida } from '../../motor/tipos';
import { bebeParaNomear70 } from '../../motor/sistemas/autoria';
import { idade, idadePessoa } from '../../motor/nucleo';
import { flex, ge } from '../../motor/texto';
import { generoDaDupla70, idadeDaDupla70 } from '../../motor/sistemas/gemeos70base';
import { jeitoDoGemeo70, lacoEmPalavras70, meuGemeo70, paresDeFilhos70, situacaoAberta70, vistoEmPalavras70 } from '../../motor/v70/gemeos70';
import { Retrato } from '../avatar/Retrato';
import { Medidor, Renomear, Secao } from '../comum';
import { Decisoes68, type Decisao68 } from '../v68/Decisoes68';
import './familia70.css';

interface Props { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa?: (id: string) => void }

const itens = (vida: Vida, par: string): Decisao68[] => {
  const s = situacaoAberta70(vida, par);
  return s ? [{ id: `${par}:${s.id}`, titulo: s.titulo, sobre: s.sobre, corpo: <p>{s.texto}</p>, opcoes: s.ops.map(o => ({ id: o.id, rotulo: o.rotulo, efeito: o.efeito, acao: { tipo: 'personalizar', op: { o: 'gemeos70', acao: 'decidir', par, caso: s.id, opcao: o.id } } })) }] : [];
};

function Rosto({ vida, p, sub, abrir }: { vida: Vida; p: Pessoa; sub: string; abrir?: (id: string) => void }) {
  return (
    <button type="button" onClick={() => abrir?.(p.id)}>
      <Retrato especie={p.especie} visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.id} tamanho={112} rotulo={p.nome} falecido={!p.vivo} />
      <b>{p.nome}</b><small>{sub}</small>
    </button>
  );
}

export function Gemeos70({ vida, agir, abrirPessoa }: Props) {
  const pares = paresDeFilhos70(vida), meu = meuGemeo70(vida), eu = vida.gemeos70?.eu;
  if (!pares.length && !(meu && eu)) return null;
  return (
    <div className="fam70">
      {meu && eu && (
        <Secao titulo={flex(meu.genero, 'O seu irmão gêmeo', 'A sua irmã gêmea', 'A outra metade da dupla')} recolhivel aberta={!!eu.caso || idade(vida) < 18}>
          <Decisoes68 vida={vida} agir={agir} itens={itens(vida, 'eu')} />
          <div className="dupla70">
            <Rosto vida={vida} p={meu} sub={meu.vivo ? jeitoDoGemeo70(vida, meu, { ...meu, temperamento: { extroversao: 0, responsabilidade: 0, abertura: 0, estabilidade: 0, afabilidade: 0 } }) : 'Continua na data do bolo'} abrir={abrirPessoa} />
          </div>
          {meu.vivo && <Medidor valor={eu.laco} rotulo="A cumplicidade de vocês" palavra={lacoEmPalavras70(eu.laco)} />}
          <Medidor valor={eu.proprio} rotulo={flex(ge(vida), 'Ser você, e não um dos dois', 'Ser você, e não metade da dupla', 'Ser você, e não metade da dupla')} palavra={vistoEmPalavras70(eu.proprio)} />
        </Secao>
      )}
      {pares.map(par => {
        const a = vida.pessoas[par.a], b = vida.pessoas[par.b], g = generoDaDupla70(a, b), criancas = idadePessoa(vida, a) < 18;
        return (
          <Secao key={par.a} titulo={`${a.nome} e ${b.nome}`} recolhivel aberta={criancas || !!par.caso}>
            <Decisoes68 vida={vida} agir={agir} itens={itens(vida, par.a)} />
            <div className="dupla70">
              <Rosto vida={vida} p={a} sub={a.vivo ? jeitoDoGemeo70(vida, a, b) : 'Em memória'} abrir={abrirPessoa} />
              <Rosto vida={vida} p={b} sub={b.vivo ? jeitoDoGemeo70(vida, b, a) : 'Em memória'} abrir={abrirPessoa} />
            </div>
            {[a, b].map(x => bebeParaNomear70(vida, x.id) && <Renomear key={x.id} vida={vida} agir={agir} alvo="filho" pessoaId={x.id} atual={x.nome} rotulo={`Escrever outro nome para ${x.nome}`} />)}
            <p className="nota">{a.identico70 ? flex(g, 'Gêmeos idênticos', 'Gêmeas idênticas', 'Gêmeos idênticos') : flex(g, 'Gêmeos', 'Gêmeas', 'Gêmeos')}, {idadeDaDupla70(idadePessoa(vida, a))}.</p>
            <Medidor valor={par.va} rotulo={`${a.nome} se sente ${flex(a.genero, 'visto', 'vista', 'viste')}`} palavra={vistoEmPalavras70(par.va)} />
            <Medidor valor={par.vb} rotulo={`${b.nome} se sente ${flex(b.genero, 'visto', 'vista', 'viste')}`} palavra={vistoEmPalavras70(par.vb)} />
            <Medidor valor={par.laco} rotulo="A cumplicidade da dupla" palavra={lacoEmPalavras70(par.laco)} />
            {criancas && <p className="nota">Aos 18, isso pesa na segurança e nos estudos de cada {flex(g, 'um', 'uma', 'um')}.</p>}
          </Secao>
        );
      })}
    </div>
  );
}
