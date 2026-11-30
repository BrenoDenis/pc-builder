'use client';

/**
 * ESTRADA DE DADOS: A CORRIDA DOS BARRAMENTOS
 * Módulo educativo interativo do Hardware Quest (Konoha Hardware).
 * Ensina largura de barramento, frequência (clock), taxa de transferência,
 * gargalos de desempenho e a diferença técnica entre ISA, PCI e PCI Express.
 */

export type TipoArquiteturaBarramento = 'paralelo' | 'serial-pcie';
export type TemaVisualRodovia = 'retro' | 'moderno' | 'cyber';

export type TipoPacoteId =
  | 'binario'
  | 'instrucao'
  | 'memoria'
  | 'audio'
  | 'imagem'
  | 'arquivo';

export interface InfoTipoPacote {
  id: TipoPacoteId;
  rotulo: string;
  subtitulo: string;
  icone: string;
  badgeTexto: string;
  tamanhoKB: number;
  corPrimaria: string;
  corSecundaria: string;
  fatorVelocidade: number;
  descricaoDidatica: string;
}

export const TIPOS_PACOTES: Record<TipoPacoteId, InfoTipoPacote> = {
  binario: {
    id: 'binario',
    rotulo: '0 e 1',
    subtitulo: 'Palavra Binária',
    icone: '01',
    badgeTexto: '0101',
    tamanhoKB: 64,
    corPrimaria: '#38bdf8',
    corSecundaria: '#0284c7',
    fatorVelocidade: 1.08,
    descricaoDidatica: 'Sequência fundamental de bits (0 e 1) enviada entre os registradores da CPU e a RAM.',
  },
  instrucao: {
    id: 'instrucao',
    rotulo: 'Instrução',
    subtitulo: 'Opcode da CPU',
    icone: '⚙️',
    badgeTexto: 'INST',
    tamanhoKB: 96,
    corPrimaria: '#ff6a13',
    corSecundaria: '#c2410c',
    fatorVelocidade: 1.05,
    descricaoDidatica: 'Comandos de máquina (ciclo de busca e execução) que precisam de baixa latência.',
  },
  memoria: {
    id: 'memoria',
    rotulo: 'Memória',
    subtitulo: 'Bloco de Cache/RAM',
    icone: '🧠',
    badgeTexto: 'MEM',
    tamanhoKB: 128,
    corPrimaria: '#a855f7',
    corSecundaria: '#7e22ce',
    fatorVelocidade: 1.0,
    descricaoDidatica: 'Leitura e escrita de variáveis e estruturas de dados ativas na memória principal.',
  },
  audio: {
    id: 'audio',
    rotulo: 'Áudio',
    subtitulo: 'Stream Sonoro PCM',
    icone: '🔊',
    badgeTexto: 'AUD',
    tamanhoKB: 160,
    corPrimaria: '#22c55e',
    corSecundaria: '#15803d',
    fatorVelocidade: 0.96,
    descricaoDidatica: 'Fluxo contínuo de amostras de áudio que exige entrega constante sem interrupções.',
  },
  imagem: {
    id: 'imagem',
    subtitulo: 'Textura / Frame',
    rotulo: 'Imagem',
    icone: '🖼️',
    badgeTexto: 'IMG',
    tamanhoKB: 256,
    corPrimaria: '#f59e0b',
    corSecundaria: '#b45309',
    fatorVelocidade: 0.88,
    descricaoDidatica: 'Matrizes de pixels e texturas gráficas que ocupam maior volume de transferência.',
  },
  arquivo: {
    id: 'arquivo',
    rotulo: 'Arquivo',
    subtitulo: 'Bloco de Dados Pesado',
    icone: '📦',
    badgeTexto: 'ARQ',
    tamanhoKB: 384,
    corPrimaria: '#ec4899',
    corSecundaria: '#be185d',
    fatorVelocidade: 0.8,
    descricaoDidatica: 'Grandes blocos de arquivos carregados para a RAM; podem reter a faixa se o barramento for estreito.',
  },
};

export const LISTA_TIPOS_PACOTES: InfoTipoPacote[] = Object.values(TIPOS_PACOTES);

/**
 * Representação didática obrigatória da largura dos barramentos paralelos:
 * Cada faixa representa 8 bits (1 Byte) transportados simultaneamente.
 */
export interface ItemTabelaLargura {
  larguraBits: 8 | 16 | 32 | 64;
  faixas: 1 | 2 | 4 | 8;
  bytesPorPulso: number;
  rotulo: string;
  exemploHistorico: string;
  explicacao: string;
}

