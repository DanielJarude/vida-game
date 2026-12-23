/**
 * VIDA 57 · fase 5: doze ramos novos para o negócio de dono, no mesmo formato de `dados/negocios` (entram no fim do
 * catálogo: a ordem dos antigos não muda). Cada um tem o que os outros têm: o capital, a estrada que conta, as funções
 * da equipe, a presença, os jeitos de vender, as ações do ofício, o nome da firma, o medidor e as palavras da gestão.
 *
 * O capital é o de quem começa pequeno, na escala dos outros negócios do jogo: a transportadora é um caminhão usado, com
 * entrada; a empresa de ônibus, um micro-ônibus usado; o posto, um ponto arrendado, com a bandeira da distribuidora; a
 * revenda, um pátio alugado com meia dúzia de veículos. Crescer vem depois, pelo porte.
 *
 * `desde` é o ano em que o ramo passa a existir como negócio de rua (antes disso não aparece). As datas estão em
 * `docs/VIDA57-FONTES.md`.
 */
import type { TipoNegocio } from '../dados/negocios';

export const NEGOCIOS57: readonly TipoNegocio[] = [
  { id: 'transportadora', nome: 'uma transportadora', ocupacaoId: 'dono_transportadora', capital: 70000, trilhas: ['estrada', 'logistica', 'transporte'], meses: 36, funcoes: [['motorista de caminhão', 'motorista de caminhão'], ['ajudante de carga', 'ajudante de carga'], ['conferente', 'conferente']], folha: 2.1,
    presenca: 'atendimento', estrategias: ['bairro', 'qualidade', 'preco', 'escala'], acoes: ['estrutura', 'especializar', 'fornecedor'], cliente: 'cliente', desde: 1920 },
  { id: 'empresa_onibus', nome: 'uma empresa de ônibus', ocupacaoId: 'dono_empresa_onibus', capital: 85000, trilhas: ['estrada', 'transporte'], meses: 48, funcoes: [['motorista de ônibus', 'motorista de ônibus'], ['cobrador', 'cobradora'], ['mecânico de frota', 'mecânica de frota']], folha: 2,
    presenca: 'atendimento', estrategias: ['bairro', 'qualidade', 'preco', 'escala'], acoes: ['estrutura', 'especializar', 'fornecedor'], cliente: 'passageiro', desde: 1925 },
  { id: 'padaria', nome: 'uma padaria', ocupacaoId: 'dono_padaria', capital: 55000, trilhas: ['alimentacao', 'confeitaria'], meses: 24, dominio: 'cozinha', habilidade: 55, funcoes: [['padeiro', 'padeira'], ['balconista', 'balconista'], ['confeiteiro', 'confeiteira']], folha: 1.3,
    presenca: 'rua', estrategias: ['bairro', 'qualidade', 'preco', 'online'], acoes: ['estrutura', 'especializar', 'delivery', 'fornecedor'], cliente: 'freguês' },
  { id: 'mercado', nome: 'um mercado', ocupacaoId: 'dono_mercado', capital: 50000, trilhas: ['comercio', 'vendas'], meses: 36, dominio: 'vendas', habilidade: 55, funcoes: [['caixa', 'caixa'], ['repositor', 'repositora'], ['açougueiro', 'açougueira']], folha: 1.2,
    presenca: 'rua', estrategias: ['bairro', 'preco', 'qualidade', 'online'], acoes: ['estrutura', 'especializar', 'delivery', 'fornecedor'], cliente: 'freguês' },
  { id: 'farmacia', nome: 'uma farmácia', ocupacaoId: 'dono_farmacia', capital: 60000, trilhas: ['farmacia', 'comercio', 'vendas'], meses: 36, funcoes: [['farmacêutico', 'farmacêutica'], ['balconista de farmácia', 'balconista de farmácia'], ['caixa', 'caixa']], folha: 1.8,
    presenca: 'rua', estrategias: ['bairro', 'preco', 'qualidade', 'online'], acoes: ['estrutura', 'especializar', 'delivery', 'fornecedor'], cliente: 'cliente' },
  { id: 'posto', nome: 'um posto de combustível', ocupacaoId: 'dono_posto', capital: 90000, trilhas: ['posto', 'comercio', 'vendas'], meses: 36, funcoes: [['frentista', 'frentista'], ['caixa', 'caixa'], ['lavador', 'lavadora']], folha: 1.3,
    presenca: 'rua', estrategias: ['bairro', 'preco', 'qualidade', 'escala'], acoes: ['estrutura', 'especializar', 'fornecedor'], cliente: 'cliente', desde: 1920 },
  { id: 'bar', nome: 'um bar', ocupacaoId: 'dono_bar', capital: 28000, trilhas: ['alimentacao', 'atendimento', 'bar'], meses: 12, dominio: 'cozinha', habilidade: 45, funcoes: [['garçom', 'garçonete'], ['cozinheiro', 'cozinheira'], ['ajudante de bar', 'ajudante de bar']], folha: 1.2,
    presenca: 'rua', estrategias: ['bairro', 'qualidade', 'preco', 'online'], acoes: ['estrutura', 'especializar', 'delivery', 'fornecedor'], cliente: 'freguês' },
  { id: 'pet_shop', nome: 'um pet shop', ocupacaoId: 'dono_pet_shop', capital: 32000, trilhas: ['comercio', 'veterinaria', 'vendas'], meses: 24, dominio: 'vendas', habilidade: 50, funcoes: [['banhista e tosador', 'banhista e tosadora'], ['atendente', 'atendente']], folha: 1.25,
    presenca: 'rua', estrategias: ['bairro', 'qualidade', 'preco', 'online'], acoes: ['estrutura', 'especializar', 'agenda_online', 'fornecedor'], cliente: 'tutor', desde: 1975 },
  { id: 'autoescola', nome: 'uma autoescola', ocupacaoId: 'dono_autoescola', capital: 55000, trilhas: ['estrada', 'transporte', 'educacao'], meses: 48, funcoes: [['instrutor de direção', 'instrutora de direção'], ['atendente', 'atendente']], folha: 1.7,
    presenca: 'atendimento', estrategias: ['bairro', 'qualidade', 'preco', 'escala'], acoes: ['estrutura', 'especializar', 'agenda_online'], cliente: 'aluno', desde: 1930 },
  { id: 'agencia_viagens', nome: 'uma agência de viagens', ocupacaoId: 'dono_agencia_viagens', capital: 18000, trilhas: ['vendas', 'atendimento', 'comercio', 'turismo'], meses: 24, dominio: 'vendas', habilidade: 55, funcoes: [['agente de viagens', 'agente de viagens'], ['atendente', 'atendente']], folha: 1.6, emCasa: true,
    presenca: 'atendimento', estrategias: ['bairro', 'qualidade', 'escala', 'online'], acoes: ['estrutura', 'especializar', 'agenda_online'], cliente: 'cliente', desde: 1925 },
  { id: 'revenda_veiculos', nome: 'uma revenda de veículos', ocupacaoId: 'dono_revenda_veiculos', capital: 70000, trilhas: ['vendas', 'mecanica', 'comercio'], meses: 36, dominio: 'vendas', habilidade: 58, funcoes: [['vendedor de veículos', 'vendedora de veículos'], ['preparador de veículos', 'preparadora de veículos']], folha: 1.6,
    presenca: 'rua', estrategias: ['bairro', 'qualidade', 'preco', 'online'], acoes: ['estrutura', 'especializar', 'fornecedor'], cliente: 'cliente', desde: 1925 },
  { id: 'confeccao', nome: 'uma confecção', ocupacaoId: 'dono_confeccao', capital: 30000, trilhas: ['costura', 'industria', 'comercio'], meses: 24, dominio: 'manual', habilidade: 55, funcoes: [['costureiro', 'costureira'], ['cortador', 'cortadora'], ['auxiliar de acabamento', 'auxiliar de acabamento']], folha: 1.25, emCasa: true,
    presenca: 'atendimento', estrategias: ['bairro', 'qualidade', 'preco', 'escala'], acoes: ['estrutura', 'especializar', 'fornecedor'], cliente: 'cliente' }
];

