import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_09: readonly PerguntaBancoQuiz[] = [
  // =========================================================================
  // PERGUNTAS ATIVAS (f09_q01 .. f09_q20)
  // =========================================================================
  {
    id: 'f09_q01',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'No modelo clássico de barramentos do sistema, quais são os três conjuntos de linhas que interligam a CPU, a memória principal e os módulos de E/S?',
    alternativas: [
      'Barramento de Vídeo, Barramento de Áudio e Barramento de Rede.',
      'Barramento de Dados, Barramento de Endereços e Barramento de Controle.',
      'Barramento L1, Barramento L2 e Barramento L3.',
      'Barramento Positivo, Barramento Negativo e Barramento de Aterramento.',
    ],
    correta: 1,
    explicacao:
      'O Barramento de Endereços indica o local de leitura ou escrita, o Barramento de Dados transporta a informação propriamente dita e o Barramento de Controle coordena sinais de comando, leitura/escrita e sincronismo.',
  },
  {
    id: 'f09_q02',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Nos computadores modernos, qual barramento de alta velocidade na placa-mãe é utilizado prioritariamente para conectar placas de vídeo dedicadas e SSDs NVMe?',
    alternativas: [
      'Barramento PCI Express (PCIe)',
      'Barramento IDE Paralelo (PATA)',
      'Interface Serial RS-232',
      'Barramento ISA de 16 bits',
    ],
    correta: 0,
    explicacao:
      'O PCI Express utiliza pistas seriais ponto a ponto de alta velocidade (lanes, como x4 para SSDs NVMe e x16 para GPUs), oferecendo altíssima largura de banda e baixa latência.',
  },
  {
    id: 'f09_q03',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual afirmação descreve corretamente a direcionalidade típica do Barramento de Endereços e do Barramento de Dados entre a CPU e a memória principal?',
    alternativas: [
      'Ambos são estritamente unidirecionais da memória principal para a CPU.',
      'O Barramento de Dados é unidirecional e o Barramento de Endereços é sempre bidirecional.',
      'O Barramento de Endereços é unidirecional (da CPU para a memória/E/S) e o Barramento de Dados é bidirecional.',
      'Ambos operam exclusivamente em modo unidirecional durante operações de escrita.',
    ],
    correta: 2,
    explicacao:
      'Em acessos iniciados pelo processador, a CPU especifica o endereço (fluxo unidirecional), enquanto os dados trafegam nos dois sentidos: da memória para a CPU na leitura e da CPU para a memória na escrita.',
  },
  {
    id: 'f09_q04',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que determina diretamente o espaço máximo de endereçamento de memória física que uma CPU pode referenciar de forma linear?',
    alternativas: [
      'A largura (quantidade de linhas/bits) do Barramento de Endereços.',
      'A frequência de operação da placa de vídeo integrada.',
      'A quantidade de portas USB disponíveis no chipset.',
      'A tensão nominal fornecida pelo circuito regulador VRM.',
    ],
    correta: 0,
    explicacao:
      'Um barramento de endereços com N linhas permite endereçar até 2^N posições distintas de memória (por exemplo, 32 linhas em memória endereçável a byte resultam em até 4 GiB).',
  },
  {
    id: 'f09_q05',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que o barramento serial ponto a ponto PCI Express substituiu barramentos paralelos compartilhados como o PCI convencional em frequências elevadas?',
    alternativas: [
      'Porque barramentos paralelos não permitem transferências de leitura e escrita simultâneas em software.',
      'Porque barramentos paralelos sofrem severamente com dessincronização entre trilhas (clock skew) e diafonia (crosstalk) em clocks altos, limitando o ganho de banda.',
      'Porque sinais seriais dispensam qualquer circuito de codificação ou verificação de erros.',
      'Porque o barramento PCI convencional só podia ser utilizado por dispositivos de armazenamento óptico.',
    ],
    correta: 1,
    explicacao:
      'Em barramentos paralelos largos, diferenças mínimas no comprimento das trilhas causam desalinhamento temporal (clock skew) e interferência entre fios (crosstalk). Enlaces seriais diferenciais com clock embutido superam esses limites físicos.',
  },
  {
    id: 'f09_q06',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Um processador possui um barramento de endereços de 24 bits conectado a uma memória endereçável a byte. Qual é o espaço máximo de endereçamento desse sistema?',
    alternativas: [
      '64 KiB',
      '4 MiB',
      '16 MiB',
      '256 MiB',
    ],
    correta: 2,
    explicacao:
      'Com 24 bits de endereço, existem 2^24 = 16.777.216 endereços de 1 byte cada, o que equivale exatamente a 16 MiB (16 × 2^20 bytes).',
  },
  {
    id: 'f09_q07',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual dos seguintes sinais pertence tipicamente ao Barramento de Controle de um sistema computacional?',
    alternativas: [
      'Os bits de mantissa de um número em ponto flutuante.',
      'O endereço físico de uma página na memória RAM.',
      'Os pixels RGB enviados ao monitor pelo cabo DisplayPort.',
      'Os sinais de Read/Write, Clock, IRQ (requisição de interrupção) e Reset.',
    ],
    correta: 3,
    explicacao:
      'O Barramento de Controle reúne linhas de temporização e comando que coordenam o uso dos barramentos de dados e endereços, incluindo Read, Write, Clock, Reset, IRQ e sinais de arbitragem.',
  },
  {
    id: 'f09_q08',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Um barramento síncrono de dados tem largura de 64 bits e realiza uma transferência por ciclo de clock a uma frequência de 200 MHz. Qual é sua largura de banda teórica máxima?',
    alternativas: [
      '400 MB/s',
      '800 MB/s',
      '1.600 MB/s (1,6 GB/s)',
      '12.800 MB/s (12,8 GB/s)',
    ],
    correta: 2,
    explicacao:
      '64 bits equivalem a 8 bytes por transferência. Multiplicando 8 bytes por 200 milhões de transferências por segundo (200 MHz), obtém-se 1.600 MB/s ou 1,6 GB/s.',
  },
  {
    id: 'f09_q09',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura PCI Express, o que representa exatamente uma única pista (lane, ou x1)?',
    alternativas: [
      'Um par diferencial para transmissão (TX) e outro par diferencial para recepção (RX), totalizando 4 fios para comunicação full-duplex.',
      'Um único fio de cobre compartilhado em modo half-duplex entre todos os slots da placa-mãe.',
      'Um conjunto paralelo de 32 trilhas de dados e 32 trilhas de endereço.',
      'Um barramento exclusivo de alimentação elétrica de 12 V para a GPU.',
    ],
    correta: 0,
    explicacao:
      'Cada lane PCIe é composta por dois pares diferenciais de baixa voltagem: um dedicado à transmissão e outro à recepção, permitindo envio e recebimento simultâneos (full-duplex).',
  },
  {
    id: 'f09_q10',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Comparando as gerações PCIe 3.0, PCIe 4.0 e PCIe 5.0, como evolui aproximadamente a largura de banda útil por lane a cada avanço de geração?',
    alternativas: [
      'Aumenta cerca de 10% a cada geração, mantendo a mesma taxa de sinalização.',
      'Dobra a cada geração (aproximadamente 1 GB/s no PCIe 3.0, 2 GB/s no PCIe 4.0 e 4 GB/s no PCIe 5.0 por lane em cada direção).',
      'Permanece constante por lane, alterando apenas o número máximo de lanes para x64.',
      'Triplica a cada geração exclusivamente por meio da eliminação do par diferencial de recepção.',
    ],
    correta: 1,
    explicacao:
      'Do PCIe 3.0 (8 GT/s, ~0,985 GB/s por lane) para o 4.0 (16 GT/s, ~1,969 GB/s) e o 5.0 (32 GT/s, ~3,938 GB/s), a taxa efetiva dobra a cada geração mantendo a codificação 128b/130b.',
  },
  {
    id: 'f09_q11',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que SSDs NVMe conectados via PCIe x4 oferecem desempenho muito superior ao de SSDs SATA III, mesmo quando ambos usam memória flash NAND semelhante?',
    alternativas: [
      'Porque o SATA III só consegue ler arquivos menores que 4 KB por vez.',
      'Porque o NVMe utiliza apenas a memória cache L1 da CPU para armazenar arquivos permanentemente.',
      'Porque o SATA III é limitado a ~600 MB/s e ao protocolo AHCI (fila única rasa), enquanto o NVMe usa múltiplas lanes PCIe e dezenas de milhares de filas paralelas de comandos.',
      'Porque cabos SATA não suportam comunicação digital binária, apenas sinais analógicos.',
    ],
    correta: 2,
    explicacao:
      'O SATA III tem teto físico de 6 Gbps (~600 MB/s úteis) e o protocolo AHCI foi desenhado para discos magnéticos com 1 fila de 32 comandos. Já o NVMe sobre PCIe elimina esse gargalo físico e lógico.',
  },
  {
    id: 'f09_q12',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função principal de interconexões como o DMI (Direct Media Interface) em plataformas Intel?',
    alternativas: [
      'Conectar o processador ao chipset (PCH) da placa-mãe para comunicação com periféricos, portas USB, SATA e slots PCIe secundários.',
      'Substituir os pinos de alimentação EPS de 8 pinos da CPU.',
      'Interligar diretamente o monitor OLED aos núcleos de renderização da GPU.',
      'Transferir dados exclusivamente entre a cache L1 e os registradores internos da ULA.',
    ],
    correta: 0,
    explicacao:
      'O DMI atua como o enlace dedicado entre a CPU e o chipset (PCH), transportando o tráfego de dispositivos conectados ao chipset sem competir com as lanes PCIe diretas da GPU.',
  },
  {
    id: 'f09_q13',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Em processadores AMD Ryzen e EPYC modernos, qual é o papel da interconexão Infinity Fabric?',
    alternativas: [
      'Atuar apenas como um padrão de cabo externo para monitores 8K.',
      'Fornecer uma malha de interconexão de alta largura de banda e coerência de cache entre chiplets (CCDs, I/O Die) e entre soquetes em sistemas multiprocessados.',
      'Substituir a memória RAM DDR5 por memória flash integrada ao gabinete.',
      'Converter sinais PCIe em sinais paralelos IDE para discos rígidos legados.',
    ],
    correta: 1,
    explicacao:
      'O Infinity Fabric é a arquitetura de interconexão escalável da AMD que integra dados e controle com coerência de cache entre dies/chiplets no mesmo pacote e entre processadores.',
  },
  {
    id: 'f09_q14',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença fundamental entre um barramento síncrono e um barramento assíncrono?',
    alternativas: [
      'O barramento síncrono não utiliza fios de controle, enquanto o assíncrono só usa fios de energia.',
      'O barramento assíncrono só transfere 1 bit por segundo, independentemente da tecnologia.',
      'No barramento síncrono, as transferências são coordenadas por um sinal de clock comum; no assíncrono, não há clock global e os dispositivos coordenam cada evento via sinais de handshaking.',
      'O barramento síncrono só funciona em redes Wi-Fi, enquanto o assíncrono é exclusivo da placa-mãe.',
    ],
    correta: 2,
    explicacao:
      'Barramentos síncronos usam um clock compartilhado para marcar o início e o fim de cada ciclo; barramentos assíncronos usam protocolos de aperto de mão (request/acknowledge) para acomodar dispositivos de velocidades variadas.',
  },
  {
    id: 'f09_q15',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Para que serve o mecanismo de arbitragem de barramento (Bus Arbitration) em uma arquitetura com múltiplos dispositivos mestres (como CPU e controlador DMA)?',
    alternativas: [
      'Para aumentar a tensão do barramento de dados sempre que a temperatura da CPU cair.',
      'Para criptografar todos os endereços enviados à memória RAM contra vírus.',
      'Para converter automaticamente instruções x86 em instruções ARM durante a leitura.',
      'Para decidir qual dispositivo mestre terá controle exclusivo do barramento em determinado instante, evitando colisões elétricas de sinais.',
    ],
    correta: 3,
    explicacao:
      'Quando mais de um dispositivo pode iniciar transferências no mesmo barramento compartilhado, o árbitro garante que apenas um mestre transmita por vez, prevenindo conflitos e corrupção de dados.',
  },
  {
    id: 'f09_q16',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o principal compromisso (trade-off) da multiplexação temporal de linhas de endereço e dados em um mesmo conjunto de pinos do barramento?',
    alternativas: [
      'Reduz o número físico de pinos e trilhas necessárias no chip e na placa, mas reduz a taxa efetiva de transferência porque endereço e dado não podem trafegar simultaneamente.',
      'Dobra a velocidade de transferência sem alterar a frequência, mas exige o dobro de pinos físicos.',
      'Elimina completamente a necessidade de sinais de controle como Read e Write.',
      'Impede que o processador leia dados da memória principal, permitindo apenas operações de escrita.',
    ],
    correta: 0,
    explicacao:
      'Multiplexar endereço e dado nas mesmas linhas economiza pinos e custo de encapsulamento, mas exige ciclos ou fases distintas (além de latches externos para reter o endereço), reduzindo o throughput máximo.',
  },
  {
    id: 'f09_q17',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre ao instalar uma placa de vídeo PCIe 4.0 x16 em um slot PCIe 3.0 x16 fisicamente compatível na placa-mãe?',
    alternativas: [
      'A placa de vídeo é danificada eletricamente devido à incompatibilidade de tensão.',
      'O sistema funciona normalmente graças à retrocompatibilidade do padrão PCIe, negociando o link na velocidade PCIe 3.0 x16.',
      'A placa opera obrigatoriamente em modo PCIe 4.0 x16, forçando o chipset a dobrar seu clock.',
      'O computador não liga porque versões diferentes de PCIe possuem encaixes físicos incompatíveis.',
    ],
    correta: 1,
    explicacao:
      'O padrão PCI Express é retrocompatível e compatível adiante entre gerações: durante o treinamento do link, ambos os extremos negociam a maior geração e largura suportadas em comum (neste caso, PCIe 3.0 x16).',
  },
  {
    id: 'f09_q18',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual característica destaca interfaces modernas como Thunderbolt 4 e USB4 em comparação ao USB 2.0 tradicional?',
    alternativas: [
      'O uso exclusivo de conectores paralelos de 25 pinos para impressoras matriciais.',
      'A eliminação completa de qualquer capacidade de fornecimento de energia elétrica pelo cabo.',
      'O suporte ao tunelamento de múltiplos protocolos (como PCIe e DisplayPort) sobre uma conexão serial de até 40 Gbps via conector USB-C.',
      'A limitação rígida de taxa de transferência a 480 Mbps para evitar aquecimento.',
    ],
    correta: 2,
    explicacao:
      'Thunderbolt 4 e USB4 utilizam o conector USB-C para alcançar até 40 Gbps (e versões mais novas ainda mais), encapsulando tráfego USB, vídeo DisplayPort e até túneis PCI Express para GPUs e SSDs externos.',
  },
  {
    id: 'f09_q19',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que é diafonia (crosstalk) em barramentos de alta velocidade na placa-mãe?',
    alternativas: [
      'A técnica de enviar pacotes de áudio simultaneamente por duas placas de som.',
      'O atraso intencional inserido pelo sistema operacional ao alternar entre processos.',
      'A compactação automática de dados realizada pelo controlador de memória.',
      'A interferência eletromagnética indesejada em que o sinal de uma trilha condutora induz ruído em trilhas adjacentes.',
    ],
    correta: 3,
    explicacao:
      'Em frequências altas, o acoplamento capacitivo e indutivo entre trilhas muito próximas faz com que transições rápidas em um fio induzam ruído nos vizinhos, podendo corromper bits transmitidos.',
  },
  {
    id: 'f09_q20',
    faseId: 'barramentos',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que projetos de servidores multissoquete utilizam interconexões dedicadas ponto a ponto como Intel UPI (Ultra Path Interconnect) em vez de um único Front-Side Bus (FSB) compartilhado?',
    alternativas: [
      'Porque um FSB compartilhado torna-se um gargalo severo quando múltiplos processadores disputam o mesmo canal para acessar memória e manter coerência de cache.',
      'Porque o FSB não permite a existência de memória cache L1 dentro do processador.',
      'Porque o Intel UPI elimina a necessidade de memória RAM instalada na placa-mãe.',
      'Porque processadores de servidor não conseguem utilizar sinais de clock síncronos.',
    ],
    correta: 0,
    explicacao:
      'Com o controlador de memória integrado (IMC) e enlaces ponto a ponto como UPI, cada soquete tem acesso direto à sua RAM local e links dedicados de alta banda para tráfego de dados e coerência entre CPUs.',
  },

  // =========================================================================
  // PERGUNTAS RESERVADAS (f09_q21 .. f09_q55)
  // =========================================================================
  {
    id: 'f09_q21',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Se um sistema aumentar a largura de seu Barramento de Dados de 32 bits para 64 bits mantendo a mesma frequência e protocolo, qual será o impacto direto na taxa máxima de transferência de dados?',
    alternativas: [
      'A taxa de transferência cairá pela metade devido ao aumento do tamanho da palavra.',
      'A taxa de transferência dobrará, pois o dobro de bytes será transferido em cada ciclo.',
      'O espaço máximo de memória endereçável dobrará automaticamente para 64 bits.',
      'Não haverá qualquer alteração na largura de banda do barramento.',
    ],
    correta: 1,
    explicacao:
      'A largura de banda é proporcional à largura do barramento de dados multiplicada pela taxa de transferências por segundo. Dobrar de 4 bytes (32 bits) para 8 bytes (64 bits) dobra a banda.',
  },
  {
    id: 'f09_q22',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a principal vantagem da sinalização diferencial (usada em PCIe, SATA e USB) em relação à sinalização single-ended (referenciada ao terra)?',
    alternativas: [
      'Utiliza apenas metade do número de fios para transmitir cada sinal serial.',
      'Dispensa totalmente o uso de transistores na placa-mãe.',
      'Oferece alta imunidade a ruídos de modo comum, pois o receptor mede a diferença de tensão entre os dois fios do par.',
      'Aumenta a tensão de operação para 24 V, facilitando a detecção de zeros lógicos.',
    ],
    correta: 2,
    explicacao:
      'Na sinalização diferencial, interferências eletromagnéticas externas afetam ambos os fios do par quase igualmente; ao subtrair um sinal do outro, o receptor cancela o ruído de modo comum.',
  },
  {
    id: 'f09_q23',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No padrão PCIe 3.0, a substituição da codificação de linha 8b/10b (usada no PCIe 1.0 e 2.0) pela codificação 128b/130b trouxe qual benefício principal?',
    alternativas: [
      'Reduziu drasticamente a sobrecarga (overhead) de codificação de 20% para cerca de 1,54%, aproveitando muito melhor a taxa bruta do link.',
      'Eliminou a necessidade de recuperar o sinal de clock no receptor.',
      'Permitiu transmitir sinais analógicos de áudio diretamente pelas lanes x16.',
      'Tornou o barramento PCIe 3.0 incompatível com dispositivos PCIe 2.0.',
    ],
    correta: 0,
    explicacao:
      'Na codificação 8b/10b, 2 de cada 10 bits eram overhead (20%). Com 128b/130b, apenas 2 bits de sincronismo acompanham 128 bits úteis (~1,54% de overhead), quase dobrando a banda útil ao passar de 5 GT/s para 8 GT/s.',
  },
  {
    id: 'f09_q24',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença entre as unidades GT/s (gigatransferências por segundo) e GB/s (gigabytes por segundo) ao especificar um barramento como o PCIe?',
    alternativas: [
      'São exatamente sinônimos, pois 1 transferência sempre equivale a 1 gigabyte.',
      'GB/s mede apenas a frequência de clock da CPU, enquanto GT/s mede a capacidade do SSD.',
      'GT/s refere-se exclusivamente a barramentos paralelos, e GB/s apenas a barramentos seriais.',
      'GT/s indica a taxa bruta de símbolos/bits transferidos por segundo por linha (incluindo bits de codificação), enquanto GB/s expressa a taxa útil de bytes efetivos.',
    ],
    correta: 3,
    explicacao:
      'GT/s mede a taxa bruta de sinalização antes de descontar o overhead de codificação (como 8b/10b ou 128b/130b) e agrupar bits em bytes; GB/s representa a largura de banda efetiva de dados.',
  },
  {
    id: 'f09_q25',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um barramento compartilhado onde vários dispositivos se conectam às mesmas linhas de dados, qual componente eletrônico garante que apenas o dispositivo ativo imponha nível lógico alto ou baixo, mantendo os demais eletricamente isolados?',
    alternativas: [
      'Buffer tri-state (saída de três estados, incluindo alta impedância Hi-Z).',
      'Conversor digital-analógico (DAC) de áudio.',
      'Oscilador a cristal de quartzo de 32 kHz.',
      'Retificador de ponte de diodos da fonte ATX.',
    ],
    correta: 0,
    explicacao:
      'Buffers tri-state permitem três estados de saída: 0 lógico, 1 lógico e alta impedância (Hi-Z). No estado Hi-Z, o dispositivo fica eletricamente desconectado da linha, evitando curto-circuito entre drivers.',
  },
  {
    id: 'f09_q26',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa o recurso de "bifurcação de lanes PCIe" (PCIe Bifurcation) suportado por diversas placas-mãe modernas?',
    alternativas: [
      'Duplicar a frequência de um slot x1 para que ele funcione como x16.',
      'Dividir eletricamente um slot PCIe x16 da CPU em múltiplos links independentes (como x8/x8 ou x4/x4/x4/x4) para conectar vários dispositivos simultaneamente.',
      'Converter um slot PCIe em duas portas Ethernet Gigabit sem placa adaptadora.',
      'Desativar o par diferencial de recepção para operar o barramento apenas em modo de escrita.',
    ],
    correta: 1,
    explicacao:
      'A bifurcação permite que o controlador raiz da CPU divida um conjunto de 16 lanes em subgrupos independentes (ex.: placas adaptadoras com quatro SSDs M.2 NVMe em um único slot x16).',
  },
  {
    id: 'f09_q27',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um barramento síncrono, qual é a finalidade de inserir "estados de espera" (wait states) por meio de um sinal como READY?',
    alternativas: [
      'Forçar o processador a reiniciar o sistema operacional após cada leitura.',
      'Aumentar a largura do barramento de endereços durante transferências de vídeo.',
      'Permitir que um dispositivo mais lento (como uma memória ou periférico) estenda o ciclo de barramento até estar pronto para fornecer ou aceitar o dado.',
      'Desligar permanentemente o barramento de controle para economizar energia.',
    ],
    correta: 2,
    explicacao:
      'Quando um dispositivo escravo não consegue responder dentro de um único ciclo de clock do barramento, ele mantém o sinal READY desativado, inserindo ciclos extras (wait states) até concluir a operação.',
  },
  {
    id: 'f09_q28',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No padrão PCI Express, o que acontece se você instalar uma placa de expansão PCIe x4 em um slot físico x16?',
    alternativas: [
      'A placa não encaixa, pois conectores PCIe menores são incompatíveis com slots maiores.',
      'A placa queima imediatamente por receber quatro vezes mais corrente elétrica.',
      'A placa passa a operar automaticamente com 16 lanes de largura de banda.',
      'A placa encaixa normalmente na porção inicial do slot e negocia um link funcional utilizando suas 4 lanes.',
    ],
    correta: 3,
    explicacao:
      'Slots PCIe maiores (como x16) aceitam placas menores (x1, x4, x8), negociando durante a inicialização o número de lanes efetivamente presentes em ambos os lados.',
  },
  {
    id: 'f09_q29',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Na arquitetura em camadas do protocolo PCI Express, qual é a função da Camada de Transação (Transaction Layer)?',
    alternativas: [
      'Montar e decodificar Pacotes da Camada de Transação (TLPs) para operações de leitura/escrita em memória, E/S, configuração e mensagens.',
      'Converter sinais elétricos diferenciais em pulsos ópticos de fibra.',
      'Executar instruções de ponto flutuante no lugar da ULA do processador.',
      'Gerenciar exclusivamente a rotação das ventoinhas conectadas à placa-mãe.',
    ],
    correta: 0,
    explicacao:
      'O PCIe é uma rede baseada em pacotes dividida em Camada de Transação (TLPs), Camada de Enlace de Dados (DLLPs, controle de fluxo e integridade CRC) e Camada Física (sinalização elétrica e codificação).',
  },
  {
    id: 'f09_q30',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual técnica de modulação foi introduzida no padrão PCIe 6.0 para dobrar novamente a taxa de transferência para 64 GT/s por lane sem dobrar a frequência fundamental do sinal?',
    alternativas: [
      'Modulação AM analógica de onda média.',
      'Modulação PAM4 (Pulse Amplitude Modulation com 4 níveis), transmitindo 2 bits por símbolo em vez de 1 bit (NRZ).',
      'Eliminação da correção de erros FEC para reduzir o tamanho dos pacotes.',
      'Retorno ao barramento paralelo de 64 trilhas sincronizadas por clock externo.',
    ],
    correta: 1,
    explicacao:
      'Enquanto PCIe 1.0 a 5.0 usam sinalização binária NRZ (1 bit por símbolo), o PCIe 6.0 adota PAM4 (4 níveis de amplitude = 2 bits por símbolo), acompanhado de FEC de baixa latência e modo FLIT.',
  },
  {
    id: 'f09_q31',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que o antigo Front-Side Bus (FSB) com ponte norte (Northbridge) foi substituído nos processadores modernos?',
    alternativas: [
      'Porque a ponte norte não suportava memória RAM do tipo DRAM.',
      'Porque o FSB impedia o uso de fontes de alimentação ATX.',
      'Porque integrar o controlador de memória e as lanes PCIe principais diretamente na CPU reduziu drasticamente a latência e eliminou o gargalo do FSB compartilhado.',
      'Porque placas-mãe modernas não possuem mais nenhum tipo de chipset.',
    ],
    correta: 2,
    explicacao:
      'No modelo clássico com FSB, todo tráfego entre CPU, RAM e GPU passava por um único barramento até a ponte norte. Integrar o IMC e o controlador PCIe na CPU trouxe muito mais banda e menor latência.',
  },
  {
    id: 'f09_q32',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Na arbitragem centralizada de barramento conhecida como "Daisy-Chaining" (encadeamento em margarida), qual é uma desvantagem clássica desse método?',
    alternativas: [
      'Exige um fio individual de Bus Grant saindo do árbitro para cada dispositivo do sistema.',
      'Impede que a CPU tenha acesso ao barramento em qualquer circunstância.',
      'Não funciona com barramentos que possuam sinal de clock.',
      'Pode causar inanição (starvation) nos dispositivos mais distantes do árbitro, pois dispositivos mais próximos na cadeia têm prioridade fixa maior.',
    ],
    correta: 3,
    explicacao:
      'No daisy-chaining, o sinal de concessão (Bus Grant) passa em série de um dispositivo ao próximo. Dispositivos no início da cadeia sempre interceptam a concessão antes dos dispositivos mais distantes.',
  },
  {
    id: 'f09_q33',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função de barramentos seriais de baixa velocidade presentes na placa-mãe, como I2C e SMBus?',
    alternativas: [
      'Comunicar sensores de temperatura, controladores de ventoinha, leitura de perfis SPD/XMP da memória RAM e gerenciamento de energia.',
      'Transmitir vídeo 4K a 144 Hz da placa de vídeo para o monitor.',
      'Interligar diretamente a memória cache L2 à memória RAM DDR5.',
      'Substituir o barramento PCIe x16 em placas aceleradoras de inteligência artificial.',
    ],
    correta: 0,
    explicacao:
      'I2C e SMBus (System Management Bus) usam apenas duas linhas (dados e clock) para tarefas de telemetria, monitoramento térmico, controle de VRM e leitura da EEPROM SPD dos módulos de RAM.',
  },
  {
    id: 'f09_q34',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Para qual finalidade principal o barramento serial SPI (Serial Peripheral Interface) é amplamente utilizado em placas-mãe de PCs?',
    alternativas: [
      'Conectar placas de vídeo externas via cabo de 10 metros.',
      'Acessar o chip de memória flash que armazena o firmware UEFI/BIOS durante a inicialização do sistema.',
      'Interligar múltiplos monitores em cadeia (daisy-chain) de alta resolução.',
      'Substituir a rede Ethernet cabeada em servidores de data center.',
    ],
    correta: 1,
    explicacao:
      'O barramento SPI é simples, rápido e full-duplex, sendo o padrão clássico para conectar o chipset/CPU ao chip de memória flash NOR onde reside o firmware UEFI/BIOS.',
  },
  {
    id: 'f09_q35',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que ocorre em um barramento paralelo de alta frequência quando o comprimento das trilhas na placa de circuito impresso (PCB) varia significativamente entre os bits do mesmo barramento?',
    alternativas: [
      'O consumo de energia da CPU cai para zero.',
      'A largura de banda aumenta proporcionalmente à diferença de comprimento.',
      'Os bits chegam ao receptor em instantes diferentes (skew), podendo causar leitura incorreta da palavra se a diferença ultrapassar a margem de temporização.',
      'O barramento converte-se automaticamente em uma interface serial diferencial.',
    ],
    correta: 2,
    explicacao:
      'Por isso placas-mãe possuem trilhas em zigue-zague ("serpentinas" ou length matching): elas equalizam o comprimento físico das trilhas de barramentos como DDR para evitar skew.',
  },
  {
    id: 'f09_q36',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em uma topologia de barramento hierárquica (como CPU → barramento de memória + barramento PCIe → chipset → barramentos USB/SATA), qual é o principal motivo para separar barramentos rápidos de barramentos lentos?',
    alternativas: [
      'Impedir que o teclado e o mouse enviem dados para o sistema operacional.',
      'Reduzir o número de camadas da memória cache L1.',
      'Garantir que todos os dispositivos operem exatamente na mesma frequência do dispositivo mais lento.',
      'Evitar que periféricos lentos degradem o desempenho, a latência e a carga elétrica dos barramentos de alta velocidade ligados à CPU.',
    ],
    correta: 3,
    explicacao:
      'Separar barramentos por hierarquia de desempenho isola a carga elétrica e o tráfego de periféricos lentos (USB, áudio, SATA), mantendo memória RAM e GPU operando em altíssima velocidade.',
  },
  {
    id: 'f09_q37',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um protocolo de handshaking totalmente intertravado (fully interlocked) de um barramento assíncrono, qual é a sequência correta de uma operação de leitura?',
    alternativas: [
      'O mestre ativa o sinal de requisição (REQ); o escravo coloca o dado no barramento e ativa ACK; o mestre lê o dado e desativa REQ; o escravo retira o dado e desativa ACK.',
      'O escravo envia o dado continuamente sem esperar qualquer sinal do mestre.',
      'O mestre e o escravo ignoram os sinais de controle e dependem exclusivamente de um clock global de 5 GHz.',
      'O mestre desativa o barramento de endereços antes mesmo de o escravo receber a requisição.',
    ],
    correta: 0,
    explicacao:
      'No handshaking totalmente intertravado, cada transição de sinal depende explicitamente da confirmação da transição anterior, garantindo máxima confiabilidade entre dispositivos de velocidades distintas.',
  },
  {
    id: 'f09_q38',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a taxa de transferência teórica aproximada de um link PCIe 4.0 x4, muito comum em SSDs NVMe M.2 modernos?',
    alternativas: [
      'Cerca de 600 MB/s por direção.',
      'Cerca de 7,88 GB/s por direção (quase 8 GB/s).',
      'Cerca de 64 GB/s por direção.',
      'Cerca de 480 Mbps por direção.',
    ],
    correta: 1,
    explicacao:
      'Cada lane PCIe 4.0 entrega ~1,969 GB/s por direção (16 GT/s com codificação 128b/130b). Multiplicando por 4 lanes, obtém-se ~7,88 GB/s teóricos por direção.',
  },
  {
    id: 'f09_q39',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que o protocolo PCIe utiliza "clock embutido" (embedded clock) nos dados seriais em vez de enviar uma linha separada de sinal de clock paralela às lanes?',
    alternativas: [
      'Porque o receptor não precisa de sincronismo temporal para distinguir bits 0 e 1.',
      'Porque fios de clock não conseguem conduzir corrente elétrica em placas-mãe multicamadas.',
      'Porque extrair o clock diretamente das transições do próprio fluxo de dados (via CDR) elimina o skew entre o sinal de clock e o sinal de dados em velocidades de vários gigabits por segundo.',
      'Porque o clock embutido elimina a necessidade de codificação de linha.',
    ],
    correta: 2,
    explicacao:
      'Em taxas de múltiplos GT/s, manter um fio de clock separado perfeitamente alinhado com o fluxo de dados é inviável. Circuitos CDR (Clock and Data Recovery) recuperam o clock das transições garantidas pela codificação.',
  },
  {
    id: 'f09_q40',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que significa dizer que um barramento opera em modo "full-duplex", como ocorre no PCI Express e no USB 3.x?',
    alternativas: [
      'Que apenas um dispositivo pode existir conectado ao barramento em toda a placa-mãe.',
      'Que os dados só podem viajar da CPU para o periférico, nunca no sentido inverso.',
      'Que o barramento alterna rapidamente entre transmitir e receber usando o mesmo único fio.',
      'Que o barramento possui canais independentes que permitem transmitir e receber dados simultaneamente.',
    ],
    correta: 3,
    explicacao:
      'Full-duplex significa comunicação bidirecional simultânea (TX e RX em canais separados), ao contrário de half-duplex, em que apenas um sentido trafega por vez.',
  },
  {
    id: 'f09_q41',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em um sistema de barramento compartilhado, o que é "transferência em rajada" (burst transfer)?',
    alternativas: [
      'Enviar um único endereço inicial seguido por múltiplos blocos consecutivos de dados, amortizando o tempo gasto com arbitragem e endereçamento.',
      'Enviar apenas 1 bit por ciclo de clock para evitar aquecimento das trilhas.',
      'Descartar pacotes de dados sempre que a memória cache estiver cheia.',
      'Aumentar momentaneamente a tensão do barramento acima das especificações nominais.',
    ],
    correta: 0,
    explicacao:
      'Na transferência em rajada, o endereço base é enviado apenas uma vez e os endereços subsequentes são incrementados automaticamente, elevando significativamente a eficiência do barramento (ex.: preenchimento de linhas de cache).',
  },
  {
    id: 'f09_q42',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a principal diferença entre o padrão USB 2.0 (High-Speed) e o USB 3.2 Gen 1 (SuperSpeed, originalmente USB 3.0)?',
    alternativas: [
      'O USB 3.2 Gen 1 opera apenas em modo half-duplex a 480 Mbps.',
      'O USB 3.2 Gen 1 adiciona pares diferenciais dedicados para atingir 5 Gbps em modo full-duplex, mantendo retrocompatibilidade com os fios do USB 2.0.',
      'O USB 2.0 utiliza exclusivamente conectores USB-C de 24 pinos.',
      'O USB 3.2 Gen 1 não permite conectar dispositivos de armazenamento externo.',
    ],
    correta: 1,
    explicacao:
      'Enquanto o USB 2.0 usa um único par diferencial half-duplex de até 480 Mbps, o USB 3.2 Gen 1 acrescenta dois pares diferenciais (TX e RX) para operar em full-duplex a até 5 Gbps.',
  },
  {
    id: 'f09_q43',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em barramentos de alta velocidade na placa-mãe, por que a terminação de impedância casada (impedance matching) é fundamental nas extremidades das trilhas?',
    alternativas: [
      'Para multiplicar a largura do barramento de endereços por quatro.',
      'Para impedir que a fonte de alimentação forneça corrente ao chipset.',
      'Para absorver a energia do sinal no final da linha e evitar reflexões elétricas que distorcem a forma de onda e causam erros de bit.',
      'Para reduzir a capacidade de endereçamento de memória para 32 bits.',
    ],
    correta: 2,
    explicacao:
      'Em altas frequências, trilhas comportam-se como linhas de transmissão. Descasamentos de impedância causam reflexões de sinal (efeito eco), degradando o diagrama de olho e gerando erros de leitura.',
  },
  {
    id: 'f09_q44',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um sistema computacional, o que significa o conceito de "Bus Mastering"?',
    alternativas: [
      'O processo de atualizar manualmente o firmware da placa-mãe via pendrive.',
      'A técnica de conectar dois monitores idênticos na mesma porta HDMI.',
      'O bloqueio permanente do barramento de dados pela memória ROM.',
      'A capacidade de um dispositivo periférico (como placa de rede ou controlador de disco) assumir o controle do barramento para transferir dados diretamente com a RAM sem intervenção constante da CPU.',
    ],
    correta: 3,
    explicacao:
      'Um dispositivo com Bus Mastering pode iniciar transações no barramento por conta própria (geralmente em conjunto com DMA), liberando a CPU para executar outras tarefas.',
  },
  {
    id: 'f09_q45',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o papel de um "PCIe Switch" (como os chips presentes em servidores e placas-mãe workstation)?',
    alternativas: [
      'Expandir a conectividade conectando uma porta upstream a múltiplas portas downstream com roteamento de pacotes ponto a ponto e comunicação peer-to-peer.',
      'Converter sinais digitais PCIe em sinais de rádio Bluetooth.',
      'Substituir a memória RAM principal por memória estática SRAM.',
      'Forçar todos os dispositivos conectados a compartilhar um único barramento paralelo de 8 bits.',
    ],
    correta: 0,
    explicacao:
      'Um switch PCIe funciona de forma análoga a um switch Ethernet: permite conectar mais dispositivos finais (como múltiplas GPUs ou SSDs NVMe) a um número limitado de lanes da CPU, roteando pacotes dinamicamente.',
  },
  {
    id: 'f09_q46',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Um microcontrolador possui barramento de endereços de 16 bits e cada endereço armazena uma palavra de 2 bytes (16 bits). Qual é a capacidade total de memória em bytes que ele consegue endereçar?',
    alternativas: [
      '64 KiB',
      '128 KiB',
      '32 KiB',
      '256 KiB',
    ],
    correta: 1,
    explicacao:
      'Com 16 bits de endereço, há 2^16 = 65.536 (64K) posições endereçáveis. Como cada posição guarda 2 bytes, a capacidade total é 65.536 × 2 = 131.072 bytes = 128 KiB.',
  },
  {
    id: 'f09_q47',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é "transação dividida" (split transaction) em barramentos modernos de alto desempenho?',
    alternativas: [
      'Dividir fisicamente o cabo de alimentação da GPU em dois conectores.',
      'Enviar metade dos bits pelo barramento de endereços e metade pelo barramento de controle.',
      'Liberar o barramento após o envio de uma requisição de leitura para que outros dispositivos o utilizem enquanto o alvo prepara a resposta, que é enviada depois em uma fase separada.',
      'Executar duas instruções de soma na ULA durante a mesma metade do ciclo de clock.',
    ],
    correta: 2,
    explicacao:
      'Em vez de manter o barramento ocioso esperando a latência de leitura da memória ou de um periférico, transações divididas separam requisição e resposta, aumentando muito o aproveitamento do barramento.',
  },
  {
    id: 'f09_q48',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'No barramento de memória DDR (Double Data Rate), qual mecanismo permite dobrar a taxa de transferência em relação a um barramento SDRAM convencional (SDR) na mesma frequência de clock?',
    alternativas: [
      'O uso exclusivo de cabos ópticos entre a CPU e os módulos DIMM.',
      'A eliminação completa do barramento de endereços nos módulos DDR.',
      'A compactação ZIP automática feita pela memória RAM antes de enviar cada byte.',
      'A transferência de dados tanto na borda de subida quanto na borda de descida de cada ciclo de clock.',
    ],
    correta: 3,
    explicacao:
      'DDR significa Double Data Rate: os dados são amostrados duas vezes por ciclo de clock (borda de subida e borda de descida), dobrando a taxa de transferências (MT/s) para o mesmo clock base em MHz.',
  },
  {
    id: 'f09_q49',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que adicionar muitos dispositivos físicos diretamente a um mesmo barramento paralelo compartilhado tende a reduzir sua frequência máxima de operação?',
    alternativas: [
      'Porque cada dispositivo conectado aumenta a carga capacitiva e o comprimento elétrico do barramento, tornando mais lentas as transições de tensão e elevando o atraso de propagação.',
      'Porque o barramento passa a exigir criptografia adicional para cada dispositivo conectado.',
      'Porque a largura do barramento de dados diminui automaticamente a cada novo slot preenchido.',
      'Porque o sistema operacional limita o clock do barramento em software para 1 MHz.',
    ],
    correta: 0,
    explicacao:
      'Maior comprimento físico e maior capacitância parasita somada pelos pinos dos dispositivos aumentam o tempo de subida/descida dos sinais e os atrasos de propagação, forçando clocks menores.',
  },
  {
    id: 'f09_q50',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do conector M.2 na placa-mãe em relação aos barramentos internos do computador?',
    alternativas: [
      'Fornecer exclusivamente uma porta de saída de áudio digital óptica.',
      'Atuar como um formato físico compacto capaz de expor barramentos como PCIe (para SSDs NVMe e placas Wi-Fi), SATA e USB conforme a chave do conector.',
      'Substituir o soquete principal do processador em notebooks ultrafinos.',
      'Conectar diretamente a fonte de alimentação ao monitor.',
    ],
    correta: 1,
    explicacao:
      'M.2 é um fator de forma físico, não um barramento único. Dependendo da chave (M, B, E) e do roteamento da placa-mãe, o slot M.2 pode trafegar sinais PCIe, SATA e/ou USB.',
  },
  {
    id: 'f09_q51',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No contexto de servidores e aceleradores de IA modernos, qual é o propósito do padrão CXL (Compute Express Link) construído sobre a camada física do PCIe?',
    alternativas: [
      'Substituir o conector de energia de 24 pinos da placa-mãe.',
      'Fornecer saída de vídeo analógica VGA para monitores antigos.',
      'Permitir acesso de baixa latência e coerência de cache entre CPU, aceleradores e pools compartilhados de memória expandida.',
      'Limitar a velocidade dos SSDs NVMe para evitar superaquecimento em data centers.',
    ],
    correta: 2,
    explicacao:
      'O CXL aproveita a infraestrutura elétrica do PCIe (5.0/6.0) adicionando protocolos (CXL.io, CXL.cache e CXL.mem) que viabilizam coerência de cache e expansão/compartilhamento de memória entre dispositivos.',
  },
  {
    id: 'f09_q52',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em plataformas x86 modernas, qual barramento serial substituiu o antigo LPC (Low Pin Count) para conectar o chipset a controladores embarcados (EC), módulo TPM e periféricos de baixa velocidade?',
    alternativas: [
      'AGP 8x',
      'FireWire (IEEE 1394)',
      'PS/2 Paralelo',
      'eSPI (Enhanced Serial Peripheral Interface)',
    ],
    correta: 3,
    explicacao:
      'O eSPI substituiu o barramento LPC ao reduzir a contagem de pinos, operar com menor tensão (1,8 V) e oferecer maior largura de banda para comunicação com EC, TPM e flash compartilhada.',
  },
  {
    id: 'f09_q53',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a diferença essencial entre a arbitragem de barramento centralizada e a arbitragem distribuída?',
    alternativas: [
      'Na centralizada existe um único módulo árbitro dedicado que concede o barramento; na distribuída, não há árbitro central e os próprios dispositivos participam de um protocolo de consenso ou prioridade.',
      'A centralizada só funciona em redes sem fio, enquanto a distribuída só funciona dentro da ULA.',
      'A arbitragem distribuída elimina a necessidade de fios de dados no barramento.',
      'Na arbitragem centralizada todos os dispositivos transmitem simultaneamente nas mesmas trilhas.',
    ],
    correta: 0,
    explicacao:
      'Na arbitragem centralizada, um controlador árbitro recebe pedidos (Bus Request) e emite concessões (Bus Grant). Na distribuída, cada módulo contém lógica de controle para negociar o acesso sem ponto único de decisão.',
  },
  {
    id: 'f09_q54',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que conectar uma placa de vídeo de alto desempenho a um slot PCIe ligado ao chipset (via DMI) costuma ser menos vantajoso do que conectá-la ao slot PCIe x16 ligado diretamente à CPU?',
    alternativas: [
      'Porque slots ligados ao chipset não fornecem alimentação elétrica pelo conector.',
      'Porque o tráfego pelo chipset adiciona latência extra e compete pela largura de banda do enlace DMI com SSDs, portas USB e rede conectados ao chipset.',
      'Porque o chipset não suporta o protocolo PCI Express, apenas barramento IDE.',
      'Porque a CPU bloqueia sinais de vídeo originados no chipset.',
    ],
    correta: 1,
    explicacao:
      'O primeiro slot PCIe x16 geralmente se conecta diretamente às lanes da CPU, oferecendo menor latência e banda dedicada, sem disputar o enlace CPU-chipset com os demais periféricos.',
  },
  {
    id: 'f09_q55',
    faseId: 'barramentos',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No barramento PCI Express, qual é a função do mecanismo de controle de fluxo baseado em créditos (Credit-Based Flow Control) da Camada de Enlace de Dados?',
    alternativas: [
      'Cobrar taxas de licenciamento por gigabyte transferido entre a GPU e o processador.',
      'Aumentar dinamicamente o número de pinos físicos do slot PCIe durante jogos.',
      'Garantir que o transmissor só envie pacotes quando souber que o receptor possui espaço livre em seus buffers, evitando descarte de pacotes por estouro de fila.',
      'Substituir o barramento de endereços em operações de leitura na memória cache L1.',
    ],
    correta: 2,
    explicacao:
      'O receptor informa periodicamente quantos créditos de buffer estão disponíveis; o transmissor só despacha TLPs se possuir créditos suficientes, impedindo perda de pacotes por overflow de buffer.',
  },
];
