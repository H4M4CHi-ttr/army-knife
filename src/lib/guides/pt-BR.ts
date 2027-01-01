import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsPtBR = {
  "usage": "Como usar",
  "example": "Exemplo e interpretação",
  "exampleInput": "Entrada de exemplo",
  "exampleResult": "O que o resultado significa",
  "limitations": "Entradas aceitas e limites",
  "languages": "Idioma da página",
  "allTools": "Todas as ferramentas",
  "useTool": "Usar a ferramenta nesta página",
  "javascript": "Você pode ler o guia e os exemplos sem JavaScript. Ative o JavaScript para operar a ferramenta.",
  "availability": "Este guia está disponível com a ferramenta ativada ou desativada. O espaço de trabalho interativo respeita as preferências salvas neste navegador.",
  "disabledTitle": "Esta ferramenta está desativada",
  "disabled": "Esta ferramenta está desativada neste navegador. Ative-a em Configurações para usá-la. Abrir o guia não altera suas preferências.",
  "privacy": "As entradas das ferramentas permanecem na memória do navegador; elas nunca são transmitidas, salvas nem adicionadas à URL da página. O aplicativo armazena apenas preferências. Não há uso de analytics ou telemetria."
} satisfies GuideLabels;

export const toolGuidesPtBR = {
  "sqlite-varint": {
    "introduction": "Um rowid negativo ocupa nove bytes. Os oito bits do nono contêm dados.",
    "steps": [
      "Edite um campo para atualizar o outro.",
      "Insira um inteiro de 64 bits com sinal (até 20 caracteres).",
      "Insira um varint SQLite mínimo (1–9 pares hexadecimais, com ou sem um espaço entre pares)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 ocupa dois bytes, 82 2C.",
    "limitations": [
      "Um valor. Entradas acima de 26 caracteres são apagadas."
    ]
  },
  "iso-week": {
    "introduction": "A semana começa na segunda (1). A semana 1 contém a primeira quinta-feira do ano.",
    "steps": [
      "Digite YYYY-MM-DD ou YYYY-Www-D.",
      "Selecione um dia para ver a data semanal."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 é a sexta-feira da semana 53 de 2020.",
    "limitations": [
      "Entradas acima de 10 caracteres são apagadas.",
      "Um traço indica datas fora de 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Os índices começam em zero. O início é inclusivo e o fim é exclusivo.",
    "steps": [
      "Digite B2:D5 ou $A$1 sem o nome da planilha.",
      "Confira a quantidade de células e copie o JSON."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 linhas × 3 colunas = 12 células.",
    "limitations": [
      "Entradas acima de 25 caracteres são apagadas.",
      "Somente índices. Adicione sheetId e confira o tamanho da planilha antes de usar."
    ]
  },
  "atlas-bleed": atlasGuide("pt-BR"),
  "sprite-grid": spriteGuide("pt-BR"),
  "gltf-accessor": gltfGuide("pt-BR"),
  "mipmap": mipGuide("pt-BR"),
  "dib-stride": dibGuide("pt-BR"),
  "pcm-offset": pcmGuide("pt-BR"),
  "sector-boundary": sectorGuide("pt-BR"),
  "cpu-affinity": {
    "introduction": "O bit 0 seleciona a CPU 0. Sobreposições contam uma vez.",
    "steps": [
      "Digite 0-3,8 ou 0x10. Apenas 10 indica a CPU 10.",
      "Confira a contagem e copie a máscara ou a lista."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f seleciona sete CPUs.",
    "limitations": [
      "Entradas acima de 1024 caracteres são apagadas.",
      "Sem detecção de hardware ou alteração de afinidade."
    ]
  },
  "css-width": {
    "introduction": "Se min-width superar max-width, min-width prevalece.",
    "steps": [
      "Digite de 1 a 4 dígitos (0–9999 px). max-width também aceita none.",
      "Informe o preenchimento e a espessura da borda sólida por lado.",
      "Compare a largura do conteúdo e a largura total das duas caixas."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "O mínimo de 320 px prevalece. A largura total é 356 px em content-box e 320 px em border-box.",
    "limitations": [
      "Tamanhos fixos em pixels para um bloco normal. As barras usam a mesma escala e excluem margens.",
      "A largura externa não pode ser menor que a soma do preenchimento e das bordas."
    ]
  },
  "stacking-context": {
    "introduction": "A cria um contexto de empilhamento. A e B formam um bloco em relação a C. B fica sobre o fundo de A.",
    "steps": [
      "A contém B. C vem depois de A no mesmo nível.",
      "Digite auto ou 1 a 4 dígitos com sinal de menos opcional.",
      "Alterne A entre 0 e auto e compare a sobreposição."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C fica na frente. Ao alterar A para auto, B vem para a frente.",
    "limitations": [
      "Apenas estas três caixas com posição absoluta são simuladas. Empates no mesmo contexto seguem a ordem da árvore."
    ]
  },
  "object-fit": {
    "introduction": "Teste um layout de miniatura com uma paisagem sintética. Nenhum arquivo de imagem é necessário.",
    "steps": [
      "Digite as dimensões intrínsecas da imagem e da caixa de conteúdo em pixels CSS.",
      "Escolha um modo de ajuste e mova os controles deslizantes horizontal e vertical.",
      "Compare as duas visualizações e copie as declarações para a regra CSS da imagem."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "cover centralizado mostra os 900 × 900 pixels centrais, começando em x = 350.",
    "limitations": [
      "Cada eixo aceita de 0 a 100% em passos de 1%. Defina o tamanho do elemento separadamente.",
      "Os valores são arredondados para 3 casas decimais. Regiões muito finas podem sumir na escala de visualização."
    ]
  },
  "dns-serial": {
    "introduction": "Verifique uma alteração de SOA proposta antes de publicar uma zona.",
    "steps": [
      "Digite o serial SOA atual.",
      "Digite o serial proposto em decimal.",
      "Verifique a ordem e os intervalos de seriais mais recentes."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 é mais recente por 3 passos porque 0 vem depois de 4294967295.",
    "limitations": [
      "Apenas os dois números informados são comparados. Nenhuma consulta DNS é enviada.",
      "A RFC 1982 trata distâncias para frente de 1 a 2147483647 como mais recentes. Em 2147483648 a ordem é indefinida."
    ]
  },
  "pg-numeric": {
    "introduction": "Verifique uma coluna PostgreSQL NUMERIC(p,s) ou DECIMAL(p,s) antes de importar dados ou reduzir sua precisão.",
    "steps": [
      "Digite um decimal com ou sem sinal usando dígitos ASCII e ponto decimal se necessário.",
      "Defina a precisão p e a escala s. Quando s excede p, apenas valores fracionários próximos de zero cabem.",
      "Compare o candidato arredondado com o limite da coluna. Copiar fica disponível apenas quando o valor cabe."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 arredonda para 1000.00, acima do limite de 999.99. Aumente p para 6 para armazená-lo na mesma escala.",
    "limitations": [
      "Até 2.048 caracteres. Sem notação exponencial, valores especiais, SQL, conexão com banco de dados ou outras restrições de coluna.",
      "O PostgreSQL 15+ arredonda primeiro para a escala, desempatando para longe de zero. Uma escala negativa arredonda à esquerda do ponto decimal."
    ]
  },
  "frame-timecode": {
    "introduction": "Localize um corte em um editor ou em uma sequência numerada de imagens. A primeira imagem tem índice 0 e número de quadro 1.",
    "steps": [
      "Escolha a taxa do vídeo. Em 29.97 ou 59.94, selecione DF para drop-frame ou NDF para non-drop-frame.",
      "Digite um índice de 1–7 dígitos começando em 0, ou use HH:MM:SS:FF (HH:MM:SS;FF para DF).",
      "Avance ou volte um quadro por vez para conferir o corte. Copiar leva apenas o índice ou timecode convertido."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "O índice 1799 é 00:00:59;29. Avance um quadro para chegar ao índice 1800 em 00:01:00;02.",
    "limitations": [
      "Apenas taxa constante, início em zero e um único ciclo de timecode de 24 horas. Nenhum vídeo ou faixa de timecode é lido.",
      "O tempo decorrido é o início do quadro arredondado para milissegundos. Um rótulo de timecode não é um cronômetro.",
      "DF pula rótulos, não imagens. Exceto a cada décimo minuto, o primeiro quadro de cada minuto é numerado como 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Recolha uma lista de prefixos registrada no menor conjunto equivalente sem ampliar sua cobertura de endereços.",
    "steps": [
      "Informe CIDRs IPv4 ou IPv6 alinhados como um array JSON de strings. Use uma única família e um prefixo decimal explícito; bits de host são rejeitados.",
      "Duplicatas e blocos contidos contam uma única vez. A mesclagem ocorre apenas quando a união exata não muda; lacunas nunca são preenchidas e bits de host nunca são mascarados silenciosamente. A saída é ordenada numericamente e minimal. IPv6 mapeado para IPv4 permanece IPv6 e mantém a notação mista existente.",
      "Copie ou baixe explicitamente a lista completa de CIDRs terminada por quebra de linha ou o relatório JSON completo. O JSON inclui a família, a contagem de entradas, cada prefixo e extremidade, além das contagens decimais exatas de endereços."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Cinco entradas IPv4 são consolidadas em 192.0.2.0/24 e 198.51.100.0/24, totalizando 512 endereços distintos. O exemplo IPv6 é consolidado em 2001:db8::/64 com exatamente 18446744073709551616 endereços.",
    "limitations": [
      "Apenas união de conjuntos de endereços, não uma política de roteamento ou firewall. As contagens incluem todos os endereços, não apenas hosts utilizáveis. Não há validação de alcançabilidade, propriedade, ordem de ACL, permissões ou implantação. Intervalos brutos, subtração e interseção estão fora desta ferramenta; famílias mistas são rejeitadas.",
      "1–128 strings JSON; entrada UTF-8 bruta de até 8.192 bytes; cada CIDR com até 64 caracteres ASCII. Exige prefixo decimal explícito, sem espaços em branco, zonas, colchetes, máscaras de rede ou zeros à esquerda em IPv4. Qualquer item inválido impede toda a saída; sua primeira posição é exibida. Até 2.048 unidades UTF-16 atualizam imediatamente; entradas maiores aguardam 800 ms ou aplicação manual, com cancelamento. No máximo 128 prefixos completos, 128 KiB de JSON e 8 KiB de texto simples; sem truncamento. Importações e colagens com CR/CRLF mantêm os bytes originais em uma visualização somente leitura; substitua para editar novamente.",
      "Entrada, arquivos e resultados permanecem na memória e são limpos ao navegar entre ferramentas/idiomas ou recarregar a página. Sem API, consulta de rede, telemetria, fonte externa, estado de entrada na URL ou armazenamento persistente. Cópia/download apenas sob solicitação."
    ]
  },
  "git-status": {
    "introduction": "Cole a saída de git status --porcelain=v1. Adicione --ignored para incluir entradas ignoradas.",
    "steps": [
      "Use o formato porcelain v1 baseado em linhas sem cabeçalhos de branch ou stash. O Git não imprime nada quando não há entradas a relatar.",
      "Aspas e escapes com barra invertida são mantidos como o Git os imprimiu. A seta separa o caminho original do destino.",
      "Uma entrada pode contar tanto como preparada (staged) quanto não preparada (unstaged). Conflitos contam separadamente e diretórios contam como uma entrada cada."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Seis entradas, incluindo três preparadas (staged), uma não preparada (unstaged), uma não rastreada, uma ignorada e uma em conflito.",
    "limitations": [
      "Até 32 KiB de texto UTF-8 e 200 entradas. Há suporte para LF e CRLF."
    ]
  },
  "git-branch": {
    "introduction": "Verifique nomes literais de branches e explique sintaxes inválidas sem acessar um repositório.",
    "steps": [
      "Informe um array JSON de strings. Espaços em branco, maiúsculas/minúsculas e grafia Unicode são mantidos exatamente.",
      "Branches literais permitem nomes de um nível e U+0040, mas rejeitam HEAD e hífen inicial. Rejeita componentes vazios, iniciados por ponto ou terminados em .lock, pontos consecutivos, ponto final, sintaxe de reflog, controles ASCII/espaço/DEL e ~ ^ : ? * [ ou barra invertida. Sem remoção de espaços, reparo ou normalização.",
      "Copie ou baixe explicitamente o JSON completo: nomes originais, contagens de bytes UTF-8, validade, referências completas (null se inválidas), códigos de problema estáveis e contagens de toda a entrada."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Sete nomes: quatro válidos, três inválidos. HEAD é reservado; topic..draft e build.lock/job violam a sintaxe. U+0040 é um branch literal válido. Um nome que parece completo recebe outro prefixo refs/heads/.",
    "limitations": [
      "Apenas sintaxe: sem verificação de existência, permissões, regras de hospedagem remota, colisões de prefixo, portabilidade do sistema de arquivos ou segurança de shell. Sem expansão de histórico ou execução de comandos. Referências que parecem completas são nomes literais: refs/heads/main torna-se refs/heads/refs/heads/main. Um nome válido não garante que a criação do branch terá sucesso.",
      "1–128 strings JSON, entrada bruta de até 8.192 bytes UTF-8 e cada nome de até 512 bytes; estes são limites da ferramenta, não do Git. Surrogates isolados, BOM, JSON malformado, valores que não são strings e violações de limite falham sem saída parcial. Até 2.048 unidades UTF-16 atualizam imediatamente; entradas maiores aguardam 800 ms ou aplicação manual e podem ser canceladas. A tabela exibe uma prévia de 32 linhas; o JSON completo é limitado a 128 KiB. Colagem/importação com CR/CRLF preserva os bytes originais em uma visualização somente leitura; substitua para retomar a edição.",
      "Entrada/resultados permanecem na memória e são limpos ao navegar entre ferramentas/idiomas ou recarregar a página. Arquivos são lidos localmente. Nenhum repositório, API, telemetria ou fonte externa é acessado. Entrada/resultados nunca entram em uma URL ou armazenamento persistente. Cópia/download apenas sob solicitação."
    ]
  },
  "csv-key-diff": {
    "introduction": "Use esta ferramenta para auditar duas exportações após uma migração ou importação. Leia primeiro o resumo do esquema e depois inspecione as linhas para ver quais valores mudaram.",
    "steps": [
      "Cole ou importe ambas as tabelas. Defina cada formato e selecione uma ou mais colunas em comum como chave.",
      "O download inclui todas as alterações. Textos semelhantes a fórmulas e valores que começam com apóstrofo recebem um apóstrofo protetor. Importe as colunas como texto para preservar os IDs em planilhas."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "O nome de 001 mudou, 002 foi removido e 003 foi adicionado. A coluna legacy foi removida e region foi adicionada.",
    "limitations": [
      "A ordem das linhas e colunas não afeta a correspondência. Colunas adicionadas e removidas são listadas separadamente e suas células contam como alterações nas linhas correspondentes.",
      "Cada entrada permite até 256 KiB, 5.000 registros de dados, 32 colunas e 20.000 células de dados. Comparações maiores aguardam 800 ms ou podem ser aplicadas manualmente e canceladas.",
      "Os dados permanecem na memória do navegador. Apenas o download explícito em CSV grava os resultados em um arquivo."
    ]
  },
  "binary-hex": {
    "introduction": "Inspecione os bytes exatos de um arquivo sem abri-lo como texto nem enviá-lo para outro lugar. Copie a página atual como um dump hexadecimal em texto simples e selecione o offset de uma correspondência para ir até ele.",
    "steps": [
      "Abra um arquivo binário local ou cole pares completos de bytes hexadecimais. Apenas espaço ASCII, tabulação (tab), CR e LF podem separar os pares.",
      "Use decimal ou hexadecimal com prefixo 0x. Cada página começa no offset exato e exibe até 512 bytes.",
      "Escolha um início e um comprimento em bytes usando decimal ou hexadecimal com 0x. A busca cobre apenas esse intervalo, até 4 MiB, e inclui correspondências sobrepostas."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "O byte 10 é NUL (00). O byte 11 é FF, que é um UTF-8 inválido. Buscar por E6 a partir do byte 0 ao longo de 22 bytes encontra 0x0000000d e 0x00000010.",
    "limitations": [
      "Arquivos de até 1 TiB. Texto hexadecimal de até 65.536 caracteres, incluindo separadores.",
      "Informe de 1 a 256 pares completos de bytes, até 1.024 caracteres, incluindo separadores.",
      "Cada página é decodificada separadamente. Sequências malformadas ou divididas produzem . Caracteres de controle e formatação são exibidos como sequências de escape. Bytes ASCII não imprimíveis aparecem como pontos no dump.",
      "A visualização lê apenas a fatia solicitada, no máximo 512 bytes. Buscas de até 4 KiB são executadas imediatamente. Buscas maiores usam um atraso automático de 800 ms ou aplicação manual, com cancelamento e tempo limite de cinco segundos. Os primeiros 64 offsets correspondentes são exibidos e a contagem abrange todo o intervalo solicitado.",
      "A entrada e os resultados permanecem na memória do navegador. Uma cópia explícita contém apenas a página hex/ASCII atual."
    ]
  },
  "gitignore": {
    "introduction": "Visualize previamente quais caminhos não rastreados o Git ignoraria. Use o número da regra informada para encontrar correspondências inesperadas ou ver qual diretório pai impede que uma negação tenha efeito.",
    "steps": [
      "Cole o .gitignore raiz e um caminho relativo por linha. Use / entre os componentes e termine um caminho de diretório com /.",
      "Tratar barras invertidas nos caminhos candidatos como separadores do Windows",
      "Baixar relatório em JSON"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt é ignorado porque build/ é ignorado na linha 2. logs/keep.log é incluído pela linha 5 e docs/notes/draft1.md é ignorado pela linha 6.",
    "limitations": [
      "A última regra correspondente vence para cada caminho. Se um ancestral for ignorado, o diretório ignorado mais próximo da raiz decide o resultado. Este teste com diferenciação entre maiúsculas e minúsculas aplica um único arquivo de regras raiz a caminhos não rastreados. Regras aninhadas e globais, arquivos rastreados e links simbólicos estão fora de escopo.",
      "Os caminhos têm até 32 componentes e não podem conter componentes vazios, . ou .. . Espaços são significativos. Para caminhos do Windows, habilite a conversão de separadores apenas para os candidatos e omita letras de unidade e prefixos UNC.",
      "Ambas as entradas aceitam UTF-8 com LF ou CRLF. Um BOM no início do arquivo de regras é ignorado. Execuções grandes usam um worker cancelável com aplicação automática de 800 ms, aplicação manual e tempo limite de 5 segundos. Exceder o limite de trabalho não gera relatório.",
      "A entrada e os resultados permanecem na memória do navegador. Use o download em JSON para salvar uma cópia localmente."
    ]
  },
  "hreflang": {
    "introduction": "Use esta ferramenta antes de publicar páginas localizadas ou ao depurar um link de retorno ausente. Copie o elemento head real de cada versão que deseja comparar.",
    "steps": [
      "Informe a URL HTTP(S) absoluta de cada página e cole seu head HTML ou o documento completo.",
      "Nenhuma das fontes pode verificar links de retorno de destinos fora deste par."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "As duas páginas listam os mesmos destinos em japonês e inglês. O fallback compartilha a URL em inglês. O destino em coreano não está verificado.",
    "limitations": [
      "Os formatos de idioma, escrita (script) e região são verificados. Atribuições de código, páginas no ar, cabeçalhos, sitemaps e indexação estão fora da verificação.",
      "Cada fonte HTML é limitada a 64 KiB e 64 declarações. URLs e valores de idioma são limitados a 2.048 e 64 bytes UTF-8, respectivamente. Acima de 4.096 unidades UTF-16 no total, a inspeção aguarda 800 ms ou pode ser aplicada manualmente e cancelada.",
      "A entrada e os resultados permanecem na memória do navegador. Nenhum HTML é renderizado nem recursos são solicitados a partir dele."
    ]
  },
  "icalendar": {
    "introduction": "Inspecione eventos, identificadores de fuso horário e definições de recorrência a partir de um arquivo iCalendar (.ics) local ou texto colado.",
    "steps": [
      "Abra um arquivo .ics em UTF-8 ou cole seu conteúdo. Expanda um evento para ver seus campos e a instância de recorrência original.",
      "Este é um inspetor de eventos da RFC 5545. Ele exibe datas registradas e definições de recorrência sem converter fusos horários nem expandir instâncias. Os diagnósticos cobrem campos selecionados. Verifique o arquivo original para outras propriedades e componentes.",
      "Copie ou baixe o relatório completo da inspeção. Os limites de visualização e eventuais diagnósticos omitidos são mostrados acima."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "O exemplo contém um evento semanal, uma ocorrência movida, um fechamento de dia inteiro e o fuso horário Example/Office.",
    "limitations": [
      "Os limites são 256 KiB de entrada, 8.192 linhas físicas, 8.192 unidades UTF-16 por linha desdobrada (unfolded), 512 componentes, profundidade de aninhamento 8 e 1 MiB de JSON. Entradas acima de 4.096 unidades UTF-16 aguardam 800 ms ou podem ser aplicadas manualmente. A execução do worker expira após 5 segundos e pode ser cancelada.",
      "A entrada e os resultados permanecem na memória e são limpos ao navegar ou recarregar a página. O arquivo é lido localmente. Nenhum recurso remoto ou serviço de calendário é acessado."
    ]
  },
  "redis-slots": {
    "introduction": "Calcule os slots e as hash tags de chaves UTF-8 registradas e compare seu posicionamento sem se conectar ao Redis.",
    "steps": [
      "Informe um array JSON de strings. Use uma string vazia para uma chave vazia; espaços e caracteres de controle escapados fazem parte da chave.",
      "Calcule o hash do texto não vazio entre a primeira chave de abertura e a próxima chave de fechamento; caso contrário, calcule o hash da chave inteira. Um primeiro par vazio impede a busca por uma tag posterior. CRC16/XMODEM módulo 16384 gera os slots 0–16383. O texto nunca é aparado (trimmed) nem normalizado.",
      "Copie ou baixe explicitamente o relatório JSON completo, incluindo chaves originais, tags selecionadas, contagens de bytes, CRC16 hexadecimal de quatro dígitos, slots inteiros e totais de slots de toda a entrada."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "As duas primeiras chaves do exemplo selecionam user1000 e compartilham o slot 3443. Um primeiro par de chaves vazio calcula o hash da chave inteira; chaves aninhadas selecionam o primeiro conteúdo interno. A chave vazia resulta no slot 0.",
    "limitations": [
      "Apenas aritmética local de slots. Slots iguais podem colidir e não provam chaves iguais, existência da chave, posicionamento em nó, disponibilidade ou sucesso do comando. Apenas chaves de texto UTF-8; chaves binárias arbitrárias e otimização de slots por padrão glob estão fora desta ferramenta.",
      "1–128 strings JSON; entrada bruta de até 8.192 bytes UTF-8; cada chave decodificada de até 1.024 bytes. Chaves vazias e NUL/CR/LF escapados são suportados. Rejeita surrogates isolados, BOM, JSON malformado e valores que não são strings sem saída parcial. Até 2.048 unidades UTF-16 são aplicadas imediatamente; entradas maiores aguardam 800 ms ou aplicação manual, com cancelamento. A tabela rotulada exibe 32 linhas; o JSON completo é limitado a 64 KiB. Colagens e importações com CR/CRLF mantêm os bytes originais em uma visualização protegida somente leitura; use a substituição para retomar a edição.",
      "A entrada e os resultados permanecem na memória e são limpos ao navegar entre ferramentas/idiomas ou recarregar a página. Arquivos são lidos localmente; o BOM é preservado para rejeição. Nenhum servidor, analytics ou telemetria é acessado. Nenhuma entrada ou resultado é salvo em uma URL ou armazenamento persistente. Cópia/download ocorre apenas sob solicitação."
    ]
  },
  "websocket-accept": {
    "introduction": "Calcule o Sec-WebSocket-Accept esperado a partir de uma chave de cliente registrada e compare uma resposta localmente, sem abrir uma conexão.",
    "steps": [
      "Cole os valores dos campos sem os nomes dos cabeçalhos. Deixe a resposta completamente vazia apenas para calcular. Pequenas edições são aplicadas imediatamente.",
      "Copie ou baixe o relatório JSON completo e o cabeçalho de resposta esperado separadamente. O cabeçalho sozinho não é uma resposta HTTP completa."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "A chave de exemplo pública da RFC 6455 dGhlIHNhbXBsZSBub25jZQ== produz s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. A resposta de amostra registrada corresponde; nenhuma requisição de rede é feita.",
    "limitations": [
      "Accept = Base64(SHA-1(chave codificada + GUID)). Aplique o hash ao texto Base64 ASCII da chave, não ao nonce decodificado. SHA-1 é a etapa fixa do protocolo RFC 6455.",
      "Apenas esses dois valores de campo registrados são verificados. Uma correspondência não valida um handshake completo, identidade do par, aleatoriedade do nonce, TLS, CONNECT estendido do HTTP/2, conectividade ou frames. Nenhum socket é aberto e nenhuma chave é gerada.",
      "Cada entrada bruta: 128 bytes UTF-8. Chave: Base64 padrão canônico com preenchimento (padding) para 16 bytes (24 caracteres). Resposta: 20 bytes (28 caracteres). Apenas espaços/tabulações ASCII externos são removidos. Bits de preenchimento diferentes de zero, Base64URL, preenchimento ausente, quebras de linha, nomes de cabeçalho, listas e outros espaços em branco são rejeitados. Uma resposta contendo apenas espaços em branco é inválida; somente um campo exatamente vazio omite a comparação.",
      "O cancelamento interrompe a espera e descarta resultados tardios; ele não pode interromper o cálculo nativo do digest em si.",
      "Entradas e relatórios permanecem na memória e são limpos ao navegar entre ferramentas/idiomas ou recarregar a página. Arquivos UTF-8 soltos explicitamente são lidos localmente; um BOM é mantido e rejeitado. Sem requisições de entrada/resultado, logs, URL ou armazenamento persistente. Cópia e download exigem ações explícitas."
    ]
  },
  "http-accept": {
    "introduction": "Compare intervalos Accept registrados com Content-Types oferecidos: pesos q exatos, precedência de curingas e exclusões, sem enviar requisições.",
    "steps": [
      "Informe o valor de Accept e um Content-Type oferecido por linha. Um campo presente vazio difere de um campo ausente.",
      "A especificidade determina q antes de classificar as ofertas. Um q=0 exato sobrescreve um curinga positivo; q ausente significa 1. Os pesos usam milésimos exatos.",
      "Compare os intervalos determinantes e os valores exatos de q e, se necessário, copie/baixe explicitamente o relatório JSON completo."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json fica em primeiro com q=1. text/html é excluído por seu q=0 específico, apesar de text/*;q=0.5.",
    "limitations": [
      "Modelo literal de parâmetros ASCII: nomes/tipo/subtipo e valores de charset ignoram maiúsculas e minúsculas; outros valores correspondem exatamente após remover as aspas. Sem parâmetros padrão, semântica de registro, aliases de sufixo/charset ou negociação de idioma ou codificação. Apenas curingas */* e tipo/* são suportados. Valores q conflitantes com a mesma especificidade limpam o relatório como ambíguo.",
      "Ofertas positivas são classificadas por q, com a ordem de oferta servindo de desempate nesta pré-visualização. Isso não garante a escolha de um servidor.",
      "Nenhuma correspondência não garante HTTP 406: um servidor pode ignorar Accept. Nenhum servidor é contatado ou testado.",
      "Cada entrada bruta: 8 KiB UTF-8. No máximo 32 intervalos / 64 posições de vírgula, 32 ofertas / 64 posições de linha LF ou CRLF, 16 parâmetros únicos / 32 posições de ponto e vírgula por entrada. Posições vazias contam. Acima de 2.048 caracteres combinados: atraso de 800ms, aplicação manual ou cancelamento da espera. Sem resultados parciais.",
      "Entrada e relatórios permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Apenas copiar/baixar explicitamente exporta o JSON. Nenhuma entrada vai para requisições, URLs, armazenamento ou logs."
    ]
  },
  "http-link": {
    "introduction": "Inspecione localmente destinos de paginação registrados, relações e parâmetros Link ordenados, sem buscar URLs.",
    "steps": [
      "Cole um valor de campo combinado sem Link: nem quebras de linha. Una múltiplos valores com vírgulas. Pequenas edições são aplicadas imediatamente.",
      "Leia o destino não resolvido, o primeiro rel e cada parâmetro. Copie ou baixe o JSON explicitamente, se necessário."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Três destinos registrados: próxima página, última página e um link de preload/stylesheet. A vírgula entre aspas permanece em title; destinos relativos permanecem inalterados.",
    "limitations": [
      "Apenas inspeção de estrutura. Destinos e anchor permanecem não resolvidos; validade de URI, registros oficiais, decodificação de title* e semântica de atributos não são verificados. Nenhum link é seguido.",
      "UTF-8 bruto: 8 KiB; 32 links; 64 posições de vírgula incluindo vazias; 32 parâmetros por link. Acima de 2.048 caracteres: atraso de 800ms/aplicação manual, com cancelamento pendente. Sem relatórios parciais.",
      "Entrada e resultados permanecem na memória. Navegação, mudança de idioma e recarregamento os limpam. Apenas copiar/baixar explicitamente exporta os resultados."
    ]
  },
  "chrome-trace": {
    "introduction": "Cada tarefa confirmada inclui sua posição de evento, IDs de processo e thread, timestamp do trace e duração decorrida.",
    "steps": [
      "Salve uma gravação no painel Performance do Chrome DevTools e abra aqui seu arquivo .json ou .json.gz. A análise é executada nesta aba.",
      "Escolha Aplicar para executar imediatamente ou mantenha a aplicação automática ativada. Verifique a duração e quaisquer registros incertos."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "A tarefa do renderer de 50.001 µs é contabilizada. A tarefa de exatamente 50.000 µs e a tarefa da thread do navegador são excluídas.",
    "limitations": [
      "Até 8 MiB de JSON, 4 MiB de entrada gzip, 8 MiB após descompressão, 50.000 eventos, 250.000 valores JSON e 10 segundos de processamento.",
      "Usa metadados de nome de thread do renderer e eventos completos RunTask. A temporização usa microssegundos inteiros exatos. Acompanha todos os renderers identificados em conjunto, incluindo os de frames ou páginas separadas."
    ]
  },
  "json-patch": {
    "introduction": "O JSON Patch endereça valores individuais com JSON Pointer. Cada operação enxerga o documento deixado pela anterior, permitindo verificar índices de array e pré-condições antes de aplicar um patch em outro lugar.",
    "steps": [
      "Cole um documento JSON base e um array de operações de patch. Edições leves são aplicadas imediatamente. Entradas maiores ou mais complexas aguardam 800 ms ou podem ser aplicadas manualmente.",
      "A remoção da raiz é rejeitada porque não deixa nenhum documento JSON. Entradas e resultados permanecem nesta aba do navegador. Copiar e baixar só ficam disponíveis após todas as operações terem sucesso."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Suporta add, remove, replace, move, copy e test. Os caminhos usam JSON Pointer. \"\" aponta para a raiz e \"/\" aponta para um membro com chave vazia.",
      "Chaves duplicadas e números que perdem precisão são rejeitados.",
      "Cada entrada aceita até 16 KiB UTF-8 e 2.000 valores JSON. Máximo de 128 operações, profundidade 32, 4.000 valores no resultado e 128 KiB de JSON compacto em cada etapa."
    ]
  },
  "json-merge-patch": {
    "introduction": "Pré-visualize a mesclagem de objetos RFC 7396, a exclusão de membros null e a substituição completa de arrays usando um alvo e um patch, sem enviar requisições.",
    "steps": [
      "Informe um documento JSON de destino e um documento JSON Merge Patch em seus campos rotulados. Pequenas edições são aplicadas imediatamente; edições maiores usam controles de atraso/aplicação manual.",
      "Verifique o documento mesclado, especialmente chaves excluídas e arrays substituídos. Copie ou baixe explicitamente o JSON resultante quando necessário."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title passa a ser Published; owner.name e archived permanecem; owner.contact é excluído; tags passa a conter apenas [new].",
    "limitations": [
      "Um membro de objeto null exclui sua chave; uma chave não mencionada permanece. Arrays são substituídos por completo, incluindo elementos null. Um patch null no nível superior produz null. Patches de objeto aplicados a não objetos começam de um objeto vazio.",
      "Apenas pré-visualização local de valores RFC 7396. Não aplica operações RFC 6902 JSON Patch, não envia HTTP PATCH, não altera arquivos, não valida um esquema nem prevê o comportamento de um servidor.",
      "Chaves duplicadas e números que perdem dígitos decimais são rejeitados. Inteiros inseguros, overflow e underflow não são suportados. Formatação, ordem de chaves de objeto, grafia numérica e grafia de zero negativo podem mudar.",
      "Cada entrada UTF-8 bruta: 16 KiB, 2.000 valores JSON, profundidade 32 (raiz 0). Resultado: 4.000 valores, profundidade 32, 128 KiB de JSON formatado. Entrada combinada acima de 2.048 caracteres: atraso de 800ms ou aplicação manual com cancelamento. Qualquer erro limpa todo o resultado; nada é truncado.",
      "Entradas e resultado permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Apenas copiar/baixar explicitamente exporta o documento mesclado. Nenhuma entrada vai para URLs, armazenamento, logs ou requisições."
    ]
  },
  "content-range": {
    "introduction": "Inspecione um Content-Range de bytes registrado com contagens exatas de intervalo, total, prefixo e sufixo, sem contatar um servidor.",
    "steps": [
      "Cole um valor de campo ou uma linha Content-Range:. Este cálculo limitado é atualizado imediatamente, mesmo com a aplicação automática adiada desativada.",
      "Copie ou baixe o relatório JSON completo explicitamente. As contagens de prefixo/sufixo e a cobertura total são descrições aritméticas, não evidência de que os bytes foram recebidos."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "O exemplo sintético começa em 9007199254740993, acima de Number.MAX_SAFE_INTEGER. Seu intervalo inclusivo e seu sufixo final têm exatamente 1000 bytes cada; nenhum inteiro é arredondado.",
    "limitations": [
      "Apenas sintaxe e aritmética de campo de bytes registrado. Os deslocamentos começam em 0 e incluem ambos os extremos. As contagens referem-se à representação selecionada (bytes codificados quando há codificação de conteúdo), não ao progresso de download ou enquadramento na rede. Nenhuma validação de status, correspondência de requisição, Content-Length, corpo, multipart, descompressão ou retomada segura é realizada.",
      "Para a forma bytes */length, apenas o comprimento completo declarado está disponível. Nenhum intervalo está presente; isso não implica um corpo de resposta de zero bytes nem valida a requisição original.",
      "Entrada bruta: 256 bytes UTF-8. Cada parte decimal: 1–40 dígitos ASCII, incluindo zeros à esquerda; contagens derivadas podem ter 41 dígitos. Apenas bytes first-last/length, bytes first-last/* e bytes */length. Um espaço ASCII após bytes; espaços/tabulações ASCII externos e um prefixo opcional Content-Range: são aceitos. Sem quebra de linha (folding), campos extras, unidades alternativas ou resultados parciais. Inteiros são exportados como strings decimais exatas; null significa desconhecido/inaplicável.",
      "Entradas e relatórios permanecem na memória e são limpos ao mudar de ferramenta/idioma ou ao recarregar. Arquivos UTF-8 soltos explicitamente são lidos localmente; um BOM é mantido e rejeitado pela gramática ASCII. Não há requisições, logs, URLs nem armazenamento persistente para entradas/resultados. Copiar e baixar são ações explícitas."
    ]
  },
  "http-vary": {
    "introduction": "Compare duas requisições registradas usando o campo Vary da resposta armazenada para verificar se os cabeçalhos indicados correspondem.",
    "steps": [
      "Cole o campo Vary da resposta armazenada e os cabeçalhos das requisições original e posterior.",
      "Cole um valor separado por vírgulas, uma ou mais linhas Vary:, ou deixe em branco se estiver ausente. Até 2 KiB e 64 posições separadas por vírgula.",
      "Cole um par Name: value por linha. Em branco representa uma requisição sem cabeçalhos. Até 8 KiB e 64 linhas."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language corresponde após a normalização. Accept-Encoding difere, X-Region está ausente em ambas as requisições e X-View é incerto.",
    "limitations": [
      "A comparação cobre a condição Vary. A reutilização de cache também depende da URI, do método, do frescor (freshness) e da validação.",
      "Os valores são comparados nesta aba e limpos ao navegar ou recarregar. O resultado exibe nomes de campos, contagens de linhas e motivos sem expor os valores."
    ]
  },
  "css-grid-placement": {
    "introduction": "Informe a quantidade de trilhas explícitas e os valores de grid-row e grid-column para um item.",
    "steps": [
      "Use de 1 a 12 trilhas explícitas por eixo. Informe um posicionamento numérico como 2, -2 / 4 ou -6 / span 3.",
      "A área sombreada representa o item. O contorno tracejado delimita a grade explícita. Os rótulos mostram os números de linha positivos e negativos quando ambos se aplicam."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "O item ocupa três linhas e quatro colunas. Duas linhas implícitas aparecem antes das linhas explícitas, e duas colunas implícitas aparecem depois das colunas explícitas.",
    "limitations": [
      "O diagrama usa trilhas iguais, escrita horizontal e direção da esquerda para a direita. Ele cobre um item no fluxo normal com uma linha definida em cada eixo. Linhas nomeadas, posicionamento automático e dimensionamento de trilhas CSS estão fora desta pré-visualização.",
      "Cada campo aceita até 48 caracteres. A pré-visualização suporta até 24 trilhas no total por eixo e usa números inteiros exatos."
    ]
  },
  "svg-viewbox": {
    "introduction": "Informe as dimensões do viewBox e da viewport e experimente diferentes alinhamentos e modos de ajuste.",
    "steps": [
      "Use um ponto decimal ASCII e até seis casas decimais. Cada campo aceita até 24 caracteres. As dimensões devem ser positivas.",
      "meet ajusta toda a caixa para caber. slice preenche a viewport e pode recortar a caixa. none estica cada eixo de forma independente."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Com xMidYMid meet, um viewBox de 100 × 100 em uma viewport de 240 × 120 tem escala 1.2 e translação em X de 60.",
    "limitations": [
      "Em SVG matrix(a b c d e f), a e d são as escalas X e Y; e e f são as translações X e Y. Os valores usam aritmética binária de ponto flutuante. Os decimais exibidos preservam os valores calculados e podem incluir pequenos erros de arredondamento.",
      "Regiões muito estreitas podem ficar pequenas demais para serem vistas neste tamanho de pré-visualização.",
      "Os cálculos permanecem nesta aba. A pré-visualização desenha um retângulo sintético a partir dos números."
    ]
  },
  "css-selector": {
    "introduction": "Cole um fragmento HTML e um seletor CSS. A ferramenta analisa o fragmento em dados e lista os elementos correspondentes na ordem da árvore.",
    "steps": [
      "Comece com .price para ver todos os preços. Use um seletor de atributo ou :has() para restringir a correspondência a um card específico.",
      "Use o caminho numerado para localizar uma correspondência. Os números começam em 1 e contam todos os elementos irmãos em cada nível. Copiar exporta a contagem e as linhas visíveis como JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "O exemplo corresponde apenas ao preço do chá verde ($12). Exclua o article do chá verde e execute o mesmo seletor para obter zero correspondências, mantendo a xícara de cerâmica presente.",
    "limitations": [
      "Use seletores de tag, ID, classe, atributo, relacionamento ou estruturais, como :has() e :first-child. Esta verificação estática usa a árvore analisada. Layout, estado interativo, pseudoelementos, namespaces e conteúdo aninhado de template estão fora do escopo. A correspondência e a aceitação de sintaxe no navegador podem diferir desta verificação estática.",
      "O HTML permanece nesta aba. Scripts e manipuladores de eventos permanecem inativos, e os recursos no fragmento nunca são buscados."
    ]
  },
  "svg-path": {
    "introduction": "Pontos finais relativos são resolvidos para coordenadas absolutas, e cada comando implícito recebe sua própria linha.",
    "steps": [
      "Cole o conteúdo do atributo d de um path ou carregue o exemplo.",
      "Confira o contorno e os limites e siga os pontos finais absolutos na ordem dos comandos."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "O exemplo desenha um contorno fechado com curvas quadráticas e um arco. Seu comando de fechamento retorna a (15, 80).",
    "limitations": [
      "Até 8.192 unidades de código UTF-16 e 256 grupos de comandos. Os valores e as coordenadas resolvidas devem permanecer entre ±1.000.000. Um número de entrada diferente de zero deve ter magnitude de pelo menos 0.000001.",
      "Os pontos finais usam aritmética de ponto flutuante. Os limites usam a geometria SVG do navegador em unidades de usuário e excluem o traço (stroke). Os valores exibidos são arredondados para nove algarismos significativos.",
      "A entrada permanece nesta aba. Cole apenas os dados do caminho, sem nenhuma marcação SVG."
    ]
  },
  "css-font-weight": {
    "introduction": "Informe o peso computado e os pesos disponíveis para uma família após a correspondência de largura e estilo.",
    "steps": [
      "Informe normal (400), bold (700) ou um número decimal de 1 a 1000 com até três casas decimais. Use um ponto decimal ASCII. Limite: 32 bytes UTF-8.",
      "Uma face por linha. Informe um peso ou dois extremos inclusivos separados por espaço ou tabulação. Os extremos aceitam normal e bold, e a ordem inversa é normalizada. Limite: 64 linhas e 2.048 bytes UTF-8."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 vence na linha 2 porque a busca a partir de 450 sobe primeiro até 500, mesmo que 449 seja numericamente mais próximo.",
    "limitations": [
      "O resultado cobre apenas a correspondência de peso. O carregamento da fonte, a cobertura de glifos, a síntese e outras etapas de correspondência do navegador podem afetar o que é renderizado.",
      "Entradas e resultados permanecem nesta aba. Sair ou recarregar a ferramenta limpa os dados."
    ]
  },
  "pg-text-array": {
    "introduction": "Converta valores text[] do PostgreSQL e arrays JSON localmente, preservando nulos, strings vazias, aspas e barras invertidas.",
    "steps": [
      "Selecione o formato de entrada. Entradas de até 2.048 caracteres são atualizadas imediatamente; entradas maiores usam aplicação automática em 800ms ou aplicação manual. Alterar o modo limpa a entrada.",
      "Copie ou baixe explicitamente qualquer uma das saídas completas. Valores com aparência numérica permanecem como strings. Aspas e espaçamento são normalizados; a grafia original não é preservada. Entradas do PostgreSQL que contêm CR/CRLF usam uma visualização somente leitura; substitua o texto ou importe um novo arquivo para editar. Cancelar interrompe o trabalho pendente; o cálculo síncrono limitado não pode ser interrompido depois de iniciado."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Sete itens incluem um nulo, o literal NULL, uma string vazia, uma vírgula incorporada, aspas, barra invertida e texto em japonês. O JSON preserva as strings sem conversão numérica; o texto canônico do array coloca todas as strings entre aspas.",
    "limitations": [
      "Apenas valores text[] vazios ou unidimensionais delimitados por vírgula, assumindo array_nulls=on. Sem conexão com banco de dados ou inferência de tipos. Prefixos de dimensão, arrays aninhados, outros tipos de elementos, invólucros de string SQL, casts e expressões ARRAY não são suportados. A saída é texto de parâmetro de array, não um literal de string com escape SQL.",
      "NULL sem aspas e sem escape é nulo, sem distinção entre maiúsculas e minúsculas; NULL entre aspas ou com escape é uma string. A barra invertida escapa literalmente o próximo caractere, portanto \\n significa n. Espaços em branco ASCII nas bordas sem aspas são ignorados; espaços entre aspas ou com escape são preservados. O JSON aceita apenas strings e null. A codificação coloca todas as strings entre aspas.",
      "Um array vazio do PostgreSQL tem zero dimensões. Ele é mapeado para um array JSON vazio, não para um array nulo.",
      "Entrada UTF-8 bruta: 8 KiB; 256 itens; 32 KiB por saída completa. NUL e substitutos UTF-16 não pareados são rejeitados. A tabela exibe uma prévia de 32 itens; as conversões nunca são truncadas nem aceitas parcialmente. 1 KiB = 1.024 bytes.",
      "A entrada e os resultados permanecem na memória e são limpos ao alterar modo/ferramenta/idioma ou ao recarregar a página. Arquivos UTF-8 selecionados ou soltos são lidos localmente; seu BOM é preservado e rejeitado fora de um valor. Entradas e resultados não são enviados, registrados em log, colocados em URLs nem persistidos."
    ]
  },
  "dns-txt": {
    "introduction": "Divida texto UTF-8 em fragmentos DNS TXT de 255 octetos ou restaure texto unido a partir de RDATA entre aspas sem realizar uma consulta DNS.",
    "steps": [
      "Escolha dividir ou restaurar e informe o texto ou o TXT RDATA entre aspas. Até 2048 caracteres são aplicados imediatamente; entradas maiores usam aplicação automática em 800ms ou Aplicar manual.",
      "Copie ou baixe qualquer uma das saídas completas explicitamente. Os limites dos fragmentos são preservados na restauração. O cálculo síncrono limitado não pode ser interrompido depois de iniciado."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "O exemplo tem 257 bytes de dados em fragmentos de 255 e 2 bytes. O RDATA tem 259 bytes com dois octetos de comprimento. O caractere UTF-8 final atravessa os fragmentos e é restaurado com exatidão.",
    "limitations": [
      "Apenas um TXT RDATA; sem owner, TTL, classe, palavra-chave TXT, comentários ou consultas DNS. A junção não adiciona espaços. Isso não valida SPF/DKIM nem semântica arbitrária de aplicações TXT; formulários de provedores podem esperar aspas diferentes.",
      "Restaura strings ASCII entre aspas separadas por espaços/tabulações. Fragmentos em múltiplas linhas exigem um par externo de parênteses. Use \\DDD (três dígitos decimais, 000–255) para octetos; \\n significa n. Os bytes são unidos primeiro e depois decodificados em UTF-8 estrito, preservando o BOM.",
      "Limites da ferramenta: texto 8 KiB UTF-8; RDATA bruto 64 KiB; 64 fragmentos; 255 octetos de dados por fragmento; dados unidos 8 KiB. 1 KiB = 1024 bytes. TXT binário não UTF-8 é rejeitado. Sem truncamento ou resultado parcial. O tamanho em bytes do RDATA exclui cabeçalhos RR e pacotes DNS.",
      "Entradas e resultados permanecem na memória e são limpos ao navegar entre ferramentas/idiomas ou ao recarregar. Arquivos UTF-8 soltos explicitamente são lidos localmente. Nenhuma entrada ou resultado é enviado, salvo em URLs ou persistido; a exportação é explícita."
    ]
  },
  "pg-identifier": {
    "introduction": "Compare nomes de um plano de migração para tabelas, índices ou restrições. Uma diferença próxima ao final de um nome longo pode desaparecer quando o PostgreSQL o truncar.",
    "steps": [
      "Informe um nome por linha. Os resultados são atualizados conforme você digita.",
      "Informe os nomes já decodificados. Aspas, pontos e espaços são considerados literalmente. Caracteres Unicode são mantidos como informados.",
      "Comece com uma letra ASCII ou sublinhado. Continue com letras ASCII, dígitos, sublinhados ou cifrões. A–Z torna-se a–z. Esta comparação não verifica palavras-chave SQL."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "No modo preserve, os dois nomes longos são truncados antes do último caractere multibyte e compartilham uma mesma pré-visualização. Os nomes Orders e orders coincidem apenas no modo ASCII fold.",
    "limitations": [
      "Usa o limite padrão de 63 bytes para servidores UTF-8. Pré-visualizações coincidentes sinalizam uma possível colisão de nomes no mesmo namespace. A ferramenta não verifica a sintaxe SQL nem objetos de banco de dados.",
      "Até 8.192 bytes UTF-8, 64 linhas e 512 bytes por nome. LF e CRLF são suportados. Linhas vazias são ignoradas.",
      "Os nomes são exibidos entre aspas para que espaços nas bordas fiquem visíveis. Caracteres de controle e formatação são mostrados como sequências de escape.",
      "Nomes e resultados permanecem na memória do navegador. Sair da página ou recarregar limpa os dados."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Os resultados são processados nesta aba. A ferramenta não se conecta a servidores, não chama ferramentas, não busca referências ou ícones e não armazena registros.",
    "steps": [
      "Cole um resultado de tools/list no Registro A. Cole um segundo resultado no Registro B para comparar.",
      "Verifique se há um marcador de paginação em cada registro antes de interpretar a comparação."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Este registro contém duas ferramentas. find_planet exige explicitamente query, e o cursor de paginação indica que pode haver mais resultados.",
    "limitations": [
      "A comparação usa nomes exatos com distinção entre maiúsculas e minúsculas e apenas entradas explícitas de nível superior em inputSchema.required. Outras regras de esquema e compatibilidade estão fora do escopo.",
      "Uma captura pode ser parcial ou depender de autorização. A paginação também pode afetar quais nomes aparecem. Um nome ausente em um registro é não observado naquele registro.",
      "Cada registro suporta até 16 KiB em UTF-8, 64 ferramentas, 64 nomes obrigatórios por ferramenta, profundidade JSON 32 e 4.096 valores."
    ]
  },
  "pg-bind": {
    "introduction": "Encontre parâmetros posicionais ausentes, não utilizados e repetidos em uma consulta PostgreSQL.",
    "steps": [
      "Cole uma instrução PostgreSQL contendo referências posicionais como $1.",
      "Informe o número de argumentos passados ao driver (0–128). Argumentos de array contam como uma posição cada."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Com 4 argumentos, $3 ocorre duas vezes, $5 está ausente e $2 e $4 não são utilizados.",
    "limitations": [
      "Varredura léxica apenas para $n do PostgreSQL, com standard_conforming_strings ativado. Comentários e aspas são ignorados. Sintaxe SQL, tipos, parâmetros nomeados e vinculações com ? estão fora do escopo.",
      "Limites: 8.192 bytes UTF-8, posições 1–128, 256 referências.",
      "O SQL permanece nesta aba. Apenas a contagem de argumentos e os números de referência são usados no relatório."
    ]
  },
  "lsp-position": {
    "introduction": "Um servidor de linguagem e um editor podem contar o mesmo emoji como quatro bytes UTF-8, duas unidades UTF-16 ou uma unidade UTF-32.",
    "steps": [
      "Cole o documento conforme exibido no editor. Informe a linha e o caractere de um diagnóstico LSP.",
      "Tanto a linha quanto o caractere começam em 0. Selecione a codificação de posição usada pelo servidor de linguagem. O padrão é UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "Na linha 1, o offset UTF-16 3 está logo antes de 界. Seu offset UTF-8 é 5 e seu offset UTF-32 é 2.",
    "limitations": [
      "Até 16 KiB de UTF-8. Importe um arquivo para preservar as quebras de linha originais e o BOM.",
      "Os offsets contam unidades de código. Tabulações e marcas combinantes não seguem a largura na tela. Um BOM inicial é contabilizado, se estiver presente.",
      "A conversão é executada nesta aba sem entrar em contato com um servidor de linguagem nem salvar seu texto."
    ]
  },
  "git-mailmap": {
    "introduction": "Visualize previamente os aliases de autores antes de mesclar estatísticas de colaboradores. Teste endereços compartilhados com múltiplos nomes.",
    "steps": [
      "Cole ou abra um arquivo .mailmap. Uma correspondência de nome e e-mail tem prioridade sobre apenas o e-mail.",
      "Informe um autor por linha, por exemplo a saída de git log --format='%an <%ae>'.",
      "Compare os autores originais e os resultantes. Copiar inclui todos os resultados na ordem de entrada."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "A regra 2 mapeia R. ITO para Ren Ito. A regra 1 mapeia M. Chen para Mira Chen. Alex permanece inalterado.",
    "limitations": [
      "Apenas as regras fornecidas se aplicam. O processamento permanece nesta aba e deixa o histórico do Git intacto.",
      "Cada entrada aceita até 16 KiB de UTF-8 e 100 registros. Cada linha pode conter até 512 bytes.",
      "Usa as quatro formas documentadas do Git e ignora maiúsculas/minúsculas em ASCII. Use LF ou CRLF sem BOM. Inicie linhas de comentário com # na coluna 1. Linhas sem suporte interrompem a visualização."
    ]
  },
  "webvtt": {
    "introduction": "Cada cue define o momento em que uma legenda aparece e desaparece. Dois interlocutores podem ter cues ativos ao mesmo tempo.",
    "steps": [
      "Cole o texto começando com WEBVTT ou importe um arquivo .vtt local. Separe os cues com linhas em branco.",
      "Corrija o primeiro erro na linha indicada. Os tempos de início podem ser iguais e cada término deve vir após o seu início."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "As linhas 3 e 6 se sobrepõem por 500 ms. A linha 9 começa exatamente quando o segundo cue termina, portanto não há sobreposição.",
    "limitations": [
      "Verifica apenas a temporização das legendas. Texto dos cues, configurações e regras de capítulos estão fora do escopo desta verificação.",
      "Esta aba verifica os tempos na memória sem enviar dados nem renderizar a marcação das legendas.",
      "UTF-8 de até 32 KiB e 200 cues. Use mm:ss.sss ou hh:mm:ss.sss com 2 a 6 dígitos para horas."
    ]
  },
  "pg-sequence": {
    "introduction": "O relatório mostra quais sequências param no limite configurado e quais reiniciam no limite oposto.",
    "steps": [
      "Execute a consulta de exportação no seu cliente PostgreSQL. Ajuste o filtro de esquema conforme necessário e cole apenas o CSV, incluindo o cabeçalho.",
      "Menos valores antes do limite primeiro. Sequências com margem desconhecida aparecem por último."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "A sequência crescente pode alocar mais dois valores antes de parar. A sequência decrescente reinicia em 10 na próxima alocação. Um last_value em branco deixa a margem desconhecida.",
    "limitations": [
      "As contagens começam após o last_value registrado. Ele pode estar à frente dos valores emitidos quando o cache está ativado, e o estado em produção pode mudar após a exportação.",
      "O cálculo usa apenas o CSV nesta aba e não envia dados. Um last_value indisponível pode refletir permissões, uma sequência não utilizada ou uma sequência unlogged em uma réplica standby.",
      "Até 16 KiB de UTF-8 e 100 registros de sequência. Use inteiros decimais com sinal de 64 bits e t ou f para cycle. Mantenha o cabeçalho na ordem exibida."
    ]
  },
  "pg-lsn": {
    "introduction": "Compare posições de WAL registradas com distâncias exatas em bytes com sinal e deslocamentos de segmento, sem se conectar ao PostgreSQL.",
    "steps": [
      "Informe dois LSNs do mesmo cluster e histórico de WAL. Todas as edições são aplicadas imediatamente; B menos A determina o sinal.",
      "Copie ou baixe explicitamente o relatório JSON completo e exato. Ambas as posições e o tamanho selecionado são incluídos."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000: B − A é 33.554.432 bytes (32 MiB). Com segmentos de 16 MiB, A está no segmento 255 e B no segmento 257, ambos no deslocamento 0.",
    "limitations": [
      "Apenas comparação aritmética. Confirme você mesmo o mesmo cluster e histórico de WAL: LSNs não contêm timeline. A distância representa bytes de WAL, não atraso de tempo, alterações de linhas ou integridade da replicação.",
      "Os números de segmento são floor(posição em bytes / tamanho selecionado). No limite, o próximo segmento tem deslocamento 0. Esta não é a convenção de arquivo anterior de pg_walfile_name; nenhum nome de arquivo ou contagem de arquivos retidos é inferida.",
      "0/0 é o sentinela de ponteiro de registro inválido do PostgreSQL. Seu valor aritmético é zero; ele não identifica um registro real de WAL.",
      "Cada entrada bruta: 64 bytes UTF-8; 1–8 dígitos hexadecimais de cada lado de /. Apenas espaços/tabulações ASCII externos. Tamanho do segmento: potências de dois de 1 a 1024 MiB; padrão 16. 1 MiB = 1.048.576 bytes. Posições exatas de 64 bits sem sinal; valores em bytes são exportados como strings JSON.",
      "Entradas e resultados permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Nenhum banco de dados ou recurso remoto é contatado. Arquivos UTF-8 soltos explicitamente em uma entrada são lidos localmente. A exportação ocorre apenas mediante solicitação."
    ]
  },
  "forwarded": {
    "introduction": "Leia elementos Forwarded registrados, parâmetros for/by/host/proto e extensões opacas em ordem, sem contatar nenhum host.",
    "steps": [
      "Cole o valor de um campo sem o nome do cabeçalho. Coloque entre aspas valores que contenham dois-pontos ou colchetes. Pequenas edições são aplicadas imediatamente.",
      "Compare os parâmetros registrados de cada elemento; copie ou baixe o JSON completo apenas quando necessário."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Dois elementos registrados: o primeiro inclui for, proto e host; o segundo contém um valor IPv6/porta entre aspas, by e um note opaco. Nenhuma validação de confiança ou de endereço é implícita.",
    "limitations": [
      "Apenas estrutura ASCII registrada. Todo valor é opaco: a validade e a autenticidade de nó/endereço/host/esquema não são verificadas. Isso não identifica o cliente real, proxies confiáveis, roteamento ou TLS. Cabeçalhos X-Forwarded-* estão fora do escopo.",
      "As posições seguem a ordem original das vírgulas; lacunas indicam elementos vazios. Parâmetros ausentes não são inferidos. Isso não é uma contagem de saltos de rede reais.",
      "UTF-8 bruto ≤8 KiB; 32 elementos não vazios / 64 posições de vírgula; 16 parâmetros únicos / 32 posições de ponto e vírgula por elemento, incluindo posições vazias. Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual, com cancelamento pendente. A análise síncrona limitada não pode ser interrompida no meio da execução. Erros limpam todo o relatório.",
      "Entradas e relatórios permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. O JSON pode conter endereços registrados e valores opacos; apenas copiar/baixar explicitamente o exporta. A entrada nunca entra em URLs, armazenamento, logs ou requisições."
    ]
  },
  "hsts": {
    "introduction": "Inspecione um valor Strict-Transport-Security registrado: tempo de vida exato, flag de subdomínio, duplicatas e extensões opacas, sem requisições.",
    "steps": [
      "Cole um valor de campo sem o nome do cabeçalho. Pequenas edições são aplicadas imediatamente; edições maiores usam controles de atraso/aplicação manual.",
      "Compare os segundos exatos, a operação declarada e as diretivas em ordem. Copie ou baixe o JSON completo apenas quando necessário."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31.536.000 segundos = 365 dias exatos; includeSubDomains declarado; marcador preload presente, sem alegação de inclusão na lista.",
    "limitations": [
      "Apenas sintaxe registrada, um subconjunto ASCII da RFC 6797. A política efetiva exige recebimento seguro e depende do estado/limites do navegador, ancestrais e estado de preload. Sem verificação de host, certificado, segurança em tempo real ou conformidade do navegador.",
      "max-age=0 remove apenas a política dinâmica deste host emissor, incluindo sua flag de subdomínio. Não remove políticas independentes de subdomínios, cobertura de ancestrais nem estado de preload.",
      "preload é uma extensão, não prova de inclusão na lista ou prontidão. Uma diretiva preload com valor permanece opaca e não é contabilizada como este marcador. Nenhum envio ou consulta de lista ocorre.",
      "Entrada UTF-8 bruta: 4 KiB; 32 diretivas únicas; 64 posições de ponto e vírgula incluindo vazias; max-age de até 40 dígitos. Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual, com cancelamento. Entrada não suportada ou inválida limpa todo o relatório.",
      "Entrada e relatório permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Apenas copiar/baixar explicitamente exporta o JSON, incluindo valores opacos. Nenhuma entrada vai para URLs, armazenamento, logs ou requisições."
    ]
  },
  "trace-context": {
    "introduction": "Inspecione IDs traceparent registrados, o bit sampled e entradas de fornecedor tracestate ordenadas sem enviar requisições.",
    "steps": [
      "Cole apenas os valores, sem nomes de cabeçalho. Edições dentro do limite são aplicadas imediatamente; tracestate é opcional.",
      "Compare os IDs exatos, bits de flag e ordem das entradas. Copie ou baixe o relatório JSON completo apenas quando necessário."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Versão 00, bit sampled ativado, duas entradas opacas ordenadas: rojo e depois congo. Os IDs mantêm os zeros à esquerda.",
    "limitations": [
      "Apenas sintaxe registrada, W3C Trace Context Level 1 versão 00. Sem consulta de trace, telemetria, geração de IDs ou propagação. O bit sampled é uma recomendação do chamador, não prova de que um trace foi coletado. Valores de fornecedor são opacos.",
      "São exigidos IDs hexadecimais minúsculos diferentes de zero e o comprimento exato da versão 00. Versões futuras não são suportadas. Chaves simples começam com uma letra minúscula; chaves de tenant usam tenant@system. Espaços/tabulações ao redor são ignorados; espaços após o sinal de igual pertencem ao valor. Sem sinal de igual, vírgula ou tabulações internas nos valores. Membros vazios são permitidos; chaves duplicadas são rejeitadas.",
      "Limites UTF-8 brutos: traceparent 128 bytes; tracestate 512 bytes (limite da aplicação), 32 posições de vírgula incluindo vazias; chaves/valores de até 256 caracteres ASCII. Processamento imediato; qualquer falha limpa todo o relatório.",
      "Entradas e relatórios permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Apenas copiar/baixar explicitamente exporta o JSON, incluindo valores de fornecedor. Nenhuma entrada vai para URLs, armazenamento, logs ou requisições."
    ]
  },
  "image-reference": {
    "introduction": "Divida uma referência nomeada de imagem Docker em registro, repositório, tag e digest, com padrões explícitos e precedência do digest.",
    "steps": [
      "Cole uma referência de imagem nomeada. Edições dentro do limite de 1 KiB são aplicadas imediatamente.",
      "Compare a referência preservada e a seleção de pull, inspecione os padrões aplicados e, se necessário, copie ou baixe o JSON explicitamente."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app; stable é mantida, enquanto o digest SHA-256 fornecido determina a seleção. Nenhum padrão foi aplicado.",
    "limitations": [
      "Apenas inspeção de sintaxe. Sem consulta ao registro, nem verificação de conteúdo, plataforma, assinatura ou segurança. O texto da porta é preservado sem verificar sua faixa numérica ou acessibilidade.",
      "Suporta referências Docker nomeadas e digests hexadecimais sha256/sha512 em minúsculas. Outros algoritmos, IDs/digests brutos, URLs e comandos não são suportados. Caminhos de repositório ficam em minúsculas; a grafia de tags e registro é preservada. IPv6 entre colchetes deve ter grupos válidos; zonas e sufixos IPv4 pontilhados não são suportados.",
      "1 KiB UTF-8 antes de remover espaços/tabulações ASCII externos; caminho de repositório normalizado com até 255 caracteres (excluindo o registro), tag até 128. Processamento imediato; falhas limpam todo o relatório.",
      "Entradas e relatórios permanecem na memória, sendo limpos ao navegar, mudar de idioma ou recarregar a página. Apenas ações explícitas copiam ou baixam o JSON. Nenhuma entrada vai para URLs, armazenamento, logs ou requisições."
    ]
  },
  "etag": {
    "introduction": "Compare ETags registrados e modele If-Match / If-None-Match sem enviar uma requisição.",
    "steps": [
      "Informe os valores dos campos, escolha o estado da representação e o método e, em seguida, ative as condições a inspecionar.",
      "Campos marcados vazios são listas vazias presentes. Campos desmarcados são ausentes; valores mantidos não são utilizados.",
      "Leia separadamente as comparações forte/fraca e os resultados das condições. If-Match é avaliado primeiro; uma guarda que falhe ou não seja avaliada pula If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "If-Match forte passa para revision-2. If-None-Match fraco corresponde à mesma revisão, resultando em 304 no modelo GET; mudar para PUT resulta em 412. Essas tags sintéticas não descrevem um servidor ativo.",
    "limitations": [
      "Modelo de entity-tag de servidor de origem para GET, HEAD, POST, PUT, PATCH e DELETE. Presume-se que as verificações normais da requisição passem. Datas, If-Range, caches, negociação e autorização não são avaliados. Valores 304/412 modelados não preveem a resposta de um servidor; Continue não significa HTTP 200.",
      "Valores ativos totalizam 8 KiB UTF-8; 64 tags e 64 membros vazios ignorados por condição; 512 bytes UTF-8 por tag. Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual. A comparação limitada é síncrona; Cancelar interrompe o trabalho pendente. Entrada ativa inválida não retorna relatório parcial.",
      "Entradas/resultados permanecem na memória e são limpos ao navegar ou recarregar a página. Copiar/baixar JSON explicitamente inclui valores de tags ativos e omite valores inativos. A entrada não é enviada, armazenada nem adicionada à URL.",
      "Valores de tags são mostrados como strings JSON; octetos não imprimíveis U+0080–009F são escapados. Sem decodificação ou normalização: barras invertidas são literais e vírgulas entre aspas permanecem dentro da tag."
    ]
  },
  "retry-after": {
    "introduction": "Inspecione um atraso de nova tentativa registrado ou IMF-fixdate em relação ao horário explícito de recebimento da resposta, com durações exatas e alvos em UTC.",
    "steps": [
      "Cole um valor ou linha de cabeçalho Retry-After e o horário de recebimento da resposta em UTC. Pequenas edições são aplicadas imediatamente.",
      "Compare os milissegundos exatos e os segundos arredondados para cima; copie ou baixe o relatório JSON quando necessário."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "De 00:00:00.250Z até 00:02:00Z: restam 119750 milissegundos; a espera mínima em segundos inteiros é de 120 segundos.",
    "limitations": [
      "Apenas aritmética registrada. Use o horário de recebimento da resposta, não o cabeçalho Date do servidor. Desvio de relógio, tempo de trânsito, política de nova tentativa, jitter, tratamento de status e permissão para tentar novamente não são avaliados. Nenhuma requisição, temporizador ou nova tentativa é iniciada.",
      "Suporta segundos decimais não negativos e IMF-fixdate estrito no formato do remetente (nomes em inglês, GMT, dia da semana correto, anos 1900–9999). Datas HTTP obsoletas e segundos bissextos são explicitamente não suportados. Referência: YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1–3 dígitos fracionários, anos 0001–9999. Sem horário local ou relógio atual implícito.",
      "Campo: 8 KiB UTF-8; atraso: 40 dígitos; referência: 64 bytes. Apenas espaços/tabulações ASCII externos são permitidos no campo. Campos repetidos/dobrados e listas são rejeitados. Acima de 2.048 caracteres combinados: atraso de 800ms/aplicação manual com cancelamento. Erros descartam toda a saída.",
      "Entradas e resultados permanecem na memória e são limpos ao navegar, mudar de idioma ou recarregar a página. Copiar/baixar JSON é explícito. Nenhuma entrada entra em URLs, armazenamento, logs ou requisições."
    ]
  },
  "jwk": {
    "introduction": "Compare chaves públicas registradas, metadados, IDs duplicados e impressões digitais SHA-256 sem buscar uma URL JWKS.",
    "steps": [
      "Cole um JWK ou JWKS público, ou importe um arquivo JSON local. Compare os IDs das chaves, verificações de família e impressões digitais.",
      "Compare os identificadores SHA-256 completos e os membros públicos canônicos. Uma correspondência de família verifica apenas a tabela de algoritmos documentada; ela não valida a chave nem comprova uma assinatura. A exportação JSON inclui metadados suportados e membros públicos."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Ambos os IDs sintéticos de rotação se referem à mesma chave pública de exemplo da RFC 8037, com impressão digital kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. A segunda chave declara RS256, o que diverge de sua família OKP. Este é um vetor de teste público, não uma identidade confiável.",
    "limitations": [
      "Apenas inspeção estrutural. RSA, EC (P-256/384/521) e OKP (Ed25519/Ed448/X25519/X448). Sem validação matemática de chave, decisão de confiança, verificação de certificado ou assinatura, conversão de formato ou busca de URL. Chaves privadas e simétricas rejeitam o documento inteiro.",
      "64 KiB UTF-8 · 32 chaves · módulo RSA ≤ 1.024 bytes, expoente ≤ 8 bytes · metadados ≤ 256 caracteres · 8 operações de chave. JSON estrito rejeita membros duplicados e perda de precisão (profundidade 64 / 50.000 nós). Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual. SHA-256 tem um prazo único de 5s. Cancelar descarta hashes tardios; o cálculo nativo do digest continua por si só. Erros não retornam relatório parcial.",
      "Entrada e resultados permanecem na memória e são limpos ao navegar ou recarregar a página. Metadados suportados permanecem visíveis; não cole segredos em kid ou outros metadados. Extensões, valores de certificado e URLs são omitidos dos resultados e nunca buscados. Copiar/baixar requerem uma ação explícita."
    ]
  },
  "idn": {
    "introduction": "Compare rótulos de domínio Unicode e ASCII normalizados pelo navegador, pontos de código e avisos limitados de mistura de escritas, sem requisições DNS.",
    "steps": [
      "Insira um domínio ou carregue o exemplo. Sem URL, porta, caminho, espaços ao redor ou endereço IP. Edições curtas são aplicadas imediatamente.",
      "Compare cada rótulo e seus pontos de código. Copie ou baixe o JSON apenas quando necessário; o relatório contém o domínio enviado."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example é mapeado para xn--bcher-kva.example e normalizado para bücher.example. O caractere ü é U+00FC (Latin). Isso não estabelece segurança nem registro.",
    "limitations": [
      "Sem veredito de segurança: mesmo sem nenhum aviso, um domínio pode ser enganoso. Nada é resolvido, aberto ou verificado quanto à propriedade, disponibilidade, TLS ou reputação.",
      "Usa o mapeamento de host WHATWG URL / UTS #46 deste navegador, não a validação estrita IDNA2008 ou de registro. A aceitação de emojis e os dados Unicode podem variar conforme o navegador. Apenas rótulos de hostname LDH ASCII após o mapeamento; um ponto raiz final é preservado.",
      "Inventário limitado de escritas, não um detector completo de caracteres confundíveis ou análise de Script_Extensions. Common/Inherited são excluídos da mistura; combinações de Han/Hiragana/Katakana em japonês são permitidas. Outras escritas são explicitamente não classificadas.",
      "Entrada: 2 KiB UTF-8. Rótulos ASCII: 63 bytes; domínio: 253 bytes excluindo um ponto raiz final; 127 rótulos. Acima de 128 caracteres de entrada usa aplicação atrasada de 800ms / manual. Cancelar interrompe a espera; erros descartam todo o relatório.",
      "Entrada/resultados permanecem na memória e são limpos ao navegar/recarregar. A exportação explícita em JSON inclui o domínio enviado. Nenhum domínio é vinculado, buscado, armazenado, registrado em log ou colocado na URL da página."
    ]
  },
  "http-range": {
    "introduction": "Resolva posições de bytes de Range registradas em relação a um tamanho conhecido; compare contagens exatas, sufixos, membros fora dos limites e cobertura única.",
    "steps": [
      "Cole um valor de Range ou linha Range: e o comprimento em bytes da representação selecionada. Pequenas edições são aplicadas imediatamente.",
      "Compare os totais de bytes dos membros e a cobertura única e, em seguida, inspecione cada membro. Copie ou baixe o relatório JSON apenas quando necessário."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Com comprimento 1000: 0–99, 900–999 e 950–999 são resolvidos; 2000- é insatisfazível. Total dos membros de 250 bytes, cobertura única de 200 bytes.",
    "limitations": [
      "Apenas aritmética: não prevê o status nem o suporte do servidor. Servidores podem ignorar, rejeitar ou combinar intervalos. Use o tamanho da representação codificada quando Content-Encoding se aplicar; nenhuma URL ou arquivo é buscado.",
      "Apenas intervalos bytes= fechados, abertos e de sufixo. Espaço/tabulação ASCII ao redor dos membros é permitido; membros vazios, campos dobrados/repetidos, outras unidades e intervalos invertidos são rejeitados. Sem recuperação de erro do destinatário, If-Range, precondições ou enquadramento multipart.",
      "Os deslocamentos são baseados em zero e inclusivos. Os valores de Content-Range por membro abaixo são referências aritméticas, não uma resposta completa nem um cabeçalho único sugerido para uma resposta multipart.",
      "Range: 8 KiB UTF-8 / 32 membros. Cada número: 40 dígitos decimais. Comprimento: 56 bytes brutos / 40 dígitos, zero permitido. Acima de 2.048 caracteres combinados usa aplicação atrasada de 800ms / manual; cancelar interrompe a espera. Erros descartam todo o relatório.",
      "Entradas e resultados permanecem na memória e são limpos ao navegar/recarregar. A exportação explícita em JSON inclui tanto os membros declarados quanto os deslocamentos computados. Nenhuma entrada entra em URLs, armazenamento, logs ou requisições."
    ]
  },
  "git-patch": {
    "introduction": "Inspecione localmente arquivos de patch do Git registrados, hunks, adições, exclusões e metadados de renomeação.",
    "steps": [
      "Cole a saída bidirecional de git diff --patch. Selecione um arquivo e expanda um hunk para inspecionar suas linhas numeradas.",
      "Copie ou baixe explicitamente o relatório JSON completo com limites aplicados; a seleção de arquivo não filtra a exportação."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 arquivos, 1 hunk, 2 linhas adicionadas e 1 linha removida; o segundo arquivo é uma renomeação.",
    "limitations": [
      "Inspeção estrutural somente leitura, sem garantia de aplicabilidade. Nenhum patch é aplicado, nenhum caminho é aberto e nenhum comando é executado.",
      "Apenas patches bidirecionais padrão do Git. Caminhos entre aspas permanecem literais; separadores CRLF tornam-se LF. Patches binários, combinados e de e-mail são rejeitados. Registros desconhecidos ou hunks incompletos rejeitam todo o resultado.",
      "64 KiB UTF-8 · 2.000 linhas · 50 arquivos · 200 hunks · inícios de intervalo com até 20 dígitos. Acima de 2.048 caracteres: aplicação após 800ms ou manual. Cancelar interrompe o trabalho pendente; a análise limitada é síncrona.",
      "A entrada e os resultados permanecem na memória. Eles não são enviados, registrados em log nem armazenados na URL ou no armazenamento do navegador. Trocar de ferramenta, idioma ou recarregar a página limpa esses dados."
    ]
  },
  "content-disposition": {
    "introduction": "Inspecione nomes de arquivo de download, codificação de filename*, prioridade de fallback e nomes suspeitos sem buscar uma resposta.",
    "steps": [
      "Cole um valor de campo de resposta HTTP ou uma linha Content-Disposition:. Pequenas edições são aplicadas imediatamente.",
      "Compare o nome preferencial e o fallback, inspecione os avisos e expanda os parâmetros. Copie ou baixe o JSON apenas quando necessário."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment com nome de arquivo preferencial € rates.csv obtido de filename*. EURO rates.csv permanece como fallback legado.",
    "limitations": [
      "Os nomes de arquivo declarados são apenas informativos. Isso não prevê downloads do navegador, não sanitiza nomes, não inspeciona o conteúdo do arquivo nem garante segurança no sistema de arquivos. Os avisos abrangem tanto o fallback quanto o filename* decodificado.",
      "Apenas um campo; parâmetros repetidos, campos combinados e linhas dobradas são rejeitados. Valores estendidos devem vir sem aspas. UTF-8 e ISO-8859-1 legado são decodificados estritamente; outros charsets permanecem sem resolução. O formato da subtag de idioma é verificado, mas não o registro BCP 47. Continuações MIME e multipart/form-data não são suportados.",
      "8 KiB UTF-8, 32 parâmetros, 64 caracteres por nome, 1.024 por valor sem escape. Acima de 2.048 caracteres usa aplicação com atraso de 800ms ou manual. Erros descartam todo o relatório.",
      "A entrada e os resultados permanecem na memória e são limpos ao navegar ou recarregar. A exportação explícita em JSON inclui os nomes de arquivo e todos os parâmetros; seu nome de download é fixo. A entrada nunca vai para URLs, armazenamento, logs ou requisições."
    ]
  },
  "cache-status": {
    "introduction": "Leia a cadeia de cache HTTP informada por um cabeçalho Cache-Status registrado. Veja hits, motivos de encaminhamento, status do próximo salto e tempo de validade restante por cache.",
    "steps": [
      "Cole um valor de campo ou linhas Cache-Status: repetidas. Entradas curtas atualizam imediatamente. Entradas maiores usam um atraso de 800 ms ou aplicação manual.",
      "Leia as camadas de cache em ordem e expanda os parâmetros informados. Um valor de validade negativo indica obsoleto. Valores omitidos permanecem não informados, incluindo o status do próximo salto quando o status da resposta não está disponível."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "O shield informa um hit obsoleto com −12 segundos de validade. A borda encaminhou uma entrada obsoleta e recebeu 304.",
    "limitations": [
      "Até 8 KiB, 32 linhas físicas, 64 caches e 16 parâmetros por cache. Aceita identificadores de cache da RFC 9211 e itens de parâmetro simples da RFC 8941. Nomes duplicados dentro de um mesmo cache, linhas dobradas e cabeçalhos não relacionados são rejeitados.",
      "O processamento permanece na memória do navegador. A exportação em JSON inclui todos os parâmetros, inclusive qualquer chave de cache informada."
    ]
  },
  "cache-age": {
    "introduction": "Calcule a idade estimada de uma resposta HTTP registrada a partir de seus cabeçalhos e de três instantes registrados.",
    "steps": [
      "Use o mesmo relógio para os instantes de requisição, resposta e avaliação. Entradas completas são calculadas imediatamente.",
      "O cálculo conservador usa o maior valor entre a idade aparente e o Age corrigido."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "O Age corrigido é 16,250 s, superando a idade aparente de 12,500 s. Somando 8,375 s de tempo residente, obtém-se 24,625 s.",
    "limitations": [
      "Esta estimativa cobre apenas a idade decorrida. O tempo de validade, a reutilização de cache e o comportamento real do cache estão fora de escopo.",
      "Use uma linha Date no formato IMF-fixdate e no máximo uma linha Age com 1–40 dígitos. Use timestamps UTC explícitos com até três dígitos fracionários.",
      "A entrada e os resultados permanecem na memória do navegador e são limpos quando você sai da ferramenta ou recarrega a página."
    ]
  },
  "git-blob": {
    "introduction": "Calcule ambos os IDs de objeto Git a partir dos bytes exatos de um arquivo local.",
    "steps": [
      "Escolha um arquivo de até 8 MiB. Os IDs SHA-1 e SHA-256 são calculados localmente.",
      "Use o ID que corresponde ao formato de objeto do seu repositório."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "SHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Usa os bytes brutos do arquivo, sem filtros do Git nem conversão de quebra de linha. SHA-1 é fornecido para compatibilidade com o Git."
    ]
  },
  "server-timing": {
    "introduction": "Leia localmente métricas de servidor registradas, durações decimais exatas, descrições e parâmetros repetidos.",
    "steps": [
      "Cole um valor de campo ou linhas Server-Timing: repetidas. Pequenas edições são aplicadas imediatamente; nenhuma requisição é enviada.",
      "Revise as métricas individuais e expanda suas listas de parâmetros. Copie ou baixe o relatório JSON apenas quando necessário; ele inclui descrições e valores de extensão."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Três métricas: cache tem uma descrição contendo uma vírgula, db declara 53.25 e app declara 47.2. A duração ausente de cache está indisponível. Esses valores não são somados.",
    "limitations": [
      "Apenas métricas declaradas. Milissegundos são recomendados, mas o servidor escolhe a unidade. As métricas podem se sobrepor: nenhum total, horário de início, linha do tempo ou desempenho real é inferido. Durações ausentes ou não suportadas permanecem indisponíveis, nunca zero.",
      "Sintaxe estrita de remetente: nomes em token e valores em token ou entre aspas, com espaços opcionais ao redor de =. Sem recuperação de erros do navegador, linhas de status, outros cabeçalhos ou linhas dobradas. Nomes e nomes de parâmetros mantêm maiúsculas e minúsculas; apenas dur e desc em minúsculas são reconhecidos.",
      "8 KiB UTF-8 · 32 linhas físicas · 64 métricas · 16 parâmetros por métrica · nomes com 64 caracteres · valores decodificados com 1.024 caracteres. Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual. Erros de sintaxe ou de limite descartam todo o relatório.",
      "Duração fora da notação decimal sem sinal suportada (sem sinal ou expoente). O parâmetro bruto permanece visível; a análise numérica do navegador não é simulada.",
      "A entrada e o relatório permanecem na memória e são limpos ao navegar ou recarregar. Copiar/baixar ocorre apenas sob solicitação. Nenhuma entrada vai para URLs, armazenamento, logs ou requisições de rede."
    ]
  },
  "cache-control": {
    "introduction": "Explique localmente diretivas de cache de resposta, segundos exatos, argumentos duplicados e extensões desconhecidas.",
    "steps": [
      "Cole um único valor de campo de resposta ou várias linhas Cache-Control:. O exemplo usa cabeçalhos sintéticos. Pequenas edições atualizam imediatamente; entradas maiores oferecem atraso automático, aplicação manual e cancelamento.",
      "Revise cada diretiva, os segundos exatos declarados e os avisos. Diretivas repetidas permanecem separadas; nenhum valor efetivo é escolhido. Copie ou baixe o relatório JSON apenas quando necessário."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Quatro diretivas. Ambas as entradas max-age são marcadas como duplicadas; a vírgula entre aspas em x-cache permanece dentro de seu único argumento. x-cache é uma extensão não interpretada.",
    "limitations": [
      "Inspeção de diretivas, não uma simulação de cache. A reutilização real também depende da requisição, status, Age, Date, Expires, validadores, Vary e da implementação do cache. Sem garantia de armazenabilidade em cache ou privacidade.",
      "8 KiB UTF-8 · 32 linhas físicas · 128 diretivas · nomes com 64 caracteres · valores com 1.024 caracteres. Acima de 2.048 caracteres: atraso de 800ms ou aplicação manual. Limites excedidos rejeitam todo o relatório.",
      "Diretivas de resposta da RFC 9111 mais immutable, stale-while-revalidate e stale-if-error. Apenas tokens e strings HTTP entre aspas; sintaxe estrita com sinal de igual, sem dobramento de linha obsoleto, linha de status, outros cabeçalhos ou avaliação de diretivas de requisição. Valores muito grandes em segundos permanecem como strings exatas; caches podem limitar sua faixa numérica.",
      "Extensões desconhecidas e argumentos conhecidos inválidos são exibidos. Erros de sintaxe ou tamanho não retornam relatório parcial. Entradas e resultados permanecem na memória, nunca em URLs, armazenamento, logs ou requisições; navegar ou recarregar limpa tudo. Nenhuma nova dependência ou recurso externo é carregado."
    ]
  },
  "cors": {
    "introduction": "Investigue uma falha de Fetch cross-origin usando cabeçalhos de resposta já registrados. Compare a resposta real e uma resposta OPTIONS separada com a origem, o método e o modo de credenciais da sua requisição. Nada é requisitado à origem informada.",
    "steps": [
      "Informe uma origem HTTP(S) serializada exata da requisição, sem barra final, ou null. Escolha o método e se a requisição final usa credentials: include.",
      "Informe os nomes dos cabeçalhos de requisição não seguros para CORS da requisição real, não seus valores. Por exemplo, Content-Type com application/json é não seguro. Vazio significa nenhum nome não seguro; esta ferramenta não infere permissões na safelist a partir dos valores. Force o preflight apenas quando a flag use-CORS-preflight se aplicar.",
      "Cole linhas Nome: valor nos campos separados da resposta real e da resposta OPTIONS. Não inclua linhas de status nem corpos. Informe o status do OPTIONS separadamente e inspecione a tabela de condições. Exporte um relatório apenas se necessário."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT e os dois nomes não seguros exigem preflight. Com ambas as origens exatas, ambos os valores true em minúsculas para credenciais, status 204, PUT e entradas explícitas para Authorization/Content-Type, as condições fornecidas podem permitir o acesso. Alterar Allow-Origin para * falha com credentials: include.",
    "limitations": [
      "Apenas condições estáticas, sem garantia de navegador ou de segurança. Pressupõe Fetch cross-origin. Redirecionamentos, caches de preflight, CSP, DNS/TLS, regras de rede privada e políticas de cookies estão fora de escopo. Uma falha de CORS não impede todos os efeitos colaterais da requisição. Expose-Headers e Max-Age não são avaliados.",
      "Cada resposta: 16 KiB UTF-8 / 100 linhas físicas. Origem: 2 KiB; método: 32 caracteres ASCII; nomes não seguros: 2 KiB / 32 entradas; listas de resposta: 128 entradas. Entradas acima do limite ou malformadas são rejeitadas, nunca truncadas. Entradas longas usam atraso de 800ms, aplicação manual e cancelamento. Toda entrada e todos os resultados permanecem na memória.",
      "Origens HTTP(S) já devem estar serializadas: use host em minúsculas, punycode e sem porta padrão. Nomes de cabeçalhos controlados pelo navegador e de method-override não são suportados. Os métodos são comparados diferenciando maiúsculas e minúsculas após a normalização padrão do Fetch; Allow-Headers ignora maiúsculas e minúsculas. Authorization sempre precisa de uma entrada explícita em Allow-Headers."
    ]
  },
  "html-entities": {
    "introduction": "Codifique texto com segurança como referências de caracteres HTML e decodifique um conjunto documentado de referências nomeadas ou referências numéricas válidas sem interpretar a marcação.",
    "steps": [
      "Selecione a direção e o escape mínimo ou completo e insira o texto.",
      "Examine e copie o resultado. A decodificação ocorre em uma única passagem."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "A codificação mínima gera &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. O modo completo converte caracteres não ASCII em referências numéricas.",
    "limitations": [
      "Máximo de 64 KiB de entrada. A decodificação de referências nomeadas aceita apenas amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Referências inválidas e desconhecidas permanecem literais. A marcação nunca é executada."
    ]
  },
  "url-encode": {
    "introduction": "Converta strings com codificação percentual de componente, formulário ou caminho com barras preservadas; nenhuma URL é acessada.",
    "steps": [
      "Escolha a direção da transformação e o modo de codificação e insira uma string.",
      "Examine e copie o resultado."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "O modo de componente codifica A B/日+? como A%20B%2F%E6%97%A5%2B%3F; o modo de caminho mantém a barra.",
    "limitations": [
      "Máximo de 64 KiB de entrada. Apenas o modo de formulário interpreta + como espaço ao decodificar. Escapes incorretos e UTF-8 malformado geram erros. Esta ferramenta não analisa nem acessa URLs."
    ]
  },
  "dummy-text": {
    "introduction": "Gere texto de preenchimento reproduzível a partir de frases sintéticas fixas em seis estilos de idioma.",
    "steps": [
      "Escolha o idioma, parágrafos/frases/caracteres, a quantidade e a semente.",
      "Copie ou baixe a saída."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Japonês / 3 parágrafos / semente 42 sempre produz os mesmos três parágrafos.",
    "limitations": [
      "Máximo de 30 parágrafos, 120 frases ou 10.000 valores escalares Unicode; saída máxima de 64 KiB. As frases são sintéticas, não dados pessoais reais."
    ]
  },
  "css-specificity": {
    "introduction": "Compare a especificidade (a,b,c) de seletores CSS, com a contribuição de cada token.",
    "steps": [
      "Insira um ou mais seletores separados por vírgulas.",
      "Revise as pontuações dos componentes e copie o relatório."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "O primeiro seletor tem pontuação (1,2,2) e o segundo (0,0,2). :where contribui com zero.",
    "limitations": [
      "Máximo de 4.096 caracteres, 32 seletores e 8 níveis de aninhamento. Aceita um subconjunto estrito de Selectors 4; & aninhados e pseudofunções incompatíveis geram erros, sem suposições."
    ]
  },
  "fluid-type": {
    "introduction": "Gere um clamp de CSS com interpolação linear a partir de dois pares de largura da janela e tamanho de fonte.",
    "steps": [
      "Insira os limites inferior e superior do tamanho de fonte e da largura da janela, além da base de px por rem.",
      "Mova o controle deslizante da prévia e copie o CSS gerado."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "O exemplo produz font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Tamanhos de fonte de 0,5–256 px, larguras de 240–10.000 px e base de 8–32 px. As larguras de janela devem estar em ordem crescente. Os coeficientes CSS são arredondados a seis casas decimais; o valor real de rem depende do tamanho da fonte raiz do navegador."
    ]
  },
  "text-stats": {
    "introduction": "Conte grafemas Unicode, palavras, linhas e bytes; altere a capitalização do texto.",
    "steps": [
      "Insira um texto ou carregue o exemplo fornecido; escolha um modo ou uma categoria quando disponível.",
      "Inspecione o resultado, os diagnósticos e as limitações. Copie apenas quando necessário. A entrada não é armazenada nem transmitida."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "O emoji combinado é um único cluster de grafema, mas várias unidades de código UTF-16 e bytes UTF-8.",
    "limitations": [
      "Máximo de 128 KiB em UTF-8. Os limites de palavras usam Intl.Segmenter; alterações de capitalização e separadores podem perder informações.",
      "Entradas maiores usam o controle de aplicação manual/adiada de 800ms; entradas menores atualizam imediatamente. As saídas não são executadas como código ou HTML."
    ]
  },
  "string-literals": {
    "introduction": "Codifique ou decodifique literais de texto estritos em JSON, JS, C, XML, CSV e SQL.",
    "steps": [
      "Insira um texto ou carregue o exemplo fornecido; escolha um modo ou uma categoria quando disponível.",
      "Inspecione o resultado, os diagnósticos e as limitações. Copie apenas quando necessário. A entrada não é armazenada nem transmitida."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "O modo JSON adiciona aspas duplas ao redor e faz o escape das aspas internas e da quebra de linha.",
    "limitations": [
      "Entrada máxima de 64 KiB. JS usa o subconjunto compatível com JSON; a saída nunca é avaliada nem renderizada.",
      "Entradas maiores usam o controle de aplicação manual/adiada de 800ms; entradas menores atualizam imediatamente. As saídas não são executadas como código ou HTML."
    ]
  },
  "http-reference": {
    "introduction": "Consulte códigos de status HTTP e tipos de mídia incluídos no aplicativo sem fazer requisições de rede.",
    "steps": [
      "Insira um texto ou carregue o exemplo fornecido; escolha um modo ou uma categoria quando disponível.",
      "Inspecione o resultado, os diagnósticos e as limitações. Copie apenas quando necessário. A entrada não é armazenada nem transmitida."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found pertence à classe 4xx; o comportamento de cache depende da política da resposta.",
    "limitations": [
      "Pequeno subconjunto offline curado, não um registro em tempo real. Até 128 caracteres e 20 resultados exibidos.",
      "Entradas maiores usam o controle de aplicação manual/adiada de 800ms; entradas menores atualizam imediatamente. As saídas não são executadas como código ou HTML."
    ]
  },
  "git-conflicts": {
    "introduction": "Encontre marcadores de merge e diff3 não resolvidos e compare ambas as versões.",
    "steps": [
      "Insira um texto ou carregue o exemplo fornecido; escolha um modo ou uma categoria quando disponível.",
      "Inspecione o resultado, os diagnósticos e as limitações. Copie apenas quando necessário. A entrada não é armazenada nem transmitida."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Exibe ours e theirs separadamente, junto com o ancestral diff3. Nenhum dos lados é selecionado automaticamente.",
    "limitations": [
      "Máximo de 256 KiB e 32 conflitos completos. Marcadores malformados e aninhados são sinalizados, não resolvidos automaticamente.",
      "Entradas maiores usam o controle de aplicação manual/adiada de 800ms; entradas menores atualizam imediatamente. As saídas não são executadas como código ou HTML."
    ]
  },
  "color-converter": {
    "introduction": "Converta cores sRGB incluindo o canal alfa e visualize a transparência.",
    "steps": [
      "Insira um texto ou carregue o exemplo fornecido; escolha um modo ou uma categoria quando disponível.",
      "Inspecione o resultado, os diagnósticos e as limitações. Copie apenas quando necessário. A entrada não é armazenada nem transmitida."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Os canais sRGB são (51,102,153) e o alfa é 128/255; os dois últimos dígitos HEX codificam o alfa.",
    "limitations": [
      "Aceita notação hex e rgb/hsl/hsv numérica. HSV não é uma função CSS; o arredondamento tem perda de precisão.",
      "Entradas maiores usam o controle de aplicação manual/adiada de 800ms; entradas menores atualizam imediatamente. As saídas não são executadas como código ou HTML."
    ]
  },
  "sri": {
    "introduction": "Crie hashes de Subresource Integrity SHA-256/384/512 para bytes locais exatos.",
    "steps": [
      "Selecione um arquivo local (incluindo arquivos vazios) ou insira bytes hexadecimais brutos.",
      "Escolha SHA-256/384/512, inspecione o digest e substitua o caminho de recurso HTML de exemplo."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Os bytes exatos produzem uma string integrity=sha256-…. Uma alteração na quebra de linha também altera o digest.",
    "limitations": [
      "Arquivo local ou bytes hexadecimais brutos, máximo de 8 MiB. O HTML usa caminhos fictícios. Nenhuma URL é buscada."
    ]
  },
  "encoding": {
    "introduction": "Inspecione bytes brutos UTF-8/UTF-16, BOM e quebras de linha CRLF/LF/CR.",
    "steps": [
      "Carregue um arquivo de texto local como bytes; veja a interpretação estrita de codificação e BOM.",
      "Inspecione as contagens de CRLF/LF/CR. Apenas Unicode válido pode ser convertido para UTF-8 sem BOM."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "A amostra está em UTF-8 com BOM e contém um CRLF, um LF e um CR.",
    "limitations": [
      "Máximo de 8 MiB. Codificações legadas não são inferidas. A conversão estrita de Unicode para UTF-8 é opcional."
    ]
  },
  "magic": {
    "introduction": "Compare assinaturas de arquivo comuns com a extensão do nome do arquivo.",
    "steps": [
      "Selecione um arquivo binário local.",
      "Inspecione os bytes iniciais e finais, assinaturas conhecidas e incompatibilidades de extensão."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Os oito bytes de assinatura indicam um candidato a PNG. Isso por si só não prova que o arquivo seja válido ou seguro.",
    "limitations": [
      "Máximo de 8 MiB. Apenas assinaturas fixas, não é um analisador completo de arquivos nem um verificador de malware."
    ]
  },
  "user-agent": {
    "introduction": "Identifique o provável navegador, motor, sistema operacional, dispositivo e crawler a partir de uma string UA.",
    "steps": [
      "Cole uma única string User-Agent ou carregue um exemplo sintético.",
      "Inspecione os tokens detectados e lembre-se de que são pistas não confiáveis, potencialmente congeladas ou falsificadas."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "A amostra parece ser Edge no Windows usando Blink, mas o sistema operacional e o navegador reais não são autenticados.",
    "limitations": [
      "Heurísticas a partir de até 8 KiB de texto, não são prova de identidade do dispositivo. Client Hints estão ausentes."
    ]
  },
  "set-cookie": {
    "introduction": "Inspecione SameSite, Secure, HttpOnly, Partitioned e restrições de prefixo.",
    "steps": [
      "Cole um cabeçalho Set-Cookie por linha. Não una cabeçalhos usando vírgulas.",
      "Inspecione as flags por cookie, SameSite, prefixos, avisos e valores omitidos."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session tem Secure, HttpOnly, Path=/ e SameSite=Lax; seu valor nunca é exibido no relatório.",
    "limitations": [
      "Até 64 KiB / 64 cabeçalhos separados. Os valores dos cookies nunca são exibidos nem exportados. Nenhum cookie é definido."
    ]
  },
  "cubic-bezier": {
    "introduction": "Ajuste uma função de temporização CSS com uma curva amostrada e uma prévia do movimento.",
    "steps": [
      "Edite os controles ou cole a entrada. Todo o processamento ocorre neste navegador.",
      "Revise o resultado e copie ou baixe se precisar."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 devem estar entre 0–1; y1/y2, entre −5–5; duração de 50–20.000 ms. A curva é amostrada e a prévia respeita a preferência por movimento reduzido."
    ]
  },
  "css-gradient": {
    "introduction": "Crie gradientes lineares e radiais com pontos de cor editáveis.",
    "steps": [
      "Edite os controles ou cole a entrada. Todo o processamento ocorre neste navegador.",
      "Revise o resultado e copie ou baixe se precisar."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "De 2 a 8 pontos de cor com HEX de seis ou oito dígitos e posições de 0–100%. A interpolação do navegador segue o CSS; sem acesso à rede."
    ]
  },
  "svg-placeholder": {
    "introduction": "Crie uma imagem SVG ou PNG com um rótulo de texto para baixar localmente.",
    "steps": [
      "Edite os controles ou cole a entrada. Todo o processamento ocorre neste navegador.",
      "Revise o resultado e copie ou baixe se precisar."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (exportação SVG e PNG)",
    "limitations": [
      "Dimensões de 1–4096 px (máx. 4 MP); rótulo de até 160 bytes UTF-8. O SVG é escapado e não contém scripts nem URLs."
    ]
  },
  "path-batch": {
    "introduction": "Visualize alterações de prefixo, maiúsculas, numeração e separadores sem modificar arquivos.",
    "steps": [
      "Edite os controles ou cole a entrada. Todo o processamento ocorre neste navegador.",
      "Revise o resultado e copie ou baixe se precisar."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt; possível colisão ao ignorar maiúsculas e minúsculas",
    "limitations": [
      "Até 500 linhas / 64 KiB; os arquivos nunca são renomeados. A detecção de colisões ignora maiúsculas e minúsculas e é aproximada em sistemas diferentes do Windows."
    ]
  },
  "color-palette": {
    "introduction": "Gere amostras de cores análogas, complementares ou triádicas com base em HSL.",
    "steps": [
      "Edite os controles ou cole a entrada. Todo o processamento ocorre neste navegador.",
      "Revise o resultado e copie ou baixe se precisar."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Cinco matizes HSL determinísticos e variáveis CSS que você pode copiar",
    "limitations": [
      "De 2 a 8 cores sRGB a partir de HEX, com alfa opcional. A harmonia HSL não garante o contraste exigido pela WCAG."
    ]
  },
  "chmod": {
    "introduction": "Examine os bits de permissão de arquivos Linux antes de alterar um modo. Converta entre valores octais e caixas rwx, visualize alterações simbólicas com destinatários explícitos e compare permissões de criação sob umask.",
    "steps": [
      "Insira três ou quatro dígitos octais ou selecione um exemplo e ajuste proprietário, grupo, outros e bits especiais. Cálculos pequenos são atualizados imediatamente.",
      "Visualize uma expressão com classes explícitas, como u+x,g-w,o=. Escolha o comportamento de diretório quando necessário. Clique em Usar prévia para substituir o modo selecionado.",
      "Insira umask separadamente para ver exemplos comuns de criação de arquivos e diretórios. Copie o comando GNU/Linux quando precisar; substitua ./path antes de usar."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 equivale a rw-r--r--. A prévia simbólica é 0740 (rwxr-----). Com modos de criação solicitados de 0666/0777 e sem ACL padrão, umask 022 produz 0644 para arquivos e 0755 para diretórios.",
    "limitations": [
      "Esta é uma calculadora de 12 bits, não um simulador de acesso efetivo ou de sistema de arquivos. Comandos não são executados; ACLs, propriedade, permissões de diretórios pais e opções de montagem estão fora do escopo.",
      "A entrada simbólica exige u/g/o/a explícitos, um operador +, - ou = por cláusula e rwxst. X, cópia de permissões e espaços internos não são aceitos. Máximo de 256 bytes UTF-8 e 32 cláusulas; as entradas octais e umask têm no máximo 16 caracteres brutos.",
      "Em diretórios, = preserva setuid/setgid não mencionados; u-s/g-s explícitos os limpam. O operando octal GNU de cinco dígitos copiado controla todos os bits especiais. Os exemplos de umask são separados de chmod."
    ]
  },
  "base64": {
    "introduction": "Codifique texto UTF-8 em Base64 ou decodifique Base64 de volta para UTF-8. A conversão acontece inteiramente no seu navegador.",
    "steps": [
      "Escolha codificar ou decodificar e o alfabeto padrão ou seguro para URL e insira o texto.",
      "Entradas curtas são atualizadas imediatamente. Textos maiores são processados em um Worker após uma breve pausa; a aplicação manual também está disponível.",
      "Copie ou baixe o resultado, ou troque-o com a entrada para fazer a conversão inversa."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "A codificação padrão produz 44GT44KT44Gr44Gh44GvIPCfkYs= e converte 20 bytes UTF-8 em 28 caracteres Base64.",
    "limitations": [
      "A entrada é limitada a 256 KiB. A saída padrão usa preenchimento com =; a saída segura para URL substitui + e / e omite o preenchimento.",
      "A decodificação aceita texto canônico com ou sem preenchimento, mas não espaços em branco, caracteres inválidos, bits não utilizados diferentes de zero nem UTF-8 inválido. Arquivos binários arbitrários não são aceitos.",
      "Substitutos UTF-16 sem par são rejeitados em vez de substituídos. Entradas grandes usam um Worker cancelável com tempo limite de 5 segundos. A entrada não é armazenada nem transmitida."
    ]
  },
  "timestamp": {
    "introduction": "Converta instantes RFC 3339, segundos Unix epoch com sinal e milissegundos Unix sem fazer requisições de rede.",
    "steps": [
      "Selecione o formato de entrada e insira um valor. O formato RFC 3339 exige um deslocamento de fuso horário explícito.",
      "Selecione um fuso horário IANA para exibição. Compare o UTC, as unidades exatas de epoch e a hora local exibida."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z em UTC. Alterar o fuso horário de exibição não modifica o epoch.",
    "limitations": [
      "Até 256 bytes de entrada, 80 caracteres de fuso horário, anos de quatro dígitos e até 3 casas decimais para segundos. Datas de calendário inválidas, fusos desconhecidos e valores fora do intervalo de Date do JavaScript são rejeitados. Um horário local sem deslocamento não pode ser convertido."
    ]
  },
  "jwt": {
    "introduction": "Decodifique o cabeçalho e as claims de um JWT sem confiar em nenhum segmento nem verificar assinaturas.",
    "steps": [
      "Cole um JWT compacto de três partes. O cabeçalho e o payload devem conter objetos JSON UTF-8 codificados em base64url canônico.",
      "Inspecione o algoritmo não confiável, as claims e as datas iat/nbf/exp convertidas; nunca trate esta ferramenta como uma verificação de autenticação."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "O exemplo declara alg=none, subject demo, e não possui assinatura. Suas claims continuam não verificadas.",
    "limitations": [
      "Máximo de 64 KiB. Nenhuma validação de issuer, audience, assinatura, chave, política de expiração ou clock skew; nenhuma consulta de rede. Segredos colados aqui permanecem na memória do navegador até sair da ferramenta."
    ]
  },
  "ids": {
    "introduction": "Crie identificadores UUID v4, UUID v7 (RFC 9562) ou ULID usando aleatoriedade criptográfica do navegador. Inspecione IDs com timestamp.",
    "steps": [
      "Selecione um formato e gere de 1 a 100 identificadores de uma só vez.",
      "Cole um UUID v4/v7 ou ULID no inspetor para verificar sua estrutura e visualizar qualquer timestamp UTC incorporado."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "O UUID v7 começa com um timestamp Unix em milissegundos de 48 bits e possui versão 7 e bits de variante RFC.",
    "limitations": [
      "Máximo de 100 IDs por lote. A geração não garante resultados monotonicamente crescentes dentro do mesmo milissegundo. Os IDs são gerados em memória e não são persistidos."
    ]
  },
  "password": {
    "introduction": "Gere senhas ou tokens aleatórios hexadecimais com o gerador seguro de números aleatórios do navegador e amostragem por rejeição sem viés.",
    "steps": [
      "Escolha grupos de caracteres da senha ou tokens hexadecimais, comprimento de 8 a 128 e quantidade de 1 a 20.",
      "Gere e copie os resultados explicitamente. As senhas contêm pelo menos um caractere de cada grupo selecionado."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Com três grupos habilitados, cada senha gerada contém pelo menos uma letra minúscula, uma maiúscula e um dígito.",
    "limitations": [
      "No máximo 20 resultados de 128 caracteres cada; até 128 caracteres excluídos. Grupos selecionados vazios e comprimentos hexadecimais ímpares são rejeitados. A entropia exibida é apenas um teto aproximado, não uma garantia de segurança. Os resultados nunca são armazenados."
    ]
  },
  "og-tags": {
    "introduction": "Gere meta tags Open Graph e Twitter Card com escape para um trecho HTML local.",
    "steps": [
      "Insira um título e uma URL canônica HTTP(S); opcionalmente adicione descrição, URL da imagem, idioma e tipo de artigo.",
      "Inspecione a pré-visualização apenas em texto e copie ou baixe as tags HTML. Nenhuma imagem remota é carregada."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "O título Example & Demo é gravado como Example &amp; Demo dentro do atributo content do HTML.",
    "limitations": [
      "Título ≤200 caracteres, descrição ≤1.000, cada URL ≤2.048 e entrada total ≤8 KiB. Credenciais na URL e esquemas diferentes de HTTP(S) são rejeitados. Não há pré-visualização de crawler ao vivo nem busca externa."
    ]
  },
  "data-units": {
    "introduction": "Converta bits e bytes com fatores SI/IEC exatos, separadamente para tamanhos e taxas de transferência.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Examine a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1,048,576 B; 1 MiB = 8,388,608 b. MB do SI não é o mesmo que MiB da IEC.",
    "limitations": [
      "Somente valores decimais (até 96 caracteres e 24 casas decimais). SI usa 1000; IEC usa 1024. Resultados marcados com ≈ são truncados após 24 casas decimais. Valores negativos são matemáticos, não tamanhos de arquivo válidos.",
      "Executado somente no navegador. Os dados nunca são enviados a uma API nem salvos nas configurações, no histórico ou em URLs."
    ]
  },
  "css-units": {
    "introduction": "Compare unidades de comprimento CSS usando dimensões explícitas da raiz, do elemento e da janela.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Examine a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em; 16 px ≈ 1.111111 vw com este tamanho de janela.",
    "limitations": [
      "Insira um comprimento, os tamanhos de fonte considerados para a raiz e o elemento e a largura/altura da janela, tudo em px CSS. em se baseia no tamanho de fonte informado para o elemento. Frações são arredondadas a seis casas decimais; % e consultas de contêiner não são contemplados.",
      "Executado somente no navegador. Os dados nunca são enviados a uma API nem salvos nas configurações, no histórico ou em URLs."
    ]
  },
  "radix": {
    "introduction": "Converta inteiros com sinal de forma exata entre binário, octal, decimal, hexadecimal e base 36.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Inspecione a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Base 2: 100000000000000000000000000000000000000000000000000001; base 8: 400000000000000001; base 16: 20000000000001; base 36: 2GOSA7PA2GX.",
    "limitations": [
      "Até 4 KiB. Selecione a base de entrada; os dígitos não diferenciam maiúsculas de minúsculas. Apenas um sinal opcional é permitido: sem prefixos, espaços, separadores, frações ou interpretação de largura de bits.",
      "Executa apenas no navegador. Os dados nunca são enviados a uma API nem armazenados em configurações, histórico ou URLs."
    ]
  },
  "unicode-normalize": {
    "introduction": "Compare pontos de código NFC, NFD, NFKC e NFKD sem alterar o original.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Examine a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC produz é (U+00E9); NFD mantém U+0065 U+0301. As formas de compatibilidade podem alterar outros caracteres.",
    "limitations": [
      "Até 16 KiB de texto UTF-8. A tabela mostra no máximo 32 pontos de código por forma. A normalização de compatibilidade pode remover distinções; substitutos UTF-16 sem par são preservados pelo JavaScript.",
      "Executado somente no navegador. Os dados nunca são enviados a uma API nem salvos nas configurações, no histórico ou em URLs."
    ]
  },
  "slug": {
    "introduction": "Crie slugs ASCII ou Unicode estáveis a partir de linhas de texto, com sufixos para resolver colisões.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Examine a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world e hello-world-2. As colisões são resolvidas entre as linhas não vazias fornecidas.",
    "limitations": [
      "Até 16 KiB e 100 linhas não vazias. Usa NFKD, depois converte para minúsculas e substitui separadores. O modo ASCII remove marcas combinantes, mas não translitera japonês, chinês ou outras escritas. Slugs repetidos recebem sufixos -2 / _2.",
      "Executado somente no navegador. Os dados nunca são enviados a uma API nem salvos nas configurações, no histórico ou em URLs."
    ]
  },
  "unicode-escape": {
    "introduction": "Codifique e decodifique pontos de código U+ e escapes Unicode do JavaScript sem avaliar código.",
    "steps": [
      "Insira um valor ou use o botão de exemplo. Escolha o formato de conversão e o contexto relevante, se houver.",
      "Examine a saída e a tabela de detalhes; use Copiar ou Baixar para exportar o resultado gerado."
    ],
    "exampleInput": "A😀",
    "exampleResult": "No modo U+, a codificação gera U+0041 U+1F600; a decodificação estrita recupera A😀.",
    "limitations": [
      "Até 16 KiB. A decodificação aceita apenas tokens U+XXXX ou tokens de escape JS completos, não JavaScript arbitrário. Substitutos UTF-16 isolados, escapes malformados e valores fora do intervalo geram erros.",
      "Executado somente no navegador. Os dados nunca são enviados a uma API nem salvos nas configurações, no histórico ou em URLs."
    ]
  },
  "ndjson": {
    "introduction": "Inspecione linhas JSONL, tipos, chaves e erros de forma independente.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "Inspetor de NDJSON: inspecione linhas JSONL, tipos, chaves e erros de forma independente.",
    "limitations": [
      "Até 64 KiB / 2.000 linhas. Linhas inválidas são preservadas nas contagens de erro.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "json-pointer": {
    "introduction": "Preserve arrays JSON e contêineres vazios usando nós tipados RFC 6901.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "Achatamento / restauração de JSON Pointer: preserve arrays JSON e contêineres vazios usando nós tipados RFC 6901.",
    "limitations": [
      "Nós tipados preservam a estrutura: entrada de 64 KiB para achatamento, entrada de 128 KiB para restauração, 2.000 nós, profundidade 64.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "csv-insert": {
    "introduction": "Gere instruções SQL INSERT com escape localmente sem executá-las.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "CSV para SQL INSERT: gere instruções SQL INSERT com escape localmente sem executá-las.",
    "limitations": [
      "Apenas identificadores estritos, cabeçalho CSV obrigatório, entrada de 64 KiB. As células permanecem como strings, a menos que correspondam ao token NULL.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "sqlite-plan": {
    "introduction": "Visualize nós SCAN / SEARCH / TEMP B-TREE a partir da saída de EXPLAIN QUERY PLAN.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "Inspetor de plano de consulta SQLite: visualize nós SCAN / SEARCH / TEMP B-TREE a partir da saída de EXPLAIN QUERY PLAN.",
    "limitations": [
      "Aceita linhas de quatro colunas separadas por pipe / TSV ou um array JSON. Nenhuma consulta SQL é executada.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "jsonl-logs": {
    "introduction": "Agregue níveis e serviços, filtre por ID de requisição e visualize uma linha do tempo.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Insights de logs JSONL estruturados: agregue níveis e serviços, filtre por ID de requisição e visualize uma linha do tempo.",
    "limitations": [
      "Usa level/service, requestId/traceId em string ou numérico e Unix ms inteiro ou RFC 3339 com fuso explícito (precisão de milissegundos). Linhas/horários inválidos são contabilizados.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "stack-trace": {
    "introduction": "Agrupe assinaturas de pilha de JavaScript, Python, Java e .NET.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Agrupamento de stack trace: agrupe assinaturas de pilha de JavaScript, Python, Java e .NET.",
    "limitations": [
      "Heurística: a impressão digital não é um identificador criptográfico; caminhos e mensagens de exceção são omitidos das exportações.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "robots": {
    "introduction": "Compare regras Allow / Disallow em relação a um caminho e user agent simulados.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "Testador de regras robots.txt: compare regras Allow / Disallow em relação a um caminho e user agent simulados.",
    "limitations": [
      "Aproximação offline da RFC 9309; sem busca na rede, execução de crawler ou canonicalização de caminhos codificados.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "sitemap": {
    "introduction": "Conte URLs do sitemap, duplicatas, domínios e entradas malformadas.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "Inspetor de sitemap.xml: conte URLs do sitemap, duplicatas, domínios e entradas malformadas.",
    "limitations": [
      "Suporta o namespace de sitemap index / URL set; sem rastreamento, DTDs, recursos externos ou requisições cross-site.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "iso-duration": {
    "introduction": "Separe meses do calendário de segundos fixos e adicione a um instante UTC.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "P1M",
    "exampleResult": "Inspetor de duração ISO 8601: separe meses do calendário de segundos fixos e adicione a um instante UTC.",
    "limitations": [
      "Anos/meses do calendário não são segundos fixos. Aritmética em UTC, até 3 dígitos fracionários de segundo; sem horário de verão (DST) local, segundos bissextos ou intervalos.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "pg-dsn": {
    "introduction": "Analise URLs do PostgreSQL e DSNs de palavras-chave com senhas mascaradas.",
    "steps": [
      "Cole o exemplo sintético ou insira um arquivo; ajuste as opções específicas da ferramenta, se disponíveis.",
      "Inspecione contagens, pré-visualizações de linhas e avisos, e copie ou baixe explicitamente o relatório gerado. Nenhuma requisição de API é feita."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "Inspetor de string de conexão PostgreSQL: analise URLs do PostgreSQL e DSNs de palavras-chave com senhas mascaradas.",
    "limitations": [
      "Nunca se conecta. Campos e opções secretos nomeados são mascarados nos relatórios; os demais valores permanecem visíveis. Sem armazenamento de credenciais.",
      "Entrada: 64 KiB (restauração de JSON Pointer: 128 KiB), 2.000 linhas/registros/nós quando aplicável, 100 linhas de pré-visualização, exportação de 128 KiB. Sem armazenamento ou transmissão da entrada."
    ]
  },
  "csv": {
    "introduction": "Verifique uma tabela antes de importá-la: examine valores ausentes, tipos misturados e cabeçalhos repetidos sem reescrever células. Os perfis de colunas e a prévia de linhas ajudam a localizar problemas de qualidade dos dados.",
    "steps": [
      "Cole texto CSV ou TSV, ou abra um arquivo UTF-8. Selecione o delimitador e indique se a primeira linha contém cabeçalhos.",
      "Revise as contagens de linhas e colunas, as células vazias e os tipos inferidos. Clique em Executar se a aplicação automática estiver desativada."
    ],
    "exampleResult": "Com a vírgula como separador e os cabeçalhos ativados, há 3 linhas de dados e 2 colunas. A coluna score tem 1 célula vazia; os outros valores são inferidos como inteiros.",
    "limitations": [
      "Até 16 MiB, 100.000 registros e 256 colunas. Os tipos são inferidos; os valores das células permanecem como texto. A prévia de linhas e o acompanhamento de valores distintos têm limites de exibição ou acompanhamento."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Reduza um log extenso às linhas relevantes, examine as contagens por nível e encontre mensagens repetidas. Isso ajuda a identificar sinais frequentes durante a investigação de um incidente.",
    "steps": [
      "Cole logs ou abra um arquivo UTF-8. Opcionalmente, insira uma expressão regular como ERROR|WARN.",
      "Examine as contagens de correspondências, os níveis, as linhas repetidas e a prévia. Ative a comparação sem distinguir maiúsculas e minúsculas se necessário."
    ],
    "exampleResult": "O filtro ERROR|WARN corresponde a 3 linhas. ERROR database timeout aparece duas vezes com texto idêntico e há 1 linha WARN.",
    "limitations": [
      "Os logs e o filtro aceitam até 16 MiB em conjunto, com no máximo 100.000 linhas de log. Os filtros usam a sintaxe de expressões regulares do Rust, sem lookaround nem referências anteriores. A detecção de níveis é heurística e a prévia exibida é limitada."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "Compare listas por linhas como conjuntos para extrair itens em comum, itens exclusivos de uma lista ou o conteúdo combinado. Os resultados sem duplicatas mantêm a ordem de entrada.",
    "steps": [
      "Insira um item por linha nas listas A e B. Os marcadores A: e B: do exemplo apenas separam as entradas; não os cole.",
      "Escolha interseção, união ou uma operação de diferença. Revise as opções de linhas vazias, espaços nas extremidades e distinção entre maiúsculas e minúsculas."
    ],
    "exampleResult": "A interseção é Rust. A união é Vue, Rust, Go, nessa ordem; Vue aparece uma vez, embora esteja repetido em A.",
    "limitations": [
      "As duas listas aceitam até 16 MiB e 100.000 linhas em conjunto. Cada linha completa é um item. O modo que ignora maiúsculas e minúsculas usa a conversão para minúsculas do Unicode, não o case folding completo. A prévia mostra os primeiros 1.000 itens; copiar e baixar incluem todos os resultados."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Calcule intervalos de rede IPv4 e IPv6, máscaras e contagens exatas de endereços a partir da notação CIDR. Você também pode verificar se o endereço fornecido tem bits de host definidos.",
    "steps": [
      "Insira um endereço IP e um comprimento de prefixo, como 192.0.2.130/26.",
      "Examine o endereço de rede, o último endereço, a máscara e a quantidade de endereços. Os intervalos de hosts IPv4 também são exibidos quando aplicáveis."
    ],
    "exampleResult": "A rede é 192.0.2.128/26, o último endereço é 192.0.2.191 e a máscara é 255.255.255.192. Ela contém 64 endereços; o intervalo comum de hosts IPv4 vai de .129 a .190.",
    "limitations": [
      "São apenas cálculos de intervalos: sem consultas DNS, requisições de rede ou varreduras. O broadcast IPv4 e as contagens de hosts utilizáveis não se aplicam ao IPv6."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Examine strings que parecem idênticas, mas não correspondem, ou encontre caracteres invisíveis em código colado. As ocorrências identificam pontos de código e posições, com uma visualização rotulada dos caracteres ocultos.",
    "steps": [
      "Cole o texto original. Opcionalmente, inclua espaços em branco e quebras de linha comuns na inspeção.",
      "Revise os pontos de código, linhas, colunas, categorias e a visualização. Decida se cada caractere é intencional antes de removê-lo."
    ],
    "exampleResult": "Há 1 U+200B ZERO WIDTH SPACE entre user e Name. A string parece userName, mas o original contém um caractere adicional.",
    "limitations": [
      "Até 512 KiB e 1.000 ocorrências exibidas. A ferramenta diagnostica o texto sem corrigi-lo automaticamente. Caracteres de junção e marcas de direção podem ser intencionais em idiomas ou emojis."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "Compare a estrutura e os valores de JSON ignorando espaços em branco e a ordem das chaves dos objetos. Valores adicionados, removidos e alterados são identificados por caminhos JSON Pointer.",
    "steps": [
      "Insira o JSON anterior e o posterior nos dois campos. Os marcadores A: e B: do exemplo separam as entradas e não fazem parte do JSON.",
      "Revise o tipo e o caminho de cada alteração. Estruturas e valores idênticos são considerados iguais mesmo quando a formatação é diferente."
    ],
    "exampleResult": "/count muda de 1 para 2 e /tag é adicionado com o valor new. Mover a chave active não gera diferença porque seu valor não mudou.",
    "limitations": [
      "Cada entrada é limitada a 512 KiB e profundidade 64. A ordem dos arrays importa. Chaves duplicadas e números que perdem precisão são rejeitados; atingir o limite de alterações gera um resultado indicado como parcial."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Valide a sintaxe JSON e gere uma saída com recuo legível ou compacta. A ferramenta muda a formatação preservando as chaves e os valores.",
    "steps": [
      "Cole JSON ou abra um arquivo UTF-8.",
      "Escolha um recuo de 2, 4 ou 8 espaços, ou selecione Minificar. Revise a saída formatada e copie ou baixe."
    ],
    "exampleResult": "Com recuo de 2 espaços, name, scores e active são exibidos com quebras de linha e recuo. Minificar remove espaços em branco desnecessários preservando a ordem dos arrays e os valores.",
    "limitations": [
      "Até 512 KiB e profundidade 64. Chaves duplicadas e números que perdem precisão são rejeitados. Comentários JSONC e vírgulas finais não são aceitos."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Calcule a taxa de contraste entre primeiro plano e fundo e compare com os limites da WCAG 2.x. A prévia ajuda a examinar a combinação de cores selecionada.",
    "steps": [
      "Insira as cores do texto e do fundo como valores hexadecimais de 3 ou 6 dígitos, como #000000. O exemplo usa texto preto sobre branco.",
      "Revise a taxa e os resultados para texto normal, texto grande e componentes de interface. Altere ou troque as cores para recalcular."
    ],
    "exampleResult": "Preto e branco têm taxa de contraste de 21:1. Isso atende aos limites AA e AAA para texto normal e grande, além do limite para componentes de interface.",
    "limitations": [
      "Somente cores hexadecimais sRGB opacas. Transparência, fundos de imagem e gradientes não são modelados. Esta verificação sozinha não permite determinar a conformidade geral de acessibilidade."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Leia um HAR exportado do DevTools do navegador para examinar status HTTP, agrupamentos por host e tipo de mídia e requisições lentas. A ferramenta analisa o tráfego registrado localmente.",
    "steps": [
      "Cole JSON HAR ou abra um arquivo HAR UTF-8. Este exemplo contém dados sintéticos com uma requisição.",
      "Revise as contagens de requisições, os erros HTTP, os bytes de resposta conhecidos e as durações. Alterne entre o agrupamento por host e por tipo de mídia."
    ],
    "exampleResult": "A única requisição é contada como um erro HTTP 503. Sua duração registrada é de 250 ms e o tamanho conhecido da resposta é de 120 bytes: headersSize mais bodySize.",
    "limitations": [
      "Até 16 MiB e 100.000 entradas. As URLs registradas nunca são acessadas. Tamanhos e tempos desconhecidos permanecem desconhecidos. A soma das durações de requisições simultâneas não é o tempo de carregamento da página."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "Compare duas configurações .env por chave para encontrar valores alterados, chaves ausentes, definições duplicadas e linhas malformadas. Os valores ficam ocultos na tabela por padrão.",
    "steps": [
      "Insira .env A e .env B. Os marcadores A: e B: do exemplo separam as entradas e devem ser omitidos.",
      "Revise as chaves com diferenças e os diagnósticos. Opcionalmente, revele os valores ou inclua chaves sem alterações."
    ],
    "exampleResult": "LOG_LEVEL muda de debug para info. OLD_FLAG está somente em A e CACHE está somente em B. APP_NAME não muda e é omitido da visualização padrão de alterações.",
    "limitations": [
      "Cada entrada aceita até 256 KiB, 10.000 linhas e 2.000 definições. Não há expansão de variáveis ou comandos; a última definição válida prevalece. Outras implementações de dotenv podem ser diferentes. Copiar e baixar incluem os valores ocultos."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Examine o esquema, o host, o caminho e o fragmento de uma URL e edite os parâmetros de consulta individualmente. O editor mantém chaves duplicadas e a ordem dos parâmetros enquanto exibe a URL resultante.",
    "steps": [
      "Insira uma URL absoluta com esquema e host. A ferramenta não abre o site de destino.",
      "Revise os componentes e edite, adicione ou remova chaves e valores de consulta. Copie a URL resultante quando estiver pronta."
    ],
    "exampleResult": "O host é example.test, o caminho é /search e o fragmento é results. tag tem duas entradas, vue e rust; q vira hello world porque + é decodificado como espaço.",
    "limitations": [
      "Até 16 KiB e 200 parâmetros de consulta. O analisador padrão de URLs pode normalizar o endereço. A edição de parâmetros codifica espaços como + e sinais de mais literais como %2B e omite segmentos & vazios. Nenhuma requisição é feita à URL."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Consulte atalhos padrão documentados de aplicativos em um dicionário local usando uma combinação ou sequência de teclas. Filtre por sistema operacional, aplicativo e ação e examine o contexto e as fontes de cada atalho.",
    "steps": [
      "Digite um atalho na entrada manual ou dê foco ao campo de captura e pressione o atalho. Separe os pressionamentos em sequência com then; até 4 pressionamentos são aceitos.",
      "Escolha um sistema operacional e um aplicativo e depois correspondência exata ou sequência contida. Revise a ação, as condições de foco, o escopo da documentação e a fonte de cada resultado."
    ],
    "exampleResult": "Com Windows, Visual Studio Code e correspondência exata selecionados, é encontrado o atalho de dois pressionamentos para adicionar comentários de linha no editor. Pressione Ctrl+K e depois Ctrl+C; K e C não são pressionados juntos.",
    "limitations": [
      "A ferramenta não detecta aplicativos em execução nem processos que usam uma tecla. A ausência de resultados no dicionário não comprova que um atalho não seja usado ou esteja livre de conflitos. Configurações personalizadas, versões, foco e layouts de teclado podem mudar o comportamento.",
      "As teclas são capturadas apenas enquanto o campo específico tem foco. Tab move o foco e Escape sai da captura. Insira manualmente as teclas reservadas pelo sistema operacional ou navegador. Ctrl e Command são modificadores distintos."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Leia a saída de PostgreSQL EXPLAIN FORMAT JSON para examinar os nós do plano, as linhas estimadas em comparação às reais e os tempos registrados. Nenhum SQL é executado e nenhuma conexão com banco de dados é feita.",
    "steps": [
      "Cole um EXPLAIN JSON existente. As linhas reais e os tempos ficam disponíveis quando a saída original inclui dados de ANALYZE.",
      "Examine a lista de nós, opcionalmente filtrando por tipo de nó ou nome de relação. Compare as estimativas com as linhas reais."
    ],
    "exampleResult": "Há um nó Seq Scan para users. Ele estima 1.000 linhas e registra 10 linhas reais por iteração, uma proporção real/estimado de 0.01. O tempo de execução registrado é de 0.3 ms.",
    "limitations": [
      "Até 512 KiB, profundidade 64, 20 instruções e 1.000 nós. Actual Rows e os tempos dos nós são médias por iteração. Os tempos dos nós pais incluem os filhos, por isso os tempos dos nós nunca são somados."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Verifique um fragmento ou documento HTML quanto a um pequeno conjunto de problemas comuns de acessibilidade. A marcação é analisada em um template isolado; scripts não são executados e a entrada não é inserida na página.",
    "steps": [
      "Cole um fragmento ou documento HTML, ou carregue o exemplo. Entradas grandes aguardam brevemente antes da análise automática; você pode aplicar ou cancelar a verificação.",
      "Revise as contagens de regras, a localização de cada elemento ou ID e o exemplo de marcação recomendado. Atualize o código-fonte e verifique novamente.",
      "Use os achados como um checklist de revisão. Valide a página finalizada com tecnologias assistivas e um processo completo de acessibilidade."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "A verificação sinaliza o nível h2 ignorado, a imagem sem o atributo alt e o botão sem nome. O rótulo Email explicitamente associado é aceito.",
    "limitations": [
      "Trata-se de uma heurística estática, não de um resultado de conformidade com a WCAG. Ela verifica um conjunto limitado de padrões HTML e não calcula nomes acessíveis do navegador, visibilidade computada, CSS externo, pseudoelementos ou conteúdo gerado.",
      "A entrada é limitada a 64 KiB; no máximo 10.000 elementos são analisados e 500 linhas de achados são retornadas. Resultados limitados são marcados como incompletos. A entrada permanece na memória e não é enviada, salva, executada nem inserida em uma URL."
    ]
  },
  "pkce": {
    "introduction": "Gere pares verifier/challenge S256 e state opcional, ou verifique localmente um verifier existente.",
    "steps": [
      "Escolha Gerar, defina um comprimento para o verifier e, opcionalmente, para o state, e gere um novo par. Copie cada campo separadamente quando necessário.",
      "Para verificar um verifier existente, selecione essa operação e cole-o, ou carregue o exemplo público de teste da RFC. O challenge S256 atualiza imediatamente."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM; code_challenge_method: S256",
    "limitations": [
      "Apenas S256. Verifier: 43–128 caracteres ASCII não reservados; strings geradas usam o alfabeto base64url. State: omitido ou 16–128 caracteres (política desta ferramenta). Um par por ação; hash de no máximo 128 bytes, tempo limite de cinco segundos.",
      "A geração usa Web Crypto em um contexto seguro. Cancelar descarta o resultado; o digest nativo subjacente não pode ser interrompido. Edições, limpar, navegação e recarregamento descartam os valores. Sem requisições OAuth nem exportações automáticas; nenhuma entrada vai para URLs, armazenamento ou requisições.",
      "Mantenha o verifier privado e gere um novo par por requisição. Seu cliente OAuth deve vincular e comparar o state retornado. Esta ferramenta não realiza autorização.",
      "O exemplo da RFC consiste em dados públicos de teste. Nunca o utilize como segredo."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