/** O nome da firma (o nome e o sobrenome de quem abre). */
export const NOME_DO_NEGOCIO57: Record<string, (nome: string, sobrenome: string) => string> = {
  transportadora: (_n, s) => `Transportes ${s}`, empresa_onibus: (_n, s) => `Viação ${s}`, padaria: n => `Padaria ${n}`, mercado: (_n, s) => `Mercado ${s}`, farmacia: (_n, s) => `Farmácia ${s}`,
  posto: (_n, s) => `Posto ${s}`, bar: n => `Bar de ${n}`, pet_shop: n => `Pet Shop ${n}`, autoescola: (_n, s) => `Autoescola ${s}`, agencia_viagens: (_n, s) => `${s} Viagens`,
  revenda_veiculos: (_n, s) => `${s} Veículos`, confeccao: (_n, s) => `Confecções ${s}`
};

export const ROTULO_ESTRUTURA57: Record<string, string> = {
  transportadora: 'Mais um caminhão e um galpão para a carga', empresa_onibus: 'Mais um ônibus e uma garagem própria', padaria: 'Forno novo, balcão refrigerado e mais mesas', mercado: 'Mais gôndolas, câmara fria e um caixa a mais',
  farmacia: 'Reformar a loja e montar a sala de aplicação', posto: 'Trocar as bombas e cobrir a pista', bar: 'Reformar o salão e a cozinha', pet_shop: 'Montar a sala de banho e tosa',
  autoescola: 'Mais um carro de aula e uma sala maior', agencia_viagens: 'Uma loja de rua, com vitrine', revenda_veiculos: 'Um pátio maior e coberto', confeccao: 'Máquinas de costura industriais e mesa de corte'
};
export const ROTULO_ESPECIALIZAR57: Record<string, string> = {
  transportadora: 'Especializar-se em carga refrigerada', empresa_onibus: 'Entrar no fretamento para empresas', padaria: 'Fazer pão de fermentação longa e confeitaria fina', mercado: 'Açougue e hortifrúti próprios, de primeira',
  farmacia: 'Abrir a manipulação', posto: 'Abrir a troca de óleo e a lavagem', bar: 'Ter música ao vivo e um cardápio de petiscos da casa', pet_shop: 'Ter veterinário na casa',
  autoescola: 'Dar aula para carteira de caminhão e ônibus', agencia_viagens: 'Montar roteiros sob medida', revenda_veiculos: 'Trabalhar só com seminovos revisados e com garantia', confeccao: 'Ter marca própria, além de costurar para os outros'
};
export const ESPECIALIDADE57: Record<string, string> = {
  transportadora: 'carga refrigerada', empresa_onibus: 'fretamento para empresas', padaria: 'pão de fermentação longa e confeitaria fina', mercado: 'açougue e hortifrúti de primeira',
  farmacia: 'manipulação', posto: 'troca de óleo e lavagem', bar: 'música ao vivo e os petiscos da casa', pet_shop: 'veterinário na casa',
  autoescola: 'carteira de caminhão e ônibus', agencia_viagens: 'roteiros sob medida', revenda_veiculos: 'seminovos revisados, com garantia', confeccao: 'a marca própria'
};
export const QUEM_INDICA57: Record<string, string> = {
  transportadora: 'indústrias, atacadistas e despachantes', empresa_onibus: 'escolas, empresas e agências de turismo', autoescola: 'escolas, despachantes e empresas de transporte',
  agencia_viagens: 'empresas, clubes e organizadores de eventos', confeccao: 'lojistas, escolas e empresas que encomendam uniforme'
};

