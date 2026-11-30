import { CATALOGO_PECAS } from './pecas';
import type { Peca } from './tipos';

export type CenarioBatalha = 'geral' | 'jogos' | 'multitarefa' | 'produtividade' | 'criacao';

export type CategoriaBatalha = 'cpu' | 'placamae' | 'ram' | 'gpu' | 'armazenamento' | 'fonte';

export const CATEGORIAS_BATALHA: { id: CategoriaBatalha; rotulo: string; ordemMontagem: number }[] = [
  { id: 'placamae', rotulo: 'Placa-mãe', ordemMontagem: 1 },
  { id: 'cpu', rotulo: 'Processador', ordemMontagem: 2 },
  { id: 'ram', rotulo: 'Memória RAM', ordemMontagem: 3 },
  { id: 'gpu', rotulo: 'Placa de Vídeo', ordemMontagem: 4 },
  { id: 'armazenamento', rotulo: 'Armazenamento', ordemMontagem: 5 },
  { id: 'fonte', rotulo: 'Fonte', ordemMontagem: 6 },
];

export const CENARIOS_INFO: { id: CenarioBatalha; rotulo: string; resumo: string }[] = [
  { id: 'geral', rotulo: 'Geral', resumo: 'Equilíbrio entre jogos, multitarefa e uso diário' },
  { id: 'jogos', rotulo: 'Jogos', resumo: 'Prioriza placa de vídeo, CPU por núcleo e 16GB+ Dual Channel' },
  { id: 'multitarefa', rotulo: 'Multitarefa', resumo: 'Prioriza memória RAM, núcleos da CPU e SSD rápido' },
  { id: 'produtividade', rotulo: 'Estudos e Trabalho', resumo: 'Prioriza agilidade no sistema, CPU responsiva e SSD' },
  { id: 'criacao', rotulo: 'Edição e Criação', resumo: 'Prioriza muitos núcleos, bastante RAM, VRAM e NVMe rápido' },
];

export interface ConfigCombatente {
  nome: string;
  apelido: string;
  cpu: Peca | null;
  placamae: Peca | null;
  ram: Peca | null;
  gpu: Peca | null;
  armazenamento: Peca | null;
  fonte: Peca | null;
}

export interface PerguntaEducativaBatalha {
  enunciado: string;
  alternativas: string[];
  correta: number;
  explicacao: string;
}

export interface DesafioBatalha {
  id: string;
  titulo: string;
  subtitulo: string;
  curiosidade: string;
  etiqueta: string;
  cenarioSugerido: CenarioBatalha;
  pc1: {
    nome: string;
    apelido: string;
    pecasIds: Record<CategoriaBatalha, string>;
  };
  pc2: {
    nome: string;
    apelido: string;
    pecasIds: Record<CategoriaBatalha, string>;
  };
  perguntaBonus: PerguntaEducativaBatalha;
}

export interface DetalheAprofundado {
  oQueE: string;
  paraQueServe: string;
  porQueInfluenciou: string;
  diferencaPratica: string;
  quandoImporta: string;
}

export type VencedorRound = 'pc1' | 'pc2' | 'empate' | 'incompleto';

export interface ResultadoRound {
  id: 'ram' | 'cpu' | 'gpu' | 'armazenamento' | 'equilibrio';
  numero: string;
  titulo: string;
  criterio: string;
  vencedor: VencedorRound;
  scorePc1: number;
  scorePc2: number;
  specPc1: string;
  specPc2: string;
  resumoCurto: string;
  detalhe: DetalheAprofundado;
}

export interface ResultadoPorCenario {
  cenario: Exclude<CenarioBatalha, 'geral'>;
  rotulo: string;
  vencedor: 'pc1' | 'pc2' | 'empate';
  scorePc1: number;
  scorePc2: number;
  motivoCurto: string;
}

export interface ResultadoBatalha {
  vencedorGeral: 'pc1' | 'pc2' | 'empate' | 'depende_cenario';
  scorePc1: number;
  scorePc2: number;
  precoPc1: number;
  precoPc2: number;
  cenarioAtivo: CenarioBatalha;
  tituloVeredito: string;
  motivoPrincipal: string;
  resumoCurto: string;
  analiseParcial: boolean;
  componentesFaltantes: string[];
  alertasPc1: string[];
  alertasPc2: string[];
  rounds: ResultadoRound[];
  cenarios: ResultadoPorCenario[];
  perguntaBonus: PerguntaEducativaBatalha;
}

export function buscarPecaPorId(categoria: CategoriaBatalha, id: string): Peca | null {
  return CATALOGO_PECAS[categoria]?.find((p) => p.id === id) ?? null;
}

export function montarCombatenteDeIds(
  nome: string,
  apelido: string,
  pecasIds: Record<CategoriaBatalha, string>,
): ConfigCombatente {
  return {
    nome,
    apelido,
    cpu: buscarPecaPorId('cpu', pecasIds.cpu),
    placamae: buscarPecaPorId('placamae', pecasIds.placamae),
    ram: buscarPecaPorId('ram', pecasIds.ram),
    gpu: buscarPecaPorId('gpu', pecasIds.gpu),
    armazenamento: buscarPecaPorId('armazenamento', pecasIds.armazenamento),
    fonte: buscarPecaPorId('fonte', pecasIds.fonte),
  };
}

