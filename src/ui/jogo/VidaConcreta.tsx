/**
 * Vida: a vida concreta, numa área só, com seções internas estáveis —
 * Casa · Dinheiro · Compras · Patrimônio · Cidade · Viagens (REWORK 9; Patrimônio no 9.5). Antes eram três abas no
 * topo (Casa, Tempo, Cidade) e o dinheiro morava em Você; agora "onde eu
 * moro", "quanto eu tenho", "onde compro", "o que faço da semana" e "onde
 * vivo" ficam lado a lado, sem mudar de lugar com a idade (o que muda é o
 * que dá para fazer — e o porquê, quando ainda não dá).
 */

import { OAno77 } from '../v77/OAno77';
import { Indice67 } from '../v67/Indice67';
import { Ligacoes67 } from '../v67/Ligacoes67';
import { Partes67 } from '../v67/Partes67';
import { estadoDaSecao67 } from '../v67/estadoDaSecao67';
import { Abas67 } from '../v67/Abas67';
import { Cidade57 } from '../v57/Cidade57';
import { Equipamentos40 } from '../v40/Equipamentos40';
import { FichaDoImovel22 } from '../v22/casa/FichaDoImovel22';
import { Compras } from './Compras';
import { emCasa } from '../leitura';
import { rotuloDe } from '../apresentar';
import { foraAgora74, municipioAgora74 } from '../v71/agora74';
import { idadePessoa } from '../../motor/nucleo';
import { Retrato } from '../avatar/Retrato';
import { coisasDaVida } from '../../motor/sistemas/coisas';
import { coisa } from '../../motor/dados/coisas';
import { varianteDe } from '../../motor/sistemas/pertences';
import { DesenhoObjeto } from './material/Objetos';
import { useState } from 'react';
import type { Vida } from '../../motor/tipos';
import type { Acao } from '../../motor/acoes';
import { idade } from '../../motor/nucleo';
import { anoDe } from '../../motor/tempo';
import { portaCasa70, portaPadrao70 } from '../../motor/sistemas/portas70';
import { semCasa70 } from '../../motor/sistemas/estrada70';
import { portaDesastre71 } from '../../motor/sistemas/portas71';
import { independencia } from '../../motor/sistemas/independencia';
import { contribuicaoEsperada, leituraDaOrigem, MOTIVOS_DE_AJUDA, necessidadeDe, ROTULO_MOTIVO, principal, mesadaDaFamilia, recursosDaFamilia } from '../../motor/sistemas/origem';
import { rendaPropriaMensal } from '../../motor/sistemas/dinheiro';
import { AUTONOMIA } from '../../motor/sistemas/autonomia';
import { BotaoAcao, CabecaDaArea, Secao } from '../comum';
import { recenteDe, TEMAS_VIDA } from '../area';
import { nomeLugar } from '../../motor/dados/lugares';
import { balanco, seguranca } from '../../motor/sistemas/dinheiro';
import { leituraDaSeguranca } from '../leituraMaterial';
import { Lar, ViverACasa } from './Casa';
import { Patrimonio, type PartePatrimonio } from './Patrimonio';
import { ODinheiro } from './Dinheiro';
import { Cidade } from './Cidade';
import { Lugar, type QualLugar } from './material/Lugares';
import { dinheiroCurto } from '../leituraMaterial';
import { SECOES_VIDA, type Aba, type SecaoVida } from '../navegacao';
import { Experiencias } from './Tempo';
import '../material.css';
import { sobDemanda } from '../util/sobDemanda';
import { IconeDaSecao161 } from '../v16/areas/Capas161';
import { consumirPartePatrimonio } from '../v31/destinoPatrimonio';

/** REWORK 10 · JOG-01: os jogos num pacote à parte (só carregam quando se abre a seção; o service worker guarda para o offline). */
const Apostas = sobDemanda(() => import('./Apostas').then(m => m.Apostas));
/** VIDA 31: os processos na Justiça (sob demanda). */
const Berco56 = sobDemanda(() => import('../v56/Berco56').then(m => m.Berco56));
const Justica14 = sobDemanda(() => import('../v14/justica/Justica14').then(m => m.Justica14));
/** VIDA 70: a casa dividida e quem trabalha nela. */
const Casa70 = sobDemanda(() => import('../v70/Casa70').then(m => m.Casa70));
const Padrao70 = sobDemanda(() => import('../v70/Padrao70').then(m => m.Padrao70));
/** VIDA 71: quem entregou as chaves para viajar não tem casa até a volta. */
const SemCasa71 = sobDemanda(() => import('../v71/SemCasa71').then(m => m.SemCasa71));
const Desastre71 = sobDemanda(() => import('../v71/Desastre71').then(m => m.Desastre71));
/** VIDA 18: o campo (as propriedades rurais) num pacote à parte. */
const Campo18 = sobDemanda(() => import('../v18/campo/Campo18').then(m => m.Campo18));
/** REWORK 12.4: a personalização mora num pacote à parte (carrega quando a tela aparece). */
const CasaPorDentro = sobDemanda(() => import('./Personalizar').then(m => m.CasaPorDentro));

