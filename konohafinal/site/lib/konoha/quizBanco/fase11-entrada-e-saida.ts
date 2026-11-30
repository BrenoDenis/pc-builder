import type { PerguntaBancoQuiz } from './tiposQuiz';

export const PERGUNTAS_FASE_11: readonly PerguntaBancoQuiz[] = [
  {
    id: 'f11_q01',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a principal vantagem da técnica de DMA (Direct Memory Access) em transferências de grandes blocos de dados entre um SSD e a memória RAM?',
    alternativas: [
      'O controlador de DMA transfere os dados diretamente entre o periférico e a RAM, liberando a CPU para outras tarefas até a interrupção de conclusão.',
      'O DMA elimina a necessidade de memória RAM, gravando os dados diretamente nos registradores de propósito geral da CPU.',
      'O DMA obriga que cada palavra de 32 bits passe manualmente pela ULA antes de ser escrita na memória principal.',
      'O DMA desativa o barramento do sistema para que apenas o teclado tenha prioridade durante a leitura do disco.',
    ],
    correta: 0,
    explicacao:
      'No acesso direto à memória, a CPU apenas configura o endereço inicial, o tamanho do bloco e a direção da transferência; o controlador de DMA assume o transporte dos dados e notifica a CPU ao término.',
  },
  {
    id: 'f11_q02',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Por que periféricos de Entrada e Saída não são ligados diretamente aos barramentos internos da CPU sem um módulo ou controlador de E/S intermediário?',
    alternativas: [
      'Porque a CPU só consegue gerar sinais ópticos, enquanto periféricos usam exclusivamente sinais mecânicos.',
      'Porque periféricos operam em velocidades, protocolos, formatos de dados e níveis elétricos muito distintos dos internos do processador.',
      'Porque os sistemas operacionais modernos proíbem qualquer comunicação entre a CPU e dispositivos externos.',
      'Porque os barramentos internos da CPU transportam apenas energia elétrica e não carregam bits de dados.',
    ],
    correta: 1,
    explicacao:
      'Controladores de E/S realizam o casamento de velocidade por meio de buffers, traduzem protocolos específicos de cada periférico e convertem sinais elétricos para o padrão do barramento do sistema.',
  },
  {
    id: 'f11_q03',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual mecanismo de E/S evita que a CPU desperdice ciclos consultando repetidamente o status de um dispositivo lento, permitindo que o periférico sinalize quando está pronto?',
    alternativas: [
      'Espera ocupada por polling contínuo.',
      'Desfragmentação de registradores internos.',
      'E/S dirigida por interrupção (Interrupt-Driven I/O).',
      'Overclocking síncrono do barramento frontal.',
    ],
    correta: 2,
    explicacao:
      'Na E/S dirigida por interrupção, o processador continua executando outros processos e só desvia o fluxo para atender o periférico quando recebe uma requisição de interrupção (IRQ).',
  },
  {
    id: 'f11_q04',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'O que caracteriza a arquitetura de E/S Mapeada em Memória (Memory-Mapped I/O — MMIO)?',
    alternativas: [
      'Os periféricos substituem fisicamente os módulos DIMM de RAM nos slots da placa-mãe.',
      'A comunicação com dispositivos exige exclusivamente instruções dedicadas de porta, incompatíveis com acessos à memória.',
      'A CPU deixa de utilizar endereços físicos e passa a identificar periféricos apenas por nomes de arquivos no SSD.',
      'Os registradores dos controladores de E/S compartilham o mesmo espaço de endereçamento da RAM, sendo acessados por instruções comuns de leitura e escrita.',
    ],
    correta: 3,
    explicacao:
      'No MMIO, faixas específicas do espaço de endereçamento são reservadas aos registradores de dispositivos, permitindo que instruções padrão como LOAD/STORE ou MOV controlem o hardware.',
  },
  {
    id: 'f11_q05',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Como a E/S Isolada (Port-Mapped I/O — PMIO), presente historicamente na arquitetura x86, se diferencia do Memory-Mapped I/O?',
    alternativas: [
      'Utiliza um espaço de endereçamento separado para portas de E/S e instruções dedicadas, como IN e OUT.',
      'Dispensa completamente o uso de barramentos de controle na placa-mãe.',
      'Permite transferir dados apenas para dispositivos de vídeo, bloqueando discos e placas de rede.',
      'Armazena o código do driver dentro da cache L1 de instruções do teclado.',
    ],
    correta: 0,
    explicacao:
      'Na E/S isolada, as portas de dispositivos ocupam um espaço lógico distinto da memória principal, exigindo instruções específicas do conjunto de instruções (como IN e OUT no x86) para acessá-las.',
  },
  {
    id: 'f11_q06',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a principal desvantagem da E/S Programada (Programmed I/O) baseada em polling (espera ocupada)?',
    alternativas: [
      'Ela impede que o sistema operacional carregue a memória principal durante o boot.',
      'A CPU permanece presa em um laço verificando o registrador de status do periférico, desperdiçando poder de processamento.',
      'Ela corrompe automaticamente os dados transferidos sempre que o arquivo excede 4 KB.',
      'Ela exige um processador dedicado exclusivamente dentro de cada cabo USB.',
    ],
    correta: 1,
    explicacao:
      'No polling simples (busy-waiting), a CPU consulta o bit de pronto repetidamente até o periférico responder, o que consome ciclos valiosos que poderiam executar outras threads.',
  },
  {
    id: 'f11_q07',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Ao aceitar uma interrupção de hardware, o que a CPU precisa fazer imediatamente antes de iniciar a Rotina de Tratamento de Interrupção (ISR)?',
    alternativas: [
      'Apagar todo o conteúdo da memória RAM para evitar conflitos com o driver.',
      'Reiniciar o controlador de vídeo e limpar o disco rígido.',
      'Salvar o contexto de execução atual (como o Program Counter e o registrador de estado) na pilha para poder retomá-lo depois.',
      'Desligar todos os demais núcleos do processador até o computador ser reiniciado.',
    ],
    correta: 2,
    explicacao:
      'Preservar o endereço de retorno (PC) e o estado do processador na pilha garante que, ao finalizar a ISR com retorno de interrupção, o programa interrompido continue exatamente de onde parou.',
  },
  {
    id: 'f11_q08',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a função da Tabela ou Vetor de Interrupções (como a IDT na arquitetura x86) no atendimento a eventos de E/S?',
    alternativas: [
      'Armazenar os arquivos de mídia temporários baixados pela placa de rede.',
      'Controlar a rotação das ventoinhas do gabinete de acordo com o uso da GPU.',
      'Definir a velocidade máxima de clock suportada pelos módulos de memória DDR5.',
      'Mapear o número identificador de cada interrupção ao endereço de memória onde reside sua respectiva rotina de tratamento (ISR).',
    ],
    correta: 3,
    explicacao:
      'Quando uma interrupção chega com um vetor específico, a CPU indexa a tabela de descritores de interrupção (IVT/IDT) para descobrir rapidamente qual endereço de código do kernel deve executar.',
  },
  {
    id: 'f11_q09',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'No contexto de controladores de DMA, o que significa a técnica de "Cycle Stealing" (roubo de ciclos)?',
    alternativas: [
      'O controlador de DMA assume o barramento por breves ciclos de memória para transferir uma palavra de cada vez, intercalando seu acesso com o da CPU.',
      'A CPU rouba energia elétrica do controlador de disco para aumentar o clock da GPU.',
      'O periférico apaga instruções da cache L1 para forçar a CPU a buscar tudo novamente na RAM.',
      'O sistema operacional reduz a frequência do relógio de tempo real para economizar bateria.',
    ],
    correta: 0,
    explicacao:
      'No modo cycle stealing, o DMA solicita o barramento por apenas um ciclo de transferência por vez, evitando bloquear a CPU por longos períodos como ocorreria no modo rajada (burst) prolongado.',
  },
  {
    id: 'f11_q10',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença fundamental entre dispositivos de bloco e dispositivos de caractere na classificação de E/S?',
    alternativas: [
      'Dispositivos de bloco funcionam apenas sem fio, enquanto dispositivos de caractere exigem cabos coaxiais.',
      'Dispositivos de bloco transferem dados em unidades de tamanho fixo e endereçáveis (como SSDs), enquanto dispositivos de caractere lidam com fluxos sequenciais de bytes (como teclados).',
      'Dispositivos de caractere armazenam terabytes de arquivos, enquanto dispositivos de bloco exibem apenas texto ASCII.',
      'Dispositivos de bloco não usam drivers de sistema operacional, ao passo que dispositivos de caractere dispensam controladores de hardware.',
    ],
    correta: 1,
    explicacao:
      'Armazenamentos como SSDs e HDDs são acessados em blocos/setores endereçáveis (ex.: 4 KB), permitindo acesso aleatório; já teclados, mouses e portas seriais geram ou consomem fluxos contínuos de bytes.',
  },
  {
    id: 'f11_q11',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel principal de um driver de dispositivo (device driver) no subsistema de E/S de um sistema operacional?',
    alternativas: [
      'Substituir fisicamente os circuitos integrados defeituosos da placa-mãe.',
      'Compilar automaticamente aplicativos de usuário diretamente em microcódigo da ULA.',
      'Atuar como tradutor entre a interface padronizada do sistema operacional e os registradores/comandos específicos de um hardware.',
      'Aumentar fisicamente o número de trilhas de cobre presentes no barramento PCIe.',
    ],
    correta: 2,
    explicacao:
      'Cada fabricante projeta controladores com registradores e protocolos próprios; o driver encapsula essas particularidades e expõe operações uniformes (abrir, ler, escrever, fechar) ao kernel.',
  },
  {
    id: 'f11_q12',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Por que os processadores disponibilizam interrupções não-mascaráveis (NMI — Non-Maskable Interrupt) além das interrupções mascaráveis comuns?',
    alternativas: [
      'Para permitir que jogos ignorem o sistema operacional ao desenhar quadros na tela.',
      'Para desativar o teclado durante atualizações de aplicativos comuns.',
      'Para aumentar a taxa de quadros de monitores conectados via cabo HDMI.',
      'Para garantir atendimento imediato a eventos críticos de hardware, como erros graves de paridade/ECC na memória ou falhas iminentes de energia, mesmo com interrupções comuns desabilitadas.',
    ],
    correta: 3,
    explicacao:
      'Mesmo quando o kernel desabilita temporariamente interrupções mascaráveis em seções críticas, uma NMI não pode ser ignorada, assegurando reação imediata a falhas catastróficas de hardware.',
  },
  {
    id: 'f11_q13',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual problema a técnica de Scatter-Gather DMA resolve em sistemas modernos com memória virtual paginada?',
    alternativas: [
      'Permite que uma única operação de DMA transfira dados para ou a partir de múltiplos fragmentos não contíguos na memória física usando uma lista de descritores.',
      'Elimina a necessidade de qualquer endereço físico ao gravar dados no SSD.',
      'Compacta automaticamente imagens em formato JPEG dentro dos fios do barramento SATA.',
      'Impede que dois processos compartilhem o mesmo monitor ao mesmo tempo.',
    ],
    correta: 0,
    explicacao:
      'Um buffer contíguo na memória virtual costuma estar espalhado em páginas físicas distintas na RAM. O Scatter-Gather DMA lê uma lista de endereços e tamanhos, executando tudo sem interromper a CPU a cada página.',
  },
  {
    id: 'f11_q14',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a vantagem das interrupções sinalizadas por mensagem (MSI e MSI-X) no barramento PCIe em relação às linhas físicas de IRQ legadas?',
    alternativas: [
      'Elas eliminam completamente a necessidade de drivers no sistema operacional.',
      'Permitem sinalizar interrupções escrevendo em endereços específicos na memória, suportando centenas de vetores independentes sem compartilhamento de pinos físicos.',
      'Elas substituem a placa de rede por uma conexão serial de baixa velocidade.',
      'Elas forçam todas as interrupções do sistema a serem tratadas exclusivamente pelo núcleo 0 da CPU.',
    ],
    correta: 1,
    explicacao:
      'Com MSI-X, dispositivos PCIe como SSDs NVMe e placas de rede podem possuir dezenas ou centenas de vetores dedicados, direcionando interrupções diretamente a núcleos específicos sem conflito de linhas compartilhadas.',
  },
  {
    id: 'f11_q15',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é a função do controlador APIC (Advanced Programmable Interrupt Controller) em sistemas multiprocessados e multicore?',
    alternativas: [
      'Gerenciar exclusivamente a compressão de arquivos no sistema de arquivos NTFS.',
      'Converter sinais digitais de vídeo em sinais analógicos VGA.',
      'Receber interrupções de dispositivos externos (via I/O APIC) e roteá-las de forma balanceada para os Local APICs dos diferentes núcleos da CPU.',
      'Substituir a memória cache L2 durante operações de leitura de disco.',
    ],
    correta: 2,
    explicacao:
      'Diferente do antigo PIC 8259A projetado para um único processador, o subsistema APIC suporta múltiplos núcleos, mais linhas de interrupção e interrupções entre processadores (IPIs).',
  },
  {
    id: 'f11_q16',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Como a técnica de bufferização dupla (double buffering) melhora o desempenho e a confiabilidade em fluxos de E/S contínuos?',
    alternativas: [
      'Duplicando o consumo de energia da fonte para acelerar os elétrons no cabo.',
      'Gravando o mesmo arquivo duas vezes no SSD para aumentar a capacidade de armazenamento.',
      'Desativando o controlador de DMA sempre que a memória RAM ultrapassa 50% de uso.',
      'Permitindo que o periférico preencha um buffer enquanto a CPU processa o outro, evitando pausas e perda de dados.',
    ],
    correta: 3,
    explicacao:
      'Com dois buffers alternados, produtor (periférico) e consumidor (CPU) trabalham em paralelo sem disputar o mesmo bloco simultaneamente, suavizando diferenças de ritmo.',
  },
  {
    id: 'f11_q17',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o objetivo da técnica de Spooling (Simultaneous Peripheral Operations On-Line), classicamente utilizada em impressoras?',
    alternativas: [
      'Enfileirar os dados de saída em disco para que múltiplos processos liberem rapidamente a CPU enquanto o dispositivo lento imprime sequencialmente.',
      'Aumentar a resolução física de pontos por polegada (DPI) da cabeça de impressão.',
      'Conectar a impressora diretamente aos registradores de ponto flutuante da CPU.',
      'Apagar os arquivos originais do usuário antes de iniciar a impressão.',
    ],
    correta: 0,
    explicacao:
      'Como uma impressora não pode intercalar linhas de dois documentos simultâneos e é muito lenta, o spooler grava cada trabalho em disco e os envia em ordem, evitando bloquear os aplicativos.',
  },
  {
    id: 'f11_q18',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Ao avaliar um subsistema de E/S (como um SSD NVMe ou placa de rede), qual é a diferença entre latência e vazão (throughput)?',
    alternativas: [
      'Latência é medida em gigabytes por segundo e vazão é medida em nanossegundos.',
      'Latência é o tempo de espera até o início/conclusão de uma requisição individual, enquanto vazão é o volume total de dados transferidos por unidade de tempo.',
      'Ambos são sinônimos exatos que indicam apenas a temperatura máxima do controlador.',
      'Latência só existe em dispositivos USB e vazão só existe em monitores.',
    ],
    correta: 1,
    explicacao:
      'Um canal pode ter alta vazão (muitos GB/s em transferências grandes) e ainda assim apresentar latência elevada em cada requisição pequena; ambas as métricas são complementares.',
  },
  {
    id: 'f11_q19',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'intermediario',
    enunciado:
      'Na arquitetura do barramento USB (Universal Serial Bus), quem coordena todas as transações e define quando cada periférico pode transmitir dados?',
    alternativas: [
      'O teclado conectado na primeira porta física do gabinete.',
      'O monitor principal através do canal de retorno de áudio.',
      'O controlador host (Host Controller) do computador, que gerencia o agendamento do barramento.',
      'Cada pendrive negocia livremente com os outros sem nenhuma participação do host.',
    ],
    correta: 2,
    explicacao:
      'O USB segue um modelo mestre-escravo (host-centric): nenhum periférico transmite dados espontaneamente no barramento sem ser agendado ou consultado pelo Host Controller.',
  },
  {
    id: 'f11_q20',
    faseId: 'entrada-e-saida',
    ativa: true,
    status: 'ativa',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o objetivo arquitetural de tecnologias como DirectStorage e GPUDirect Storage em sistemas modernos?',
    alternativas: [
      'Eliminar completamente a GPU e renderizar gráficos 3D dentro do controlador do SSD.',
      'Substituir o protocolo PCIe por cabos paralelos de baixa frequência.',
      'Obrigar que cada textura de jogo seja descompactada byte a byte em um único núcleo da CPU.',
      'Criar um caminho de E/S mais direto entre o armazenamento NVMe e a memória da GPU, reduzindo cópias intermediárias e a sobrecarga da CPU.',
    ],
    correta: 3,
    explicacao:
      'Ao reduzir intervenções do kernel, cópias desnecessárias na RAM e delegar descompactação à GPU, essas tecnologias aproveitam melhor a alta largura de banda dos SSDs NVMe modernos.',
  },
  {
    id: 'f11_q21',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quais são os três tipos clássicos de registradores presentes em um controlador de dispositivo de E/S?',
    alternativas: [
      'Registrador de Dados, Registrador de Status e Registrador de Controle.',
      'Registrador de Pixel, Registrador de Fonte e Registrador de Gabinete.',
      'Registrador de Clock, Registrador de Temperatura e Registrador de Áudio.',
      'Registrador de BIOS, Registrador de Partição e Registrador de Senha.',
    ],
    correta: 0,
    explicacao:
      'A CPU envia comandos pelo registrador de controle, verifica disponibilidade ou erros pelo registrador de status e troca informações úteis através do registrador de dados.',
  },
  {
    id: 'f11_q22',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Quais informações essenciais a CPU precisa programar no controlador de DMA antes de iniciar uma transferência de dados?',
    alternativas: [
      'Apenas o nome do usuário logado e a resolução do monitor.',
      'O endereço inicial na memória, a quantidade de bytes/palavras a transferir, a direção (leitura/escrita) e o periférico alvo.',
      'O código-fonte completo do compilador e a lista de processos encerrados.',
      'A tensão da fonte de alimentação e a velocidade de rotação das ventoinhas.',
    ],
    correta: 1,
    explicacao:
      'Com endereço base, contador de transferência, sentido do fluxo e identificação do canal/dispositivo configurados, o controlador de DMA executa o bloco autonomamente.',
  },
  {
    id: 'f11_q23',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Que problema de coerência de cache pode ocorrer quando um controlador de DMA escreve novos dados diretamente na memória RAM?',
    alternativas: [
      'A memória RAM perde a alimentação elétrica e apaga o sistema operacional.',
      'Os registradores da ULA mudam de 64 bits para 16 bits automaticamente.',
      'A cache da CPU pode manter cópias antigas (obsoletas) daqueles endereços, exigindo snooping de hardware ou invalidação/flush explícito pelo driver.',
      'O teclado passa a repetir indefinidamente a última tecla pressionada.',
    ],
    correta: 2,
    explicacao:
      'Se a cache não for coerente com DMA (via bus snooping), a CPU pode ler dados velhos da cache em vez dos novos dados escritos pelo DMA na RAM, ou o DMA pode ler dados desatualizados ainda não gravados de volta (write-back).',
  },
  {
    id: 'f11_q24',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o papel da IOMMU (como Intel VT-d ou AMD-Vi) em operações de DMA?',
    alternativas: [
      'Aumentar a capacidade física do SSD comprimindo setores defeituosos.',
      'Substituir a placa de som integrada quando nenhum fone de ouvido está conectado.',
      'Converter sinais Wi-Fi em pacotes Ethernet sem uso de roteador.',
      'Traduzir endereços de E/S para endereços físicos de RAM e restringir a quais regiões da memória cada dispositivo pode acessar via DMA.',
    ],
    correta: 3,
    explicacao:
      'Assim como a MMU protege e virtualiza acessos da CPU, a IOMMU isola o acesso DMA de periféricos, sendo essencial para segurança contra ataques de DMA e para passthrough seguro em máquinas virtuais.',
  },
  {
    id: 'f11_q25',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que é uma "tempestade de interrupções" (interrupt storm) e qual seu impacto no sistema?',
    alternativas: [
      'É o disparo excessivo e contínuo de interrupções por um dispositivo defeituoso ou mal configurado, consumindo quase todo o tempo de CPU no tratamento de ISRs e travando o sistema.',
      'É uma sobrecarga elétrica causada por raios que queima apenas os LEDs do gabinete.',
      'É a sincronização normal de quadros entre a placa de vídeo e o monitor a 60 Hz.',
      'É o processo de desfragmentação automática de arquivos em discos magnéticos.',
    ],
    correta: 0,
    explicacao:
      'Quando interrupções ocorrem em taxa extrema (por falha de hardware ou interrupção disparada por nível nunca limpa), a CPU gasta quase 100% dos ciclos atendendo ISRs, causando inanição dos processos de usuário.',
  },
  {
    id: 'f11_q26',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como a técnica de moderação ou coalescência de interrupções (Interrupt Coalescing) otimiza placas de rede de alta velocidade?',
    alternativas: [
      'Descartando metade dos pacotes recebidos antes que cheguem ao sistema operacional.',
      'Agrupando múltiplos pacotes ou eventos de conclusão em uma única interrupção enviada à CPU após um limiar de contagem ou tempo.',
      'Desligando a placa de rede sempre que a taxa de transferência excede 100 Mbps.',
      'Convertendo pacotes Ethernet em caracteres seriais enviados pela porta de áudio.',
    ],
    correta: 1,
    explicacao:
      'Gerar uma interrupção por pacote em redes de 10 Gbps ou 100 Gbps saturaria a CPU com trocas de contexto. A coalescência reduz drasticamente a sobrecarga ao notificar lotes de pacotes de uma só vez.',
  },
  {
    id: 'f11_q27',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que sistemas de altíssimo desempenho (como NAPI no Linux ou modos de polling em NVMe) alternam de interrupções para polling sob carga intensa?',
    alternativas: [
      'Porque interrupções deixam de funcionar acima de 40 °C na placa-mãe.',
      'Porque o polling aumenta propositalmente a latência para economizar memória RAM.',
      'Porque, quando há um fluxo constante de eventos prontos, evitar o custo repetitivo de salvar contexto e disparar interrupções melhora a vazão e reduz a latência média.',
      'Porque o barramento PCIe não suporta interrupções em dispositivos de armazenamento.',
    ],
    correta: 2,
    explicacao:
      'Interrupções são ótimas quando eventos são esporádicos; porém, sob tráfego saturado, há sempre trabalho pronto na fila, tornando o polling temporário mais barato do que milhares de interrupções por segundo.',
  },
  {
    id: 'f11_q28',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença prática entre E/S síncrona (bloqueante) e E/S assíncrona (não-bloqueante) para uma aplicação?',
    alternativas: [
      'Na E/S síncrona os dados são perdidos; na assíncrona eles são sempre criptografados.',
      'A E/S assíncrona só funciona em discos ópticos CD/DVD.',
      'A E/S síncrona não utiliza o sistema operacional, acessando o SSD diretamente sem permissões.',
      'Na E/S síncrona a thread fica suspensa até a operação concluir; na assíncrona a requisição é submetida e a thread continua executando, sendo notificada posteriormente.',
    ],
    correta: 3,
    explicacao:
      'Interfaces assíncronas modernas (como io_uring no Linux e IOCP no Windows) permitem manter dezenas ou milhares de operações de E/S em voo simultaneamente sem bloquear uma thread para cada uma.',
  },
  {
    id: 'f11_q29',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual característica arquitetural do protocolo NVMe permite explorar muito melhor o paralelismo de CPUs multicore do que o antigo protocolo AHCI?',
    alternativas: [
      'O NVMe suporta até 64 mil filas paralelas de submissão e conclusão (com até 64 mil comandos cada), enquanto o AHCI possui apenas uma fila de 32 comandos.',
      'O NVMe utiliza um cabo plano paralelo de 80 vias para reduzir o clock do SSD.',
      'O NVMe dispensa o uso de memória flash NAND, armazenando dados apenas em capacitores de áudio.',
      'O NVMe força todas as leituras a passarem primeiro pelo controlador de teclado.',
    ],
    correta: 0,
    explicacao:
      'Cada núcleo da CPU pode ter seu próprio par de filas NVMe sem contenção de travas (locks) globais, reduzindo drasticamente a latência e escalando IOPS em SSDs PCIe.',
  },
  {
    id: 'f11_q30',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Sobre as interfaces digitais de saída de vídeo HDMI e DisplayPort, qual afirmação está tecnicamente correta?',
    alternativas: [
      'Apenas o cabo HDMI transmite áudio digital; o DisplayPort transmite exclusivamente vídeo preto e branco.',
      'Ambas transportam vídeo e áudio digitais em alta largura de banda, sendo o DisplayPort baseado em micro-pacotes e com suporte nativo a encadeamento de monitores (MST).',
      'O DisplayPort utiliza exclusivamente sinais analógicos compatíveis diretamente com monitores CRT antigos.',
      'O HDMI exige uma fonte de alimentação externa de 12V conectada no meio do cabo.',
    ],
    correta: 1,
    explicacao:
      'Tanto HDMI quanto DisplayPort transmitem vídeo e áudio digitais de alta resolução e alta taxa de atualização, mas o DisplayPort adota arquitetura baseada em pacotes que facilita recursos como Multi-Stream Transport (MST).',
  },
  {
    id: 'f11_q31',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Para que servem recursos de hardware offload em placas de rede (NICs), como Checksum Offload e TSO (TCP Segmentation Offload)?',
    alternativas: [
      'Para desligar a placa de rede durante transferências grandes de arquivos.',
      'Para obrigar a CPU a calcular manualmente a paridade de cada bit transmitido.',
      'Para delegar ao controlador da NIC tarefas repetitivas de protocolo de rede, reduzindo o consumo de ciclos da CPU.',
      'Para converter endereços IP em endereços de setores do disco rígido.',
    ],
    correta: 2,
    explicacao:
      'Com TSO e Checksum Offload, o sistema operacional entrega grandes blocos de dados à placa de rede, que os segmenta em quadros Ethernet e calcula somas de verificação diretamente em hardware.',
  },
  {
    id: 'f11_q32',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que busca otimizar a técnica conhecida como Zero-Copy I/O (como na chamada de sistema sendfile)?',
    alternativas: [
      'Impedir que arquivos sejam salvos no disco rígido após o desligamento.',
      'Zerar todos os bits da memória RAM antes de enviar qualquer pacote pela rede.',
      'Executar o sistema operacional sem utilizar nenhum registrador de endereço.',
      'Evitar cópias redundantes de dados entre buffers do kernel e buffers do espaço de usuário durante transferências entre dispositivos (ex.: disco para placa de rede).',
    ],
    correta: 3,
    explicacao:
      'Em transferências tradicionais (read + write), os dados são copiados múltiplas vezes entre kernel e user space. O Zero-Copy permite transferir diretamente do page cache do kernel para a NIC via DMA.',
  },
  {
    id: 'f11_q33',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que sistemas operacionais modernos dividem o tratamento de interrupções em duas partes (Top-Half/ISR rápida e Bottom-Half/DPC/softirq)?',
    alternativas: [
      'Para executar na ISR apenas o mínimo urgente com interrupções restritas, adiando o processamento demorado para um contexto menos crítico e mantendo o sistema responsivo.',
      'Porque a metade superior roda na placa de vídeo e a metade inferior roda na fonte de alimentação.',
      'Para duplicar propositalmente o tempo de atendimento de cada clique do mouse.',
      'Porque processadores de 64 bits não conseguem executar funções com mais de 10 instruções.',
    ],
    correta: 0,
    explicacao:
      'Manter a ISR extremamente curta evita perder outras interrupções de alta prioridade; o trabalho pesado (como processar pilhas de rede) é adiado para softirqs, tasklets ou DPCs.',
  },
  {
    id: 'f11_q34',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em um sistema com prioridades de interrupção e suporte a interrupções aninhadas (nested interrupts), o que ocorre quando uma interrupção mais prioritária chega durante o tratamento de uma menos prioritária?',
    alternativas: [
      'A interrupção mais prioritária é permanentemente descartada.',
      'A ISR atual é suspensa, seu estado é salvo na pilha e a CPU atende primeiro a interrupção de maior prioridade antes de retomar a anterior.',
      'O computador reinicia imediatamente para limpar a fila de interrupções.',
      'Ambas as ISRs são mescladas em um único arquivo executável no disco.',
    ],
    correta: 1,
    explicacao:
      'O aninhamento baseado em prioridades garante que eventos críticos (como temporizadores de tempo real ou falhas de hardware) não fiquem bloqueados aguardando dispositivos lentos de baixa prioridade.',
  },
  {
    id: 'f11_q35',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Como o barramento PCI Express (PCIe) estrutura a conexão física com dispositivos de E/S de alta velocidade, diferindo do antigo PCI paralelo?',
    alternativas: [
      'Usa um único barramento paralelo compartilhado onde apenas um dispositivo pode falar por vez.',
      'Transmite dados exclusivamente por sinais infravermelhos dentro do gabinete.',
      'Emprega enlaces seriais ponto a ponto full-duplex organizados em faixas (lanes x1, x4, x8, x16) gerenciados por switches/root complex.',
      'Conecta todos os dispositivos em série através de um cabo coaxial único.',
    ],
    correta: 2,
    explicacao:
      'A topologia ponto a ponto em lanes seriais diferenciais do PCIe elimina a contenção de barramento compartilhado e escala a largura de banda somando múltiplas pistas independentes.',
  },
  {
    id: 'f11_q36',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que ocorre durante o processo de enumeração quando um dispositivo USB é conectado a quente (hot-plug) em um computador ligado?',
    alternativas: [
      'A CPU precisa ser desligada e reiniciada fisicamente para reconhecer a porta.',
      'O dispositivo apaga o BIOS da placa-mãe e instala um novo firmware.',
      'O monitor entra em modo de suspensão até que o dispositivo seja removido.',
      'O hub detecta a alteração elétrica na porta, o host lê os descritores do dispositivo, atribui um endereço USB e o sistema operacional carrega o driver adequado.',
    ],
    correta: 3,
    explicacao:
      'A enumeração USB é padronizada: o host identifica a velocidade, solicita descritores (Vendor ID, Product ID, classe), aloca um endereço único no barramento e associa o driver correspondente.',
  },
  {
    id: 'f11_q37',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'No padrão USB, qual modo de transferência é projetado para áudio e vídeo em tempo real, garantindo largura de banda periódica mesmo sem retransmissão de pacotes com erro?',
    alternativas: [
      'Transferência Isócrona (Isochronous).',
      'Transferência Bulk (em massa).',
      'Transferência de Controle (Control).',
      'Transferência de Interrupção (Interrupt).',
    ],
    correta: 0,
    explicacao:
      'No modo isócrono, a pontualidade importa mais do que retransmitir um pacote atrasado: ele reserva largura de banda periódica com latência previsível para webcams e interfaces de áudio.',
  },
  {
    id: 'f11_q38',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que interfaces seriais de alta frequência (como SATA, USB e PCIe) substituíram os antigos barramentos paralelos (como PATA/IDE e porta LPT)?',
    alternativas: [
      'Porque interfaces seriais não precisam de energia elétrica para transmitir bits.',
      'Porque em altas frequências, barramentos paralelos sofrem com dessincronização entre fios (clock skew) e interferência eletromagnética entre trilhas adjacentes (crosstalk).',
      'Porque cabos paralelos não conseguem transportar o número zero em binário.',
      'Porque o sistema operacional só consegue ler 1 bit por segundo em barramentos paralelos.',
    ],
    correta: 1,
    explicacao:
      'Em sinais diferenciais seriais com clock embutido, elimina-se o desalinhamento de chegada entre dezenas de fios paralelos, permitindo clocks muito mais altos e cabos mais compactos.',
  },
  {
    id: 'f11_q39',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a finalidade do mecanismo de handshaking (aperto de mão) em protocolos de comunicação de E/S?',
    alternativas: [
      'Criptografar fisicamente os pinos do conector para impedir remoção do cabo.',
      'Aumentar a frequência do processador quando o mouse é movido.',
      'Coordenar transmissor e receptor com sinais de prontidão e confirmação, garantindo que dados não sejam enviados antes que o destino possa recebê-los.',
      'Desativar a memória virtual enquanto um arquivo é copiado.',
    ],
    correta: 2,
    explicacao:
      'Sinais de handshaking (como Request/Acknowledge ou RTS/CTS) sincronizam a troca de dados entre dispositivos de velocidades diferentes, evitando estouro de buffer (buffer overflow).',
  },
  {
    id: 'f11_q40',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Na transmissão serial assíncrona clássica (como em uma porta UART), como o receptor sabe onde começa e termina cada byte sem um fio de clock dedicado?',
    alternativas: [
      'Medindo a temperatura do cabo a cada milissegundo.',
      'Consultando um servidor NTP na internet antes de cada caractere.',
      'Lendo o endereço MAC gravado na placa de vídeo.',
      'Utilizando taxa de transmissão previamente acordada (baud rate) combinada com bits delimitadores de início (start bit) e parada (stop bit).',
    ],
    correta: 3,
    explicacao:
      'Na UART, a transição do start bit sincroniza o relógio interno do receptor para amostrar os bits de dados na taxa configurada, encerrando o quadro com um ou mais stop bits.',
  },
  {
    id: 'f11_q41',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'O que diferencia um canal de E/S full-duplex de um canal half-duplex?',
    alternativas: [
      'No full-duplex a transmissão ocorre nos dois sentidos simultaneamente; no half-duplex os dois sentidos existem, mas apenas um por vez.',
      'No half-duplex os dados viajam apenas em um único sentido para sempre, como em um monitor.',
      'No full-duplex o cabo não precisa de aterramento elétrico.',
      'No half-duplex a largura de banda é sempre o dobro da do full-duplex.',
    ],
    correta: 0,
    explicacao:
      'Canais full-duplex (como PCIe e Ethernet moderna comutada) possuem caminhos independentes para envio e recepção simultâneos; já half-duplex alterna o uso do meio compartilhado.',
  },
  {
    id: 'f11_q42',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que regiões de memória mapeadas para registradores de controle e status de dispositivos (MMIO) devem ser configuradas como não-cacheáveis (Uncacheable)?',
    alternativas: [
      'Porque a cache L1 não suporta números inteiros de 32 bits.',
      'Porque ler um valor antigo da cache ou atrasar uma escrita impediria a CPU de observar mudanças reais do hardware e de disparar comandos imediatamente no periférico.',
      'Porque registradores MMIO apagam fisicamente os transistores da cache L3.',
      'Porque o atributo Uncacheable dobra a capacidade total da memória RAM instalada.',
    ],
    correta: 1,
    explicacao:
      'Um registrador de status muda por ação externa do periférico; se ficasse em cache, a CPU leria sempre o valor antigo em loop infinito, e comandos escritos poderiam nunca chegar ao dispositivo na hora certa.',
  },
  {
    id: 'f11_q43',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Em que cenário o atributo de memória Write-Combining (WC) é útil em regiões de E/S mapeadas em memória, como um framebuffer de vídeo?',
    alternativas: [
      'Para impedir que a GPU leia qualquer textura da memória.',
      'Para forçar a CPU a esperar uma interrupção após cada pixel escrito.',
      'Para agrupar múltiplas escritas sequenciais pequenas em rajadas maiores no barramento, aumentando a vazão sem armazenar a região na cache convencional.',
      'Para criptografar automaticamente os quadros enviados ao monitor.',
    ],
    correta: 2,
    explicacao:
      'Em buffers de vídeo onde a CPU escreve blocos sequenciais sem necessidade de ordenação estrita imediata por byte, o Write-Combining reduz drasticamente o overhead de transações no barramento PCIe.',
  },
  {
    id: 'f11_q44',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é o papel típico dos barramentos seriais de baixa velocidade I2C (ou SMBus) e SPI dentro de uma placa-mãe moderna?',
    alternativas: [
      'Conectar placas de vídeo 3D de alta potência ao processador.',
      'Substituir o barramento de memória DDR5 entre a CPU e a RAM.',
      'Transmitir vídeo 8K sem compressão para múltiplos monitores.',
      'Comunicar o sistema com componentes auxiliares de baixa taxa de dados, como sensores de temperatura, módulos TPM, EEPROMs SPD da RAM e memória flash UEFI.',
    ],
    correta: 3,
    explicacao:
      'Nem todo periférico precisa de gigabytes por segundo: barramentos simples de poucos fios como I2C/SMBus e SPI são econômicos e ideais para telemetria, configuração e firmware.',
  },
  {
    id: 'f11_q45',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como o modelo de Canais de E/S (I/O Channels), típico de mainframes, evolui em relação a um controlador DMA convencional?',
    alternativas: [
      'O canal de E/S atua como um processador especializado capaz de executar seus próprios programas de canal (listas complexas de comandos de E/S) de forma independente da CPU.',
      'O canal de E/S exige que a CPU copie cada byte manualmente em modo polling.',
      'O canal de E/S funciona apenas com dispositivos de áudio analógico.',
      'O canal de E/S elimina a memória principal, rodando diretamente nos discos magnéticos.',
    ],
    correta: 0,
    explicacao:
      'Enquanto um DMA simples transfere um bloco configurado pela CPU, um processador de canal interpreta programas inteiros de E/S, gerenciando múltiplos dispositivos e erros antes de interromper a CPU principal.',
  },
  {
    id: 'f11_q46',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que frameworks de altíssimo desempenho como DPDK (redes) e SPDK (armazenamento) movem drivers de E/S para o espaço de usuário (user-space)?',
    alternativas: [
      'Porque o espaço de kernel não consegue acessar o barramento PCIe.',
      'Para eliminar o custo de chamadas de sistema (syscalls), trocas de contexto e interrupções, acessando filas do hardware diretamente em modo polling.',
      'Para tornar o código do driver compatível apenas com impressoras matriciais.',
      'Para reduzir a largura de banda da placa de rede de propósito.',
    ],
    correta: 1,
    explicacao:
      'Em workloads de milhões de pacotes ou IOPS por segundo, o overhead do kernel (syscalls, cópias, interrupções) torna-se o gargalo; drivers em user-space contornam o kernel para latência mínima.',
  },
  {
    id: 'f11_q47',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a função do padrão ACPI (Advanced Configuration and Power Interface) na interação entre firmware, sistema operacional e dispositivos de E/S?',
    alternativas: [
      'Aumentar automaticamente a resolução de jogos antigos.',
      'Substituir o protocolo TCP/IP em redes locais cabeadas.',
      'Descrever a topologia de hardware da placa-mãe ao sistema operacional e padronizar estados de gerenciamento de energia de CPU e periféricos.',
      'Armazenar as senhas dos usuários dentro do controlador de áudio.',
    ],
    correta: 2,
    explicacao:
      'Por meio de tabelas (como DSDT e MADT), o ACPI informa ao kernel quais controladores e interrupções existem e permite colocar dispositivos e o sistema em estados de economia de energia (S-states, D-states).',
  },
  {
    id: 'f11_q48',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Em interfaces de áudio de um computador, qual é o papel respectivo dos conversores ADC e DAC?',
    alternativas: [
      'O ADC exibe imagens no monitor e o DAC lê teclas pressionadas.',
      'Ambos servem exclusivamente para converter energia alternada da tomada em corrente contínua.',
      'O DAC captura a voz do microfone e o ADC envia o som para as caixas acústicas.',
      'O ADC converte sinais analógicos (como de um microfone) em amostras digitais, enquanto o DAC converte dados digitais em sinais analógicos para fones ou caixas de som.',
    ],
    correta: 3,
    explicacao:
      'ADC (Analog-to-Digital Converter) digitaliza ondas sonoras de entrada; DAC (Digital-to-Analog Converter) reconstrói o sinal elétrico contínuo necessário para acionar alto-falantes.',
  },
  {
    id: 'f11_q49',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Como funciona um ring buffer (buffer circular) de descritores amplamente usado por placas de rede e controladores NVMe?',
    alternativas: [
      'É uma fila circular na memória compartilhada entre driver e dispositivo, controlada por ponteiros de cabeça e cauda (head/tail) para submeter e concluir operações de DMA.',
      'É um cabo físico em formato de anel que envolve o dissipador da CPU.',
      'É uma área do SSD usada exclusivamente para guardar backups do BIOS.',
      'É um método de compressão de vídeo utilizado apenas em monitores HDMI.',
    ],
    correta: 0,
    explicacao:
      'O driver produz descritores avançando o ponteiro de cauda (notificando o hardware via registrador doorbell) e o controlador consome os descritores avançando o ponteiro de cabeça de forma contínua e sem realocação.',
  },
  {
    id: 'f11_q50',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que portas externas que expõem o barramento PCIe (como Thunderbolt) podem representar risco de ataques de DMA se não houver proteção adequada?',
    alternativas: [
      'Porque o cabo Thunderbolt apaga fisicamente a cache L1 ao ser desconectado.',
      'Porque um dispositivo malicioso com acesso DMA irrestrito poderia ler ou modificar diretamente a memória RAM, contornando proteções do sistema operacional.',
      'Porque a porta Thunderbolt reduz o clock do processador para 1 MHz.',
      'Porque dispositivos Thunderbolt conseguem alterar a geometria dos transistores da CPU.',
    ],
    correta: 1,
    explicacao:
      'Sem isolamento por IOMMU (Kernel DMA Protection), um periférico PCIe malicioso conectado externamente pode ler chaves de criptografia ou injetar código diretamente na RAM física.',
  },
  {
    id: 'f11_q51',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Qual é o objetivo de configurar afinidade de interrupções (IRQ affinity) em servidores multicore de alto tráfego?',
    alternativas: [
      'Impedir que o sistema operacional reconheça novos dispositivos USB.',
      'Forçar todas as placas de rede a operarem em modo half-duplex.',
      'Direcionar interrupções de determinados dispositivos ou filas para núcleos específicos da CPU, melhorando a localidade de cache e evitando contenção entre núcleos.',
      'Desativar a memória virtual para todos os processos de usuário.',
    ],
    correta: 2,
    explicacao:
      'Ao alinhar a fila de rede/disco com o núcleo que processa os dados correspondentes (especialmente no mesmo nó NUMA), reduz-se a invalidação cruzada de caches e melhora-se a previsibilidade de latência.',
  },
  {
    id: 'f11_q52',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'Por que drivers de dispositivo utilizam barreiras de memória (memory barriers / fences) ao escrever em buffers de DMA seguidos por um registrador MMIO de disparo (doorbell)?',
    alternativas: [
      'Para impedir que a memória RAM seja usada por outros aplicativos.',
      'Para converter instruções RISC em instruções CISC durante a execução.',
      'Para aumentar a tensão elétrica enviada ao conector PCIe.',
      'Para garantir que compilador e CPU não reordenem as escritas, assegurando que os dados na RAM estejam visíveis antes de avisar o hardware para iniciar o DMA.',
    ],
    correta: 3,
    explicacao:
      'Processadores modernos executam escritas fora de ordem; sem uma barreira de memória antes do doorbell MMIO, o dispositivo poderia ler o buffer de DMA antes que a CPU terminasse de preenchê-lo.',
  },
  {
    id: 'f11_q53',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Qual é a diferença conceitual entre uma interrupção externa de hardware e uma exceção (como divisão por zero ou page fault)?',
    alternativas: [
      'Interrupções de hardware são eventos assíncronos gerados por dispositivos externos, enquanto exceções são eventos síncronos causados diretamente pela execução de uma instrução na CPU.',
      'Exceções só ocorrem em placas de vídeo e interrupções só ocorrem em teclados.',
      'Interrupções externas nunca usam a tabela de vetores, enquanto exceções dispensam a pilha.',
      'Não existe nenhuma diferença: ambas são geradas exclusivamente pelo controlador USB.',
    ],
    correta: 0,
    explicacao:
      'Uma interrupção de hardware pode chegar a qualquer momento independentemente da instrução atual; já uma exceção decorre diretamente da instrução que a CPU está executando.',
  },
  {
    id: 'f11_q54',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'avancado',
    enunciado:
      'O que significa dizer que uma placa PCIe moderna possui capacidade de "Bus Mastering"?',
    alternativas: [
      'Que a placa substitui a CPU principal na execução do sistema operacional.',
      'Que o próprio dispositivo possui lógica de DMA integrada para iniciar transações de leitura e escrita diretamente na memória principal sem depender de um controlador DMA central legado.',
      'Que a placa controla a energia elétrica de todos os outros slots da placa-mãe.',
      'Que o dispositivo só funciona quando conectado ao primeiro slot físico da placa-mãe.',
    ],
    correta: 1,
    explicacao:
      'Em arquiteturas modernas (PCI/PCIe), placas de rede, controladores NVMe e GPUs atuam como bus masters, gerenciando suas próprias transferências DMA de alta velocidade diretamente contra a RAM.',
  },
  {
    id: 'f11_q55',
    faseId: 'entrada-e-saida',
    ativa: false,
    status: 'reservada',
    dificuldade: 'intermediario',
    enunciado:
      'Por que transferir um único bloco sequencial de 1 MB de um SSD costuma atingir uma vazão (MB/s) muito maior do que realizar 256 leituras aleatórias separadas de 4 KB?',
    alternativas: [
      'Porque SSDs não conseguem ler arquivos menores que 1 MB.',
      'Porque o barramento PCIe reduz sua frequência de clock em leituras pequenas.',
      'Porque uma transferência grande dilui o custo fixo de latência, comando, enfileiramento e interrupção de cada requisição de E/S.',
      'Porque leituras aleatórias de 4 KB desativam automaticamente o controlador de DMA.',
    ],
    correta: 2,
    explicacao:
      'Cada operação individual de E/S paga um overhead fixo de protocolo, tradução de endereços e latência de acesso; agrupar dados em blocos maiores maximiza a fração de tempo dedicada à transferência útil.',
  },
];