export const DUELOS_PRONTOS: DesafioBatalha[] = [
  {
    id: 'ram-8-vs-16',
    titulo: '8 GB RAM vs 16 GB RAM',
    subtitulo: 'Single Channel contra Dual Channel',
    curiosidade: 'Mesmo processador e mesma placa de vídeo: será que dobrar a RAM muda tanto assim?',
    etiqueta: 'Memória',
    cenarioSugerido: 'jogos',
    pc1: {
      nome: 'PC 8 GB Single',
      apelido: '1 pente · 8 GB',
      pecasIds: {
        cpu: 'cpu-r5-5600',
        placamae: 'mb-1-gigabyte-b450m-ds3h-v2',
        ram: 'ram-8gb-ddr4',
        gpu: 'gpu-rtx4060',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-msi-650w',
      },
    },
    pc2: {
      nome: 'PC 16 GB Dual',
      apelido: '2 pentes · 16 GB',
      pecasIds: {
        cpu: 'cpu-r5-5600',
        placamae: 'mb-1-gigabyte-b450m-ds3h-v2',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rtx4060',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-msi-650w',
      },
    },
    perguntaBonus: {
      enunciado: 'Por que 2×8 GB (16 GB Dual Channel) costuma vencer 1×8 GB em jogos e multitarefa?',
      alternativas: [
        'Porque dobra a capacidade disponível e dobra a largura de banda de comunicação com a CPU',
        'Porque aumenta automaticamente a quantidade de VRAM da placa de vídeo dedicada',
        'Porque dispensa o uso de SSD para armazenar os arquivos do sistema operacional',
      ],
      correta: 0,
      explicacao:
        'Além de ter o dobro de espaço para evitar travamentos por falta de RAM, usar dois pentes ativa o Dual Channel, dobrando o canal de dados entre CPU e memória.',
    },
  },
  {
    id: 'xeon-rx580-vs-ryzen-moderno',
    titulo: 'Xeon + RX 580 vs Ryzen Moderno',
    subtitulo: 'Clássico de custo baixo contra arquitetura atual',
    curiosidade: 'O Xeon tem 14 núcleos, mas o Ryzen 5 7600 é muito mais novo. Quem leva a melhor?',
    etiqueta: 'Arquitetura',
    cenarioSugerido: 'geral',
    pc1: {
      nome: 'Kit Xeon + RX 580',
      apelido: '14 núcleos · LGA2011-3',
      pecasIds: {
        cpu: 'cpu-41-xeon-e5-2680-v4',
        placamae: 'mb-34-machinist-x99-pr9',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-27-radeon-rx-580-8gb',
        armazenamento: 'ssd-sata-480gb',
        fonte: 'psu-1-msi-mag-a550bn-550w',
      },
    },
    pc2: {
      nome: 'Ryzen 5 7600 + RTX 4060',
      apelido: 'Zen 4 · DDR5 · AM5',
      pecasIds: {
        cpu: 'cpu-r5-7600',
        placamae: 'mb-15-gigabyte-a620m-s2h',
        ram: 'ram-8-kingston-fury-beast-32gb-ddr5',
        gpu: 'gpu-rtx4060',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-msi-650w',
      },
    },
    perguntaBonus: {
      enunciado: 'Por que um processador moderno de 6 núcleos pode superar um Xeon antigo de 14 núcleos em jogos?',
      alternativas: [
        'Porque o Xeon não funciona com memórias DDR4',
        'Porque jogos dependem muito do desempenho por núcleo (IPC e frequência), onde arquiteturas novas são bem superiores',
        'Porque quanto menos núcleos o processador tiver, maior será sempre o FPS',
      ],
      correta: 1,
      explicacao:
        'A maioria dos jogos não consegue usar 14 núcleos ao mesmo tempo e depende de instruções executadas rapidamente em poucos núcleos (IPC).',
    },
  },
  {
    id: 'pc-caro-vs-equilibrado',
    titulo: 'PC Caro Desequilibrado vs PC Equilibrado',
    subtitulo: 'Gastar mais nem sempre significa jogar melhor',
    curiosidade: 'Um PC investiu quase tudo na GPU e cortou CPU, RAM e SSD. O outro equilibrou tudo. Quem vence?',
    etiqueta: 'Equilíbrio',
    cenarioSugerido: 'geral',
    pc1: {
      nome: 'Gigante com Gargalo',
      apelido: 'RTX 4080S + i3 + 8GB + HD',
      pecasIds: {
        cpu: 'cpu-2-intel-core-i3-12100f',
        placamae: 'mb-5-asus-prime-h610m-e-d4',
        ram: 'ram-8gb-ddr4',
        gpu: 'gpu-rtx4080s',
        armazenamento: 'storage-1-seagate-skyhawk-1tb-hdd',
        fonte: 'psu-1-msi-mag-a550bn-550w',
      },
    },
    pc2: {
      nome: 'Setup Equilibrado',
      apelido: 'Ryzen 5 7600 + RTX 4070S + 32GB',
      pecasIds: {
        cpu: 'cpu-r5-7600',
        placamae: 'mb-15-gigabyte-a620m-s2h',
        ram: 'ram-32gb-ddr5',
        gpu: 'gpu-rtx4070s',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-7-corsair-rm750x-750w-gold',
      },
    },
    perguntaBonus: {
      enunciado: 'O que acontece quando colocamos uma GPU topo de linha com apenas 8 GB de RAM, HDD e fonte fraca?',
      alternativas: [
        'A GPU compensa automaticamente a falta de RAM e acelera o HDD',
        'Ocorre gargalo severo, travamentos de carregamento e risco elétrico na fonte subdimensionada',
        'O sistema passa a consumir metade da energia elétrica normal',
      ],
      correta: 1,
      explicacao:
        'Um computador funciona como uma corrente: o elo mais fraco (RAM, disco lento, CPU limitada ou fonte no limite) segura todo o conjunto.',
    },
  },
  {
    id: 'igpu-vs-dedicada',
    titulo: 'Vídeo Integrado vs GPU Dedicada',
    subtitulo: 'Ryzen 5 5600G contra Ryzen 5 5600 + RX 6600',
    curiosidade: 'O vídeo integrado economiza bastante, mas qual é a distância real para uma placa dedicada?',
    etiqueta: 'Gráficos',
    cenarioSugerido: 'jogos',
    pc1: {
      nome: 'Ryzen com Vídeo Integrado',
      apelido: 'R5 5600G · Vega 7',
      pecasIds: {
        cpu: 'cpu-19-amd-ryzen-5-5600g',
        placamae: 'mb-msi-a520m',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-integrada',
        armazenamento: 'ssd-nvme-500gb',
        fonte: 'psu-cm-450w',
      },
    },
    pc2: {
      nome: 'PC com Placa Dedicada',
      apelido: 'R5 5600 + RX 6600 8GB',
      pecasIds: {
        cpu: 'cpu-r5-5600',
        placamae: 'mb-1-gigabyte-b450m-ds3h-v2',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rx6600',
        armazenamento: 'ssd-nvme-500gb',
        fonte: 'psu-1-msi-mag-a550bn-550w',
      },
    },
    perguntaBonus: {
      enunciado: 'Qual a principal vantagem de uma placa de vídeo dedicada frente ao vídeo integrado?',
      alternativas: [
        'Ela possui processador gráfico muito mais forte e memória VRAM própria (GDDR6) sem dividir a RAM do sistema',
        'Ela substitui completamente o processador principal (CPU) nas tarefas do Windows',
        'Ela funciona sem precisar de alimentação elétrica da placa-mãe ou fonte',
      ],
      correta: 0,
      explicacao:
        'A GPU dedicada tem centenas/milhares de núcleos gráficos e memória VRAM ultrarrápida própria, enquanto o vídeo integrado divide a memória RAM comum.',
    },
  },
  {
    id: 'hd-vs-ssd',
    titulo: 'PC com HD vs PC com SSD NVMe',
    subtitulo: 'Disco mecânico contra memória flash PCIe',
    curiosidade: 'As outras peças são idênticas. O armazenamento sozinho consegue decidir a agilidade da máquina?',
    etiqueta: 'Armazenamento',
    cenarioSugerido: 'produtividade',
    pc1: {
      nome: 'PC com HD Mecânico',
      apelido: 'HDD SATA · 180 MB/s',
      pecasIds: {
        cpu: 'cpu-r5-5600',
        placamae: 'mb-1-gigabyte-b450m-ds3h-v2',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rx6600',
        armazenamento: 'storage-1-seagate-skyhawk-1tb-hdd',
        fonte: 'psu-1-msi-mag-a550bn-550w',
      },
    },
    pc2: {
      nome: 'PC com SSD NVMe',
      apelido: 'M.2 NVMe · 6000 MB/s',
      pecasIds: {
        cpu: 'cpu-r5-5600',
        placamae: 'mb-1-gigabyte-b450m-ds3h-v2',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rx6600',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-1-msi-mag-a550bn-550w',
      },
    },
    perguntaBonus: {
      enunciado: 'Onde o SSD NVMe faz mais diferença prática no dia a dia em comparação a um HD mecânico?',
      alternativas: [
        'Na velocidade de ligar o sistema, abrir programas e carregar mapas/texturas de jogos',
        'Em dobrar a resolução máxima suportada pelo monitor',
        'Em aumentar a potência em Watts da fonte de alimentação',
      ],
      correta: 0,
      explicacao:
        'Sem partes móveis e conectado diretamente via PCIe, o SSD NVMe reduz drasticamente o tempo de boot, abertura de apps e telas de loading.',
    },
  },
  {
    id: 'cpu-basica-gpu-forte-vs-equilibrado',
    titulo: 'CPU Básica + GPU Forte vs Equilibrado',
    subtitulo: 'Entendendo o gargalo de processador',
    curiosidade: 'Um Core i3 de entrada empurrando uma RTX 4070 Super contra um Core i5 com RTX 4060. Vale a pena?',
    etiqueta: 'Gargalo',
    cenarioSugerido: 'geral',
    pc1: {
      nome: 'CPU Básica + GPU Forte',
      apelido: 'Core i3-10100 + RTX 4070S',
      pecasIds: {
        cpu: 'cpu-1-intel-core-i3-10100',
        placamae: 'mb-5-asus-prime-h610m-e-d4',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rtx4070s',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-msi-650w',
      },
    },
    pc2: {
      nome: 'Combo Equilibrado',
      apelido: 'Core i5-12400F + RTX 4060',
      pecasIds: {
        cpu: 'cpu-i5-12400f',
        placamae: 'mb-5-asus-prime-h610m-e-d4',
        ram: 'ram-16gb-ddr4',
        gpu: 'gpu-rtx4060',
        armazenamento: 'ssd-nvme-1tb',
        fonte: 'psu-msi-650w',
      },
    },
    perguntaBonus: {
      enunciado: 'Por que combinar uma CPU muito básica com uma placa de vídeo muito forte pode gerar gargalo?',
      alternativas: [
        'Porque a CPU pode não conseguir preparar os quadros rápido o suficiente para alimentar a GPU em jogos competitivos e multitarefa',
        'Porque a placa de vídeo não liga se o processador tiver menos de 8 núcleos',
        'Porque a placa-mãe reduz a capacidade do SSD quando a GPU é potente',
      ],
      correta: 0,
      explicacao:
        'A CPU calcula física, IA e envia instruções para a GPU desenhar. Se a CPU ficar em 100% antes da GPU, a placa cara trabalha ociosa.',
    },
  },
];

