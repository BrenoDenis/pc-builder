import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_04: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (20 perguntas: f04_q01 .. f04_q20)
  // =========================================================================
  {
    id: 'f04_q01',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que os processadores modernos incluem Memória Cache (L1, L2 e L3) dentro do próprio chip, mesmo quando o PC já possui bastante Memória RAM?',
    alternativas: [
      'Porque a memória RAM não consegue armazenar números binários.',
      'Porque a CPU é muito mais rápida que a DRAM; a Cache (SRAM) reduz o tempo de espera guardando os dados e instruções mais usados.',
      'Porque a memória Cache substitui a necessidade de ter SSD ou HD.',
      'Porque a memória Cache mantém os arquivos salvos após desligar a tomada.',
    ],
    correta: 1,
    explicacao:
      'A DRAM possui latência dezenas de vezes maior que a velocidade interna do núcleo. A memória Cache em SRAM fica colada à CPU, reduzindo ciclos ociosos (stalls) à espera de dados da RAM.',
  },
  {
    id: 'f04_q02',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o principal benefício técnico de operar a RAM em modo Dual Channel (por exemplo, 2x8 GB em vez de 1x16 GB)?',
    alternativas: [
      'Triplica automaticamente a frequência interna dos núcleos da CPU.',
      'Converte a memória RAM em memória não volátil.',
      'Dobra a largura efetiva do barramento entre o controlador de memória e a RAM (de 64 para 128 bits), elevando a largura de banda.',
      'Reduz pela metade o espaço ocupado pelo sistema operacional.',
    ],
    correta: 2,
    explicacao:
      'Em Dual Channel, o controlador de memória acessa dois canais independentes em paralelo, dobrando a largura de banda teórica — ganho muito perceptível em jogos, edição e GPUs integradas.',
  },
  {
    id: 'f04_q03',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Como se comparam os níveis de cache L1, L2 e L3 em um processador moderno?',
    alternativas: [
      'L1 é a maior e mais lenta; L3 é a menor e mais rápida.',
      'Todas têm exatamente a mesma capacidade e latência.',
      'L1 guarda apenas vídeos, L2 guarda áudio e L3 guarda documentos.',
      'L1 é a menor e mais rápida (dedicada a cada núcleo); L2 é intermediária; L3 é a maior, ligeiramente mais lenta e geralmente compartilhada entre núcleos.',
    ],
    correta: 3,
    explicacao:
      'A hierarquia interna equilibra velocidade e área de silício: L1 tem dezenas de KB e ~1 ns de latência, L2 tem centenas de KB a poucos MB, e L3 alcança dezenas de MB compartilhados.',
  },
  {
    id: 'f04_q04',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que ocorre durante um "Cache Hit" na execução de um programa?',
    alternativas: [
      'O dado solicitado pela CPU já se encontra na memória Cache e é entregue com latência mínima, sem precisar buscar na RAM.',
      'A memória Cache sofre superaquecimento e interrompe o processo.',
      'O dado precisa ser lido diretamente do disco rígido mecânico.',
      'O sistema operacional esvazia toda a memória principal.',
    ],
    correta: 0,
    explicacao:
      'No Cache Hit, a informação buscada está presente na cache ultrarrápida. Quanto maior a taxa de acertos (hit ratio), menos a CPU precisa esperar pela RAM.',
  },
  {
    id: 'f04_q05',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Por que a memória DRAM (usada nos módulos de RAM) precisa de ciclos periódicos de "refresh" (recarregamento)?',
    alternativas: [
      'Porque os discos magnéticos dentro do pente perdem rotação.',
      'Porque cada célula DRAM armazena 1 bit como carga elétrica em um minúsculo capacitor que se descarrega rapidamente por fuga.',
      'Porque a DRAM perde sincronismo com o cabo HDMI do monitor.',
      'Porque a DRAM precisa ser formatada a cada segundo pelo BIOS.',
    ],
    correta: 1,
    explicacao:
      'Cada célula DRAM usa 1 transistor e 1 capacitor (1T1C). Como o capacitor perde carga em poucos milissegundos, o controlador precisa ler e reescrever (recarregar) as linhas periodicamente.',
  },
  {
    id: 'f04_q06',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Diferente da DRAM, por que a memória SRAM (usada nas caches L1, L2 e L3) NÃO precisa de ciclos de refresh?',
    alternativas: [
      'Porque ela grava os dados em células flash NAND não voláteis.',
      'Porque ela usa baterias internas de lítio em cada núcleo.',
      'Porque cada bit é armazenado em um circuito biestável (flip-flop) formado normalmente por 6 transistores, que mantém o estado enquanto houver energia.',
      'Porque ela opera apenas em frequências abaixo de 1 MHz.',
    ],
    correta: 2,
    explicacao:
      'Na SRAM (Static RAM), o bit fica retido em um par de inversores realimentados (geralmente 6T), eliminando a necessidade de recarga periódica e garantindo acesso muito mais rápido que a DRAM.',
  },
  {
    id: 'f04_q07',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Se a SRAM é muito mais rápida que a DRAM, por que não fabricamos pentes de 32 GB ou 64 GB de memória RAM principal usando SRAM?',
    alternativas: [
      'Porque a SRAM não consegue armazenar instruções de programas.',
      'Porque a SRAM só funciona em placas de vídeo antigas.',
      'Porque a SRAM é incompatível com sistemas operacionais de 64 bits.',
      'Porque cada bit de SRAM exige muito mais transistores (maior área de silício, custo elevadíssimo e maior consumo estático) que a DRAM.',
    ],
    correta: 3,
    explicacao:
      'Uma célula SRAM usa cerca de 6 transistores, enquanto uma DRAM usa 1 transistor e 1 capacitor. Assim, a DRAM oferece densidade muito maior e custo por gigabyte drasticamente menor.',
  },
  {
    id: 'f04_q08',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa a sigla DDR (Double Data Rate) nas memórias DDR4 e DDR5?',
    alternativas: [
      'A memória realiza duas transferências de dados por ciclo de clock: uma na borda de subida e outra na borda de descida do sinal.',
      'A memória possui dois pentes colados permanentemente em um único módulo.',
      'A memória dobra automaticamente o tamanho do SSD instalado.',
      'A memória trabalha exclusivamente em modo de leitura.',
    ],
    correta: 0,
    explicacao:
      'A tecnologia DDR transfere dados em ambas as bordas do clock (subida e descida), dobrando a taxa de transferências (MT/s) em relação à frequência real de clock (MHz).',
  },
  {
    id: 'f04_q09',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Um módulo comercializado como "DDR4-3200" opera em qual frequência real de clock de barramento (MHz) e qual taxa efetiva de transferência (MT/s)?',
    alternativas: [
      '3200 MHz reais e 6400 MT/s.',
      '1600 MHz reais e 3200 MT/s (megatransferências por segundo).',
      '800 MHz reais e 1600 MT/s.',
      '3200 MHz reais e 1600 MT/s.',
    ],
    correta: 1,
    explicacao:
      'Como a DDR realiza 2 transferências por ciclo de clock, 3200 MT/s correspondem a um clock real de barramento de 1600 MHz (valor exibido em utilitários como o CPU-Z).',
  },
  {
    id: 'f04_q10',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que representa a especificação CAS Latency (CL), como CL16 ou CL30, em um módulo de memória RAM?',
    alternativas: [
      'A temperatura máxima em graus Celsius suportada pelo pente.',
      'A quantidade máxima de gigabytes que o módulo suporta.',
      'O número de ciclos de clock entre o controlador solicitar uma coluna de dados e o dado começar a ficar disponível nos pinos de saída.',
      'O número de canais independentes da placa-mãe.',
    ],
    correta: 2,
    explicacao:
      'CAS (Column Address Strobe) Latency mede, em ciclos de clock da memória, o atraso entre enviar o endereço da coluna e receber o primeiro dado. Em mesma frequência, menor CL implica menor latência.',
  },
  {
    id: 'f04_q11',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Para que servem os perfis XMP (Intel) e EXPO (AMD) configurados na BIOS/UEFI?',
    alternativas: [
      'Para desativar a memória cache L3 do processador.',
      'Para formatar automaticamente a partição do sistema operacional.',
      'Para transformar memória DDR4 em DDR5 via software.',
      'Para aplicar automaticamente frequência, timings e tensão pré-testados pelo fabricante acima do padrão básico JEDEC.',
    ],
    correta: 3,
    explicacao:
      'Sem ativar XMP ou EXPO, módulos de alto desempenho geralmente iniciam na velocidade conservadora JEDEC (ex.: 2133/2400 MT/s em DDR4 ou 4800 MT/s em DDR5). O perfil aplica os parâmetros nominais com um clique.',
  },
  {
    id: 'f04_q12',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função principal da memória ECC (Error-Correcting Code) amplamente usada em servidores e estações de trabalho críticas?',
    alternativas: [
      'Detectar e corrigir automaticamente erros de bit único (como inversões causadas por interferência ou raios cósmicos) sem travar o sistema.',
      'Dobrar a taxa de quadros em jogos competitivos.',
      'Comprimir arquivos de vídeo em tempo real na placa-mãe.',
      'Eliminar a necessidade de cooler no processador.',
    ],
    correta: 0,
    explicacao:
      'Módulos ECC armazenam bits extras de paridade/código de Hamming (ex.: 72 bits em vez de 64), corrigindo falhas de 1 bit em tempo real e detectando falhas de 2 bits para evitar corrupção silenciosa de dados.',
  },
  {
    id: 'f04_q13',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a memória Cache L1 dos processadores modernos costuma ser dividida em L1i (I-Cache) e L1d (D-Cache)?',
    alternativas: [
      'Para separar arquivos de imagem de arquivos de áudio.',
      'Para permitir que a CPU busque instruções e leia/grave dados simultaneamente no mesmo ciclo, evitando conflitos estruturais no pipeline.',
      'Porque a L1i fica na placa-mãe e a L1d fica no SSD.',
      'Porque instruções só podem ser armazenadas em DRAM.',
    ],
    correta: 1,
    explicacao:
      'A divisão da L1 em cache de instruções e cache de dados (arquitetura Harvard modificada) elimina o gargalo de porta única no pipeline, permitindo busca de instrução (IF) e acesso à memória (MEM) ao mesmo tempo.',
  },
  {
    id: 'f04_q14',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Quando ocorre um Cache Miss, a CPU não traz apenas 1 único byte da RAM, mas sim um bloco fixo chamado "Linha de Cache" (Cache Line), geralmente de 64 bytes. Qual princípio justifica isso?',
    alternativas: [
      'Princípio da compressão de Huffman.',
      'Princípio da fragmentação de disco.',
      'Princípio da localidade espacial: se um endereço foi acessado, endereços vizinhos provavelmente serão acessados logo em seguida.',
      'Princípio da conservação de carga elétrica.',
    ],
    correta: 2,
    explicacao:
      'Programas percorrem vetores, estruturas e instruções sequencialmente. Trazer 64 bytes de uma vez aproveita a localidade espacial e garante vários Cache Hits nos acessos imediatos seguintes.',
  },
  {
    id: 'f04_q15',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na política de escrita em cache chamada "Write-Back" (escrita posterior), quando um dado modificado na cache é finalmente gravado na memória principal (RAM)?',
    alternativas: [
      'Imediatamente em todas as instruções de escrita, dobrando o tráfego na RAM.',
      'Apenas quando o computador é reiniciado.',
      'Nunca, pois a cache descarta todas as alterações.',
      'Somente quando aquela linha de cache (marcada com Dirty Bit = 1) precisa ser substituída ou sincronizada por coerência.',
    ],
    correta: 3,
    explicacao:
      'No Write-Back, múltiplas escritas na mesma linha ocorrem apenas na cache rápida, reduzindo drasticamente o tráfego de barramento até o momento em que a linha "suja" é despejada para níveis inferiores.',
  },
  {
    id: 'f04_q16',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como funciona a política de escrita "Write-Through" (escrita direta) na memória cache?',
    alternativas: [
      'Toda alteração feita na cache é propagada imediatamente também para o nível inferior de memória, mantendo ambos sempre sincronizados.',
      'Os dados modificados são gravados apenas no SSD.',
      'As escritas são ignoradas até a cache ficar vazia.',
      'Ela só funciona em memória ROM.',
    ],
    correta: 0,
    explicacao:
      'Write-Through simplifica a consistência de dados porque a memória principal sempre reflete o valor atualizado, mas gera maior tráfego de escrita (geralmente mitigado por buffers de escrita).',
  },
  {
    id: 'f04_q17',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual inovação arquitetural diferencia os módulos DDR5 dos módulos DDR4 em relação aos canais de comunicação dentro de um único pente?',
    alternativas: [
      'Cada módulo DDR5 opera com apenas 8 bits de largura.',
      'Cada módulo DDR5 divide o barramento de 64 bits em dois subcanais independentes de 32 bits (mais bits de ECC), melhorando a eficiência de acessos simultâneos.',
      'A DDR5 eliminou a necessidade de controlador de memória na CPU.',
      'A DDR5 funciona sem alimentação elétrica própria.',
    ],
    correta: 1,
    explicacao:
      'Enquanto um pente DDR4 possui 1 canal de 64 bits, um pente DDR5 traz 2 subcanais independentes de 32 bits (40 bits com ECC), permitindo maior paralelismo e melhor aproveitamento de largura de banda.',
  },
  {
    id: 'f04_q18',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que significa dizer que a Memória RAM é uma memória "volátil"?',
    alternativas: [
      'Que ela muda de tamanho físico conforme a temperatura.',
      'Que seus dados são gravados a laser.',
      'Que ela perde todo o conteúdo armazenado assim que a alimentação elétrica é interrompida.',
      'Que ela pode ser acessada apenas uma vez por minuto.',
    ],
    correta: 2,
    explicacao:
      'Tanto a DRAM (RAM principal) quanto a SRAM (Cache) dependem de energia elétrica contínua para reter seus bits; ao desligar o sistema, os dados são perdidos.',
  },
  {
    id: 'f04_q19',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o objetivo da política de substituição LRU (Least Recently Used) quando um conjunto da memória cache está cheio e chega uma nova linha?',
    alternativas: [
      'Apagar aleatoriamente todas as linhas da cache.',
      'Manter a linha mais antiga e descartar a linha que acabou de chegar.',
      'Descartar sempre o dado com o menor valor numérico.',
      'Substituir a linha que ficou mais tempo sem ser acessada, apostando no princípio da localidade temporal.',
    ],
    correta: 3,
    explicacao:
      'Pela localidade temporal, dados usados recentemente tendem a ser reutilizados em breve. Portanto, remover o bloco menos recentemente utilizado (LRU ou aproximações como Pseudo-LRU) maximiza a taxa de acertos.',
  },
  {
    id: 'f04_q20',
    faseId: 'ram-e-cache',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em processadores com múltiplos núcleos, para que serve um protocolo de coerência de cache como o MESI (Modified, Exclusive, Shared, Invalid)?',
    alternativas: [
      'Garantir que todos os núcleos enxerguem uma visão consistente dos dados compartilhados em memória, evitando que um núcleo leia uma cópia desatualizada em sua cache local.',
      'Aumentar a voltagem dos módulos de RAM automaticamente.',
      'Converter cache L1 em memória de vídeo VRAM.',
      'Compactar os arquivos do sistema operacional na memória L3.',
    ],
    correta: 0,
    explicacao:
      'Como cada núcleo possui caches privadas (L1/L2), o protocolo MESI coordena estados de cada linha de cache para invalidar ou atualizar cópias quando outro núcleo modifica o mesmo endereço.',
  },

  // =========================================================================
  // RESERVADAS (35 perguntas: f04_q21 .. f04_q55)
  // =========================================================================
  {
    id: 'f04_q21',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que explica o princípio da "localidade temporal" na eficiência da memória cache?',
    alternativas: [
      'A tendência de os programas acessarem discos rígidos apenas à noite.',
      'A tendência de um dado ou instrução acessado recentemente voltar a ser acessado em um futuro muito próximo (como variáveis dentro de loops).',
      'A tendência de os dados ficarem espalhados em endereços aleatórios.',
      'O fato de a cache só funcionar durante a inicialização do sistema.',
    ],
    correta: 1,
    explicacao:
      'Laços de repetição, contadores e funções chamadas frequentemente reutilizam repetidamente os mesmos endereços; mantê-los na cache gera altíssimas taxas de Cache Hit.',
  },
  {
    id: 'f04_q22',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual mudança importante a DDR5 trouxe no gerenciamento de energia em comparação com a DDR4?',
    alternativas: [
      'Passou a exigir alimentação direta de 220 V da tomada.',
      'Removeu completamente os reguladores de tensão do computador.',
      'Transferiu o circuito integrado de gerenciamento de energia (PMIC) da placa-mãe para dentro do próprio módulo de memória DDR5.',
      'Eliminou a necessidade de energia para manter os capacitores carregados.',
    ],
    correta: 2,
    explicacao:
      'Integrar o PMIC diretamente no PCB do pente DDR5 melhora a granularidade e a estabilidade da entrega de energia em tensões menores (1,1 V padrão) e frequências mais altas.',
  },
  {
    id: 'f04_q23',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre o "On-Die ECC" presente em toda memória DDR5 comum e a memória ECC completa de servidores?',
    alternativas: [
      'Não há diferença: qualquer DDR5 comum oferece proteção ECC de ponta a ponta.',
      'O On-Die ECC corrige erros apenas no SSD.',
      'A memória ECC de servidor não funciona com DDR5.',
      'O On-Die ECC corrige erros internamente dentro do chip DRAM antes de enviar os dados, mas não protege contra erros durante o trajeto no barramento até a CPU.',
    ],
    correta: 3,
    explicacao:
      'O On-Die ECC foi criado para compensar a altíssima densidade dos chips DDR5, corrigindo falhas internas de células. Já a ECC completa adiciona bits extras no barramento (side-band ECC) e suporte do controlador da CPU.',
  },
  {
    id: 'f04_q24',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em uma placa-mãe com 4 slots de RAM (A1, A2, B1, B2) e apenas 2 pentes idênticos, por que o manual normalmente recomenda instalar nos slots A2 e B2 (alternados) em vez de A1 e A2?',
    alternativas: [
      'Para distribuir um módulo em cada canal independente (Canal A e Canal B), ativando o modo Dual Channel corretamente.',
      'Porque os slots A1 e B1 servem apenas para placas de vídeo.',
      'Porque instalar em slots vizinhos queima a memória instantaneamente.',
      'Porque a BIOS só reconhece metade da RAM nos slots pares.',
    ],
    correta: 0,
    explicacao:
      'Slots A1/A2 pertencem ao Canal A e B1/B2 ao Canal B. Colocar os dois pentes em A1 e A2 deixaria ambos no mesmo canal (Single Channel). Além disso, em placas daisy-chain, A2/B2 minimizam reflexões de sinal.',
  },
  {
    id: 'f04_q25',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que acontece normalmente quando você instala dois pentes de RAM DDR4 de velocidades diferentes no mesmo PC (por exemplo, um de 2666 MT/s e outro de 3200 MT/s)?',
    alternativas: [
      'As velocidades se somam, resultando em 5866 MT/s.',
      'Ambos passam a operar nivelados pela velocidade e timings mais conservadores suportados em comum (neste caso, 2666 MT/s).',
      'O pente mais rápido desliga o pente mais lento.',
      'O processador reduz sua contagem de núcleos pela metade.',
    ],
    correta: 1,
    explicacao:
      'O controlador de memória aplica uma única frequência de operação ao barramento; assim, módulos misturados tendem a trabalhar sincronizados no limite do módulo mais lento.',
  },
  {
    id: 'f04_q26',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a tecnologia 3D V-Cache (empilhamento vertical de SRAM L3 adicional sobre o chip da CPU) traz ganhos expressivos de desempenho em muitos jogos e simulações?',
    alternativas: [
      'Porque transforma a cache L3 em placa de vídeo dedicada.',
      'Porque dobra a frequência de clock da memória RAM.',
      'Porque amplia drasticamente a capacidade da L3 (ex.: de 32 MB para 96 MB), aumentando a taxa de Cache Hits e reduzindo acessos lentos à RAM.',
      'Porque elimina a necessidade de sistema operacional.',
    ],
    correta: 2,
    explicacao:
      'Muitos jogos possuem conjuntos de dados ativos (working sets) que excedem 32 MB mas cabem em 96 MB. Manter esses dados na L3 empilhada em 3D reduz drasticamente as idas à DRAM, elevando os FPS mínimos e médios.',
  },
  {
    id: 'f04_q27',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao comparar a latência real absoluta (em nanossegundos) entre DDR4-3200 CL16 e DDR5-6000 CL30, qual afirmação está correta?',
    alternativas: [
      'DDR5-6000 CL30 tem quase o dobro da latência real em nanossegundos da DDR4-3200 CL16.',
      'DDR4-3200 CL16 tem latência real de 16 nanossegundos exatos.',
      'Não é possível calcular a latência em nanossegundos a partir do CL e da taxa em MT/s.',
      'Ambas têm a mesma latência real de primeira palavra (10 ns), pois CL é medido em ciclos e os ciclos da DDR5-6000 são muito mais curtos.',
    ],
    correta: 3,
    explicacao:
      'A fórmula é (CL × 2000) / MT/s. Para DDR4-3200 CL16: (16 × 2000) / 3200 = 10 ns. Para DDR5-6000 CL30: (30 × 2000) / 6000 = 10 ns. Um número CL maior em frequências maiores não significa necessariamente maior latência em tempo real.',
  },
  {
    id: 'f04_q28',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No mapeamento direto (Direct-Mapped Cache), cada bloco da memória principal pode ocupar quantas posições possíveis dentro da cache?',
    alternativas: [
      'Exatamente uma única posição fixa, determinada pelo índice do endereço (módulo do número de linhas).',
      'Qualquer posição livre da cache inteira.',
      'Exatamente 8 posições diferentes.',
      'Nenhuma, pois mapeamento direto não armazena dados.',
    ],
    correta: 0,
    explicacao:
      'O mapeamento direto é rápido e barato em hardware (exige apenas 1 comparador de tag), mas sofre com "misses de conflito" quando dois endereços muito usados mapeiam para a mesma linha.',
  },
  {
    id: 'f04_q29',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a maioria das caches L1, L2 e L3 modernas usa mapeamento "Associativo por Conjunto" (Set-Associative, como 8-way ou 16-way) em vez de totalmente associativo?',
    alternativas: [
      'Porque o mapeamento totalmente associativo não funciona com números binários.',
      'Porque oferece um equilíbrio ideal: reduz drasticamente os conflitos do mapeamento direto sem o alto custo de energia e comparadores paralelos de uma cache totalmente associativa.',
      'Porque o mapeamento associativo por conjunto dispensa o uso de tags.',
      'Porque ele elimina completamente todos os tipos de Cache Miss.',
    ],
    correta: 1,
    explicacao:
      'Em uma cache totalmente associativa grande, comparar a tag contra milhares de linhas simultaneamente seria inviável em área e energia. Dividir em conjuntos de 8 ou 16 vias entrega quase a mesma taxa de acerto com baixo custo.',
  },
  {
    id: 'f04_q30',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quando a CPU consulta a memória cache, o endereço de memória é dividido em três campos. Quais são eles?',
    alternativas: [
      'Header, Payload e Checksum.',
      'Setor, Trilha e Cilindro.',
      'Tag (etiqueta), Índice (Index / Conjunto) e Deslocamento (Block Offset).',
      'Opcode, Registrador e Imediato.',
    ],
    correta: 2,
    explicacao:
      'O Índice seleciona em qual conjunto procurar, a Tag confirma se o bloco armazenado corresponde ao endereço desejado (Hit ou Miss), e o Offset seleciona o byte específico dentro da linha de 64 bytes.',
  },
  {
    id: 'f04_q31',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para que serve o "Valid Bit" (bit de validade) associado a cada linha dentro da memória cache?',
    alternativas: [
      'Indicar se o dado foi criptografado pelo antivírus.',
      'Indicar se o módulo de RAM é DDR4 ou DDR5.',
      'Definir se a linha pertence ao sistema operacional ou ao usuário.',
      'Indicar se aquela entrada da cache contém um dado válido carregado da memória ou apenas lixo inicial (por exemplo, logo após ligar o PC).',
    ],
    correta: 3,
    explicacao:
      'Ao iniciar a CPU ou invalidar a cache, os bits de tag contêm valores aleatórios. O Valid Bit = 0 garante que nenhuma consulta dê um "falso Cache Hit" antes que um bloco legítimo seja carregado.',
  },
  {
    id: 'f04_q32',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quais são os "3 Cs" clássicos que categorizam as causas de um Cache Miss?',
    alternativas: [
      'Compulsório (primeiro acesso / cold miss), Capacidade (cache pequena demais para o conjunto de dados) e Conflito (colisão no mesmo conjunto).',
      'Clock, Corrente e Calor.',
      'Cabo, Conector e Controlador.',
      'Compilação, Criptografia e Compactação.',
    ],
    correta: 0,
    explicacao:
      'Essa classificação orienta o projeto de hardware e software: misses compulsórios são inevitáveis no 1º acesso (mitigados por prefetch), de capacidade exigem cache maior, e de conflito diminuem com maior associatividade.',
  },
  {
    id: 'f04_q33',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que é o fenômeno de "False Sharing" (compartilhamento falso) em programas multithread?',
    alternativas: [
      'Quando dois programas usam a mesma senha de rede.',
      'Quando dois núcleos modificam variáveis independentes que, por azar, residem na mesma linha de cache (64 bytes), causando invalidações constantes entre as caches.',
      'Quando o usuário instala apenas um pente de memória RAM.',
      'Quando a cache L3 é compartilhada com o disco rígido.',
    ],
    correta: 1,
    explicacao:
      'Como a coerência (MESI) opera na granularidade de linhas de 64 bytes, escritas de núcleos distintos em variáveis vizinhas fazem a linha "ping-pongar" entre caches, derrubando o desempenho.',
  },
  {
    id: 'f04_q34',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a diferença prática entre módulos de RAM no formato DIMM e no formato SO-DIMM?',
    alternativas: [
      'DIMM é usado apenas em celulares e SO-DIMM apenas em servidores.',
      'SO-DIMM é o dobro do tamanho físico de um DIMM.',
      'SO-DIMM (Small Outline DIMM) é uma versão fisicamente mais compacta destinada a notebooks e mini-PCs, enquanto DIMM é o padrão maior de desktops.',
      'DIMM é memória volátil e SO-DIMM é memória não volátil.',
    ],
    correta: 2,
    explicacao:
      'O formato SO-DIMM reduz aproximadamente pela metade o comprimento do módulo para caber em chassis compactos de notebooks e sistemas SFF, mantendo a mesma lógica elétrica da geração DDR correspondente.',
  },
  {
    id: 'f04_q35',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que um pente de memória DDR4 não pode ser encaixado fisicamente em um slot DDR5 da placa-mãe?',
    alternativas: [
      'Porque a DDR5 não possui contatos metálicos dourados.',
      'Porque a DDR5 tem formato circular.',
      'Porque a placa-mãe bloqueia o encaixe por software.',
      'Porque a posição do entalhe (chanfro mecânico) nos contatos é diferente entre as gerações DDR, impedindo encaixe incorreto e danos elétricos.',
    ],
    correta: 3,
    explicacao:
      'Cada geração DDR (DDR2, DDR3, DDR4, DDR5) posiciona o entalhe físico em um ponto distinto do conector de 288 pinos (ou 240 em gerações antigas) justamente como trava mecânica de segurança.',
  },
  {
    id: 'f04_q36',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que faz o Hardware Prefetcher integrado aos núcleos de um processador moderno?',
    alternativas: [
      'Detecta padrões previsíveis de acesso à memória (como varredura sequencial de um vetor) e busca antecipadamente as próximas linhas de cache antes mesmo da CPU solicitá-las.',
      'Desliga a memória RAM quando o computador está em jogos.',
      'Aumenta a voltagem dos pentes de memória durante downloads.',
      'Apaga automaticamente arquivos temporários do sistema operacional.',
    ],
    correta: 0,
    explicacao:
      'O prefetcher esconde a latência da DRAM trazendo dados prováveis para L2/L1 de forma especulativa, transformando potenciais Cache Misses compulsórios em Cache Hits.',
  },
  {
    id: 'f04_q37',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Onde fica localizado o controlador de memória (IMC — Integrated Memory Controller) nos computadores modernos?',
    alternativas: [
      'Dentro da fonte de alimentação.',
      'Integrado diretamente dentro do próprio processador (CPU), reduzindo drasticamente a latência de acesso à RAM.',
      'Dentro do monitor de vídeo.',
      'Dentro do SSD NVMe.',
    ],
    correta: 1,
    explicacao:
      'Antigamente o controlador de memória ficava no chip Northbridge da placa-mãe. Integrá-lo ao próprio die da CPU eliminou saltos extras de barramento, baixando a latência e elevando a largura de banda.',
  },
  {
    id: 'f04_q38',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a principal vantagem e a principal desvantagem das memórias LPDDR5/LPDDR5X soldadas diretamente na placa-mãe de notebooks ultrafinos?',
    alternativas: [
      'Vantagem: upgrade fácil; Desvantagem: consumo altíssimo de bateria.',
      'Vantagem: funciona sem energia; Desvantagem: só roda Linux.',
      'Vantagem: menor consumo elétrico, trilhas mais curtas e frequências muito altas; Desvantagem: impossibilidade de expansão/troca pelo usuário.',
      'Vantagem: substitui o SSD; Desvantagem: não suporta Dual Channel.',
    ],
    correta: 2,
    explicacao:
      'LPDDR (Low-Power DDR) otimiza eficiência energética e integridade de sinal com chips soldados próximos ao SoC, mas impede upgrades futuros de capacidade.',
  },
  {
    id: 'f04_q39',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa uma plataforma de servidor ou workstation suportar "Quad Channel" ou "Octa Channel" de memória RAM?',
    alternativas: [
      'Que o computador só liga com 4 monitores conectados.',
      'Que cada módulo de RAM tem 4 GB de capacidade máxima.',
      'Que a placa-mãe possui 4 portas USB de alta velocidade.',
      'Que o controlador de memória da CPU comunica-se simultaneamente por 4 ou 8 canais independentes, multiplicando a largura de banda disponível para cargas pesadas.',
    ],
    correta: 3,
    explicacao:
      'Processadores de servidores (como EPYC e Xeon) com dezenas de núcleos precisam alimentar todos os cores simultaneamente; múltiplos canais de memória (4, 8 ou até 12) evitam que a RAM vire gargalo.',
  },
  {
    id: 'f04_q40',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre uma hierarquia de cache "inclusiva" e uma cache "exclusiva"?',
    alternativas: [
      'Na inclusiva, os dados presentes na L1/L2 também possuem cópia garantida na L3; na exclusiva, os dados em L1/L2 não são duplicados na L3, maximizando a capacidade efetiva total.',
      'Na exclusiva, apenas um programa pode usar a memória RAM por vez.',
      'Na inclusiva, a cache armazena arquivos do SSD permanentemente.',
      'Não existe diferença técnica entre os dois modelos.',
    ],
    correta: 0,
    explicacao:
      'Caches inclusivas simplificam a verificação de coerência entre núcleos (basta consultar a L3), enquanto caches exclusivas evitam duplicação de dados entre L2 e L3 para aproveitar melhor cada megabyte de SRAM.',
  },
  {
    id: 'f04_q41',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa um módulo de memória RAM ser "Dual Rank" (2R) em vez de "Single Rank" (1R)?',
    alternativas: [
      'Que o módulo funciona em duas placas-mãe ao mesmo tempo.',
      'Que o módulo organiza seus chips em dois conjuntos independentes de 64 bits (ranks) compartilhando o mesmo barramento, permitindo intercalação (rank interleaving) para ocultar parte da latência.',
      'Que o módulo tem obrigatoriamente o dobro da frequência em MT/s.',
      'Que o módulo só funciona em modo Single Channel.',
    ],
    correta: 1,
    explicacao:
      'Com dois ranks por canal, enquanto um rank executa comandos de ativação/pré-carga, o controlador pode transferir dados do outro rank, gerando ganhos reais de desempenho em várias cargas de trabalho.',
  },
  {
    id: 'f04_q42',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como funciona o "Flex Mode" (modo assimétrico) quando você instala dois módulos de capacidades diferentes em canais distintos (ex.: 8 GB no Canal A e 4 GB no Canal B)?',
    alternativas: [
      'O sistema descarta os 4 GB extras e reconhece apenas 8 GB no total.',
      'Todo o conjunto de 12 GB opera em Quad Channel.',
      'Os primeiros 8 GB (4 GB de cada canal) operam em Dual Channel, enquanto os 4 GB restantes do módulo maior operam em Single Channel.',
      'O computador não consegue inicializar o sistema operacional.',
    ],
    correta: 2,
    explicacao:
      'O Flex Mode aproveita a porção simétrica em Dual Channel (neste exemplo, 4 GB + 4 GB = 8 GB) e mantém o excedente acessível em Single Channel, evitando perder toda a vantagem de dois canais.',
  },
  {
    id: 'f04_q43',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual ordem de grandeza representa corretamente a progressão típica de latência de acesso em um PC moderno (do mais rápido para o mais lento)?',
    alternativas: [
      'RAM (~1 ns) < L3 (~5 ns) < L2 (~20 ns) < L1 (~80 ns).',
      'L1 (~100 ns) < L2 (~50 ns) < L3 (~10 ns) < RAM (~1 ns).',
      'L1, L2, L3 e RAM possuem todas exatamente 10 ns de latência.',
      'L1 (~1 ns) < L2 (~3–5 ns) < L3 (~10–15 ns) < RAM DRAM (~60–90 ns).',
    ],
    correta: 3,
    explicacao:
      'Cada nível adicional na hierarquia aumenta a capacidade em troca de maior latência: acessar a RAM pode custar de 60 a 100 vezes mais tempo que um acerto na cache L1.',
  },
  {
    id: 'f04_q44',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como a arquitetura de Memória Unificada (Unified Memory), usada em SoCs como Apple Silicon e consoles modernos, difere de um PC tradicional com GPU dedicada?',
    alternativas: [
      'CPU e GPU compartilham diretamente o mesmo pool físico de memória de alta largura de banda, eliminando a necessidade de copiar dados repetidamente entre RAM e VRAM.',
      'Ela substitui a RAM por memória cache L1 de 1 TB.',
      'Ela impede que a GPU acesse qualquer dado na memória.',
      'Ela utiliza exclusivamente discos rígidos mecânicos como RAM.',
    ],
    correta: 0,
    explicacao:
      'Na memória unificada, um buffer criado pela CPU pode ser lido diretamente pela GPU sem transferências via barramento PCIe, reduzindo latência e duplicação de memória.',
  },
  {
    id: 'f04_q45',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Nos timings de uma memória DRAM (por exemplo, 16-18-18-38), o que indica o segundo parâmetro, chamado tRCD (RAS to CAS Delay)?',
    alternativas: [
      'O tempo que o computador leva para desligar.',
      'O número mínimo de ciclos entre ativar uma linha (Row) na matriz DRAM e poder enviar o comando de leitura/escrita da coluna (Column).',
      'A capacidade em gigabytes de cada chip soldado no pente.',
      'A velocidade máxima das ventoinhas do gabinete.',
    ],
    correta: 1,
    explicacao:
      'A DRAM é organizada em linhas e colunas. Primeiro o controlador abre a linha (RAS) e aguarda tRCD ciclos até poder selecionar a coluna desejada (CAS).',
  },
  {
    id: 'f04_q46',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que representa a configuração "Command Rate" (1T vs 2T) nos ajustes de memória RAM?',
    alternativas: [
      'A quantidade de núcleos que podem acessar a memória.',
      'O limite máximo de temperatura da memória em graus.',
      'O número de ciclos de clock (1 ou 2) que o controlador aguarda entre selecionar o chip de memória e emitir o primeiro comando de endereço.',
      'A velocidade de gravação de arquivos no SSD.',
    ],
    correta: 2,
    explicacao:
      'Command Rate 1T oferece menor latência por emitir comandos em 1 ciclo, enquanto 2T concede margem extra de tempo para estabilidade elétrica, útil com 4 módulos instalados ou frequências muito elevadas.',
  },
  {
    id: 'f04_q47',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para que servem os módulos de memória Registered / Buffered (RDIMM) utilizados em servidores corporativos?',
    alternativas: [
      'Para adicionar iluminação RGB sincronizada aos racks.',
      'Para funcionar sem placa-mãe.',
      'Para transformar memória DRAM em cache L1.',
      'Incluem um registrador (buffer) entre o controlador de memória e os chips DRAM, reduzindo a carga elétrica no barramento e permitindo grandes capacidades (centenas de GB ou TB) com estabilidade.',
    ],
    correta: 3,
    explicacao:
      'Sem o buffer de endereço/controle dos RDIMMs, conectar dezenas de chips DRAM sobrecarregaria eletricamente o controlador da CPU. O registrador isola essa carga ao custo mínimo de ~1 ciclo de latência.',
  },
  {
    id: 'f04_q48',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ao percorrer uma matriz 2D armazenada em memória linha por linha (row-major, como em C/C++), por que iterar pelas linhas externamente e pelas colunas internamente costuma ser muito mais rápido do que o inverso?',
    alternativas: [
      'Porque acessa elementos contíguos na memória, aproveitando totalmente cada linha de cache de 64 bytes (localidade espacial) e o hardware prefetcher.',
      'Porque a ULA não consegue somar índices de linhas.',
      'Porque o compilador desativa a memória RAM nesse caso.',
      'Porque acessar colunas primeiro consome mais espaço no SSD.',
    ],
    correta: 0,
    explicacao:
      'Percorrer elementos consecutivos na memória faz com que uma única linha de cache traga vários elementos úteis de uma vez; pular de linha em linha com grandes saltos (stride) provoca Cache Miss quase a cada iteração.',
  },
  {
    id: 'f04_q49',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que é uma "Victim Cache" (cache de vítimas) em projetos de microarquitetura?',
    alternativas: [
      'Uma área de quarentena do antivírus.',
      'Uma pequena cache totalmente associativa que guarda temporariamente linhas recém-expulsas da L1, reduzindo drasticamente misses de conflito.',
      'Um pente de RAM com defeito isolado pela BIOS.',
      'Uma memória usada apenas quando falta energia elétrica.',
    ],
    correta: 1,
    explicacao:
      'Quando uma linha útil é expulsa por conflito em uma cache de baixa associatividade, ela vai para a Victim Cache; se a CPU precisar dela logo em seguida, recupera-a rapidamente sem ir à L2 ou RAM.',
  },
  {
    id: 'f04_q50',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o papel do "AMAT" (Average Memory Access Time — Tempo Médio de Acesso à Memória) ao avaliar o desempenho de uma cache?',
    alternativas: [
      'Medir o tamanho físico do dissipador de calor da RAM.',
      'Calcular a capacidade máxima em terabytes de um SSD.',
      'Combinar o tempo de acerto (Hit Time) com a taxa de falha multiplicada pela penalidade de falha (Miss Rate × Miss Penalty), refletindo o custo real médio de cada acesso.',
      'Indicar apenas a frequência de boost da placa de vídeo.',
    ],
    correta: 2,
    explicacao:
      'AMAT = Hit Time + (Miss Rate × Miss Penalty). Essa métrica mostra por que até pequenas reduções na taxa de Cache Miss geram grandes ganhos de desempenho global, já que a penalidade de ir à RAM é enorme.',
  },
  {
    id: 'f04_q51',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que alguns módulos de memória RAM de alto desempenho utilizam dissipadores metálicos (heatspreaders) sobre os chips?',
    alternativas: [
      'Para dobrar a capacidade de armazenamento do módulo.',
      'Para substituir a pasta térmica do processador.',
      'Para impedir que o sistema operacional leia a memória.',
      'Para ajudar a espalhar e dissipar o calor gerado pelos chips DRAM e pelo PMIC (em DDR5) sob frequências e tensões elevadas, mantendo estabilidade.',
    ],
    correta: 3,
    explicacao:
      'Temperaturas excessivas aceleram a fuga elétrica dos capacitores da DRAM (exigindo refresh mais rigoroso e causando erros/instabilidade em overclock). Dissipadores auxiliam na troca térmica com o fluxo de ar do gabinete.',
  },
  {
    id: 'f04_q52',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No protocolo de coerência de cache MESI, o que significa o estado "M" (Modified) de uma linha de cache?',
    alternativas: [
      'A linha existe apenas naquela cache, foi modificada pelo núcleo e está diferente (suja) em relação à memória principal.',
      'A linha está inválida e não pode ser lida.',
      'A linha é compartilhada em modo somente leitura por todos os núcleos.',
      'A linha foi movida para o armazenamento secundário.',
    ],
    correta: 0,
    explicacao:
      'No estado Modified (M), o núcleo tem exclusividade sobre a linha e alterou seu conteúdo; antes que outro núcleo possa lê-la ou que ela seja removida, o valor atualizado precisa ser fornecido ou gravado na memória.',
  },
  {
    id: 'f04_q53',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Ainda no protocolo MESI, qual é a diferença entre o estado "E" (Exclusive) e o estado "S" (Shared)?',
    alternativas: [
      'Em E o dado está corrompido; em S o dado está saudável.',
      'Em E apenas aquela cache possui uma cópia limpa do dado (podendo alterá-lo sem avisar outros núcleos); em S outros núcleos também podem ter cópias limpas e uma escrita exigirá invalidá-las.',
      'Em S o dado já foi modificado; em E o dado nunca pode ser escrito.',
      'Ambos representam linhas vazias na memória cache.',
    ],
    correta: 1,
    explicacao:
      'Distinguir Exclusive de Shared evita tráfego desnecessário de barramento: se um núcleo já tem exclusividade (E) sobre uma linha limpa, pode promovê-la silenciosamente para Modified (M) ao escrever.',
  },
  {
    id: 'f04_q54',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Se um aplicativo exige mais memória do que a RAM física disponível no computador, o que o sistema operacional faz para evitar fechar tudo imediatamente?',
    alternativas: [
      'Aumenta fisicamente a memória cache L1.',
      'Desliga metade dos núcleos da CPU.',
      'Transfere páginas de memória menos usadas para um arquivo de paginação/swap no SSD ou HD, causando forte queda de desempenho pela latência do armazenamento.',
      'Converte a memória ROM da placa-mãe em RAM extra.',
    ],
    correta: 2,
    explicacao:
      'O mecanismo de memória virtual usa o disco (swap/pagefile) como extensão emergencial da RAM. Como até um SSD NVMe é ordens de grandeza mais lento que a DRAM, o excesso de paginação (thrashing) deixa o PC muito lento.',
  },
  {
    id: 'f04_q55',
    faseId: 'ram-e-cache',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que a taxa de acerto (Hit Ratio) típica da memória Cache L1 em aplicações reais costuma ultrapassar 90% a 95%, mesmo tendo apenas dezenas de kilobytes?',
    alternativas: [
      'Porque os programas modernos ocupam no máximo 32 KB no total.',
      'Porque a memória RAM é desativada após o boot.',
      'Porque a L1 armazena apenas o ponteiro do mouse.',
      'Porque a combinação de localidade temporal e localidade espacial concentra a imensa maioria dos acessos de um programa em pequenas regiões ativas de código e dados.',
    ],
    correta: 3,
    explicacao:
      'Na prática, programas passam cerca de 90% do tempo executando cerca de 10% do código (loops e estruturas quentes). Essa forte localidade torna caches pequenas extraordinariamente eficientes.',
  },
];
