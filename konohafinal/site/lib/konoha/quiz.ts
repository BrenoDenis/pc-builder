import type { TemaQuiz } from './tipos';
import type {
  DificuldadePerguntaQuiz,
  PerguntaBancoQuiz,
  RankMissaoNinja,
  RegiaoMapaNinja,
  StatusPerguntaQuiz,
} from './quizBanco/tiposQuiz';
import { PERGUNTAS_FASE_01 } from './quizBanco/fase01-componentes-basicos';
import { PERGUNTAS_FASE_02 } from './quizBanco/fase02-processador-uc';
import { PERGUNTAS_FASE_03 } from './quizBanco/fase03-ula';
import { PERGUNTAS_FASE_04 } from './quizBanco/fase04-ram-e-cache';
import { PERGUNTAS_FASE_05 } from './quizBanco/fase05-hierarquia-memoria';
import { PERGUNTAS_FASE_06 } from './quizBanco/fase06-sistemas-binarios';
import { PERGUNTAS_FASE_07 } from './quizBanco/fase07-conversao-bases';
import { PERGUNTAS_FASE_08 } from './quizBanco/fase08-registradores';
import { PERGUNTAS_FASE_09 } from './quizBanco/fase09-barramentos';
import { PERGUNTAS_FASE_10 } from './quizBanco/fase10-ciclo-instrucao';
import { PERGUNTAS_FASE_11 } from './quizBanco/fase11-entrada-e-saida';
import { PERGUNTAS_FASE_12 } from './quizBanco/fase12-von-neumann';

export type {
  DificuldadePerguntaQuiz,
  PerguntaBancoQuiz,
  RankMissaoNinja,
  RegiaoMapaNinja,
  StatusPerguntaQuiz,
};

/**
 * Base de Dados Educacional — Jornada Ninja de Hardware (Konoha Hardware)
 *
 * Estrutura oficial do banco de perguntas:
 * - 12 módulos/fases progressivas conectadas no Mapa Ninja.
 * - 55 perguntas únicas cadastradas POR MÓDULO (660 perguntas no total).
 * - Exatamente 20 perguntas ativas (`ativa: true`, `status: 'ativa'`) POR MÓDULO (240 ativas no total).
 * - Exatamente 35 perguntas reservadas (`ativa: false`, `status: 'reservada'`) POR MÓDULO (420 reservadas no total).
 *
 * REGRA OBRIGATÓRIA:
 * Nenhuma pergunta com `ativa: false` ou `status: 'reservada'` é exposta nas fases ou no modo Maratona.
 */

export interface FaseMapaQuiz extends TemaQuiz {
  numero: number;
  nomeMissao: string;
  temaHardware: string;
  rank: RankMissaoNinja;
  cenario: string;
  regiao: RegiaoMapaNinja;
  icone: string;
  resumoCenario: string;
}

export const PERGUNTAS_POR_FASE_QUIZ: Readonly<Record<string, readonly PerguntaBancoQuiz[]>> = {
  'componentes-basicos': PERGUNTAS_FASE_01,
  'processador-uc': PERGUNTAS_FASE_02,
  ula: PERGUNTAS_FASE_03,
  'ram-e-cache': PERGUNTAS_FASE_04,
  'hierarquia-memoria': PERGUNTAS_FASE_05,
  'sistemas-binarios': PERGUNTAS_FASE_06,
  'conversao-bases': PERGUNTAS_FASE_07,
  registradores: PERGUNTAS_FASE_08,
  barramentos: PERGUNTAS_FASE_09,
  'ciclo-instrucao': PERGUNTAS_FASE_10,
  'entrada-e-saida': PERGUNTAS_FASE_11,
  'von-neumann': PERGUNTAS_FASE_12,
};

/**
 * Repertório completo: 660 perguntas únicas (12 módulos × 55 perguntas = 240 ativas + 420 reservadas).
 */
export const BANCO_PERGUNTAS_QUIZ: readonly PerguntaBancoQuiz[] = [
  ...PERGUNTAS_FASE_01,
  ...PERGUNTAS_FASE_02,
  ...PERGUNTAS_FASE_03,
  ...PERGUNTAS_FASE_04,
  ...PERGUNTAS_FASE_05,
  ...PERGUNTAS_FASE_06,
  ...PERGUNTAS_FASE_07,
  ...PERGUNTAS_FASE_08,
  ...PERGUNTAS_FASE_09,
  ...PERGUNTAS_FASE_10,
  ...PERGUNTAS_FASE_11,
  ...PERGUNTAS_FASE_12,
];

/**
 * Filtro rígido: somente as 20 perguntas ativas de cada módulo (240 no total) ficam acessíveis ao Quiz.
 * As 35 perguntas reservadas de cada módulo (420 no total) permanecem isoladas e nunca são exibidas ou sorteadas.
 */
export const PERGUNTAS_ATIVAS_QUIZ: readonly PerguntaBancoQuiz[] = BANCO_PERGUNTAS_QUIZ.filter(
  (pergunta) => pergunta.ativa === true && pergunta.status === 'ativa'
);