// ==========================================
// HELPERS TÉCNICOS DE EXTRAÇÃO E PONTUAÇÃO
// ==========================================

function extrairNucleosThreads(cpu: Peca): { cores: number; threads: number } {
  const texto = `${cpu.resumoSpecs || ''} ${(cpu.especificacoes || []).join(' ')}`;
  const match = texto.match(/(\d+)\s*C\s*\/\s*(\d+)\s*T/i);
  if (match) {
    return { cores: Number(match[1]), threads: Number(match[2]) };
  }
  return { cores: 4, threads: 8 };
}

function avaliarCpu(cpu: Peca | null): {
  geral: number;
  singleCore: number;
  multiCore: number;
  resumo: string;
} {
  if (!cpu) return { geral: 0, singleCore: 0, multiCore: 0, resumo: 'Não selecionado' };
  const nivel = Number(cpu.nivelCpu ?? 1); // 1..4
  const multi = Number(cpu.pontuacaoMultitarefa ?? 70); // ~65..100
  const { cores, threads } = extrairNucleosThreads(cpu);
  const ehXeonAntigo = /xeon/i.test(cpu.nomeCurto || cpu.nome);
  const ehX3D = /x3d/i.test(cpu.nomeCurto || cpu.nome);

  // Desempenho por núcleo (IPC + geração)
  let singleCore = 42 + nivel * 13;
  if (ehXeonAntigo) singleCore = 44;
  if (ehX3D) singleCore = Math.min(100, singleCore + 8);
  singleCore = Math.max(30, Math.min(100, Math.round(singleCore)));

  // Desempenho multi-núcleo
  const multiCore = Math.max(35, Math.min(100, Math.round(multi * 0.78 + Math.min(22, cores * 1.6))));

  const geral = Math.round(singleCore * 0.55 + multiCore * 0.45);
  return {
    geral,
    singleCore,
    multiCore,
    resumo: `${cpu.nomeCurto} (${cores}C/${threads}T · ${cpu.soquete || 'CPU'})`,
  };
}

