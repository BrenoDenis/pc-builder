import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_10: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // PERGUNTAS ATIVAS (f10_q01 .. f10_q20)
  // =========================================================================
  {
    id: 'f10_q01',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a sequência fundamental das três etapas principais do ciclo básico de instrução em um processador?',
    alternativas: [
      'Execução (Execute) → Busca (Fetch) → Decodificação (Decode)',
      'Busca (Fetch) → Decodificação (Decode) → Execução (Execute)',
      'Decodificação (Decode) → Escrita em Disco → Busca (Fetch)',
      'Interrupção → Execução (Execute) → Decodificação (Decode)',
    ],
    correta: 1,
    explicacao:
      'Primeiro a CPU busca (Fetch) a instrução na memória a partir do Contador de Programa (PC); depois interpreta o opcode e prepara os operandos (Decode); por fim realiza a operação (Execute).',
  },
  {
    id: 'f10_q02',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No pipeline clássico RISC de 5 estágios (como o do MIPS), quais são os cinco estágios na ordem correta?',
    alternativas: [
      'IF (Busca), ID (Decodificação), EX (Execução), MEM (Acesso à Memória) e WB (Escrita de Volta).',
      'ID (Decodificação), IF (Busca), WB (Escrita de Volta), EX (Execução) e MEM (Acesso à Memória).',
      'EX (Execução), MEM (Acesso à Memória), IF (Busca), ID (Decodificação) e WB (Escrita de Volta).',
      'IF (Busca), MEM (Acesso à Memória), WB (Escrita de Volta), ID (Decodificação) e EX (Execução).',
    ],
    correta: 0,
    explicacao:
      'Os 5 estágios clássicos são: Instruction Fetch (IF), Instruction Decode/Register Read (ID), Execute/Address Calculation (EX), Memory Access (MEM) e Write-Back (WB).',
  },
  {
    id: 'f10_q03',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que acontece especificamente durante a etapa de Busca de Instrução (Fetch / IF)?',
    alternativas: [
      'A ULA calcula a multiplicação de ponto flutuante e grava o resultado na memória secundária.',
      'O sistema operacional recompila o código-fonte em linguagem de máquina.',
      'A CPU lê a instrução no endereço indicado pelo Contador de Programa (PC), transfere-a para o Registrador de Instrução (IR) e atualiza o PC para o próximo endereço.',
      'A Unidade de Controle desliga os registradores de propósito geral para evitar conflitos.',
    ],
    correta: 2,
    explicacao:
      'No estágio de Fetch, o endereço do PC é usado para buscar a instrução na cache/memória, carregando-a no IR (ou registrador de pipeline IF/ID) enquanto o PC é incrementado para a instrução seguinte.',
  },
  {
    id: 'f10_q04',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como a técnica de Pipelining aumenta o desempenho geral de um processador?',
    alternativas: [
      'Eliminando a etapa de decodificação para que as instruções sejam executadas sem interpretação.',
      'Reduzindo a latência individual de cada instrução para zero ciclos de clock.',
      'Substituindo a memória RAM por registradores internos de 1 terabyte.',
      'Sobrepondo a execução de diferentes estágios de múltiplas instruções simultaneamente, aumentando a vazão (throughput) de instruções concluídas por unidade de tempo.',
    ],
    correta: 3,
    explicacao:
      'O pipeline não diminui a latência de uma instrução isolada (na verdade costuma até aumentá-la levemente pelo overhead dos registradores de estágio), mas multiplica a vazão (throughput) ao concluir quase 1 instrução por ciclo.',
  },
  {
    id: 'f10_q05',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Em um processador com pipeline, o que caracteriza um Hazard Estrutural (Structural Hazard)?',
    alternativas: [
      'Quando duas ou mais instruções em estágios diferentes do pipeline tentam utilizar simultaneamente o mesmo recurso físico de hardware (como uma única porta de memória).',
      'Quando o compilador gera um laço infinito no código em linguagem C.',
      'Quando o resultado de uma soma excede a capacidade de 64 bits de um registrador.',
      'Quando a temperatura do processador ultrapassa o limite térmico de operação.',
    ],
    correta: 0,
    explicacao:
      'Hazards estruturais surgem por conflito de hardware, como quando a fase IF precisa ler uma instrução e a fase MEM precisa ler um dado no mesmo ciclo em uma memória de porta única.',
  },
  {
    id: 'f10_q06',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que caracteriza um Hazard de Dados do tipo RAW (Read After Write — Leitura após Escrita) em um pipeline?',
    alternativas: [
      'Uma instrução tenta ler um endereço de disco antes de o arquivo ser criado no SSD.',
      'Uma instrução tenta ler um registrador antes que uma instrução anterior no pipeline tenha concluído a escrita do novo valor nesse registrador.',
      'Duas instruções independentes escrevem em registradores completamente diferentes no mesmo ciclo.',
      'O processador apaga a memória cache L1 durante uma instrução de desvio incondicional.',
    ],
    correta: 1,
    explicacao:
      'RAW é uma dependência verdadeira de dados: a instrução posterior depende do valor produzido pela instrução anterior, que ainda não chegou ao estágio de Write-Back.',
  },
  {
    id: 'f10_q07',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Como a técnica de Forwarding (ou Bypassing) resolve muitos hazards de dados RAW sem precisar pausar o pipeline?',
    alternativas: [
      'Ignorando o resultado da instrução anterior e usando o valor zero como aproximação.',
      'Invertendo a ordem de execução das instruções no código-fonte original.',
      'Roteando diretamente o resultado recém-calculado na saída de um estágio (como EX/MEM ou MEM/WB) para a entrada da ULA da instrução dependente, antes mesmo do Write-Back.',
      'Gravando o valor temporariamente no SSD NVMe até que o banco de registradores esteja livre.',
    ],
    correta: 2,
    explicacao:
      'O forwarding cria caminhos elétricos extras (atalhos via multiplexadores) dos registradores intermediários do pipeline diretamente para as entradas da ULA, eliminando bolhas desnecessárias.',
  },
  {
    id: 'f10_q08',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que é uma "bolha" (stall ou inserção de NOP) em um pipeline de instruções?',
    alternativas: [
      'Um defeito físico na fabricação das camadas de silício do chip.',
      'Uma instrução especial que dobra a frequência de clock da ULA.',
      'Um erro fatal que obriga a reinicialização imediata do computador.',
      'Um ciclo ocioso inserido propositalmente no pipeline para atrasar uma instrução até que um hazard seja resolvido.',
    ],
    correta: 3,
    explicacao:
      'Quando um hazard não pode ser resolvido apenas por forwarding (por exemplo, um load-use hazard), a unidade de controle insere uma bolha (equivalente a um NOP — No Operation) para preservar a corretude.',
  },
  {
    id: 'f10_q09',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o objetivo principal da Predição de Desvios (Branch Prediction) em processadores com pipeline profundo?',
    alternativas: [
      'Antecipar se um desvio condicional será tomado ou não e qual será o endereço de destino, permitindo continuar buscando instruções sem paralisar o pipeline.',
      'Eliminar completamente todas as instruções condicionais `if` e `while` dos programas compilados.',
      'Prever qual aplicativo o usuário abrirá na próxima sessão do sistema operacional.',
      'Reduzir o número de estágios do pipeline de cinco para apenas um.',
    ],
    correta: 0,
    explicacao:
      'Em pipelines profundos, esperar a resolução de cada desvio causaria dezenas de ciclos de stall. A predição de desvios estima o caminho provável e mantém o fluxo de instruções abastecido.',
  },
  {
    id: 'f10_q10',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que o processador precisa fazer quando ocorre uma falha na predição de desvio (branch misprediction) durante a execução especulativa?',
    alternativas: [
      'Confirmar (commit) os resultados errados na memória RAM e avisar o usuário.',
      'Descartar as instruções buscadas no caminho errado por meio de um flush do pipeline e redirecionar o PC para o endereço correto.',
      'Interromper definitivamente a execução do programa com tela azul.',
      'Reexecutar o programa inteiro desde a primeira linha do código.',
    ],
    correta: 1,
    explicacao:
      'Ao detectar uma misprediction, a CPU anula (flush) as instruções especulativas no caminho incorreto — que ainda não alteraram o estado arquitetural — e reinicia a busca a partir do destino correto.',
  },
  {
    id: 'f10_q11',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma instrução em linguagem de máquina, qual é a diferença entre o campo Opcode e os campos de Operandos?',
    alternativas: [
      'O Opcode armazena o endereço de rede IP, enquanto os Operandos guardam a senha do usuário.',
      'Os Operandos definem a operação aritmética, enquanto o Opcode apenas indica o número da linha do programa.',
      'O Opcode especifica qual operação deve ser executada (como ADD, LOAD ou BEQ), enquanto os Operandos indicam os dados, registradores ou endereços envolvidos.',
      'Não existe diferença funcional: ambos armazenam exclusivamente constantes numéricas literais.',
    ],
    correta: 2,
    explicacao:
      'O Opcode (Operation Code) é interpretado pela Unidade de Controle durante o Decode para definir a ação; os Operandos identificam as fontes e o destino dessa operação.',
  },
  {
    id: 'f10_q12',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No estudo de modos de endereçamento de instruções, o que caracteriza o "endereçamento imediato" (Immediate Addressing)?',
    alternativas: [
      'O operando é buscado na memória RAM usando dois níveis de ponteiros.',
      'O operando reside obrigatoriamente em um setor do disco SSD.',
      'O operando é calculado somando-se o valor de dois registradores de índice.',
      'O próprio valor constante do operando está embutido diretamente dentro da palavra da instrução.',
    ],
    correta: 3,
    explicacao:
      'No modo imediato (ex.: `ADDI R1, R2, 10`), a constante `10` faz parte dos bits da própria instrução, dispensando acessos extras à memória ou a registradores para obtê-la.',
  },
  {
    id: 'f10_q13',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que define uma arquitetura de processador Superescalar (Superscalar)?',
    alternativas: [
      'A capacidade de buscar, decodificar, emitir e executar múltiplas instruções independentes em paralelo no mesmo ciclo de clock, utilizando múltiplas unidades funcionais.',
      'A utilização exclusiva de instruções com tamanho de 128 bits.',
      'A presença de apenas um estágio no ciclo de instrução sem uso de pipeline.',
      'A execução de um único comando a cada 10 ciclos de clock para economizar energia.',
    ],
    correta: 0,
    explicacao:
      'Processadores superescalares replicam recursos do pipeline (múltiplas ULAs, unidades de carga/armazenamento, decodificadores) para atingir um IPC (Instruções por Ciclo) maior que 1.',
  },
  {
    id: 'f10_q14',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a principal motivação da Execução Fora de Ordem (Out-of-Order Execution — OoO) em CPUs modernas?',
    alternativas: [
      'Alterar arbitrariamente o resultado matemático final dos programas para gerar números aleatórios.',
      'Permitir que instruções posteriores cujos operandos já estejam prontos sejam executadas enquanto uma instrução anterior aguarda um evento lento (como um cache miss), mantendo as unidades funcionais ocupadas.',
      'Eliminar completamente a necessidade de manter o estado arquitetural consistente ao final do programa.',
      'Impedir que o processador utilize memória cache L1 ou L2.',
    ],
    correta: 1,
    explicacao:
      'Na execução fora de ordem, a CPU executa instruções prontas assim que seus dados e unidades funcionais estão disponíveis, mas finaliza (commit) os resultados na ordem original do programa para preservar a semântica correta.',
  },
  {
    id: 'f10_q15',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na métrica clássica de desempenho de CPU, o que representa o CPI (Cycles Per Instruction)?',
    alternativas: [
      'A capacidade máxima de memória cache L3 expressa em megabytes.',
      'A frequência de operação do barramento PCI Express em gigahertz.',
      'O número médio de ciclos de clock necessários para executar uma instrução de um programa.',
      'A quantidade de pinos físicos presentes no soquete do processador.',
    ],
    correta: 2,
    explicacao:
      'O CPI mede quantos ciclos de clock, em média, cada instrução consome. Em um pipeline escalar ideal sem stalls, CPI = 1; em processadores superescalares, o CPI efetivo pode ser menor que 1 (IPC > 1).',
  },
  {
    id: 'f10_q16',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em qual momento de um ciclo de instrução clássico (não-pipelined) o processador normalmente verifica a presença de uma requisição de interrupção externa (IRQ)?',
    alternativas: [
      'Exatamente no meio da soma realizada dentro da ULA, descartando os bits parciais.',
      'Apenas quando o computador é desligado pelo botão de energia.',
      'Antes mesmo de carregar o sistema operacional na memória RAM.',
      'Ao final da execução da instrução atual, antes de iniciar a busca da próxima instrução, garantindo um ponto limpo para salvar o contexto.',
    ],
    correta: 3,
    explicacao:
      'Verificar interrupções ao término do ciclo da instrução corrente assegura que nenhuma instrução fique incompleta, permitindo salvar PC e flags na pilha e desviar para a rotina de tratamento (ISR).',
  },
  {
    id: 'f10_q17',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que separar a cache L1 em cache de instruções (L1i) e cache de dados (L1d) — arquitetura Harvard modificada — é crucial para um pipeline clássico de 5 estágios?',
    alternativas: [
      'Porque permite que o estágio IF busque uma instrução ao mesmo tempo em que o estágio MEM lê ou escreve um dado, eliminando o hazard estrutural de memória.',
      'Porque impede que instruções de desvio condicional sejam executadas.',
      'Porque dispensa o uso de registradores de propósito geral dentro da CPU.',
      'Porque dobra automaticamente a capacidade da memória RAM DDR5 instalada.',
    ],
    correta: 0,
    explicacao:
      'Com uma memória unificada de porta única, IF e MEM disputam o mesmo acesso no mesmo ciclo. Separar L1i e L1d permite acessos simultâneos a instruções e dados sem conflito estrutural.',
  },
  {
    id: 'f10_q18',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Durante o estágio de Write-Back (WB) do pipeline de 5 estágios, qual ação é realizada pela CPU?',
    alternativas: [
      'A instrução é buscada na memória principal usando o valor do PC.',
      'O resultado obtido pela ULA ou lido da memória de dados é gravado no registrador de destino no banco de registradores.',
      'Os bits do opcode são decodificados pela Unidade de Controle.',
      'O barramento PCIe envia o resultado diretamente para o monitor.',
    ],
    correta: 1,
    explicacao:
      'O estágio WB (Write-Back) conclui a instrução atualizando o banco de registradores com o resultado final calculado em EX ou recuperado da memória em MEM.',
  },
  {
    id: 'f10_q19',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'No pipeline clássico de 5 estágios, por que um "Load-Use Hazard" (uma instrução `LOAD` seguida imediatamente por uma instrução aritmética que usa o dado carregado) não pode ser resolvido apenas com forwarding?',
    alternativas: [
      'Porque instruções `LOAD` não utilizam o banco de registradores.',
      'Porque a ULA não consegue somar números vindos da memória RAM.',
      'Porque o dado lido da memória só fica disponível ao final do estágio MEM, tarde demais para a entrada do estágio EX da instrução seguinte — exigindo ao menos 1 ciclo de stall.',
      'Porque o estágio WB acontece antes do estágio IF.',
    ],
    correta: 2,
    explicacao:
      'Na instrução `LOAD`, o valor só sai da memória no fim de MEM. A instrução imediatamente posterior já está em EX nesse mesmo ciclo, portanto é impossível "voltar no tempo"; insere-se 1 bolha e depois aplica-se forwarding de MEM/WB para EX.',
  },
  {
    id: 'f10_q20',
    faseId: 'ciclo-instrucao',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função dos registradores de pipeline (IF/ID, ID/EX, EX/MEM e MEM/WB) colocados entre os estágios de um processador pipelined?',
    alternativas: [
      'Substituir a memória secundária para armazenar arquivos do usuário.',
      'Reduzir a tensão elétrica do processador para 0 V entre instruções.',
      'Conectar a placa-mãe diretamente à rede Wi-Fi.',
      'Armazenar os dados intermediários e os sinais de controle produzidos por um estágio ao final de cada ciclo de clock para alimentarem o estágio seguinte no próximo ciclo.',
    ],
    correta: 3,
    explicacao:
      'Os registradores de pipeline isolam cada estágio no tempo, mantendo os resultados parciais e os sinais de controle sincronizados com o clock enquanto múltiplas instruções coexistem no caminho de dados.',
  },

  // =========================================================================
  // PERGUNTAS RESERVADAS (f10_q21 .. f10_q55)
  // =========================================================================
  {
    id: 'f10_q21',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um processador com pipeline, o que determina a duração mínima do ciclo de clock (e, portanto, a frequência máxima do pipeline)?',
    alternativas: [
      'O tempo de propagação do estágio mais lento do pipeline (somado ao overhead dos registradores de estágio).',
      'A média aritmética da duração de todos os estágios dividida por dois.',
      'O tempo de propagação do estágio mais rápido do pipeline.',
      'Apenas o tempo de acesso do disco rígido conectado à porta SATA.',
    ],
    correta: 0,
    explicacao:
      'Como todos os estágios avançam em sincronia no mesmo clock, o período do clock precisa ser grande o suficiente para acomodar o estágio mais lento. Por isso o balanceamento entre estágios é essencial.',
  },
  {
    id: 'f10_q22',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença entre uma dependência de dados falsa do tipo WAR (Write After Read) e uma do tipo WAW (Write After Write)?',
    alternativas: [
      'Ambas são dependências verdadeiras de fluxo de dados que nunca podem ser eliminadas.',
      'WAR ocorre quando uma instrução posterior escreve em um registrador antes que uma anterior termine de lê-lo (antidependência); WAW ocorre quando duas instruções escrevem no mesmo registrador fora de ordem (dependência de saída).',
      'WAR ocorre apenas em memória cache L3, enquanto WAW ocorre apenas em SSDs NVMe.',
      'WAR e WAW só acontecem quando o computador não possui memória RAM.',
    ],
    correta: 1,
    explicacao:
      'Tanto WAR (antidependência) quanto WAW (dependência de saída) são dependências de nome (falsas): surgem apenas pela reutilização do mesmo nome de registrador arquitetural, podendo ser eliminadas por Register Renaming.',
  },
  {
    id: 'f10_q23',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como a técnica de Renomeação de Registradores (Register Renaming) elimina hazards falsos (WAR e WAW) em processadores fora de ordem?',
    alternativas: [
      'Apagando os registradores arquiteturais e usando apenas a pilha na memória RAM.',
      'Forçando todas as instruções a executarem estritamente em ordem sequencial.',
      'Mapeando os registradores arquiteturais visíveis ao software para um conjunto maior de registradores físicos internos, evitando conflitos de reutilização de nome.',
      'Substituindo todas as operações de escrita por instruções NOP.',
    ],
    correta: 2,
    explicacao:
      'Ao atribuir registradores físicos distintos para cada escrita em um mesmo registrador lógico (ex.: `R1` mapeado para `P12` e depois para `P19`), dependências falsas WAR e WAW desaparecem, liberando paralelismo.',
  },
  {
    id: 'f10_q24',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre o modo de endereçamento Direto e o modo de endereçamento Indireto em relação ao acesso à memória?',
    alternativas: [
      'No direto o dado está na instrução; no indireto o dado não pode ser lido.',
      'No indireto a CPU nunca acessa a memória principal; no direto ela acessa três vezes.',
      'Não há diferença: ambos requerem exatamente zero acessos à memória principal.',
      'No endereçamento direto a instrução contém o endereço exato do dado na memória; no indireto a instrução aponta para um local (memória ou registrador) que guarda o endereço efetivo do dado.',
    ],
    correta: 3,
    explicacao:
      'O endereçamento indireto funciona como um ponteiro: primeiro lê-se o endereço efetivo contido no registrador ou posição de memória apontada, e só então acessa-se o operando real.',
  },
  {
    id: 'f10_q25',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um preditor de desvios dinâmico baseado em contador saturado de 2 bits, por que ele costuma superar um preditor simples de 1 bit em laços de repetição (`for`/`while`)?',
    alternativas: [
      'Porque o contador de 2 bits exige duas falhas consecutivas para inverter sua predição, evitando errar duas vezes a cada reinício de um laço interno (na saída e na reentrada).',
      'Porque o contador de 2 bits consegue prever o futuro com 100% de precisão em qualquer programa.',
      'Porque o preditor de 1 bit só funciona para desvios incondicionais.',
      'Porque o contador de 2 bits elimina a necessidade de buscar instruções na cache L1i.',
    ],
    correta: 0,
    explicacao:
      'Em um laço aninhado, o preditor de 1 bit erra ao sair do laço e imediatamente muda para "não tomado", errando de novo na primeira iteração da próxima execução do laço. O de 2 bits permanece em "fracamente tomado" após 1 erro.',
  },
  {
    id: 'f10_q26',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a função do BTB (Branch Target Buffer) na arquitetura de um processador com pipeline?',
    alternativas: [
      'Armazenar temporariamente arquivos baixados da internet.',
      'Manter uma pequena cache indexada pelo endereço da instrução de desvio que fornece rapidamente o endereço de destino previsto já durante o estágio de Fetch (IF).',
      'Substituir a ULA no cálculo de multiplicações matriciais.',
      'Gerenciar o controle de velocidade das ventoinhas do gabinete.',
    ],
    correta: 1,
    explicacao:
      'Saber apenas se o desvio será tomado não basta no estágio IF: é preciso saber *para onde* saltar. O BTB armazena o endereço-alvo (target PC) de desvios recentes para evitar atraso no cálculo do destino.',
  },
  {
    id: 'f10_q27',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Um programa possui 1 milhão de instruções, executa com CPI médio igual a 2,0 em um processador com frequência de clock de 2 GHz (período de 0,5 ns). Qual é o tempo total de CPU gasto na execução?',
    alternativas: [
      '0,5 milissegundo',
      '2,0 milissegundos',
      '1,0 milissegundo',
      '4,0 milissegundos',
    ],
    correta: 2,
    explicacao:
      'Usando a equação clássica: Tempo = IC × CPI / Frequência = (10^6 × 2,0) / (2 × 10^9 Hz) = 2×10^6 / 2×10^9 = 10^-3 s = 1,0 milissegundo.',
  },
  {
    id: 'f10_q28',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o papel do ROB (Reorder Buffer — Buffer de Reordenamento) em um processador com execução fora de ordem e especulativa?',
    alternativas: [
      'Reorganizar as pastas do sistema de arquivos no SSD.',
      'Armazenar exclusivamente os endereços MAC das placas de rede.',
      'Acelerar a gravação de setores defeituosos em discos magnéticos.',
      'Garantir que as instruções executadas fora de ordem atualizem o estado arquitetural (commit) estritamente na ordem original do programa, possibilitando exceções precisas e recuperação limpa de especulações incorretas.',
    ],
    correta: 3,
    explicacao:
      'O ROB funciona como uma fila circular: instruções entram em ordem, podem concluir a execução fora de ordem, mas só fazem commit (retiram-se) quando chegam ao topo da fila sem exceções ou mispredictions anteriores.',
  },
  {
    id: 'f10_q29',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na etapa de Decodificação (Decode / ID), qual é a diferença principal entre uma Unidade de Controle Hardwired (cabeada) e uma Unidade de Controle Microprogramada?',
    alternativas: [
      'A hardwired gera sinais de controle diretamente por lógica combinacional dedicada (mais rápida), enquanto a microprogramada lê sequências de microinstruções em uma memória interna de controle (mais flexível para instruções complexas).',
      'A microprogramada não utiliza energia elétrica, enquanto a hardwired depende de software em Python.',
      'A hardwired só existe em sistemas operacionais Linux, e a microprogramada apenas em Windows.',
      'A microprogramada elimina a etapa de execução da ULA.',
    ],
    correta: 0,
    explicacao:
      'Controle hardwired (típico de RISC) prioriza velocidade com circuitos lógicos fixos; controle microprogramado (usado historicamente em CISC e em instruções complexas x86) facilita implementar operações longas e até atualizações via microcódigo.',
  },
  {
    id: 'f10_q30',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como os processadores x86 modernos (arquitetura CISC externamente) conseguem aproveitar pipelines profundos e técnicas superescalares típicas de arquiteturas RISC?',
    alternativas: [
      'Desativando o suporte a instruções x86 antigas e executando apenas bytecode Java.',
      'Decodificando instruções x86 complexas de tamanho variável em micro-operações internas simples e uniformes (µOps) executadas por um núcleo de execução estilo RISC.',
      'Aumentando a duração do ciclo de clock para 1 segundo por instrução.',
      'Transferindo toda a decodificação de instruções para a placa de vídeo dedicada.',
    ],
    correta: 1,
    explicacao:
      'Desde o Pentium Pro / K5, CPUs x86 mantêm a ISA CISC na interface externa, mas traduzem instruções complexas em µOps internas simples (frequentemente armazenadas em uma µOp cache) para execução superescalar fora de ordem.',
  },
  {
    id: 'f10_q31',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um processador não-pipelined onde cada instrução leva 5 ns para completar, se o caminho de dados for dividido perfeitamente em 5 estágios balanceados de 1 ns cada (desprezando overhead), qual será o ganho de vazão (speedup ideal) em regime permanente?',
    alternativas: [
      '2 vezes',
      '10 vezes',
      '5 vezes',
      'Não há ganho de vazão, apenas aumento de consumo.',
    ],
    correta: 2,
    explicacao:
      'Em um pipeline ideal de K estágios balanceados e sem hazards, o speedup máximo de throughput tende a K (neste caso, 5×: conclui-se 1 instrução a cada 1 ns em vez de 1 a cada 5 ns).',
  },
  {
    id: 'f10_q32',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o "endereçamento relativo ao PC" (PC-relative addressing) é amplamente utilizado em instruções de desvio condicional e saltos curtos?',
    alternativas: [
      'Porque permite acessar diretamente setores de discos rígidos externos.',
      'Porque exige que todo o programa fique fixo no endereço 0 da memória RAM.',
      'Porque dispensa a atualização do Contador de Programa após o desvio.',
      'Porque especifica o destino como um deslocamento (offset) somado ao PC atual, facilitando código independente de posição e economizando bits na instrução.',
    ],
    correta: 3,
    explicacao:
      'A maioria dos desvios salta para endereços próximos (laços e condicionais). Usar um deslocamento curto relativo ao PC reduz o tamanho do campo de endereço na instrução e torna o código realocável.',
  },
  {
    id: 'f10_q33',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o principal risco de criar pipelines excessivamente profundos (superpipelining extremo, como 30 ou mais estágios)?',
    alternativas: [
      'O aumento da penalidade de flush em caso de branch misprediction, maior overhead relativo dos latches de estágio e maior complexidade/consumo da rede de forwarding e distribuição de clock.',
      'A redução automática do tamanho dos registradores de 64 bits para 8 bits.',
      'A impossibilidade de executar qualquer instrução aritmética de soma.',
      'A eliminação completa da necessidade de memória cache L1.',
    ],
    correta: 0,
    explicacao:
      'Pipelines muito profundos elevam a frequência de clock, mas cada erro de predição de desvio desperdiça dezenas de ciclos, além de crescerem a potência dissipada e o peso relativo do atraso dos registradores intermediários.',
  },
  {
    id: 'f10_q34',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel dos registradores internos MAR (Memory Address Register) e MBR/MDR (Memory Buffer/Data Register) no ciclo de instrução?',
    alternativas: [
      'Armazenar apenas o nome do usuário logado e a hora do sistema.',
      'O MAR retém o endereço de memória a ser lido ou escrito no barramento de endereços, enquanto o MBR/MDR retém temporariamente o dado ou instrução transferido pelo barramento de dados.',
      'Ambos executam operações trigonométricas em ponto flutuante.',
      'O MAR armazena o opcode decodificado, enquanto o MBR substitui o Contador de Programa.',
    ],
    correta: 1,
    explicacao:
      'O MAR faz a interface da CPU com o barramento de endereços e o MBR/MDR faz a interface com o barramento de dados durante operações de busca de instrução, leitura e escrita em memória.',
  },
  {
    id: 'f10_q35',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em compiladores otimizadores voltados para processadores com pipeline, como o "escalonamento de instruções" (Instruction Scheduling) ajuda a reduzir stalls?',
    alternativas: [
      'Substituindo todas as operações de memória por constantes fixas iguais a zero.',
      'Aumentando artificialmente o número de desvios condicionais dentro de laços.',
      'Reordenando instruções independentes no código compilado para preencher ciclos entre uma instrução produtora lenta (como um `LOAD`) e a instrução consumidora dependente.',
      'Desativando a unidade de forwarding do processador via software.',
    ],
    correta: 2,
    explicacao:
      'O compilador identifica instruções sem dependência de dados e as move para os espaços onde haveria bolhas (como logo após um `LOAD`), mantendo o pipeline produtivo sem alterar a lógica do programa.',
  },
  {
    id: 'f10_q36',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é a técnica de "predição estática de desvio" do tipo BTFNT (Backward Taken, Forward Not Taken)?',
    alternativas: [
      'Uma técnica que só executa instruções de trás para frente no código.',
      'Um circuito dinâmico que armazena o histórico dos últimos 10 milhões de desvios.',
      'Uma política que nunca toma nenhum desvio condicional, mesmo em laços.',
      'Uma heurística simples que prevê como "tomados" desvios para endereços anteriores (típicos de laços de repetição) e como "não tomados" desvios para endereços posteriores (típicos de blocos `if` de exceção).',
    ],
    correta: 3,
    explicacao:
      'Sem tabelas dinâmicas, a heurística BTFNT explora o padrão natural dos programas: saltos para trás costumam fechar laços (tomados na maioria das vezes) e saltos para frente costumam pular ramos menos frequentes.',
  },
  {
    id: 'f10_q37',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em processadores que implementam o algoritmo de Tomasulo para execução fora de ordem, qual é a função das Estações de Reserva (Reservation Stations)?',
    alternativas: [
      'Armazenar instruções despachadas junto com seus operandos (ou tags das instruções que os produzirão), aguardando até que todos os dados estejam prontos para disparar na unidade funcional.',
      'Guardar cópias de segurança do sistema operacional caso falte energia.',
      'Substituir o barramento de endereços durante operações de entrada e saída.',
      'Decodificar sinais analógicos de áudio recebidos pelo microfone.',
    ],
    correta: 0,
    explicacao:
      'As estações de reserva desacoplam o despacho da execução: cada instrução espera na estação até receber seus operandos pelo Common Data Bus (CDB), implementando renomeação implícita e disparo orientado a dados.',
  },
  {
    id: 'f10_q38',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre com o Contador de Programa (PC) durante a execução bem-sucedida de uma instrução de desvio incondicional (`JUMP` / `JMP`)?',
    alternativas: [
      'O PC é zerado permanentemente até que o computador seja reiniciado.',
      'O PC é sobrescrito com o endereço de destino especificado pela instrução de salto, alterando o fluxo sequencial normal de busca.',
      'O PC mantém o mesmo endereço da instrução `JMP` para executá-la infinitamente.',
      'O PC é transferido para a memória ROM e não pode mais ser incrementado.',
    ],
    correta: 1,
    explicacao:
      'Diferentemente de instruções sequenciais (que apenas somam o tamanho da instrução ao PC), um salto altera o PC diretamente para o endereço-alvo, mudando de onde a próxima instrução será buscada.',
  },
  {
    id: 'f10_q39',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que arquiteturas RISC clássicas adotam instruções de tamanho fixo (por exemplo, sempre 32 bits)?',
    alternativas: [
      'Porque processadores RISC não conseguem somar números maiores que 32.',
      'Porque memórias RAM não aceitam instruções de outros tamanhos.',
      'Porque o tamanho fixo simplifica o cálculo do próximo PC (PC + 4) e permite decodificação rápida e paralela em um único ciclo de pipeline.',
      'Porque instruções de tamanho fixo dispensam o uso de memória cache.',
    ],
    correta: 2,
    explicacao:
      'Com tamanho fixo e campos em posições padronizadas, a CPU sabe exatamente onde começa a próxima instrução e pode ler os registradores-fonte antes mesmo de terminar toda a decodificação do opcode.',
  },
  {
    id: 'f10_q40',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que significa o conceito de "exceção precisa" (Precise Exception) em um processador com pipeline ou execução fora de ordem?',
    alternativas: [
      'Uma exceção que só acontece em operações com números decimais de alta precisão.',
      'Uma exceção que ignora todas as instruções anteriores e trava o sistema.',
      'Uma exceção que ocorre apenas quando o usuário pressiona uma tecla específica.',
      'A garantia de que, ao ocorrer uma exceção em uma instrução I, todas as instruções anteriores a I tenham concluído seus efeitos arquiteturais e nenhuma instrução posterior a I tenha alterado o estado visível.',
    ],
    correta: 3,
    explicacao:
      'Exceções precisas são indispensáveis para mecanismos como memória virtual (page faults) e depuração: o sistema operacional precisa saber exatamente qual instrução falhou para tratar e retomar a execução.',
  },
  {
    id: 'f10_q41',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No modo de endereçamento "Base + Deslocamento" (ou Indexado, muito usado em `LOAD`/`STORE` como `LW R1, 16(R2)`), como é calculado o endereço efetivo na memória?',
    alternativas: [
      'Somando o conteúdo do registrador base (`R2`) ao valor imediato de deslocamento (`16`).',
      'Multiplicando o opcode da instrução pelo número de núcleos da CPU.',
      'Dividindo o conteúdo de `R1` pelo endereço do Contador de Programa.',
      'Usando diretamente o valor `16` e ignorando completamente o registrador `R2`.',
    ],
    correta: 0,
    explicacao:
      'O modo base + deslocamento é ideal para acessar campos de estruturas (`struct`), variáveis locais na pilha (`SP + offset`) e elementos de vetores em memória.',
  },
  {
    id: 'f10_q42',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em arquiteturas RISC mais antigas (como MIPS clássico e SPARC), qual era o conceito de "Branch Delay Slot" (slot de atraso de desvio)?',
    alternativas: [
      'Um intervalo de 1 segundo em que o monitor permanece apagado.',
      'A posição de instrução imediatamente seguinte a um desvio, que é sempre executada pelo pipeline independentemente de o desvio ser tomado ou não, aproveitando o ciclo que seria perdido.',
      'Um espaço reservado na memória flash para guardar a senha da BIOS.',
      'Um erro de fabricação que impedia o uso de desvios condicionais.',
    ],
    correta: 1,
    explicacao:
      'O compilador tentava mover uma instrução útil (que precisaria executar de qualquer modo) para o delay slot logo após o desvio; se não encontrasse nenhuma, preenchia o slot com um NOP.',
  },
  {
    id: 'f10_q43',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a relação matemática entre IPC (Instruções por Ciclo) e CPI (Ciclos por Instrução)?',
    alternativas: [
      'IPC = CPI × Frequência de Clock',
      'IPC = CPI + 1',
      'IPC = 1 / CPI (são grandezas inversas).',
      'IPC = CPI²',
    ],
    correta: 2,
    explicacao:
      'IPC é o inverso do CPI. Por exemplo, se um processador superescalar executa em média 2,5 instruções por ciclo (IPC = 2,5), seu CPI médio é 1 / 2,5 = 0,4 ciclos por instrução.',
  },
  {
    id: 'f10_q44',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que ocorre em um pipeline quando uma instrução `STORE` (escrita em memória) atinge o estágio WB (Write-Back) no pipeline clássico de 5 estágios?',
    alternativas: [
      'Ela sobrescreve o Contador de Programa com o dado armazenado.',
      'Ela realiza novamente a soma do endereço na ULA.',
      'Ela busca a próxima instrução na memória principal.',
      'Nada é gravado no banco de registradores, pois a operação de escrita na memória já foi concluída no estágio MEM.',
    ],
    correta: 3,
    explicacao:
      'Instruções `STORE` escrevem na memória durante o estágio MEM e não produzem resultado para o banco de registradores; portanto, o estágio WB fica inativo (sinal RegWrite desativado) para elas.',
  },
  {
    id: 'f10_q45',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a ideia central por trás da execução especulativa (Speculative Execution) combinada com vulnerabilidades de canal lateral como Spectre?',
    alternativas: [
      'Instruções executadas especulativamente antes da resolução de um desvio são descartadas do estado arquitetural se a predição falhar, mas podem deixar rastros microarquiteturais (como alterações na cache) exploráveis por medições de tempo.',
      'A execução especulativa grava senhas em texto puro diretamente no arquivo de página do disco.',
      'A execução especulativa desativa a criptografia HTTPS das placas de rede.',
      'O ataque Spectre só afeta processadores que não possuem nenhum tipo de pipeline.',
    ],
    correta: 0,
    explicacao:
      'Embora o flush do pipeline desfaça efeitos em registradores e memória, alterações colaterais na cache L1 feitas durante a execução especulativa permanecem, permitindo ataques de temporização (side-channel).',
  },
  {
    id: 'f10_q46',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Durante o estágio de Decodificação (ID) do pipeline clássico de 5 estágios, além de interpretar o opcode, qual outra tarefa importante costuma ocorrer em paralelo?',
    alternativas: [
      'A escrita definitiva do resultado final na memória RAM.',
      'A leitura dos valores dos registradores-fonte no banco de registradores e a extensão de sinal de constantes imediatas.',
      'A formatação dos setores livres do SSD.',
      'O envio de pacotes Ethernet pela placa de rede.',
    ],
    correta: 1,
    explicacao:
      'Em pipelines RISC, o estágio ID decodifica os sinais de controle ao mesmo tempo em que lê os dois registradores-fonte especificados na instrução e estende o sinal do campo imediato para 32/64 bits.',
  },
  {
    id: 'f10_q47',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como o banco de registradores evita um hazard estrutural quando uma instrução no estágio WB precisa escrever em um registrador no mesmo ciclo em que outra instrução no estágio ID precisa ler esse mesmo registrador?',
    alternativas: [
      'Bloqueando o acesso ao banco de registradores por 10 ciclos.',
      'Descartando a escrita do estágio WB.',
      'Realizando a escrita na primeira metade do ciclo de clock e a leitura na segunda metade do ciclo (ou usando bypass interno no banco de registradores).',
      'Transferindo o valor pelo barramento SATA.',
    ],
    correta: 2,
    explicacao:
      'A convenção clássica de acesso em meio ciclo (escrita na borda de subida / primeira metade, leitura na segunda metade) ou forwarding interno garante que ID leia o valor atualizado escrito por WB no mesmo ciclo.',
  },
  {
    id: 'f10_q48',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em preditores dinâmicos de desvios modernos (como gshare e TAGE), o que significa "predição correlacionada" (usando Histórico Global de Desvios)?',
    alternativas: [
      'Prever todos os desvios usando apenas o endereço IP do servidor.',
      'Consultar o usuário antes de cada instrução condicional.',
      'Alternar rigidamente entre tomado e não tomado a cada ciclo de clock.',
      'Usar o resultado recente de desvios anteriores (histórico global) combinado com o PC do desvio atual para identificar correlações entre condições relacionadas no código.',
    ],
    correta: 3,
    explicacao:
      'Muitas vezes o resultado de um `if` depende diretamente do resultado de `if`s executados logo antes. Combinar o histórico global de desvios (GHR) com o PC permite taxas de acerto superiores a 95%.',
  },
  {
    id: 'f10_q49',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença principal entre a arquitetura de conjunto de instruções Load/Store (típica de RISC) e arquiteturas Registrador-Memória (como x86) durante o ciclo de instrução?',
    alternativas: [
      'Em Load/Store, apenas instruções dedicadas de leitura e escrita acessam a memória, enquanto operações da ULA atuam somente sobre registradores; em Registrador-Memória, instruções aritméticas podem operar diretamente com um operando na memória.',
      'Em Load/Store, não existem registradores internos na CPU.',
      'Em Registrador-Memória, a CPU não consegue executar somas nem subtrações.',
      'Em Load/Store, o processador não possui estágio de busca (Fetch).',
    ],
    correta: 0,
    explicacao:
      'Restringir o acesso à memória apenas a `LOAD` e `STORE` simplifica enormemente o pipeline e a temporização das instruções aritméticas nas arquiteturas RISC.',
  },
  {
    id: 'f10_q50',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é a técnica de "Execução Predicada" (Predication / Conditional Move — `CMOV`) usada para mitigar hazards de controle?',
    alternativas: [
      'Transformar todos os laços em funções recursivas infinitas.',
      'Converter pequenos desvios condicionais (`if/else` curtos) em instruções condicionais sem salto, eliminando o risco de misprediction e flush do pipeline.',
      'Aumentar a latência da memória RAM para dar tempo ao preditor.',
      'Desativar o estágio de decodificação durante desvios.',
    ],
    correta: 1,
    explicacao:
      'Em vez de saltar sobre um pequeno trecho (arriscando uma cara misprediction em desvios imprevisíveis), instruções predicadas como `CMOV` executam o cálculo e só gravam o destino se a condição for verdadeira.',
  },
  {
    id: 'f10_q51',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um ciclo de instrução, qual é a diferença entre uma "Interrupção" (Interrupt) externa e uma "Exceção" (Exception / Trap) interna?',
    alternativas: [
      'Interrupções só ocorrem em linguagens interpretadas, enquanto exceções só ocorrem em hardware analógico.',
      'Exceções são sempre geradas pelo teclado, e interrupções pela divisão por zero.',
      'Interrupções são eventos assíncronos gerados por dispositivos externos à instrução atual (ex.: temporizador, placa de rede), enquanto exceções são eventos síncronos provocados pela própria instrução em execução (ex.: divisão por zero, page fault).',
      'Não há diferença: ambos desligam a fonte de alimentação do computador.',
    ],
    correta: 2,
    explicacao:
      'Exceções decorrem diretamente da instrução corrente (síncronas e reproduzíveis naquele ponto do código); interrupções chegam de fora da CPU em momentos arbitrários (assíncronas).',
  },
  {
    id: 'f10_q52',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Um processador com pipeline tem CPI base igual a 1,0. Sabe-se que 20% das instruções executadas são desvios condicionais, o preditor erra em 10% desses desvios e cada erro custa 15 ciclos de penalidade (flush). Qual será o CPI efetivo?',
    alternativas: [
      '1,00',
      '1,15',
      '2,50',
      '1,30',
    ],
    correta: 3,
    explicacao:
      'A penalidade média por instrução é: 0,20 (fração de desvios) × 0,10 (taxa de erro) × 15 (ciclos de penalidade) = 0,30 ciclos. Somando ao CPI base (1,0), temos CPI efetivo = 1,30.',
  },
  {
    id: 'f10_q53',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura de um processador, o que diferencia o paralelismo em nível de instrução (ILP — Instruction-Level Parallelism) do paralelismo em nível de thread (TLP)?',
    alternativas: [
      'ILP explora a execução simultânea de múltiplas instruções dentro de um mesmo fluxo sequencial (via pipeline, superescalaridade e OoO), enquanto TLP executa múltiplos fluxos independentes de instruções (threads) simultaneamente (via SMT ou múltiplos núcleos).',
      'ILP só funciona em computadores com mais de 64 núcleos físicos.',
      'TLP significa executar apenas uma instrução por vez sem pipeline.',
      'ILP é implementado exclusivamente na placa de vídeo e nunca na CPU.',
    ],
    correta: 0,
    explicacao:
      'ILP extrai paralelismo de uma única thread usando técnicas microarquiteturais no ciclo de instrução; TLP aproveita múltiplas threads concorrentes (como Hyper-Threading/SMT e multi-core).',
  },
  {
    id: 'f10_q54',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é o recurso SMT (Simultaneous Multithreading, como Intel Hyper-Threading) em relação aos estágios de um pipeline superescalar?',
    alternativas: [
      'Duplicar fisicamente todas as ULAs e memórias cache de um núcleo para criar dois chips separados.',
      'Compartilhar as unidades de execução de um mesmo núcleo físico entre duas ou mais threads simultaneamente (com bancos de registradores e PCs duplicados), preenchendo slots ociosos do pipeline quando uma thread sofre stall.',
      'Reduzir a largura do pipeline para executar apenas 1 instrução a cada 4 ciclos.',
      'Desativar a predição de desvios para economizar energia em notebooks.',
    ],
    correta: 1,
    explicacao:
      'Em núcleos superescalares largos, muitas unidades funcionais ficam ociosas durante cache misses ou dependências de uma única thread. O SMT emite instruções de outra thread no mesmo ciclo para aproveitar melhor o hardware.',
  },
  {
    id: 'f10_q55',
    faseId: 'ciclo-instrucao',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um processador VLIW (Very Long Instruction Word), como se difere a detecção e o escalonamento de instruções paralelas em comparação a um processador superescalar dinâmico?',
    alternativas: [
      'No VLIW não existe compilador, pois o usuário digita cada sinal elétrico manualmente.',
      'No VLIW o processador sempre executa apenas 1 instrução por ciclo sem paralelismo.',
      'No VLIW o compilador agrupa estaticamente múltiplas operações independentes em uma única palavra de instrução longa, transferindo a complexidade do escalonamento do hardware para o software.',
      'No VLIW todas as instruções precisam acessar o disco rígido antes da decodificação.',
    ],
    correta: 2,
    explicacao:
      'Enquanto CPUs superescalares usam hardware complexo em tempo de execução para descobrir paralelismo, arquiteturas VLIW simplificam o hardware delegando ao compilador o empacotamento estático de operações paralelas.',
  },
];