export const TABELA_LARGURA_BARRAMENTO: ItemTabelaLargura[] = [
  {
    larguraBits: 8,
    faixas: 1,
    bytesPorPulso: 1,
    rotulo: '8 bits → 1 faixa',
    exemploHistorico: 'ISA 8-bit (IBM PC/XT · 1981)',
    explicacao: '1 conjunto de 8 bits (1 Byte) trafega por pulso de clock. Qualquer arquivo maior forma fila rapidamente.',
  },
  {
    larguraBits: 16,
    faixas: 2,
    bytesPorPulso: 2,
    rotulo: '16 bits → 2 faixas',
    exemploHistorico: 'ISA 16-bit (IBM PC/AT · 1984)',
    explicacao: '2 conjuntos de 8 bits (2 Bytes) trafegam em paralelo a cada pulso, dobrando a vazão por ciclo.',
  },
  {
    larguraBits: 32,
    faixas: 4,
    bytesPorPulso: 4,
    rotulo: '32 bits → 4 faixas',
    exemploHistorico: 'PCI Convencional 32-bit (1993)',
    explicacao: '4 conjuntos de 8 bits (4 Bytes) trafegam lado a lado simultaneamente.',
  },
  {
    larguraBits: 64,
    faixas: 8,
    bytesPorPulso: 8,
    rotulo: '64 bits → 8 faixas',
    exemploHistorico: 'PCI-X 64-bit / Barramento de Memória Single-Channel',
    explicacao: '8 conjuntos de 8 bits (8 Bytes) por pulso: ampla capacidade paralela para pacotes pesados.',
  },
];

/**
 * Representação técnica responsável do PCI Express (Comunicação Serial por Pistas / Lanes).
 */
export interface ItemTabelaPcie {
  configuracao: 'x1' | 'x4' | 'x8' | 'x16';
  pistas: 1 | 4 | 8 | 16;
  gtPorSegundo: number;
  codificacao: string;
  taxaEfetivaGBs: number;
  taxaEfetivaMBs: number;
  aplicacaoTipica: string;
  explicacao: string;
}

export const TABELA_PISTAS_PCIE: ItemTabelaPcie[] = [
  {
    configuracao: 'x1',
    pistas: 1,
    gtPorSegundo: 8.0,
    codificacao: '128b/130b (PCIe 3.0)',
    taxaEfetivaGBs: 0.985,
    taxaEfetivaMBs: 985,
    aplicacaoTipica: 'Placas de rede Wi-Fi, som e captura',
    explicacao: '1 pista serial full-duplex ponto a ponto. A 8,0 GT/s com codificação 128b/130b, entrega ~985 MB/s.',
  },
  {
    configuracao: 'x4',
    pistas: 4,
    gtPorSegundo: 8.0,
    codificacao: '128b/130b (PCIe 3.0)',
    taxaEfetivaGBs: 3.94,
    taxaEfetivaMBs: 3940,
    aplicacaoTipica: 'SSDs M.2 NVMe de alta velocidade',
    explicacao: '4 pistas seriais independentes operando em conjunto (~3,94 GB/s em PCIe 3.0; ~7,88 GB/s em PCIe 4.0).',
  },
  {
    configuracao: 'x8',
    pistas: 8,
    gtPorSegundo: 8.0,
    codificacao: '128b/130b (PCIe 3.0)',
    taxaEfetivaGBs: 7.88,
    taxaEfetivaMBs: 7877,
    aplicacaoTipica: 'Controladoras RAID, placas de rede 40GbE e GPUs compactas',
    explicacao: '8 pistas seriais dedicadas (~7,88 GB/s em PCIe 3.0), somando pacotes sem interferência de clock paralelo.',
  },
  {
    configuracao: 'x16',
    pistas: 16,
    gtPorSegundo: 8.0,
    codificacao: '128b/130b (PCIe 3.0)',
    taxaEfetivaGBs: 15.75,
    taxaEfetivaMBs: 15754,
    aplicacaoTipica: 'Placas de vídeo dedicadas (GPUs) para jogos e 3D',
    explicacao: '16 pistas seriais combinadas (~15,75 GB/s em PCIe 3.0; ~31,5 GB/s em PCIe 4.0) para tráfego massivo de texturas.',
  },
];

export interface ConfigBarramentoModo {
  id: string;
  nomeCurto: string;
  nomePlacaRodovia: string;
  arquitetura: TipoArquiteturaBarramento;
  larguraBitsOuPistas: string;
  faixasVisuais: number; // Quantidade de faixas desenhadas na rodovia (1, 2, 4, 8 ou 16)
  larguraBitsParalelo?: 8 | 16 | 32 | 64;
  pistasPcie?: 1 | 4 | 8 | 16;
  unidadeClock: 'MHz' | 'GHz';
  clockMin: number;
  clockPadrao: number;
  clockIdealMax: number;
  clockMax: number;
  passoClock: number;
  gtPorSegundoBase?: number;
  codificacaoPcie?: string;
  eficienciaCodificacao?: number; // ex.: 128/130 = 0.9846 para PCIe 3.0
  unidadeTaxaReal: 'MB/s' | 'GB/s';
  velocidadeBaseVisual: number; // Fator de velocidade dos veículos no canvas
  notaTecnica: string;
}