function avaliarRam(ram: Peca | null): {
  score: number;
  capacidadeGb: number;
  dualChannel: boolean;
  tipo: string;
  freq: number;
  resumo: string;
} {
  if (!ram) {
    return { score: 0, capacidadeGb: 0, dualChannel: false, tipo: '-', freq: 0, resumo: 'Não selecionada' };
  }
  const capacidadeGb = Number(ram.capacidadeGb ?? 8);
  const modulos = Number(ram.modulos ?? 1);
  const dualChannel = modulos >= 2;
  const tipo = String(ram.tipoRam || 'DDR4');
  const freq = Number(ram.frequenciaMhz ?? 3200);

  let capPts = 32;
  if (capacidadeGb >= 64) capPts = 65;
  else if (capacidadeGb >= 32) capPts = 60;
  else if (capacidadeGb >= 16) capPts = 52;
  else if (capacidadeGb >= 8) capPts = 28;

  const canalPts = dualChannel ? 16 : 0;
  const ddrPts = tipo.toUpperCase().includes('DDR5') ? 10 : 4;
  const freqPts = Math.min(9, Math.round((freq / 7200) * 9));

  const score = Math.min(100, capPts + canalPts + ddrPts + freqPts);
  const canalTxt = dualChannel ? `Dual Channel (${modulos}×${capacidadeGb / modulos}GB)` : 'Single Channel (1 pente)';
  return {
    score,
    capacidadeGb,
    dualChannel,
    tipo,
    freq,
    resumo: `${capacidadeGb} GB ${tipo} ${freq}MHz · ${canalTxt}`,
  };
}

function avaliarGpu(gpu: Peca | null, cpu: Peca | null): {
  score: number;
  vramGb: number;
  ehIntegrada: boolean;
  resumo: string;
} {
  if (!gpu) {
    return { score: 0, vramGb: 0, ehIntegrada: false, resumo: 'Não selecionada' };
  }
  const ehIntegrada = Boolean(gpu.requerVideoIntegradoCpu || gpu.id === 'gpu-integrada');
  if (ehIntegrada) {
    const cpuTemVideo = cpu ? Boolean(cpu.possuiVideoIntegrado) : true;
    return {
      score: cpuTemVideo ? 24 : 5,
      vramGb: 0,
      ehIntegrada: true,
      resumo: cpuTemVideo ? 'Vídeo Integrado (iGPU)' : 'Sem GPU dedicada e CPU sem vídeo integrado',
    };
  }

  const nivel = Number(gpu.nivelGpu ?? 1); // 1..5
  const vramGb = Number(gpu.vramGb ?? 8);
  const ehRx580 = /rx\s*580/i.test(gpu.nomeCurto || gpu.nome);

  let base = 40 + nivel * 10.5;
  if (ehRx580) base = 42;
  const vramBonus = vramGb >= 16 ? 8 : vramGb >= 12 ? 5 : vramGb >= 8 ? 2 : 0;
  const score = Math.min(100, Math.round(base + vramBonus));

  return {
    score,
    vramGb,
    ehIntegrada: false,
    resumo: `${gpu.nomeCurto} (${vramGb} GB VRAM)`,
  };
}

function avaliarArmazenamento(arm: Peca | null): {
  score: number;
  tipo: 'HDD' | 'SSD SATA' | 'SSD NVMe' | 'Desconhecido';
  leituraMbs: number;
  capacidadeGb: number;
  resumo: string;
} {
  if (!arm) {
    return { score: 0, tipo: 'Desconhecido', leituraMbs: 0, capacidadeGb: 0, resumo: 'Não selecionado' };
  }
  const leitura = Number(arm.leituraMbs ?? 500);
  const capacidadeGb = Number(arm.capacidadeGb ?? 500);
  const texto = `${arm.nomeCurto} ${arm.resumoSpecs} ${arm.tipoInterface || ''}`.toUpperCase();
  const ehHdd = texto.includes('HDD') || leitura <= 260;
  const ehNvme = !ehHdd && (texto.includes('NVME') || leitura >= 1500);

  const tipo: 'HDD' | 'SSD SATA' | 'SSD NVMe' = ehHdd ? 'HDD' : ehNvme ? 'SSD NVMe' : 'SSD SATA';

  let velPts = 22;
  if (tipo === 'SSD NVMe') {
    velPts = leitura >= 10000 ? 85 : leitura >= 6500 ? 80 : leitura >= 4500 ? 74 : 66;
  } else if (tipo === 'SSD SATA') {
    velPts = 48;
  } else {
    velPts = 18;
  }

  const capPts = capacidadeGb >= 2000 ? 15 : capacidadeGb >= 1000 ? 11 : 7;
  const score = Math.min(100, velPts + capPts);

  return {
    score,
    tipo,
    leituraMbs: leitura,
    capacidadeGb,
    resumo: `${tipo} · ${capacidadeGb >= 1000 ? `${(capacidadeGb / 1000).toFixed(0)} TB` : `${capacidadeGb} GB`} (${leitura} MB/s)`,
  };
}

