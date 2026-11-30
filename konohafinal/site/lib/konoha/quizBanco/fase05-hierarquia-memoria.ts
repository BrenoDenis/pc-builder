import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_05: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (f05_q01 .. f05_q20)
  // =========================================================================
  {
    id: 'f05_q01',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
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
    id: 'f05_q02',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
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
      'Memórias ultrarrápidas (como SRAM de 6 transistores por bit usada na Cache) são muito mais caras e menos densas para fabricar do que a DRAM (1 transistor + 1 capacitor por bit) ou a memória Flash NAND dos SSDs.',
  },
  {
    id: 'f05_q03',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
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
    id: 'f05_q04',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre quando o sistema operacional utiliza Memória Virtual (arquivo de paginação/swap no SSD) ao esgotar a RAM física disponível?',
    alternativas: [
      'O desempenho aumenta porque o SSD é mais rápido que a memória Cache L1.',
      'O processador passa a operar sem a Unidade de Controle.',
      'Páginas pouco usadas da RAM são movidas para o armazenamento secundário, permitindo abrir mais programas, porém com aumento expressivo na latência ao acessá-las.',
      'A memória RAM dobra sua capacidade física permanentemente.',
    ],
    correta: 2,
    explicacao:
      'A memória virtual amplia o espaço de endereçamento usando o SSD/HD como extensão da RAM, mas acessar páginas no disco (page fault) é ordens de grandeza mais lento que acessar a DRAM.',
  },
  {
    id: 'f05_q05',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que os computadores não são construídos utilizando apenas memória do tipo dos registradores ou Cache L1 para todo o armazenamento?',
    alternativas: [
      'Porque registradores não conseguem armazenar números binários.',
      'Porque essas memórias só funcionam com sistemas operacionais de 16 bits.',
      'Porque o barramento PCIe impede o uso de memórias rápidas.',
      'Porque o custo por gigabyte, o consumo de energia e a área de silício necessários tornariam inviável ter grandes capacidades.',
    ],
    correta: 3,
    explicacao:
      'Existe um compromisso (trade-off) físico e econômico entre velocidade, capacidade e custo: memórias muito rápidas são caras e ocupam muito espaço no chip, por isso a hierarquia combina pequenos níveis rápidos com grandes níveis mais lentos.',
  },
  {
    id: 'f05_q06',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quais níveis da hierarquia de memória são tipicamente VOLÁTEIS, perdendo seu conteúdo assim que a alimentação elétrica é cortada?',
    alternativas: [
      'Registradores, Cache (L1/L2/L3) e Memória RAM (DRAM).',
      'SSD NVMe, SSD SATA e Disco Rígido (HDD).',
      'Fita magnética, Blu-ray e memória Flash NAND.',
      'Apenas o Disco Rígido e a memória ROM do BIOS.',
    ],
    correta: 0,
    explicacao:
      'Registradores, caches SRAM e memória principal DRAM precisam de energia elétrica contínua para manter seus estados lógicos; já SSDs, HDs e fitas magnéticas são memórias não voláteis.',
  },
  {
    id: 'f05_q07',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Um programa percorre todos os elementos de um vetor sequencialmente, do índice 0 até o índice 999. Qual aspecto do Princípio da Localidade é mais fortemente explorado nesse padrão de acesso?',
    alternativas: [
      'Localidade Volátil',
      'Localidade Espacial',
      'Localidade Magnética',
      'Localidade Aleatória',
    ],
    correta: 1,
    explicacao:
      'A localidade espacial afirma que, ao acessar um endereço de memória, há alta probabilidade de acessar endereços fisicamente vizinhos logo em seguida — exatamente o que ocorre ao percorrer um vetor contíguo.',
  },
  {
    id: 'f05_q08',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Uma variável contadora `i` é incrementada e lida mil vezes dentro de um laço `for`. Qual princípio explica por que mantê-la nos registradores ou na Cache L1 acelera muito a execução?',
    alternativas: [
      'Localidade Espacial',
      'Fragmentação de Disco',
      'Localidade Temporal',
      'Paginação Reversa',
    ],
    correta: 2,
    explicacao:
      'A localidade temporal indica que um dado acessado recentemente tem grande chance de ser acessado novamente em um curto intervalo de tempo, como variáveis de controle em laços de repetição.',
  },
  {
    id: 'f05_q09',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual componente de hardware, normalmente integrado à CPU, é responsável por traduzir endereços virtuais gerados pelos programas em endereços físicos da memória RAM?',
    alternativas: [
      'ALU (Unidade Lógica e Aritmética)',
      'Chipset Southbridge',
      'Controladora SATA',
      'MMU (Memory Management Unit)',
    ],
    correta: 3,
    explicacao:
      'A MMU (Unidade de Gerenciamento de Memória) realiza a tradução de endereços virtuais para físicos em tempo de execução e verifica permissões de leitura, escrita e execução das páginas.',
  },
  {
    id: 'f05_q10',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função principal da TLB (Translation Lookaside Buffer) dentro da hierarquia de memória virtual?',
    alternativas: [
      'Atuar como um cache ultrarrápido de traduções recentes de endereços virtuais para endereços físicos, evitando consultar a tabela de páginas na RAM a cada acesso.',
      'Armazenar arquivos temporários do navegador no SSD.',
      'Substituir completamente a memória RAM em notebooks finos.',
      'Comprimir dados antes de gravá-los em fitas magnéticas.',
    ],
    correta: 0,
    explicacao:
      'Sem a TLB, cada acesso à memória exigiria uma ou mais leituras extras na tabela de páginas localizada na RAM. A TLB guarda os mapeamentos mais usados diretamente na CPU para acelerar a tradução.',
  },
  {
    id: 'f05_q11',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa ocorrer um "Page Fault" (falta de página) durante a execução de um processo?',
    alternativas: [
      'A memória RAM sofreu um curto-circuito físico irreparável.',
      'O processo tentou acessar uma página virtual que não está mapeada na RAM física naquele instante, exigindo intervenção do sistema operacional.',
      'O monitor falhou ao renderizar uma página da web.',
      'A CPU encontrou uma instrução de soma inválida.',
    ],
    correta: 1,
    explicacao:
      'Um page fault é uma exceção normal no gerenciamento de memória virtual: o hardware avisa o sistema operacional para carregar a página ausente do disco (ou alocá-la) na RAM e atualizar a tabela de páginas.',
  },
  {
    id: 'f05_q12',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em sistemas com pouca memória RAM executando muitos processos pesados simultaneamente, o computador pode entrar em "Thrashing" (hiperpaginação). O que caracteriza esse fenômeno?',
    alternativas: [
      'A CPU passa a rodar acima da frequência turbo máxima por horas.',
      'Os dados da Cache L1 são gravados permanentemente na placa-mãe.',
      'O sistema gasta quase todo o seu tempo trocando páginas entre a RAM e o disco (swap), fazendo o desempenho despencar drasticamente.',
      'O SSD desativa o acesso de leitura para economizar bateria.',
    ],
    correta: 2,
    explicacao:
      'No thrashing, o conjunto de trabalho ativo (working set) excede a RAM disponível. O sistema fica preso em um ciclo contínuo de page faults, movendo páginas de um lado para o outro sem progredir na execução útil.',
  },
  {
    id: 'f05_q13',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Comparando um SSD NVMe (PCIe) com um SSD SATA III na hierarquia de armazenamento, qual é a principal vantagem do SSD NVMe?',
    alternativas: [
      'O SSD NVMe utiliza discos giratórios de 7200 RPM mais silenciosos.',
      'O SSD NVMe é uma memória volátil como a DRAM.',
      'O SSD NVMe não utiliza memória Flash NAND.',
      'O SSD NVMe conecta-se diretamente a linhas PCIe com protocolo paralelo de baixíssima latência, oferecendo largura de banda muito superior ao limite de ~600 MB/s do SATA III.',
    ],
    correta: 3,
    explicacao:
      'O protocolo NVMe foi projetado especificamente para memória Flash sobre PCIe, eliminando o gargalo da interface SATA III e suportando dezenas de milhares de filas de comandos simultâneas.',
  },
  {
    id: 'f05_q14',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal causa da alta latência (ordem de milissegundos) de um Disco Rígido mecânico (HDD) em comparação com um SSD?',
    alternativas: [
      'A necessidade de movimentar fisicamente o braço atuador (seek time) e esperar o prato magnético girar até o setor desejado (latência rotacional).',
      'O fato de o HDD armazenar apenas texto puro e não arquivos binários.',
      'A ausência de cache interno em qualquer modelo de HDD.',
      'A obrigação de passar todos os dados pela placa de vídeo antes de chegar à RAM.',
    ],
    correta: 0,
    explicacao:
      'Enquanto o SSD acessa células eletrônicas diretamente em microssegundos, o HDD depende de peças mecânicas em movimento, resultando em tempos de acesso típicos entre 5 ms e 15 ms.',
  },
  {
    id: 'f05_q15',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na tecnologia de memória Flash NAND usada em SSDs, qual sigla identifica células que armazenam APENAS 1 bit por célula, oferecendo maior velocidade e durabilidade, porém maior custo?',
    alternativas: [
      'QLC (Quad-Level Cell)',
      'SLC (Single-Level Cell)',
      'TLC (Triple-Level Cell)',
      'MLC (Multi-Level Cell)',
    ],
    correta: 1,
    explicacao:
      'A NAND SLC armazena 1 bit por célula (apenas 2 níveis de tensão), o que exige menor precisão de leitura/escrita, proporciona menor latência e suporta muito mais ciclos de apagamento/gravação que MLC, TLC ou QLC.',
  },
  {
    id: 'f05_q16',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que é a técnica de "Prefetching" (busca antecipada) implementada em processadores modernos?',
    alternativas: [
      'Apagar automaticamente arquivos antigos da pasta de downloads.',
      'Reduzir o clock da RAM quando a CPU está ociosa.',
      'Prever quais dados ou instruções serão necessários em breve e trazê-los antecipadamente da RAM para a Cache antes que a CPU os solicite.',
      'Desativar a memória virtual durante a inicialização do sistema.',
    ],
    correta: 2,
    explicacao:
      'O prefetcher analisa padrões de acesso (como leituras sequenciais em vetores) e carrega blocos vizinhos na cache antecipadamente, ocultando a latência da RAM e aumentando a taxa de acertos (hit rate).',
  },
  {
    id: 'f05_q17',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na fórmula do Tempo Médio de Acesso à Memória — AMAT = Tempo de Hit + (Taxa de Miss × Penalidade de Miss) — se uma cache tem Tempo de Hit de 2 ns, Taxa de Miss de 10% (0,10) e Penalidade de Miss de 40 ns, qual é o AMAT?',
    alternativas: [
      '42 ns',
      '4 ns',
      '20 ns',
      '6 ns',
    ],
    correta: 3,
    explicacao:
      'Aplicando a fórmula: AMAT = 2 ns + (0,10 × 40 ns) = 2 ns + 4 ns = 6 ns. Mesmo com a RAM levando 40 ns, a alta taxa de acertos na cache mantém o tempo médio próximo do nível mais rápido.',
  },
  {
    id: 'f05_q18',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Na hierarquia de armazenamento corporativo, qual é o papel típico das fitas magnéticas (como padrão LTO) e do armazenamento frio em nuvem?',
    alternativas: [
      'Arquivamento de longo prazo e backups de altíssima capacidade com custo por terabyte muito baixo, aceitando tempos de recuperação mais longos.',
      'Substituir a Cache L2 de servidores de banco de dados em tempo real.',
      'Executar diretamente o kernel do sistema operacional com latência de nanossegundos.',
      'Armazenar exclusivamente os registradores da GPU.',
    ],
    correta: 0,
    explicacao:
      'Fitas magnéticas e armazenamento frio ocupam a base da pirâmide (armazenamento terciário/offline): são lentos para acesso aleatório, mas imbatíveis em custo por terabyte e retenção de dados por décadas.',
  },
  {
    id: 'f05_q19',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual diferença fundamental distingue a Cache L1 da Cache L3 na maioria dos processadores multicore modernos?',
    alternativas: [
      'A Cache L1 fica instalada em slots na placa-mãe, enquanto a L3 fica dentro do SSD.',
      'A Cache L1 é menor, mais rápida e privada de cada núcleo, enquanto a Cache L3 é maior, um pouco mais lenta e geralmente compartilhada entre os núcleos.',
      'A Cache L3 é mais rápida que os registradores internos da CPU.',
      'A Cache L1 armazena apenas arquivos de vídeo e a L3 apenas áudio.',
    ],
    correta: 1,
    explicacao:
      'Cada núcleo possui sua própria Cache L1 (frequentemente dividida em L1i para instruções e L1d para dados) para latência mínima; já a Cache L3 (LLC) tem dezenas de megabytes compartilhados para facilitar a comunicação entre núcleos e reduzir idas à RAM.',
  },
  {
    id: 'f05_q20',
    faseId: 'hierarquia-memoria',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No mecanismo de paginação de memória virtual, qual é a relação correta entre "página" (page) e "quadro" (frame)?',
    alternativas: [
      'Página é um setor de 512 bytes no HDD e quadro é uma imagem exibida no monitor.',
      'Página é sempre 10 vezes maior que um quadro.',
      'Página é um bloco de tamanho fixo no espaço de endereçamento virtual, enquanto quadro (frame) é um bloco do mesmo tamanho na memória RAM física.',
      'Quadros existem apenas em sistemas sem memória virtual.',
    ],
    correta: 2,
    explicacao:
      'A memória virtual é dividida em páginas de tamanho fixo (comumente 4 KiB) e a memória física em quadros (frames) de tamanho idêntico; a tabela de páginas mapeia em qual quadro físico cada página virtual reside.',
  },

  // =========================================================================
  // RESERVADAS (f05_q21 .. f05_q55)
  // =========================================================================
  {
    id: 'f05_q21',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Entre os níveis de memória abaixo, qual apresenta normalmente a MENOR latência de acesso (medida em menos de 1 nanossegundo)?',
    alternativas: [
      'Memória RAM DDR5',
      'Cache L3',
      'SSD NVMe Gen4',
      'Registradores da CPU',
    ],
    correta: 3,
    explicacao:
      'Os registradores estão integrados diretamente ao caminho de dados da CPU e são acessados no mesmo ciclo de clock (fração de nanossegundo em CPUs de alguns GHz).',
  },
  {
    id: 'f05_q22',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O termo "Memory Wall" (Muro da Memória) na arquitetura de computadores refere-se a qual desafio histórico?',
    alternativas: [
      'O ritmo de aumento de velocidade das CPUs cresceu muito mais rápido do que a redução de latência da memória DRAM, tornando o acesso à RAM um gargalo crítico.',
      'A impossibilidade física de instalar mais de 4 GB de RAM em computadores modernos.',
      'Uma barreira metálica que protege os pentes de memória contra poeira.',
      'A proibição de usar memória cache em processadores móveis.',
    ],
    correta: 0,
    explicacao:
      'Como as CPUs ficaram ordens de grandeza mais rápidas enquanto a latência da DRAM melhorou lentamente, a hierarquia de caches (L1/L2/L3) tornou-se essencial para evitar que a CPU fique ociosa esperando dados da RAM.',
  },
  {
    id: 'f05_q23',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Comparando células NAND Flash TLC (3 bits/célula) e QLC (4 bits/célula) usadas em SSDs comerciais, qual afirmação é verdadeira?',
    alternativas: [
      'A QLC possui maior durabilidade de escrita (TBW) e menor latência que a TLC.',
      'A QLC permite maior densidade de armazenamento e menor custo por GB, mas tende a ter menor resistência a ciclos de escrita e menor velocidade sustentada que a TLC.',
      'A TLC armazena 16 bits por célula e a QLC armazena 2 bits por célula.',
      'Ambas são memórias voláteis que perdem dados ao reiniciar o PC.',
    ],
    correta: 1,
    explicacao:
      'A QLC precisa distinguir 16 níveis de carga elétrica por célula (contra 8 na TLC), o que reduz o custo por gigabyte, mas torna as gravações mais lentas e reduz a tolerância ao desgaste elétrico.',
  },
  {
    id: 'f05_q24',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que muitos SSDs TLC e QLC modernos utilizam uma região chamada "Cache SLC dinâmico"?',
    alternativas: [
      'Para converter o SSD em memória RAM DDR4 durante jogos.',
      'Para armazenar exclusivamente o sistema operacional Linux.',
      'Para gravar rajadas iniciais de dados operando temporariamente a 1 bit por célula (muito mais rápido) e depois reorganizá-los em TLC/QLC em segundo plano.',
      'Para aumentar a rotação dos pratos internos do SSD.',
    ],
    correta: 2,
    explicacao:
      'O cache SLC grava rapidamente apenas 1 bit por célula em áreas livres do SSD, oferecendo alto desempenho em transferências curtas; quando esse buffer enche em gravações longas, a velocidade cai para a taxa nativa da NAND TLC/QLC.',
  },
  {
    id: 'f05_q25',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em uma linguagem como C, matrizes bidimensionais são armazenadas na memória em ordem de linhas (row-major). Por que percorrer uma matriz grande linha por linha é geralmente mais rápido do que coluna por coluna?',
    alternativas: [
      'Porque o compilador ignora loops que usam colunas.',
      'Porque números em colunas ocupam o dobro de bits na RAM.',
      'Porque a memória virtual bloqueia o acesso a colunas.',
      'Porque o acesso linha por linha aproveita melhor a localidade espacial, carregando elementos consecutivos na mesma linha de cache.',
    ],
    correta: 3,
    explicacao:
      'Ao ler linha por linha, os elementos adjacentes estão contíguos na memória e já vêm juntos na linha de cache (tipicamente 64 bytes). Pular de coluna em coluna causa múltiplos cache misses.',
  },
  {
    id: 'f05_q26',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre um "Minor Page Fault" (falta de página menor) e um "Major Page Fault" (falta de página maior)?',
    alternativas: [
      'No minor page fault, a página já está na RAM (precisando apenas atualizar a tabela de páginas), enquanto no major page fault é necessário ler a página do armazenamento secundário (SSD/HD).',
      'O minor page fault ocorre apenas na Cache L1 e o major na Cache L2.',
      'O major page fault sempre causa tela azul imediata no sistema operacional.',
      'Não existe diferença técnica; são apenas nomes de fabricantes diferentes.',
    ],
    correta: 0,
    explicacao:
      'Um major page fault envolve operação de E/S em disco, sendo milhares de vezes mais lento que um minor page fault, que resolve o mapeamento apenas em memória principal.',
  },
  {
    id: 'f05_q27',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Além de permitir executar programas maiores que a RAM física, qual outro benefício essencial a Memória Virtual proporciona aos sistemas operacionais modernos?',
    alternativas: [
      'Elimina a necessidade de qualquer fonte de alimentação elétrica.',
      'Isolamento e proteção de memória: cada processo enxerga seu próprio espaço de endereços virtuais e não pode corromper dados de outro processo sem permissão.',
      'Permite que a CPU execute instruções diretamente na fita magnética.',
      'Dobra automaticamente a largura do barramento de memória.',
    ],
    correta: 1,
    explicacao:
      'Com tabelas de páginas individuais por processo e bits de permissão (leitura, escrita, execução), a MMU impede que um programa defeituoso ou malicioso acesse diretamente a memória de outros processos ou do kernel.',
  },
  {
    id: 'f05_q28',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o tamanho mais comum de uma linha de cache (cache line) — a unidade básica de transferência entre a RAM e a memória Cache — em processadores x86-64 modernos?',
    alternativas: [
      '1 bit',
      '4 bytes',
      '64 bytes',
      '64 megabytes',
    ],
    correta: 2,
    explicacao:
      'Processadores modernos transferem blocos de 64 bytes entre RAM e cache. Assim, quando um único inteiro de 4 bytes é requisitado, os 60 bytes vizinhos também são trazidos, explorando a localidade espacial.',
  },
  {
    id: 'f05_q29',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual ordem de grandeza representa melhor a latência típica de acesso à memória principal (DRAM) em um computador desktop moderno?',
    alternativas: [
      'Cerca de 0,3 nanossegundos',
      'Cerca de 10 milissegundos',
      'Cerca de 5 segundos',
      'Cerca de 50 a 100 nanossegundos',
    ],
    correta: 3,
    explicacao:
      'Enquanto registradores levam menos de 1 ns e a Cache L1 cerca de 1 ns, a memória RAM DRAM apresenta latência típica na faixa de 50 a 100 ns — centenas de ciclos de clock da CPU.',
  },
  {
    id: 'f05_q30',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa "Page Cache" (cache de páginas) gerenciado pelo sistema operacional na memória RAM?',
    alternativas: [
      'O uso de porções livres da RAM para manter cópias de arquivos recém-lidos do SSD/HD, acelerando leituras futuras sem precisar ir novamente ao disco.',
      'Uma área reservada no monitor para pré-carregar frames de jogos.',
      'Um defeito que impede o sistema de liberar memória ao fechar programas.',
      'A memória ROM onde fica gravado o firmware UEFI.',
    ],
    correta: 0,
    explicacao:
      'Sistemas operacionais aproveitam a RAM ociosa como cache de disco (page cache). Se um programa precisar de RAM, o sistema libera esse cache instantaneamente; enquanto isso, acessos repetidos a arquivos ficam muito mais rápidos.',
  },
  {
    id: 'f05_q31',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual tecnologia de memória utiliza um transistor e um capacitor por bit, exigindo recargas periódicas (refresh) para não perder os dados armazenados?',
    alternativas: [
      'SRAM (Static RAM)',
      'DRAM (Dynamic RAM)',
      'Memória Flash NAND',
      'Disco Magnético (HDD)',
    ],
    correta: 1,
    explicacao:
      'Na DRAM, o capacitor perde carga naturalmente em milissegundos, exigindo ciclos contínuos de refresh. Por usar apenas 1 transistor e 1 capacitor por bit, ela é muito mais densa e barata que a SRAM, sendo ideal para a memória principal.',
  },
  {
    id: 'f05_q32',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que a SRAM (Static RAM) é escolhida para construir as memórias Cache L1, L2 e L3 em vez da DRAM?',
    alternativas: [
      'Porque a SRAM é não volátil e guarda arquivos mesmo com o PC desligado.',
      'Porque a SRAM é mais barata por gigabyte do que a DRAM.',
      'Porque a SRAM não precisa de ciclos de refresh e possui tempo de acesso muito menor, acompanhando a alta frequência da CPU.',
      'Porque a SRAM tem capacidade típica de vários terabytes por chip.',
    ],
    correta: 2,
    explicacao:
      'A célula SRAM (geralmente 6 transistores) mantém o bit de forma estável enquanto houver energia e responde em poucos ciclos de clock, sendo ideal para caches próximas ao núcleo de processamento.',
  },
  {
    id: 'f05_q33',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao substituir uma página na RAM durante um page fault, o algoritmo LRU (Least Recently Used) escolhe remover qual página?',
    alternativas: [
      'A página que foi carregada há menos de 1 nanossegundo.',
      'A página com o maior número de bits iguais a 1.',
      'A página que pertence ao núcleo do sistema operacional.',
      'A página que ficou mais tempo sem ser acessada recentemente.',
    ],
    correta: 3,
    explicacao:
      'Baseado na localidade temporal, o algoritmo LRU assume que uma página não utilizada há muito tempo tem menor probabilidade de ser necessária no futuro imediato.',
  },
  {
    id: 'f05_q34',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que é a técnica de "Wear Leveling" (nivelamento de desgaste) presente nos controladores de SSDs?',
    alternativas: [
      'Um mecanismo que distribui as gravações uniformemente entre todos os blocos da memória Flash NAND para evitar que algumas células se desgastem prematuramente.',
      'Um modo de overclock que aumenta a frequência da Cache L3.',
      'Um procedimento que desfragmenta discos rígidos mecânicos.',
      'Uma forma de aumentar a tensão da memória RAM para reduzir latência.',
    ],
    correta: 0,
    explicacao:
      'Como cada bloco de memória Flash NAND suporta um número finito de ciclos de programação/apagamento (P/E), o wear leveling evita gravar repetidamente sempre nos mesmos blocos físicos, prolongando a vida útil do SSD.',
  },
  {
    id: 'f05_q35',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a utilidade do comando TRIM enviado pelo sistema operacional para um SSD?',
    alternativas: [
      'Aumentar a rotação do motor do disco rígido.',
      'Informar ao controlador do SSD quais blocos de dados não estão mais em uso (foram excluídos), permitindo que a coleta de lixo (garbage collection) os limpe antecipadamente.',
      'Limpar a tabela de páginas da MMU a cada segundo.',
      'Converter partições NTFS em memória Cache L2.',
    ],
    correta: 1,
    explicacao:
      'Na Flash NAND não é possível sobrescrever diretamente um bloco ocupado sem apagá-lo antes. O TRIM avisa o SSD sobre blocos livres, mantendo o desempenho de escrita estável e reduzindo a amplificação de escrita.',
  },
  {
    id: 'f05_q36',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Se a taxa de acertos (hit rate) de uma memória Cache L1 aumenta de 90% para 98%, mantendo iguais o tempo de hit e a penalidade de miss, o que acontece com o AMAT (Tempo Médio de Acesso à Memória)?',
    alternativas: [
      'O AMAT aumenta drasticamente porque há menos idas à RAM.',
      'O AMAT permanece exatamente igual.',
      'O AMAT diminui de forma significativa, pois a taxa de misses cai de 10% para 2% (redução de 5 vezes nas penalidades).',
      'O AMAT passa a ser negativo.',
    ],
    correta: 2,
    explicacao:
      'Como AMAT = Tempo de Hit + (Taxa de Miss × Penalidade de Miss), reduzir a taxa de miss de 0,10 para 0,02 corta em 80% o tempo perdido esperando níveis inferiores da hierarquia.',
  },
  {
    id: 'f05_q37',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que ocorre em um "TLB Miss" (falta na TLB) durante o acesso à memória?',
    alternativas: [
      'O programa é encerrado imediatamente por erro fatal.',
      'O SSD é formatado automaticamente.',
      'O processador ignora a instrução e pula para a próxima.',
      'O hardware ou o sistema operacional consulta a tabela de páginas na memória principal (page table walk) para encontrar a tradução e carregá-la na TLB.',
    ],
    correta: 3,
    explicacao:
      'Um TLB miss não significa necessariamente que a página não está na RAM; significa apenas que o mapeamento não estava no cache da TLB e precisa ser buscado na tabela de páginas, adicionando ciclos extras ao acesso.',
  },
  {
    id: 'f05_q38',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o uso de "Huge Pages" (páginas grandes, como 2 MiB ou 1 GiB em vez de 4 KiB) pode melhorar o desempenho de bancos de dados e máquinas virtuais?',
    alternativas: [
      'Porque cada entrada da TLB passa a cobrir uma região muito maior de memória, reduzindo a taxa de TLB misses.',
      'Porque páginas grandes são armazenadas dentro dos cabos HDMI.',
      'Porque páginas grandes eliminam a necessidade de memória Cache L1.',
      'Porque páginas grandes transformam HDDs em SSDs NVMe.',
    ],
    correta: 0,
    explicacao:
      'Como a TLB possui um número limitado de entradas, aumentar o tamanho de cada página amplia drasticamente o alcance de memória mapeado diretamente pela TLB (TLB reach), diminuindo consultas à tabela de páginas.',
  },
  {
    id: 'f05_q39',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Na classificação tradicional dos níveis de armazenamento, qual dispositivo representa a "memória primária" (ou principal) de um computador?',
    alternativas: [
      'O pen drive USB conectado na porta frontal.',
      'A memória RAM diretamente endereçável pela CPU.',
      'O disco rígido externo usado para backup semanal.',
      'O cartão SD de uma câmera fotográfica.',
    ],
    correta: 1,
    explicacao:
      'A memória primária (RAM) é acessada diretamente pelo processador por meio do controlador de memória, guardando programas e dados em execução ativa.',
  },
  {
    id: 'f05_q40',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que um computador com 4 GB de RAM que precisa rodar aplicações exigindo 10 GB de memória fica muito mais lento do que um computador com 16 GB de RAM rodando as mesmas aplicações?',
    alternativas: [
      'Porque sistemas com 4 GB de RAM desativam todos os registradores da CPU.',
      'Porque a memória RAM de 16 GB roda obrigatoriamente na mesma velocidade dos registradores.',
      'Porque o sistema com 4 GB depende intensamente de paginação/swap no armazenamento secundário, que tem latência muito maior que a RAM.',
      'Porque computadores com 4 GB não possuem memória Cache L1.',
    ],
    correta: 2,
    explicacao:
      'Quando o conjunto de dados ativos não cabe na RAM, o sistema operacional transfere páginas continuamente para o arquivo de swap no SSD/HD, degradando drasticamente a fluidez.',
  },
  {
    id: 'f05_q41',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa dizer que uma Cache L3 adota uma política "inclusiva" em relação às caches L1 e L2?',
    alternativas: [
      'Que a Cache L3 só armazena dados que não existem na memória RAM.',
      'Que a Cache L3 aceita apenas instruções de ponto flutuante.',
      'Que a Cache L3 compartilha espaço físico com o arquivo de swap do SSD.',
      'Que todos os dados presentes nas caches L1 e L2 também possuem uma cópia armazenada na Cache L3.',
    ],
    correta: 3,
    explicacao:
      'Em uma hierarquia inclusiva, a cache de nível superior é subconjunto da cache de nível inferior (L3 contém cópia do que está em L1/L2), o que simplifica a verificação de coerência entre núcleos.',
  },
  {
    id: 'f05_q42',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma hierarquia de cache "exclusiva", qual é a principal vantagem em termos de capacidade efetiva?',
    alternativas: [
      'Os dados não ficam duplicados entre os níveis de cache, de modo que a capacidade total útil equivale à soma dos tamanhos das caches.',
      'Os dados ficam duplicados em todos os níveis simultaneamente.',
      'A memória RAM deixa de ser necessária no computador.',
      'A latência da Cache L3 torna-se menor que a dos registradores.',
    ],
    correta: 0,
    explicacao:
      'Em caches exclusivas, um bloco presente na L1 não é duplicado na L2/L3; ele só vai para o nível inferior quando é despejado (evicted) do nível superior, maximizando o espaço total aproveitável.',
  },
  {
    id: 'f05_q43',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que a Cache L1 da maioria das CPUs modernas é dividida em L1i (instruções) e L1d (dados), seguindo a arquitetura Harvard modificada?',
    alternativas: [
      'Porque instruções são armazenadas em decimal e dados em binário.',
      'Para permitir que a CPU busque a próxima instrução e leia/escreva dados simultaneamente no mesmo ciclo de clock, sem conflito estrutural.',
      'Porque a L1i fica no SSD e a L1d fica na placa de vídeo.',
      'Para reduzir o número de registradores disponíveis para o programador.',
    ],
    correta: 1,
    explicacao:
      'Separar L1i e L1d elimina disputas de acesso no pipeline: o estágio de busca de instrução (IF) acessa a L1i ao mesmo tempo em que o estágio de memória (MEM) acessa a L1d.',
  },
  {
    id: 'f05_q44',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença principal entre a política de escrita "Write-Through" e "Write-Back" entre níveis da hierarquia de memória?',
    alternativas: [
      'Write-Through apaga a memória RAM e Write-Back apaga o SSD.',
      'Write-Through só funciona em HDDs e Write-Back só funciona em fitas magnéticas.',
      'Em Write-Through, toda escrita na cache é imediatamente replicada ao nível inferior; em Write-Back, a atualização no nível inferior ocorre apenas quando o bloco modificado é substituído.',
      'Em Write-Back, nenhum dado modificado jamais é salvo na memória RAM.',
    ],
    correta: 2,
    explicacao:
      'Write-Back reduz drasticamente o tráfego de escrita para a RAM usando um "dirty bit" para marcar blocos alterados, escrevendo-os de volta apenas na remoção; Write-Through mantém consistência imediata ao custo de mais escritas.',
  },
  {
    id: 'f05_q45',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Ao desligar um computador corretamente, por que os documentos salvos no SSD permanecem intactos enquanto as abas abertas apenas na RAM desaparecem?',
    alternativas: [
      'Porque o SSD possui uma bateria interna de lítio que dura 10 anos.',
      'Porque a memória RAM é apagada pelo antivírus ao desligar.',
      'Porque o SSD armazena apenas texto e a RAM armazena apenas imagens.',
      'Porque o SSD usa memória Flash NAND não volátil (que retém carga elétrica sem alimentação), enquanto a RAM é volátil.',
    ],
    correta: 3,
    explicacao:
      'Células NAND Flash aprisionam elétrons em portas flutuantes ou armadilhas de carga que persistem sem energia elétrica; já a DRAM depende de alimentação contínua e refresh constante.',
  },
  {
    id: 'f05_q46',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um sistema com memória virtual, o que acontece se um programa tentar escrever em uma página marcada na tabela de páginas como "somente leitura" (read-only)?',
    alternativas: [
      'A MMU detecta a violação de permissão e gera uma exceção/falha de proteção (como Segmentation Fault), impedindo a escrita.',
      'A página é automaticamente convertida em espaço de swap no SSD.',
      'O processador ignora a permissão e sobrescreve o código do sistema operacional.',
      'A Cache L1 é limpa e o dado é gravado na placa de som.',
    ],
    correta: 0,
    explicacao:
      'Cada entrada da tabela de páginas contém bits de controle e proteção. A MMU verifica essas permissões em hardware a cada acesso, garantindo segurança e estabilidade.',
  },
  {
    id: 'f05_q47',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Considere um servidor com dois níveis de cache: L1 (hit = 1 ns, miss rate = 5%) e L2 (hit = 10 ns, miss rate global restante = 20% dos misses de L1, com penalidade de RAM = 80 ns). Qual efeito a introdução da L2 tem sobre o AMAT?',
    alternativas: [
      'A L2 piora o AMAT porque adiciona um nível extra sem filtrar misses.',
      'A L2 filtra 80% das faltas da L1 a um custo de 10 ns, evitando a penalidade de 80 ns da RAM na maioria das vezes e reduzindo muito o AMAT.',
      'A L2 faz com que a penalidade da RAM caia para 0 ns.',
      'A L2 só melhora o desempenho se a L1 tiver taxa de acerto de 0%.',
    ],
    correta: 1,
    explicacao:
      'Sem L2, cada miss de L1 custaria 80 ns (AMAT = 1 + 0,05×80 = 5 ns). Com L2, a penalidade efetiva da L1 cai para 10 + 0,20×80 = 26 ns, reduzindo o AMAT para 1 + 0,05×26 = 2,3 ns.',
  },
  {
    id: 'f05_q48',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual característica explica por que listas encadeadas (linked lists) espalhadas aleatoriamente pela RAM costumam ser mais lentas de percorrer do que vetores (arrays) contíguos?',
    alternativas: [
      'Listas encadeadas não podem ser compiladas em processadores de 64 bits.',
      'Vetores são sempre armazenados na memória ROM.',
      'Os nós de uma lista encadeada ficam em endereços dispersos, reduzindo a localidade espacial e dificultando o prefetching da cache.',
      'Listas encadeadas consomem toda a energia da fonte de alimentação.',
    ],
    correta: 2,
    explicacao:
      'Como cada nó aponta para um endereço arbitrário na memória, o processador sofre mais cache misses e o prefetcher de hardware não consegue prever facilmente o próximo endereço.',
  },
  {
    id: 'f05_q49',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que é a "Cache DRAM" presente em muitos modelos de SSDs intermediários e avançados?',
    alternativas: [
      'Um pente de memória que substitui a memória RAM principal do computador.',
      'Um chip de fita magnética soldado no SSD.',
      'Uma área do SSD dedicada exclusivamente a guardar senhas do BIOS.',
      'Uma pequena memória DRAM integrada ao próprio SSD para armazenar a tabela de mapeamento lógico-físico (FTL), acelerando acessos aleatórios e reduzindo desgaste.',
    ],
    correta: 3,
    explicacao:
      'O controlador do SSD precisa consultar constantemente a tabela FTL (Flash Translation Layer) para localizar dados na NAND. Manter essa tabela em uma DRAM dedicada torna leituras e escritas aleatórias muito mais rápidas.',
  },
  {
    id: 'f05_q50',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em SSDs NVMe sem DRAM dedicada (DRAM-less), qual recurso moderno permite usar uma pequena porção da memória RAM do computador para armazenar a tabela de mapeamento do SSD?',
    alternativas: [
      'HMB (Host Memory Buffer)',
      'Hyper-Threading',
      'BIOS Shadowing',
      'Overclocking de Barramento',
    ],
    correta: 0,
    explicacao:
      'O recurso HMB (Host Memory Buffer), parte da especificação NVMe, permite que o SSD aloque alguns megabytes da RAM principal via PCIe para acelerar o acesso à tabela FTL.',
  },
  {
    id: 'f05_q51',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em qual nível da hierarquia de memória normalmente encontramos capacidades na casa de dezenas de megabytes (como 32 MB ou 64 MB) integrados no próprio encapsulamento da CPU?',
    alternativas: [
      'Registradores de propósito geral',
      'Cache L3 (Last Level Cache)',
      'Disco Rígido SATA',
      'Fita magnética LTO',
    ],
    correta: 1,
    explicacao:
      'Enquanto registradores somam poucos kilobytes e L1/L2 ficam na faixa de kilobytes a poucos megabytes por núcleo, a Cache L3 moderna possui tipicamente entre 16 MB e mais de 100 MB (como em CPUs com empilhamento 3D).',
  },
  {
    id: 'f05_q52',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual dos três tipos clássicos de faltas de cache ("3 Cs") ocorre quando um bloco de dados é acessado pela primeiríssima vez e nunca esteve antes na cache?',
    alternativas: [
      'Falta de Conflito (Conflict Miss)',
      'Falta de Capacidade (Capacity Miss)',
      'Falta Compulsória (Compulsory / Cold Miss)',
      'Falta de Volatilidade (Volatile Miss)',
    ],
    correta: 2,
    explicacao:
      'As faltas compulsórias (ou cold misses) são inevitáveis no primeiro acesso a um bloco, mesmo em uma cache infinita; podem ser mitigadas com blocos maiores e prefetching.',
  },
  {
    id: 'f05_q53',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quando um programa trabalha com um conjunto de dados maior do que o tamanho total da memória cache, causando despejo de blocos que ainda serão reutilizados, ocorre qual tipo de cache miss?',
    alternativas: [
      'Falta Compulsória (Compulsory Miss)',
      'Falta de Paridade (Parity Miss)',
      'Falta de Energia (Power Miss)',
      'Falta de Capacidade (Capacity Miss)',
    ],
    correta: 3,
    explicacao:
      'Faltas de capacidade acontecem quando o tamanho total da cache é insuficiente para conter todos os blocos ativos simultaneamente durante a execução do algoritmo.',
  },
  {
    id: 'f05_q54',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Ao comparar memória ROM/Flash do firmware UEFI com a memória RAM principal, qual diferença é essencial durante a inicialização (boot) do computador?',
    alternativas: [
      'O firmware UEFI precisa residir em memória não volátil para que a CPU tenha instruções válidas assim que é ligada, antes de o sistema operacional ser carregado na RAM.',
      'A memória RAM já vem de fábrica com o sistema operacional gravado permanentemente.',
      'A memória ROM é mais rápida que os registradores internos da CPU.',
      'O computador inicia carregando primeiro a fita magnética e depois o firmware UEFI.',
    ],
    correta: 0,
    explicacao:
      'Como a RAM acorda vazia ao ligar o computador, o processador busca as primeiras instruções no chip de memória Flash não volátil da placa-mãe (BIOS/UEFI), que inicializa o hardware e carrega o sistema operacional para a RAM.',
  },
  {
    id: 'f05_q55',
    faseId: 'hierarquia-memoria',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o uso de múltiplos canais de memória RAM (Dual-Channel ou Quad-Channel) complementa a hierarquia de memória, mesmo não alterando a capacidade da Cache L1?',
    alternativas: [
      'Porque transforma a memória RAM em memória não volátil.',
      'Porque aumenta a largura de banda agregada entre a RAM e a CPU, reduzindo o tempo necessário para preencher linhas de cache após misses e alimentando melhor núcleos e GPUs integradas.',
      'Porque elimina completamente a ocorrência de page faults.',
      'Porque substitui a MMU e a TLB em processadores modernos.',
    ],
    correta: 1,
    explicacao:
      'Múltiplos canais permitem transferir dados em paralelo entre o controlador de memória e os módulos DRAM, aumentando a taxa de transferência (GB/s) e aliviando o gargalo quando ocorrem faltas na cache L3.',
  },
];
