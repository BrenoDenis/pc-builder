import type { TemaQuiz } from './tipos';

/**
 * Base de Dados Educacional — Jornada Ninja de Hardware (Konoha Hardware)
 *
 * Estrutura oficial do banco de perguntas:
 * - 12 fases progressivas conectadas no Mapa Ninja.
 * - 55 perguntas únicas cadastradas no repertório total (`BANCO_PERGUNTAS_QUIZ`).
 * - Exatamente 20 perguntas ativas (`ativa: true`) distribuídas entre as 12 fases.
 * - Exatamente 35 perguntas reservadas (`ativa: false`) mantidas inativas para expansões futuras.
 *
 * REGRA OBRIGATÓRIA:
 * Nenhuma pergunta com `ativa: false` é exposta nas fases ou no modo Maratona.
 */

export type RegiaoMapaNinja = 'konoha' | 'floresta' | 'chunin' | 'hokage';
export type RankMissaoNinja = 'D' | 'C' | 'B' | 'A' | 'S';

export interface PerguntaBancoQuiz {
  id: string;
  faseId: string;
  ativa: boolean;
  status: 'ativa' | 'reservada';
  dificuldade: 'basico' | 'intermediario' | 'avancado';
  enunciado: string;
  alternativas: string[];
  correta: number;
  explicacao: string;
}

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

/**
 * Repertório completo: 55 perguntas únicas (20 ativas + 35 reservadas).
 */
