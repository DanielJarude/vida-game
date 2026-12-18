/**
 * VIDA 57 · fase 3: a busca acha o sistema pelo nome que o jogador usa. A tabela junta as palavras que falharam nos
 * testes de vida (bicho, samba, astronauta, estelionato, diretor) com as populares; cada uma tem de trazer a entrada
 * esperada entre as três primeiras.
 */
import { describe, expect, it } from 'vitest';
import { GRUPO_DA_INTENCAO, MAPA_DE_INTENCOES, buscarIntencoes } from '../navegacao';

const TABELA: [string, string][] = [
  ['agente', 'agencia'], ['agência', 'agencia'], ['empresário de jogador', 'agencia'], ['futebol feminino', 'carreira_esporte'], ['geladeira', 'comprar'], ['sofá', 'comprar'], ['tv', 'comprar'],
  ['computador', 'comprar'], ['roupa', 'comprar'], ['bicho', 'submundo'], ['jogo do bicho', 'submundo'], ['banca', 'submundo'], ['apontador', 'submundo'], ['crime', 'submundo'], ['traficante', 'submundo'],
  ['tráfico', 'submundo'], ['estelionato', 'submundo'], ['golpe', 'submundo'], ['agiota', 'submundo'], ['assaltante', 'submundo'], ['ficha', 'submundo'], ['antecedentes', 'submundo'], ['tornozeleira', 'submundo'],
  ['prisão', 'submundo'], ['samba', 'carnaval'], ['escola de samba', 'carnaval'], ['carnaval', 'carnaval'], ['torcida', 'torcida'], ['organizada', 'torcida'], ['astronauta', 'astronauta'], ['espaço', 'astronauta'],
  ['nasa', 'astronauta'], ['diretor de cinema', 'arte_carreira'], ['cinema', 'arte_carreira'], ['filme', 'arte_carreira'], ['roteirista', 'arte_carreira'], ['cantor', 'arte_carreira'], ['novela', 'arte_carreira'],
  ['INSS', 'aposentadoria'], ['aposentar', 'aposentadoria'], ['aposentadoria', 'aposentadoria'], ['previdência', 'aposentadoria'], ['seleção', 'carreira_esporte'], ['convocação', 'carreira_esporte'],
  ['copa do mundo', 'carreira_esporte'], ['olimpíada', 'carreira_esporte'], ['olimpíadas', 'carreira_esporte'], ['mudar de clube', 'carreira_esporte'], ['transferência', 'carreira_esporte'],
  ['patrocínio', 'fama'], ['patrocinador', 'fama'], ['fama', 'fama'], ['famoso', 'fama'], ['seguidores', 'rede'], ['influenciador', 'rede'], ['tiktok', 'rede'], ['instagram', 'rede'], ['youtube', 'rede'],
  ['caminhoneiro', 'estrada'], ['frete', 'estrada'], ['caminhão', 'estrada'], ['ônibus', 'estrada'], ['carreta', 'estrada'], ['van escolar', 'estrada'], ['viagem', 'viajar'], ['viajar', 'viajar'], ['passagem', 'viajar'], ['férias', 'viajar'], ['hotel', 'viajar'], ['romaria', 'viajar'], ['excursão', 'viajar'], ['conhecer o mundo', 'viajar'], ['empresa', 'empresa'], ['abrir empresa', 'negocio'],
  ['padaria', 'negocio'], ['restaurante', 'negocio'], ['mei', 'negocio'], ['cnpj', 'empresa'], ['igreja', 'religiao'], ['fé', 'religiao'], ['promessa', 'religiao'], ['missa', 'religiao'], ['culto', 'religiao'],
  ['terreiro', 'religiao'], ['padre', 'religiao'], ['médico', 'saude'], ['exame', 'saude'], ['plano de saúde', 'plano_saude'], ['sus', 'plano_saude'], ['tratamento', 'tratamento'], ['sequela', 'tratamento'], ['carência', 'tratamento'], ['histórico de saúde', 'tratamento'], ['ficha médica', 'tratamento'], ['cirurgia', 'cirurgia'],
  ['testamento', 'testamento'], ['herdeiros', 'testamento'], ['deserdar', 'testamento'], ['filho adulto', 'filho_adulto'], ['cuidar do neto', 'filho_adulto'], ['emprego para o filho', 'filho_adulto'],
  ['horta', 'rotina_aposentado'], ['dias vazios', 'rotina_aposentado'], ['bairro valorizou', 'valor_imovel'], ['enchente', 'valor_imovel'], ['promessa', 'comunidade_fe'], ['modo rápido', 'modo_rapido'], ['pular anos', 'modo_rapido'], ['compartilhar', 'compartilhar_vida'], ['desafio da semana', 'compartilhar_vida'], ['mandar a vida', 'compartilhar_vida'], ['dízimo', 'comunidade_fe'], ['romaria', 'comunidade_fe'], ['terreiro', 'comunidade_fe'],
  ['casamento', 'casar'], ['divórcio', 'casar'], ['separação', 'casar'], ['partilha', 'casar'], ['pensão', 'casar'], ['ciúme', 'casar'], ['guarda dos filhos', 'casar'], ['terapia de casal', 'casar'], ['dividir as contas', 'casar'], ['crise no casamento', 'casar'], ['neto', 'velhice'], ['herança', 'velhice'], ['testamento', 'velhice'],
  ['inventário', 'velhice'], ['bairro', 'cidade'], ['prefeito', 'politica_mandato'], ['vereador', 'politica_mandato'], ['sindicato', 'sindicato'], ['greve', 'sindicato'], ['reitor', 'reitoria'],
  ['diretor de hospital', 'hospital_direcao'], ['juiz', 'justica'], ['promotor', 'justica'], ['delegado', 'justica'], ['concurso', 'concurso'], ['edital', 'concurso'], ['exército', 'farda'], ['guerra', 'farda'],
  ['investir', 'investir'], ['poupança', 'investir'], ['aluguel', 'casa'], ['comprar casa', 'casa'], ['imóvel', 'casa'], ['carro', 'carro'], ['garagem', 'garagem'], ['cnh', 'cnh'], ['carteira de motorista', 'cnh'],
  ['cachorro', 'pet'], ['cavalo', 'cavalo'], ['fazenda', 'campo'], ['loteria', 'apostar'], ['tatuagem', 'tatuagem'], ['cabelo', 'cabelo'], ['dieta', 'condicionamento'], ['terapia', 'cabeca'],
  ['depressão', 'cabeca'], ['bebida', 'vicios'], ['droga', 'vicios'], ['cigarro', 'vicios'], ['violão', 'violao'], ['e-sports', 'esports'], ['kart', 'kart'], ['fórmula 1', 'kart'], ['peneira', 'base_esporte'],
  ['natação', 'base_esporte'], ['vôlei', 'base_esporte'], ['técnico', 'tecnico'], ['dono de clube', 'dono_clube'], ['aumento', 'pedir_aumento'], ['emprego', 'emprego'], ['estágio', 'emprego'],
  ['faculdade', 'faculdade'], ['enem', 'faculdade'], ['bolsa', 'bolsa'], ['morar fora', 'mudar_pais'], ['visto', 'mudar_pais'], ['patrimônio', 'patrimonio'], ['compartilhar', 'cartao'],
  ['cartão da vida', 'cartao'], ['salvar', 'salvar'], ['save', 'salvar'], ['dívida', 'patrimonio']
];

describe('a busca do menu', () => {
  it('tem pelo menos 150 palavras na tabela', () => { expect(TABELA.length).toBeGreaterThanOrEqual(150); });
  it.each(TABELA)('"%s" acha %s entre as três primeiras', (palavra, id) => {
    expect(buscarIntencoes(palavra).slice(0, 3).map(x => x.id)).toContain(id);
  });
  it('toda entrada tem grupo, destino e um id só', () => {
    const ids = MAPA_DE_INTENCOES.map(x => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const x of MAPA_DE_INTENCOES) { expect(GRUPO_DA_INTENCAO[x.id], x.id).toBeTruthy(); expect(x.lugar.area).toBeTruthy(); }
  });
});