/** O medidor do negócio: o que se conta em cada ramo (`c` é a clientela, de 0 a 100; `cheio`, de 0 a 1). */
export const MEDIDOR57: Record<string, (c: number, cheio: number) => { rotulo: string; valor: string }> = {
  transportadora: c => ({ rotulo: 'Os fretes', valor: `${Math.max(0, Math.round(c / 4))} no mês` }),
  empresa_onibus: c => ({ rotulo: 'Os passageiros', valor: `${Math.max(0, Math.round(c * 45))} no mês` }),
  padaria: c => ({ rotulo: 'A fornada', valor: `${Math.max(0, Math.round(c * 18))} pães por dia` }),
  mercado: (_c, cheio) => ({ rotulo: 'O giro', valor: `o estoque dura ${Math.max(1, Math.round(10 - cheio * 8))} semanas` }),
  farmacia: c => ({ rotulo: 'O balcão', valor: `${Math.max(0, Math.round(c * 2.2))} atendimentos por dia` }),
  posto: c => ({ rotulo: 'A pista', valor: `${Math.max(0, Math.round(c * 4))} carros por dia` }),
  bar: c => ({ rotulo: 'As mesas', valor: `${Math.max(0, Math.round(c / 4))} ocupadas numa noite boa` }),
  pet_shop: c => ({ rotulo: 'O banho e tosa', valor: `${Math.max(0, Math.round(c * 1.2))} bichos por semana` }),
  autoescola: c => ({ rotulo: 'Os alunos', valor: `${Math.max(0, Math.round(c * 0.8))} em aula` }),
  agencia_viagens: c => ({ rotulo: 'As viagens vendidas', valor: `${Math.max(0, Math.round(c / 3))} no mês` }),
  revenda_veiculos: c => ({ rotulo: 'O pátio', valor: `${Math.max(0, Math.round(c / 9))} vendas no mês` }),
  confeccao: c => ({ rotulo: 'A produção', valor: `${Math.max(0, Math.round(c * 22))} peças no mês` })
};