function avaliarEquilibrio(pc: ConfigCombatente): {
  score: number;
  alertas: string[];
  resumo: string;
} {
  let score = 92;
  const alertas: string[] = [];

  // 1. Compatibilidade CPU <-> Placa-mãe
  if (pc.cpu && pc.placamae && pc.cpu.soquete && pc.placamae.soquete) {
    if (pc.cpu.soquete !== pc.placamae.soquete) {
      score -= 35;
      alertas.push(`Incompatibilidade física: CPU ${pc.cpu.soquete} não encaixa na placa-mãe ${pc.placamae.soquete}.`);
    }
  }

  // 2. Compatibilidade RAM <-> Placa-mãe
  if (pc.ram && pc.placamae && pc.ram.tipoRam && pc.placamae.tipoRam) {
    if (!String(pc.placamae.tipoRam).includes(String(pc.ram.tipoRam))) {
      score -= 30;
      alertas.push(`RAM ${pc.ram.tipoRam} incompatível com a placa-mãe (${pc.placamae.tipoRam}).`);
    }
  }

  // 3. Vídeo integrado ausente sem GPU dedicada
  const gpuEhIntegrada = Boolean(pc.gpu && (pc.gpu.requerVideoIntegradoCpu || pc.gpu.id === 'gpu-integrada'));
  if (gpuEhIntegrada && pc.cpu && !pc.cpu.possuiVideoIntegrado) {
    score -= 40;
    alertas.push(`${pc.cpu.nomeCurto} não tem vídeo integrado — o PC não daria imagem sem placa dedicada.`);
  }

  // 4. Potência da fonte
  if (pc.fonte) {
    const potencia = Number(pc.fonte.potenciaWatts ?? 500);
    const consumoEst =
      Number(pc.cpu?.tdpWatts ?? 65) +
      Number(pc.gpu?.consumoWatts ?? 0) +
      85;
    const recomendadaGpu = Number(pc.gpu?.fonteRecomendadaWatts ?? 0);
    const minimoSeguro = Math.max(consumoEst * 1.25, recomendadaGpu);

    if (potencia < consumoEst) {
      score -= 32;
      alertas.push(`Fonte de ${potencia}W abaixo do consumo estimado (${Math.round(consumoEst)}W): risco de desligamento.`);
    } else if (potencia < minimoSeguro) {
      score -= 16;
      alertas.push(`Fonte de ${potencia}W operando muito perto do limite recomendado (${Math.round(minimoSeguro)}W).`);
    }
  }

  // 5. Gargalo CPU vs GPU
  if (pc.cpu && pc.gpu && !gpuEhIntegrada) {
    const nivelCpu = Number(pc.cpu.nivelCpu ?? 1);
    const nivelGpu = Number(pc.gpu.nivelGpu ?? 1);
    if (nivelGpu - nivelCpu >= 3) {
      score -= 22;
      alertas.push(`Gargalo forte: ${pc.cpu.nomeCurto} limita o potencial da ${pc.gpu.nomeCurto}.`);
    } else if (nivelGpu - nivelCpu === 2) {
      score -= 11;
      alertas.push(`Leve gargalo de CPU em jogos competitivos (${pc.cpu.nomeCurto} + ${pc.gpu.nomeCurto}).`);
    }
  }

  // 6. Gargalo de 8GB RAM ou HDD em máquina com GPU forte
  if (pc.ram && Number(pc.ram.capacidadeGb ?? 16) <= 8 && pc.gpu && !gpuEhIntegrada) {
    score -= 14;
    alertas.push('Apenas 8 GB de RAM em Single Channel causam engasgos mesmo com boa placa de vídeo.');
  }
  if (pc.armazenamento) {
    const armEval = avaliarArmazenamento(pc.armazenamento);
    if (armEval.tipo === 'HDD') {
      score -= 14;
      alertas.push('HD mecânico deixa inicialização, programas e carregamentos muito mais lentos.');
    }
  }

  score = Math.max(15, Math.min(100, score));
  const resumo =
    alertas.length === 0
      ? 'Conjunto bem balanceado, sem gargalos críticos.'
      : `${alertas.length} ponto(s) de atenção detectado(s).`;

  return { score, alertas, resumo };
}

function decidirVencedorRound(a: number, b: number, margem = 2): 'pc1' | 'pc2' | 'empate' {
  if (Math.abs(a - b) <= margem) return 'empate';
  return a > b ? 'pc1' : 'pc2';
}

