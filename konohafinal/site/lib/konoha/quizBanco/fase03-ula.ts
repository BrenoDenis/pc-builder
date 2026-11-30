import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_03: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // ATIVAS (20 perguntas: f03_q01 .. f03_q20)
  // =========================================================================
  {
    id: 'f03_q01',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quais são as duas classes fundamentais de operações executadas pela ULA (Unidade Lógica e Aritmética)?',
    alternativas: [
      'Leitura de setores de SSD e transmissão de pacotes Wi-Fi.',
      'Operações aritméticas (como adição e subtração) e operações lógicas bit a bit (como AND, OR, NOT, XOR e comparações).',
      'Apenas compactação de arquivos e criptografia de disco.',
      'Conversão de corrente alternada da rede elétrica em corrente contínua.',
    ],
    correta: 1,
    explicacao:
      'A ULA (ALU, Arithmetic Logic Unit) é o bloco digital da CPU responsável por cálculos aritméticos sobre inteiros e avaliações lógicas booleanas que sustentam desvios condicionais e manipulação de bits.',
  },
  {
    id: 'f03_q02',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Após realizar uma operação, a ULA atualiza bits especiais no Registrador de Estado (Flags). Qual é a função principal dessas flags?',
    alternativas: [
      'Expandir a capacidade total de armazenamento da memória RAM.',
      'Ajustar automaticamente a taxa de atualização do monitor.',
      'Indicar condições imediatas do resultado, como resultado igual a zero, sinal negativo, vai-um (Carry) ou estouro (Overflow).',
      'Regular a rotação das ventoinhas conectadas à placa-mãe.',
    ],
    correta: 2,
    explicacao:
      'As flags registram propriedades do último cálculo executado pela ULA (ZF, SF, CF, OF, PF), permitindo que a Unidade de Controle decida desvios condicionais como JZ, JNZ ou JG.',
  },
  {
    id: 'f03_q03',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual operação lógica bit a bit na ULA produz saída 1 SOMENTE quando ambos os bits de entrada são iguais a 1?',
    alternativas: [
      'OR (OU)',
      'NOT (NÃO)',
      'XOR (OU Exclusivo)',
      'AND (E)',
    ],
    correta: 3,
    explicacao:
      'A porta AND retorna 1 exclusivamente quando todas as suas entradas valem 1. Na programação de baixo nível, é muito usada com máscaras para isolar ou zerar bits específicos.',
  },
  {
    id: 'f03_q04',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Qual é o resultado da operação lógica XOR (OU Exclusivo) quando os dois bits de entrada são idênticos (0 XOR 0 ou 1 XOR 1)?',
    alternativas: [
      'Sempre retorna bit 0, pois a XOR só resulta em 1 quando as entradas diferem entre si.',
      'Sempre retorna bit 1.',
      'Ativa obrigatoriamente a flag de Overflow.',
      'Mantém o valor anterior armazenado no barramento de endereços.',
    ],
    correta: 0,
    explicacao:
      'A operação XOR resulta em 1 apenas quando exatamente uma entrada é 1. Por isso, executar XOR de um registrador consigo mesmo (ex.: XOR EAX, EAX) é uma forma rápida e compacta de zerá-lo.',
  },
  {
    id: 'f03_q05',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Para ativar (forçar para 1) bits específicos de um registrador sem alterar os demais bits, qual operação lógica da ULA é utilizada com uma máscara?',
    alternativas: [
      'AND (E) com bits 0 nas posições desejadas.',
      'NOT (NÃO) aplicada diretamente ao registrador inteiro.',
      'OR (OU) com bits 1 nas posições desejadas.',
      'Divisão inteira por 2.',
    ],
    correta: 2,
    explicacao:
      'Como X OR 1 = 1 e X OR 0 = X, aplicar OR com uma máscara contendo 1 apenas nos bits-alvo garante que eles sejam ligados enquanto os outros permanecem inalterados.',
  },
  {
    id: 'f03_q06',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'O que faz a operação lógica NOT (inversão bit a bit) sobre o valor binário de 8 bits 01011010?',
    alternativas: [
      'Desloca todos os bits uma posição para a esquerda.',
      'Retorna 10100101, trocando cada bit 0 por 1 e cada bit 1 por 0.',
      'Soma 1 ao valor sem alterar os bits intermediários.',
      'Zera os quatro bits mais significativos e mantém os demais.',
    ],
    correta: 1,
    explicacao:
      'A operação NOT gera o complemento de um (bitwise NOT), invertendo individualmente cada bit da palavra binária: 0 vira 1 e 1 vira 0.',
  },
  {
    id: 'f03_q07',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Quando a Zero Flag (ZF) é definida com valor 1 pela ULA?',
    alternativas: [
      'Quando o processador entra em modo de suspensão.',
      'Quando ambos os operandos de entrada são negativos.',
      'Quando ocorre uma divisão por um número par.',
      'Quando o resultado da operação realizada pela ULA é exatamente zero.',
    ],
    correta: 3,
    explicacao:
      'A Zero Flag (ZF) assume valor 1 sempre que todos os bits do resultado produzido pela ULA são iguais a zero, sendo fundamental para testar igualdade após comparações.',
  },
  {
    id: 'f03_q08',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como a maioria das ULAs executa a subtração (A - B) reutilizando o mesmo circuito somador?',
    alternativas: [
      'Somando A ao complemento de dois de B (invertendo os bits de B e somando 1).',
      'Multiplicando B por zero e descartando o operando A.',
      'Convertendo A e B para texto ASCII antes de subtrair.',
      'Enviando a operação para a placa de vídeo resolver.',
    ],
    correta: 0,
    explicacao:
      'No sistema de complemento de dois, -B equivale a (~B + 1). Assim, a ULA inverte os bits de B e injeta 1 na entrada Carry-In do somador, realizando A - B sem precisar de um circuito subtrator separado.',
  },
  {
    id: 'f03_q09',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença fundamental entre um Meio-Somador (Half-Adder) e um Somador Completo (Full-Adder)?',
    alternativas: [
      'O Meio-Somador soma números decimais e o Somador Completo soma hexadecimais.',
      'O Somador Completo possui uma terceira entrada para o vai-um anterior (Carry-In), permitindo encadear somadores de múltiplos bits.',
      'O Meio-Somador consome o dobro de transistores do Somador Completo.',
      'O Somador Completo não produz sinal de Carry-Out na saída.',
    ],
    correta: 1,
    explicacao:
      'O Half-Adder soma apenas dois bits (A e B), gerando Soma e Carry-Out. O Full-Adder adiciona a entrada Carry-In (Cin), o que permite ligá-los em cascata para somar palavras de 8, 32 ou 64 bits.',
  },
  {
    id: 'f03_q10',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em um Meio-Somador (Half-Adder) de 1 bit, quais duas portas lógicas geram respectivamente a saída de Soma (S) e a saída de Vai-um (Carry)?',
    alternativas: [
      'OR para Soma e NOT para Carry.',
      'AND para Soma e XOR para Carry.',
      'NOR para Soma e NAND para Carry.',
      'XOR para Soma e AND para Carry.',
    ],
    correta: 3,
    explicacao:
      'Na adição de dois bits A e B: 1 + 1 resulta em Soma = 0 e Carry = 1, enquanto 1 + 0 resulta em Soma = 1 e Carry = 0. Esse comportamento corresponde exatamente a S = A XOR B e Carry = A AND B.',
  },
  {
    id: 'f03_q11',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que um somador do tipo Ripple-Carry (propagação em cascata) se torna lento em ULAs de 32 ou 64 bits?',
    alternativas: [
      'Porque ele precisa gravar cada bit intermediário no SSD antes de prosseguir.',
      'Porque ele só funciona com números de ponto flutuante.',
      'Porque cada estágio precisa aguardar o bit de Carry-Out do estágio anterior se propagar sequencialmente do LSB até o MSB.',
      'Porque ele exige dois ciclos de clock diferentes para cada bit somado.',
    ],
    correta: 2,
    explicacao:
      'No Ripple-Carry Adder, o atraso cresce linearmente com o número de bits, pois o bit mais significativo só estabiliza depois que o vai-um atravessa todos os somadores completos anteriores.',
  },
  {
    id: 'f03_q12',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual técnica de circuito somador reduz drasticamente o atraso de propagação calculando antecipadamente os sinais de vai-um em paralelo?',
    alternativas: [
      'Somador Carry-Lookahead (CLA)',
      'Somador de Disco Magnético',
      'Somador Serial de 1 bit',
      'Registrador de Deslocamento Linear',
    ],
    correta: 0,
    explicacao:
      'O Carry-Lookahead Adder (CLA) usa lógica combinacional extra (sinais Generate e Propagate) para determinar os carries de vários bits simultaneamente, reduzindo o atraso de O(n) para O(log n).',
  },
  {
    id: 'f03_q13',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Deslocar os bits de um número inteiro positivo 1 posição para a esquerda (Shift Left — SHL) equivale aritmeticamente a qual operação (sem ocorrer estouro)?',
    alternativas: [
      'Dividir o número por 2.',
      'Somar 10 ao número.',
      'Inverter o sinal do número.',
      'Multiplicar o número por 2.',
    ],
    correta: 3,
    explicacao:
      'Na base binária, cada posição à esquerda vale o dobro da anterior. Assim, um deslocamento de k bits à esquerda equivale a multiplicar por 2^k, executando muito mais rápido que uma multiplicação genérica.',
  },
  {
    id: 'f03_q14',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre o deslocamento lógico à direita (SHR) e o deslocamento aritmético à direita (SAR)?',
    alternativas: [
      'O SHR só funciona em CPUs de 64 bits e o SAR só em CPUs de 8 bits.',
      'O SHR sempre insere 0 no bit mais significativo; o SAR replica o bit de sinal original para preservar o sinal de números negativos.',
      'O SAR insere sempre o bit 1 à esquerda, independentemente do sinal.',
      'Não há diferença prática entre os dois deslocamentos.',
    ],
    correta: 1,
    explicacao:
      'Ao dividir inteiros com sinal em complemento de dois por potências de 2, é preciso manter o bit de sinal (MSB) no lugar. O SAR copia o MSB para a vaga aberta, enquanto o SHR preenche com 0.',
  },
  {
    id: 'f03_q15',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma operação de rotação de bits (ROL ou ROR), o que acontece com o bit que sai por uma extremidade do registrador?',
    alternativas: [
      'Ele é reinserido na extremidade oposta do registrador (ou através da Carry Flag), sem perda de informação.',
      'Ele é descartado permanentemente e substituído por zero.',
      'Ele é gravado diretamente na memória cache L3.',
      'Ele causa uma interrupção de hardware na CPU.',
    ],
    correta: 0,
    explicacao:
      'Diferente do shift, a rotação trata o registrador de forma circular: os bits que saem por um lado retornam pelo outro, sendo muito útil em algoritmos de criptografia e cálculo de hashes.',
  },
  {
    id: 'f03_q16',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual componente interno da ULA seleciona qual resultado (soma, AND, OR, XOR, shift etc.) será encaminhado para a saída principal?',
    alternativas: [
      'Um capacitor eletrolítico de filtragem.',
      'O controlador PCI Express.',
      'Um Multiplexador (MUX) controlado pelos sinais de operação enviados pela Unidade de Controle.',
      'O chip da BIOS/UEFI.',
    ],
    correta: 2,
    explicacao:
      'Na ULA combinacional, diversos subcircuitos podem computar resultados em paralelo; um multiplexador (MUX) usa os bits de controle (ALUOp) para selecionar exatamente a saída da operação solicitada.',
  },
  {
    id: 'f03_q17',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre a Carry Flag (CF) e a Overflow Flag (OF) em operações aritméticas da ULA?',
    alternativas: [
      'CF só existe em multiplicações e OF só existe em operações lógicas NOT.',
      'OF indica que o resultado é zero e CF indica que o resultado é par.',
      'Ambas têm exatamente o mesmo significado e sempre assumem o mesmo valor.',
      'CF indica estouro em operações sem sinal (unsigned); OF indica estouro de representação em operações com sinal (signed) em complemento de dois.',
    ],
    correta: 3,
    explicacao:
      'A Carry Flag sinaliza transporte para fora do bit mais significativo (crucial para números sem sinal). A Overflow Flag dispara quando somar dois positivos gera resultado negativo ou somar dois negativos gera positivo.',
  },
  {
    id: 'f03_q18',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'basico',
    enunciado:
      'Para cálculos de alta precisão com números reais (com casas decimais, como 3,14159 ou notação científica), qual unidade especializada complementa a ULA inteira?',
    alternativas: [
      'Controlador SATA.',
      'Unidade de Ponto Flutuante (FPU — Floating-Point Unit).',
      'Unidade de Gerenciamento de Energia (PMIC).',
      'Placa de rede Gigabit.',
    ],
    correta: 1,
    explicacao:
      'A ULA tradicional opera sobre inteiros. Cálculos com números reais segundo o padrão IEEE 754 são executados pela FPU, integrada aos núcleos das CPUs modernas.',
  },
  {
    id: 'f03_q19',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que significam as instruções SIMD (como SSE, AVX em x86 ou NEON em ARM) presentes nas unidades de execução modernas?',
    alternativas: [
      'Slow Instruction, Minimal Data: modo de economia que desliga a ULA.',
      'System Interface for Memory Devices: padrão de encaixe de pentes DDR5.',
      'Single Instruction, Multiple Data: uma única instrução aplica a mesma operação simultaneamente sobre vários elementos em registradores vetoriais.',
      'Serial Input for Motherboard Drivers: barramento de áudio integrado.',
    ],
    correta: 2,
    explicacao:
      'Com SIMD, uma única instrução pode somar ou multiplicar 4, 8 ou 16 números em paralelo dentro de registradores largos (128, 256 ou 512 bits), acelerando multimídia, jogos e IA.',
  },
  {
    id: 'f03_q20',
    faseId: 'ula',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como a instrução de comparação (CMP A, B) costuma ser implementada internamente na ULA?',
    alternativas: [
      'Executando a subtração A - B para atualizar as flags de estado (ZF, SF, CF, OF), mas descartando o resultado sem sobrescrever A.',
      'Copiando o valor de B por cima do registrador A.',
      'Multiplicando A por B e verificando se o produto é ímpar.',
      'Invertendo todos os bits da memória cache L1.',
    ],
    correta: 0,
    explicacao:
      'CMP realiza A - B internamente na ULA apenas para ajustar as flags: se A == B, ZF vira 1; se A < B, as flags de sinal/carry/overflow indicam a relação, preservando intactos os registradores originais.',
  },

  // =========================================================================
  // RESERVADAS (35 perguntas: f03_q21 .. f03_q55)
  // =========================================================================
  {
    id: 'f03_q21',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que indica a Sign Flag (SF) após uma operação aritmética com sinal na ULA?',
    alternativas: [
      'Se o número é divisível por 10.',
      'O valor do bit mais significativo (MSB) do resultado, indicando se o número é negativo (1) ou não negativo (0).',
      'A quantidade total de bits iguais a 1 no registrador.',
      'Se a instrução veio da memória RAM ou do SSD.',
    ],
    correta: 1,
    explicacao:
      'Na representação em complemento de dois, o bit mais significativo (MSB) funciona como bit de sinal: 1 representa valor negativo e 0 representa zero ou positivo. A Sign Flag simplesmente espelha esse bit.',
  },
  {
    id: 'f03_q22',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura x86, o que a Parity Flag (PF) verifica no resultado produzido pela ULA?',
    alternativas: [
      'Se o resultado total é um número par na base decimal.',
      'Se os dois operandos de entrada eram idênticos.',
      'Se o byte menos significativo do resultado possui uma quantidade par de bits iguais a 1.',
      'Se a tensão de alimentação da CPU está estabilizada.',
    ],
    correta: 2,
    explicacao:
      'A Parity Flag (PF) assume 1 quando o número de bits 1 nos 8 bits menos significativos do resultado é par (paridade par), recurso historicamente útil na detecção simples de erros de transmissão.',
  },
  {
    id: 'f03_q23',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Por que a ULA é classificada como um circuito digital combinacional e não sequencial?',
    alternativas: [
      'Porque ela só consegue executar uma única instrução por segundo.',
      'Porque ela combina energia solar e elétrica.',
      'Porque ela armazena permanentemente o sistema operacional.',
      'Porque ela não possui elementos internos de memória de estado; suas saídas dependem exclusivamente das entradas e dos sinais de controle atuais.',
    ],
    correta: 3,
    explicacao:
      'Circuitos combinacionais produzem saídas puramente em função das entradas presentes. Quem guarda os operandos e os resultados antes e depois da ULA são os registradores (circuitos sequenciais).',
  },
  {
    id: 'f03_q24',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão IEEE 754 usado pelas FPUs, quais são os três campos que compõem a representação binária de um número de ponto flutuante?',
    alternativas: [
      'Bit de sinal, expoente (com viés/bias) e mantissa (ou significando).',
      'Prefixo, sufixo e checksum.',
      'Parte inteira em ASCII, ponto decimal e parte fracionária.',
      'Endereço de memória, tamanho do bloco e flag de paridade.',
    ],
    correta: 0,
    explicacao:
      'Um número IEEE 754 (como float de 32 bits: 1 bit de sinal, 8 de expoente e 23 de mantissa) representa valores em notação científica binária, cobrindo magnitudes muito pequenas até gigantescas.',
  },
  {
    id: 'f03_q25',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a principal diferença entre ponto flutuante de precisão simples (32 bits / float) e precisão dupla (64 bits / double) na FPU?',
    alternativas: [
      'Precisão simples só representa números negativos e precisão dupla só representa positivos.',
      'Precisão dupla não utiliza o padrão IEEE 754.',
      'Precisão dupla oferece muito mais bits para expoente e mantissa, garantindo maior alcance numérico e menos erro de arredondamento.',
      'Precisão simples exige o dobro de espaço na memória RAM.',
    ],
    correta: 2,
    explicacao:
      'O formato double (64 bits) dedica 11 bits ao expoente e 52 à mantissa (cerca de 15-17 dígitos decimais significativos), enquanto o float (32 bits) tem ~7 dígitos, sendo essencial em simulações científicas.',
  },
  {
    id: 'f03_q26',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que as portas lógicas NAND e NOR são chamadas de "portas universais" na construção de circuitos como a ULA?',
    alternativas: [
      'Porque funcionam em qualquer voltagem entre 1 V e 220 V.',
      'Porque qualquer outra porta lógica (NOT, AND, OR, XOR) pode ser construída combinando apenas portas NAND (ou apenas portas NOR).',
      'Porque substituem completamente a necessidade de memória RAM.',
      'Porque operam apenas com sinais analógicos.',
    ],
    correta: 1,
    explicacao:
      'Pelas leis de De Morgan e álgebra booleana, toda função lógica pode ser sintetizada exclusivamente a partir de portas NAND ou exclusivamente a partir de portas NOR, simplificando a fabricação CMOS.',
  },
  {
    id: 'f03_q27',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é a faixa de números inteiros representáveis em 8 bits usando complemento de dois (com sinal)?',
    alternativas: [
      'De 0 até 255.',
      'De -127 até +127.',
      'De -256 até +255.',
      'De -128 até +127.',
    ],
    correta: 3,
    explicacao:
      'Com n bits em complemento de dois, a faixa vai de -2^(n-1) até 2^(n-1) - 1. Para 8 bits, isso corresponde exatamente a -128 até +127, sem desperdício de código para "zero negativo".',
  },
  {
    id: 'f03_q28',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a grande vantagem do sistema de complemento de dois em relação ao sistema de sinal-e-magnitude dentro da ULA?',
    alternativas: [
      'Elimina a ambiguidade de dois zeros (+0 e -0) e permite que o mesmo somador binário opere números positivos e negativos sem lógica extra complexa.',
      'Reduz pela metade o número de bits necessários para armazenar qualquer número.',
      'Torna impossível a ocorrência de overflow.',
      'Permite armazenar frações decimais exatas sem ponto flutuante.',
    ],
    correta: 0,
    explicacao:
      'No complemento de dois existe apenas uma representação para o zero (0000...0) e a adição binária padrão funciona uniformemente para operandos positivos e negativos.',
  },
  {
    id: 'f03_q29',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que é um Barrel Shifter (deslocador de barril) integrado a uma ULA moderna?',
    alternativas: [
      'Um dissipador de calor cilíndrico instalado sobre a CPU.',
      'Um circuito combinacional capaz de deslocar ou rotacionar uma palavra por qualquer número de bits em um único ciclo de clock.',
      'Um registrador que só desloca 1 bit a cada 8 ciclos.',
      'Um barramento exclusivo para discos rígidos mecânicos.',
    ],
    correta: 1,
    explicacao:
      'Sem um Barrel Shifter, deslocar um registrador por 15 bits exigiria 15 ciclos consecutivos. Com sua malha de multiplexadores, o Barrel Shifter conclui qualquer deslocamento em tempo constante (1 ciclo).',
  },
  {
    id: 'f03_q30',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma ULA de 8 bits com sinal (complemento de dois), o que acontece ao somar +100 (01100100) com +50 (00110010)?',
    alternativas: [
      'O resultado cabe perfeitamente e nenhuma flag de erro é ativada.',
      'O resultado é arredondado automaticamente para +127.',
      'A CPU reinicia imediatamente por curto-circuito.',
      'Ocorre Overflow (OF = 1), pois +150 excede o máximo (+127) e o resultado binário (10010110) aparenta ser negativo (-106).',
    ],
    correta: 3,
    explicacao:
      'Somar dois números positivos cujo resultado ultrapassa +127 invade o bit de sinal (MSB vira 1), produzindo um valor negativo incorreto e acionando a Overflow Flag (OF = 1).',
  },
  {
    id: 'f03_q31',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual operação na ULA realiza um AND bit a bit apenas para atualizar as flags (como ZF e SF), sem modificar o valor do registrador destino?',
    alternativas: [
      'Instrução MOV.',
      'Instrução JMP.',
      'Instrução TEST.',
      'Instrução PUSH.',
    ],
    correta: 2,
    explicacao:
      'Assim como CMP faz subtração sem gravar o resultado, TEST executa um AND lógico descartando o resultado e atualizando as flags — muito usado para checar se um bit específico está ligado ou se um registrador é zero.',
  },
  {
    id: 'f03_q32',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para inverter (alternar de 0 para 1 e de 1 para 0) apenas os bits selecionados por uma máscara, mantendo os demais intactos, qual operação da ULA deve ser aplicada?',
    alternativas: [
      'XOR com a máscara contendo 1 nas posições a inverter.',
      'AND com a máscara.',
      'OR com a máscara.',
      'Shift lógico à direita.',
    ],
    correta: 0,
    explicacao:
      'Na tabela-verdade do XOR, X XOR 1 = ~X (inverte o bit) e X XOR 0 = X (preserva o bit). Isso torna o XOR ideal para alternar (toggle) flags ou bits de controle.',
  },
  {
    id: 'f03_q33',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como é possível zerar (limpar) apenas determinados bits de um registrador usando a ULA, sem alterar os outros bits?',
    alternativas: [
      'Aplicando OR com uma máscara de zeros.',
      'Aplicando XOR com uma máscara de uns.',
      'Executando uma divisão por 1.',
      'Aplicando AND com uma máscara que tenha 0 nas posições a limpar e 1 nas posições a preservar.',
    ],
    correta: 3,
    explicacao:
      'Como X AND 0 = 0 e X AND 1 = X, uma máscara com zeros nas posições desejadas e uns nas demais realiza a operação clássica de limpeza de bits (bit clear).',
  },
  {
    id: 'f03_q34',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como uma CPU com ULA de 64 bits consegue somar dois números inteiros de 128 bits com precisão exata?',
    alternativas: [
      'Descartando os 64 bits mais significativos por falta de espaço.',
      'Somando primeiro as metades inferiores (ADD) e depois somando as metades superiores com a instrução ADC (Add with Carry), propagando a Carry Flag.',
      'Convertendo ambos para strings de texto.',
      'Executando duas operações OR em sequência.',
    ],
    correta: 1,
    explicacao:
      'A instrução ADC (Add with Carry) soma os dois operandos mais o valor da Carry Flag gerada pela soma anterior, permitindo encadear adições de precisão arbitrária (128, 256, 2048 bits em criptografia).',
  },
  {
    id: 'f03_q35',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que ocorre quando um programa solicita à ULA uma divisão inteira por zero?',
    alternativas: [
      'O hardware gera uma exceção (interrupção de erro de divisão) que é tratada pelo sistema operacional.',
      'A ULA retorna automaticamente o valor 1.',
      'A ULA desliga permanentemente o núcleo do processador.',
      'O resultado é gravado como infinito positivo no registrador inteiro.',
    ],
    correta: 0,
    explicacao:
      'Diferente do ponto flutuante IEEE 754 (que pode representar ±Inf ou NaN), a divisão inteira por zero é indefinida e dispara uma exceção de hardware (ex.: #DE em x86) para interromper a operação inválida.',
  },
  {
    id: 'f03_q36',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma divisão inteira executada pela ULA (por exemplo, 17 dividido por 5), quais dois resultados são normalmente produzidos?',
    alternativas: [
      'Apenas o número decimal 3,4.',
      'A soma e o produto dos operandos.',
      'O quociente inteiro (3) e o resto da divisão (2).',
      'Apenas a flag de paridade.',
    ],
    correta: 2,
    explicacao:
      'Divisores inteiros em hardware calculam simultaneamente o quociente inteiro e o resto (módulo), armazenando-os em registradores definidos pela arquitetura (como EAX e EDX em x86).',
  },
  {
    id: 'f03_q37',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que um processador superescalar moderno possui múltiplas ULAs dentro de um único núcleo?',
    alternativas: [
      'Porque cada ULA só funciona durante um dia da semana.',
      'Porque uma ULA faz apenas somas e precisa de outras dez para ligar o computador.',
      'Para substituir a memória cache L2.',
      'Para executar várias instruções independentes em paralelo no mesmo ciclo de clock (paralelismo no nível de instrução — ILP).',
    ],
    correta: 3,
    explicacao:
      'Arquiteturas superescalares despacham múltiplas micro-operações simultaneamente para várias portas de execução com ULAs independentes, elevando o IPC (instruções por ciclo).',
  },
  {
    id: 'f03_q38',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No pipeline clássico RISC de 5 estágios (IF, ID, EX, MEM, WB), em qual estágio a ULA atua principalmente?',
    alternativas: [
      'IF (Instruction Fetch — busca da instrução).',
      'EX (Execute — execução de cálculos e endereço efetivo de memória).',
      'WB (Write Back — gravação final no banco de registradores).',
      'Na placa de vídeo externa.',
    ],
    correta: 1,
    explicacao:
      'No estágio EX (Execute), a ULA realiza tanto operações lógico-aritméticas entre registradores quanto o cálculo de endereços efetivos (base + deslocamento) para instruções de load e store.',
  },
  {
    id: 'f03_q39',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa a operação FMA (Fused Multiply-Add) presente em unidades FPU e SIMD modernas?',
    alternativas: [
      'Soma dois endereços de memória antes de desligar o PC.',
      'Multiplica a frequência do clock da RAM pela da GPU.',
      'Executa (a * b) + c em uma única instrução com apenas um arredondamento final, aumentando velocidade e precisão numérica.',
      'Converte números binários diretamente em sinais de áudio.',
    ],
    correta: 2,
    explicacao:
      'A instrução FMA combina multiplicação e adição em um único passo sem arredondamento intermediário, sendo vital em álgebra linear, gráficos 3D e treinamento de redes neurais.',
  },
  {
    id: 'f03_q40',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'O que define uma ULA como sendo de "64 bits"?',
    alternativas: [
      'A largura nativa dos operandos e barramentos internos que ela consegue processar de uma só vez.',
      'O fato de possuir exatamente 64 transistores no total.',
      'A capacidade máxima de 64 MB de memória RAM.',
      'A velocidade fixa de 64 MHz.',
    ],
    correta: 0,
    explicacao:
      'Uma ULA de 64 bits possui circuitos somadores, lógicos e deslocadores projetados para operar diretamente sobre palavras binárias de 64 bits em um único passo.',
  },
  {
    id: 'f03_q41',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que faz a "extensão de sinal" (Sign Extension) quando um valor inteiro de 8 bits com sinal (-5, ou 11111011) é carregado em um registrador de 16 bits?',
    alternativas: [
      'Preenche os 8 bits superiores com zeros (00000000 11111011).',
      'Replica o bit de sinal (1) nos 8 bits superiores (11111111 11111011), mantendo o valor numérico igual a -5.',
      'Inverte todos os bits do byte original.',
      'Multiplica o valor por 256.',
    ],
    correta: 1,
    explicacao:
      'Em complemento de dois, preservar o valor de um número negativo ao expandir sua largura exige copiar o bit mais significativo (1) para todas as novas posições à esquerda.',
  },
  {
    id: 'f03_q42',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Quando convertemos um número inteiro SEM SINAL (unsigned) de 8 bits para um registrador de 32 bits, qual técnica preserva seu valor corretamente?',
    alternativas: [
      'Extensão de um, preenchendo os 24 bits superiores com 1.',
      'Rotação à esquerda por 8 bits.',
      'Extensão de zero (Zero Extension), preenchendo os 24 bits superiores com 0.',
      'Inversão bit a bit (NOT).',
    ],
    correta: 2,
    explicacao:
      'Para inteiros sem sinal, o MSB não representa sinal negativo; portanto, basta preencher os bits adicionais à esquerda com zeros para preservar exatamente o valor numérico.',
  },
  {
    id: 'f03_q43',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre aritmética modular (wrap-around) e aritmética de saturação (muito usada em instruções SIMD de áudio e imagem)?',
    alternativas: [
      'Na saturação, o processador trava até o usuário reiniciar.',
      'Na aritmética modular, números maiores que 255 são enviados para o SSD.',
      'Não existe diferença entre os dois comportamentos.',
      'Na saturação, quando o resultado excede o limite máximo (ex.: 255 em 8 bits), ele é fixado no teto (255) em vez de dar a volta para 0.',
    ],
    correta: 3,
    explicacao:
      'Em processamento de pixels (0 a 255), deixar um branco brilhante dar wrap-around para preto (0) criaria artefatos visuais horríveis; a aritmética saturada trava o valor no limite máximo ou mínimo.',
  },
  {
    id: 'f03_q44',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o algoritmo clássico de multiplicação binária em hardware (shift-and-add) multiplica dois inteiros?',
    alternativas: [
      'Testando cada bit do multiplicador: quando o bit é 1, soma o multiplicando deslocado ao acumulador parcial.',
      'Somando 1 repetidamente bilhões de vezes até atingir o produto.',
      'Executando apenas uma porta XOR entre os dois números.',
      'Consultando uma tabela gravada no HD.',
    ],
    correta: 0,
    explicacao:
      'Na base 2, multiplicar por cada bit do multiplicador equivale a somar 0 (se o bit for 0) ou o multiplicando deslocado à esquerda (se o bit for 1). Multiplicadores rápidos (como árvore de Wallace) paralelizam essas somas.',
  },
  {
    id: 'f03_q45',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual operação a instrução NEG (negação aritmética) executa na ULA sobre um número inteiro em complemento de dois?',
    alternativas: [
      'Apenas apaga o bit menos significativo.',
      'Transforma qualquer número em zero.',
      'Inverte o sinal aritmético do número calculando (~X + 1), ou seja, 0 - X.',
      'Soma 2 ao valor do registrador.',
    ],
    correta: 2,
    explicacao:
      'Enquanto NOT faz a inversão lógica bit a bit (~X), NEG calcula o oposto aritmético (-X) usando o complemento de dois (~X + 1). Por exemplo, NEG(5) resulta em -5.',
  },
  {
    id: 'f03_q46',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em um deslocamento lógico à direita (SHR) de 1 posição sobre o número binário sem sinal 00010100 (20 em decimal), qual será o resultado?',
    alternativas: [
      '00101000 (40 em decimal).',
      '00001010 (10 em decimal).',
      '10001010 (138 em decimal).',
      '00010101 (21 em decimal).',
    ],
    correta: 1,
    explicacao:
      'Deslocar 1 bit à direita com SHR insere 0 à esquerda e descarta o bit menos significativo, equivalendo à divisão inteira por 2: 20 / 2 = 10 (00001010).',
  },
  {
    id: 'f03_q47',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel dos sinais de controle (como ALUOp / ALUControl) que chegam à ULA vindos da Unidade de Controle?',
    alternativas: [
      'Fornecer energia elétrica de 12 V para os pinos da CPU.',
      'Armazenar temporariamente arquivos baixados da internet.',
      'Definir o nome do sistema operacional instalado.',
      'Indicar exatamente qual operação lógica ou aritmética a ULA deve realizar sobre os operandos presentes nas entradas.',
    ],
    correta: 3,
    explicacao:
      'A Unidade de Controle decodifica o opcode da instrução e envia um código binário de controle para a ULA selecionar a operação correta (soma, subtração, AND, OR, shift etc.).',
  },
  {
    id: 'f03_q48',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o tempo de propagação (caminho crítico) dentro da ULA influencia o projeto de um processador?',
    alternativas: [
      'Quanto maior o atraso para o sinal estabilizar na saída da ULA, menor é a frequência máxima de clock que o estágio de execução suporta.',
      'O tempo de propagação não tem relação alguma com o clock da CPU.',
      'Um atraso maior permite clocks mais altos e menor aquecimento.',
      'Ele afeta apenas a velocidade de gravação em pen drives USB.',
    ],
    correta: 0,
    explicacao:
      'Para que uma operação seja concluída dentro de um ciclo de clock, o período do clock precisa ser maior que o atraso do caminho crítico da ULA. Por isso, somadores rápidos (como Carry-Lookahead) são indispensáveis.',
  },
  {
    id: 'f03_q49',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual porta lógica produz saída 1 quando os dois bits de entrada são IGUAIS (0 e 0, ou 1 e 1), sendo muito usada em circuitos comparadores de igualdade?',
    alternativas: [
      'XOR.',
      'XNOR (coincidência / equivalência).',
      'AND.',
      'NOR.',
    ],
    correta: 1,
    explicacao:
      'A porta XNOR é o inverso da XOR: retorna 1 sempre que ambos os bits são iguais. Combinando portas XNOR para cada par de bits com uma porta AND final, constrói-se um comparador de igualdade completo.',
  },
  {
    id: 'f03_q50',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'De onde vêm normalmente os dois operandos de entrada (A e B) de uma ULA em arquiteturas RISC modernas (load-store)?',
    alternativas: [
      'Diretamente do disco rígido via SATA.',
      'Exclusivamente da memória ROM da placa-mãe.',
      'Do barramento de áudio integrado.',
      'Do banco de registradores internos da CPU (ou um registrador e um valor imediato da instrução).',
    ],
    correta: 3,
    explicacao:
      'Em arquiteturas load-store (como ARM e RISC-V), a ULA opera diretamente sobre registradores internos ultrarrápidos (ou imediatos), deixando o acesso à memória restrito às instruções de load e store.',
  },
  {
    id: 'f03_q51',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que executar instruções vetoriais muito pesadas (como AVX-512) pode fazer alguns processadores reduzirem temporariamente sua frequência Turbo?',
    alternativas: [
      'Porque instruções SIMD desligam a memória cache L1.',
      'Porque a ULA entra em modo de 8 bits.',
      'Porque ativar simultaneamente unidades SIMD muito largas eleva bruscamente o chaveamento de transistores, o consumo elétrico e a dissipação térmica.',
      'Porque o sistema operacional bloqueia o uso da FPU.',
    ],
    correta: 2,
    explicacao:
      'Operar registradores de 512 bits em paralelo exige grande densidade de corrente e potência dentro do chip; o gerenciamento térmico/elétrico pode ajustar o clock (AVX offset) para manter o processador dentro do limite seguro.',
  },
  {
    id: 'f03_q52',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o resultado da operação bit a bit `1100 AND 1010` na ULA?',
    alternativas: [
      '1000',
      '1110',
      '0110',
      '0001',
    ],
    correta: 0,
    explicacao:
      'Comparando posição por posição com AND: 1&1=1, 1&0=0, 0&1=0, 0&0=0. O resultado exato é 1000.',
  },
  {
    id: 'f03_q53',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Qual é o resultado da operação bit a bit `1100 OR 1010` na ULA?',
    alternativas: [
      '1000',
      '0110',
      '0000',
      '1110',
    ],
    correta: 3,
    explicacao:
      'Comparando cada coluna com OR: 1|1=1, 1|0=1, 0|1=1, 0|0=0. Portanto, o resultado é 1110.',
  },
  {
    id: 'f03_q54',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para que serve a instrução SBB (Subtract with Borrow) em operações aritméticas da ULA?',
    alternativas: [
      'Somar apenas números negativos.',
      'Realizar subtrações de múltiplos registradores (precisão estendida), descontando o empréstimo indicado pela Carry Flag da etapa anterior.',
      'Limpar automaticamente todas as flags do processador.',
      'Deslocar bits para a esquerda sem usar a ULA.',
    ],
    correta: 1,
    explicacao:
      'SBB é a contraparte de ADC para subtração: calcula Destino = Destino - Origem - CF, permitindo subtrair inteiros maiores que a largura nativa da ULA (ex.: 128 bits em CPU de 64 bits).',
  },
  {
    id: 'f03_q55',
    faseId: 'ula',
    ativa: false,
    status: 'reservada',
    dificuldade: 'basico',
    enunciado:
      'Em arquiteturas clássicas mais simples (como processadores de 8 bits), qual registrador especial costumava fornecer um operando à ULA e receber automaticamente o resultado da operação?',
    alternativas: [
      'Acumulador (ACC).',
      'Ponteiro de Disco (HDDP).',
      'Registrador de Rede (NIC).',
      'Controlador de Vídeo (VGA).',
    ],
    correta: 0,
    explicacao:
      'Em arquiteturas baseadas em acumulador (como o clássico MOS 6502 ou Intel 8080), o Acumulador atuava como registrador central acoplado diretamente à ULA para armazenar resultados intermediários.',
  },
];