export const BANCO_PERGUNTAS_QUIZ: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // FASE 01 — Academia Ninja · Componentes básicos de um computador (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q01',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual componente físico atua como a plataforma central de interconexão, permitindo que o processador, a memória RAM, o armazenamento e a placa de vídeo troquem dados e recebam energia?',
    alternativas: [
      'Placa-mãe (Motherboard)',
      'Fonte de alimentação (PSU)',
      'Unidade de estado sólido (SSD)',
      'Memória Cache L1',
    ],
    correta: 0,
    explicacao:
      'A placa-mãe concentra as trilhas elétricas (barramentos), o chipset, os soquetes e os conectores que interligam todos os componentes internos do computador.',
  },
  {
    id: 'q02',
    faseId: 'componentes-basicos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal diferença funcional entre a Memória Principal (RAM) e o Armazenamento Secundário (SSD/HD)?',
    alternativas: [
      'O SSD perde todos os dados ao desligar o PC, enquanto a RAM mantém os arquivos permanentemente.',
      'A RAM é volátil e armazena temporariamente programas em execução; o SSD é não volátil e guarda arquivos permanentemente.',
      'A RAM processa cálculos gráficos 3D, enquanto o SSD controla a tensão elétrica do processador.',
      'Não há diferença técnica, ambos operam na mesma velocidade e com a mesma função.',
    ],
    correta: 1,
    explicacao:
      'A memória RAM é volátil (seus dados são apagados quando a energia é cortada) e serve como área de trabalho rápida para a CPU. O SSD é não volátil, mantendo o sistema operacional e os arquivos salvos mesmo com o PC desligado.',
  },
  {
    id: 'q03',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel fundamental da fonte de alimentação (PSU) na arquitetura física de um computador?',
    alternativas: [
      'Aumentar a frequência do processador por meio de sinais digitais.',
      'Converter a corrente alternada (AC) da tomada em tensões contínuas estabilizadas (DC, como +12V, +5V e +3.3V) para as peças.',
      'Armazenar o BIOS e as configurações de inicialização da máquina.',
      'Resfriar diretamente o núcleo do processador através de tubos de cobre.',
    ],
    correta: 1,
    explicacao:
      'Os circuitos digitais do computador operam em corrente contínua de baixa tensão. A fonte retifica, filtra e regula a energia da rede elétrica (110V/220V AC) para linhas contínuas seguras (+12V, +5V e +3.3V).',
  },
  {
    id: 'q04',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Para que serve o sistema de arrefecimento (cooler e pasta térmica) instalado sobre o processador?',
    alternativas: [
      'Aumentar a capacidade de armazenamento em gigabytes da placa-mãe.',
      'Dissipar o calor gerado pela dissipação térmica do silício, mantendo a CPU dentro de temperaturas seguras de operação.',
      'Substituir a memória RAM durante jogos pesados.',
      'Fornecer conexão Wi-Fi sem fio para o gabinete.',
    ],
    correta: 1,
    explicacao:
      'A pasta térmica preenche microimperfeições entre o encapsulamento da CPU e a base do cooler, permitindo que o calor seja conduzido ao dissipador e removido pelo fluxo de ar ou líquido.',
  },
  {
    id: 'q05',
    faseId: 'componentes-basicos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a função principal da GPU (Unidade de Processamento Gráfico) em um computador?',
    alternativas: [
      'Executar milhares de operações paralelas voltadas à renderização de imagens, vídeo, modelos 3D e aceleração de cálculos vetoriais.',
      'Converter corrente alternada da tomada em corrente contínua.',
      'Guardar permanentemente os arquivos do sistema operacional.',
      'Substituir o chipset da placa-mãe no gerenciamento das portas USB.',
    ],
    correta: 0,
    explicacao:
      'A GPU possui centenas ou milhares de núcleos menores otimizados para paralelismo massivo, essenciais para gráficos 3D, edição de vídeo e cargas de inteligência artificial.',
  },

  // =========================================================================
  // FASE 02 — Primeira Missão de Konoha · Processador e unidade de controle (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q06',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Dentro da Unidade Central de Processamento (CPU), qual é a responsabilidade específica da Unidade de Controle (UC)?',
    alternativas: [
      'Armazenar permanentemente os arquivos do usuário em blocos magnéticos.',
      'Buscar instruções na memória, decodificá-las e emitir sinais de controle para coordenar a ULA, os registradores e os barramentos.',
      'Realizar exclusivamente operações de soma e subtração em ponto flutuante.',
      'Renderizar texturas tridimensionais para exibição direta no monitor.',
    ],
    correta: 1,
    explicacao:
      'A Unidade de Controle funciona como o "maestro" do processador: ela interpreta o código da instrução (opcode) e gera os sinais de controle que ditam o que cada parte da CPU deve fazer em cada pulso de clock.',
  },
  {
    id: 'q07',
    faseId: 'processador-uc',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que representa o sinal de Clock (frequência medida em GHz) em um processador moderno?',
    alternativas: [
      'A quantidade máxima de memória RAM que o processador consegue endereçar.',
      'Um pulso periódico sincronizador que determina o ritmo em que as etapas das instruções são executadas nos circuitos internos.',
      'A temperatura limite que o silício suporta antes de desligar.',
      'A velocidade da conexão de internet recebida pela placa de rede.',
    ],
    correta: 1,
    explicacao:
      'O clock é gerado por um oscilador de cristal e serve como metrônomo digital para sincronizar a transição de estados nos transistores e registradores da CPU (1 GHz equivale a 1 bilhão de ciclos por segundo).',
  },
  {
    id: 'q08',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Quando dizemos que um processador possui múltiplos núcleos (ex.: 6 Cores / 12 Threads), o que isso significa na arquitetura?',
    alternativas: [
      'Que ele possui 6 fontes de alimentação independentes dentro do gabinete.',
      'Que o chip integra múltiplas unidades de processamento independentes capazes de executar instruções simultaneamente (paralelismo).',
      'Que ele só funciona se houver 6 pentes de memória RAM instalados.',
      'Que a frequência básica é multiplicada por 6 automaticamente.',
    ],
    correta: 1,
    explicacao:
      'Um processador multicore contém vários núcleos de execução no mesmo encapsulamento, permitindo processar diversas tarefas ou threads em paralelo real.',
  },
  {
    id: 'q09',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa a métrica IPC (Instruções Por Ciclo) ao comparar dois processadores de gerações diferentes?',
    alternativas: [
      'A quantidade média de instruções que um núcleo consegue concluir em cada pulso de clock, explicando por que CPUs mais novas vencem mesmo no mesmo GHz.',
      'O número máximo de dispositivos USB suportados pelo gabinete.',
      'A capacidade total de armazenamento do SSD NVMe instalado.',
      'A potência elétrica em Watts entregue pela fonte de alimentação.',
    ],
    correta: 0,
    explicacao:
      'Desempenho de CPU depende tanto da frequência (clock) quanto do IPC. Melhorias de microarquitetura aumentam quantas instruções são concluídas por ciclo.',
  },
  {
    id: 'q10',
    faseId: 'processador-uc',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do recurso SMT (Simultaneous Multithreading, como Hyper-Threading) em um núcleo físico de CPU?',
    alternativas: [
      'Duplicar fisicamente o tamanho da placa-mãe.',
      'Permitir que um único núcleo físico gerencie dois fluxos lógicos de execução (threads), aproveitando unidades de execução que ficariam ociosas.',
      'Desligar a memória Cache L1 para economizar energia.',
      'Converter um processador x86 em uma placa de vídeo dedicada.',
    ],
    correta: 1,
    explicacao:
      'Com SMT, o núcleo mantém dois conjuntos de registradores arquiteturais, alimentando melhor o pipeline quando uma thread espera por dados da memória.',
  },

  // =========================================================================
  // FASE 03 — Campo de Treinamento 7 · Unidade lógica e aritmética (1 ativa, 3 reservadas)
  // =========================================================================
  {
    id: 'q11',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quais são as duas classes fundamentais de operações executadas pela ULA (Unidade Lógica e Aritmética)?',
    alternativas: [
      'Operações de leitura de disco rígido e transmissão de pacotes Wi-Fi.',
      'Operações aritméticas (como adição e subtração) e operações lógicas bit a bit (como AND, OR, NOT, XOR e comparações).',
      'Apenas operações de formatação de sistema operacional e backup.',
      'Conversão de energia elétrica alternada em energia térmica.',
    ],
    correta: 1,
    explicacao:
      'A ULA (ou ALU, Arithmetic Logic Unit) é o circuito combinacional que executa cálculos matemáticos sobre números inteiros e avaliações lógicas/booleanas essenciais para tomadas de decisão (como desvios condicionais `if/else`).',
  },
  {
    id: 'q12',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Após realizar uma operação, a ULA atualiza indicadores especiais chamados Flags (ou Registrador de Estado). Para que servem essas flags?',
    alternativas: [
      'Para aumentar a capacidade de armazenamento do SSD.',
      'Para sinalizar condições do resultado, como resultado igual a zero (Zero Flag), número negativo (Sign Flag) ou estouro de capacidade (Overflow/Carry).',
      'Para escolher a resolução de vídeo do monitor conectado.',
      'Para controlar a velocidade de rotação das ventoinhas do gabinete.',
    ],
    correta: 1,
    explicacao:
      'As flags de status informam à Unidade de Controle propriedades imediatas do último cálculo da ULA (Zero, Carry, Overflow, Negativo), permitindo que instruções de salto condicional (`JZ`, `JNZ`, `JG`) funcionem.',
  },
  {
    id: 'q13',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual operação lógica na ULA retorna verdadeiro (bit 1) SOMENTE quando ambas as entradas são iguais a 1?',
    alternativas: [
      'Operação OR (OU)',
      'Operação NOT (NÃO)',
      'Operação AND (E)',
      'Operação XOR (OU Exclusivo)',
    ],
    correta: 2,
    explicacao:
      'A porta lógica AND produz saída 1 exclusivamente quando todas as suas entradas possuem valor 1. É amplamente usada na ULA para aplicar máscaras de bits.',
  },
  {
    id: 'q14',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o resultado da operação lógica XOR (OU Exclusivo) quando os dois bits de entrada são idênticos (0 XOR 0 ou 1 XOR 1)?',
    alternativas: [
      'Sempre retorna bit 1.',
      'Sempre retorna bit 0, pois a porta XOR só retorna 1 quando as entradas são diferentes entre si.',
      'Causa um erro de overflow na memória RAM.',
      'Inverte permanentemente a tensão da fonte de alimentação.',
    ],
    correta: 1,
    explicacao:
      'Na álgebra booleana, XOR retorna 1 apenas quando exatamente uma das entradas é 1. Por isso, fazer `X XOR X` é um truque clássico em Assembly para zerar um registrador.',
  },

  // =========================================================================
  // FASE 04 — Portão de Konoha · Memória RAM e memória cache (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q15',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que os processadores modernos possuem Memória Cache (L1, L2 e L3) integrada no próprio chip, mesmo quando o computador já tem bastante Memória RAM?',
    alternativas: [
      'Porque a memória RAM não consegue armazenar números binários.',
      'Porque a velocidade da CPU é muito superior à da RAM; a Cache (SRAM) reduz o tempo de espera guardando os dados e instruções mais acessados.',
      'Porque a memória Cache substitui a necessidade de ter um SSD ou HD no computador.',
      'Porque a memória Cache é usada apenas para salvar arquivos quando o computador está desligado.',
    ],
    correta: 1,
    explicacao:
      'A RAM dinâmica (DRAM) possui latência muito maior que a velocidade interna do processador. A Cache usa tecnologia SRAM (estática), muito mais rápida e próxima aos núcleos, evitando que a CPU fique ociosa esperando dados da RAM.',
  },
  {
    id: 'q16',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa ativar o modo Dual Channel ao usar dois módulos de memória RAM (ex.: 2x8GB em vez de 1x16GB)?',
    alternativas: [
      'Triplica a frequência do processador automaticamente.',
      'Dobra a largura do barramento de comunicação entre o controlador de memória e a RAM (de 64 bits para 128 bits), aumentando a taxa de transferência.',
      'Transforma a memória RAM em memória não volátil como um SSD.',
      'Reduz pela metade a quantidade de memória visível pelo sistema operacional.',
    ],
    correta: 1,
    explicacao:
      'Em Dual Channel, o controlador de memória acessa dois canais independentes simultaneamente, dobrando a largura de banda teórica e melhorando o desempenho, especialmente em jogos e vídeos integrados.',
  },
  {
    id: 'q17',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre os níveis de cache L1, L2 e L3 em um processador?',
    alternativas: [
      'L1 é a maior e mais lenta; L3 é a menor e mais rápida.',
      'L1 é a menor e extremamente rápida (dedicada a cada núcleo); L3 é maior, ligeiramente mais lenta e geralmente compartilhada entre os núcleos.',
      'L1 armazena apenas vídeos, L2 armazena músicas e L3 armazena textos.',
      'Todas possuem exatamente o mesmo tamanho e a mesma velocidade.',
    ],
    correta: 1,
    explicacao:
      'Na arquitetura de cache multinível, a L1 fica colada às unidades de execução (poucos KB, latência de ~1ns), a L2 é intermediária, e a L3 tem dezenas de megabytes compartilhados entre os núcleos.',
  },
  {
    id: 'q18',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que acontece durante um "Cache Hit" na execução de um programa?',
    alternativas: [
      'O dado solicitado pela CPU já está presente na memória Cache, sendo entregue com latência mínima sem precisar acessar a RAM.',
      'A memória Cache sofre superaquecimento e desliga o computador.',
      'O dado precisa ser lido diretamente de um disco rígido mecânico.',
      'O sistema operacional apaga toda a memória principal.',
    ],
    correta: 0,
    explicacao:
      'Um Cache Hit significa que a CPU encontrou a informação na cache ultrarrápida. Já um Cache Miss obriga a busca nos níveis inferiores (ou na RAM), custando dezenas ou centenas de ciclos extras.',
  },
  {
    id: 'q19',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a memória DRAM (usada nos pentes de RAM) precisa de ciclos periódicos de "refresh" (recarregamento)?',
    alternativas: [
      'Porque cada célula DRAM armazena o bit como carga elétrica em um minúsculo capacitor que se descarrega com o tempo.',
      'Porque a DRAM usa discos magnéticos que precisam girar continuamente.',
      'Porque os módulos de RAM perdem o sincronismo com o monitor.',
      'Porque a DRAM só consegue guardar dados por 1 segundo sem ser formatada.',
    ],
    correta: 0,
    explicacao:
      'Diferente da SRAM (que usa flip-flops de transistores), a DRAM guarda cada bit em um capacitor + transistor; para não perder a carga por fuga elétrica, o controlador recarrega as linhas a cada poucos milissegundos.',
  },

  // =========================================================================
  // FASE 05 — Trilha dos Pergaminhos · Hierarquia de memória (1 ativa, 3 reservadas)
  // =========================================================================
  {
    id: 'q20',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual das sequências abaixo ordena corretamente a hierarquia de memória da MAIS RÁPIDA (e menor capacidade) para a MAIS LENTA (e maior capacidade)?',
    alternativas: [
      'Disco Rígido (HD) → SSD NVMe → Memória RAM → Cache L1 → Registradores',
      'Registradores → Cache (L1/L2/L3) → Memória Principal (RAM) → SSD / Disco Rígido',
      'Memória RAM → Registradores → SSD → Cache L3',
      'Cache L3 → Cache L1 → SSD → Memória RAM → Registradores',
    ],
    correta: 1,
    explicacao:
      'No topo da pirâmide estão os Registradores (acesso imediato dentro da CPU), seguidos pelas Caches L1/L2/L3, depois a Memória Principal (RAM) e, na base de maior capacidade e menor custo por gigabyte, o armazenamento secundário (SSD/HD).',
  },
  {
    id: 'q21',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na pirâmide da hierarquia de memória, o que acontece com o "custo por bit" à medida que subimos em direção ao topo (memórias mais rápidas)?',
    alternativas: [
      'O custo por bit aumenta significativamente, pois tecnologias como SRAM e registradores ocupam mais transistores no silício.',
      'O custo por bit diminui até chegar a zero nos registradores.',
      'O custo por bit permanece idêntico em todos os níveis da hierarquia.',
      'Apenas o disco rígido possui custo de fabricação por bit.',
    ],
    correta: 0,
    explicacao:
      'Memórias ultrarrápidas (como SRAM de 6 transistores por bit usada na Cache) são muito mais caras e densas para fabricar do que a DRAM (1 transistor + 1 capacitor por bit) ou a memória Flash NAND dos SSDs.',
  },
  {
    id: 'q22',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O princípio que explica por que programas tendem a reutilizar dados recém-acessados ou endereços vizinhos na memória chama-se:',
    alternativas: [
      'Princípio da Incerteza de Hardware',
      'Princípio da Localidade (Temporal e Espacial)',
      'Lei da Volatilidade Binária',
      'Efeito Gargalo de Barramento',
    ],
    correta: 1,
    explicacao:
      'A Localidade Temporal (um dado acessado agora provavelmente será acessado de novo em breve, como em um loop) e a Localidade Espacial (endereços próximos serão lidos em sequência, como em um vetor) tornam a memória Cache extremamente eficiente.',
  },
  {
    id: 'q23',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que ocorre quando o sistema operacional utiliza Memória Virtual (arquivo de paginação/swap no SSD) ao esgotar a RAM física disponível?',
    alternativas: [
      'O desempenho aumenta porque o SSD é mais rápido que a memória Cache L1.',
      'Páginas pouco usadas da RAM são movidas para o armazenamento secundário, permitindo abrir mais programas, porém com aumento expressivo na latência ao acessá-las.',
      'O processador passa a operar sem a Unidade de Controle.',
      'A memória RAM dobra sua capacidade física permanentemente.',
    ],
    correta: 1,
    explicacao:
      'A memória virtual amplia o espaço de endereçamento usando o SSD/HD como extensão da RAM, mas acessar páginas no disco (page fault) é ordens de grandeza mais lento que acessar a DRAM.',
  },

  // =========================================================================
  // FASE 06 — Floresta da Morte · Sistemas binários (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q24',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que os computadores digitais modernos utilizam o sistema binário (base 2: dígitos 0 e 1) em seus circuitos internos?',
    alternativas: [
      'Porque os transistores operam de modo muito mais confiável e imune a ruídos distinguindo apenas dois estados físicos: corte (desligado/nível baixo) e saturação (ligado/nível alto).',
      'Porque o sistema binário consome mais energia elétrica que o sistema decimal.',
      'Porque os seres humanos fazem contas de cabeça mais rápido em binário.',
      'Porque cabos de cobre só conseguem conduzir exatamente dois elétrons por vez.',
    ],
    correta: 0,
    explicacao:
      'Representar dois estados elétricos distintos (presença ou ausência de tensão acima de um limiar) garante altíssima confiabilidade, velocidade de chaveamento nos transistores MOSFET e imunidade a pequenas variações de tensão.',
  },
  {
    id: 'q25',
    faseId: 'sistemas-binarios',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quantos valores distintos podem ser representados por 1 Byte (conjunto padrão de 8 bits)?',
    alternativas: [
      '8 valores distintos (de 0 a 7)',
      '16 valores distintos (de 0 a 15)',
      '128 valores distintos (de 0 a 127)',
      '256 valores distintos (de 0 a 255 em inteiros sem sinal)',
    ],
    correta: 3,
    explicacao:
      'Com n bits é possível representar 2^n combinações. Para 1 Byte (8 bits), temos 2^8 = 256 combinações diferentes (de 00000000 a 11111111, correspondendo aos decimais 0 a 255).',
  },
  {
    id: 'q26',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual representação é padrão na arquitetura de computadores para armazenar números inteiros negativos em binário, facilitando a operação de subtração na ULA?',
    alternativas: [
      'Complemento de 2 (Two’s Complement)',
      'Código Morse Binário',
      'Ponto Flutuante ASCII',
      'Numeração Romana Digital',
    ],
    correta: 0,
    explicacao:
      'O Complemento de 2 (inverter todos os bits e somar 1) é usado universalmente nas CPUs porque permite que a ULA realize subtrações usando o mesmo circuito somador dos números positivos, além de possuir apenas uma representação para o zero.',
  },
  {
    id: 'q27',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura digital, qual é o nome dado ao grupo de exatamente 4 bits (metade de 1 Byte)?',
    alternativas: [
      'Nibble',
      'Kilobit',
      'Cluster',
      'Sector',
    ],
    correta: 0,
    explicacao:
      'Um Nibble corresponde a 4 bits (capaz de representar 16 valores, de 0 a 15), o que equivale exatamente a um único dígito em notação hexadecimal.',
  },
  {
    id: 'q28',
    faseId: 'sistemas-binarios',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao deslocar todos os bits de um número inteiro sem sinal 1 posição para a esquerda (bit shift `<< 1`), qual operação matemática equivalente ocorre (sem overflow)?',
    alternativas: [
      'Divisão por 4.',
      'Multiplicação por 2.',
      'Soma de 10 ao valor decimal.',
      'Inversão do sinal do número.',
    ],
    correta: 1,
    explicacao:
      'Como cada casa binária representa uma potência de 2, deslocar os bits uma posição à esquerda multiplica o número por 2 de forma extremamente rápida no hardware.',
  },

  // =========================================================================
  // FASE 07 — Torre Central da Floresta · Sistemas de numeração e conversão (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q29',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor em Decimal (base 10) correspondente ao número binário 1101₂?',
    alternativas: ['11', '13', '14', '15'],
    correta: 1,
    explicacao:
      'Em 1101₂, somamos as potências de 2 onde há bit 1: (1 × 2³) + (1 × 2²) + (0 × 2¹) + (1 × 2⁰) = 8 + 4 + 0 + 1 = 13.',
  },
  {
    id: 'q30',
    faseId: 'conversao-bases',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o sistema Hexadecimal (base 16, dígitos 0-9 e A-F) é amplamente usado para exibir endereços de memória, e qual é o valor hexadecimal do byte binário 11110000₂?',
    alternativas: [
      'Porque cada dígito hexadecimal agrupa exatamente 4 bits; o valor de 11110000₂ é F0₁₆.',
      'Porque o processador executa contas internamente em base 16; o valor é A0₁₆.',
      'Porque ocupa mais espaço na tela; o valor é 99₁₆.',
      'Porque substitui o sistema binário nos discos rígidos; o valor é 0F₁₆.',
    ],
    correta: 0,
    explicacao:
      'Como 16 = 2⁴, cada grupo de 4 bits (um nibble) converte-se diretamente em um único dígito hexadecimal. Em 1111 0000₂, o primeiro grupo 1111₂ vale 15 (F em hexadecimal) e 0000₂ vale 0, resultando em 0xF0.',
  },
  {
    id: 'q31',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o número decimal 25₁₀ é representado no sistema binário de 5 bits?',
    alternativas: ['10101₂', '11001₂', '11100₂', '10011₂'],
    correta: 1,
    explicacao:
      'Decompondo 25 em potências de 2: 16 (2⁴) + 8 (2³) + 0 (2²) + 0 (2¹) + 1 (2⁰) = 25. Portanto, a representação binária é 11001₂.',
  },
  {
    id: 'q32',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o valor decimal correspondente ao número hexadecimal 2A₁₆?',
    alternativas: ['32', '42', '48', '210'],
    correta: 1,
    explicacao:
      'No sistema hexadecimal, A vale 10. Logo: (2 × 16¹) + (10 × 16⁰) = 32 + 10 = 42₁₀.',
  },
  {
    id: 'q33',
    faseId: 'conversao-bases',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No sistema Octal (base 8), quantos bits binários são agrupados para formar cada dígito octal?',
    alternativas: [
      '2 bits (2² = 4)',
      '3 bits (2³ = 8)',
      '4 bits (2⁴ = 16)',
      '8 bits (2⁸ = 256)',
    ],
    correta: 1,
    explicacao:
      'Como 8 = 2³, cada grupo de 3 bits binários (000 a 111) corresponde exatamente a um dígito octal (0 a 7), muito usado em permissões Unix/Linux (como `chmod 755`).',
  },

  // =========================================================================
  // FASE 08 — Arena do Exame Chūnin · Registradores da CPU (1 ativa, 3 reservadas)
  // =========================================================================
  {
    id: 'q34',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do registrador especial chamado PC (Program Counter ou Contador de Programa)?',
    alternativas: [
      'Contar quantas horas o computador está ligado desde a compra.',
      'Guardar o endereço de memória da próxima instrução que deverá ser buscada e executada pela CPU.',
      'Armazenar a senha da conta Google do usuário.',
      'Medir a potência em Watts consumida pela placa de vídeo.',
    ],
    correta: 1,
    explicacao:
      'O Program Counter (PC), também chamado de Instruction Pointer (IP) na arquitetura x86, aponta sempre para o endereço na memória RAM onde está a próxima instrução a ser buscada no ciclo de execução.',
  },
  {
    id: 'q35',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que são os Registradores na arquitetura de um processador?',
    alternativas: [
      'Pequenas posições de memória de altíssima velocidade localizadas dentro da própria CPU para manter operandos, endereços e estados imediatos.',
      'Arquivos de texto salvos na pasta do sistema operacional.',
      'Cabos que ligam a fonte de alimentação à placa de vídeo.',
      'Sensores térmicos instalados nas ventoinhas do gabinete.',
    ],
    correta: 0,
    explicacao:
      'Os registradores estão no nível mais alto da hierarquia de memória, dentro do núcleo do processador. A ULA opera diretamente sobre os valores contidos nos registradores.',
  },
  {
    id: 'q36',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual registrador armazena temporariamente a instrução que acabou de ser buscada da memória enquanto a Unidade de Controle a decodifica?',
    alternativas: [
      'Registrador de Instrução (IR — Instruction Register)',
      'Registrador de Áudio (AR)',
      'Memória Virtual de Paginação',
      'Barramento PCI Express',
    ],
    correta: 0,
    explicacao:
      'Assim que a instrução é lida da memória, ela é colocada no Registrador de Instrução (IR), permitindo que a Unidade de Controle analise seus bits (opcode e operandos).',
  },
  {
    id: 'q37',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o papel do registrador SP (Stack Pointer — Ponteiro de Pilha) durante a execução de funções em um programa?',
    alternativas: [
      'Apontar para o topo da pilha (stack) na memória, controlando endereços de retorno e variáveis locais em chamadas de função.',
      'Controlar o brilho e o contraste do monitor HDMI.',
      'Medir a velocidade de escrita sequencial do SSD.',
      'Definir o endereço MAC da placa de rede.',
    ],
    correta: 0,
    explicacao:
      'O Stack Pointer acompanha o topo da pilha de execução na RAM: ao chamar funções (`CALL`/`PUSH`), ele move-se para alocar espaço para retorno e variáveis locais; ao retornar (`RET`/`POP`), libera esse espaço.',
  },

  // =========================================================================
  // FASE 09 — Ponte das Nuvens · Barramentos do sistema (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q38',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No modelo clássico de barramentos do sistema, quais são os três tipos de barramentos que conectam a CPU à memória e aos módulos de E/S?',
    alternativas: [
      'Barramento de Vídeo, Barramento de Áudio e Barramento de Rede.',
      'Barramento de Dados, Barramento de Endereços e Barramento de Controle.',
      'Barramento Positivo, Barramento Negativo e Barramento Terra.',
      'Barramento L1, Barramento L2 e Barramento L3.',
    ],
    correta: 1,
    explicacao:
      'O Barramento de Endereços indica "onde" ler/escrever; o Barramento de Dados transporta a informação em si ("o quê"); e o Barramento de Controle transmite sinais de comando e sincronismo ("como/quando", ex.: Read/Write).',
  },
  {
    id: 'q39',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Nos computadores modernos, qual barramento de alta velocidade na placa-mãe é utilizado prioritariamente para conectar placas de vídeo dedicadas e SSDs NVMe?',
    alternativas: [
      'Barramento IDE Paralelo',
      'Barramento PCI Express (PCIe)',
      'Porta Serial RS-232',
      'Barramento PS/2',
    ],
    correta: 1,
    explicacao:
      'O PCI Express (PCIe 3.0, 4.0, 5.0) utiliza pistas seriais de alta velocidade (lanes, como x4 para SSDs NVMe e x16 para placas de vídeo) para comunicação direta e de baixa latência com o processador e o chipset.',
  },
  {
    id: 'q40',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual das afirmações abaixo descreve corretamente a direcionalidade do Barramento de Endereços e do Barramento de Dados?',
    alternativas: [
      'O Barramento de Endereços é unidirecional (a CPU envia o endereço desejado) e o Barramento de Dados é bidirecional (dados fluem na leitura e na escrita).',
      'Ambos são exclusivamente unidirecionais da memória para o teclado.',
      'O Barramento de Dados só transmite endereços de páginas da internet.',
      'Nenhum barramento permite que a CPU escreva dados na memória RAM.',
    ],
    correta: 0,
    explicacao:
      'A CPU define o endereço a ser acessado (fluxo unidirecional CPU → Memória/E/S), enquanto os dados precisam tanto entrar na CPU (leitura) quanto sair da CPU para a memória (escrita), tornando o Barramento de Dados bidirecional.',
  },
  {
    id: 'q41',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que determina a quantidade máxima de posições de memória física que uma CPU consegue endereçar diretamente?',
    alternativas: [
      'A largura (número de linhas/bits) do Barramento de Endereços.',
      'A potência em Watts da fonte de alimentação.',
      'O número de ventoinhas instaladas no gabinete.',
      'O tamanho físico do monitor conectado.',
    ],
    correta: 0,
    explicacao:
      'Com `n` linhas no barramento de endereços, o processador pode endereçar diretamente até `2^n` posições de memória (por exemplo, 32 bits endereçam até 4 GiB de espaço linear).',
  },
  {
    id: 'q42',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que o barramento PCIe serial substituiu barramentos paralelos antigos (como PCI e IDE) em altas frequências?',
    alternativas: [
      'Porque barramentos paralelos sofrem com dessincronização de sinais entre fios (clock skew) e interferência eletromagnética em clocks elevados, enquanto enlaces seriais diferenciais atingem taxas muito maiores.',
      'Porque cabos seriais não precisam de eletricidade para transmitir dados.',
      'Porque barramentos paralelos só funcionam com processadores de 8 bits.',
      'Porque o PCIe não permite conectar placas de vídeo.',
    ],
    correta: 0,
    explicacao:
      'Sinais seriais diferenciais ponto a ponto com clock embutido eliminam o desalinhamento entre dezenas de trilhas paralelas, permitindo escalar a banda para dezenas de GB/s.',
  },

  // =========================================================================
  // FASE 10 — Treinamento no Monte Myōboku · Ciclo busca-decodificação-execução (2 ativas, 3 reservadas)
  // =========================================================================
  {
    id: 'q43',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a ordem correta das três etapas principais do ciclo de instrução em um processador?',
    alternativas: [
      'Execução (Execute) → Busca (Fetch) → Decodificação (Decode)',
      'Busca (Fetch) → Decodificação (Decode) → Execução (Execute)',
      'Decodificação (Decode) → Formatação → Desligamento',
      'Armazenamento → Impressão → Busca (Fetch)',
    ],
    correta: 1,
    explicacao:
      'Primeiro a CPU busca (Fetch) a instrução na memória usando o endereço do PC; em seguida a Unidade de Controle interpreta (Decode) o código da operação; por fim a instrução é realizada (Execute) pela ULA ou unidades de transferência.',
  },
  {
    id: 'q44',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Como a técnica de Pipelining melhora o desempenho do ciclo de busca, decodificação e execução?',
    alternativas: [
      'Eliminando a etapa de decodificação de todas as instruções.',
      'Permitindo sobrepor etapas de instruções diferentes (como uma linha de montagem): enquanto uma instrução é executada, a seguinte já está sendo decodificada e uma terceira está sendo buscada.',
      'Diminuindo a quantidade de transistores do processador pela metade.',
      'Fazendo com que o SSD execute as instruções no lugar da CPU.',
    ],
    correta: 1,
    explicacao:
      'O pipeline divide o caminho de dados em estágios independentes, de forma semelhante a uma linha de produção industrial, aumentando drasticamente a vazão (throughput) de instruções concluídas por segundo.',
  },
  {
    id: 'q45',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que acontece especificamente durante a etapa de Busca (Fetch)?',
    alternativas: [
      'A CPU lê a instrução no endereço apontado pelo Contador de Programa (PC), carrega-a no Registrador de Instrução (IR) e incrementa o PC para a próxima instrução.',
      'A ULA multiplica dois números de ponto flutuante e apaga a memória RAM.',
      'O sistema operacional solicita que o usuário digite uma senha no teclado.',
      'A fonte de alimentação reduz a tensão do processador para economizar energia.',
    ],
    correta: 0,
    explicacao:
      'Na fase de Fetch, o endereço contido no PC é enviado ao barramento de endereços, a instrução vem pelo barramento de dados até o IR, e o PC é atualizado automaticamente para apontar para a instrução seguinte.',
  },
  {
    id: 'q46',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é a Predição de Desvios (Branch Prediction) em processadores modernos com pipeline profundo?',
    alternativas: [
      'Um mecanismo que prevê qual caminho um desvio condicional (`if/else`) tomará antes do cálculo final, mantendo o pipeline cheio sem paradas desnecessárias.',
      'Um aplicativo que prevê a temperatura externa do ambiente.',
      'Um recurso exclusivo de discos rígidos SATA.',
      'Uma técnica que desativa metade dos núcleos da CPU.',
    ],
    correta: 0,
    explicacao:
      'Sem predição de desvios, o pipeline precisaria aguardar a resolução de cada `if` ou `loop`. Prevendo o desvio com alta taxa de acerto, a CPU busca e decodifica instruções especulativamente com grande ganho de velocidade.',
  },
  {
    id: 'q47',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um pipeline de CPU, o que caracteriza um "Hazard de Dados" (Data Hazard)?',
    alternativas: [
      'Quando uma instrução precisa usar o resultado de uma instrução anterior que ainda não terminou de gravar esse valor no registrador.',
      'Quando o cabo de rede Ethernet é desconectado do computador.',
      'Quando o SSD atinge 100% da capacidade de arquivos.',
      'Quando a memória RAM opera em Dual Channel.',
    ],
    correta: 0,
    explicacao:
      'Hazards de dados ocorrem por dependências entre instruções próximas no pipeline e são resolvidos por técnicas como forwarding (bypassing) ou inserção de bolhas (stalls).',
  },

  // =========================================================================
  // FASE 11 — Missão Especial ANBU · Entrada, saída e DMA (1 ativa, 3 reservadas)
  // =========================================================================
  {
    id: 'q48',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a grande vantagem da técnica de DMA (Direct Memory Access — Acesso Direto à Memória) em transferências de grandes volumes de dados (como leitura de um SSD)?',
    alternativas: [
      'O controlador de DMA transfere o bloco de dados diretamente entre o periférico e a memória RAM, liberando a CPU e notificando-a apenas ao concluir toda a transferência.',
      'O DMA apaga a memória Cache para que o processador trabalhe mais devagar.',
      'O DMA obriga que cada byte passe manualmente pelo registrador acumulador da CPU.',
      'O DMA dispensa o uso de memória RAM no computador.',
    ],
    correta: 0,
    explicacao:
      'Sem DMA, a CPU ficaria ocupada copiando palavra por palavra do disco para a RAM. Com o DMA, a CPU apenas solicita a transferência do bloco e fica livre para processar outras tarefas até receber a interrupção de conclusão.',
  },
  {
    id: 'q49',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que periféricos de Entrada e Saída (teclado, mouse, rede, armazenamento) não são conectados diretamente aos pinos internos da CPU sem uma interface ou controlador?',
    alternativas: [
      'Porque os periféricos operam em velocidades, formatos de dados e sinais elétricos muito diferentes dos barramentos internos do processador.',
      'Porque a CPU só aceita conexões feitas por cabos de fibra óptica.',
      'Porque periféricos de entrada e saída não utilizam energia elétrica.',
      'Porque o monitor substitui todos os controladores da placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'Módulos e controladores de E/S (como controladoras USB, SATA e de áudio) fazem a tradução de protocolos, bufferização de dados e casamento de velocidade entre dispositivos externos e o barramento do sistema.',
  },
  {
    id: 'q50',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual mecanismo evita que o processador fique consultando repetidamente um periférico lento (polling), permitindo que o dispositivo avise a CPU apenas quando precisa de atenção?',
    alternativas: [
      'Overclocking de Memória',
      'E/S dirigida por Interrupção (Interrupt-Driven I/O)',
      'Desfragmentação de Registradores',
      'Formatação Binária',
    ],
    correta: 1,
    explicacao:
      'Com interrupções de hardware (IRQ), o processador continua executando programas normalmente e só pausa para atender o periférico quando o controlador emite um sinal elétrico de interrupção.',
  },
  {
    id: 'q51',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que caracteriza a técnica de E/S Mapeada em Memória (Memory-Mapped I/O)?',
    alternativas: [
      'Os registradores dos controladores de periféricos recebem endereços dentro do mesmo espaço de endereçamento da memória principal, permitindo à CPU acessá-los com instruções comuns de leitura/escrita.',
      'Os arquivos do teclado são gravados fisicamente no núcleo da GPU.',
      'A memória RAM deixa de existir e é substituída por pendrives USB.',
      'O monitor passa a executar o código do sistema operacional.',
    ],
    correta: 0,
    explicacao:
      'No Memory-Mapped I/O, dispositivos compartilham o mapa de endereços com a RAM; assim, ler ou escrever em certos endereços controla diretamente o hardware de periféricos.',
  },

  // =========================================================================
  // FASE 12 — Desafio dos Hokages · Arquitetura de Von Neumann (2 ativas, 2 reservadas)
  // =========================================================================
  {
    id: 'q52',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o conceito central que caracteriza a Arquitetura de Von Neumann, base dos computadores modernos de uso geral?',
    alternativas: [
      'Instruções de programa e dados são armazenados juntos na mesma memória principal (conceito de Programa Armazenado) e acessados por um barramento único.',
      'O computador não possui memória e precisa ser reconstruído fisicamente com cabos a cada novo cálculo.',
      'Cada programa exige uma placa-mãe diferente para poder iniciar.',
      'Os dados ficam exclusivamente no monitor e as instruções ficam na fonte de alimentação.',
    ],
    correta: 0,
    explicacao:
      'Antes da arquitetura de Von Neumann, reprogramar máquinas exigia alterar chaves e cabos fisicamente. O conceito de programa armazenado trata instruções como códigos binários guardados na mesma memória RAM que os dados.',
  },
  {
    id: 'q53',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que é conhecido na literatura técnica como o "Gargalo de Von Neumann" (Von Neumann Bottleneck)?',
    alternativas: [
      'O aquecimento da fonte de alimentação quando o gabinete está fechado.',
      'A limitação de taxa de transferência causada pelo compartilhamento do mesmo barramento para buscar instruções e ler/escrever dados na memória principal.',
      'A impossibilidade de conectar mais de um monitor na placa de vídeo.',
      'O limite físico de 8 teclas em teclados antigos.',
    ],
    correta: 1,
    explicacao:
      'Como instruções e dados dividem o mesmo caminho entre a CPU e a RAM, o processador rápido muitas vezes precisa esperar o barramento ficar livre. Memórias Cache L1 separadas para instruções (I-Cache) e dados (D-Cache) ajudam a mitigar esse gargalo.',
  },
  {
    id: 'q54',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quais são os blocos funcionais clássicos definidos no modelo de Von Neumann?',
    alternativas: [
      'Unidade Central de Processamento (composta por Unidade de Controle e ULA), Unidade de Memória e Unidades de Entrada/Saída.',
      'Placa de Vídeo 3D, Placa de Som Bluetooth e Roteador Wi-Fi.',
      'Apenas Teclado, Mouse e Impressora.',
      'Transformador Elétrico, Cooler Hidráulico e Gabinete de Vidro.',
    ],
    correta: 0,
    explicacao:
      'O modelo clássico de Von Neumann estrutura o computador em Memória Principal, Unidade Aritmética e Lógica (ULA), Unidade de Controle (UC) e mecanismos de Entrada e Saída (E/S) interligados por barramentos.',
  },
  {
    id: 'q55',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença estrutural entre a Arquitetura de Harvard e a Arquitetura clássica de Von Neumann?',
    alternativas: [
      'Na Arquitetura de Harvard existem memórias e barramentos fisicamente separados para instruções e para dados, permitindo buscá-los simultaneamente.',
      'A Arquitetura de Harvard não utiliza energia elétrica.',
      'A Arquitetura de Von Neumann não possui ULA nem registradores.',
      'A Arquitetura de Harvard elimina completamente a necessidade de processador.',
    ],
    correta: 0,
    explicacao:
      'Separar caminhos de instruções e dados elimina o gargalo de acesso simultâneo. CPUs modernas adotam uma arquitetura "Harvard Modificada": L1 separada (I-Cache e D-Cache) dentro do chip, com memória principal unificada ao estilo Von Neumann.',
  },
];

