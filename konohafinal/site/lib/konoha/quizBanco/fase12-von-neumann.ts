import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_12: readonly PerguntaBancoQuiz[] = [
  {
    id: 'f12_q01',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o conceito central que define a Arquitetura de Von Neumann e serve de base para os computadores de uso geral modernos?',
    alternativas: [
      'Instruções de programa e dados são armazenados juntos na mesma memória principal (conceito de Programa Armazenado) e acessados pelo mesmo sistema de barramento.',
      'Cada novo programa exige a reconexão física de cabos e chaves externas na placa-mãe antes da execução.',
      'Os dados ficam guardados exclusivamente nos registradores da ULA, dispensando qualquer memória principal.',
      'As instruções são armazenadas em um disco óptico e executadas sem jamais passar pela memória RAM.',
    ],
    correta: 0,
    explicacao:
      'O princípio do programa armazenado (stored-program) trata instruções como sequências binárias gravadas na mesma memória que os dados, permitindo carregar e alternar programas por software.',
  },
  {
    id: 'f12_q02',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que é conhecido na arquitetura de computadores como o "Gargalo de Von Neumann" (Von Neumann Bottleneck)?',
    alternativas: [
      'A limitação física do número de portas USB que podem ser soldadas na placa-mãe.',
      'A limitação de desempenho causada pelo compartilhamento do mesmo barramento entre a busca de instruções e a leitura/escrita de dados na memória principal.',
      'O superaquecimento inevitável da fonte de alimentação quando o computador executa cálculos em ponto flutuante.',
      'A incapacidade de a ULA executar operações lógicas AND e OR no mesmo ciclo de clock.',
    ],
    correta: 1,
    explicacao:
      'Como a CPU é muito mais rápida que a memória principal e precisa disputar o mesmo caminho para buscar instruções e acessar dados, ela frequentemente fica ociosa esperando transferências.',
  },
  {
    id: 'f12_q03',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Quais são os blocos funcionais clássicos que compõem o modelo arquitetural de Von Neumann?',
    alternativas: [
      'Placa de vídeo dedicada, roteador sem fio, SSD NVMe e fonte modular.',
      'Apenas teclado, monitor, memória cache L3 e controlador de áudio.',
      'Unidade de Controle (UC), Unidade Aritmética e Lógica (ULA), Memória Principal e Unidades de Entrada/Saída (E/S).',
      'Compilador, sistema operacional, banco de dados e navegador web.',
    ],
    correta: 2,
    explicacao:
      'No modelo clássico de Von Neumann, o computador se organiza em CPU (UC + ULA + registradores), Memória Principal unificada e dispositivos de Entrada/Saída conectados por barramentos.',
  },
  {
    id: 'f12_q04',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença estrutural fundamental entre a Arquitetura de Harvard pura e a Arquitetura clássica de Von Neumann?',
    alternativas: [
      'A Arquitetura de Harvard não utiliza sistema binário, operando exclusivamente em base decimal.',
      'A Arquitetura de Von Neumann não possui Unidade de Controle, dependendo apenas de interrupções externas.',
      'A Arquitetura de Harvard dispensa completamente o uso de registradores dentro da CPU.',
      'Na Arquitetura de Harvard há memórias e barramentos fisicamente separados para instruções e para dados, permitindo buscá-los simultaneamente.',
    ],
    correta: 3,
    explicacao:
      'Ao separar os caminhos de instruções e dados, a Arquitetura de Harvard elimina a disputa de barramento no nível da memória, permitindo buscar a próxima instrução ao mesmo tempo em que lê ou grava dados.',
  },
  {
    id: 'f12_q05',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que a maioria dos processadores modernos de desktops e servidores é classificada como "Arquitetura Harvard Modificada"?',
    alternativas: [
      'Porque possuem caches L1 separadas para instruções (I-Cache) e dados (D-Cache) dentro do núcleo, mas mantêm uma memória principal unificada ao estilo Von Neumann.',
      'Porque utilizam dois módulos de RAM fisicamente incompatíveis, sendo um apenas para texto e outro apenas para imagens.',
      'Porque executam código exclusivamente em microcontroladores de 8 bits.',
      'Porque eliminam a memória RAM e armazenam todo o sistema operacional dentro da ULA.',
    ],
    correta: 0,
    explicacao:
      'A abordagem Harvard Modificada combina o melhor dos dois mundos: alto desempenho no pipeline via I-Cache e D-Cache separadas no nível L1, com a flexibilidade da memória principal unificada.',
  },
  {
    id: 'f12_q06',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual foi o grande avanço documentado no "First Draft of a Report on the EDVAC" (1945) em comparação ao funcionamento original do ENIAC?',
    alternativas: [
      'A substituição imediata de todos os transistores por circuitos quânticos.',
      'A formalização do computador eletrônico digital de programa armazenado em memória, eliminando a necessidade de reprogramação manual por cabos e painéis.',
      'A criação da interface gráfica com janelas e ponteiro de mouse.',
      'A invenção da memória flash NAND e do barramento PCI Express.',
    ],
    correta: 1,
    explicacao:
      'Reprogramar o ENIAC original podia levar dias alterando cabos e chaves; o projeto do EDVAC popularizou o armazenamento de instruções na própria memória interna da máquina.',
  },
  {
    id: 'f12_q07',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na execução sequencial clássica do modelo de Von Neumann, qual registrador mantém o endereço da próxima instrução a ser buscada na memória?',
    alternativas: [
      'Registrador Acumulador (AC).',
      'Registrador de Estado (Flags/PSW).',
      'Contador de Programa (PC — Program Counter).',
      'Registrador de Dados da Memória (MDR).',
    ],
    correta: 2,
    explicacao:
      'O Program Counter (ou Instruction Pointer em x86) aponta para a instrução seguinte na memória e é incrementado automaticamente após cada busca, exceto quando alterado por desvios ou chamadas.',
  },
  {
    id: 'f12_q08',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Na Arquitetura de Von Neumann, como a memória principal distingue fisicamente uma palavra binária que representa uma instrução de outra que representa um dado numérico?',
    alternativas: [
      'As instruções são gravadas em tensão elétrica positiva e os dados em tensão negativa.',
      'A memória armazena instruções apenas em endereços pares e dados exclusivamente em endereços ímpares.',
      'Cada célula de memória possui um chip separado que traduz automaticamente o significado do dado.',
      'A memória não faz distinção intrínseca: a interpretação depende apenas do contexto de uso pela CPU (se o endereço é buscado via PC ou acessado como operando).',
    ],
    correta: 3,
    explicacao:
      'Na memória unificada, tudo são apenas bits. O mesmo padrão binário pode ser tratado como código executável (quando apontado pelo PC) ou como dado (quando manipulado por um compilador ou carregador).',
  },
  {
    id: 'f12_q09',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Como o recurso de hardware NX/XD (No-Execute / Execute Disable, base do DEP) mitiga um risco clássico de segurança decorrente da memória unificada de Von Neumann?',
    alternativas: [
      'Marcando páginas de memória destinadas a dados (como pilha e heap) como não-executáveis, impedindo que a CPU execute código malicioso injetado via estouro de buffer.',
      'Criptografando fisicamente o cabo de alimentação da placa-mãe.',
      'Desativando a memória cache L1 sempre que um navegador web é aberto.',
      'Impedindo que o sistema operacional carregue mais de um programa na RAM ao mesmo tempo.',
    ],
    correta: 0,
    explicacao:
      'Como código e dados dividem a mesma RAM no modelo Von Neumann, ataques de buffer overflow historicamente injetavam shellcode na pilha e desviavam o PC para lá; o bit NX bloqueia a execução nessas páginas.',
  },
  {
    id: 'f12_q10',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na Taxonomia de Flynn, em qual categoria se enquadra a máquina clássica uniprocessada de Von Neumann?',
    alternativas: [
      'MIMD (Multiple Instruction, Multiple Data).',
      'SISD (Single Instruction, Single Data).',
      'SIMD (Single Instruction, Multiple Data).',
      'MISD (Multiple Instruction, Single Data).',
    ],
    correta: 1,
    explicacao:
      'O modelo clássico de Von Neumann possui um único fluxo de instruções operando sequencialmente sobre um único fluxo de dados — definição exata de SISD.',
  },
  {
    id: 'f12_q11',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual categoria da Taxonomia de Flynn descreve instruções vetoriais modernas (como AVX-512 em x86 ou NEON em ARM) que aplicam a mesma operação simultaneamente sobre vários elementos de dados?',
    alternativas: [
      'SISD (Single Instruction, Single Data).',
      'MISD (Multiple Instruction, Single Data).',
      'SIMD (Single Instruction, Multiple Data).',
      'NUMA (Non-Uniform Memory Access).',
    ],
    correta: 2,
    explicacao:
      'Em SIMD, uma única instrução aciona múltiplas unidades funcionais em paralelo sobre um vetor de operandos, acelerando fortemente processamento de imagens, áudio, física e IA.',
  },
  {
    id: 'f12_q12',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em qual categoria da Taxonomia de Flynn se classificam os processadores multicore modernos e clusters de servidores capazes de executar diferentes programas sobre diferentes conjuntos de dados ao mesmo tempo?',
    alternativas: [
      'SISD (Single Instruction, Single Data).',
      'SIMD (Single Instruction, Multiple Data).',
      'MISD (Multiple Instruction, Single Data).',
      'MIMD (Multiple Instruction, Multiple Data).',
    ],
    correta: 3,
    explicacao:
      'Em sistemas MIMD, cada núcleo ou processador possui seu próprio PC e fluxo de controle independente, executando instruções distintas sobre dados distintos simultaneamente.',
  },
  {
    id: 'f12_q13',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que a categoria MISD (Multiple Instruction, Single Data) da Taxonomia de Flynn é rara em computadores comerciais de uso geral, sendo associada a nichos como sistemas aeroespaciais críticos?',
    alternativas: [
      'Porque executar múltiplos fluxos de instruções diferentes sobre o mesmo fluxo de dados tem pouca utilidade para acelerar cálculos comuns, mas é valioso para redundância e tolerância a falhas com votação.',
      'Porque as leis da física impedem que mais de um processador leia a mesma entrada.',
      'Porque a categoria MISD exige obrigatoriamente memória magnética de tambor.',
      'Porque sistemas operacionais modernos só suportam até 2 bits por instrução.',
    ],
    correta: 0,
    explicacao:
      'Em computação crítica (como computadores de voo), múltiplos processadores podem aplicar algoritmos independentes sobre os mesmos dados de sensores e comparar resultados para detectar falhas.',
  },
  {
    id: 'f12_q14',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que estabelece a Lei de Amdahl no estudo de paralelismo e otimização de arquiteturas de computadores?',
    alternativas: [
      'Que o número de transistores em um chip dobra aproximadamente a cada dois anos.',
      'Que a aceleração máxima (speedup) de um programa ao adicionar mais processadores é estritamente limitada pela fração do código que precisa ser executada sequencialmente.',
      'Que a frequência de clock de uma CPU pode crescer infinitamente sem aumentar o consumo de energia.',
      'Que toda memória cache deve ter exatamente o mesmo tamanho da memória principal.',
    ],
    correta: 1,
    explicacao:
      'Segundo a Lei de Amdahl, Speedup = 1 / ((1 - P) + P/N). Mesmo com N tendendo ao infinito, o ganho máximo nunca ultrapassa 1 / (1 - P), onde (1 - P) é a parte estritamente serial.',
  },
  {
    id: 'f12_q15',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'De acordo com a Lei de Amdahl, se 50% do tempo de execução de um programa é estritamente sequencial e os outros 50% são perfeitamente paralelizáveis, qual é o speedup máximo teórico mesmo com infinitos núcleos?',
    alternativas: [
      '10x.',
      '50x.',
      '2x.',
      'Infinito.',
    ],
    correta: 2,
    explicacao:
      'Com fração paralelizável P = 0,5 e parte sequencial (1 - P) = 0,5, o limite para N -> infinito é 1 / 0,5 = 2x, pois a metade sequencial nunca pode ser reduzida.',
  },
  {
    id: 'f12_q16',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença arquitetural entre sistemas multiprocessados SMP (Symmetric Multiprocessing) e NUMA (Non-Uniform Memory Access)?',
    alternativas: [
      'No SMP não existe memória RAM compartilhada; no NUMA existe apenas um núcleo.',
      'O SMP só funciona em smartphones e o NUMA só funciona em calculadoras científicas.',
      'No NUMA todos os processadores acessam qualquer endereço de RAM com exatamente a mesma latência; no SMP a latência varia conforme o soquete.',
      'No SMP todos os processadores compartilham acesso uniforme à memória principal com latência semelhante, enquanto no NUMA cada nó possui memória local mais rápida e acessa a memória de outros nós com latência maior.',
    ],
    correta: 3,
    explicacao:
      'À medida que o número de núcleos e soquetes cresce, um barramento único SMP satura; arquiteturas NUMA escalam melhor conectando bancos de memória locais a cada nó/soquete, ao custo de latência não uniforme.',
  },
  {
    id: 'f12_q17',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Além de caches L1 separadas (I-Cache e D-Cache), qual conjunto de técnicas ajuda a mitigar o Gargalo de Von Neumann em processadores contemporâneos?',
    alternativas: [
      'Hierarquia multinível de caches (L1/L2/L3), pré-busca por hardware (prefetching), barramentos de memória largos/multicanal e execução fora de ordem.',
      'Redução do tamanho da palavra da CPU de 64 bits para 4 bits.',
      'Remoção completa da memória RAM, substituindo-a por leitura direta em discos ópticos.',
      'Execução obrigatória de uma única instrução por milissegundo.',
    ],
    correta: 0,
    explicacao:
      'Caches multinível exploram localidade temporal e espacial, prefetchers antecipam blocos antes da demanda, e múltiplos canais de DRAM ampliam a largura de banda disponível.',
  },
  {
    id: 'f12_q18',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que computadores modernos adotam arquiteturas heterogêneas combinando CPUs, GPUs e NPUs em vez de depender apenas de um núcleo Von Neumann escalar ultrarrápido?',
    alternativas: [
      'Porque CPUs não conseguem realizar operações de soma ou subtração.',
      'Porque aceleradores especializados (GPUs para paralelismo massivo e NPUs para operações matriciais de IA) entregam muito mais desempenho por watt em cargas específicas do que núcleos de uso geral.',
      'Porque sistemas operacionais modernos exigem pelo menos três processadores diferentes para exibir texto.',
      'Porque a memória RAM só aceita conexões simultâneas de três chips distintos.',
    ],
    correta: 1,
    explicacao:
      'Enquanto a CPU brilha em código sequencial complexo cheio de desvios, GPUs e NPUs dedicam a maior parte de seus transistores a unidades aritméticas paralelas altamente eficientes.',
  },
  {
    id: 'f12_q19',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a relação conceitual entre a Máquina de Turing Universal (1936) e a Arquitetura de Von Neumann (1945)?',
    alternativas: [
      'A Máquina de Turing é um modelo de placa de vídeo 3D e Von Neumann inventou o monitor LCD.',
      'Não possuem relação alguma, pois a Máquina de Turing proíbe o armazenamento de programas.',
      'A Máquina de Turing Universal estabeleceu a base teórica de que uma única máquina pode simular qualquer algoritmo descrito como dados, enquanto Von Neumann propôs a organização prática eletrônica de programa armazenado com memória de acesso aleatório.',
      'A Arquitetura de Von Neumann supera os limites teóricos de computabilidade da Máquina de Turing, resolvendo o Problema da Parada.',
    ],
    correta: 2,
    explicacao:
      'A Máquina de Turing Universal (fita infinita sequencial) define o modelo teórico de computabilidade; a Arquitetura de Von Neumann traduz a ideia de programa armazenado em hardware prático com memória endereçável.',
  },
  {
    id: 'f12_q20',
    faseId: 'von-neumann',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No modelo interno clássico de Von Neumann, qual é a função dos registradores MAR (Memory Address Register) e MDR (Memory Data Register)?',
    alternativas: [
      'Controlar respectivamente o brilho do monitor e o volume das caixas de som.',
      'Armazenar o histórico de teclas pressionadas e os pacotes Ethernet recebidos.',
      'Executar multiplicações de ponto flutuante e divisões vetoriais.',
      'O MAR guarda o endereço da célula de memória que será lida ou escrita, enquanto o MDR atua como buffer temporário para o dado transferido entre a CPU e a memória.',
    ],
    correta: 3,
    explicacao:
      'MAR e MDR fazem a interface direta entre o núcleo do processador e os barramentos de endereços e de dados da memória principal em cada ciclo de leitura ou escrita.',
  },
  {
    id: 'f12_q21',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel do Registrador de Instrução (IR — Instruction Register) dentro da Unidade de Controle no ciclo de Von Neumann?',
    alternativas: [
      'Armazenar temporariamente a instrução recém-buscada da memória para que a Unidade de Controle possa decodificar seu opcode e operandos.',
      'Contar quantas vezes o computador foi ligado desde a fabricação.',
      'Substituir a memória RAM durante o modo de suspensão do sistema.',
      'Armazenar apenas o resultado final das operações aritméticas da ULA.',
    ],
    correta: 0,
    explicacao:
      'Após a fase de busca (fetch), a palavra de instrução é colocada no IR, onde permanece estável durante a decodificação e geração dos sinais de controle.',
  },
  {
    id: 'f12_q22',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o relatório do EDVAC de Von Neumann defendeu fortemente a adoção do sistema numérico binário em vez do sistema decimal usado inicialmente no ENIAC?',
    alternativas: [
      'Porque seres humanos fazem contas mentais mais rapidamente em binário do que em decimal.',
      'Porque circuitos eletrônicos com apenas dois estados estáveis (ligado/desligado) são muito mais simples, confiáveis, rápidos e econômicos em componentes.',
      'Porque o sistema decimal não permite representar números negativos.',
      'Porque válvulas eletrônicas não funcionam com o número 10.',
    ],
    correta: 1,
    explicacao:
      'Distinguir apenas dois níveis de tensão (0 e 1) simplifica radicalmente a lógica booleana, aumenta a margem de ruído e reduz drasticamente a quantidade de hardware necessário.',
  },
  {
    id: 'f12_q23',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como a memória principal é logicamente organizada no modelo clássico de Von Neumann?',
    alternativas: [
      'Como uma árvore hierárquica de pastas onde cada número precisa de um nome de arquivo.',
      'Como uma pilha onde só é possível ler o último dado inserido.',
      'Como um vetor linear de células numeradas sequencialmente por endereços únicos, permitindo acesso direto (aleatório) a qualquer posição.',
      'Como uma fila circular que apaga automaticamente os dados mais antigos a cada segundo.',
    ],
    correta: 2,
    explicacao:
      'O espaço de endereçamento linear com acesso aleatório (RAM) permite que a CPU acesse qualquer instrução ou variável em tempo constante (no modelo ideal), apenas fornecendo seu endereço.',
  },
  {
    id: 'f12_q24',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como instruções de desvio condicional (branches/jumps) viabilizam laços e tomadas de decisão em uma arquitetura fundamentalmente sequencial como a de Von Neumann?',
    alternativas: [
      'Reescrevendo fisicamente as trilhas da placa-mãe a cada condição testada.',
      'Desligando a ULA e transferindo a decisão para o teclado.',
      'Aumentando a largura do barramento de dados para 1024 bits.',
      'Sobrescrevendo o valor do Program Counter (PC) com um novo endereço de destino quando a condição testada é satisfeita.',
    ],
    correta: 3,
    explicacao:
      'Sem desvios condicionais, o computador apenas executaria instruções em linha reta; alterar o PC com base em flags da ULA é o que permite implementar if/else, loops e chamadas de função.',
  },
  {
    id: 'f12_q25',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que descreve o fenômeno conhecido como "Memory Wall" (Muro da Memória) na evolução dos computadores baseados em Von Neumann?',
    alternativas: [
      'A crescente disparidade entre o aumento acelerado da velocidade das CPUs e a evolução muito mais lenta da latência de acesso à memória DRAM, agravando o Gargalo de Von Neumann.',
      'O limite máximo de 4 módulos físicos de memória que cabem em gabinetes ATX.',
      'A proteção de hardware que impede processos de lerem a memória de outros processos.',
      'O bloqueio térmico que desliga os módulos DDR quando atingem 30 °C.',
    ],
    correta: 0,
    explicacao:
      'Enquanto a taxa de execução das CPUs cresceu exponencialmente por décadas, a latência da DRAM melhorou em ritmo bem menor, tornando centenas de ciclos de espera por um cache miss o grande gargalo.',
  },
  {
    id: 'f12_q26',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que muitos microcontroladores embarcados (como famílias AVR e PIC) e DSPs (Processadores Digitais de Sinais) utilizam Arquitetura de Harvard pura ou quase pura?',
    alternativas: [
      'Porque não conseguem executar operações de soma em memória unificada.',
      'Porque programas fixos em memória Flash (código) separados da SRAM (dados) permitem busca simultânea previsível, menor latência e diferentes larguras de palavra para instruções e dados.',
      'Porque microcontroladores não possuem Unidade de Controle.',
      'Porque a Arquitetura de Harvard elimina a necessidade de alimentação elétrica.',
    ],
    correta: 1,
    explicacao:
      'Em sistemas embarcados onde o firmware fica gravado em Flash não volátil e as variáveis ficam em SRAM, separar barramentos de instrução e dado é natural, barato e melhora a previsibilidade em tempo real.',
  },
  {
    id: 'f12_q27',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o conceito de programa armazenado de Von Neumann foi decisivo para o surgimento de compiladores, carregadores e sistemas operacionais?',
    alternativas: [
      'Porque obrigou que todos os programas fossem escritos em papel perfurado.',
      'Porque impediu que um programa lesse ou gerasse bytes na memória.',
      'Porque, sendo programas tratados como dados na memória, um programa (como um compilador ou SO) pode gerar, modificar, carregar e gerenciar outros programas.',
      'Porque eliminou a necessidade de qualquer linguagem de programação de alto nível.',
    ],
    correta: 2,
    explicacao:
      'A dualidade código/dado permite que o compilador gere código de máquina como saída de dados e que o sistema operacional carregue esse binário na RAM e aponte o PC para executá-lo.',
  },
  {
    id: 'f12_q28',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em processadores modernos de Arquitetura Harvard Modificada (I-Cache e D-Cache separadas), qual cuidado técnico é necessário em compiladores JIT (Just-In-Time) ou código automodificável?',
    alternativas: [
      'Reiniciar o computador toda vez que uma nova função é gerada em memória.',
      'Desativar a ULA durante a geração do código dinâmico.',
      'Gravar o código gerado obrigatoriamente em um pendrive USB antes de executá-lo.',
      'Garantir coerência entre a D-Cache (onde o novo código foi escrito como dado) e a I-Cache (de onde será buscado como instrução), realizando flush/invalidação quando a arquitetura exigir.',
    ],
    correta: 3,
    explicacao:
      'Como o novo código é gerado via escritas na D-Cache, arquiteturas como ARM exigem sincronização explícita (limpar D-Cache e invalidar I-Cache) para evitar que a CPU busque instruções obsoletas da I-Cache.',
  },
  {
    id: 'f12_q29',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que determina a política de segurança W^X (Write XOR Execute) aplicada por sistemas operacionais modernos sobre páginas de memória?',
    alternativas: [
      'Uma página de memória pode ser gravável (Writable) ou executável (Executable), mas nunca ambas simultaneamente, reduzindo a superfície de exploração de injeção de código.',
      'A memória RAM só pode ser escrita em dias pares e executada em dias ímpares.',
      'Nenhum processo pode ler dados da memória principal enquanto outro escreve no SSD.',
      'O processador executa exclusivamente operações lógicas XOR em todas as instruções.',
    ],
    correta: 0,
    explicacao:
      'W^X impõe na prática uma separação lógica entre código e dados sobre o hardware Von Neumann, dificultando ataques que tentam gravar e executar código malicioso na mesma região de memória.',
  },
  {
    id: 'f12_q30',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como a Lei de Gustafson complementa a visão mais pessimista da Lei de Amdahl sobre computação paralela?',
    alternativas: [
      'Ela afirma que não existe nenhuma parte sequencial em nenhum algoritmo.',
      'Enquanto Amdahl fixa o tamanho do problema, Gustafson considera que, com mais processadores, os usuários ampliam o tamanho do problema (mais resolução/dados) no mesmo tempo, aumentando a fração paralela.',
      'Ela demonstra que um único núcleo sempre vence qualquer cluster de servidores.',
      'Ela substitui a necessidade de memória cache por discos rígidos mecânicos.',
    ],
    correta: 1,
    explicacao:
      'Na prática científica e gráfica, máquinas maiores raramente rodam o mesmo problema minúsculo mais rápido; elas rodam simulações muito maiores no mesmo tempo, permitindo escalabilidade muito melhor que o limite fixo de Amdahl.',
  },
  {
    id: 'f12_q31',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como o paralelismo em nível de instrução (ILP — pipeline, emissão superescalar e execução fora de ordem) acelera CPUs modernas preservando o modelo de programação de Von Neumann?',
    alternativas: [
      'Exigindo que o programador reescreva todo programa em linguagem de máquina paralela.',
      'Executando as instruções em ordem aleatória e entregando resultados diferentes a cada execução.',
      'Executando múltiplas instruções independentes em paralelo internamente, mas consolidando (commit) seus resultados em ordem para manter a semântica sequencial aparente.',
      'Eliminando o Program Counter e o conjunto de instruções da arquitetura.',
    ],
    correta: 2,
    explicacao:
      'A microarquitetura moderna usa renomeação de registradores e Reorder Buffer (ROB) para explorar paralelismo oculto, mantendo para o software a ilusão limpa da execução sequencial de Von Neumann.',
  },
  {
    id: 'f12_q32',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o multithreading simultâneo (SMT, como Intel Hyper-Threading) ajuda a mitigar os tempos ociosos causados pelo Gargalo de Von Neumann?',
    alternativas: [
      'Duplicando fisicamente a capacidade da memória RAM sem adicionar novos chips.',
      'Aumentando a velocidade da luz nos barramentos de cobre da placa-mãe.',
      'Desativando a memória cache L2 para simplificar o acesso à DRAM.',
      'Permitindo que outra thread utilize as unidades funcionais livres do mesmo núcleo enquanto uma thread aguarda um cache miss na memória principal.',
    ],
    correta: 3,
    explicacao:
      'Quando uma thread para esperando dados da RAM, os recursos de execução do núcleo ficariam subutilizados; com SMT, instruções prontas de uma segunda thread preenchem essas lacunas.',
  },
  {
    id: 'f12_q33',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em arquiteturas MIMD de memória compartilhada (SMP), qual problema os protocolos de coerência de cache (como MESI e MOESI) resolvem?',
    alternativas: [
      'Garantem que todos os núcleos observem uma visão consistente da memória mesmo quando cada núcleo mantém cópias locais dos mesmos endereços em suas caches privadas.',
      'Compactam automaticamente os arquivos do usuário antes de gravá-los no SSD.',
      'Impedem que o sistema operacional execute mais de uma thread por núcleo.',
      'Traduzem endereços de rede IPv6 em endereços físicos de memória RAM.',
    ],
    correta: 0,
    explicacao:
      'Se o núcleo A altera uma variável em sua cache L1 privada, o protocolo MESI/MOESI invalida ou atualiza as cópias nos demais núcleos para que ninguém leia valores obsoletos.',
  },
  {
    id: 'f12_q34',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que caracteriza o problema de desempenho conhecido como "Falso Compartilhamento" (False Sharing) em sistemas multicore de memória compartilhada?',
    alternativas: [
      'Dois computadores diferentes usando a mesma senha de Wi-Fi.',
      'Dois núcleos modificando variáveis logicamente independentes que residem na mesma linha de cache, provocando invalidações constantes de coerência entre as caches privadas.',
      'Um programa tentando ler um arquivo que foi apagado do disco rígido.',
      'A placa de vídeo compartilhando o cabo HDMI com o teclado.',
    ],
    correta: 1,
    explicacao:
      'Como a coerência de cache opera no nível de linhas (ex.: 64 bytes), variáveis distintas colocadas lado a lado fazem a linha "ping-pongar" entre caches de núcleos diferentes, derrubando a escalabilidade.',
  },
  {
    id: 'f12_q35',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um servidor com arquitetura NUMA de dois soquetes, o que acontece quando uma thread rodando no Soquete 0 acessa frequentemente dados alocados na memória ligada ao Soquete 1?',
    alternativas: [
      'O programa trava imediatamente com tela azul por violação de hardware.',
      'A latência cai pela metade porque a distância física ajuda a sincronizar o clock.',
      'O acesso funciona de forma transparente, mas sofre maior latência e disputa largura de banda da interconexão entre soquetes (como Intel UPI ou AMD Infinity Fabric).',
      'O dado é gravado no disco rígido antes de ser devolvido ao processador.',
    ],
    correta: 2,
    explicacao:
      'Em sistemas NUMA, o acesso remoto é funcionalmente transparente para o software, mas significativamente mais lento que o acesso local; por isso o escalonador e o alocador do SO buscam manter threads e dados no mesmo nó.',
  },
  {
    id: 'f12_q36',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Dentro da classe MIMD da Taxonomia de Flynn, qual é a diferença principal entre sistemas de memória compartilhada e sistemas de memória distribuída (como clusters)?',
    alternativas: [
      'Sistemas de memória distribuída não possuem processadores, apenas cabos de rede.',
      'Sistemas de memória compartilhada só podem executar programas escritos em Assembly.',
      'Em memória distribuída todos os nós compartilham a mesma cache L1 física.',
      'Em memória compartilhada os processadores comunicam-se lendo e escrevendo no mesmo espaço de endereçamento global; em memória distribuída cada nó tem sua própria RAM privada e comunica-se por troca de mensagens (ex.: MPI).',
    ],
    correta: 3,
    explicacao:
      'Sistemas de memória compartilhada facilitam a programação via threads, mas têm limite prático de escalabilidade física; clusters de memória distribuída escalam para milhares de nós via rede.',
  },
  {
    id: 'f12_q37',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como a arquitetura Dataflow (fluxo de dados) propõe romper com o controle sequencial clássico da Arquitetura de Von Neumann?',
    alternativas: [
      'Não há Program Counter central: uma instrução torna-se pronta para execução automaticamente assim que todos os seus operandos de entrada estão disponíveis.',
      'Ela obriga que cada instrução seja executada duas vezes consecutivas para conferência.',
      'Ela armazena todos os dados em fitas magnéticas sequenciais sem acesso aleatório.',
      'Ela substitui a ULA por uma tabela fixa de resultados pré-calculados em ROM.',
    ],
    correta: 0,
    explicacao:
      'Em arquiteturas dataflow puras, o fluxo de execução emerge naturalmente do grafo de dependências de dados, expondo paralelismo massivo sem um contador de programa sequencial.',
  },
  {
    id: 'f12_q38',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a proposta central do paradigma Processing-in-Memory (PIM) ou Compute-in-Memory para enfrentar o Gargalo de Von Neumann?',
    alternativas: [
      'Aumentar a distância física entre a CPU e os módulos de memória para melhorar o resfriamento.',
      'Integrar unidades de processamento diretamente dentro ou muito próximas dos chips de memória, reduzindo a movimentação custosa de grandes volumes de dados pelo barramento.',
      'Substituir toda a memória RAM por registradores internos da placa de som.',
      'Compactar o código do sistema operacional para que caiba em 64 bytes.',
    ],
    correta: 1,
    explicacao:
      'Em vez de mover gigabytes de dados da DRAM até a CPU apenas para somar ou filtrar valores, o PIM leva a computação até onde os dados já estão armazenados.',
  },
  {
    id: 'f12_q39',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em que aspecto fundamental a computação neuromórfica (inspirada no cérebro biológico) diverge da Arquitetura de Von Neumann?',
    alternativas: [
      'Ela opera exclusivamente com cálculos decimais de alta precisão em ponto flutuante.',
      'Ela usa um barramento único compartilhado ainda mais estreito entre memória e CPU.',
      'Memória (pesos sinápticos) e processamento (neurônios artificiais) ficam fisicamente colocalizados e operam de forma assíncrona orientada a eventos (spikes), sem separação rígida CPU-RAM.',
      'Ela exige um sistema operacional Windows para controlar cada sinapse.',
    ],
    correta: 2,
    explicacao:
      'Chips neuromórficos eliminam a separação clássica entre memória e processamento de Von Neumann, buscando altíssima eficiência energética em tarefas cognitivas e sensoriais orientadas a eventos.',
  },
  {
    id: 'f12_q40',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que aceleradores de Inteligência Artificial (como TPUs e NPUs baseadas em matrizes sistólicas) superam drasticamente CPUs Von Neumann em multiplicações de matrizes?',
    alternativas: [
      'Porque possuem clocks 100 vezes maiores que qualquer CPU comercial.',
      'Porque não utilizam energia elétrica durante operações de multiplicação.',
      'Porque descartam todos os números decimais e usam apenas strings de texto.',
      'Porque repassam dados diretamente entre dezenas de milhares de unidades MAC vizinhas em fluxo sistólico, maximizando o reuso de dados e minimizando acessos repetitivos à memória.',
    ],
    correta: 3,
    explicacao:
      'Em uma matriz sistólica, cada dado lido da memória atravessa múltiplos elementos de processamento fazendo multiplicações e acumulações (MAC) em cadeia, contornando o gargalo de memória.',
  },
  {
    id: 'f12_q41',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como o modelo SIMT (Single Instruction, Multiple Threads), empregado em GPUs modernas, relaciona-se com a categoria SIMD da Taxonomia de Flynn?',
    alternativas: [
      'Executa a mesma instrução em grupos de threads (warps/wavefronts) em paralelo sobre dados distintos, mas permitindo que cada thread mantenha seus próprios registradores e controle de desvio mascarado.',
      'Impede que mais de uma thread execute qualquer operação gráfica ao mesmo tempo.',
      'Substitui completamente a memória de vídeo por leitura direta do SSD.',
      'É sinônimo exato de SISD com apenas uma unidade aritmética.',
    ],
    correta: 0,
    explicacao:
      'O SIMT oferece a eficiência de hardware do SIMD (uma unidade de controle para dezenas de pistas aritméticas) com um modelo de programação mais flexível baseado em threads independentes.',
  },
  {
    id: 'f12_q42',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na máquina histórica IAS de Von Neumann, a ULA dependia fortemente de um registrador Acumulador (AC). Como as arquiteturas RISC modernas evoluíram em relação a esse desenho?',
    alternativas: [
      'Removeram todos os registradores da CPU para acessar a RAM diretamente em cada operação.',
      'Substituíram o acumulador único por um amplo banco de registradores de propósito geral (arquitetura load-store), reduzindo drasticamente os acessos à memória.',
      'Passaram a armazenar o acumulador dentro do teclado.',
      'Limitam todas as operações aritméticas a valores de 1 bit.',
    ],
    correta: 1,
    explicacao:
      'Com 16, 32 ou mais registradores de propósito geral próximos à ULA, variáveis intermediárias permanecem no núcleo, diminuindo o tráfego no barramento de memória.',
  },
  {
    id: 'f12_q43',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual detalhe técnico marcante caracterizava a máquina IAS (Institute for Advanced Study), protótipo clássico da Arquitetura de Von Neumann?',
    alternativas: [
      'Ela já utilizava processadores multicore de 64 bits com cache L3 de 32 MB.',
      'Ela operava exclusivamente em rede sem fio Wi-Fi.',
      'Sua memória possuía 1000 palavras de 40 bits, sendo que cada palavra podia armazenar um número de 40 bits ou duas instruções de 20 bits (esquerda e direita).',
      'Ela não possuía nenhuma forma de entrada ou saída de dados.',
    ],
    correta: 2,
    explicacao:
      'O computador IAS (1946–1952) concretizou na prática os conceitos de Von Neumann, incluindo o registrador IBR (Instruction Buffer Register) para guardar a segunda instrução de 20 bits da palavra de 40 bits.',
  },
  {
    id: 'f12_q44',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre ISA (Instruction Set Architecture) e Microarquitetura no projeto de processadores derivados do modelo de Von Neumann?',
    alternativas: [
      'ISA é o sistema de resfriamento líquido e Microarquitetura é o formato do gabinete.',
      'Microarquitetura é o código-fonte do programa em Python e ISA é o compilador.',
      'Não há diferença: ambos se referem exclusivamente ao tamanho do SSD.',
      'ISA define o contrato visível ao software (instruções, registradores, modos de endereçamento), enquanto Microarquitetura define como o hardware implementa esse contrato (pipeline, caches, execução fora de ordem).',
    ],
    correta: 3,
    explicacao:
      'Processadores diferentes (como gerações distintas de x86-64 ou ARMv9) podem compartilhar a mesma ISA rodando os mesmos binários, mas possuir microarquiteturas internas completamente diferentes.',
  },
  {
    id: 'f12_q45',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o pré-carregamento por hardware (hardware prefetching) reduz o impacto do Gargalo de Von Neumann?',
    alternativas: [
      'Detectando padrões previsíveis de acesso (como leituras sequenciais em arrays) e trazendo blocos futuros da RAM para a cache antes mesmo que a CPU os solicite.',
      'Apagando dados da memória principal antes que o programa termine.',
      'Desativando a busca de instruções enquanto a ULA está ociosa.',
      'Reduzindo a largura do barramento de memória para economizar pinos.',
    ],
    correta: 0,
    explicacao:
      'Ao antecipar a busca dos próximos blocos de memória em paralelo com a execução atual, o prefetcher transforma potenciais cache misses custosos em cache hits rápidos.',
  },
  {
    id: 'f12_q46',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'De que maneira arquiteturas de memória multicanal (Dual/Quad/Octa-Channel) e memórias empilhadas HBM (High Bandwidth Memory) atacam o Gargalo de Von Neumann?',
    alternativas: [
      'Eliminando a necessidade de energia elétrica nos módulos de memória.',
      'Ampliando drasticamente a largura do barramento e o paralelismo de acesso entre o processador e a memória principal, aumentando a largura de banda disponível.',
      'Impedindo que o sistema operacional utilize memória virtual.',
      'Forçando a CPU a ler apenas 1 byte por segundo para evitar erros.',
    ],
    correta: 1,
    explicacao:
      'Enquanto caches reduzem a frequência de acessos à RAM, canais múltiplos e HBM alargam o "cano" físico entre processador e memória para alimentar núcleos famintos por dados.',
  },
  {
    id: 'f12_q47',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que a indústria de processadores migrou fortemente para arquiteturas multicore em meados dos anos 2000 em vez de continuar escalando a frequência de clock de um único núcleo?',
    alternativas: [
      'Porque os softwares deixaram de precisar de desempenho de processamento.',
      'Porque o silício parou de conduzir eletricidade acima de 3 GHz.',
      'Porque o fim do escalonamento de Dennard fez o consumo de potência dinâmica e a dissipação térmica crescerem de forma insustentável com o aumento de clock ("Power Wall").',
      'Porque a Arquitetura de Von Neumann proíbe frequências acima de 4 GHz.',
    ],
    correta: 2,
    explicacao:
      'Como a potência dinâmica cresce proporcionalmente à frequência e ao quadrado da tensão, elevar clocks de um único núcleo tornou-se termicamente inviável; replicar núcleos em clocks moderados mostrou-se muito mais eficiente.',
  },
  {
    id: 'f12_q48',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que significa o termo "Dark Silicon" (silício escuro) no projeto de processadores modernos altamente integrados?',
    alternativas: [
      'O uso de tinta preta na tampa metálica do processador para fins estéticos.',
      'Transistores defeituosos que são queimados na fábrica por descargas elétricas.',
      'Memórias flash que armazenam dados mesmo sem iluminação ambiente.',
      'A fração do chip cujos blocos precisam permanecer desligados ou em baixa frequência a cada instante devido aos limites rígidos de potência e dissipação térmica (TDP).',
    ],
    correta: 3,
    explicacao:
      'Como ainda conseguimos empacotar mais transistores do que o orçamento térmico permite alimentar simultaneamente em carga máxima, chips modernos ativam blocos especializados (GPU, NPU, mídia) sob demanda enquanto outros ficam "escuros".',
  },
  {
    id: 'f12_q49',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre paralelismo de dados (data parallelism) e paralelismo de tarefas (task parallelism) em um computador multicore?',
    alternativas: [
      'No paralelismo de dados, a mesma operação é aplicada simultaneamente a diferentes fatias de um conjunto de dados; no paralelismo de tarefas, operações distintas executam em paralelo sobre os mesmos ou diferentes dados.',
      'Paralelismo de dados só existe em discos rígidos e paralelismo de tarefas só existe em teclados.',
      'Paralelismo de tarefas exige exatamente 1 núcleo, enquanto paralelismo de dados exige 0 núcleos.',
      'Ambos significam executar um único programa de forma estritamente sequencial.',
    ],
    correta: 0,
    explicacao:
      'Aplicar um filtro de brilho em blocos diferentes de uma imagem ilustra paralelismo de dados; rodar física, áudio e renderização simultaneamente em threads distintas ilustra paralelismo de tarefas.',
  },
  {
    id: 'f12_q50',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma implementação estritamente clássica de Von Neumann (sem cache, sem pipeline e com barramento único), por que uma instrução que acessa a memória (como LOAD) não pode ser buscada no mesmo ciclo em que lê seu operando?',
    alternativas: [
      'Porque a memória RAM só aceita leituras em segundos alternados.',
      'Porque existe apenas um barramento de endereços e dados conectado à memória principal, permitindo somente uma transação de memória por ciclo.',
      'Porque o registrador PC se apaga automaticamente durante instruções LOAD.',
      'Porque a ULA desliga a memória principal sempre que uma instrução termina.',
    ],
    correta: 1,
    explicacao:
      'O barramento único é o coração do Gargalo de Von Neumann: buscar a instrução ocupa o canal de memória em um ciclo, e buscar ou gravar o dado precisa ocorrer em outro ciclo separado.',
  },
  {
    id: 'f12_q51',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o mecanismo de memória virtual com paginação expande o modelo de memória linear de Von Neumann em sistemas operacionais modernos?',
    alternativas: [
      'Eliminando fisicamente a memória RAM da placa-mãe.',
      'Obrigatoriamente gravando cada instrução da CPU em um servidor na nuvem.',
      'Oferecendo a cada processo a ilusão de um espaço de endereçamento linear privado e contínuo, traduzido dinamicamente pela MMU para páginas físicas na RAM ou em disco.',
      'Impedindo que mais de um aplicativo seja instalado no computador.',
    ],
    correta: 2,
    explicacao:
      'A memória virtual preserva a simplicidade do modelo linear de Von Neumann para cada programa, enquanto garante isolamento entre processos e melhor aproveitamento da RAM física.',
  },
  {
    id: 'f12_q52',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual vantagem arquitetural a memória unificada de alta largura de banda em SoCs modernos (como APUs e Apple Silicon) oferece em relação a sistemas tradicionais com RAM de sistema e VRAM discreta separadas?',
    alternativas: [
      'Impede que a GPU acesse qualquer textura maior que 1 MB.',
      'Elimina completamente a necessidade de caches L1 e L2 na CPU.',
      'Obriga que todos os dados sejam duplicados manualmente três vezes antes da renderização.',
      'Permite que CPU, GPU e NPU compartilhem o mesmo pool físico de memória sem precisar copiar grandes buffers repetidamente através do barramento PCIe.',
    ],
    correta: 3,
    explicacao:
      'Na arquitetura de memória unificada (UMA), passar grandes tensores ou texturas entre CPU, GPU e aceleradores reduz-se a compartilhar ponteiros, eliminando cópias custosas entre RAM e VRAM.',
  },
  {
    id: 'f12_q53',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em chips fabricados em litografias nanométricas atuais, qual fator domina o consumo energético em arquiteturas derivadas de Von Neumann?',
    alternativas: [
      'A energia gasta movimentando dados entre DRAM, caches e ULA supera em ordens de grandeza a energia gasta na própria operação aritmética.',
      'A energia consumida apenas pelo incremento do Program Counter é maior que todo o restante do computador.',
      'A operação de soma de inteiros consome 1000 vezes mais energia do que acessar a memória DRAM.',
      'O consumo energético depende exclusivamente da cor do PCB da placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'Enquanto uma operação aritmética na ULA consome frações de picojoule, buscar um dado fora do chip na DRAM pode custar centenas ou milhares de vezes mais energia — reforçando o custo moderno do Gargalo de Von Neumann.',
  },
  {
    id: 'f12_q54',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No modelo de Von Neumann, qual é a responsabilidade fundamental da Unidade de Controle (UC)?',
    alternativas: [
      'Armazenar permanentemente os arquivos do usuário quando o computador está desligado.',
      'Orquestrar o ciclo de instrução, decodificando o opcode no IR e gerando sinais de controle temporizados para coordenar registradores, ULA, memória e E/S.',
      'Executar exclusivamente cálculos trigonométricos de alta precisão.',
      'Converter corrente alternada da rede elétrica em corrente contínua de 12V.',
    ],
    correta: 1,
    explicacao:
      'A Unidade de Controle atua como o maestro do processador: sem executar os cálculos diretamente, ela dita quais caminhos de dados se abrem e qual operação a ULA ou a memória deve realizar a cada pulso de clock.',
  },
  {
    id: 'f12_q55',
    faseId: 'von-neumann',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que, mesmo quase oito décadas após sua formulação, o modelo de Von Neumann (com evoluções como Harvard Modificada, multicore e aceleradores) continua dominando a computação de uso geral?',
    alternativas: [
      'Porque existe uma lei internacional que proíbe pesquisar outras arquiteturas.',
      'Porque computadores modernos ainda usam exatamente as mesmas válvulas do EDVAC.',
      'Pela extraordinária flexibilidade do conceito de programa armazenado, aliado a um ecossistema gigantesco de software, compiladores e mitigações de hardware que mantêm seu modelo simples e eficiente.',
      'Porque a Arquitetura de Von Neumann não apresenta nenhum gargalo de memória em nenhuma carga de trabalho.',
    ],
    correta: 2,
    explicacao:
      'A simplicidade e universalidade do programa armazenado, combinadas com décadas de engenharia em caches, pipelining, paralelismo e aceleradores heterogêneos, mantiveram o paradigma altamente competitivo.',
  },
];