export interface MissaoEstrada {
  id: string;
  numero: number;
  codigo: string;
  titulo: string;
  subtitulo: string;
  tecnologia: 'ISA' | 'PCI' | 'PCI Express' | 'Multi-Barramento';
  epoca: string;
  temaVisual: TemaVisualRodovia;
  tempoLimiteSeg: number;
  metaPacotes: number;
  metaDadosKB: number;
  fluxoCpuInicial: 1 | 2 | 3; // 1 = Cadenciado, 2 = Normal, 3 = Intenso
  xpRecompensa: number;
  kcoinsRecompensa: number;
  conquistaId: string;
  conquistaNome: string;
  resumoDidatico: string;
  diferencaTecnica: string;
  dicaEstrategica: string;
  modosDisponiveis: ConfigBarramentoModo[];
  modoPadraoId: string;
}

export const MISSOES_ESTRADA: MissaoEstrada[] = [
  {
    id: 'missao-1-isa',
    numero: 1,
    codigo: 'MISSÃO 01 · ERA CLÁSSICA',
    titulo: 'Missão 1 — Barramento ISA',
    subtitulo: 'As origens dos barramentos paralelos (8 bits = 1 faixa · 16 bits = 2 faixas)',
    tecnologia: 'ISA',
    epoca: 'Anos 1981–1992',
    temaVisual: 'retro',
    tempoLimiteSeg: 60,
    metaPacotes: 16,
    metaDadosKB: 1800,
    fluxoCpuInicial: 2,
    xpRecompensa: 120,
    kcoinsRecompensa: 25,
    conquistaId: 'estrada_pioneiro_isa',
    conquistaNome: 'Pioneiro do Barramento ISA',
    resumoDidatico:
      'O barramento ISA (Industry Standard Architecture) conectava periféricos nos primeiros PCs. Com apenas 8 bits (1 faixa) ou 16 bits (2 faixas) e clock em torno de 4,77 MHz a 8,33 MHz, qualquer excesso de pacotes gerava filas imediata na saída da CPU.',
    diferencaTecnica:
      'No padrão paralelo ISA, cada faixa da nossa rodovia representa 8 fios físicos paralelos (1 Byte enviado por ciclo). Como há pouquíssimas faixas e baixa frequência, você precisa controlar o fluxo da CPU e ajustar o clock com cuidado para evitar gargalos.',
    dicaEstrategica:
      'Experimente começar em 8 bits (1 faixa) para sentir o gargalo clássico, aumente o Clock para ~8–10 MHz e alterne para o ISA 16 bits (2 faixas) para dobrar a vazão!',
    modoPadraoId: 'isa-8bit',
    modosDisponiveis: [
      {
        id: 'isa-8bit',
        nomeCurto: 'ISA 8 bits (1 Faixa)',
        nomePlacaRodovia: 'BARRAMENTO PARALELO ISA · 8 BITS (1 FAIXA = 1 BYTE/PULSO)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '8 bits (1 faixa)',
        faixasVisuais: 1,
        larguraBitsParalelo: 8,
        unidadeClock: 'MHz',
        clockMin: 4,
        clockPadrao: 5,
        clockIdealMax: 10,
        clockMax: 12,
        passoClock: 1,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 0.78,
        notaTecnica: 'Fórmula teórica (1 ciclo/transferência): 8 bits (1 Byte) × Clock MHz = Taxa máxima em MB/s.',
      },
      {
        id: 'isa-16bit',
        nomeCurto: 'ISA 16 bits (2 Faixas)',
        nomePlacaRodovia: 'BARRAMENTO PARALELO ISA AT · 16 BITS (2 FAIXAS = 2 BYTES/PULSO)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '16 bits (2 faixas)',
        faixasVisuais: 2,
        larguraBitsParalelo: 16,
        unidadeClock: 'MHz',
        clockMin: 6,
        clockPadrao: 8,
        clockIdealMax: 12,
        clockMax: 16,
        passoClock: 1,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 0.92,
        notaTecnica: 'Com 16 bits (2 faixas de 8 bits), o barramento transporta 2 Bytes simultaneamente a cada pulso de clock.',
      },
    ],
  },
  {
    id: 'missao-2-pci',
    numero: 2,
    codigo: 'MISSÃO 02 · EVOLUÇÃO PARALELA',
    titulo: 'Missão 2 — Barramento PCI',
    subtitulo: 'Mais faixas e maior frequência (32 bits = 4 faixas · 64 bits = 8 faixas)',
    tecnologia: 'PCI',
    epoca: 'Anos 1993–2004',
    temaVisual: 'moderno',
    tempoLimiteSeg: 65,
    metaPacotes: 26,
    metaDadosKB: 3600,
    fluxoCpuInicial: 2,
    xpRecompensa: 150,
    kcoinsRecompensa: 30,
    conquistaId: 'estrada_engenheiro_pci',
    conquistaNome: 'Engenheiro de Tráfego PCI',
    resumoDidatico:
      'Com a chegada das interfaces gráficas e multimídia, o ISA tornou-se um gargalo severo. O barramento PCI (Peripheral Component Interconnect) ampliou a rodovia para 32 bits (4 faixas) e 64 bits (8 faixas), elevando o clock para 33 MHz e 66 MHz.',
    diferencaTecnica:
      'No PCI 32 bits a 33 MHz, 4 Bytes (32 bits) viajam lado a lado a cada pulso: 4 Bytes × 33,3 MHz ≈ 133 MB/s teóricos. Ainda é um barramento paralelo compartilhado: pacotes pesados (Imagem/Arquivo) podem reter uma faixa, exigindo que você clique nos carros ou redistribua o tráfego!',
    dicaEstrategica:
      'Mantenha o clock entre 33 MHz e 66 MHz e clique nos veículos que ficarem presos atrás de pacotes pesados de Imagem/Arquivo para mudá-los para uma faixa livre!',
    modoPadraoId: 'pci-32bit',
    modosDisponiveis: [
      {
        id: 'pci-32bit',
        nomeCurto: 'PCI 32 bits (4 Faixas)',
        nomePlacaRodovia: 'BARRAMENTO PARALELO PCI · 32 BITS (4 FAIXAS = 4 BYTES/PULSO)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '32 bits (4 faixas)',
        faixasVisuais: 4,
        larguraBitsParalelo: 32,
        unidadeClock: 'MHz',
        clockMin: 25,
        clockPadrao: 33,
        clockIdealMax: 66,
        clockMax: 83,
        passoClock: 8,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 1.12,
        notaTecnica: 'PCI 32 bits @ 33 MHz entrega até 133 MB/s teóricos (4 Bytes/ciclo × 33,3 MHz); @ 66 MHz chega a 266 MB/s.',
      },
      {
        id: 'pci-64bit',
        nomeCurto: 'PCI 64 bits (8 Faixas)',
        nomePlacaRodovia: 'BARRAMENTO PARALELO PCI 64-BIT · 64 BITS (8 FAIXAS = 8 BYTES/PULSO)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '64 bits (8 faixas)',
        faixasVisuais: 8,
        larguraBitsParalelo: 64,
        unidadeClock: 'MHz',
        clockMin: 33,
        clockPadrao: 66,
        clockIdealMax: 100,
        clockMax: 133,
        passoClock: 11,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 1.24,
        notaTecnica: 'PCI 64 bits @ 66 MHz transporta 8 Bytes simultâneos por pulso (~533 MB/s teóricos).',
      },
    ],
  },
  {
    id: 'missao-3-pcie',
    numero: 3,
    codigo: 'MISSÃO 03 · REVOLUÇÃO SERIAL',
    titulo: 'Missão 3 — PCI Express (Pistas Seriais)',
    subtitulo: 'De barramentos paralelos a pistas seriais ponto a ponto (x1, x4, x8 e x16)',
    tecnologia: 'PCI Express',
    epoca: '2004–Presente',
    temaVisual: 'cyber',
    tempoLimiteSeg: 65,
    metaPacotes: 38,
    metaDadosKB: 5600,
    fluxoCpuInicial: 2,
    xpRecompensa: 180,
    kcoinsRecompensa: 40,
    conquistaId: 'estrada_mestre_pcie',
    conquistaNome: 'Arquiteto PCI Express',
    resumoDidatico:
      'Em frequências muito altas, os fios de um barramento paralelo sofrem atraso entre si (clock skew). O PCI Express resolveu isso trocando o barramento paralelo compartilhado por PISTAS SERIAIS independentes (lanes: x1, x4, x8 e x16) operando em GHz e medidas em GT/s!',
    diferencaTecnica:
      'ATENÇÃO TÉCNICA: Não confunda as pistas (lanes) do PCIe com os bits de um barramento paralelo! Cada pista (x1) é uma conexão serial full-duplex. Além disso, GT/s (Gigatransfers/s) não é igual a GB/s: no PCIe 3.0 (8,0 GT/s), a codificação 128b/130b consome ~1,54% de cabeçalho de sincronismo, resultando em ~0,985 GB/s (985 MB/s) reais por pista!',
    dicaEstrategica:
      'Compare na prática as configurações x1 (1 pista), x4 (4 pistas), x8 (8 pistas) e x16 (16 pistas) no painel da missão para ver como escalar as pistas elimina o gargalo de placas de vídeo e SSDs NVMe!',
    modoPadraoId: 'pcie-x4',
    modosDisponiveis: [
      {
        id: 'pcie-x1',
        nomeCurto: 'PCIe x1 (1 Pista)',
        nomePlacaRodovia: 'ANALOGIA SERIAL PCI EXPRESS · CONFIGURAÇÃO x1 (1 PISTA SERIAL)',
        arquitetura: 'serial-pcie',
        larguraBitsOuPistas: 'PCIe x1 (1 pista serial)',
        faixasVisuais: 1,
        pistasPcie: 1,
        unidadeClock: 'GHz',
        clockMin: 1.5,
        clockPadrao: 2.5,
        clockIdealMax: 4.0,
        clockMax: 5.0,
        passoClock: 0.5,
        gtPorSegundoBase: 8.0,
        codificacaoPcie: '128b/130b',
        eficienciaCodificacao: 128 / 130,
        unidadeTaxaReal: 'GB/s',
        velocidadeBaseVisual: 1.45,
        notaTecnica: 'PCIe x1: 1 pista serial ponto a ponto. A 8,0 GT/s (128b/130b) entrega ~0,985 GB/s (985 MB/s) efetivos.',
      },
      {
        id: 'pcie-x4',
        nomeCurto: 'PCIe x4 (4 Pistas)',
        nomePlacaRodovia: 'ANALOGIA SERIAL PCI EXPRESS · CONFIGURAÇÃO x4 (4 PISTAS SERIAIS)',
        arquitetura: 'serial-pcie',
        larguraBitsOuPistas: 'PCIe x4 (4 pistas seriais)',
        faixasVisuais: 4,
        pistasPcie: 4,
        unidadeClock: 'GHz',
        clockMin: 1.5,
        clockPadrao: 3.0,
        clockIdealMax: 4.5,
        clockMax: 5.0,
        passoClock: 0.5,
        gtPorSegundoBase: 8.0,
        codificacaoPcie: '128b/130b',
        eficienciaCodificacao: 128 / 130,
        unidadeTaxaReal: 'GB/s',
        velocidadeBaseVisual: 1.55,
        notaTecnica: 'PCIe x4 (típico de SSD M.2 NVMe): 4 pistas seriais combinadas (~3,94 GB/s efetivos a 8,0 GT/s).',
      },
      {
        id: 'pcie-x8',
        nomeCurto: 'PCIe x8 (8 Pistas)',
        nomePlacaRodovia: 'ANALOGIA SERIAL PCI EXPRESS · CONFIGURAÇÃO x8 (8 PISTAS SERIAIS)',
        arquitetura: 'serial-pcie',
        larguraBitsOuPistas: 'PCIe x8 (8 pistas seriais)',
        faixasVisuais: 8,
        pistasPcie: 8,
        unidadeClock: 'GHz',
        clockMin: 2.0,
        clockPadrao: 3.5,
        clockIdealMax: 4.5,
        clockMax: 5.0,
        passoClock: 0.5,
        gtPorSegundoBase: 8.0,
        codificacaoPcie: '128b/130b',
        eficienciaCodificacao: 128 / 130,
        unidadeTaxaReal: 'GB/s',
        velocidadeBaseVisual: 1.65,
        notaTecnica: 'PCIe x8: 8 pistas seriais ponto a ponto (~7,88 GB/s efetivos a 8,0 GT/s com codificação 128b/130b).',
      },
      {
        id: 'pcie-x16',
        nomeCurto: 'PCIe x16 (16 Pistas)',
        nomePlacaRodovia: 'ANALOGIA SERIAL PCI EXPRESS · CONFIGURAÇÃO x16 (16 PISTAS SERIAIS)',
        arquitetura: 'serial-pcie',
        larguraBitsOuPistas: 'PCIe x16 (16 pistas seriais)',
        faixasVisuais: 16,
        pistasPcie: 16,
        unidadeClock: 'GHz',
        clockMin: 2.0,
        clockPadrao: 4.0,
        clockIdealMax: 4.8,
        clockMax: 5.5,
        passoClock: 0.5,
        gtPorSegundoBase: 8.0,
        codificacaoPcie: '128b/130b',
        eficienciaCodificacao: 128 / 130,
        unidadeTaxaReal: 'GB/s',
        velocidadeBaseVisual: 1.75,
        notaTecnica: 'PCIe x16 (slot principal de GPU): 16 pistas seriais dedicadas (~15,75 GB/s efetivos em PCIe 3.0).',
      },
    ],
  },
  {
    id: 'missao-4-desafio',
    numero: 4,
    codigo: 'MISSÃO 04 · DESAFIO FINAL',
    titulo: 'Missão 4 — Desafio dos Barramentos',
    subtitulo: 'Fluxo intenso de dados e comparação direta entre 8, 16, 32, 64 bits e PCIe',
    tecnologia: 'Multi-Barramento',
    epoca: 'Laboratório Comparativo Konoha',
    temaVisual: 'cyber',
    tempoLimiteSeg: 70,
    metaPacotes: 48,
    metaDadosKB: 7500,
    fluxoCpuInicial: 3,
    xpRecompensa: 250,
    kcoinsRecompensa: 60,
    conquistaId: 'estrada_hokage_barramentos',
    conquistaNome: 'Mestre da Estrada de Dados',
    resumoDidatico:
      'Chegou a hora do teste supremo! A CPU está executando um jogo 3D pesado com áudio, texturas, instruções e arquivos simultâneos. Compare como barramentos de 8 bits (1 faixa), 16 bits (2 faixas), 32 bits (4 faixas), 64 bits (8 faixas) e PCIe x16 lidam com o mesmo fluxo intenso!',
    diferencaTecnica:
      'Aqui você vivencia na prática a Lei dos Gargalos de Hardware: não adianta uma CPU ultra-rápida despejando pacotes se o barramento tiver poucas faixas ou clock baixo. O equilíbrio entre Largura, Frequência e Gerenciamento de Fluxo define a eficiência real do sistema.',
    dicaEstrategica:
      'Use o barramento de 64 bits (8 faixas) ou PCIe x16, mantenha a frequência na faixa ideal, acione "⚖️ Redistribuir Faixas" durante os picos de demanda e evite forçar o Turbo quando uma faixa estiver congestionada!',
    modoPadraoId: 'desafio-64bit',
    modosDisponiveis: [
      {
        id: 'desafio-8bit',
        nomeCurto: '8 bits (1 Faixa · Gargalo Extremo)',
        nomePlacaRodovia: 'TESTE DE GARGALO · 8 BITS (1 FAIXA PARALELA)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '8 bits (1 faixa)',
        faixasVisuais: 1,
        larguraBitsParalelo: 8,
        unidadeClock: 'MHz',
        clockMin: 4,
        clockPadrao: 8,
        clockIdealMax: 12,
        clockMax: 16,
        passoClock: 2,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 0.85,
        notaTecnica: 'Simulação de gargalo severo: 1 única faixa de 8 bits tentando escoar carga moderna.',
      },
      {
        id: 'desafio-16bit',
        nomeCurto: '16 bits (2 Faixas)',
        nomePlacaRodovia: 'TESTE COMPARATIVO · 16 BITS (2 FAIXAS PARALELAS)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '16 bits (2 faixas)',
        faixasVisuais: 2,
        larguraBitsParalelo: 16,
        unidadeClock: 'MHz',
        clockMin: 8,
        clockPadrao: 16,
        clockIdealMax: 24,
        clockMax: 33,
        passoClock: 4,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 1.0,
        notaTecnica: '16 bits (2 faixas): dobra a largura do barramento de 8 bits, mas ainda sofre sob picos intensos.',
      },
      {
        id: 'desafio-32bit',
        nomeCurto: '32 bits (4 Faixas)',
        nomePlacaRodovia: 'TESTE COMPARATIVO · 32 BITS (4 FAIXAS PARALELAS)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '32 bits (4 faixas)',
        faixasVisuais: 4,
        larguraBitsParalelo: 32,
        unidadeClock: 'MHz',
        clockMin: 33,
        clockPadrao: 66,
        clockIdealMax: 100,
        clockMax: 133,
        passoClock: 11,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 1.22,
        notaTecnica: '32 bits (4 faixas): 4 conjuntos de 8 bits simultâneos; exige bom balanceamento de faixas.',
      },
      {
        id: 'desafio-64bit',
        nomeCurto: '64 bits (8 Faixas · Recomendado)',
        nomePlacaRodovia: 'DESAFIO DOS BARRAMENTOS · 64 BITS (8 FAIXAS = 8 BYTES/PULSO)',
        arquitetura: 'paralelo',
        larguraBitsOuPistas: '64 bits (8 faixas)',
        faixasVisuais: 8,
        larguraBitsParalelo: 64,
        unidadeClock: 'MHz',
        clockMin: 66,
        clockPadrao: 133,
        clockIdealMax: 200,
        clockMax: 266,
        passoClock: 33,
        unidadeTaxaReal: 'MB/s',
        velocidadeBaseVisual: 1.48,
        notaTecnica: '64 bits (8 faixas): 8 Bytes transportados por pulso de clock, ideal para alta carga paralela.',
      },
      {
        id: 'desafio-pcie-x16',
        nomeCurto: 'PCIe x16 (16 Pistas Seriais)',
        nomePlacaRodovia: 'DESAFIO ALTA VELOCIDADE · PCI EXPRESS x16 (16 PISTAS SERIAIS)',
        arquitetura: 'serial-pcie',
        larguraBitsOuPistas: 'PCIe x16 (16 pistas)',
        faixasVisuais: 16,
        pistasPcie: 16,
        unidadeClock: 'GHz',
        clockMin: 2.0,
        clockPadrao: 4.0,
        clockIdealMax: 5.0,
        clockMax: 6.0,
        passoClock: 0.5,
        gtPorSegundoBase: 8.0,
        codificacaoPcie: '128b/130b',
        eficienciaCodificacao: 128 / 130,
        unidadeTaxaReal: 'GB/s',
        velocidadeBaseVisual: 1.75,
        notaTecnica: 'PCIe x16 serial: 16 pistas independentes de alta frequência (~15,75 GB/s reais em PCIe 3.0).',
      },
    ],
  },
];

