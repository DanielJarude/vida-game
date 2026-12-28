/**
 * VIDA 73 — ESCREVER O NOME: embaixo das três sugestões, o campo para o nome que o jogador quer (dois, nos gêmeos). E, na
 * ficha de um filho adotado, a troca do nome na sentença, no primeiro ano.
 */
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { limparNome73, TAMANHO_DO_NOME73 } from '../../motor/dados73/nomes73';
import { bebesParaNomear73, bloqueioDosNomes73, podeMudarNome73, problemaDoNome73 } from '../../motor/sistemas/nomes73';
import { podeTentar } from '../../motor/plausibilidade';
import { flex } from '../../motor/texto';
import './nomes73.css';

export function NomeDoBebe73({ vida, agir }: { vida: Vida; agir: (a: Acao) => boolean }) {
  const bebes = bebesParaNomear73(vida);
  const [nomes, setNomes] = useState<string[]>([]);
  if (!bebes.length || !vida.momento) return null;
  const escritos = bebes.map((_, k) => nomes[k] ?? '');
  const prontos = escritos.every(n => limparNome73(n));
  const d = prontos ? bloqueioDosNomes73(vida, escritos) : undefined;
  const pode = !!d && podeTentar(d);
  const rotulo = (k: number) => bebes.length === 1 ? 'Ou escreva o nome que você quer' : `O nome ${flex(bebes[k].genero, 'dele', 'dela')} (${k ? 'nasceu depois' : 'nasceu primeiro'})`;
  return (
    <form className="nomes73" onSubmit={e => { e.preventDefault(); if (pode) agir({ tipo: 'decidir', opcaoId: vida.momento!.opcoes[0].id, umaPorVez: true, momentoId: vida.momento!.id, nomes73: escritos }); }}>
      {bebes.length > 1 && <p className="nomes73__titulo">Ou escreva os nomes que você quer</p>}
      <div className="campos-linha">
        {bebes.map((b, k) => (
          <label key={b.id} className="campo">
            <span className="campo__rotulo">{rotulo(k)}</span>
            <input value={escritos[k]} maxLength={TAMANHO_DO_NOME73} autoComplete="off" onChange={e => setNomes(escritos.map((n, j) => (j === k ? e.target.value : n)))} placeholder="Nome" />
          </label>
        ))}
      </div>
      <button type="submit" className="botao botao--secundario" disabled={!pode}>{pode ? `Registrar como ${escritos.map(limparNome73).join(' e ')}` : 'Registrar com este nome'}</button>
      {d && !pode && <p className="acao__motivo" role="alert">{d.motivo}</p>}
    </form>
  );
}

export function NomeNaAdocao73({ vida, agir, id }: { vida: Vida; agir: (a: Acao) => boolean; id: string }) {
  const [nome, setNome] = useState('');
  if (!podeTentar(podeMudarNome73(vida, id))) return null;
  const limpo = limparNome73(nome);
  const erro = limpo ? problemaDoNome73(vida, limpo, [id]) : undefined;
  const p = vida.pessoas[id];
  return (
    <form className="nomes73" onSubmit={e => { e.preventDefault(); if (limpo && !erro) agir({ tipo: 'nome73', pessoaId: id, nome: limpo }); }}>
      <p className="nomes73__titulo">O nome na certidão nova</p>
      <p className="nota">A sentença da adoção pode manter {p.nome} ou trocar o nome. Só dá para mudar uma vez, no primeiro ano.</p>
      <label className="campo"><span className="campo__rotulo">Novo nome</span><input value={nome} maxLength={TAMANHO_DO_NOME73} autoComplete="off" onChange={e => setNome(e.target.value)} placeholder={p.nome} /></label>
      <button type="submit" className="botao botao--secundario" disabled={!limpo || !!erro}>{limpo && !erro ? `Mudar para ${limpo}` : 'Mudar o nome'}</button>
      {erro && <p className="acao__motivo" role="alert">{erro}</p>}
    </form>
  );
}