export const PERGUNTAS_RESERVADAS_QUIZ: readonly PerguntaBancoQuiz[] = BANCO_PERGUNTAS_QUIZ.filter(
  (pergunta) => !pergunta.ativa || pergunta.status === 'reservada'
);

/**
 * Embaralhamento Fisher-Yates sem mutação e sem repetições.
 */
export function embaralharSemRepeticao<T>(itens: readonly T[]): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

/**
 * Retorna exclusivamente as 20 perguntas ativas pertencentes ao módulo informado,
 * garantindo isolamento por módulo, exclusão de reservadas e ausência de duplicatas.
 */
export function obterPerguntasAtivasDaFase(faseId: string): PerguntaBancoQuiz[] {
  const vistos = new Set<string>();
  const resultado: PerguntaBancoQuiz[] = [];

  for (const pergunta of PERGUNTAS_ATIVAS_QUIZ) {
    if (pergunta.faseId !== faseId) continue;
    if (vistos.has(pergunta.id)) continue;
    vistos.add(pergunta.id);
    resultado.push(pergunta);
  }

  return resultado;
}

export function obterPerguntasReservadasDaFase(faseId: string): PerguntaBancoQuiz[] {
  return PERGUNTAS_RESERVADAS_QUIZ.filter((pergunta) => pergunta.faseId === faseId);
}

export const ESTATISTICAS_BANCO_QUIZ = {
  totalFases: 12,
  perguntasPorFase: 55,
  perguntasAtivasPorFase: 20,
  perguntasReservadasPorFase: 35,
  totalPerguntas: BANCO_PERGUNTAS_QUIZ.length,
  perguntasAtivas: PERGUNTAS_ATIVAS_QUIZ.length,
  perguntasReservadas: PERGUNTAS_RESERVADAS_QUIZ.length,
} as const;

interface DefinicaoFaseMapa {
  numero: number;
  id: string;
  nomeMissao: string;
  temaHardware: string;
  etiqueta: string;
  rank: RankMissaoNinja;
  cenario: string;
  regiao: RegiaoMapaNinja;
  icone: string;
  resumoCenario: string;
  descricao: string;
}