export interface PassoTutorialEstrada {
  numero: number;
  titulo: string;
  destaque: string;
  texto: string;
  analogiaRodovia: string;
  faixasDemo: 1 | 2 | 4 | 8;
  clockDemoTexto: string;
  cenarioDemo: 'normal' | 'largura' | 'clock' | 'gargalo' | 'pcie';
}

export const PASSOS_TUTORIAL_ESTRADA: PassoTutorialEstrada[] = [
  {
    numero: 1,
    titulo: 'CPU, Barramento e Memória RAM',
    destaque: 'A Grande Estrada de Dados do Computador',
    texto:
      'Imagine que a CPU precisa enviar informações para a memória RAM. O barramento funciona como uma estrada que transporta esses dados. Quanto maior a largura do barramento, maior a quantidade de bits que podem ser transportados simultaneamente.',
    analogiaRodovia:
      '• CPU (Origem): fábrica e central de comando que gera instruções e pacotes.\n• Rodovia (Barramento): caminho físico na placa-mãe.\n• Memória RAM (Destino): armazém rápido onde os dados ativos ficam disponíveis.',
    faixasDemo: 4,
    clockDemoTexto: '33 MHz · Fluxo Estável',
    cenarioDemo: 'normal',
  },
  {
    numero: 2,
    titulo: 'Largura do Barramento (Sistema de Faixas)',
    destaque: 'Cada faixa representa um conjunto de 8 bits (1 Byte) simultâneos',
    texto:
      'A largura de um barramento paralelo indica quantos bits viajam lado a lado ao mesmo tempo. No nosso simulador, cada faixa da rodovia representa um conjunto de 8 bits (1 Byte) trafegando simultaneamente — e não apenas 1 bit isolado!',
    analogiaRodovia:
      '• 8 bits = 1 faixa (1 Byte por vez)\n• 16 bits = 2 faixas (2 Bytes por vez)\n• 32 bits = 4 faixas (4 Bytes por vez)\n• 64 bits = 8 faixas (8 Bytes por vez)',
    faixasDemo: 8,
    clockDemoTexto: '64 bits → 8 Faixas Paralelas',
    cenarioDemo: 'largura',
  },
  {
    numero: 3,
    titulo: 'Frequência (CLOCK) vs. Largura',
    destaque: 'Velocidade dos Carros ≠ Quantidade de Faixas',
    texto:
      'Não confunda Largura com Frequência! Enquanto a largura determina QUANTAS faixas existem na estrada, a frequência (medida em MHz ou GHz pelo pulso do CLOCK) determina a VELOCIDADE com que os carros avançam a cada segundo.',
    analogiaRodovia:
      '• Aumentar a Frequência (Clock): os carros se movem mais rápido.\n• Aumentar a Largura (Faixas): mais carros passam lado a lado ao mesmo tempo.\n• Taxa de Transferência = Largura × Frequência!',
    faixasDemo: 4,
    clockDemoTexto: 'CLOCK PULSANTE · 66 MHz (+Velocidade)',
    cenarioDemo: 'clock',
  },
  {
    numero: 4,
    titulo: 'Congestionamentos (Gargalos) e Colisões',
    destaque: 'O que acontece quando a capacidade é insuficiente?',
    texto:
      'Se a CPU tentar enviar mais pacotes do que as faixas e o clock conseguem escoar, forma-se uma fila na entrada e o trânsito desacelera: isso é um GARGALO DE DESEMPENHO (Bottleneck). Você pode ajustar o clock, controlar a emissão da CPU ou clicar nos carros para mudá-los para faixas livres!',
    analogiaRodovia:
      '• Congestionamento: limitação de capacidade (muitos dados para poucas faixas).\n• Colisão (Acidente): erro de gerenciamento ao forçar entrada ou overclock excessivo em faixa bloqueada.',
    faixasDemo: 1,
    clockDemoTexto: '8 bits (1 Faixa) · GARGALO DETECTADO',
    cenarioDemo: 'gargalo',
  },
  {
    numero: 5,
    titulo: 'ISA, PCI e as Pistas Seriais do PCI Express',
    destaque: 'Comunicação Paralela vs. Pistas Seriais (x1, x4, x8, x16)',
    texto:
      'Barramentos antigos como ISA e PCI eram paralelos. Já o PCI Express moderno utiliza comunicação SERIAL ponto a ponto dividida em PISTAS (lanes): x1 (1 pista), x4 (4 pistas), x8 (8 pistas) e x16 (16 pistas).',
    analogiaRodovia:
      '• Atenção técnica: a taxa bruta do PCIe é medida em GT/s (Gigatransfers/s). Para achar a taxa real em GB/s, descontamos a codificação (ex.: 128b/130b no PCIe 3.0: 8,0 GT/s ≈ 0,985 GB/s por pista).',
    faixasDemo: 8,
    clockDemoTexto: 'PCIe Serial · 8,0 GT/s (~985 MB/s por pista)',
    cenarioDemo: 'pcie',
  },
];

