/**
 * VIDA 57 · fase 4: o painel do modo dev. Só aparece com `?dev=1` no endereço; nenhum botão do jogo leva até aqui.
 * A vida montada entra pelo mesmo caminho do arquivo importado (a conferência de save) e ocupa o espaço em uso.
 */
import { useEffect, useState } from 'react';
import type { ControleVida } from '../useVida';
import { motorCarregado } from '../motor';
import type { Genero } from '../../motor/tipos';
import type { LargadaId57, Largada57, Pedido57 } from '../../motor/v57/dev/dev57';
import './dev57.css';

type Modulo = typeof import('../../motor/v57/dev/dev57');
type Cidade = { id: string; nome: string };

export default function Dev57({ c }: { c: ControleVida }) {
  const [m, setM] = useState<Modulo | null>(null);
  const [cidades, setCidades] = useState<Cidade[]>([]);
  const [largada, setLargada] = useState<LargadaId57>('jogador');
  const [nome, setNome] = useState('Daniel');
  const [sobrenome, setSobrenome] = useState('Rocha');
  const [genero, setGenero] = useState<Genero>('masculino');
  const [cidade, setCidade] = useState('sao-paulo-sp');
  const [idade, setIdade] = useState('');
  const [ano, setAno] = useState('');
  const [dinheiro, setDinheiro] = useState('');
  const [berco, setBerco] = useState('');
  const [semente, setSemente] = useState('5700');
  const [estado, setEstado] = useState<{ fazendo?: boolean; erro?: string; postos?: string[]; avisos?: string[] }>({});

  useEffect(() => {
    let vivo = true;
    void Promise.all([import('../../motor/v57/dev/dev57'), import('../../motor/dados/lugares')]).then(([d, l]) => {
      if (!vivo) return;
      setM(d);
      setCidades(l.MUNICIPIOS.filter(x => x.capital || x.perfil === 'metropole' || x.perfil === 'capital').map(x => ({ id: x.id, nome: `${x.nome} (${x.uf})` })).sort((a, b) => a.nome.localeCompare(b.nome)));
    });
    return () => { vivo = false; };
  }, []);

  if (!c.pronto || !m) return <section className="dev57" data-dev57><p className="nota">Modo dev: carregando…</p></section>;
  const l: Largada57 = m.LARGADAS57.find(x => x.id === largada) ?? m.LARGADAS57[0];
  const num = (t: string) => { const n = Number(t.replace(/\./g, '').replace(',', '.')); return t.trim() && Number.isFinite(n) ? n : undefined; };

  const montar = () => {
    setEstado({ fazendo: true });
    // Um respiro para a tela dizer "montando" antes de o motor ocupar o aparelho (alguns segundos).
    window.setTimeout(() => {
      try {
        const classe = ['vulneravel', 'trabalhadora', 'media_baixa', 'media', 'alta'].includes(berco) ? { classe: berco as Pedido57['classe'] } : {};
        const fortuna = berco === 'milionaria' || berco === 'bilionaria' ? { fortuna: berco as 'milionaria' | 'bilionaria' } : {};
        const r = m.montarVida57({
          nome: nome.trim() || 'Daniel', sobrenome: sobrenome.trim() || 'Rocha', genero, municipioId: cidade, semente: Math.round(num(semente) ?? 5700), largada,
          ...(num(idade) !== undefined ? { idade: num(idade) } : {}), ...(num(ano) !== undefined ? { anoDaLargada: num(ano) } : {}),
          ...(num(dinheiro) !== undefined ? { dinheiro: num(dinheiro) } : {}), ...classe, ...fortuna
        });
        const texto = motorCarregado()?.exportarVida(r.vida);
        if (!texto || !c.importar(texto)) { setEstado({ erro: 'A vida foi montada, mas não passou pela conferência de save.', postos: r.postos, avisos: r.avisos }); return; }
        setEstado({ postos: r.postos, avisos: r.avisos });
      } catch (e) { setEstado({ erro: e instanceof Error ? e.message : String(e) }); }
    }, 30);
  };

  return (
    <section className="dev57" data-dev57 aria-label="Modo dev">
      <h2 className="dev57__titulo">Modo dev · vida montada</h2>
      <p className="nota">Pula o caminho, não o resultado: a vida nasce normal, o jogo a vive sozinho até a idade e ela entra na carreira pelas funções do jogo. O que for posto à mão fica escrito, e a tela final diz “vida montada”. <strong>Substitui a vida do espaço {c.espaco}.</strong></p>
      <div className="dev57__largadas" role="radiogroup" aria-label="A largada">
        {m.LARGADAS57.map(x => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === largada} className={`dev57__largada${x.id === largada ? ' dev57__largada--sel' : ''}`} data-largada57={x.id} onClick={() => setLargada(x.id)}>
            <strong>{x.nome}</strong><span>{x.oque}</span><em>Pela frente: {x.pelaFrente}</em>
          </button>
        ))}
      </div>
      <div className="dev57__campos">
        <label>Nome<input value={nome} onChange={e => setNome(e.target.value)} /></label>
        <label>Sobrenome<input value={sobrenome} onChange={e => setSobrenome(e.target.value)} /></label>
        <label>Gênero<select value={genero} onChange={e => setGenero(e.target.value as Genero)}><option value="masculino">masculino</option><option value="feminino">feminino</option></select></label>
        <label>Cidade<select value={cidade} onChange={e => setCidade(e.target.value)}>{cidades.map(x => <option key={x.id} value={x.id}>{x.nome}</option>)}</select></label>
        <label>Idade da largada<input inputMode="numeric" placeholder={`${l.idade} (de ${m.IDADE_MIN57} a ${m.IDADE_MAX57})`} value={idade} onChange={e => setIdade(e.target.value)} /></label>
        <label>Ano em que o jogo começa<input inputMode="numeric" placeholder="o padrão do jogo" value={ano} onChange={e => setAno(e.target.value)} /></label>
        <label>Berço<select value={berco} onChange={e => setBerco(e.target.value)} disabled={largada === 'bilionario'}>
          <option value="">ao acaso</option><option value="vulneravel">pobre</option><option value="trabalhadora">trabalhadora</option><option value="media_baixa">média baixa</option><option value="media">média</option><option value="alta">alta</option><option value="milionaria">milionária</option><option value="bilionaria">bilionária</option>
        </select></label>
        <label>Dinheiro na conta<input inputMode="numeric" placeholder="o que a vida juntou" value={dinheiro} onChange={e => setDinheiro(e.target.value)} /></label>
        <label>Semente<input inputMode="numeric" value={semente} onChange={e => setSemente(e.target.value)} /></label>
      </div>
      <button type="button" className="botao botao--principal" data-montar57 disabled={estado.fazendo} onClick={montar}>{estado.fazendo ? 'Montando (alguns segundos)…' : `Montar e jogar: ${l.nome}`}</button>
      {estado.erro && <p className="nota dev57__erro" role="alert">{estado.erro}</p>}
      {!!estado.avisos?.length && <ul className="dev57__lista">{estado.avisos.map(a => <li key={a}>{a}</li>)}</ul>}
    </section>
  );
}