const DEFINICOES_FASES_MAPA: readonly DefinicaoFaseMapa[] = [
  {
    numero: 1,
    id: 'componentes-basicos',
    nomeMissao: 'Academia Ninja',
    temaHardware: 'Componentes básicos de um computador',
    etiqueta: 'Fase 01 · Rank D · Konoha',
    rank: 'D',
    cenario: 'Academia de Konoha',
    regiao: 'konoha',
    icone: '🏫',
    resumoCenario: 'Ponto de partida na Vila Oculta da Folha',
    descricao:
      'Domine os fundamentos da arquitetura física: placa-mãe, memória principal (RAM) e armazenamento secundário (SSD/HD).',
  },
  {
    numero: 2,
    id: 'processador-uc',
    nomeMissao: 'Primeira Missão de Konoha',
    temaHardware: 'Processador e unidade de controle',
    etiqueta: 'Fase 02 · Rank D · Konoha',
    rank: 'D',
    cenario: 'Vila Oculta da Folha',
    regiao: 'konoha',
    icone: '🍃',
    resumoCenario: 'Primeira patrulha técnica pelas ruas da Vila',
    descricao:
      'Descubra como a CPU coordena instruções através da Unidade de Controle (UC) e do sinal de Clock.',
  },
  {
    numero: 3,
    id: 'ula',
    nomeMissao: 'Campo de Treinamento 7',
    temaHardware: 'Unidade lógica e aritmética (ULA)',
    etiqueta: 'Fase 03 · Rank D · Konoha',
    rank: 'D',
    cenario: 'Campo de Treinamento',
    regiao: 'konoha',
    icone: '🎯',
    resumoCenario: 'Treino de precisão lógica com os troncos shinobi',
    descricao:
      'Compreenda o circuito responsável por cálculos matemáticos e comparações lógicas dentro do processador.',
  },
  {
    numero: 4,
    id: 'ram-e-cache',
    nomeMissao: 'Portão de Konoha',
    temaHardware: 'Memória RAM e memória cache',
    etiqueta: 'Fase 04 · Rank C · Fronteira',
    rank: 'C',
    cenario: 'Portões de Konoha',
    regiao: 'floresta',
    icone: '⛩️',
    resumoCenario: 'Saída da vila rumo às missões de campo',
    descricao:
      'Veja por que a Cache SRAM ultrarrápida e o Dual Channel aceleram drasticamente o fluxo de dados para a CPU.',
  },
  {
    numero: 5,
    id: 'hierarquia-memoria',
    nomeMissao: 'Trilha dos Pergaminhos',
    temaHardware: 'Hierarquia de memória',
    etiqueta: 'Fase 05 · Rank C · Floresta',
    rank: 'C',
    cenario: 'Bosque dos Pergaminhos',
    regiao: 'floresta',
    icone: '📜',
    resumoCenario: 'Caminho sombreado antes da Floresta da Morte',
    descricao:
      'Analise a pirâmide de velocidade, capacidade e custo desde os registradores internos até o SSD.',
  },
  {
    numero: 6,
    id: 'sistemas-binarios',
    nomeMissao: 'Floresta da Morte',
    temaHardware: 'Sistemas binários',
    etiqueta: 'Fase 06 · Rank C · Floresta',
    rank: 'C',
    cenario: 'Floresta da Morte',
    regiao: 'floresta',
    icone: '🌲',
    resumoCenario: 'Zona densa de sobrevivência lógica em bits e bytes',
    descricao:
      'Entenda por que transistores operam em base 2 e quantos valores distintos cabem em 1 Byte.',
  },
  {
    numero: 7,
    id: 'conversao-bases',
    nomeMissao: 'Torre Central da Floresta',
    temaHardware: 'Sistemas de numeração e conversão',
    etiqueta: 'Fase 07 · Rank B · Exame Chūnin',
    rank: 'B',
    cenario: 'Torre Central',
    regiao: 'chunin',
    icone: '🏯',
    resumoCenario: 'Decifre códigos entre Binário, Decimal e Hexadecimal',
    descricao:
      'Pratique a conversão entre base 2, base 10 e base 16 para leitura de endereços e dados de memória.',
  },
  {
    numero: 8,
    id: 'registradores',
    nomeMissao: 'Arena do Exame Chūnin',
    temaHardware: 'Registradores da CPU',
    etiqueta: 'Fase 08 · Rank B · Exame Chūnin',
    rank: 'B',
    cenario: 'Arena Chūnin',
    regiao: 'chunin',
    icone: '⚔️',
    resumoCenario: 'Duelo tático no coração do processador',
    descricao:
      'Conheça as memórias mais rápidas do chip, incluindo o papel estratégico do Program Counter (PC).',
  },
  {
    numero: 9,
    id: 'barramentos',
    nomeMissao: 'Ponte das Nuvens',
    temaHardware: 'Barramentos do sistema',
    etiqueta: 'Fase 09 · Rank B · Fronteira Shinobi',
    rank: 'B',
    cenario: 'Grande Ponte Shinobi',
    regiao: 'chunin',
    icone: '🌉',
    resumoCenario: 'Rotas de comunicação entre CPU, RAM e periféricos',
    descricao:
      'Entenda os barramentos de Dados, Endereços e Controle e o papel do PCI Express em placas de vídeo e SSDs NVMe.',
  },
  {
    numero: 10,
    id: 'ciclo-instrucao',
    nomeMissao: 'Treinamento no Monte Myōboku',
    temaHardware: 'Ciclo busca, decodificação e execução',
    etiqueta: 'Fase 10 · Rank A · Treino Avançado',
    rank: 'A',
    cenario: 'Monte Myōboku',
    regiao: 'hokage',
    icone: '⛰️',
    resumoCenario: 'Domínio do ritmo sábio de execução em pipeline',
    descricao:
      'Acompanhe o ciclo Fetch-Decode-Execute e descubra como o Pipelining multiplica a vazão da CPU.',
  },
  {
    numero: 11,
    id: 'entrada-e-saida',
    nomeMissao: 'Missão Especial ANBU',
    temaHardware: 'Entrada, saída e DMA',
    etiqueta: 'Fase 11 · Rank A · Elite Jōnin',
    rank: 'A',
    cenario: 'Santuário ANBU',
    regiao: 'hokage',
    icone: '🎭',
    resumoCenario: 'Operação de alta eficiência sem sobrecarregar a CPU',
    descricao:
      'Domine o Acesso Direto à Memória (DMA) e veja como periféricos transferem grandes blocos de dados diretamente à RAM.',
  },
  {
    numero: 12,
    id: 'von-neumann',
    nomeMissao: 'Desafio dos Hokages',
    temaHardware: 'Arquitetura de Von Neumann',
    etiqueta: 'Fase 12 · Rank S · Monumento Hokage',
    rank: 'S',
    cenario: 'Monumento dos Hokages',
    regiao: 'hokage',
    icone: '🔥',
    resumoCenario: 'Teste final no topo da Vila da Folha',
    descricao:
      'Encare o desafio supremo sobre o modelo de programa armazenado de John von Neumann e o famoso gargalo de barramento.',
  },
];

/**
 * As 12 fases oficiais do Mapa de Progressão Ninja.
 * Cada fase recebe EXCLUSIVAMENTE suas 20 perguntas com `ativa === true && status === 'ativa'`.
 */
export const FASES_MAPA_QUIZ: FaseMapaQuiz[] = DEFINICOES_FASES_MAPA.map((fase) => {
  const perguntasDaFase = obterPerguntasAtivasDaFase(fase.id).map((q) => ({
    enunciado: q.enunciado,
    alternativas: q.alternativas,
    correta: q.correta,
    explicacao: q.explicacao,
  }));

  return {
    ...fase,
    titulo: `${fase.nomeMissao} — ${fase.temaHardware}`,
    perguntas: perguntasDaFase,
  };
});

/**
 * Alias compatível com o restante do Quiz (expondo somente as 20 perguntas ativas de cada uma das 12 fases).
 */
export const TEMAS_ARQUITETURA: TemaQuiz[] = FASES_MAPA_QUIZ;
