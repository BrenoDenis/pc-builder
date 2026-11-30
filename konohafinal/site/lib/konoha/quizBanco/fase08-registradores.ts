import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_08: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (20 perguntas: f08_q01 .. f08_q20)
  // =========================================================================
  {
    id: 'f08_q01',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função principal do registrador especial PC (Program Counter, chamado de RIP em x86-64)?',
    alternativas: [
      'Armazenar o resultado final de todas as operações de ponto flutuante da ULA.',
      'Controlar a frequência de clock entregue às memórias DDR instaladas na placa-mãe.',
      'Guardar o endereço de memória da próxima instrução a ser buscada e executada pela CPU.',
      'Contar o número total de processos ativos no agendador do sistema operacional.',
    ],
    correta: 2,
    explicacao:
      'O Program Counter (PC/EIP/RIP) mantém sempre o endereço da próxima instrução no fluxo de execução. A cada busca (fetch), ele é incrementado sequencialmente ou atualizado por instruções de salto, chamada ou retorno.',
  },
  {
    id: 'f08_q02',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que os registradores ocupam o topo absoluto da hierarquia de memória de um computador?',
    alternativas: [
      'Porque possuem capacidade de dezenas de gigabytes e custo mínimo por bit.',
      'Porque ficam integrados ao próprio núcleo da CPU, oferecendo latência de acesso na ordem de um ciclo de clock.',
      'Porque são gravados em memória não volátil, mantendo os dados mesmo após desligar a energia.',
      'Porque se comunicam com a ULA através do barramento PCI Express de alta largura.',
    ],
    correta: 1,
    explicacao:
      'Construídos com flip-flops ou células SRAM ultrarrápidas diretamente dentro do núcleo do processador, os registradores fornecem operandos à ULA sem o atraso de caches ou da RAM principal.',
  },
  {
    id: 'f08_q03',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual registrador armazena temporariamente a instrução recém-buscada da memória enquanto a Unidade de Controle decodifica seu opcode e seus operandos?',
    alternativas: [
      'IR (Instruction Register — Registrador de Instrução)',
      'MAR (Memory Address Register — Registrador de Endereço de Memória)',
      'SP (Stack Pointer — Ponteiro de Pilha)',
      'ACC (Acumulador)',
    ],
    correta: 0,
    explicacao:
      'Após a etapa de busca (fetch), os bits da instrução lida são carregados no Instruction Register (IR), onde permanecem estáveis durante toda a decodificação e geração dos sinais de controle.',
  },
  {
    id: 'f08_q04',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Durante uma operação de leitura na memória principal, quais são os papéis respectivos do MAR (Memory Address Register) e do MDR/MBR (Memory Data/Buffer Register)?',
    alternativas: [
      'O MAR recebe o dado lido da RAM e o MDR envia o endereço para o barramento.',
      'O MAR decodifica instruções SIMD e o MDR armazena flags de interrupção.',
      'Ambos armazenam exclusivamente endereços de retorno de sub-rotinas.',
      'O MAR mantém o endereço de memória a ser acessado e o MDR recebe temporariamente o dado transferido pelo barramento de dados.',
    ],
    correta: 3,
    explicacao:
      'O MAR (Registrador de Endereço de Memória) alimenta o barramento de endereços com a posição desejada, enquanto o MDR/MBR (Registrador de Dados/Buffer de Memória) atua como porta de entrada/saída para os dados lidos ou escritos na RAM.',
  },
  {
    id: 'f08_q05',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel do registrador SP (Stack Pointer — RSP em x86-64) durante chamadas de função e operações PUSH/POP?',
    alternativas: [
      'Apontar para a instrução anterior executada pela ULA.',
      'Manter o endereço do topo atual da pilha (stack) na memória, ajustando-se automaticamente ao empilhar ou desempilhar dados.',
      'Armazenar a tabela de páginas de memória virtual do processo.',
      'Guardar o identificador numérico do núcleo físico que executa a thread.',
    ],
    correta: 1,
    explicacao:
      'O Stack Pointer acompanha o topo da pilha de execução. Em arquiteturas como x86-64, onde a pilha cresce para endereços menores, `PUSH` decrementa o RSP e grava o dado, enquanto `POP` lê o dado e incrementa o RSP.',
  },
  {
    id: 'f08_q06',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do registrador de Flags / Status (como EFLAGS/RFLAGS em x86 ou CPSR/NZCV em ARM)?',
    alternativas: [
      'Conter exclusivamente endereços de vetores gráficos 3D.',
      'Guardar a lista de dispositivos USB conectados ao chipset.',
      'Substituir a memória cache L1 quando esta fica cheia.',
      'Armazenar bits de estado gerados por operações da ULA (como Zero, Carry, Sign e Overflow) e bits de controle da CPU.',
    ],
    correta: 3,
    explicacao:
      'O registrador de status reúne bits individuais (flags) que indicam características do último resultado aritmético/lógico — essenciais para desvios condicionais — além de flags de controle como habilitação de interrupções.',
  },
  {
    id: 'f08_q07',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Se a ULA executa uma subtração entre dois registradores que contêm o mesmo valor (por exemplo, `SUB EAX, EBX` com EAX = EBX = 42), qual flag será ativada (colocada em 1) no registrador de status?',
    alternativas: [
      'Overflow Flag (OF)',
      'Carry Flag (CF)',
      'Zero Flag (ZF)',
      'Sign Flag (SF)',
    ],
    correta: 2,
    explicacao:
      'Como 42 − 42 = 0, o resultado da operação é zero, ativando a Zero Flag (ZF = 1). Instruções como `JE`/`JZ` (Jump if Equal / Jump if Zero) testam justamente essa flag.',
  },
  {
    id: 'f08_q08',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Para que serve o registrador BP / RBP (Base Pointer ou Frame Pointer) dentro de um stack frame de função?',
    alternativas: [
      'Fornecer uma referência fixa dentro do quadro da função para acessar parâmetros e variáveis locais mesmo quando o Stack Pointer (RSP) varia.',
      'Substituir o Program Counter durante laços de repetição `for`.',
      'Armazenar a frequência base de operação do processador.',
      'Controlar o acesso direto à memória (DMA) da placa de rede.',
    ],
    correta: 0,
    explicacao:
      'Enquanto o RSP muda a cada `PUSH` ou alocação dinâmica na pilha, o RBP (Frame Pointer) permanece fixo na base do stack frame atual, simplificando o endereçamento de variáveis locais e o rastreamento de pilha (stack trace) em depuradores.',
  },
  {
    id: 'f08_q09',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura x86-64, como os nomes `RAX`, `EAX`, `AX` e `AL` se relacionam entre si?',
    alternativas: [
      'Referem-se a diferentes larguras (64, 32, 16 e 8 bits menos significativos) do mesmo registrador acumulador.',
      'São quatro registradores físicos completamente independentes e isolados.',
      'São registradores exclusivos para cálculos vetoriais de ponto flutuante.',
      'Correspondem aos quatro níveis de privilégio (rings 0 a 3) da CPU.',
    ],
    correta: 0,
    explicacao:
      'Por compatibilidade histórica desde o 8086 até o x86-64, `AL` são os 8 bits inferiores, `AX` os 16 bits inferiores, `EAX` os 32 bits inferiores e `RAX` o registrador completo de 64 bits.',
  },
  {
    id: 'f08_q10',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em arquiteturas clássicas baseadas em Acumulador (ACC), qual característica define o funcionamento desse registrador?',
    alternativas: [
      'Ele só pode ser lido pelo sistema operacional em modo kernel.',
      'Ele armazena apenas endereços de memória secundária (SSD/HD).',
      'Ele atua implicitamente como um dos operandos de entrada e como destino padrão dos resultados da ULA.',
      'Ele é zerado automaticamente após toda instrução de leitura de memória.',
    ],
    correta: 2,
    explicacao:
      'Em máquinas orientadas a acumulador, instruções como `ADD X` somam o conteúdo da posição X ao valor atual do Acumulador (ACC) e gravam o resultado de volta no próprio ACC, reduzindo o tamanho da codificação da instrução.',
  },
  {
    id: 'f08_q11',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Quantos registradores de propósito geral (GPRs) arquiteturais de 64 bits a arquitetura x86-64 oferece (de RAX até R15)?',
    alternativas: [
      '8 registradores',
      '12 registradores',
      '32 registradores',
      '16 registradores',
    ],
    correta: 3,
    explicacao:
      'O modo x86-64 expandiu os 8 registradores clássicos de 32 bits (EAX..EDI -> RAX..RDI) adicionando mais 8 novos registradores de propósito geral (R8 a R15), totalizando 16 GPRs arquiteturais.',
  },
  {
    id: 'f08_q12',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Para qual finalidade são utilizados os registradores vetoriais/SIMD `XMM`, `YMM` e `ZMM` nos processadores x86-64 modernos?',
    alternativas: [
      'Armazenar endereços de retorno de interrupções de teclado e mouse.',
      'Processar múltiplos dados em paralelo com uma única instrução (SIMD), acelerando multimídia, IA e computação científica.',
      'Controlar a rotação das ventoinhas e sensores térmicos do chipset.',
      'Substituir o registrador de flags durante a inicialização do BIOS.',
    ],
    correta: 1,
    explicacao:
      'Os registradores XMM (128 bits, SSE), YMM (256 bits, AVX/AVX2) e ZMM (512 bits, AVX-512) permitem empacotar vários inteiros ou floats e operar sobre todos simultaneamente com uma única instrução SIMD.',
  },
  {
    id: 'f08_q13',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Em processadores superescalares com execução fora de ordem (Out-of-Order), qual é o objetivo principal da técnica de Renomeação de Registradores (Register Renaming)?',
    alternativas: [
      'Diminuir a largura dos registradores de 64 bits para 32 bits para economizar energia.',
      'Permitir que o programador renomeie registradores em tempo de compilação usando strings.',
      'Eliminar falsas dependências de dados (hazards WAR e WAW) mapeando registradores arquiteturais em um conjunto maior de registradores físicos.',
      'Remover a necessidade de memória cache L2 e L3 no chip.',
    ],
    correta: 2,
    explicacao:
      'Como o conjunto de registradores arquiteturais é limitado, instruções independentes acabam reutilizando os mesmos nomes (gerando hazards WAR — Write-After-Read e WAW — Write-After-Write). A renomeação atribui registradores físicos distintos a cada escrita, liberando paralelismo em nível de instrução (ILP).',
  },
  {
    id: 'f08_q14',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que o sistema operacional precisa obrigatoriamente fazer com os registradores da CPU durante uma troca de contexto (context switch) entre dois processos?',
    alternativas: [
      'Zerar todos os registradores permanentemente sem salvar seus valores.',
      'Salvar o estado atual dos registradores do processo que sai (na pilha do kernel/PCB) e restaurar os registradores do processo que entra.',
      'Copiar todos os registradores para o disco rígido antes de cada ciclo de clock.',
      'Desativar os registradores de propósito geral e usar apenas a memória RAM.',
    ],
    correta: 1,
    explicacao:
      'Como todos os processos compartilham os mesmos registradores físicos de um núcleo, a troca de contexto salva PC, SP, flags e GPRs no Bloco de Controle de Processo (PCB) ou pilha do kernel para que o processo possa retomar exatamente de onde parou.',
  },
  {
    id: 'f08_q15',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual diferença arquitetural direta existe entre um processador com registradores de 32 bits e um de 64 bits?',
    alternativas: [
      'O de 64 bits manipula nativamente inteiros e endereços virtuais muito maiores em uma única operação de registrador.',
      'O de 64 bits opera obrigatoriamente com o dobro da frequência em GHz.',
      'O de 32 bits não possui Program Counter nem registrador de flags.',
      'O de 64 bits dispensa o uso de registradores de pilha (Stack Pointer).',
    ],
    correta: 0,
    explicacao:
      'A largura dos registradores define o tamanho natural da palavra (word) da CPU: registradores de 64 bits suportam aritmética inteira nativa de 64 bits e um espaço de endereçamento muito superior ao limite de 4 GiB (2³²) dos registradores de 32 bits.',
  },
  {
    id: 'f08_q16',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que é o Banco de Registradores (Register File) dentro da microarquitetura de uma CPU?',
    alternativas: [
      'Um arquivo de texto no sistema operacional que lista o modelo do processador.',
      'Um circuito externo ligado ao chipset Southbridge para armazenar logs de erro.',
      'Um conjunto de setores reservados no SSD para memória swap.',
      'Um arranjo de registradores endereçáveis com múltiplas portas de leitura e escrita simultâneas para alimentar as unidades funcionais.',
    ],
    correta: 3,
    explicacao:
      'O Register File organiza os registradores em uma pequena memória multiporta (por exemplo, 2 portas de leitura e 1 de escrita em um pipeline RISC simples, ou dezenas de portas em núcleos superescalares) permitindo ler dois operandos e gravar um resultado no mesmo ciclo.',
  },
  {
    id: 'f08_q17',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura ARM (como ARMv7/ARM32 e AArch64), qual é a função específica do Link Register (`LR`, correspondente a `R14` em ARM32 e `X30` em AArch64)?',
    alternativas: [
      'Controlar a ligação física entre a placa-mãe e a placa de vídeo.',
      'Armazenar o endereço de retorno quando uma sub-rotina é chamada por instruções como `BL` (Branch with Link).',
      'Guardar o endereço IP da interface de rede sem fio.',
      'Substituir a ULA em operações de multiplicação inteira.',
    ],
    correta: 1,
    explicacao:
      'Diferente de x86 (onde `CALL` empilha automaticamente o endereço de retorno na RAM), a arquitetura ARM salva o endereço de retorno diretamente no Link Register (`LR`), tornando chamadas de funções-folha (leaf functions) mais rápidas por evitar acessos à memória.',
  },
  {
    id: 'f08_q18',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença entre a Carry Flag (CF) e a Overflow Flag (OF) no registrador de status após uma soma binária?',
    alternativas: [
      'Ambas têm exatamente o mesmo significado e nunca diferem entre si.',
      'CF é usada apenas em multiplicações e OF apenas em divisões.',
      'CF indica resultado negativo e OF indica resultado igual a zero.',
      'CF indica estouro em aritmética sem sinal (vai-um fora do MSB), enquanto OF indica estouro em aritmética com sinal (complemento de dois).',
    ],
    correta: 3,
    explicacao:
      'O hardware da ULA calcula ambas simultaneamente porque não sabe se o programador interpreta os bits como inteiros com ou sem sinal: `CF` sinaliza estouro para inteiros sem sinal (unsigned) e `OF` sinaliza estouro de sinal em complemento de dois (signed).',
  },
  {
    id: 'f08_q19',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que acontece com o Program Counter (PC/RIP) quando a CPU executa uma instrução de desvio incondicional (`JMP destino`)?',
    alternativas: [
      'O PC é incrementado normalmente e o endereço de destino é ignorado.',
      'O PC é copiado para o registrador de flags e depois zerado.',
      'O PC é sobrescrito com o endereço de destino, alterando o fluxo sequencial de busca de instruções.',
      'O PC é congelado até que o usuário pressione uma tecla.',
    ],
    correta: 2,
    explicacao:
      'Instruções de salto (`JMP`, `B`, `J`) carregam diretamente o endereço-alvo no Program Counter, fazendo com que o próximo ciclo de busca (fetch) leia a instrução a partir do novo local na memória.',
  },
  {
    id: 'f08_q20',
    faseId: 'registradores',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Em arquiteturas x86/x86-64, qual é o papel do registrador de controle `CR3` no gerenciamento de memória virtual?',
    alternativas: [
      'Guardar o endereço físico da raiz da tabela de páginas (Page Directory / PML4) do processo em execução.',
      'Armazenar o resultado de divisões com resto.',
      'Definir o tamanho da pilha do usuário em bytes.',
      'Controlar a velocidade de leitura dos registradores XMM.',
    ],
    correta: 0,
    explicacao:
      'O registrador `CR3` (Control Register 3) armazena o endereço físico da estrutura raiz de paginação da MMU. Ao trocar de processo, o kernel atualiza o `CR3`, alternando o espaço de endereçamento virtual ativo.',
  },

  // =========================================================================
  // RESERVADAS (35 perguntas: f08_q21 .. f08_q55)
  // =========================================================================
  {
    id: 'f08_q21',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na etapa de busca (Fetch) de uma arquitetura clássica de von Neumann, qual sequência descreve corretamente a interação entre PC, MAR, MDR e IR?',
    alternativas: [
      'PC -> MAR; leitura da RAM para o MDR; MDR -> IR; incremento do PC.',
      'IR -> PC -> MDR -> MAR',
      'MDR -> MAR; escrita do IR no PC; limpeza do MAR.',
      'MAR -> PC; decodificação no MDR; gravação do resultado no IR.',
    ],
    correta: 0,
    explicacao:
      'O endereço no PC é copiado para o MAR; a memória devolve a instrução no MDR; o MDR transfere a instrução para o IR; e o PC é incrementado para apontar para a próxima instrução.',
  },
  {
    id: 'f08_q22',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em x86-64, o que acontece com os 32 bits superiores do registrador `RAX` quando uma instrução escreve um valor no sub-registrador de 32 bits `EAX` (por exemplo, `MOV EAX, 5`)?',
    alternativas: [
      'Os 32 bits superiores permanecem inalterados com seu valor antigo.',
      'Os 32 bits superiores recebem a cópia do bit de sinal (sign-extension).',
      'Os 32 bits superiores são automaticamente zerados (zero-extension).',
      'A CPU dispara uma exceção de alinhamento de registrador.',
    ],
    correta: 2,
    explicacao:
      'Por decisão de projeto da arquitetura x86-64 (para evitar dependências falsas parciais na renomeação de registradores), qualquer escrita em um registrador de 32 bits (`EAX`, `EBX`, etc.) zera automaticamente os 32 bits superiores do registrador de 64 bits correspondente (`RAX`, `RBX`, etc.).',
  },
  {
    id: 'f08_q23',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que escrever em um registrador parcial de 8 ou 16 bits (como `AL` ou `AX`) em processadores x86 fora de ordem pode causar penalidade de desempenho (partial register stall)?',
    alternativas: [
      'Porque registradores de 8 bits só funcionam em modo real de 16 bits.',
      'Porque `AL` e `AX` ficam armazenados na memória RAM principal em vez da CPU.',
      'Porque o compilador precisa desligar a cache L1 antes de acessar `AL`.',
      'Porque escritas em 8/16 bits preservam os bits superiores do registrador de 64 bits, criando uma dependência com o valor anterior que pode exigir fusão interna.',
    ],
    correta: 3,
    explicacao:
      'Diferente das escritas em 32 bits (que zeram a parte alta), escrever em `AL`, `AH` ou `AX` deve preservar intactos os bits restantes de `RAX`. Isso gera uma falsa dependência com o conteúdo prévio do registrador ou exige micro-operações extras de merge.',
  },
  {
    id: 'f08_q24',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na convenção de chamada System V AMD64 ABI (usada em Linux e macOS x86-64), qual registrador é usado por padrão para retornar valores inteiros ou ponteiros de uma função?',
    alternativas: [
      'RSP',
      'RAX',
      'RBP',
      'R15',
    ],
    correta: 1,
    explicacao:
      'Na convenção System V AMD64 (e também na Microsoft x64 ABI), o valor de retorno inteiro ou ponteiro de uma função é colocado no registrador `RAX` antes da instrução `RET`.',
  },
  {
    id: 'f08_q25',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Nas convenções de chamada (calling conventions), qual é a diferença entre registradores "caller-saved" (voláteis) e "callee-saved" (não voláteis)?',
    alternativas: [
      'Caller-saved só guardam números negativos; callee-saved só guardam positivos.',
      'Callee-saved não podem ser usados dentro de funções recursivas.',
      'Caller-saved podem ser sobrescritos livremente pela função chamada (quem chama deve salvá-los se precisar); callee-saved devem ser preservados e restaurados pela função chamada antes de retornar.',
      'Caller-saved ficam no hardware da CPU e callee-saved ficam exclusivamente no SSD.',
    ],
    correta: 2,
    explicacao:
      'Dividir os GPRs entre voláteis (caller-saved) e não voláteis (callee-saved) otimiza chamadas de função: funções simples usam registradores voláteis sem precisar salvá-los na pilha, enquanto valores que atravessam chamadas ficam seguros nos não voláteis.',
  },
  {
    id: 'f08_q26',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a largura em bits dos registradores vetoriais `XMM`, `YMM` e `ZMM`, respectivamente, na família x86-64?',
    alternativas: [
      '64, 128 e 256 bits',
      '128, 256 e 512 bits',
      '32, 64 e 128 bits',
      '256, 512 e 1024 bits',
    ],
    correta: 1,
    explicacao:
      'Os registradores `XMM` (SSE) têm 128 bits, os `YMM` (AVX/AVX2) expandem-nos para 256 bits e os `ZMM` (AVX-512) expandem-nos para 512 bits, sendo cada menor a metade inferior do maior.',
  },
  {
    id: 'f08_q27',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em arquiteturas RISC como MIPS (`$zero`), RISC-V (`x0`) e AArch64 (`XZR`), por que existe um registrador fisicamente fixado (hardwired) no valor constante zero?',
    alternativas: [
      'Para simplificar o conjunto de instruções, permitindo sintetizar operações como `MOV`, `NOP` e comparações com zero sem criar opcodes extras.',
      'Para indicar que o processador está com defeito de fabricação.',
      'Porque arquiteturas RISC não conseguem representar o número zero na memória RAM.',
      'Para reservar espaço vazio caso o usuário queira instalar mais registradores depois.',
    ],
    correta: 0,
    explicacao:
      'Um registrador sempre igual a zero (cujas escritas são descartadas) simplifica o hardware e o ISA: por exemplo, `ADD rd, rs, x0` equivale a `MOV rd, rs`, e `ADD x0, x0, x0` funciona como `NOP`.',
  },
  {
    id: 'f08_q28',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual estrutura de hardware em uma CPU fora de ordem mapeia cada registrador arquitetural (como `RAX`) ao registrador físico atualmente atribuído a ele durante a renomeação?',
    alternativas: [
      'BIOS ROM',
      'TLB (Translation Lookaside Buffer)',
      'DMA Controller',
      'RAT (Register Alias Table — Tabela de Apelidos de Registradores)',
    ],
    correta: 3,
    explicacao:
      'A RAT (Register Alias Table) mantém o mapeamento dinâmico entre os registradores arquiteturais visíveis ao software e os registradores físicos do Physical Register File (PRF), permitindo renomeação instantânea no estágio de rename.',
  },
  {
    id: 'f08_q29',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Quais tipos de hazards (dependências de dados) a Renomeação de Registradores consegue eliminar, e qual tipo ela NÃO consegue eliminar?',
    alternativas: [
      'Elimina RAW (dependência verdadeira), mas não elimina WAR nem WAW.',
      'Elimina WAR (antidependência) e WAW (dependência de saída), mas não elimina RAW (dependência verdadeira de dados).',
      'Elimina todos os três (RAW, WAR e WAW) completamente.',
      'Não elimina nenhum hazard de dados, apenas hazards estruturais de barramento.',
    ],
    correta: 1,
    explicacao:
      'WAR e WAW são dependências falsas causadas apenas pela reutilização do mesmo nome de registrador, logo somem com a renomeação. Já RAW (Read-After-Write) é uma dependência verdadeira: a instrução consumidora realmente precisa esperar o valor produzido pela anterior.',
  },
  {
    id: 'f08_q30',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função da Sign Flag (SF) no registrador de status após uma operação aritmética ou lógica?',
    alternativas: [
      'Indicar que ocorreu uma divisão por zero.',
      'Indicar que a CPU entrou em modo de economia de energia.',
      'Indicar que o resultado é um número primo.',
      'Indicar se o bit mais significativo (MSB) do resultado é 1, sinalizando um número negativo em complemento de dois.',
    ],
    correta: 3,
    explicacao:
      'A Sign Flag (SF) simplesmente copia o bit mais significativo (bit de sinal) do resultado. Em representação complemento de dois, SF = 1 indica resultado negativo e SF = 0 indica resultado não negativo.',
  },
  {
    id: 'f08_q31',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura x86, qual é o papel da Interrupt Flag (IF) localizada no registrador EFLAGS/RFLAGS?',
    alternativas: [
      'Indicar se o último número calculado é inteiro ou fracionário.',
      'Armazenar o endereço da instrução que causou falha de segmentação.',
      'Habilitar ou desabilitar o atendimento de interrupções de hardware mascaráveis pela CPU.',
      'Ativar o modo turbo de frequência do processador.',
    ],
    correta: 2,
    explicacao:
      'Quando `IF = 1` (instrução `STI`), a CPU aceita interrupções mascaráveis externas; quando `IF = 0` (instrução `CLI`, privilegiada), essas interrupções ficam temporariamente bloqueadas, recurso essencial em seções críticas do kernel.',
  },
  {
    id: 'f08_q32',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura ARM de 64 bits (AArch64 / ARMv8), quantos registradores de propósito geral de 64 bits (`X0` a `X30`) estão disponíveis ao programador?',
    alternativas: [
      '31 registradores',
      '16 registradores',
      '8 registradores',
      '64 registradores',
    ],
    correta: 0,
    explicacao:
      'A arquitetura AArch64 disponibiliza 31 registradores de propósito geral de 64 bits (`X0`–`X30`, com suas metades de 32 bits `W0`–`W30`), além de `SP` (Stack Pointer) e `XZR` (Zero Register).',
  },
  {
    id: 'f08_q33',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em processadores ARM com suporte a instruções SIMD NEON (Advanced SIMD), qual é a largura dos registradores vetoriais `V0`–`V31` em AArch64?',
    alternativas: [
      '128 bits',
      '64 bits',
      '32 bits',
      '512 bits',
    ],
    correta: 0,
    explicacao:
      'No modo AArch64, o banco SIMD/ponto flutuante possui 32 registradores vetoriais de 128 bits (`V0` a `V31`, também acessíveis como `Q0`–`Q31`), usados por instruções NEON e aritmética escalar IEEE 754.',
  },
  {
    id: 'f08_q34',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em sistemas operacionais modernos sobre x86-64 (como Linux e Windows), para que os registradores de segmento `FS` e `GS` ainda são amplamente utilizados, apesar de a segmentação clássica ter sido substituída pelo modelo plano (flat memory)?',
    alternativas: [
      'Para armazenar pixels de vídeo antes de enviá-los ao monitor.',
      'Para limitar todos os programas de 64 bits a segmentos de 64 KB.',
      'Para apontar rapidamente para estruturas locais da thread (TLS — Thread-Local Storage) e dados por núcleo no kernel (per-CPU data).',
      'Para substituir completamente os registradores `RAX` e `RBX` em loops.',
    ],
    correta: 2,
    explicacao:
      'Embora `CS`, `DS`, `ES` e `SS` tenham base zero no modo long de 64 bits, `FS` e `GS` mantêm bases configuráveis via MSRs, permitindo acesso em um único ciclo a variáveis Thread-Local Storage (TLS) e estruturas per-CPU do sistema operacional.',
  },
  {
    id: 'f08_q35',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que são os MSRs (Model-Specific Registers) presentes em processadores x86?',
    alternativas: [
      'Registradores exclusivos de modelos antigos de 8 bits que não existem em CPUs atuais.',
      'Registradores visíveis apenas para a placa de vídeo integrada.',
      'Registradores usados pelo compilador para armazenar strings de texto.',
      'Registradores de controle e diagnóstico específicos da microarquitetura, acessados via instruções privilegiadas `RDMSR` e `WRMSR` para gerenciar desempenho, energia, chamadas de sistema e depuração.',
    ],
    correta: 3,
    explicacao:
      'Os MSRs expõem controles avançados do processador — como contadores de desempenho, gerenciamento térmico/frequência, configuração de `SYSCALL`/`SYSRET` e bases de `FS`/`GS` — acessíveis apenas em modo privilegiado (Ring 0).',
  },
  {
    id: 'f08_q36',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma arquitetura x86-64, o que ocorre nos registradores `RSP` e `RIP` no instante em que a instrução `CALL funcao` é executada?',
    alternativas: [
      'O `RSP` é zerado e o `RIP` permanece inalterado.',
      'O `RIP` atual (endereço de retorno) é empilhado na memória ajustando-se o `RSP`, e o `RIP` passa a apontar para o início de `funcao`.',
      'O conteúdo de `funcao` é copiado inteiro para dentro do `RSP`.',
      'Ambos os registradores são salvos na memória cache L3 e bloqueados.',
    ],
    correta: 1,
    explicacao:
      'A instrução `CALL` decrementa `RSP` (em 8 bytes no modo 64 bits), grava o endereço da próxima instrução (retorno) no topo da pilha e carrega o endereço de `funcao` no `RIP`. A instrução `RET` faz o inverso.',
  },
  {
    id: 'f08_q37',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que compiladores modernos tentam manter o máximo possível de variáveis locais de um laço (`for`/`while`) em registradores em vez de na memória RAM (processo chamado de Register Allocation)?',
    alternativas: [
      'Porque a memória RAM não suporta operações de soma e subtração.',
      'Porque variáveis na RAM perdem precisão numérica a cada iteração.',
      'Porque acessar um registrador leva ~1 ciclo de clock, enquanto um acesso à RAM pode levar centenas de ciclos, acelerando drasticamente o código.',
      'Porque registradores têm capacidade ilimitada para armazenar vetores inteiros.',
    ],
    correta: 2,
    explicacao:
      'A alocação de registradores (frequentemente modelada como coloração de grafos pelo compilador) minimiza "register spills" (despejos para a pilha na memória), evitando gargalos de latência e largura de banda de memória.',
  },
  {
    id: 'f08_q38',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que significa ocorrer um "register spill" durante a compilação de uma função complexa?',
    alternativas: [
      'Um defeito elétrico que queima os transistores do banco de registradores.',
      'A falta de registradores arquiteturais livres suficientes para todas as variáveis ativas simultaneamente, obrigando o compilador a salvar algumas temporariamente na pilha (memória).',
      'Um erro de sintaxe quando o programador usa letras minúsculas para nomes de registradores.',
      'A transferência automática de registradores da CPU para a GPU.',
    ],
    correta: 1,
    explicacao:
      'Quando a pressão de registradores (register pressure) excede o número de GPRs disponíveis no ISA, o compilador "despeja" (spill) variáveis menos críticas para a pilha na memória RAM e recarrega-as quando necessário.',
  },
  {
    id: 'f08_q39',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que aumentar indefinidamente o número de registradores arquiteturais (por exemplo, de 32 para 1024) pode acabar prejudicando o desempenho e o custo de um processador?',
    alternativas: [
      'Porque exige mais bits para codificar cada operando nas instruções, aumenta a área/energia/latência do banco de registradores e encarece as trocas de contexto.',
      'Porque processadores não conseguem endereçar mais de 16 registradores eletricamente.',
      'Porque o sistema operacional deixa de conseguir usar memória cache.',
      'Porque impede o funcionamento de instruções de salto condicional.',
    ],
    correta: 0,
    explicacao:
      'Há um compromisso (trade-off) arquitetural: bancos de registradores muito grandes ficam fisicamente maiores e mais lentos, exigem mais bits nos opcodes (ex.: 10 bits por operando para 1024 registradores) e aumentam o volume de dados salvos a cada context switch.',
  },
  {
    id: 'f08_q40',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em processadores com SMT (Simultaneous Multithreading, como Intel Hyper-Threading), o que precisa ser duplicado por thread de hardware dentro de um mesmo núcleo físico?',
    alternativas: [
      'Apenas a memória cache L3 compartilhada.',
      'Nenhum registrador é duplicado, pois ambas as threads usam o mesmo Program Counter simultaneamente.',
      'Apenas o barramento externo PCIe.',
      'O estado arquitetural (conjunto de registradores PC, flags, GPRs e registradores de controle), enquanto unidades de execução e caches são compartilhados.',
    ],
    correta: 3,
    explicacao:
      'Para que um único núcleo físico pareça dois processadores lógicos ao sistema operacional, ele mantém dois conjuntos independentes de estado arquitetural (PC, SP, flags, mapeamentos de registradores), compartilhando ULA, caches e estágios do pipeline.',
  },
  {
    id: 'f08_q41',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual técnica arquitetural, famosa em processadores SPARC, utiliza um grande banco interno de registradores organizados em blocos sobrepostos para acelerar chamadas de função sem acessar a pilha na RAM?',
    alternativas: [
      'Paginação de 4 níveis',
      'Janelas de Registradores (Register Windows)',
      'Previsão de Desvio Dinâmica',
      'Escrita Diferida (Write-Back)',
    ],
    correta: 1,
    explicacao:
      'Com Register Windows, cada chamada de função simplesmente desloca um ponteiro (Current Window Pointer) para uma nova janela de registradores, sobrepondo os registradores `out` do chamador com os `in` do chamado para passar parâmetros sem usar a RAM.',
  },
  {
    id: 'f08_q42',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em instruções x86 clássicas de manipulação de strings/blocos de memória (como `MOVSB` e `REP STOSB`), quais registradores atuam tradicionalmente como ponteiros de origem, destino e contador de repetições?',
    alternativas: [
      'CR0 (origem), CR3 (destino) e R15 (contador).',
      'RAX (origem), RBX (destino) e RSP (contador).',
      'RIP (origem), RBP (destino) e RFLAGS (contador).',
      'RSI (origem), RDI (destino) e RCX (contador).',
    ],
    correta: 3,
    explicacao:
      'As siglas históricas refletem essas funções: `SI` (Source Index -> `RSI`), `DI` (Destination Index -> `RDI`) e `CX` (Counter -> `RCX`), usados implicitamente por instruções de string com prefixo `REP`.',
  },
  {
    id: 'f08_q43',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura x86, qual é a diferença entre os sub-registradores `AH` e `AL` dentro de `AX` (16 bits)?',
    alternativas: [
      '`AH` tem 32 bits e `AL` tem 16 bits.',
      '`AH` armazena números hexadecimais e `AL` armazena apenas letras ASCII.',
      '`AH` contém os 8 bits mais significativos (bits 8–15) de `AX`, enquanto `AL` contém os 8 bits menos significativos (bits 0–7).',
      '`AH` é somente leitura e `AL` é somente escrita.',
    ],
    correta: 2,
    explicacao:
      'O registrador `AX` de 16 bits divide-se em dois bytes endereçáveis separadamente: `AH` (Accumulator High, bits 8 a 15) e `AL` (Accumulator Low, bits 0 a 7).',
  },
  {
    id: 'f08_q44',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que a maioria das arquiteturas RISC modernas (como RISC-V e MIPS) NÃO possui um registrador central de flags (como `EFLAGS` do x86) para saltos condicionais?',
    alternativas: [
      'Porque um registrador único de flags cria um gargalo de dependências implícitas em pipelines superescalares; em vez disso, RISC compara registradores diretamente nas instruções de desvio.',
      'Porque arquiteturas RISC não suportam estruturas `if`/`else` em linguagens de alto nível.',
      'Porque o registrador de flags consome mais memória que toda a RAM do sistema.',
      'Porque arquiteturas RISC executam apenas operações de ponto flutuante.',
    ],
    correta: 0,
    explicacao:
      'Um registrador de flags compartilhado é escrito por quase toda instrução aritmética, criando dependências implícitas que complicam o pipeline e a execução fora de ordem. Instruções como `BEQ r1, r2, alvo` em RISC-V evitam esse gargalo.',
  },
  {
    id: 'f08_q45',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual registrador de controle em x86 (`CR0`) contém o bit `PG` (Paging) e o bit `PE` (Protection Enable)?',
    alternativas: [
      'CR0 — responsável por controlar modos fundamentais de operação da CPU, como modo protegido e paginação.',
      'RBP — responsável pela base do quadro de pilha.',
      'RFLAGS — responsável exclusivamente por flags aritméticas da ULA.',
      'XMM0 — responsável por vetores de 128 bits.',
    ],
    correta: 0,
    explicacao:
      'O registrador `CR0` (Control Register 0) governa estados centrais do processador x86, incluindo a ativação do modo protegido (`PE`, bit 0) e da paginação de memória virtual (`PG`, bit 31).',
  },
  {
    id: 'f08_q46',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é o endereçamento relativo ao Instruction Pointer (`RIP-relative addressing`) introduzido na arquitetura x86-64?',
    alternativas: [
      'Um modo que obriga todas as variáveis globais a ficarem dentro do registrador `RAX`.',
      'Um modo que impede o uso do registrador `RIP` em programas de usuário.',
      'Um modo que acessa dados globais somando um deslocamento fixo ao valor atual do `RIP`, facilitando código independente de posição (PIC) e ASLR.',
      'Um modo que calcula endereços de memória usando apenas o relógio em tempo real da placa-mãe.',
    ],
    correta: 2,
    explicacao:
      'No endereçamento relativo ao `RIP`, o código referencia dados pelo deslocamento em relação à própria instrução atual. Isso permite carregar bibliotecas compartilhadas e executáveis em qualquer endereço virtual (PIC/PIE e ASLR) sem relocações custosas.',
  },
  {
    id: 'f08_q47',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura x86, o que a instrução `CMP EAX, EBX` faz com os registradores `EAX`, `EBX` e `EFLAGS`?',
    alternativas: [
      'Grava o resultado de `EAX - EBX` dentro de `EAX` e não altera `EFLAGS`.',
      'Zera ambos os registradores caso sejam iguais.',
      'Troca os conteúdos de `EAX` e `EBX` entre si.',
      'Calcula `EAX - EBX` internamente apenas para atualizar as flags em `EFLAGS`, mantendo `EAX` e `EBX` inalterados.',
    ],
    correta: 3,
    explicacao:
      'A instrução `CMP` realiza uma subtração não destrutiva: descarta o resultado numérico, preserva os operandos intactos e atualiza `ZF`, `SF`, `CF` e `OF` para orientar o salto condicional seguinte.',
  },
  {
    id: 'f08_q48',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em microarquiteturas modernas, por que a instrução `XOR EAX, EAX` é frequentemente preferida por compiladores em vez de `MOV EAX, 0` para zerar um registrador?',
    alternativas: [
      'Porque `MOV EAX, 0` não existe no conjunto de instruções x86.',
      'Porque `XOR EAX, EAX` ocupa menos bytes na codificação e é reconhecido no estágio de renomeação como idioma de zeragem (zeroing idiom), eliminando a dependência do valor anterior sem nem usar a ULA.',
      'Porque `XOR` desliga a alimentação elétrica do registrador `EAX`.',
      'Porque `MOV EAX, 0` corrompe o registrador `RSP`.',
    ],
    correta: 1,
    explicacao:
      '`XOR EAX, EAX` codifica-se em apenas 2 bytes (contra 5 bytes de `MOV EAX, 0`) e o hardware de rename detecta que `X XOR X = 0`, quebrando falsas dependências e atribuindo um registrador físico zerado em 0 ciclos de execução na ULA.',
  },
  {
    id: 'f08_q49',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual conjunto de registradores é usado tradicionalmente pela unidade de ponto flutuante legada x87, e como eles são organizados?',
    alternativas: [
      '4 registradores de 8 bits compartilhados com o controlador SATA.',
      '16 registradores (`F0` a `F15`) de 16 bits endereçados diretamente na RAM.',
      '8 registradores (`ST0` a `ST7`) de 80 bits organizados como uma pilha circular interna.',
      '32 registradores de 256 bits usados exclusivamente para gráficos 2D.',
    ],
    correta: 2,
    explicacao:
      'A FPU legada x87 utiliza uma pilha de 8 registradores de precisão estendida de 80 bits (`ST(0)` a `ST(7)`). Em código moderno de 64 bits, o x87 foi amplamente substituído pelos registradores escalares/vetoriais `XMM`/`YMM`.',
  },
  {
    id: 'f08_q50',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em sistemas embarcados e microcontroladores (como ARM Cortex-M), o que são registradores mapeados em memória (MMIO — Memory-Mapped I/O) em contraste com os registradores internos da CPU?',
    alternativas: [
      'São registradores internos da ULA que só podem ser acessados via cabo HDMI.',
      'São registradores de periféricos (GPIO, UART, timers) acessados por endereços do espaço de memória usando instruções normais de load/store, não fazendo parte do banco de GPRs do núcleo.',
      'São cópias exatas do Program Counter armazenadas na memória Flash.',
      'São registradores que não podem ser lidos nem escritos por software.',
    ],
    correta: 1,
    explicacao:
      'Registradores MMIO pertencem aos controladores de periféricos e são expostos em endereços específicos do barramento de memória; já os registradores internos da CPU (R0–R15, PC, SP) ficam dentro do núcleo e são endereçados diretamente nos campos das instruções.',
  },
  {
    id: 'f08_q51',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Durante uma exceção ou interrupção de hardware em arquiteturas ARM clássicas (ARMv7), como os "registradores bancados" (banked registers, como `SP_irq` e `LR_irq`) aceleram o atendimento à interrupção?',
    alternativas: [
      'Fornecendo cópias privadas automáticas de `SP` e `LR` para o modo de interrupção, reduzindo a quantidade de registradores que precisam ser salvos na pilha imediatamente.',
      'Comprimindo a memória RAM antes de chamar a rotina de interrupção.',
      'Desativando o Program Counter durante toda a execução do sistema.',
      'Substituindo a memória cache L1 por registradores de 8 bits.',
    ],
    correta: 0,
    explicacao:
      'Ao entrar no modo IRQ ou FIQ em ARMv7, o hardware chaveia automaticamente para versões privadas (bancadas) de registradores como `SP` e `LR` (e `R8–R12` no FIQ), diminuindo a latência de entrada em rotinas de interrupção de tempo real.',
  },
  {
    id: 'f08_q52',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Se um registrador de 16 bits contém o valor `0xFFFF` (sem sinal, 65535₁₀) e a CPU executa uma instrução `INC` (incremento de 1) que resulta em `0x0000`, qual flag de resultado indica que o novo valor armazenado é nulo?',
    alternativas: [
      'Trap Flag (TF = 1)',
      'Sign Flag (SF = 1)',
      'Direction Flag (DF = 1)',
      'Zero Flag (ZF = 1)',
    ],
    correta: 3,
    explicacao:
      'O resultado armazenado no registrador após o wrap-around de `0xFFFF` + 1 é `0x0000`, portanto a Zero Flag (ZF) é ativada (`ZF = 1`). (Nota: em x86, `INC` curiosamente preserva `CF`, mas atualiza `ZF`, `SF` e `OF`.)',
  },
  {
    id: 'f08_q53',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um processador x86-64, quantos valores de ponto flutuante de precisão simples (`float`, 32 bits) cabem simultaneamente dentro de um único registrador vetorial `YMM` de 256 bits?',
    alternativas: [
      '4 valores float',
      '8 valores float',
      '16 valores float',
      '32 valores float',
    ],
    correta: 1,
    explicacao:
      'Dividindo a largura do registrador `YMM` (256 bits) pelo tamanho de cada `float` IEEE 754 (32 bits), obtemos 256 / 32 = 8 floats processados em paralelo por uma única instrução AVX.',
  },
  {
    id: 'f08_q54',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual registrador de status/controle em x86 (especificamente `CR2`) é preenchido automaticamente pelo hardware quando ocorre uma falta de página (Page Fault)?',
    alternativas: [
      'O registrador `CR2` é zerado para impedir que o sistema operacional descubra o endereço.',
      'O registrador `CR2` recebe o número de série do disco rígido.',
      'O registrador `CR2` recebe o tempo total de execução do processo em milissegundos.',
      'O registrador `CR2` recebe o endereço virtual (linear) exato que provocou a falta de página, permitindo ao kernel tratar o evento.',
    ],
    correta: 3,
    explicacao:
      'Quando a MMU detecta um Page Fault, o hardware salva o endereço linear faltante em `CR2`. O tratador de Page Fault do sistema operacional lê `CR2` para decidir se carrega a página do disco, realiza copy-on-write ou encerra o processo por violação de acesso.',
  },
  {
    id: 'f08_q55',
    faseId: 'registradores',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em uma CPU com pipeline clássico de 5 estágios (IF, ID, EX, MEM, WB), o que são os "registradores de pipeline" (IF/ID, ID/EX, EX/MEM, MEM/WB) e qual é sua função?',
    alternativas: [
      'São registradores visíveis ao programador em linguagem C para armazenar variáveis globais.',
      'São registradores de rede que armazenam pacotes TCP recebidos pela placa Ethernet.',
      'São registradores internos invisíveis ao ISA, posicionados entre estágios adjacentes para reter instruções, operandos e sinais de controle de uma borda de clock até a próxima.',
      'São registradores externos montados nos módulos de memória DIMM.',
    ],
    correta: 2,
    explicacao:
      'Os registradores de pipeline isolam temporalmente os estágios do processador: a cada pulso de clock, os resultados parciais e sinais de controle de uma instrução avançam de um registrador de pipeline para o próximo, permitindo que 5 instruções diferentes coexistam em estágios distintos.',
  },
];