/**
 * Calcula a taxa de transferência teórica de referência e a taxa efetiva simulada
 * respeitando a diferença entre barramentos paralelos (MB/s) e PCI Express (GT/s vs GB/s).
 */
export function calcularMetricasBarramento(
  modo: ConfigBarramentoModo,
  clockAtual: number,
  fatorCongestionamento: number // 0 (livre) a 1 (parado)
): {
  taxaTeoricaMBs: number;
  taxaEfetivaMBs: number;
  taxaFormatada: string;
  gtPorSegundoAtual?: number;
  gtFormatado?: string;
} {
  const redutorGargalo = Math.max(0.18, 1 - fatorCongestionamento * 0.72);

  if (modo.arquitetura === 'paralelo') {
    const bytesPorCiclo = (modo.larguraBitsParalelo || 8) / 8;
    // Em MHz, Bytes/ciclo * MHz = MB/s teóricos
    const taxaTeoricaMBs = Math.round(bytesPorCiclo * clockAtual);
    const taxaEfetivaMBs = Math.max(1, Math.round(taxaTeoricaMBs * redutorGargalo));
    return {
      taxaTeoricaMBs,
      taxaEfetivaMBs,
      taxaFormatada: `${taxaEfetivaMBs.toLocaleString('pt-BR')} MB/s`,
    };
  }

  // PCI Express Serial:
  // Escalona GT/s proporcionalmente ao clock simulado em GHz em relação ao clock padrão
  const pistas = modo.pistasPcie || 1;
  const gtBase = modo.gtPorSegundoBase || 8.0;
  const proporcaoClock = clockAtual / Math.max(0.5, modo.clockPadrao);
  const gtPorSegundoAtual = Number((gtBase * proporcaoClock).toFixed(1));
  const eficienciaCod = modo.eficienciaCodificacao || 128 / 130;

  // 1 GT/s serial = 1 Gbps bruto = 125 MB/s brutos por pista * eficiência de codificação (128b/130b)
  const mbsPorPista = gtPorSegundoAtual * 125 * eficienciaCod;
  const taxaTeoricaMBs = Math.round(mbsPorPista * pistas);
  const taxaEfetivaMBs = Math.max(50, Math.round(taxaTeoricaMBs * redutorGargalo));
  const taxaEfetivaGBs = taxaEfetivaMBs / 1000;

  return {
    taxaTeoricaMBs,
    taxaEfetivaMBs,
    taxaFormatada:
      taxaEfetivaGBs >= 1
        ? `${taxaEfetivaGBs.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} GB/s`
        : `${taxaEfetivaMBs.toLocaleString('pt-BR')} MB/s`,
    gtPorSegundoAtual,
    gtFormatado: `${gtPorSegundoAtual.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} GT/s (${modo.codificacaoPcie || '128b/130b'})`,
  };
}