/** Os donos dos ramos novos, no formato de `dados/ocupacoes` (trilha, setor e salário de referência). */
export const DONOS57: { id: string; nome: [string, string]; trilha: string; setor: string; salario: number; licenca?: string }[] = [
  { id: 'dono_transportadora', nome: ['dono de transportadora', 'dona de transportadora'], trilha: 'estrada', setor: 'transporte', salario: 9000 },
  { id: 'dono_empresa_onibus', nome: ['dono de empresa de ônibus', 'dona de empresa de ônibus'], trilha: 'estrada', setor: 'transporte', salario: 10000 },
  { id: 'dono_padaria', nome: ['dono de padaria', 'dona de padaria'], trilha: 'alimentacao', setor: 'alimentacao', salario: 7000 },
  { id: 'dono_mercado', nome: ['dono de mercado', 'dona de mercado'], trilha: 'comercio', setor: 'comercio', salario: 6800 },
  { id: 'dono_farmacia', nome: ['dono de farmácia', 'dona de farmácia'], trilha: 'farmacia', setor: 'comercio', salario: 8000 },
  { id: 'dono_posto', nome: ['dono de posto', 'dona de posto'], trilha: 'posto', setor: 'comercio', salario: 11000 },
  { id: 'dono_bar', nome: ['dono de bar', 'dona de bar'], trilha: 'alimentacao', setor: 'alimentacao', salario: 5400 },
  { id: 'dono_pet_shop', nome: ['dono de pet shop', 'dona de pet shop'], trilha: 'comercio', setor: 'comercio', salario: 5000 },
  { id: 'dono_autoescola', nome: ['dono de autoescola', 'dona de autoescola'], trilha: 'estrada', setor: 'transporte', salario: 7500 },
  { id: 'dono_agencia_viagens', nome: ['dono de agência de viagens', 'dona de agência de viagens'], trilha: 'vendas', setor: 'comercio', salario: 5500 },
  { id: 'dono_revenda_veiculos', nome: ['dono de revenda de veículos', 'dona de revenda de veículos'], trilha: 'vendas', setor: 'comercio', salario: 9000 },
  { id: 'dono_confeccao', nome: ['dono de confecção', 'dona de confecção'], trilha: 'costura', setor: 'industria', salario: 5200 }
];