/**
 * Filtro rígido: somente as 20 perguntas ativas ficam acessíveis ao Quiz.
 * As 35 perguntas reservadas permanecem isoladas e nunca são exibidas ou sorteadas.
 */
export const PERGUNTAS_ATIVAS_QUIZ: readonly PerguntaBancoQuiz[] = BANCO_PERGUNTAS_QUIZ.filter(
  (pergunta) => pergunta.ativa === true && pergunta.status === 'ativa'
);

export const PERGUNTAS_RESERVADAS_QUIZ: readonly PerguntaBancoQuiz[] = BANCO_PERGUNTAS_QUIZ.filter(
  (pergunta) => !pergunta.ativa || pergunta.status === 'reservada'
);

export const ESTATISTICAS_BANCO_QUIZ = {
  totalFases: 12,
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
 * Cada fase recebe EXCLUSIVAMENTE suas perguntas com `ativa === true`.
 */
export const FASES_MAPA_QUIZ: FaseMapaQuiz[] = DEFINICOES_FASES_MAPA.map((fase) => {
  const perguntasDaFase = PERGUNTAS_ATIVAS_QUIZ.filter((q) => q.faseId === fase.id).map((q) => ({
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
 * Alias compatível com o restante do Quiz (expondo somente as 20 perguntas ativas nas 12 fases).
 */
export const TEMAS_ARQUITETURA: TemaQuiz[] = FASES_MAPA_QUIZ;