export function compararComputadores(
  pc1: ConfigCombatente,
  pc2: ConfigCombatente,
  cenarioAtivo: CenarioBatalha = 'geral',
  perguntaCustom?: PerguntaEducativaBatalha,
): ResultadoBatalha {
  const componentesFaltantes: string[] = [];
  (['cpu', 'placamae', 'ram', 'gpu', 'armazenamento', 'fonte'] as CategoriaBatalha[]).forEach((cat) => {
    if (!pc1[cat] || !pc2[cat]) {
      const info = CATEGORIAS_BATALHA.find((c) => c.id === cat);
      if (info) componentesFaltantes.push(info.rotulo);
    }
  });
  const analiseParcial = componentesFaltantes.length > 0;

  const cpu1 = avaliarCpu(pc1.cpu);
  const cpu2 = avaliarCpu(pc2.cpu);
  const ram1 = avaliarRam(pc1.ram);
  const ram2 = avaliarRam(pc2.ram);
  const gpu1 = avaliarGpu(pc1.gpu, pc1.cpu);
  const gpu2 = avaliarGpu(pc2.gpu, pc2.cpu);
  const arm1 = avaliarArmazenamento(pc1.armazenamento);
  const arm2 = avaliarArmazenamento(pc2.armazenamento);
  const eq1 = avaliarEquilibrio(pc1);
  const eq2 = avaliarEquilibrio(pc2);

  // ==========================================
  // ROUND 01 — MEMÓRIA RAM
  // ==========================================
  const ramIncompleto = !pc1.ram || !pc2.ram;
  const vencRam: VencedorRound = ramIncompleto ? 'incompleto' : decidirVencedorRound(ram1.score, ram2.score);
  let resumoRam = 'Ambos possuem configuração de memória equivalente.';
  if (ramIncompleto) {
    resumoRam = 'Selecione a memória RAM nos dois PCs para comparar este round com precisão.';
  } else if (vencRam !== 'empate') {
    const gan = vencRam === 'pc1' ? pc1.nome : pc2.nome;
    const rGan = vencRam === 'pc1' ? ram1 : ram2;
    const rPer = vencRam === 'pc1' ? ram2 : ram1;
    if (rGan.capacidadeGb > rPer.capacidadeGb && rGan.dualChannel && !rPer.dualChannel) {
      resumoRam = `${gan} venceu com ${rGan.capacidadeGb} GB em Dual Channel contra ${rPer.capacidadeGb} GB Single Channel, oferecendo mais espaço e dobro de largura de banda.`;
    } else if (rGan.capacidadeGb > rPer.capacidadeGb) {
      resumoRam = `${gan} venceu com ${rGan.capacidadeGb} GB contra ${rPer.capacidadeGb} GB, dando mais folga para jogos e multitarefa.`;
    } else if (rGan.dualChannel && !rPer.dualChannel) {
      resumoRam = `${gan} venceu por operar em Dual Channel (2 pentes), acelerando a troca de dados com o processador.`;
    } else {
      resumoRam = `${gan} venceu pela geração/frequência mais rápida (${rGan.tipo} ${rGan.freq}MHz).`;
    }
  }

  const roundRam: ResultadoRound = {
    id: 'ram',
    numero: '01',
    titulo: 'Memória RAM',
    criterio: 'Capacidade, Dual Channel e frequência',
    vencedor: vencRam,
    scorePc1: ram1.score,
    scorePc2: ram2.score,
    specPc1: ram1.resumo,
    specPc2: ram2.resumo,
    resumoCurto: resumoRam,
    detalhe: {
      oQueE: 'A memória RAM é a bancada de trabalho temporária onde o computador guarda os dados dos programas e jogos abertos no momento.',
      paraQueServe: 'Permite que o processador acesse informações quase instantaneamente, sem precisar esperar o disco rígido ou SSD.',
      porQueInfluenciou: ramIncompleto
        ? 'Sem informar a memória RAM dos dois lados, não é possível medir folga de multitarefa nem largura de banda.'
        : `Comparamos capacidade (${ram1.capacidadeGb} GB vs ${ram2.capacidadeGb} GB), canais (${ram1.dualChannel ? 'Dual' : 'Single'} vs ${ram2.dualChannel ? 'Dual' : 'Single'}) e padrão (${ram1.tipo} vs ${ram2.tipo}).`,
      diferencaPratica:
        'Quando a RAM enche, o sistema recorre ao arquivo de paginação no disco, causando quedas bruscas de FPS (stuttering) e lentidão ao alternar abas.',
      quandoImporta: 'Jogos modernos, navegador com muitas abas abertas, edição de vídeo, máquinas virtuais e vídeos integrados.',
    },
  };

  // ==========================================
  // ROUND 02 — PROCESSAMENTO (CPU)
  // ==========================================
  const cpuIncompleto = !pc1.cpu || !pc2.cpu;
  const scoreCpu1 = cenarioAtivo === 'jogos' ? cpu1.singleCore : cenarioAtivo === 'criacao' || cenarioAtivo === 'multitarefa' ? cpu1.multiCore : cpu1.geral;
  const scoreCpu2 = cenarioAtivo === 'jogos' ? cpu2.singleCore : cenarioAtivo === 'criacao' || cenarioAtivo === 'multitarefa' ? cpu2.multiCore : cpu2.geral;
  const vencCpu: VencedorRound = cpuIncompleto ? 'incompleto' : decidirVencedorRound(scoreCpu1, scoreCpu2);

  let resumoCpu = 'Os dois processadores entregam desempenho muito parecido neste cenário.';
  if (cpuIncompleto) {
    resumoCpu = 'Selecione o processador nos dois PCs para comparar poder de cálculo.';
  } else if (vencCpu !== 'empate') {
    const gan = vencCpu === 'pc1' ? pc1.nome : pc2.nome;
    const cGan = vencCpu === 'pc1' ? pc1.cpu! : pc2.cpu!;
    resumoCpu = `${gan} levou a melhor com o ${cGan.nomeCurto}, entregando melhor combinação de arquitetura e resposta por núcleo.`;
  }

  const roundCpu: ResultadoRound = {
    id: 'cpu',
    numero: '02',
    titulo: 'Processamento (CPU)',
    criterio: 'Arquitetura, desempenho por núcleo e núcleos/threads',
    vencedor: vencCpu,
    scorePc1: scoreCpu1,
    scorePc2: scoreCpu2,
    specPc1: cpu1.resumo,
    specPc2: cpu2.resumo,
    resumoCurto: resumoCpu,
    detalhe: {
      oQueE: 'O processador (CPU) é o cérebro que executa instruções, cálculos lógicos e coordena todos os outros componentes.',
      paraQueServe: 'Controla o sistema operacional, física e IA dos jogos, compilação de código, planilhas pesadas e renderização.',
      porQueInfluenciou:
        'Não basta olhar apenas o número de núcleos: arquiteturas mais novas executam mais instruções por ciclo de clock (IPC), vencendo CPUs antigas mesmo com menos núcleos.',
      diferencaPratica:
        'Uma CPU mais forte mantém os quadros estáveis em jogos competitivos e reduz o tempo de espera em exportações e multitarefa.',
      quandoImporta: 'Jogos competitivos de alto FPS, programação, streaming simultâneo, edição de vídeo e uso de muitos aplicativos abertos.',
    },
  };

  // ==========================================
  // ROUND 03 — GRÁFICOS (GPU E VRAM)
  // ==========================================
  const gpuIncompleto = !pc1.gpu || !pc2.gpu;
  const vencGpu: VencedorRound = gpuIncompleto ? 'incompleto' : decidirVencedorRound(gpu1.score, gpu2.score);
  let resumoGpu = 'O poder gráfico dos dois computadores é equivalente.';
  if (gpuIncompleto) {
    resumoGpu = 'Selecione a placa de vídeo (ou vídeo integrado) nos dois PCs para avaliar o desempenho gráfico.';
  } else if (vencGpu !== 'empate') {
    const gan = vencGpu === 'pc1' ? pc1.nome : pc2.nome;
    const gGan = vencGpu === 'pc1' ? gpu1 : gpu2;
    const gPer = vencGpu === 'pc1' ? gpu2 : gpu1;
    if (!gGan.ehIntegrada && gPer.ehIntegrada) {
      resumoGpu = `${gan} venceu com folga por contar com placa dedicada (${gGan.vramGb} GB VRAM) contra vídeo integrado.`;
    } else {
      resumoGpu = `${gan} venceu com maior poder de renderização gráfica e ${gGan.vramGb} GB de VRAM.`;
    }
  }

  const roundGpu: ResultadoRound = {
    id: 'gpu',
    numero: '03',
    titulo: 'Gráficos (GPU e VRAM)',
    criterio: 'Arquitetura gráfica, VRAM e renderização',
    vencedor: vencGpu,
    scorePc1: gpu1.score,
    scorePc2: gpu2.score,
    specPc1: gpu1.resumo,
    specPc2: gpu2.resumo,
    resumoCurto: resumoGpu,
    detalhe: {
      oQueE: 'A GPU é um processador especializado em cálculos paralelos para desenhar imagens 3D, texturas, iluminação e acelerar vídeos.',
      paraQueServe: 'Define a qualidade visual, resolução (1080p/1440p/4K) e fluidez em jogos, modelagem 3D e aceleração de edição.',
      porQueInfluenciou:
        'Placas dedicadas possuem centenas de núcleos paralelos e memória VRAM própria ultrarrápida, superando de longe gráficos integrados.',
      diferencaPratica:
        'Mais poder gráfico e VRAM permitem subir texturas e resolução sem quedas de quadros ou travamentos por estouro de memória de vídeo.',
      quandoImporta: 'Jogos 3D, renderização 3D, AutoCAD, edição de vídeo em alta resolução e recursos de IA local.',
    },
  };

  // ==========================================
  // ROUND 04 — ARMAZENAMENTO
  // ==========================================
  const armIncompleto = !pc1.armazenamento || !pc2.armazenamento;
  const vencArm: VencedorRound = armIncompleto ? 'incompleto' : decidirVencedorRound(arm1.score, arm2.score);
  let resumoArm = 'Os dois computadores têm velocidade e categoria de armazenamento equivalentes.';
  if (armIncompleto) {
    resumoArm = 'Selecione o armazenamento nos dois PCs para comparar tempos de carregamento.';
  } else if (vencArm !== 'empate') {
    const gan = vencArm === 'pc1' ? pc1.nome : pc2.nome;
    const aGan = vencArm === 'pc1' ? arm1 : arm2;
    const aPer = vencArm === 'pc1' ? arm2 : arm1;
    if (aGan.tipo !== aPer.tipo) {
      resumoArm = `${gan} venceu usando ${aGan.tipo} (${aGan.leituraMbs} MB/s) contra ${aPer.tipo} (${aPer.leituraMbs} MB/s).`;
    } else {
      resumoArm = `${gan} venceu pela maior velocidade de leitura (${aGan.leituraMbs} MB/s) e/ou espaço disponível.`;
    }
  }

  const roundArm: ResultadoRound = {
    id: 'armazenamento',
    numero: '04',
    titulo: 'Armazenamento',
    criterio: 'HDD vs SSD SATA vs SSD NVMe',
    vencedor: vencArm,
    scorePc1: arm1.score,
    scorePc2: arm2.score,
    specPc1: arm1.resumo,
    specPc2: arm2.resumo,
    resumoCurto: resumoArm,
    detalhe: {
      oQueE: 'É a memória permanente onde ficam guardados o sistema operacional, jogos, projetos e arquivos pessoais.',
      paraQueServe: 'Determina a rapidez com que o PC liga, abre aplicativos, transfere arquivos e carrega mapas de jogos.',
      porQueInfluenciou:
        'Um HD mecânico usa discos giratórios (~180 MB/s), um SSD SATA chega perto de 550 MB/s e um SSD NVMe usa o barramento PCIe alcançando milhares de MB/s.',
      diferencaPratica:
        'Trocar um HD por um SSD NVMe transforma a sensação de fluidez da máquina inteira, mesmo sem trocar CPU ou placa de vídeo.',
      quandoImporta: 'Inicialização do Windows, abertura de projetos pesados, carregamento de jogos de mundo aberto e transferência de vídeos.',
    },
  };

  // ==========================================
  // ROUND 05 — EQUILÍBRIO E GARGALOS
  // ==========================================
  const vencEq: VencedorRound = decidirVencedorRound(eq1.score, eq2.score);
  let resumoEq = 'As duas configurações apresentam nível semelhante de equilíbrio.';
  if (vencEq !== 'empate') {
    const gan = vencEq === 'pc1' ? pc1.nome : pc2.nome;
    const alPer = vencEq === 'pc1' ? eq2.alertas : eq1.alertas;
    resumoEq =
      alPer.length > 0
        ? `${gan} venceu por ser mais equilibrado — o adversário sofreu com: ${alPer[0]}`
        : `${gan} apresentou melhor harmonia entre CPU, GPU, RAM e alimentação.`;
  }

  const roundEq: ResultadoRound = {
    id: 'equilibrio',
    numero: '05',
    titulo: 'Equilíbrio e Gargalos',
    criterio: 'Compatibilidade, fonte e harmonia entre peças',
    vencedor: vencEq,
    scorePc1: eq1.score,
    scorePc2: eq2.score,
    specPc1: eq1.resumo,
    specPc2: eq2.resumo,
    resumoCurto: resumoEq,
    detalhe: {
      oQueE: 'O equilíbrio avalia se todas as peças trabalham juntas sem incompatibilidades físicas, fonte insuficiente ou gargalos.',
      paraQueServe: 'Garante que o investimento em uma peça cara não seja desperdiçado por outro componente muito fraco.',
      porQueInfluenciou:
        'Verificamos soquete CPU/placa-mãe, geração da RAM, folga elétrica da fonte e proporção entre poder de CPU e GPU.',
      diferencaPratica:
        'Um PC equilibrado entrega experiência estável, silenciosa e previsível, enquanto um PC com gargalo trava ou desliga sob carga.',
      quandoImporta: 'Sempre — em qualquer orçamento, equilíbrio vale mais do que uma única peça chamativa cercada de cortes extremos.',
    },
  };

  const rounds: ResultadoRound[] = [roundRam, roundCpu, roundGpu, roundArm, roundEq];

  // ==========================================
  // PONTUAÇÃO POR CENÁRIO (ESTIMATIVA EDUCATIVA)
  // ==========================================
  const calcularScoreCenario = (
    cenario: CenarioBatalha,
    cpuS: { geral: number; singleCore: number; multiCore: number },
    ramS: number,
    gpuS: number,
    armS: number,
    eqS: number,
  ): number => {
    const pesos: Record<CenarioBatalha, { cpu: number; ram: number; gpu: number; arm: number; eq: number }> = {
      geral: { cpu: 0.25, ram: 0.2, gpu: 0.28, arm: 0.14, eq: 0.13 },
      jogos: { cpu: 0.22, ram: 0.16, gpu: 0.42, arm: 0.08, eq: 0.12 },
      multitarefa: { cpu: 0.32, ram: 0.34, gpu: 0.08, arm: 0.16, eq: 0.1 },
      produtividade: { cpu: 0.34, ram: 0.24, gpu: 0.08, arm: 0.22, eq: 0.12 },
      criacao: { cpu: 0.3, ram: 0.24, gpu: 0.24, arm: 0.12, eq: 0.1 },
    };
    const p = pesos[cenario];
    const cpuVal =
      cenario === 'jogos' ? cpuS.singleCore : cenario === 'multitarefa' || cenario === 'criacao' ? cpuS.multiCore : cpuS.geral;

    let somaPesos = 0;
    let total = 0;
    if (cpuVal > 0) {
      total += cpuVal * p.cpu;
      somaPesos += p.cpu;
    }
    if (ramS > 0) {
      total += ramS * p.ram;
      somaPesos += p.ram;
    }
    if (gpuS > 0) {
      total += gpuS * p.gpu;
      somaPesos += p.gpu;
    }
    if (armS > 0) {
      total += armS * p.arm;
      somaPesos += p.arm;
    }
    total += eqS * p.eq;
    somaPesos += p.eq;

    return somaPesos > 0 ? Math.round(total / somaPesos) : 0;
  };

  const cenariosLista: Exclude<CenarioBatalha, 'geral'>[] = ['jogos', 'multitarefa', 'produtividade', 'criacao'];
  const cenarios: ResultadoPorCenario[] = cenariosLista.map((cen) => {
    const s1 = calcularScoreCenario(cen, cpu1, ram1.score, gpu1.score, arm1.score, eq1.score);
    const s2 = calcularScoreCenario(cen, cpu2, ram2.score, gpu2.score, arm2.score, eq2.score);
    const venc = decidirVencedorRound(s1, s2, 2);
    const info = CENARIOS_INFO.find((c) => c.id === cen)!;
    const motivoCurto =
      venc === 'empate'
        ? 'Desempenho muito próximo neste uso.'
        : cen === 'jogos'
          ? `${venc === 'pc1' ? pc1.nome : pc2.nome} entrega mais força gráfica e estabilidade em games.`
          : cen === 'multitarefa'
            ? `${venc === 'pc1' ? pc1.nome : pc2.nome} lida melhor com vários apps e abas simultâneas.`
            : cen === 'produtividade'
              ? `${venc === 'pc1' ? pc1.nome : pc2.nome} responde mais rápido em estudos, navegador e sistema.`
              : `${venc === 'pc1' ? pc1.nome : pc2.nome} oferece melhor combinação para render e edição.`;
    return {
      cenario: cen,
      rotulo: info.rotulo,
      vencedor: venc,
      scorePc1: s1,
      scorePc2: s2,
      motivoCurto,
    };
  });

  const scorePc1 = calcularScoreCenario(cenarioAtivo, cpu1, ram1.score, gpu1.score, arm1.score, eq1.score);
  const scorePc2 = calcularScoreCenario(cenarioAtivo, cpu2, ram2.score, gpu2.score, arm2.score, eq2.score);

  const pc1VenceAlgum = cenarios.some((c) => c.vencedor === 'pc1');
  const pc2VenceAlgum = cenarios.some((c) => c.vencedor === 'pc2');
  const diferenca = Math.abs(scorePc1 - scorePc2);

  let vencedorGeral: 'pc1' | 'pc2' | 'empate' | 'depende_cenario' = 'empate';
  if (diferenca <= 2 && pc1VenceAlgum && pc2VenceAlgum && cenarioAtivo === 'geral') {
    vencedorGeral = 'depende_cenario';
  } else if (diferenca <= 2) {
    vencedorGeral = 'empate';
  } else {
    vencedorGeral = scorePc1 > scorePc2 ? 'pc1' : 'pc2';
  }

  // Descobrir o round com maior vantagem do vencedor para compor o motivo principal
  const roundsDecisivos = rounds
    .filter((r) => r.vencedor === (vencedorGeral === 'pc1' ? 'pc1' : 'pc2'))
    .sort((a, b) => Math.abs(b.scorePc1 - b.scorePc2) - Math.abs(a.scorePc1 - a.scorePc2));

  let tituloVeredito = 'EMPATE TÉCNICO!';
  let motivoPrincipal = 'As duas configurações entregaram resultados equivalentes na simulação educativa.';
  let resumoCurto = 'Compare os cenários abaixo para ver qual combinação atende melhor ao seu objetivo.';

  if (vencedorGeral === 'depende_cenario') {
    tituloVeredito = 'DEPENDE DO USO!';
    motivoPrincipal = 'Cada computador brilha em um cenário diferente: não existe vencedor absoluto aqui.';
    resumoCurto = 'Veja no comparativo por cenário qual deles vence em jogos e qual se destaca em produtividade ou multitarefa.';
  } else if (vencedorGeral === 'pc1' || vencedorGeral === 'pc2') {
    const nomeVenc = vencedorGeral === 'pc1' ? pc1.nome : pc2.nome;
    tituloVeredito = `VITÓRIA DE ${nomeVenc.toUpperCase()}!`;
    if (roundsDecisivos.length >= 2) {
      motivoPrincipal = `${nomeVenc} venceu principalmente em ${roundsDecisivos[0].titulo} e ${roundsDecisivos[1].titulo}.`;
    } else if (roundsDecisivos.length === 1) {
      motivoPrincipal = `${nomeVenc} garantiu a vitória graças à vantagem em ${roundsDecisivos[0].titulo}.`;
    } else {
      motivoPrincipal = `${nomeVenc} apresentou pontuação comparativa superior no cenário avaliado.`;
    }
    resumoCurto = roundsDecisivos[0]?.resumoCurto || motivoPrincipal;
  }

  const somarPreco = (pc: ConfigCombatente) =>
    (['cpu', 'placamae', 'ram', 'gpu', 'armazenamento', 'fonte'] as CategoriaBatalha[]).reduce(
      (acc, k) => acc + Number(pc[k]?.preco ?? 0),
      0,
    );

  const perguntaPadrao: PerguntaEducativaBatalha = perguntaCustom ?? {
    enunciado:
      roundsDecisivos[0]?.id === 'ram'
        ? 'Qual fator costuma melhorar tanto a folga quanto a largura de banda da memória RAM?'
        : roundsDecisivos[0]?.id === 'armazenamento'
          ? 'Qual tipo de armazenamento oferece a menor latência e maiores taxas de leitura para o sistema?'
          : 'Por que avaliar o equilíbrio entre CPU, GPU, RAM e fonte é essencial ao montar um PC?',
    alternativas:
      roundsDecisivos[0]?.id === 'ram'
        ? [
            'Usar dois pentes em Dual Channel com capacidade adequada (ex: 16 GB ou mais)',
            'Usar sempre apenas 1 pente de memória para economizar energia',
            'Trocar a memória RAM por um HD mecânico de maior capacidade',
          ]
        : roundsDecisivos[0]?.id === 'armazenamento'
          ? [
              'SSD NVMe conectado ao barramento PCIe',
              'HD mecânico tradicional com discos giratórios',
              'Unidade óptica externa via USB 2.0',
            ]
          : [
              'Para evitar gargalos, incompatibilidades físicas e desperdício de orçamento',
              'Porque o PC só liga se todas as peças forem da mesma marca',
              'Porque a fonte de alimentação dobra a velocidade do processador',
            ],
    correta: 0,
    explicacao:
      'Entender como cada componente conversa com o restante do conjunto é a chave para montar uma máquina rápida e sem gargalos.',
  };

  return {
    vencedorGeral,
    scorePc1,
    scorePc2,
    precoPc1: somarPreco(pc1),
    precoPc2: somarPreco(pc2),
    cenarioAtivo,
    tituloVeredito,
    motivoPrincipal,
    resumoCurto,
    analiseParcial,
    componentesFaltantes,
    alertasPc1: eq1.alertas,
    alertasPc2: eq2.alertas,
    rounds,
    cenarios,
    perguntaBonus: perguntaPadrao,
  };
}