interface Props { vida: Vida; agir: (a: Acao) => boolean; secao: SecaoVida; irSecao: (s: SecaoVida) => void; irPara: (a: Aba) => void; abrirPessoa: (id: string) => void }

export function VidaConcreta({ vida, agir, secao, irSecao, irPara, abrirPessoa }: Props) {
  const [lugar, setLugar] = useState<QualLugar | null>(null);
  const [partePat, setPartePat] = useState<PartePatrimonio>(() => consumirPartePatrimonio() ?? 'resumo');
  const i = idade(vida);
  return (
    <div className={`vida-concreta vida-concreta--${secao} material`}>
      <CabecaVida vida={vida} secao={secao} irSecao={irSecao} />
      <Abas67 nivel={1} rotulo="Seções de Vida" itens={SECOES_VIDA.filter(s => s.id !== 'apostas' || idade(vida) >= 18 || secao === 'apostas').map(s => ({ ...s, icone: <IconeDaSecao161 s={s.id} /> }))} atual={secao} aoMudar={irSecao} idAba={id => `subnav-${id}`} idPainel={id => `secao-${id}`} />
      <div role="tabpanel" id={`secao-${secao}`} aria-labelledby={`subnav-${secao}`}>
        {secao !== 'casa' && <Indice67 chave={secao} />}
        {secao === 'casa' && semCasa70(vida) && <div className="casa"><SemCasa71 vida={vida} irSecao={irSecao} abrirPessoa={abrirPessoa} /></div>}
        {secao === 'casa' && !semCasa70(vida) && (
          <div className="casa">
            {foraAgora74(vida) && <p className="nota">Este ano, você dorme em {foraAgora74(vida)!.cidade}{foraAgora74(vida)!.casa ? `, na casa de ${foraAgora74(vida)!.casa}` : ''}. Esta é a casa que espera a sua volta.</p>}
            {/* VIDA 67: a casa em partes (antes, quase cinco telas seguidas). */}
            <Partes67 chave="casa" rotulo="Partes da Casa" padrao="lar" partes={[
              { id: 'lar' as const, rotulo: 'O lar', oque: 'Onde e com quem você mora, quem paga, o dia a dia', ver: () => <>
                <Lar vida={vida} agir={agir} abrir={setLugar} />
                {!foraAgora74(vida) && <QuemMoraAqui vida={vida} abrirPessoa={abrirPessoa} />}
                <Independencia vida={vida} agir={agir} irSecao={irSecao} />
                {i >= 18 && <ViverACasa vida={vida} agir={agir} />}
              </> },
              ...(i >= 16 || coisasDaVida(vida).length ? [{ id: 'dentro' as const, rotulo: 'Por dentro', oque: 'Os cômodos, os móveis, as coisas da casa', ver: () => <>
                {i >= 16 && <CasaPorDentro vida={vida} agir={agir} />}
                <NaCasa vida={vida} irSecao={irSecao} />
              </> }] : []),
              ...(i >= 16 ? [{ id: 'imovel' as const, rotulo: 'Imóvel e segurança', oque: 'A ficha do imóvel; o alarme, as câmeras, o cofre', ver: () => <>
                <FichaDoImovel22 vida={vida} />
                {i >= 18 && <Equipamentos40 vida={vida} agir={agir} noCrime={false} so="seguranca" />}
              </> }] : []),
              // VIDA 70: quem divide a casa e quem trabalha nela.
              ...(portaCasa70(vida) ? [{ id: 'divide' as const, rotulo: 'Quem divide', oque: 'Os quartos, os combinados, as contas da casa dividida', ver: () => <Casa70 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : []),
              ...(portaPadrao70(vida) ? [{ id: 'equipe' as const, rotulo: 'Quem trabalha aqui', oque: 'As pessoas que cuidam da casa, os salários, os pedidos', ver: () => <Padrao70 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : []),
              // VIDA 71: o desastre de perto; sem nenhum, o seguro e o preparo da casa.
              ...(portaDesastre71(vida) ? [{ id: 'desastre' as const, rotulo: vida.desastre71?.atual ? 'O desastre' : 'Riscos e seguro', oque: 'O que fazer agora, a volta para casa, o seguro, o preparo', ver: () => <Desastre71 vida={vida} agir={agir} abrirPessoa={abrirPessoa} /> }] : [])
            ]} />
          </div>
        )}
        {secao === 'dinheiro' && (
          <div className="casa">
            {/* VIDA 70: o dinheiro em partes (antes, cinco telas seguidas). O que espera resposta conta na aba. */}
            <Partes67 chave="dinheiro" rotulo="Partes do Dinheiro" padrao="mes" partes={[
              { id: 'mes' as const, rotulo: 'O mês', oque: 'O que entra, o que sai, o padrão de vida', ver: () => <>
                {i >= 8 ? <ODinheiro vida={vida} agir={agir} irParaCasa={() => irSecao('casa')} parte="mes" /> : <p className="nota">Dinheiro, por enquanto, é assunto dos adultos da casa. O seu é o do cofrinho.</p>}
                {/* VIDA 66: quem está com o nome sujo procura a saída aqui; o acordo mora com as dívidas, no Patrimônio. */}
                {i >= 18 && vida.financas.negativado && <p className="nota">Seu nome está sujo. <button type="button" className="link" onClick={() => { setPartePat('resumo'); irSecao('pertences'); }}>Ver os acordos da dívida →</button></p>}
                {i >= 6 && i < 16 && <DinheiroDaCrianca vida={vida} agir={agir} irCompras={() => irSecao('compras')} />}
                {i >= 12 && <p className="nota">Os bens, o aplicado e o balanço do que é seu estão em <button type="button" className="link" onClick={() => irSecao('pertences')}>Patrimônio →</button></p>}
              </> },
              ...(i >= 18 ? [{ id: 'contas' as const, rotulo: 'As contas', oque: 'Os números um a um, a conta do ano, o plano de saúde', ver: () => <>
                <ODinheiro vida={vida} agir={agir} parte="contas" />
              </> }] : []),
              ...(i >= 16 ? [{ id: 'ano' as const, rotulo: 'O ano', oque: 'Tudo o que entrou e saiu, as taxas e o que ficou', ver: () => <OAno77 vida={vida} /> }] : []),
              { id: 'familia' as const, rotulo: 'A família', oque: 'A casa de onde você veio, a ajuda, o que ela pede', conta: vida.berco56?.caso ? 1 : 0, ver: () => <>
                {/* VIDA 56 · fase 8: o berço (a casa de origem desenhada, o que ela cobre agora e a situação à espera). */}
                <Berco56 vida={vida} agir={agir} />
                <AFamilia vida={vida} agir={agir} abrirPessoa={abrirPessoa} />
              </> },
              // VIDA 31: os processos na Justiça (o que está em jogo, o advogado, o acordo) moram com o dinheiro.
              ...(vida.justica14 && (vida.justica14.casos.length > 0 || (vida.justica14.fechados?.length ?? 0) > 0) ? [{ id: 'justica' as const, rotulo: 'Justiça', oque: 'Os processos, o advogado, o acordo', conta: vida.justica14.casos.length, ver: () => <Justica14 vida={vida} agir={agir} /> }] : [])
            ]} />
          </div>
        )}
        {secao === 'compras' && <Compras vida={vida} agir={agir} abrir={setLugar} />}
        {/* REWORK 9.5: o patrimônio é um inventário — o balanço e os bens grandes (imóveis, veículos, aplicações, dívidas
            presas a bens) e, depois, os objetos (usar, cuidar, vender). Antes, metade disso morava em Dinheiro. */}
        {/* REWORK 12: o Patrimônio em partes — resumo (ativos, dívidas, liquidez), imóveis, garagem, coleção, empresas, objetos. */}
        {secao === 'pertences' && <Patrimonio vida={vida} agir={agir} abrir={setLugar} parte={partePat} irParte={setPartePat} irTestamento={() => irPara('testamento')} />}
        {secao === 'cidade' && <Cidade vida={vida} agir={agir} irCompras={() => irSecao('compras')} abrir={setLugar} />}
        {/* VIDA 57 · fase 15: o que é seu na cidade (a rua, o motivo do valor do imóvel, o que a cidade lembra, a volta). */}
        {secao === 'cidade' && <Cidade57 vida={vida} />}
        {/* REWORK 9: as viagens são experiência material (destino, custo, com quem) — saíram de Tempo livre. */}
        {secao === 'viagens' && <Experiencias vida={vida} agir={agir} abrirPessoa={abrirPessoa} />}
        {secao === 'campo' && <Campo18 vida={vida} agir={agir} />}
        {secao === 'apostas' && <Apostas vida={vida} agir={agir} />}
        {(secao === 'dinheiro' || secao === 'pertences' || secao === 'viagens' || secao === 'cidade' || secao === 'campo') && <Ligacoes67 vida={vida} onde={secao} irPara={irPara} />}
      </div>
      {lugar && <Lugar vida={vida} agir={agir} qual={lugar} aoFechar={() => setLugar(null)} trocar={setLugar} verNoPatrimonio={p => { setLugar(null); setPartePat(p); irSecao('pertences'); }} />}
    </div>
  );
}

/**
 * REWORK 10 · UX-13 — a cabeça de Vida: onde mora, como está o dinheiro e o que é seu (o líquido), o que mudou há pouco
 * na casa e no dinheiro, e o próximo passo quando o dinheiro aperta (ou quando sair de casa já cabe).
 */
function CabecaVida({ vida, secao, irSecao }: { vida: Vida; secao: SecaoVida; irSecao: (s: SecaoVida) => void }) {
  const i = idade(vida);
  const seg = leituraDaSeguranca(vida);
  const nivel = seguranca(vida).nivel;
  const aperta = i >= 18 && (nivel === 'no_vermelho' || nivel === 'apertado');
  const liquido = i >= 12 ? balanco(vida).liquido : 0;
  const emCasaDosPais = vida.moradia.tipo === 'pais' || vida.moradia.tipo === 'parente';
  return (
    <CabecaDaArea area="Dinheiro e lugares" kicker={semCasa70(vida) ? 'Na estrada' : nomeLugar(municipioAgora74(vida))} titulo={SECOES_VIDA.find(x => x.id === secao)!.rotulo} linha={estadoDaSecao67(vida, secao)}
      fatos={[
        ...(i >= 8 ? [{ rotulo: 'O dinheiro', valor: seg.palavra, tom: aperta ? 'ruim' as const : undefined }] : []),
        ...(i >= 12 && liquido !== 0 && secao === 'dinheiro' ? [{ rotulo: 'O que é seu', valor: dinheiroCurto(liquido), tom: liquido < 0 ? 'ruim' as const : undefined }] : []),
        ...(i >= 16 && secao === 'casa' ? [{ rotulo: 'Quem paga a casa', valor: independencia(vida).palavra }] : [])
      ]}
      compacto={secao !== 'casa'}
      recente={recenteDe(vida, TEMAS_VIDA)}
      proximo={aperta && secao !== 'dinheiro' ? { texto: 'O mês não fecha: o extrato diz para onde vai o dinheiro e o que dá para cortar.', rotulo: 'Ver o dinheiro', ir: () => irSecao('dinheiro') }
        : emCasaDosPais && i >= 18 && rendaPropriaMensal(vida) > 0 && secao !== 'casa' ? { texto: 'Com renda própria, dá para pensar em sair de casa.', rotulo: 'Ver a casa', ir: () => irSecao('casa') } : undefined} />
  );
}

/* ------------------------------------------------- Quem mora, o que há (REWORK 7) */

/** Quem divide a casa com você: os rostos (e os bichos), um toque abre a ficha — a casa é gente antes de ser imóvel. */
function QuemMoraAqui({ vida, abrirPessoa }: { vida: Vida; abrirPessoa: (id: string) => void }) {
  const c = emCasa(vida);
  if (!c.pessoas.length) return null;
  return (
    <Secao titulo="Quem mora com você">
      <ul className="moradores">
        {c.pessoas.map(p => {
          const vin = vida.vinculos[p.id];
          return (
            <li key={p.id}>
              <button type="button" className="morador" onClick={() => abrirPessoa(p.id)}>
                <Retrato visual={p.visual} genero={p.genero} idade={idadePessoa(vida, p)} semente={p.pet?.semente ?? p.id} tamanho={56} especie={p.especie} porte={p.pet?.porte} rotulo={p.nome} />
                <span className="morador__nome">{p.nome || 'Bebê'}</span>
                {vin && <span className="morador__papel">{rotuloDe(vida, p, vin)}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </Secao>
  );
}

/** O que há dentro de casa: as coisas (as suas e as da casa), como objetos — o uso e a venda moram em Patrimônio. */
function NaCasa({ vida, irSecao }: { vida: Vida; irSecao: (s: SecaoVida) => void }) {
  const lista = coisasDaVida(vida);
  if (!lista.length) return null;
  return (
    <Secao titulo="O que há em casa">
      <ul className="na-casa">
        {lista.slice(0, 10).map(t => { const c = coisa(t.coisaId); const x = varianteDe(t); return c ? <li key={t.id} title={c.nome}><DesenhoObjeto coisaId={t.coisaId} cor={x.cor} tamanho={52} rotulo={`${c.nome}, ${x.nome}`} /><span>{c.nome.charAt(0).toUpperCase() + c.nome.slice(1)}</span></li> : null; })}
      </ul>
      <button type="button" className="link" onClick={() => irSecao('pertences')}>Usar, cuidar, vender — em Patrimônio →</button>
    </Secao>
  );
}

/* ---------------------------------------------------------- Independência */

/** Quem paga a casa onde você mora — a transição, não uma data (`independencia`). */
function Independencia({ vida, agir, irSecao }: { vida: Vida; agir: (a: Acao) => boolean; irSecao: (s: SecaoVida) => void }) {
  const l = independencia(vida);
  const i = idade(vida);
  const emCasa = vida.moradia.tipo === 'pais' || vida.moradia.tipo === 'parente';
  const renda = rendaPropriaMensal(vida);
  const esperado = contribuicaoEsperada(vida);
  const c = vida.origem.contribuicao ?? 'combinado';
  const mudanca = necessidadeDe(vida, 'mudanca');
  return (
    <Secao titulo="Quem paga a casa">
      <p className={`independencia independencia--${l.fase}`}><strong>{l.palavra}.</strong> {l.texto}</p>
      {emCasa && i >= AUTONOMIA.contribuir.idade && renda > 0 && (
        <div className="grupo-acoes grupo-acoes--linha" aria-label="Quanto você põe em casa">
          <span className="rotulo-pequeno">Nas contas de casa{esperado > 0 ? ` (a casa precisaria de uns ${dinheiroCurto(renda * esperado)}/mês)` : ''}:</span>
          {c !== 'combinado' && <BotaoAcao vida={vida} acao={{ tipo: 'contribuicao', valor: 'combinado' }} agir={agir} variante="discreto">{esperado > 0 ? 'Pôr o combinado' : 'Não pôr nada (a casa não precisa)'}</BotaoAcao>}
          {c !== 'mais' && <BotaoAcao vida={vida} acao={{ tipo: 'contribuicao', valor: 'mais' }} agir={agir} variante="discreto">Pôr mais</BotaoAcao>}
          {c !== 'nada' && esperado > 0 && <BotaoAcao vida={vida} acao={{ tipo: 'contribuicao', valor: 'nada' }} agir={agir} variante="discreto">Não pôr nada</BotaoAcao>}
        </div>
      )}
      {mudanca && i >= 18 && (
        <p className="nota">Sair de casa pede {dinheiroCurto(mudanca.valor)} a mais do que você tem ({mudanca.texto}). <button type="button" className="link" onClick={() => irSecao('dinheiro')}>Pedir ajuda à família, em Dinheiro →</button></p>
      )}
    </Secao>
  );
}

/* ------------------------------------------------------------- O dinheiro da criança (REWORK 10.5 · ECO-04) */

/**
 * O que a criança pode fazer com e por dinheiro — sempre pela família: pedir, ganhar com uma tarefa ou com brigadeiros
 * (um adulto ajudando), guardar e, com o que guardou, comprar o que é da idade (a chuteira, o tabuleiro, o violino).
 */
function DinheiroDaCrianca({ vida, agir, irCompras }: { vida: Vida; agir: (a: Acao) => boolean; irCompras: () => void }) {
  return (
    <Secao titulo="O seu dinheiro">
      <p className="nota">No cofrinho: <strong>{dinheiroCurto(Math.max(0, vida.financas.conta))}</strong>. Com o que guardar, dá para comprar o que é da sua idade — com a família junto.</p>
      {/* REWORK 10.6 · INF-03: de onde vem o dinheiro (e com que frequência): o que é seu, o que é da casa. */}
      <ul className="origem-do-dinheiro" aria-label="De onde vem o seu dinheiro">
        {mesadaDaFamilia(vida) > 0 ? <li><strong>Mesada</strong> · {dinheiroCurto(mesadaDaFamilia(vida))} todo mês, da família (uns 40% sobram para guardar; o resto vai em lanche e miudezas)</li> : <li><strong>Mesada</strong> · {idade(vida) < 8 ? 'a partir dos 8 anos' : 'a casa não tem folga para mesada agora'}</li>}
        <li><strong>Pedir aos responsáveis</strong> · uma vez por ano{vida.anoAtual.acoes.includes('crianca:pedir') ? ' (já pedido este ano)' : ''}; para algo da loja, o pedido é na própria loja</li>
        <li><strong>Tarefas pagas e brigadeiros</strong> · uma vez por ano cada, sempre com um adulto</li>
        <li><strong>Presentes</strong> · no aniversário, às vezes (os avós)</li>
        <li><strong>O dinheiro da casa</strong> · {['está no limite', 'está apertado', 'dá para o mês', 'sobra um pouco', 'sobra bastante'][recursosDaFamilia(vida).folga] ?? 'é da família'} — é dos adultos, não seu</li>
      </ul>
      <div className="grupo-acoes">
        <BotaoAcao vida={vida} acao={{ tipo: 'crianca', oque: 'pedir' }} agir={agir} variante="secundario">Pedir dinheiro aos responsáveis</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'crianca', oque: 'tarefas' }} agir={agir} variante="discreto">Combinar tarefas de casa pagas</BotaoAcao>
        <BotaoAcao vida={vida} acao={{ tipo: 'crianca', oque: 'brigadeiro' }} agir={agir} variante="discreto">Vender brigadeiros (com um adulto ajudando)</BotaoAcao>
      </div>
      {idade(vida) >= 8 && <button type="button" className="link" onClick={irCompras}>Ver o que dá para comprar →</button>}
    </Secao>
  );
}

/* ------------------------------------------------------------- A família */

/** A casa de onde você veio: como ela está hoje, o que já passou entre vocês, e o pedido (quando há uma necessidade). */
function AFamilia({ vida, agir, abrirPessoa }: { vida: Vida; agir: (a: Acao) => boolean; abrirPessoa: (id: string) => void }) {
  const i = idade(vida);
  const pr = principal(vida);
  const apoios = (vida.origem.apoios ?? []).filter(a => a.sentido !== 'negado' || vida.t - a.t <= 36).slice(-4).reverse();
  const motivos = MOTIVOS_DE_AJUDA.filter(m => necessidadeDe(vida, m));
  return (
    <Secao titulo="A família">
      <p className="nota">{leituraDaOrigem(vida)}{vida.origem.bairro ? ` Você cresceu ${vida.origem.bairro}.` : ''}</p>
      {apoios.length > 0 && (
        <ul className="apoios">
          {apoios.map((a, k) => {
            const p = a.pessoaId ? vida.pessoas[a.pessoaId] : undefined;
            return <li key={k}><span className="apoios__ano">{anoDe(a.t)}</span> {a.sentido === 'recebeu' ? `${p?.nome ?? 'A família'} ajudou ${ROTULO_MOTIVO[a.motivo]}: ${dinheiroCurto(a.valor)}` : a.sentido === 'deu' ? `Você ajudou ${p?.nome ?? 'a família'}: ${dinheiroCurto(a.valor)}` : `Pediu ajuda ${ROTULO_MOTIVO[a.motivo]}; não houve como`}</li>;
          })}
        </ul>
      )}
      {i >= AUTONOMIA.pedir_ajuda.idade && pr && motivos.length > 0 && (
        <div className="grupo-acoes">
          {motivos.map(m => <BotaoAcao key={m} vida={vida} acao={{ tipo: 'pedir_ajuda_familia', motivo: m }} agir={agir} variante="secundario" mostrarChance>{`Pedir ajuda a ${pr.p.nome} ${ROTULO_MOTIVO[m]} (${dinheiroCurto(necessidadeDe(vida, m)!.valor)})`}</BotaoAcao>)}
        </div>
      )}
      {pr && <button type="button" className="link" onClick={() => abrirPessoa(pr.p.id)}>Falar com {pr.p.nome}, em Pessoas →</button>}
    </Secao>
  );
}
