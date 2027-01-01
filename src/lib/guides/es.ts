import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsEs = {
  "usage": "Cómo usarla",
  "example": "Ejemplo e interpretación",
  "exampleInput": "Entrada de ejemplo",
  "exampleResult": "Qué significa el resultado",
  "limitations": "Entradas admitidas y límites",
  "languages": "Idioma de la página",
  "allTools": "Todas las herramientas",
  "useTool": "Usar la herramienta en esta página",
  "javascript": "Puedes leer la guía y los ejemplos sin JavaScript. Activa JavaScript para utilizar la herramienta.",
  "availability": "Esta guía está disponible tanto si la herramienta está activada como si está desactivada. El espacio de trabajo interactivo respeta las preferencias guardadas en este navegador.",
  "disabledTitle": "Esta herramienta está desactivada",
  "disabled": "Esta herramienta está desactivada en este navegador. Actívala en Configuración para usarla. Abrir su guía no cambia tus preferencias.",
  "privacy": "Las entradas de la herramienta permanecen en la memoria del navegador; nunca se transmiten, guardan ni añaden a la URL de la página. La aplicación solo almacena preferencias. No se utiliza analítica ni telemetría."
} satisfies GuideLabels;

export const toolGuidesEs = {
  "sqlite-varint": {
    "introduction": "Los rowid negativos ocupan nueve bytes. Los ocho bits del noveno contienen datos.",
    "steps": [
      "Edita un campo para actualizar el otro.",
      "Introduce un entero de 64 bits con signo (máximo 20 caracteres).",
      "Introduce un varint SQLite mínimo (1–9 pares hexadecimales, con o sin un espacio entre pares)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 ocupa dos bytes, 82 2C.",
    "limitations": [
      "Un solo valor. Se borra la entrada si supera los 26 caracteres."
    ]
  },
  "iso-week": {
    "introduction": "La semana empieza el lunes (1). La semana 1 contiene el primer jueves del año.",
    "steps": [
      "Introduce YYYY-MM-DD o YYYY-Www-D.",
      "Selecciona un día para ver su fecha semanal."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 es el viernes de la semana 53 de 2020.",
    "limitations": [
      "Se borra la entrada si supera los 10 caracteres.",
      "Un guion indica fechas fuera de 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Los índices empiezan en cero. Se incluye el inicio y se excluye el final.",
    "steps": [
      "Introduce B2:D5 o $A$1 sin nombre de hoja.",
      "Comprueba el número de celdas y copia el JSON."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 filas × 3 columnas = 12 celdas.",
    "limitations": [
      "Se borra la entrada si supera los 25 caracteres.",
      "Solo índices. Añade sheetId y comprueba el tamaño de la hoja antes de usarlo."
    ]
  },
  "atlas-bleed": atlasGuide("es"),
  "sprite-grid": spriteGuide("es"),
  "gltf-accessor": gltfGuide("es"),
  "mipmap": mipGuide("es"),
  "dib-stride": dibGuide("es"),
  "pcm-offset": pcmGuide("es"),
  "sector-boundary": sectorGuide("es"),
  "cpu-affinity": {
    "introduction": "El bit 0 selecciona la CPU 0. Los solapamientos se cuentan una vez.",
    "steps": [
      "Introduce 0-3,8 o 0x10. El valor 10 indica la CPU 10.",
      "Comprueba la cantidad y copia la máscara o la lista."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f selecciona siete CPU.",
    "limitations": [
      "Se borra la entrada si supera los 1024 caracteres.",
      "No se detecta hardware ni se modifica la afinidad."
    ]
  },
  "css-width": {
    "introduction": "Si min-width supera max-width, prevalece min-width.",
    "steps": [
      "Introduce de 1 a 4 dígitos (0–9999 px). max-width también admite none.",
      "Indica el relleno y el grosor del borde sólido por lado.",
      "Compara el ancho del contenido y el total de ambas cajas."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "Prevalece el mínimo de 320 px. El ancho total es 356 px con content-box y 320 px con border-box.",
    "limitations": [
      "Tamaños fijos en píxeles para un bloque normal. Las barras usan la misma escala y excluyen los márgenes.",
      "El ancho exterior no puede ser menor que la suma del relleno y los bordes."
    ]
  },
  "stacking-context": {
    "introduction": "A crea un contexto de apilamiento. A y B se comparan en bloque con C. B se pinta sobre el fondo de A.",
    "steps": [
      "A contiene a B. C es hermano de A y va después.",
      "Escribe auto o de 1 a 4 dígitos con signo menos opcional.",
      "Alterna A entre 0 y auto y compara la superposición."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C queda delante. Al cambiar A a auto, B pasa al frente.",
    "limitations": [
      "Solo se muestran estas tres cajas con posición absoluta. En un mismo contexto, los empates siguen el orden del árbol."
    ]
  },
  "object-fit": {
    "introduction": "Prueba un diseño de miniatura con un paisaje sintético. No hace falta ningún archivo de imagen.",
    "steps": [
      "Introduce las dimensiones intrínsecas de la imagen y de la caja de contenido en píxeles CSS.",
      "Elige un modo de ajuste y mueve los controles deslizantes horizontal y vertical.",
      "Compara ambas vistas y copia las declaraciones en la regla CSS de tu imagen."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "cover centrado muestra los 900 × 900 píxeles centrales, empezando en x = 350.",
    "limitations": [
      "Cada eje acepta de 0 a 100% en pasos de 1%. Define el tamaño del elemento por separado.",
      "Los valores se redondean a 3 decimales. Las regiones muy estrechas pueden desaparecer a escala de vista previa."
    ]
  },
  "dns-serial": {
    "introduction": "Comprueba un cambio de SOA propuesto antes de publicar una zona.",
    "steps": [
      "Introduce el serial SOA actual.",
      "Introduce el serial propuesto en decimal.",
      "Comprueba el orden y los rangos de seriales más recientes."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 es más reciente por 3 pasos porque 0 sigue a 4294967295.",
    "limitations": [
      "Solo se comparan los dos números indicados. No se envían consultas DNS.",
      "RFC 1982 considera más recientes las distancias hacia adelante de 1 a 2147483647. En 2147483648 el orden es indefinido."
    ]
  },
  "pg-numeric": {
    "introduction": "Comprueba una columna NUMERIC(p,s) o DECIMAL(p,s) de PostgreSQL antes de importar datos o reducir su precisión.",
    "steps": [
      "Introduce un número decimal con o sin signo usando dígitos ASCII y punto decimal si es necesario.",
      "Define la precisión p y la escala s. Cuando s supera a p, solo caben valores fraccionarios cercanos a cero.",
      "Compara el candidato redondeado con el límite de la columna. Copiar solo está disponible cuando el valor cabe."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 se redondea a 1000.00, por encima del límite de 999.99. Aumenta p a 6 para almacenarlo con la misma escala.",
    "limitations": [
      "Hasta 2,048 caracteres. Sin notación científica, valores especiales, SQL, conexión a base de datos ni otras restricciones de columna.",
      "PostgreSQL 15+ redondea primero a la escala, desempatando lejos de cero. Una escala negativa redondea a la izquierda del punto decimal."
    ]
  },
  "frame-timecode": {
    "introduction": "Localiza un corte en un editor o en una secuencia numerada de imágenes. La primera imagen tiene índice 0 y número de fotograma 1.",
    "steps": [
      "Elige la velocidad del vídeo. En 29.97 o 59.94, selecciona DF para drop-frame o NDF para non-drop-frame.",
      "Introduce un índice de 1–7 dígitos desde 0, o usa HH:MM:SS:FF (HH:MM:SS;FF para DF).",
      "Avanza o retrocede un fotograma a la vez para comprobar el corte. Copiar solo toma el índice o código de tiempo convertido."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "El índice 1799 es 00:00:59;29. Al avanzar un fotograma se llega al índice 1800 en 00:01:00;02.",
    "limitations": [
      "Solo velocidad constante, inicio en cero y un único ciclo de código de tiempo de 24 horas. No se lee ningún vídeo ni pista de código de tiempo.",
      "El tiempo transcurrido es el inicio del fotograma redondeado a milisegundos. Una etiqueta de código de tiempo no es un cronómetro.",
      "DF omite etiquetas, no imágenes. Salvo cada décimo minuto, el primer fotograma de cada minuto se numera 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Contrae una lista de prefijos registrada en el conjunto equivalente más pequeño sin ampliar su cobertura de direcciones.",
    "steps": [
      "Introduce CIDR IPv4 o IPv6 alineados como un array JSON de cadenas. Usa una sola familia y un prefijo decimal explícito; los bits de host se rechazan.",
      "Los duplicados y bloques contenidos cuentan una sola vez. Se combinan únicamente cuando la unión exacta no cambia; nunca se rellenan huecos ni se enmascaran bits de host en silencio. La salida está ordenada numéricamente y es mínima. IPv6 mapeado desde IPv4 sigue siendo IPv6 y conserva la notación mixta existente.",
      "Copia o descarga explícitamente la lista completa de CIDR terminada en salto de línea o el informe JSON completo. El JSON incluye familia, cantidad de entradas, cada prefijo y extremo, y los recuentos decimales exactos de direcciones."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Cinco entradas IPv4 se contraen en 192.0.2.0/24 y 198.51.100.0/24, sumando 512 direcciones distintas. El ejemplo IPv6 se contrae en 2001:db8::/64 con exactamente 18446744073709551616 direcciones.",
    "limitations": [
      "Solo unión de conjuntos de direcciones, no una política de enrutamiento o firewall. Los recuentos incluyen cada dirección, no solo los hosts utilizables. No valida accesibilidad, propiedad, orden de ACL, permisos ni despliegue. Los intervalos sin procesar, la resta y la intersección quedan fuera de esta herramienta; las familias mixtas se rechazan.",
      "De 1 a 128 cadenas JSON; entrada UTF-8 sin procesar de 8 192 bytes; cada CIDR de 64 caracteres ASCII. Requiere un prefijo decimal explícito, sin espacios en blanco, zonas, corchetes, máscaras de red ni ceros a la izquierda en IPv4. Cualquier elemento incorrecto impide toda salida y se muestra su primera posición. Hasta 2 048 unidades UTF-16 se actualiza de inmediato; una entrada mayor espera 800 ms o aplicación manual, con cancelación. Como máximo 128 prefijos completos, 128 KiB de JSON y 8 KiB de texto plano; sin truncamiento. Las importaciones y pegados con CR/CRLF conservan los bytes originales en una vista previa de solo lectura; reemplázalos para volver a editar.",
      "La entrada, los archivos y los resultados permanecen en memoria y se borran al cambiar de herramienta o idioma o al recargar. Sin API, búsquedas de red, telemetría, fuentes externas, estado de entrada en la URL ni almacenamiento persistente. Copia o descarga solo bajo solicitud."
    ]
  },
  "git-status": {
    "introduction": "Pega la salida de git status --porcelain=v1. Añade --ignored para incluir las entradas ignoradas.",
    "steps": [
      "Usa el formato porcelain v1 basado en líneas sin encabezados de rama ni stash. Git no imprime nada cuando no hay entradas que informar.",
      "Las comillas y los escapes con barra invertida se mantienen tal como los imprimió Git. La flecha separa la ruta original del destino.",
      "Una entrada puede contar tanto en el área de preparación (staged) como sin preparar (unstaged). Los conflictos se cuentan por separado y los directorios cuentan como una entrada cada uno."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Seis entradas, incluidas tres preparadas (staged), una sin preparar (unstaged), una sin seguimiento, una ignorada y una en conflicto.",
    "limitations": [
      "Hasta 32 KiB de texto UTF-8 y 200 entradas. Se admiten LF y CRLF."
    ]
  },
  "git-branch": {
    "introduction": "Comprueba nombres literales de ramas y explica la sintaxis no válida sin contactar con un repositorio.",
    "steps": [
      "Introduce un array JSON de cadenas. Los espacios en blanco, las mayúsculas y minúsculas y la ortografía Unicode se conservan exactamente.",
      "Las ramas literales permiten nombres de un nivel y U+0040, pero rechazan HEAD y un guion inicial. Rechazan componentes vacíos, con prefijo de punto o sufijo .lock, puntos consecutivos, un punto final, sintaxis de reflog, caracteres de control ASCII/espacio/DEL y ~ ^ : ? * [ o barra invertida. Sin recortes, reparación ni normalización.",
      "Copia o descarga explícitamente el JSON completo: nombres originales, recuentos de bytes UTF-8, validez, referencias completas (null si no son válidas), códigos de problema estables y recuentos de toda la entrada."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Siete nombres: cuatro válidos y tres no válidos. HEAD está reservado; topic..draft y build.lock/job infringen la sintaxis. U+0040 es una rama literal válida. Un nombre con aspecto de referencia completa recibe otro prefijo refs/heads/.",
    "limitations": [
      "Solo sintaxis: no comprueba existencia, permisos, reglas del alojamiento remoto, colisiones de prefijos, portabilidad del sistema de archivos ni seguridad en shell. Sin expansión de historial ni ejecución de comandos. Las referencias con aspecto completo son nombres literales: refs/heads/main se convierte en refs/heads/refs/heads/main. Un nombre válido no garantiza que la creación de la rama vaya a tener éxito.",
      "De 1 a 128 cadenas JSON, entrada sin procesar de 8 192 bytes UTF-8 y cada nombre de 512 bytes; estos son límites de la herramienta, no de Git. Los sustitutos aislados, el BOM, el JSON malformado, los valores que no son cadenas y las infracciones de límites fallan sin salida parcial. Hasta 2 048 unidades UTF-16 se actualiza de inmediato; una entrada mayor espera 800 ms o aplicación manual y puede cancelarse. La tabla previsualiza 32 filas; el JSON completo está limitado a 128 KiB. El pegado o importación con CR/CRLF conserva los bytes originales en una vista previa de solo lectura; reemplázalos para reanudar la edición.",
      "La entrada y los resultados permanecen en memoria y se borran al cambiar de herramienta o idioma o al recargar. Los archivos se leen localmente. No se contacta con ningún repositorio, API, telemetría ni fuentes externas. La entrada y los resultados nunca entran en una URL ni en almacenamiento persistente. Copia o descarga solo bajo solicitud."
    ]
  },
  "csv-key-diff": {
    "introduction": "Úsalo para auditar dos exportaciones después de una migración o importación. Lee primero el resumen del esquema y luego inspecciona las filas para ver qué valores cambiaron.",
    "steps": [
      "Pega o importa ambas tablas. Configura cada formato y luego selecciona una o más columnas compartidas como clave.",
      "La descarga incluye todos los cambios. El texto con aspecto de fórmula y los valores que comienzan con un apóstrofo reciben un apóstrofo protector. Importa las columnas como texto para conservar los ID en las hojas de cálculo."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "El valor de name para 001 cambió, 002 fue eliminado y 003 fue añadido. La columna legacy fue eliminada y region fue añadida.",
    "limitations": [
      "El orden de las filas y columnas no afecta la coincidencia. Las columnas añadidas y eliminadas se listan por separado y sus celdas cuentan como cambios en las filas coincidentes.",
      "Cada entrada permite hasta 256 KiB, 5 000 registros de datos, 32 columnas y 20 000 celdas de datos. Las comparaciones más grandes esperan 800 ms o pueden aplicarse manualmente y cancelarse.",
      "Los datos permanecen en la memoria del navegador. Solo la descarga explícita de CSV escribe los resultados en un archivo."
    ]
  },
  "binary-hex": {
    "introduction": "Inspecciona los bytes exactos de un archivo sin abrirlo como texto ni enviarlo a otro lugar. Copia la página actual como un volcado hexadecimal en texto plano y selecciona el desplazamiento de una coincidencia para ir directamente a él.",
    "steps": [
      "Abre un archivo binario local o pega pares completos de bytes hexadecimales. Solo los caracteres ASCII de espacio, tabulación, CR y LF pueden separar los pares.",
      "Usa notación decimal o hexadecimal con prefijo 0x. Cada página comienza en el desplazamiento exacto y muestra hasta 512 bytes.",
      "Elige un inicio y una longitud en bytes usando notación decimal o hexadecimal con 0x. La búsqueda abarca solo ese rango, hasta 4 MiB, e incluye coincidencias superpuestas."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "El byte 10 es NUL (00). El byte 11 es FF, que no es UTF-8 válido. Al buscar E6 desde el byte 0 a lo largo de 22 bytes se encuentran 0x0000000d y 0x00000010.",
    "limitations": [
      "Archivos de hasta 1 TiB. Texto hexadecimal de hasta 65 536 caracteres, incluidos los separadores.",
      "Introduce de 1 a 256 pares completos de bytes, hasta 1 024 caracteres incluidos los separadores.",
      "Cada página se decodifica por separado. Las secuencias malformadas o divididas producen . Los caracteres de control y formato se muestran como secuencias de escape. Los bytes ASCII no imprimibles aparecen como puntos en el volcado.",
      "La visualización lee únicamente el fragmento solicitado, como máximo 512 bytes. Las búsquedas de hasta 4 KiB se ejecutan de inmediato. Las búsquedas más grandes usan un retraso automático de 800 ms o aplicación manual, con cancelación y un tiempo de espera límite de cinco segundos. Se muestran los primeros 64 desplazamientos coincidentes y el recuento abarca todo el rango solicitado.",
      "La entrada y los resultados permanecen en la memoria del navegador. Una copia explícita contiene solo la página hexadecimal/ASCII actual."
    ]
  },
  "gitignore": {
    "introduction": "Previsualiza qué rutas sin seguimiento ignoraría Git. Usa el número de regla indicado para encontrar coincidencias inesperadas o ver qué directorio padre impide que surta efecto una negación.",
    "steps": [
      "Pega el archivo .gitignore raíz y una ruta relativa por línea. Usa / entre los componentes y termina las rutas de directorio con /.",
      "Tratar las barras invertidas en las rutas candidatas como separadores de Windows",
      "Descargar informe JSON"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt se ignora porque build/ se ignora en la línea 2. logs/keep.log se incluye por la línea 5, y docs/notes/draft1.md se ignora por la línea 6.",
    "limitations": [
      "La última regla coincidente prevalece para cada ruta. Si un directorio ancestro está ignorado, el directorio ignorado más cercano a la raíz decide el resultado. Esta prueba, sensible a mayúsculas y minúsculas, aplica un único archivo de reglas raíz a rutas sin seguimiento. Las reglas anidadas y globales, los archivos con seguimiento y los enlaces simbólicos quedan fuera de su alcance.",
      "Las rutas tienen hasta 32 componentes y no pueden contener el componente ., .. ni componentes vacíos. Los espacios son significativos. Para rutas de Windows, habilita la conversión de separadores solo para las candidatas y omite las letras de unidad y los prefijos UNC.",
      "Ambas entradas aceptan UTF-8 con LF o CRLF. Se omite un BOM al inicio del archivo de reglas. Las ejecuciones grandes usan un worker cancelable con aplicación automática de 800 ms, aplicación manual y un tiempo de espera límite de 5 segundos. Superar el límite de trabajo no produce ningún informe.",
      "La entrada y los resultados permanecen en la memoria del navegador. Usa la descarga JSON para guardar una copia localmente."
    ]
  },
  "hreflang": {
    "introduction": "Úsalo antes de publicar páginas localizadas o al depurar un enlace de retorno faltante. Copia el head real de cada versión que quieras comparar.",
    "steps": [
      "Introduce la URL HTTP(S) absoluta de cada página y pega su head HTML o el documento completo.",
      "Ninguna de las fuentes puede verificar enlaces de retorno desde destinos fuera de este par."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "Ambas páginas listan los mismos destinos en japonés e inglés. La alternativa predeterminada (x-default) comparte la URL en inglés. El destino en coreano no está verificado.",
    "limitations": [
      "Se comprueban los formatos de idioma, escritura y región. Las asignaciones de códigos, páginas activas, encabezados, mapas del sitio e indexación quedan fuera de la comprobación.",
      "Cada fuente HTML está limitada a 64 KiB y 64 declaraciones. Las URL y los valores de idioma están limitados a 2 048 y 64 bytes UTF-8 respectivamente. Por encima de 4 096 unidades UTF-16 en total, la inspección espera 800 ms o puede aplicarse manualmente y cancelarse.",
      "La entrada y los resultados permanecen en la memoria del navegador. No se renderiza ningún HTML ni se solicitan recursos a partir de él."
    ]
  },
  "icalendar": {
    "introduction": "Inspecciona eventos, identificadores de zona horaria y definiciones de recurrencia desde un archivo iCalendar (.ics) local o texto pegado.",
    "steps": [
      "Abre un archivo .ics en UTF-8 o pega su contenido. Expande un evento para ver sus campos y la instancia de recurrencia original.",
      "Este es un inspector de eventos RFC 5545. Muestra las fechas registradas y las definiciones de recurrencia sin convertir zonas horarias ni expandir instancias. Los diagnósticos cubren campos seleccionados. Revisa el archivo original para ver otras propiedades y componentes.",
      "Copia o descarga el informe de inspección completo. Los límites de la vista previa y cualquier diagnóstico omitido se muestran arriba."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "El ejemplo contiene un evento semanal, una ocurrencia movida, un cierre de todo el día y la zona horaria Example/Office.",
    "limitations": [
      "Los límites son 256 KiB de entrada, 8 192 líneas físicas, 8 192 unidades UTF-16 por línea desplegada, 512 componentes, profundidad de anidamiento 8 y 1 MiB de JSON. Una entrada superior a 4 096 unidades UTF-16 espera 800 ms o puede aplicarse manualmente. La ejecución del worker agota su tiempo límite tras 5 segundos y puede cancelarse.",
      "La entrada y los resultados permanecen en memoria y se borran al navegar o recargar. El archivo se lee localmente. No se accede a recursos remotos ni a servicios de calendario."
    ]
  },
  "redis-slots": {
    "introduction": "Calcula los slots y las etiquetas hash de claves UTF-8 registradas y compara su ubicación sin conectarte a Redis.",
    "steps": [
      "Introduce un array JSON de cadenas. Usa una cadena vacía para una clave vacía; los espacios y los caracteres de control escapados forman parte de la clave.",
      "Aplica el hash al texto no vacío entre la primera llave de apertura y la siguiente llave de cierre; de lo contrario, aplica el hash a toda la clave. Un primer par vacío impide buscar una etiqueta posterior. CRC16/XMODEM módulo 16384 produce slots de 0 a 16383. El texto nunca se recorta ni se normaliza.",
      "Copia o descarga explícitamente el informe JSON completo, incluyendo claves originales, etiquetas seleccionadas, recuentos de bytes, CRC16 hexadecimal de cuatro dígitos, slots enteros y totales de slots de toda la entrada."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "Las dos primeras claves de ejemplo seleccionan user1000 y comparten el slot 3443. Un primer par de llaves vacío aplica el hash a toda la clave; las llaves anidadas seleccionan el primer interior. La clave vacía obtiene el slot 0.",
    "limitations": [
      "Solo aritmética local de slots. Slots iguales pueden colisionar y no demuestran claves iguales, existencia de claves, ubicación en nodos, disponibilidad ni éxito de comandos. Solo claves de texto UTF-8; las claves binarias arbitrarias y la optimización de slots por patrones glob quedan fuera de esta herramienta.",
      "De 1 a 128 cadenas JSON; entrada sin procesar de 8 192 bytes UTF-8; cada clave decodificada de 1 024 bytes. Se admiten claves vacías y NUL/CR/LF escapados. Rechaza sustitutos aislados, BOM, JSON malformado y valores que no son cadenas sin salida parcial. Hasta 2 048 unidades UTF-16 se aplica de inmediato; una entrada mayor espera 800 ms o aplicación manual, con cancelación. La tabla etiquetada muestra 32 filas; el JSON completo está limitado a 64 KiB. Los pegados e importaciones con CR/CRLF conservan los bytes originales en una vista previa protegida de solo lectura; usa el reemplazo para reanudar la edición.",
      "La entrada y los resultados permanecen en memoria y se borran al cambiar de herramienta o idioma o al recargar. Los archivos se leen localmente; el BOM se conserva para su rechazo. No se contacta con ningún servidor, analítica ni telemetría. Ninguna entrada o resultado se guarda en una URL ni en almacenamiento persistente. La copia o descarga ocurre solo bajo solicitud."
    ]
  },
  "websocket-accept": {
    "introduction": "Calcula el Sec-WebSocket-Accept esperado a partir de una clave de cliente registrada y compara una respuesta localmente, sin abrir ninguna conexión.",
    "steps": [
      "Pega los valores de los campos sin los nombres de encabezado. Deja la respuesta completamente vacía para solo calcular. Las ediciones pequeñas se aplican de inmediato.",
      "Copia o descarga por separado el informe JSON completo y el encabezado de respuesta esperado. El encabezado por sí solo no constituye una respuesta HTTP completa."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "La clave de ejemplo pública del RFC 6455 dGhlIHNhbXBsZSBub25jZQ== produce s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. La respuesta de muestra registrada coincide; no se realiza ninguna solicitud de red.",
    "limitations": [
      "Accept = Base64(SHA-1(Key codificada + GUID)). Aplica el hash al texto ASCII en Base64 de la clave, no al nonce decodificado. SHA-1 es el paso fijo del protocolo RFC 6455.",
      "Solo se comprueban estos dos valores de campo registrados. Una coincidencia no valida un handshake completo, la identidad del par, la aleatoriedad del nonce, TLS, CONNECT extendido de HTTP/2, la conectividad ni las tramas. No se abre ningún socket ni se generan claves.",
      "Cada entrada sin procesar: 128 bytes UTF-8. Clave: Base64 estándar canónico con relleno para 16 bytes (24 caracteres). Respuesta: 20 bytes (28 caracteres). Solo se eliminan los espacios y tabulaciones ASCII externos. Se rechazan bits de relleno distintos de cero, Base64URL, relleno faltante, saltos de línea, nombres de encabezado, listas y otros espacios en blanco. Una respuesta que solo contiene espacios en blanco no es válida; solo un campo exactamente vacío omite la comparación.",
      "La cancelación detiene la espera y descarta los resultados tardíos; no puede interrumpir el cálculo nativo del resumen en sí.",
      "Las entradas y los informes permanecen en memoria y se borran al cambiar de herramienta o idioma o al recargar. Los archivos UTF-8 soltados explícitamente se leen localmente; el BOM se conserva y se rechaza. Sin solicitudes, registros, URL ni almacenamiento persistente de entradas o resultados. Copiar y descargar requieren acciones explícitas."
    ]
  },
  "http-accept": {
    "introduction": "Compara rangos Accept registrados con Content-Types ofrecidos: pesos q exactos, precedencia de comodines y exclusiones, sin realizar solicitudes.",
    "steps": [
      "Introduce el valor de Accept y un Content-Type ofrecido por línea. Un campo presente vacío difiere de un campo ausente.",
      "La especificidad determina q antes de ordenar las ofertas. Un q=0 exacto anula un comodín positivo; la ausencia de q equivale a 1. Los pesos usan milésimas exactas.",
      "Compara los rangos predominantes y los valores q exactos; luego copia o descarga explícitamente el informe JSON completo si es necesario."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json queda primero con q=1. text/html queda excluido por su q=0 específico a pesar de text/*;q=0.5.",
    "limitations": [
      "Modelo literal de parámetros ASCII: los nombres/tipo/subtipo y los valores de charset ignoran mayúsculas y minúsculas; otros valores coinciden exactamente tras quitar las comillas. Sin parámetros predeterminados, semántica de registro, alias de sufijo/charset ni negociación de idioma o codificación. Solo se admiten los comodines */* y type/*. Valores q conflictivos de igual especificidad borran el informe por ambigüedad.",
      "Las ofertas positivas se ordenan por q, y el orden ofrecido desempata en esta vista previa. Esto no garantiza la selección de un servidor.",
      "La ausencia de coincidencias no garantiza HTTP 406: un servidor puede ignorar Accept. No se contacta ni se prueba ningún servidor.",
      "Cada entrada sin procesar: 8 KiB UTF-8. Como máximo 32 rangos / 64 ranuras de coma, 32 ofertas / 64 ranuras de línea LF o CRLF, 16 parámetros únicos / 32 ranuras de punto y coma por entrada. Las ranuras vacías cuentan. Por encima de 2,048 caracteres combinados: retraso de 800ms, aplicación manual o cancelar espera. Sin resultados parciales.",
      "La entrada y los informes permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Solo copiar o descargar explícitamente exporta el JSON. Ninguna entrada pasa a solicitudes, URLs, almacenamiento ni registros."
    ]
  },
  "http-link": {
    "introduction": "Inspecciona localmente destinos de paginación registrados, relaciones y parámetros Link ordenados, sin obtener URLs.",
    "steps": [
      "Pega un valor de campo combinado sin Link: ni saltos de línea. Une múltiples valores con comas. Las ediciones pequeñas se aplican de inmediato.",
      "Lee el destino sin resolver, el primer rel y cada parámetro. Copia o descarga el JSON explícitamente si es necesario."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Tres destinos registrados: página siguiente, última página y un enlace preload/stylesheet. La coma entre comillas permanece en el título; los destinos relativos permanecen sin cambios.",
    "limitations": [
      "Solo inspección estructural. Los destinos y anchor permanecen sin resolver; no se comprueba la validez de URI, entradas de registro, decodificación de title* ni semántica de atributos. No se sigue ningún enlace.",
      "UTF-8 sin procesar: 8 KiB; 32 enlaces; 64 ranuras de coma incluidas las vacías; 32 parámetros por enlace. Más de 2,048 caracteres: retraso de 800ms o aplicación manual, con cancelación pendiente. Sin informes parciales.",
      "La entrada y los resultados permanecen en memoria. Navegar, cambiar de idioma y recargar los borran. Solo copiar o descargar explícitamente exporta los resultados."
    ]
  },
  "chrome-trace": {
    "introduction": "Cada tarea confirmada incluye su posición de evento, identificadores de proceso e hilo, marca de tiempo de la traza y duración transcurrida.",
    "steps": [
      "Guarda una grabación desde el panel Performance de Chrome DevTools y abre aquí su archivo .json o .json.gz. El análisis se ejecuta en esta pestaña.",
      "Elige Aplicar para ejecutar de inmediato, o mantén activada la aplicación automática. Revisa la duración y cualquier registro incierto."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "Se contabiliza la tarea del renderizador de 50,001 µs. Se excluyen la tarea de exactamente 50,000 µs y la tarea del hilo del navegador.",
    "limitations": [
      "Hasta 8 MiB de JSON, 4 MiB de entrada gzip, 8 MiB tras la descompresión, 50,000 eventos, 250,000 valores JSON y 10 segundos de procesamiento.",
      "Usa metadatos de nombre de hilo del renderizador y eventos RunTask completos. La temporización usa microsegundos enteros exactos. Rastrea juntos todos los renderizadores identificados, incluidos los de marcos o páginas separados."
    ]
  },
  "json-patch": {
    "introduction": "JSON Patch apunta a valores individuales mediante JSON Pointer. Cada operación ve el documento dejado por la anterior, lo que te permite verificar índices de arreglos y precondiciones antes de aplicar un parche en otro lugar.",
    "steps": [
      "Pega un documento JSON base y un arreglo de operaciones de parche. Las ediciones ligeras se aplican de inmediato. Las entradas más largas o complejas esperan 800 ms o pueden aplicarse manualmente.",
      "La eliminación de la raíz se rechaza porque deja sin documento JSON. Las entradas y los resultados permanecen en esta pestaña del navegador. Copiar y descargar están disponibles solo después de que todas las operaciones tengan éxito."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Admite add, remove, replace, move, copy y test. Las rutas usan JSON Pointer. \"\" apunta a la raíz y \"/\" apunta a un miembro con clave vacía.",
      "Se rechazan las claves duplicadas y los números que pierden precisión.",
      "Cada entrada acepta hasta 16 KiB UTF-8 y 2,000 valores JSON. Máximo 128 operaciones, profundidad 32, 4,000 valores de resultado y 128 KiB de JSON compacto en cada paso."
    ]
  },
  "json-merge-patch": {
    "introduction": "Previsualiza la fusión de objetos RFC 7396, la eliminación de miembros null y el reemplazo completo de arreglos usando un documento destino y un parche, sin enviar solicitudes.",
    "steps": [
      "Introduce un documento JSON de destino y un documento JSON Merge Patch en sus campos etiquetados. Las ediciones pequeñas se aplican de inmediato; las ediciones más grandes usan controles diferidos o manuales.",
      "Revisa el documento fusionado, especialmente las claves eliminadas y los arreglos reemplazados. Copia o descarga el JSON resultante explícitamente cuando sea necesario."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title pasa a ser Published; owner.name y archived permanecen; owner.contact se elimina; tags pasa a ser únicamente [new].",
    "limitations": [
      "Un miembro de objeto con valor null elimina su clave; una clave no mencionada permanece. Los arreglos se reemplazan en su totalidad, incluidos los elementos null. Un parche null de nivel superior produce null. Los parches de objeto aplicados a valores que no son objetos parten de un objeto vacío.",
      "Solo vista previa local de valores RFC 7396. No aplica operaciones JSON Patch RFC 6902, no envía HTTP PATCH, no modifica archivos, no valida un esquema ni predice el comportamiento de un servidor.",
      "Se rechazan las claves duplicadas y los números que pierden dígitos decimales. No se admiten enteros inseguros, desbordamiento ni subdesbordamiento. El formato, el orden de las claves de objeto, la notación numérica y la representación del cero negativo pueden cambiar.",
      "Cada entrada UTF-8 sin procesar: 16 KiB, 2,000 valores JSON, profundidad 32 (raíz 0). Resultado: 4,000 valores, profundidad 32, 128 KiB de JSON formateado. Entrada combinada superior a 2,048 caracteres: retraso de 800ms o aplicación manual con cancelación. Cualquier error borra todo el resultado; nada se trunca.",
      "Las entradas y el resultado permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Solo copiar o descargar explícitamente exporta el documento fusionado. Ninguna entrada pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "content-range": {
    "introduction": "Inspecciona un encabezado Content-Range de bytes registrado con conteos exactos de intervalo, total, prefijo y sufijo, sin contactar a un servidor.",
    "steps": [
      "Pega un valor de campo o una línea Content-Range:. Este cálculo acotado se actualiza de inmediato, incluso con la aplicación automática diferida desactivada.",
      "Usa Copiar o Descargar explícitamente para el informe JSON completo. Los conteos de prefijo/sufijo y la cobertura total son descripciones aritméticas, no evidencia de que se hayan recibido los bytes."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "El ejemplo sintético comienza en 9007199254740993, por encima de Number.MAX_SAFE_INTEGER. Su intervalo inclusivo y su sufijo final son exactamente de 1000 bytes cada uno; ningún entero se redondea.",
    "limitations": [
      "Solo sintaxis y aritmética de campo de bytes registrado. Los desplazamientos empiezan en 0 e incluyen ambos extremos. Los conteos corresponden a la representación seleccionada (bytes codificados cuando aplica codificación de contenido), no al progreso de descarga ni al entramado de transmisión. No se realiza validación de estado, coincidencia de solicitud, Content-Length, cuerpo, multipart, descompresión ni reanudación segura.",
      "Para la forma bytes */length, solo está disponible la longitud completa declarada. No hay ningún intervalo presente; esto no implica un cuerpo de respuesta de cero bytes ni valida la solicitud original.",
      "Entrada sin procesar: 256 bytes UTF-8. Cada parte decimal: de 1 a 40 dígitos ASCII, incluidos ceros a la izquierda; los conteos derivados pueden tener 41 dígitos. Solo bytes first-last/length, bytes first-last/* y bytes */length. Se acepta un espacio ASCII después de bytes; espacios o tabulaciones ASCII externos y un prefijo opcional Content-Range:. No se admiten líneas plegadas, campos adicionales, unidades alternativas ni resultados parciales. Los enteros se exportan como cadenas decimales exactas; null significa desconocido o no aplicable.",
      "Las entradas y los informes permanecen en memoria y se borran al navegar entre herramientas o idiomas, o al recargar. Los archivos UTF-8 soltados explícitamente se leen de forma local; un BOM se conserva y es rechazado por la gramática ASCII. No hay solicitudes, registros, URL ni almacenamiento persistente para entradas o resultados. Copiar y Descargar son explícitos."
    ]
  },
  "http-vary": {
    "introduction": "Compara dos solicitudes registradas usando el campo Vary de la respuesta almacenada para comprobar si los encabezados indicados coinciden.",
    "steps": [
      "Pega Vary de la respuesta almacenada y los encabezados de la solicitud original y de la posterior.",
      "Pega un valor separado por comas, una o más líneas Vary:, o déjalo en blanco si está ausente. Hasta 2 KiB y 64 posiciones de coma.",
      "Pega un par Nombre: valor por línea. Dejar en blanco representa una solicitud sin encabezados. Hasta 8 KiB y 64 líneas."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language coincide tras la normalización. Accept-Encoding difiere, X-Region está ausente en ambas solicitudes y X-View es incierto.",
    "limitations": [
      "La comparación cubre la condición Vary. La reutilización en caché también depende del URI, el método, la vigencia y la validación.",
      "Los valores se comparan en esta pestaña y se borran al navegar o recargar. El resultado muestra nombres de campo, conteos de líneas y motivos sin exponer valores."
    ]
  },
  "css-grid-placement": {
    "introduction": "Introduce el número de pistas explícitas y los valores de grid-row y grid-column para un elemento.",
    "steps": [
      "Usa entre 1 y 12 pistas explícitas por eje. Introduce ubicaciones numéricas como 2, -2 / 4 o -6 / span 3.",
      "El área sombreada es el elemento. El contorno discontinuo delimita la cuadrícula explícita. Las etiquetas muestran los números de línea positivos y negativos cuando ambos aplican."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "El elemento abarca tres filas y cuatro columnas. Aparecen dos filas implícitas antes de las filas explícitas y dos columnas implícitas después de las columnas explícitas.",
    "limitations": [
      "El diagrama usa pistas iguales, escritura horizontal y dirección de izquierda a derecha. Cubre un elemento en flujo con una línea definida en cada eje. Las líneas con nombre, la ubicación automática y el tamaño de pistas CSS quedan fuera de esta vista previa.",
      "Cada campo acepta hasta 48 caracteres. La vista previa admite hasta 24 pistas en total por eje y usa números enteros exactos."
    ]
  },
  "svg-viewbox": {
    "introduction": "Introduce las dimensiones de viewBox y del viewport, y prueba distintas alineaciones y modos de ajuste.",
    "steps": [
      "Usa un punto decimal ASCII y hasta seis decimales. Cada campo acepta hasta 24 caracteres. Las dimensiones deben ser positivas.",
      "meet ajusta toda la caja. slice rellena el viewport y puede recortar la caja. none estira cada eje de forma independiente."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Con xMidYMid meet, un viewBox de 100 × 100 en un viewport de 240 × 120 tiene una escala de 1.2 y una traslación en X de 60.",
    "limitations": [
      "En SVG matrix(a b c d e f), a y d son las escalas en X e Y, y e y f son las traslaciones en X e Y. Los valores usan aritmética binaria de punto flotante. Los decimales mostrados conservan los valores calculados y pueden incluir pequeños errores de redondeo.",
      "Las regiones muy delgadas pueden ser demasiado pequeñas para verse con este tamaño de vista previa.",
      "Los cálculos permanecen en esta pestaña. La vista previa dibuja un rectángulo sintético a partir de los números."
    ]
  },
  "css-selector": {
    "introduction": "Pega un fragmento HTML y un selector CSS. La herramienta analiza el fragmento en datos y enumera los elementos coincidentes en orden de árbol.",
    "steps": [
      "Empieza con .price para ver todos los precios. Usa un selector de atributo o :has() para limitar la coincidencia a una tarjeta específica.",
      "Usa la ruta numerada para localizar una coincidencia. Los números empiezan en 1 y cuentan todos los elementos hermanos en cada nivel. Copiar exporta el conteo y las filas visibles como JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "El ejemplo coincide únicamente con el precio del té verde ($12). Elimina el artículo del té verde y ejecuta el mismo selector para obtener cero coincidencias, manteniendo presente la taza de cerámica.",
    "limitations": [
      "Usa selectores de etiqueta, ID, clase, atributo, relación o estructurales como :has() y :first-child. Esta comprobación estática usa el árbol analizado. El diseño, el estado interactivo, los pseudoelementos, los espacios de nombres y el contenido de plantillas anidadas quedan fuera de su alcance. La coincidencia y la aceptación de sintaxis del navegador pueden diferir de esta comprobación estática.",
      "El HTML permanece en esta pestaña. Los scripts y controladores de eventos permanecen inactivos y los recursos del fragmento nunca se descargan."
    ]
  },
  "svg-path": {
    "introduction": "Los puntos finales relativos se resuelven en coordenadas absolutas y cada comando implícito obtiene su propia fila.",
    "steps": [
      "Pega el contenido del atributo d de un path o carga el ejemplo.",
      "Comprueba el contorno y los límites, y luego sigue los puntos finales absolutos en el orden de los comandos."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "El ejemplo dibuja un contorno cerrado con curvas cuadráticas y un arco. Su comando de cierre regresa a (15, 80).",
    "limitations": [
      "Hasta 8192 unidades de código UTF-16 y 256 grupos de comandos. Los valores y las coordenadas resueltas deben mantenerse dentro de ±1 000 000. Todo número de entrada distinto de cero debe tener una magnitud de al menos 0.000001.",
      "Los puntos finales usan aritmética de punto flotante. Los límites usan la geometría SVG del navegador en unidades de usuario y excluyen el trazo. Los valores mostrados se redondean a nueve dígitos significativos.",
      "La entrada permanece en esta pestaña. Pega solo los datos de la ruta, sin ningún marcado SVG."
    ]
  },
  "css-font-weight": {
    "introduction": "Introduce el grosor calculado y los grosores disponibles para una familia tras hacer coincidir ancho y estilo.",
    "steps": [
      "Introduce normal (400), bold (700) o un decimal de 1 a 1000 con hasta tres dígitos fraccionarios. Usa un punto decimal ASCII. Límite: 32 bytes UTF-8.",
      "Una variante por línea. Introduce un grosor o dos extremos inclusivos separados por un espacio o tabulación. Los extremos aceptan normal y bold, y el orden inverso se normaliza. Límite: 64 líneas y 2048 bytes UTF-8."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 gana en la línea 2 porque la búsqueda desde 450 sube primero hasta 500, aunque 449 esté numéricamente más cerca.",
    "limitations": [
      "El resultado cubre únicamente la coincidencia de grosor. La carga de fuentes, la cobertura de glifos, la síntesis y otros pasos de coincidencia del navegador pueden afectar lo que se renderiza.",
      "Las entradas y resultados permanecen en esta pestaña. Salir de la herramienta o recargarla los borra."
    ]
  },
  "pg-text-array": {
    "introduction": "Convierte valores text[] de PostgreSQL y arrays JSON de forma local, conservando nulos, cadenas vacías, comillas y barras invertidas.",
    "steps": [
      "Selecciona el formato de entrada. Hasta 2048 caracteres se actualizan de inmediato; las entradas más grandes usan aplicación automática de 800 ms o aplicación manual. Cambiar de modo borra la entrada.",
      "Usa Copiar o Descargar explícitamente para cualquiera de las salidas completas. Los valores con aspecto numérico se mantienen como cadenas. El uso de comillas y los espacios se normalizan; no se conserva la escritura original. La entrada de PostgreSQL que contiene CR/CRLF usa una vista previa de solo lectura; reemplaza el texto o importa un archivo nuevo para editar. Cancelar detiene el trabajo pendiente; el cálculo síncrono acotado no puede interrumpirse una vez iniciado."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Siete elementos incluyen un valor null, el literal NULL, una cadena vacía, una coma incrustada, una comilla, una barra invertida y texto en japonés. JSON conserva las cadenas sin conversión numérica; el texto canónico del array encierra entre comillas cada cadena.",
    "limitations": [
      "Solo valores text[] vacíos o unidimensionales delimitados por comas, asumiendo array_nulls=on. Sin conexión a base de datos ni inferencia de tipos. No se admiten prefijos de dimensión, arrays anidados, otros tipos de elementos, envoltorios de cadenas SQL, conversiones de tipo ni expresiones ARRAY. La salida es texto de parámetro de array, no un literal de cadena con escape SQL.",
      "NULL sin comillas ni escape equivale a null, sin distinguir mayúsculas y minúsculas; NULL con comillas o escape es una cadena. La barra invertida escapa literalmente el siguiente carácter, por lo que \\n significa n. Los espacios ASCII en los bordes sin comillas se ignoran; los espacios con comillas o escape se conservan. JSON solo acepta cadenas y null. La codificación encierra entre comillas cada cadena.",
      "Un array de PostgreSQL vacío tiene cero dimensiones. Se asigna a un array JSON vacío, no a un array null.",
      "Entrada UTF-8 sin procesar: 8 KiB; 256 elementos; 32 KiB por salida completa. Se rechazan NUL y los sustitutos UTF-16 sin pareja. La tabla previsualiza 32 elementos; las conversiones nunca se truncan ni se aceptan parcialmente. 1 KiB = 1024 bytes.",
      "La entrada y los resultados permanecen en memoria y se borran al cambiar de modo, herramienta o idioma, o al recargar. Los archivos UTF-8 seleccionados o arrastrados se leen de forma local; su BOM se conserva y se rechaza fuera de un valor. Las entradas y resultados no se envían, registran, incluyen en URL ni persisten."
    ]
  },
  "dns-txt": {
    "introduction": "Divide texto UTF-8 en fragmentos DNS TXT de 255 octetos o restaura texto unido a partir de RDATA entrecomillado sin realizar una consulta DNS.",
    "steps": [
      "Elige dividir o restaurar, y luego introduce texto o RDATA TXT entrecomillado. Hasta 2048 caracteres se aplican de inmediato; las entradas más grandes usan aplicación automática de 800 ms o Aplicar manualmente.",
      "Usa Copiar o Descargar explícitamente para cualquiera de las salidas completas. Los límites de fragmentos se conservan al restaurar. El cálculo síncrono acotado no puede interrumpirse una vez iniciado."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "El ejemplo tiene 257 bytes de datos en fragmentos de 255 y 2 bytes. RDATA es de 259 bytes con dos octetos de longitud. El carácter UTF-8 final abarca ambos fragmentos y se restaura exactamente.",
    "limitations": [
      "Solo un RDATA TXT; sin propietario, TTL, clase, palabra clave TXT, comentarios ni consultas DNS. La unión no añade espacios. Esto no valida SPF/DKIM ni semántica arbitraria de aplicaciones TXT; los formularios de proveedores pueden esperar un entrecomillado diferente.",
      "Restaura cadenas ASCII entrecomilladas separadas por espacios o tabulaciones. Los fragmentos multilínea requieren un par exterior de paréntesis. Usa \\DDD (tres dígitos decimales, 000–255) para octetos; \\n significa n. Une primero los bytes y luego decodifica en UTF-8 estricto, conservando el BOM.",
      "Límites de la herramienta: texto 8 KiB UTF-8; RDATA sin procesar 64 KiB; 64 fragmentos; 255 octetos de datos por fragmento; datos unidos 8 KiB. 1 KiB = 1024 bytes. Se rechaza TXT binario no UTF-8. Sin truncamiento ni resultado parcial. El tamaño en bytes de RDATA excluye encabezados RR y paquetes DNS.",
      "La entrada y los resultados permanecen en memoria y se borran al navegar entre herramientas o idiomas, o al recargar. Los archivos UTF-8 soltados explícitamente se leen de forma local. No se envía, guarda en URL ni persiste ninguna entrada ni resultado; la exportación es explícita."
    ]
  },
  "pg-identifier": {
    "introduction": "Compara nombres de un plan de migración para tablas, índices o restricciones. Una diferencia cerca del final de un nombre largo puede desaparecer cuando PostgreSQL lo recorta.",
    "steps": [
      "Introduce un nombre por línea. Los resultados se actualizan mientras escribes.",
      "Introduce los nombres ya decodificados. Las comillas, puntos y espacios se toman literalmente. Unicode se mantiene tal como se introduce.",
      "Empieza con una letra ASCII o un guion bajo. Continúa con letras ASCII, dígitos, guiones bajos o signos de dólar. A–Z pasa a a–z. Esta comparación no comprueba palabras clave SQL."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "En modo de conservación, los dos nombres largos se recortan antes del último carácter multibyte y comparten una misma vista previa. Los nombres Orders y orders coinciden solo en modo de plegado ASCII.",
    "limitations": [
      "Usa el límite estándar de 63 bytes para servidores UTF-8. Las vistas previas coincidentes señalan una posible colisión de nombres dentro del mismo espacio de nombres. La herramienta no comprueba la sintaxis SQL ni los objetos de base de datos.",
      "Hasta 8192 bytes UTF-8, 64 líneas y 512 bytes por nombre. Se admiten LF y CRLF. Las líneas vacías se ignoran.",
      "Los nombres se muestran entre comillas para que los espacios en los bordes sean visibles. Los caracteres de control y de formato se muestran como secuencias de escape.",
      "Los nombres y resultados permanecen en la memoria del navegador. Navegar fuera o recargar los borra."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Los resultados se procesan en esta pestaña. La herramienta no se conecta a servidores, no llama herramientas, no obtiene referencias ni iconos ni almacena registros.",
    "steps": [
      "Pega un resultado de tools/list en Registro A. Pega un segundo resultado en Registro B para comparar.",
      "Comprueba cada registro en busca de un marcador de paginación antes de interpretar la comparación."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Este registro contiene dos herramientas. find_planet requiere explícitamente query, y el cursor de paginación indica que pueden seguir más resultados.",
    "limitations": [
      "La comparación usa nombres exactos sensibles a mayúsculas y minúsculas y solo entradas explícitas de nivel superior en inputSchema.required. Otras reglas de esquema y compatibilidad quedan fuera de su alcance.",
      "Una captura puede ser parcial o depender de la autorización. La paginación también puede afectar qué nombres aparecen. Un nombre ausente de un registro no se observa en ese registro.",
      "Cada registro admite hasta 16 KiB en UTF-8, 64 herramientas, 64 nombres requeridos por herramienta, profundidad JSON de 32 y 4096 valores."
    ]
  },
  "pg-bind": {
    "introduction": "Encuentra parámetros posicionales faltantes, sin usar y repetidos en una consulta de PostgreSQL.",
    "steps": [
      "Pega una sentencia de PostgreSQL que contenga referencias posicionales como $1.",
      "Introduce el número de argumentos pasados al controlador (0–128). Los argumentos de tipo array cuentan como un espacio cada uno."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Con 4 argumentos, $3 aparece dos veces, $5 falta y $2 y $4 no se usan.",
    "limitations": [
      "Análisis léxico solo para $n de PostgreSQL, con standard_conforming_strings habilitado. Los comentarios y las comillas se omiten. La sintaxis SQL, los tipos, los parámetros con nombre y los enlaces ? quedan fuera del alcance.",
      "Límites: 8192 bytes UTF-8, posiciones 1–128, 256 referencias.",
      "El SQL permanece en esta pestaña. En el informe solo se usan los conteos de argumentos y los números de referencia."
    ]
  },
  "lsp-position": {
    "introduction": "Un servidor de lenguaje y un editor pueden contar el mismo emoji como cuatro bytes UTF-8, dos unidades UTF-16 o una unidad UTF-32.",
    "steps": [
      "Pega el documento tal como lo ve el editor. Introduce la línea y el carácter de un diagnóstico LSP.",
      "Tanto la línea como el carácter comienzan en 0. Selecciona la codificación de posición utilizada por el servidor de lenguaje. La predeterminada es UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "En la línea 1, el desplazamiento 3 en UTF-16 está justo antes de 界. Su desplazamiento en UTF-8 es 5 y su desplazamiento en UTF-32 es 2.",
    "limitations": [
      "Hasta 16 KiB de UTF-8. Importa un archivo para conservar los saltos de línea originales y el BOM.",
      "Los desplazamientos cuentan unidades de código. Las tabulaciones y las marcas combinadas no siguen el ancho en pantalla. Si hay un BOM inicial, se cuenta.",
      "La conversión se ejecuta en esta pestaña sin contactar con un servidor de lenguaje ni guardar tu texto."
    ]
  },
  "git-mailmap": {
    "introduction": "Previsualiza los alias de autores antes de combinar estadísticas de colaboradores. Prueba direcciones compartidas con varios nombres.",
    "steps": [
      "Pega o abre un archivo .mailmap. Una coincidencia de nombre y correo electrónico tiene prioridad sobre una coincidencia solo por correo electrónico.",
      "Introduce un autor por línea, por ejemplo la salida de git log --format='%an <%ae>'.",
      "Compara los autores originales y los resultantes. Copiar incluye todos los resultados en el orden de entrada."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "La regla 2 asigna R. ITO a Ren Ito. La regla 1 asigna M. Chen a Mira Chen. Alex permanece sin cambios.",
    "limitations": [
      "Solo se aplican las reglas proporcionadas. El procesamiento permanece en esta pestaña y deja intacto el historial de Git.",
      "Cada entrada acepta hasta 16 KiB de UTF-8 y 100 entradas. Cada línea puede contener hasta 512 bytes.",
      "Usa las cuatro formas documentadas de Git e ignora las mayúsculas y minúsculas ASCII. Usa LF o CRLF sin BOM. Comienza las líneas de comentario con # en la columna 1. Las líneas no admitidas detienen la vista previa."
    ]
  },
  "webvtt": {
    "introduction": "Cada cue establece el tiempo en que aparece y desaparece un subtítulo. Dos hablantes pueden tener cues activos al mismo tiempo.",
    "steps": [
      "Pega el texto comenzando con WEBVTT o importa un archivo .vtt local. Separa los cues con líneas en blanco.",
      "Corrige el primer error en la línea indicada. Los tiempos de inicio pueden ser iguales y cada fin debe ser posterior a su inicio."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "Las líneas 3 y 6 se superponen durante 500 ms. La línea 9 comienza exactamente cuando termina el segundo cue, por lo que no se superponen.",
    "limitations": [
      "Comprueba únicamente la sincronización de los subtítulos. El texto del cue, los ajustes y las reglas de capítulos quedan fuera del alcance de esta comprobación.",
      "Esta pestaña comprueba los tiempos en memoria sin enviar datos ni renderizar el marcado de subtítulos.",
      "UTF-8 de hasta 32 KiB y 200 cues. Usa mm:ss.sss o hh:mm:ss.sss con 2 a 6 dígitos para las horas."
    ]
  },
  "pg-sequence": {
    "introduction": "El informe muestra qué secuencias se detienen en su límite configurado y cuáles se reinician en el límite opuesto.",
    "steps": [
      "Ejecuta la consulta de exportación en tu cliente PostgreSQL. Ajusta el filtro de esquema según sea necesario y pega solo el CSV, incluido el encabezado.",
      "Primero aparecen los que tienen menos valores antes del límite. Las secuencias con margen desconocido aparecen al final."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "La secuencia ascendente puede asignar dos valores más antes de detenerse. La secuencia descendente vuelve a 10 en su siguiente asignación. Un last_value en blanco deja el margen desconocido.",
    "limitations": [
      "Los conteos comienzan después del last_value registrado. Puede estar adelantado respecto a los valores emitidos cuando el almacenamiento en caché está habilitado, y el estado en vivo puede cambiar tras la exportación.",
      "El cálculo usa solo el CSV de esta pestaña y no envía datos. Un last_value no disponible puede reflejar permisos, una secuencia sin usar o una secuencia no registrada en una réplica en espera.",
      "Hasta 16 KiB de UTF-8 y 100 registros de secuencia. Usa enteros decimales con signo de 64 bits y t o f para cycle. Mantén el encabezado en el orden mostrado."
    ]
  },
  "pg-lsn": {
    "introduction": "Compara posiciones WAL registradas con distancias exactas en bytes con signo y desplazamientos de segmento, sin conectarte a PostgreSQL.",
    "steps": [
      "Introduce dos LSN del mismo clúster e historial WAL. Todas las ediciones se aplican de inmediato; B menos A determina el signo.",
      "Copia o descarga explícitamente el informe JSON completo y exacto. Se incluyen ambas posiciones y el tamaño seleccionado."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000: B − A es 33,554,432 bytes (32 MiB). Con segmentos de 16 MiB, A corresponde al segmento 255 y B al 257, ambos con desplazamiento 0.",
    "limitations": [
      "Solo comparación aritmética. Confirma tú mismo que pertenecen al mismo clúster e historial WAL: los LSN no contienen línea temporal (timeline). La distancia está en bytes WAL, no en retardo temporal, cambios de filas ni estado de replicación.",
      "Los números de segmento son floor(posición en bytes / tamaño seleccionado). En un límite exacto, el siguiente segmento tiene desplazamiento 0. Esto no sigue la convención del archivo anterior de pg_walfile_name; no se infiere ningún nombre de archivo ni recuento de archivos retenidos.",
      "0/0 es el centinela de puntero de registro inválido de PostgreSQL. Su valor aritmético es cero; no identifica un registro WAL real.",
      "Cada entrada sin procesar: 64 bytes UTF-8; 1–8 dígitos hexadecimales a cada lado de /. Solo espacios o tabulaciones ASCII externos. Tamaño de segmento: potencias de dos de 1 a 1024 MiB; predeterminado 16. 1 MiB = 1,048,576 bytes. Posiciones exactas sin signo de 64 bits; los valores en bytes se exportan como cadenas JSON.",
      "Las entradas y los resultados permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. No se contacta a ninguna base de datos ni recurso remoto. Los archivos UTF-8 arrastrados explícitamente a una entrada se leen localmente. La exportación ocurre solo bajo petición."
    ]
  },
  "forwarded": {
    "introduction": "Lee en orden los elementos Forwarded registrados, los parámetros for/by/host/proto y las extensiones opacas, sin contactar a ningún host.",
    "steps": [
      "Pega un valor de campo sin el nombre del encabezado. Pon entre comillas los valores que contengan dos puntos o corchetes. Las ediciones pequeñas se aplican de inmediato.",
      "Compara los parámetros registrados de cada elemento; copia o descarga el JSON completo solo cuando sea necesario."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Dos elementos registrados: el primero incluye for, proto y host; el segundo contiene un valor IPv6/puerto entre comillas, by y un campo opaco note. No se implica confianza ni validación de direcciones.",
    "limitations": [
      "Solo estructura ASCII registrada. Cada valor es opaco: no se comprueba la validez ni autenticidad de nodo/dirección/host/esquema. Esto no identifica al cliente real, proxies de confianza, enrutamiento ni TLS. Los encabezados X-Forwarded-* quedan fuera del alcance.",
      "Las posiciones siguen el orden original de las comas; los huecos marcan elementos vacíos. No se infieren parámetros faltantes. Esto no es un recuento de saltos reales de red.",
      "UTF-8 sin procesar ≤8 KiB; 32 elementos no vacíos / 64 posiciones de coma; 16 parámetros únicos / 32 posiciones de punto y coma por elemento, incluidas las posiciones vacías. Por encima de 2,048 caracteres: retraso de 800ms o aplicación manual, con cancelación pendiente. El análisis síncrono acotado no se puede detener a mitad de llamada. Los errores borran todo el informe.",
      "Las entradas y los informes permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. El JSON puede contener direcciones registradas y valores opacos; solo copiar o descargar explícitamente lo exporta. La entrada nunca pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "hsts": {
    "introduction": "Inspecciona un valor Strict-Transport-Security registrado: duración exacta, indicador de subdominios, duplicados y extensiones opacas, sin realizar solicitudes.",
    "steps": [
      "Pega un valor de campo sin el nombre del encabezado. Las ediciones pequeñas se aplican de inmediato; las ediciones más largas usan controles diferidos o manuales.",
      "Compara los segundos exactos, la operación declarada y las directivas ordenadas. Copia o descarga el JSON completo solo cuando sea necesario."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31,536,000 segundos = 365 días exactos; includeSubDomains declarado; marcador preload presente, sin afirmar pertenencia a ninguna lista.",
    "limitations": [
      "Solo sintaxis registrada, un subconjunto ASCII de RFC 6797. La política efectiva requiere recepción segura y depende del estado y límites del navegador, ancestros y estado preload. Sin comprobación de host, certificado, seguridad en vivo ni conformidad del navegador.",
      "max-age=0 elimina únicamente la política dinámica de este host emisor, incluido su indicador de subdominios. No elimina políticas independientes de subdominios, cobertura de ancestros ni estado preload.",
      "preload es una extensión, no una prueba de pertenencia a la lista ni de preparación. Una directiva preload con valor permanece opaca y no se contabiliza como este marcador. No se realiza ningún envío ni consulta de listas.",
      "Entrada UTF-8 sin procesar: 4 KiB; 32 directivas únicas; 64 ranuras de punto y coma incluidas las vacías; max-age de hasta 40 dígitos. Por encima de 2,048 caracteres: retraso de 800ms o aplicación manual, con cancelación. La entrada no admitida o inválida borra todo el informe.",
      "La entrada y el informe permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Solo copiar o descargar explícitamente exporta el JSON, incluidos los valores opacos. Ninguna entrada pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "trace-context": {
    "introduction": "Inspecciona IDs traceparent registrados, el bit sampled y entradas de proveedor tracestate ordenadas sin enviar solicitudes.",
    "steps": [
      "Pega solo los valores, sin nombres de encabezado. Las ediciones acotadas se aplican de inmediato; tracestate es opcional.",
      "Compara los IDs exactos, los bits de indicador y el orden de las entradas. Copia o descarga el informe JSON completo solo cuando sea necesario."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Versión 00, bit sampled activado, dos entradas opacas ordenadas: rojo y luego congo. Los IDs conservan los ceros a la izquierda.",
    "limitations": [
      "Solo sintaxis registrada, W3C Trace Context Level 1 versión 00. Sin consulta de trazas, telemetría, generación de IDs ni propagación. El bit sampled es una recomendación del llamador, no una prueba de que se haya recopilado una traza. Los valores de proveedor son opacos.",
      "Se requieren IDs hexadecimales en minúsculas distintos de cero y la longitud exacta de la versión 00. No se admiten versiones futuras. Las claves simples comienzan con una letra minúscula; las claves de inquilino usan tenant@system. Los espacios y tabulaciones circundantes se ignoran; los espacios después del signo igual pertenecen al valor. No se permiten signos igual, comas ni tabulaciones internas en los valores. Se permiten miembros vacíos; se rechazan claves duplicadas.",
      "Límites UTF-8 sin procesar: traceparent 128 bytes; tracestate 512 bytes (límite de aplicación), 32 ranuras de coma incluidas las vacías; claves/valores de hasta 256 caracteres ASCII. Procesamiento inmediato; cualquier fallo borra todo el informe.",
      "Las entradas y los informes permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Solo copiar o descargar explícitamente exporta el JSON, incluidos los valores de proveedor. Ninguna entrada pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "image-reference": {
    "introduction": "Divide una referencia de imagen Docker con nombre en registro, repositorio, etiqueta y digest, con valores predeterminados explícitos y precedencia del digest.",
    "steps": [
      "Pega una referencia de imagen con nombre. Las ediciones dentro del límite de 1 KiB se aplican de inmediato.",
      "Compara la referencia conservada y la selección de extracción, inspecciona los valores predeterminados aplicados y luego copia o descarga explícitamente el JSON si es necesario."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app; stable se conserva, mientras que el digest SHA-256 proporcionado determina la selección. No se aplican valores predeterminados.",
    "limitations": [
      "Solo inspección sintáctica. Sin consulta de registro, verificación de contenido, plataforma, firma ni seguridad. El texto del puerto se conserva sin comprobar su rango numérico ni accesibilidad.",
      "Admite referencias Docker con nombre y digests hexadecimales sha256/sha512 en minúsculas. No se admiten otros algoritmos, IDs/digests sin procesar, URLs ni comandos. Las rutas de repositorio van en minúsculas; las etiquetas y la grafía del registro se conservan. IPv6 entre corchetes debe tener grupos válidos; no se admiten zonas ni colas IPv4 con puntos.",
      "UTF-8 de 1 KiB antes de recortar espacios o tabulaciones ASCII externos; ruta de repositorio normalizada de 255 caracteres (excluyendo el registro), etiqueta de 128. Procesamiento inmediato; los fallos borran todo el informe.",
      "Las entradas y los informes permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Solo acciones explícitas copian o descargan el JSON. Ninguna entrada pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "etag": {
    "introduction": "Compara ETags registrados y modela If-Match / If-None-Match sin enviar ninguna solicitud.",
    "steps": [
      "Introduce los valores de los campos, elige el estado de la representación y el método, y luego activa las condiciones que quieras inspeccionar.",
      "Los campos marcados vacíos son listas vacías presentes. Los campos sin marcar están ausentes; los valores conservados no se utilizan.",
      "Lee por separado las comparaciones fuertes/débiles y los resultados de condición. If-Match se evalúa primero; una guarda fallida o no evaluada omite If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "La comparación fuerte If-Match pasa para revision-2. La comparación débil If-None-Match coincide con la misma revisión, lo que da 304 en el modelo GET; cambiar a PUT da 412. Estas etiquetas sintéticas no describen un servidor en vivo.",
    "limitations": [
      "Modelo de etiqueta de entidad de servidor de origen para GET, HEAD, POST, PUT, PATCH y DELETE. Se asume que las comprobaciones normales de solicitud pasan. No se evalúan fechas, If-Range, cachés, negociación ni autorización. Los valores modelados 304/412 no predicen la respuesta de un servidor; Continue no significa HTTP 200.",
      "Los valores activos suman un máximo de 8 KiB UTF-8; 64 etiquetas y 64 miembros vacíos ignorados por condición; 512 bytes UTF-8 por etiqueta. Por encima de 2,048 caracteres: retraso de 800ms o aplicación manual. La comparación acotada es síncrona; Cancelar detiene el trabajo pendiente. Una entrada activa inválida no devuelve ningún informe parcial.",
      "Las entradas y los resultados permanecen en memoria y se borran al navegar o recargar. Copiar o descargar JSON explícitamente incluye los valores de etiqueta activos y omite los inactivos. La entrada no se envía, almacena ni añade a la URL.",
      "Los valores de etiqueta se muestran como cadenas JSON; los octetos no imprimibles U+0080–009F se escapan. Sin decodificación ni normalización: las barras invertidas son literales y las comas entre comillas permanecen dentro de la etiqueta."
    ]
  },
  "retry-after": {
    "introduction": "Inspecciona un retraso de reintento registrado o IMF-fixdate frente a la hora explícita de recepción de la respuesta, con duraciones exactas y objetivos UTC.",
    "steps": [
      "Pega un valor o línea de encabezado Retry-After y la hora de recepción de la respuesta en UTC. Las ediciones pequeñas se aplican de inmediato.",
      "Compara los milisegundos exactos y los segundos redondeados hacia arriba; copia o descarga el informe JSON cuando sea necesario."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "De 00:00:00.250Z a 00:02:00Z: restan 119750 milisegundos; la espera mínima en segundos enteros es de 120 segundos.",
    "limitations": [
      "Solo aritmética registrada. Usa la hora de recepción de la respuesta, no el Date del servidor. No se evalúan desfase de reloj, tiempo de tránsito, política de reintentos, jitter, manejo de estado ni permiso para reintentar. No se inicia ninguna solicitud, temporizador ni reintento.",
      "Admite segundos decimales no negativos y el formato estricto de remitente IMF-fixdate (nombres en inglés, GMT, día de la semana correcto, años 1900–9999). Las fechas HTTP obsoletas y los segundos intercalares no se admiten explícitamente. Referencia: YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1–3 dígitos fraccionarios, años 0001–9999. Sin hora local ni reloj actual implícito.",
      "Campo: 8 KiB UTF-8; retraso: 40 dígitos; referencia: 64 bytes. Solo se permiten espacios o tabulaciones ASCII externos en el campo. Se rechazan campos repetidos/plegados y listas. Más de 2,048 caracteres combinados: aplicación en 800ms o manual con cancelación. Los errores descartan toda la salida.",
      "Las entradas y los resultados permanecen en memoria y se borran al navegar, cambiar de idioma o recargar. Copiar o descargar JSON es explícito. Ninguna entrada pasa a URLs, almacenamiento, registros ni solicitudes."
    ]
  },
  "jwk": {
    "introduction": "Compara claves públicas registradas, metadatos, IDs duplicados y huellas SHA-256 sin obtener ninguna URL JWKS.",
    "steps": [
      "Pega una clave pública JWK o JWKS, o importa un archivo JSON local. Compara los IDs de clave, las comprobaciones de familia y las huellas digitales.",
      "Compara los identificadores SHA-256 completos y los miembros públicos canónicos. Una coincidencia de familia solo comprueba la tabla de algoritmos documentada; no valida la clave ni prueba una firma. La exportación JSON incluye los metadatos admitidos y los miembros públicos."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Ambos IDs sintéticos de rotación se refieren a la misma clave pública de ejemplo RFC 8037, con huella kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. La segunda clave declara RS256, lo cual no coincide con su familia OKP. Este es un vector de prueba público, no una identidad de confianza.",
    "limitations": [
      "Solo inspección estructural. RSA, EC (P-256/384/521) y OKP (Ed25519/Ed448/X25519/X448). Sin validación matemática de claves, decisión de confianza, verificación de certificados o firmas, conversión de formato ni recuperación de URL. Las claves privadas y simétricas rechazan todo el documento.",
      "64 KiB UTF-8 · 32 claves · módulo RSA ≤ 1,024 bytes, exponente ≤ 8 bytes · metadatos ≤ 256 caracteres · 8 operaciones de clave. JSON estricto rechaza miembros duplicados y pérdida de precisión (profundidad 64 / 50,000 nodos). Por encima de 2,048 caracteres: retraso de 800ms o aplicación manual. SHA-256 tiene un plazo límite de 5s. Cancelar descarta los hashes tardíos; el cálculo nativo del digest continúa. Los errores no devuelven ningún informe parcial.",
      "La entrada y los resultados permanecen en memoria y se borran al navegar o recargar. Los metadatos admitidos permanecen visibles; no pegues secretos en kid ni en otros metadatos. Las extensiones, los valores de certificados y las URLs se omiten de los resultados y nunca se obtienen. Copiar o descargar requieren una acción explícita."
    ]
  },
  "idn": {
    "introduction": "Compara etiquetas de dominio Unicode y ASCII normalizadas por el navegador, puntos de código y avisos limitados sobre mezcla de escrituras, sin solicitudes DNS.",
    "steps": [
      "Introduce un dominio o carga el ejemplo. Sin URL, puerto, ruta, espacios en blanco alrededor ni dirección IP. Las ediciones cortas se aplican de inmediato.",
      "Compara cada etiqueta y sus puntos de código. Copia o descarga el JSON solo cuando sea necesario; el informe contiene el dominio enviado."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example se asigna a xn--bcher-kva.example y al dominio normalizado bücher.example. El carácter ü es U+00FC (Latin). Esto no determina seguridad ni registro.",
    "limitations": [
      "Sin veredicto de seguridad: incluso sin avisos, un dominio puede ser engañoso. No se resuelve, abre ni verifica propiedad, disponibilidad, TLS ni reputación.",
      "Usa la asignación de host WHATWG URL / UTS #46 de este navegador, no IDNA2008 estricto ni validación de registro. La aceptación de emojis y los datos Unicode pueden variar según el navegador. Solo etiquetas de nombre de host ASCII LDH tras la asignación; se conserva un punto raíz final.",
      "Inventario de escrituras limitado, no es un detector completo de caracteres confusos ni un análisis de Script_Extensions. Common/Inherited se excluyen de la mezcla; se permiten combinaciones japonesas de Han/Hiragana/Katakana. Otras escrituras quedan explícitamente sin clasificar.",
      "Entrada: 2 KiB UTF-8. Etiquetas ASCII: 63 bytes; dominio: 253 bytes excluyendo un punto raíz final; 127 etiquetas. Con más de 128 caracteres de entrada se usa aplicación manual o con retardo de 800 ms; Cancelar detiene la espera y los errores descartan todo el informe.",
      "La entrada y los resultados permanecen en memoria y se borran al navegar o recargar. La exportación explícita a JSON incluye el dominio enviado. Ningún dominio se enlaza, obtiene, almacena, registra ni coloca en la URL de la página."
    ]
  },
  "http-range": {
    "introduction": "Resuelve posiciones de bytes de Range registradas frente a un tamaño conocido; compara conteos exactos, sufijos, miembros fuera de límites y cobertura única.",
    "steps": [
      "Pega un valor Range o una línea Range: y la longitud en bytes de la representación seleccionada. Las ediciones pequeñas se aplican de inmediato.",
      "Compara los totales de bytes por miembro y la cobertura única, y luego inspecciona cada miembro. Copia o descarga el informe JSON solo cuando sea necesario."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Con longitud 1000: se resuelven 0–99, 900–999 y 950–999; 2000- no se puede satisfacer. Total de miembros: 250 bytes; cobertura única: 200 bytes.",
    "limitations": [
      "Solo aritmética: no predice el estado ni la compatibilidad del servidor. Los servidores pueden ignorar, rechazar o combinar rangos. Usa el tamaño de la representación codificada cuando aplique Content-Encoding; no se obtienen URL ni archivos.",
      "Solo rangos bytes= cerrados, abiertos y de sufijo. Se permite espacio o tabulación ASCII alrededor de los miembros; se rechazan miembros vacíos, campos plegados o repetidos, otras unidades y rangos invertidos. Sin recuperación de errores del destinatario, If-Range, precondiciones ni entramado multiparte.",
      "Los desplazamientos comienzan en cero y son inclusivos. Los valores de Content-Range por miembro mostrados abajo son referencias aritméticas, no una respuesta completa ni un encabezado único sugerido para una respuesta multiparte.",
      "Range: 8 KiB UTF-8 / 32 miembros. Cada número: 40 dígitos decimales. Longitud: 56 bytes sin procesar / 40 dígitos, se permite cero. Con más de 2048 caracteres combinados se usa aplicación manual o con retardo de 800 ms; cancelar detiene la espera. Los errores descartan todo el informe.",
      "Las entradas y los resultados permanecen en memoria y se borran al navegar o recargar. La exportación explícita a JSON incluye tanto los miembros declarados como los desplazamientos calculados. Ninguna entrada pasa a URL, almacenamiento, registros ni solicitudes."
    ]
  },
  "git-patch": {
    "introduction": "Inspecciona archivos de parche Git registrados, fragmentos (hunks), adiciones, eliminaciones y metadatos de renombrado localmente.",
    "steps": [
      "Pega la salida bidireccional de git diff --patch. Selecciona un archivo y expande un hunk para inspeccionar sus líneas numeradas.",
      "Copia o descarga explícitamente el informe JSON completo y acotado; la selección de archivo no filtra la exportación."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 archivos, 1 hunk, 2 líneas añadidas y 1 línea eliminada; el segundo archivo es un renombrado.",
    "limitations": [
      "Inspección estructural de solo lectura, no garantiza que el parche sea aplicable. No se aplica ningún parche, no se abre ninguna ruta ni se ejecuta ningún comando.",
      "Solo parches Git bidireccionales estándar. Las rutas entrecomilladas se mantienen literales; los separadores CRLF pasan a ser LF. Se rechazan los parches binarios, combinados y de correo. Los registros desconocidos o hunks incompletos rechazan todo el resultado.",
      "64 KiB UTF-8 · 2,000 líneas · 50 archivos · 200 hunks · inicios de rango de hasta 20 dígitos. Más de 2,048 caracteres: 800 ms o aplicación manual. Cancelar detiene el trabajo pendiente; el análisis acotado es síncrono.",
      "La entrada y los resultados permanecen en memoria. No se envían, registran ni almacenan en la URL ni en el almacenamiento del navegador. Cambiar de herramienta, de idioma o recargar la página los borra."
    ]
  },
  "content-disposition": {
    "introduction": "Inspecciona nombres de archivo de descarga, codificación filename*, prioridad de respaldo y nombres sospechosos sin realizar ninguna petición.",
    "steps": [
      "Pega un valor de campo de respuesta HTTP o una línea Content-Disposition:. Las ediciones pequeñas se aplican de inmediato.",
      "Compara el nombre preferido y el respaldo, inspecciona las advertencias y expande los parámetros. Copia o descarga el JSON solo cuando sea necesario."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment con nombre de archivo preferido € rates.csv proveniente de filename*. EURO rates.csv se mantiene como respaldo heredado.",
    "limitations": [
      "Los nombres de archivo declarados son informativos. Esto no predice descargas del navegador, no sanea un nombre, no inspecciona el contenido del archivo ni garantiza la seguridad del sistema de archivos. Las advertencias cubren tanto el respaldo como el filename* decodificado.",
      "Un solo campo; se rechazan parámetros repetidos, campos combinados y líneas plegadas. Los valores extendidos deben ir sin comillas. UTF-8 y el ISO-8859-1 heredado se decodifican de forma estricta; otros conjuntos de caracteres quedan sin resolver. Se comprueba la forma de la subetiqueta de idioma, no el registro BCP 47. No se admiten continuaciones MIME ni multipart/form-data.",
      "8 KiB UTF-8, 32 parámetros, 64 caracteres por nombre, 1,024 por valor sin escapar. Más de 2,048 caracteres usa una demora de 800 ms o aplicación manual. Los errores descartan todo el informe.",
      "La entrada y los resultados permanecen en memoria y se borran al navegar o recargar. La exportación explícita a JSON incluye los nombres de archivo y todos los parámetros; su nombre de descarga es fijo. La entrada nunca entra en URLs, almacenamiento, registros ni peticiones."
    ]
  },
  "cache-status": {
    "introduction": "Lee la cadena de caché HTTP reportada por un encabezado Cache-Status registrado. Consulta aciertos, motivos de reenvío, estado del siguiente salto y vigencia restante por caché.",
    "steps": [
      "Pega un valor de campo o líneas Cache-Status: repetidas. Las entradas cortas se actualizan de inmediato. Las entradas más largas usan una demora de 800 ms o aplicación manual.",
      "Lee las capas de caché en orden y expande sus parámetros reportados. Un valor de vigencia negativo indica que está caducado. Los valores omitidos quedan sin reportar, incluido el estado del siguiente salto cuando el estado de respuesta no está disponible."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "shield reporta un acierto caducado con −12 segundos de vigencia. La caché de borde reenvió una entrada caducada y recibió 304.",
    "limitations": [
      "Hasta 8 KiB, 32 líneas físicas, 64 cachés y 16 parámetros por caché. Acepta identificadores de caché RFC 9211 y elementos de parámetro simples RFC 8941. Se rechazan nombres duplicados dentro de una caché, líneas plegadas y encabezados no relacionados.",
      "El procesamiento permanece en la memoria del navegador. La exportación a JSON incluye todos los parámetros, incluida cualquier clave de caché reportada."
    ]
  },
  "cache-age": {
    "introduction": "Calcula la antigüedad estimada de una respuesta HTTP registrada a partir de sus encabezados y tres marcas de tiempo registradas.",
    "steps": [
      "Usa el mismo reloj para las horas de solicitud, respuesta y evaluación. Las entradas completas se calculan de inmediato.",
      "El cálculo conservador usa el valor mayor entre la antigüedad aparente y Age corregido."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "El Age corregido es 16,250 s, superando la antigüedad aparente de 12,500 s. Sumar 8,375 s de tiempo de residencia da 24,625 s.",
    "limitations": [
      "Esta estimación cubre la antigüedad transcurrida. El tiempo de vida útil de vigencia, la reutilización en caché y el comportamiento real de la caché quedan fuera de su alcance.",
      "Usa una línea Date en formato IMF-fixdate y como máximo una línea Age con 1–40 dígitos. Usa marcas de tiempo UTC explícitas con hasta tres dígitos fraccionarios.",
      "La entrada y los resultados permanecen en la memoria del navegador y se borran al salir de la herramienta o recargar."
    ]
  },
  "git-blob": {
    "introduction": "Calcula ambos ID de objeto de Git a partir de los bytes exactos de un archivo local.",
    "steps": [
      "Elige un archivo de hasta 8 MiB. Los ID SHA-1 y SHA-256 se calculan localmente.",
      "Usa el ID que coincida con el formato de objetos de tu repositorio."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "SHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Usa los bytes sin procesar del archivo, sin filtros de Git ni conversión de finales de línea. Se incluye SHA-1 por compatibilidad con Git."
    ]
  },
  "server-timing": {
    "introduction": "Lee métricas de servidor registradas, duraciones decimales exactas, descripciones y parámetros repetidos localmente.",
    "steps": [
      "Pega un valor de campo o líneas Server-Timing: repetidas. Las ediciones pequeñas se aplican de inmediato; no se envían peticiones.",
      "Revisa las métricas individuales y expande sus listas de parámetros. Copia o descarga el informe JSON solo cuando sea necesario; incluye descripciones y valores de extensión."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Tres métricas: cache tiene una descripción que contiene una coma, db declara 53.25 y app declara 47.2. La duración faltante de cache no está disponible. Estos valores no se suman entre sí.",
    "limitations": [
      "Solo métricas declaradas. Se recomiendan milisegundos, pero el servidor elige la unidad. Las métricas pueden solaparse: no se infiere ningún total, hora de inicio, línea de tiempo ni rendimiento real. Las duraciones faltantes o no compatibles permanecen no disponibles, nunca como cero.",
      "Sintaxis estricta del emisor: nombres de tipo token y valores tipo token o entrecomillados, con espacios opcionales alrededor de =. Sin recuperación de errores del navegador, líneas de estado, otros encabezados ni líneas plegadas. Los nombres y nombres de parámetro conservan sus mayúsculas/minúsculas; solo se reconocen dur y desc en minúsculas.",
      "8 KiB UTF-8 · 32 líneas físicas · 64 métricas · 16 parámetros por métrica · nombres de 64 caracteres · valores decodificados de 1,024 caracteres. Por encima de 2,048 caracteres: demora de 800 ms o aplicación manual. Los errores de sintaxis o de límite descartan todo el informe.",
      "La duración está fuera de la notación decimal sin signo admitida (sin signo ni exponente). El parámetro sin procesar permanece visible; no se simula el análisis numérico del navegador.",
      "La entrada y el informe permanecen en memoria y se borran al navegar o recargar. La copia o descarga ocurre solo bajo petición. No hay entrada en URLs, almacenamiento, registros ni peticiones de red."
    ]
  },
  "cache-control": {
    "introduction": "Explica directivas de caché de respuesta, segundos exactos, argumentos duplicados y extensiones desconocidas localmente.",
    "steps": [
      "Pega un único valor de campo de respuesta o múltiples líneas Cache-Control:. El ejemplo usa encabezados sintéticos. Las ediciones pequeñas se actualizan de inmediato; las entradas más largas admiten demora automática, aplicación manual y cancelación.",
      "Revisa cada directiva, los segundos exactos declarados y las advertencias. Las directivas repetidas permanecen separadas; no se elige ningún valor efectivo. Copia o descarga el informe JSON solo cuando sea necesario."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Cuatro directivas. Ambas entradas de max-age se marcan como duplicadas; la coma entrecomillada en x-cache permanece dentro de su único argumento. x-cache es una extensión sin interpretar.",
    "limitations": [
      "Inspección de directivas, no una simulación de caché. La reutilización real también depende de la solicitud, el estado, Age, Date, Expires, validadores, Vary y la implementación de la caché. No garantiza capacidad de almacenamiento en caché ni privacidad.",
      "8 KiB UTF-8 · 32 líneas físicas · 128 directivas · nombres de 64 caracteres · valores de 1,024 caracteres. Por encima de 2,048 caracteres: demora de 800 ms o aplicación manual. Los límites rechazan todo el informe.",
      "Directivas de respuesta RFC 9111 más immutable, stale-while-revalidate y stale-if-error. Solo tokens y cadenas entrecomilladas HTTP; sintaxis estricta de signo igual, sin plegado de líneas obsoleto, línea de estado, otros encabezados ni evaluación de directivas de solicitud. Los segundos muy grandes se mantienen como cadenas exactas; las cachés pueden limitar su rango numérico.",
      "Se notifican las extensiones desconocidas y los argumentos conocidos inválidos. Los errores de sintaxis o tamaño no devuelven ningún informe parcial. Las entradas y resultados permanecen en memoria, nunca en URLs, almacenamiento, registros ni peticiones; navegar o recargar los borra. No se carga ninguna dependencia ni recurso externo nuevo."
    ]
  },
  "cors": {
    "introduction": "Investiga un fallo de Fetch entre orígenes usando encabezados de respuesta ya registrados. Compara la respuesta real y una respuesta OPTIONS separada con el origen, método y modo de credenciales de tu solicitud. No se realiza ninguna petición al origen proporcionado.",
    "steps": [
      "Introduce un origen de solicitud HTTP(S) serializado exacto sin barra final, o null. Elige el método y si la solicitud final usa credentials: include.",
      "Introduce los nombres de encabezados de solicitud no seguros para CORS de la solicitud real, no sus valores. Por ejemplo, Content-Type con application/json es no seguro. Vacío significa sin nombres no seguros; esta herramienta no infiere inclusión en lista segura a partir de valores. Fuerza preflight solo cuando aplique la marca use-CORS-preflight.",
      "Pega líneas Nombre: valor en los campos separados de respuesta real y respuesta OPTIONS. No incluyas líneas de estado ni cuerpos. Introduce el estado de OPTIONS por separado y luego inspecciona la tabla de condiciones. Exporta un informe solo si es necesario."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT y los dos nombres no seguros requieren preflight. Con ambos orígenes exactos, ambos valores credentials en minúscula true, estado 204, PUT y las entradas explícitas Authorization/Content-Type, las condiciones proporcionadas pueden permitir el acceso. Cambiar Allow-Origin a * falla con credentials: include.",
    "limitations": [
      "Solo condiciones estáticas, no es una garantía de navegador ni de seguridad. Asume Fetch entre orígenes. Redirecciones, cachés de preflight, CSP, DNS/TLS, reglas de red privada y políticas de cookies quedan fuera del alcance. El fallo de CORS no evita todos los efectos secundarios de la solicitud. Expose-Headers y Max-Age no se evalúan.",
      "Cada respuesta: 16 KiB UTF-8 / 100 líneas físicas. Origen: 2 KiB; método: 32 caracteres ASCII; nombres no seguros: 2 KiB / 32 entradas; listas de respuesta: 128 entradas. Las entradas demasiado grandes o malformadas se rechazan, nunca se truncan. Las entradas largas usan una demora de 800 ms, aplicación manual y cancelación. Toda la entrada y los resultados permanecen en memoria.",
      "Los orígenes HTTP(S) ya deben estar serializados: usa host en minúsculas, punycode y sin puerto por defecto. No se admiten nombres de encabezado controlados por el navegador ni de anulación de método. Los métodos coinciden distinguiendo mayúsculas y minúsculas tras la normalización estándar de Fetch; Allow-Headers ignora mayúsculas y minúsculas. Authorization siempre necesita una entrada explícita en Allow-Headers."
    ]
  },
  "html-entities": {
    "introduction": "Codifica texto de forma segura como referencias de caracteres HTML y decodifica un conjunto documentado de referencias con nombre o referencias numéricas válidas sin interpretar el marcado.",
    "steps": [
      "Selecciona la dirección y el escape mínimo o completo e introduce el texto.",
      "Examina y copia el resultado. La decodificación se realiza en una sola pasada."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "La codificación mínima produce &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. El modo completo convierte los caracteres no ASCII en referencias numéricas.",
    "limitations": [
      "Máximo 64 KiB de entrada. La decodificación de referencias con nombre solo admite amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Las referencias desconocidas o no válidas se mantienen literales. El marcado nunca se ejecuta."
    ]
  },
  "url-encode": {
    "introduction": "Convierte cadenas con codificación porcentual de componente, formulario o ruta con barras conservadas; no se visita ninguna URL.",
    "steps": [
      "Elige la dirección de la transformación y el modo de codificación e introduce una cadena.",
      "Examina y copia el resultado."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "El modo de componente codifica A B/日+? como A%20B%2F%E6%97%A5%2B%3F; el modo de ruta conserva la barra.",
    "limitations": [
      "Máximo 64 KiB de entrada. Solo el modo de formulario interpreta + como espacio al decodificar. Los escapes incorrectos y el UTF-8 mal formado producen errores. Esta herramienta no analiza ni solicita URL."
    ]
  },
  "dummy-text": {
    "introduction": "Genera texto de relleno reproducible a partir de frases sintéticas fijas en seis estilos de idioma.",
    "steps": [
      "Elige el idioma, párrafos/frases/caracteres, la cantidad y la semilla.",
      "Copia o descarga la salida."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Japonés / 3 párrafos / semilla 42 siempre produce los mismos tres párrafos.",
    "limitations": [
      "Máximo 30 párrafos, 120 frases o 10.000 valores escalares Unicode; salida máxima de 64 KiB. Las frases son sintéticas, no datos personales reales."
    ]
  },
  "css-specificity": {
    "introduction": "Compara la especificidad (a,b,c) de los selectores CSS, con la contribución de cada token.",
    "steps": [
      "Introduce uno o más selectores separados por comas.",
      "Revisa las puntuaciones de los componentes y copia el informe."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "El primer selector obtiene (1,2,2) y el segundo (0,0,2). :where aporta cero.",
    "limitations": [
      "Máximo 4.096 caracteres, 32 selectores y 8 niveles de anidamiento. Admite un subconjunto estricto de Selectors 4; los & anidados y las pseudofunciones no admitidas producen errores, sin hacer suposiciones."
    ]
  },
  "fluid-type": {
    "introduction": "Genera un clamp de CSS con interpolación lineal a partir de dos pares de ancho de ventana y tamaño de fuente.",
    "steps": [
      "Introduce los límites inferior y superior del tamaño de fuente y del ancho de ventana, además de la base de px por rem.",
      "Mueve el control deslizante de la vista previa y copia el CSS generado."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "El ejemplo produce font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Tamaños de fuente de 0,5–256 px, anchos de 240–10.000 px y base de 8–32 px. Los anchos de ventana deben ir en orden creciente. Los coeficientes CSS se redondean a seis decimales; el valor real de rem depende del tamaño de fuente raíz del navegador."
    ]
  },
  "text-stats": {
    "introduction": "Cuenta grafemas Unicode, palabras, líneas y bytes; cambia las mayúsculas y minúsculas del texto.",
    "steps": [
      "Introduce texto o carga el ejemplo proporcionado; elige un modo o categoría cuando esté disponible.",
      "Inspecciona el resultado, los diagnósticos y las limitaciones. Copia solo cuando sea necesario. La entrada no se almacena ni se transmite."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "El emoji combinado es un único clúster de grafemas, pero varias unidades de código UTF-16 y bytes UTF-8.",
    "limitations": [
      "UTF-8 máximo de 128 KiB. Los límites de palabra usan Intl.Segmenter; los cambios de mayúsculas/minúsculas y separadores pueden perder información.",
      "Las entradas más grandes usan el control de aplicación diferida/manual de 800ms; las entradas más pequeñas se actualizan de inmediato. Las salidas no se ejecutan como código ni como HTML."
    ]
  },
  "string-literals": {
    "introduction": "Codifica o decodifica literales de texto estrictos de JSON, JS, C, XML, CSV y SQL.",
    "steps": [
      "Introduce texto o carga el ejemplo proporcionado; elige un modo o categoría cuando esté disponible.",
      "Inspecciona el resultado, los diagnósticos y las limitaciones. Copia solo cuando sea necesario. La entrada no se almacena ni se transmite."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "El modo JSON añade comillas dobles alrededor y escapa las comillas incrustadas y el salto de línea.",
    "limitations": [
      "Entrada máxima de 64 KiB. JS es el subconjunto compatible con JSON; la salida nunca se evalúa ni se renderiza.",
      "Las entradas más grandes usan el control de aplicación diferida/manual de 800ms; las entradas más pequeñas se actualizan de inmediato. Las salidas no se ejecutan como código ni como HTML."
    ]
  },
  "http-reference": {
    "introduction": "Consulta los códigos de estado HTTP y tipos de medios incluidos sin realizar solicitudes de red.",
    "steps": [
      "Introduce texto o carga el ejemplo proporcionado; elige un modo o categoría cuando esté disponible.",
      "Inspecciona el resultado, los diagnósticos y las limitaciones. Copia solo cuando sea necesario. La entrada no se almacena ni se transmite."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found pertenece a la clase 4xx; el comportamiento de caché depende de la política de respuesta.",
    "limitations": [
      "Pequeño subconjunto seleccionado sin conexión, no un registro en vivo. Hasta 128 caracteres y 20 resultados mostrados.",
      "Las entradas más grandes usan el control de aplicación diferida/manual de 800ms; las entradas más pequeñas se actualizan de inmediato. Las salidas no se ejecutan como código ni como HTML."
    ]
  },
  "git-conflicts": {
    "introduction": "Encuentra marcadores de fusión y diff3 sin resolver y compara ambas versiones.",
    "steps": [
      "Introduce texto o carga el ejemplo proporcionado; elige un modo o categoría cuando esté disponible.",
      "Inspecciona el resultado, los diagnósticos y las limitaciones. Copia solo cuando sea necesario. La entrada no se almacena ni se transmite."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Muestra ours y theirs por separado, junto con el ancestro diff3. No se selecciona ningún lado automáticamente.",
    "limitations": [
      "Máximo 256 KiB y 32 conflictos completos. Los marcadores malformados y anidados se señalan, no se resuelven automáticamente.",
      "Las entradas más grandes usan el control de aplicación diferida/manual de 800ms; las entradas más pequeñas se actualizan de inmediato. Las salidas no se ejecutan como código ni como HTML."
    ]
  },
  "color-converter": {
    "introduction": "Convierte colores sRGB incluyendo el canal alfa y previsualiza la transparencia.",
    "steps": [
      "Introduce texto o carga el ejemplo proporcionado; elige un modo o categoría cuando esté disponible.",
      "Inspecciona el resultado, los diagnósticos y las limitaciones. Copia solo cuando sea necesario. La entrada no se almacena ni se transmite."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Los canales sRGB son (51,102,153), el alfa es 128/255; los dos últimos dígitos HEX codifican el canal alfa.",
    "limitations": [
      "Acepta notación hex y numérica rgb/hsl/hsv. HSV no es una función CSS; el redondeo produce pérdida de precisión.",
      "Las entradas más grandes usan el control de aplicación diferida/manual de 800ms; las entradas más pequeñas se actualizan de inmediato. Las salidas no se ejecutan como código ni como HTML."
    ]
  },
  "sri": {
    "introduction": "Crea valores Subresource Integrity SHA-256/384/512 para bytes locales exactos.",
    "steps": [
      "Selecciona un archivo local (incluidos archivos vacíos) o introduce bytes hexadecimales sin procesar.",
      "Elige SHA-256/384/512, inspecciona el resumen y reemplaza la ruta de recurso HTML de ejemplo."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Los bytes exactos producen una cadena integrity=sha256-…. Un cambio en el salto de línea también cambia el resumen.",
    "limitations": [
      "Archivo local o bytes hexadecimales sin procesar, máximo 8 MiB. El HTML usa rutas de marcador de posición. No se obtiene ninguna URL."
    ]
  },
  "encoding": {
    "introduction": "Inspecciona bytes UTF-8/UTF-16 sin procesar, BOM y saltos de línea CRLF/LF/CR.",
    "steps": [
      "Carga un archivo de texto local como bytes; observa la interpretación estricta de codificación y BOM.",
      "Inspecciona los conteos de CRLF/LF/CR. Solo el Unicode válido puede convertirse a UTF-8 sin BOM."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "La muestra es UTF-8 con BOM y contiene un CRLF, un LF y un CR.",
    "limitations": [
      "8 MiB máximo. No se adivinan codificaciones heredadas. La conversión estricta de Unicode a UTF-8 es opcional."
    ]
  },
  "magic": {
    "introduction": "Compara firmas de archivo comunes con la extensión de un nombre de archivo.",
    "steps": [
      "Selecciona un archivo binario local.",
      "Inspecciona los bytes iniciales y finales, las firmas conocidas y las discrepancias de extensión."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Los ocho bytes de firma indican un candidato PNG. Esto por sí solo no demuestra que el archivo sea válido o seguro.",
    "limitations": [
      "8 MiB máximo. Solo firmas fijas, no es un analizador completo de archivos ni un escáner de malware."
    ]
  },
  "user-agent": {
    "introduction": "Identifica el probable navegador, motor, sistema operativo, dispositivo y rastreador a partir de una cadena UA.",
    "steps": [
      "Pega una única cadena User-Agent o carga un ejemplo sintético.",
      "Inspecciona los tokens detectados y recuerda que son indicios no confiables, potencialmente congelados o suplantados."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "La muestra parece Edge en Windows usando Blink, pero el sistema operativo y navegador reales no están autenticados.",
    "limitations": [
      "Heurísticas a partir de hasta 8 KiB de texto, no una prueba de identidad del dispositivo. Los Client Hints están ausentes."
    ]
  },
  "set-cookie": {
    "introduction": "Inspecciona restricciones de SameSite, Secure, HttpOnly, Partitioned y prefijos.",
    "steps": [
      "Pega un encabezado Set-Cookie por línea. No unas encabezados usando comas.",
      "Inspecciona los indicadores por cookie, SameSite, prefijos, advertencias y valores omitidos."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session tiene Secure, HttpOnly, Path=/ y SameSite=Lax; su valor nunca se muestra en el informe.",
    "limitations": [
      "Hasta 64 KiB / 64 encabezados separados. Los valores de las cookies nunca se muestran ni se exportan. No se establece ninguna cookie."
    ]
  },
  "cubic-bezier": {
    "introduction": "Ajusta una función de temporización CSS con una curva muestreada y una vista previa del movimiento.",
    "steps": [
      "Edita los controles o pega la entrada. Todo el procesamiento se realiza en este navegador.",
      "Revisa el resultado y cópialo o descárgalo si lo necesitas."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 deben estar entre 0–1; y1/y2, entre −5–5; duración entre 50–20.000 ms. La curva se muestrea y la vista previa respeta la preferencia de movimiento reducido."
    ]
  },
  "css-gradient": {
    "introduction": "Crea degradados lineales y radiales con paradas de color editables.",
    "steps": [
      "Edita los controles o pega la entrada. Todo el procesamiento se realiza en este navegador.",
      "Revisa el resultado y cópialo o descárgalo si lo necesitas."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "De 2 a 8 paradas de color con HEX de seis u ocho dígitos y posiciones de 0–100%. La interpolación del navegador sigue CSS; sin acceso a la red."
    ]
  },
  "svg-placeholder": {
    "introduction": "Crea una imagen SVG o PNG con una etiqueta de texto para descargarla localmente.",
    "steps": [
      "Edita los controles o pega la entrada. Todo el procesamiento se realiza en este navegador.",
      "Revisa el resultado y cópialo o descárgalo si lo necesitas."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (exportación SVG y PNG)",
    "limitations": [
      "Dimensiones de 1–4096 px (máx. 4 MP); etiqueta de hasta 160 bytes UTF-8. El SVG se escapa y no contiene scripts ni URL."
    ]
  },
  "path-batch": {
    "introduction": "Previsualiza cambios de prefijo, mayúsculas, numeración y separadores sin modificar archivos.",
    "steps": [
      "Edita los controles o pega la entrada. Todo el procesamiento se realiza en este navegador.",
      "Revisa el resultado y cópialo o descárgalo si lo necesitas."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt; posible colisión si no se distinguen mayúsculas y minúsculas",
    "limitations": [
      "Hasta 500 líneas / 64 KiB; nunca se renombran archivos. La detección de colisiones ignora mayúsculas y minúsculas y es aproximada en sistemas distintos de Windows."
    ]
  },
  "color-palette": {
    "introduction": "Genera muestras de colores análogos, complementarios o triádicos basadas en HSL.",
    "steps": [
      "Edita los controles o pega la entrada. Todo el procesamiento se realiza en este navegador.",
      "Revisa el resultado y cópialo o descárgalo si lo necesitas."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Cinco tonos HSL deterministas y variables CSS que puedes copiar",
    "limitations": [
      "De 2 a 8 colores sRGB a partir de HEX, con alfa opcional. La armonía HSL no garantiza el contraste exigido por WCAG."
    ]
  },
  "chmod": {
    "introduction": "Examina los bits de permisos de archivos Linux antes de cambiar un modo. Convierte entre valores octales y casillas rwx, previsualiza cambios simbólicos con destinatarios explícitos y compara los permisos de creación según umask.",
    "steps": [
      "Introduce tres o cuatro dígitos octales o selecciona un ejemplo y ajusta propietario, grupo, otros y bits especiales. Los cálculos pequeños se actualizan al instante.",
      "Previsualiza una expresión con clases explícitas, como u+x,g-w,o=. Elige el comportamiento de directorio cuando sea necesario. Pulsa Usar vista previa para reemplazar el modo seleccionado.",
      "Introduce umask por separado para ver ejemplos habituales de creación de archivos y directorios. Copia el comando GNU/Linux cuando lo necesites; sustituye ./path antes de usarlo."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 equivale a rw-r--r--. La vista previa simbólica es 0740 (rwxr-----). Con modos de creación solicitados de 0666/0777 y sin ACL predeterminada, umask 022 produce 0644 para archivos y 0755 para directorios.",
    "limitations": [
      "Esta es una calculadora de 12 bits, no un simulador de acceso efectivo ni de sistemas de archivos. No se ejecutan comandos; las ACL, el propietario, los permisos de los directorios padres y las opciones de montaje quedan fuera del alcance.",
      "La entrada simbólica requiere u/g/o/a explícitos, un operador +, - o = por cláusula y rwxst. No admite X, copia de permisos ni espacios internos. Máximo 256 bytes UTF-8 y 32 cláusulas; las entradas octales y umask admiten como máximo 16 caracteres sin procesar.",
      "En directorios, = conserva setuid/setgid si no se mencionan; u-s/g-s explícitos los borran. El operando octal GNU de cinco dígitos que se copia controla todos los bits especiales. Los ejemplos de umask son independientes de chmod."
    ]
  },
  "base64": {
    "introduction": "Codifica texto UTF-8 a Base64 o decodifica Base64 a UTF-8. La conversión se realiza íntegramente en tu navegador.",
    "steps": [
      "Elige codificar o decodificar y el alfabeto estándar o seguro para URL e introduce el texto.",
      "Las entradas cortas se actualizan al instante. Los textos largos se procesan en un Worker tras una breve pausa; también puedes aplicarlos manualmente.",
      "Copia o descarga el resultado, o intercámbialo con la entrada para hacer la conversión inversa."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "La codificación estándar produce 44GT44KT44Gr44Gh44GvIPCfkYs= y convierte 20 bytes UTF-8 en 28 caracteres Base64.",
    "limitations": [
      "La entrada se limita a 256 KiB. La salida estándar usa relleno con =; la salida segura para URL sustituye + y / y omite el relleno.",
      "La decodificación acepta texto canónico con o sin relleno, pero no espacios en blanco, caracteres no válidos, bits no utilizados distintos de cero ni UTF-8 no válido. No se admiten archivos binarios arbitrarios.",
      "Los sustitutos UTF-16 sin pareja se rechazan en lugar de reemplazarse. Las entradas grandes usan un Worker cancelable con un tiempo límite de 5 segundos. La entrada no se almacena ni se transmite."
    ]
  },
  "timestamp": {
    "introduction": "Convierte instantes RFC 3339, segundos de época Unix con signo y milisegundos Unix sin realizar solicitudes de red.",
    "steps": [
      "Selecciona el formato de entrada e introduce un valor. RFC 3339 requiere un desplazamiento de zona horaria explícito.",
      "Selecciona una zona de visualización IANA. Compara UTC, las unidades exactas de época y la hora local mostrada."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z en UTC. Cambiar la zona de visualización no modifica la época.",
    "limitations": [
      "Hasta 256 bytes de entrada, 80 caracteres de zona, años de cuatro dígitos y hasta 3 decimales para los segundos. Se rechazan fechas de calendario no válidas, zonas desconocidas y valores fuera del rango de Date de JavaScript. No se puede convertir una hora local sin desplazamiento."
    ]
  },
  "jwt": {
    "introduction": "Decodifica el encabezado y las reclamaciones (claims) de un JWT sin confiar en ningún segmento ni verificar ninguna firma.",
    "steps": [
      "Pega un JWT compacto de tres partes. El encabezado y la carga útil deben contener objetos JSON UTF-8 codificados en base64url canónico.",
      "Inspecciona el algoritmo no confiable, las reclamaciones y las fechas iat/nbf/exp convertidas; nunca trates esta herramienta como una verificación de autenticación."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "El ejemplo declara alg=none, sujeto demo, y no tiene firma. Sus reclamaciones siguen sin verificarse.",
    "limitations": [
      "Máximo 64 KiB. Sin validación de emisor, audiencia, firma, clave, política de expiración ni desfase de reloj; sin consultas de red. Los secretos pegados aquí permanecen en la memoria del navegador hasta salir de la herramienta."
    ]
  },
  "ids": {
    "introduction": "Crea identificadores UUID v4, RFC 9562 UUID v7 o ULID usando aleatoriedad criptográfica del navegador. Inspecciona los ID que contienen marca de tiempo.",
    "steps": [
      "Selecciona un formato y genera de 1 a 100 identificadores a la vez.",
      "Pega un UUID v4/v7 o ULID en el inspector para comprobar su estructura y ver cualquier marca de tiempo UTC incrustada."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "UUID v7 comienza con una marca de tiempo Unix en milisegundos de 48 bits y tiene los bits de versión 7 y variante RFC.",
    "limitations": [
      "Máximo 100 ID por lote. La generación no garantiza resultados monótonamente crecientes dentro del mismo milisegundo. Los ID se generan en memoria y no se persisten."
    ]
  },
  "password": {
    "introduction": "Genera contraseñas o tokens aleatorios hexadecimales con el generador seguro de números aleatorios del navegador y muestreo por rechazo sin sesgo.",
    "steps": [
      "Elige grupos de caracteres para contraseñas o tokens hexadecimales, longitud de 8 a 128 y cantidad de 1 a 20.",
      "Genera y copia los resultados explícitamente. Las contraseñas contienen al menos un carácter de cada grupo seleccionado."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Con tres grupos habilitados, cada contraseña generada contiene al menos un carácter en minúscula, uno en mayúscula y un dígito.",
    "limitations": [
      "Como máximo 20 resultados de 128 caracteres cada uno; hasta 128 caracteres excluidos. Se rechazan los grupos seleccionados vacíos y las longitudes hexadecimales impares. La entropía mostrada es solo un límite superior aproximado, no una garantía de seguridad. Los resultados nunca se almacenan."
    ]
  },
  "og-tags": {
    "introduction": "Genera metaetiquetas escapadas de Open Graph y Twitter Card para un fragmento HTML local.",
    "steps": [
      "Introduce un título y una URL canónica HTTP(S); opcionalmente añade descripción, URL de imagen, idioma y tipo de artículo.",
      "Inspecciona la maqueta de solo texto y copia o descarga las etiquetas HTML. No se cargan imágenes remotas."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "El título Example & Demo se escribe como Example &amp; Demo dentro del atributo content de HTML.",
    "limitations": [
      "Título ≤200 caracteres, descripción ≤1,000, cada URL ≤2,048 y entrada total ≤8 KiB. Se rechazan las credenciales en URL y los esquemas que no sean HTTP(S). Sin vista previa de rastreador en vivo ni obtención externa."
    ]
  },
  "data-units": {
    "introduction": "Convierte bits y bytes con factores SI/IEC exactos, por separado para tamaños y tasas de transferencia.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Examina la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1,048,576 B; 1 MiB = 8,388,608 b. MB del SI no equivale a MiB de IEC.",
    "limitations": [
      "Solo valores decimales (hasta 96 caracteres y 24 cifras decimales). SI usa 1000; IEC usa 1024. Los resultados marcados con ≈ se truncan tras 24 decimales. Los valores negativos son matemáticos, no tamaños de archivo válidos.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en la configuración, el historial o las URL."
    ]
  },
  "css-units": {
    "introduction": "Compara unidades de longitud CSS con dimensiones explícitas de la raíz, el elemento y la ventana.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Examina la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em; 16 px ≈ 1.111111 vw con este tamaño de ventana.",
    "limitations": [
      "Introduce una longitud, los tamaños de fuente supuestos para la raíz y el elemento y el ancho/alto de la ventana, todo en px CSS. em se basa en el tamaño de fuente del elemento indicado. Las fracciones se redondean a seis decimales; no se incluyen % ni consultas de contenedor.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en la configuración, el historial o las URL."
    ]
  },
  "radix": {
    "introduction": "Convierte enteros con signo de forma exacta entre binario, octal, decimal, hexadecimal y base 36.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Inspecciona la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Base 2: 100000000000000000000000000000000000000000000000000001; base 8: 400000000000000001; base 16: 20000000000001; base 36: 2GOSA7PA2GX.",
    "limitations": [
      "Hasta 4 KiB. Selecciona la base de entrada; los dígitos no distinguen mayúsculas de minúsculas. Solo se permite un signo opcional: sin prefijos, espacios, separadores, fracciones ni interpretación de ancho de bits.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en ajustes, historial o URL."
    ]
  },
  "unicode-normalize": {
    "introduction": "Compara puntos de código NFC, NFD, NFKC y NFKD sin modificar el original.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Examina la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC produce é (U+00E9); NFD conserva U+0065 U+0301. Las formas de compatibilidad pueden cambiar otros caracteres.",
    "limitations": [
      "Hasta 16 KiB de texto UTF-8. La tabla muestra como máximo 32 puntos de código por forma. La normalización de compatibilidad puede eliminar distinciones; JavaScript conserva los sustitutos UTF-16 sin pareja.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en la configuración, el historial o las URL."
    ]
  },
  "slug": {
    "introduction": "Crea slugs ASCII o Unicode estables a partir de líneas de texto, con sufijos para resolver colisiones.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Examina la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world y hello-world-2. Las colisiones se resuelven entre las líneas no vacías proporcionadas.",
    "limitations": [
      "Hasta 16 KiB y 100 líneas no vacías. Aplica NFKD, después convierte a minúsculas y reemplaza separadores. El modo ASCII elimina marcas combinantes, pero no translitera japonés, chino ni otras escrituras. Los slugs repetidos reciben sufijos -2 / _2.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en la configuración, el historial o las URL."
    ]
  },
  "unicode-escape": {
    "introduction": "Codifica y decodifica puntos de código U+ y escapes Unicode de JavaScript sin evaluar código.",
    "steps": [
      "Introduce un valor o usa el botón de ejemplo. Elige el formato de conversión y el contexto pertinente, si lo hay.",
      "Examina la salida y la tabla de detalles; usa Copiar o Descargar para exportar el resultado generado."
    ],
    "exampleInput": "A😀",
    "exampleResult": "En modo U+, la codificación produce U+0041 U+1F600; la decodificación estricta recupera A😀.",
    "limitations": [
      "Hasta 16 KiB. La decodificación solo acepta tokens U+XXXX o tokens de escape JS completos, no JavaScript arbitrario. Los sustitutos UTF-16 aislados, los escapes mal formados y los valores fuera de rango producen errores.",
      "Se ejecuta solo en el navegador. Los datos nunca se envían a una API ni se guardan en la configuración, el historial o las URL."
    ]
  },
  "ndjson": {
    "introduction": "Inspecciona líneas JSONL, tipos, claves y errores de forma independiente.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "Inspector de NDJSON: Inspecciona líneas JSONL, tipos, claves y errores de forma independiente.",
    "limitations": [
      "Hasta 64 KiB / 2000 líneas. Las líneas no válidas se conservan en los conteos de errores.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "json-pointer": {
    "introduction": "Conserva arrays JSON y contenedores vacíos mediante nodos tipados según RFC 6901.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "Aplanado / restauración con JSON Pointer: Conserva arrays JSON y contenedores vacíos mediante nodos tipados según RFC 6901.",
    "limitations": [
      "Los nodos tipados conservan la estructura: 64 KiB de entrada para aplanar, 128 KiB de entrada para restaurar, 2000 nodos, profundidad 64.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "csv-insert": {
    "introduction": "Genera sentencias SQL INSERT escapadas localmente sin ejecutarlas.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "CSV a SQL INSERT: Genera sentencias SQL INSERT escapadas localmente sin ejecutarlas.",
    "limitations": [
      "Solo identificadores estrictos, encabezado CSV obligatorio, entrada de 64 KiB. Las celdas permanecen como cadenas a menos que coincidan con el token NULL.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "sqlite-plan": {
    "introduction": "Visualiza los nodos SCAN / SEARCH / TEMP B-TREE de la salida de EXPLAIN QUERY PLAN.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "Inspector de planes de consulta de SQLite: Visualiza los nodos SCAN / SEARCH / TEMP B-TREE de la salida de EXPLAIN QUERY PLAN.",
    "limitations": [
      "Acepta filas de cuatro columnas separadas por barra vertical (pipe) / TSV o un array JSON. No se ejecuta ninguna consulta SQL.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "jsonl-logs": {
    "introduction": "Agrupa niveles y servicios, filtra por ID de solicitud y visualiza una línea de tiempo.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Análisis de registros JSONL estructurados: Agrupa niveles y servicios, filtra por ID de solicitud y visualiza una línea de tiempo.",
    "limitations": [
      "Usa level/service, requestId/traceId en formato de cadena o numérico, y marcas de tiempo Unix en ms enteros o RFC 3339 con zona explícita (precisión de milisegundos). Se cuentan las filas y marcas de tiempo no válidas.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "stack-trace": {
    "introduction": "Agrupa firmas de traza de pila de JavaScript, Python, Java y .NET.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Agrupación de trazas de pila: Agrupa firmas de traza de pila de JavaScript, Python, Java y .NET.",
    "limitations": [
      "Heurística: la huella digital no es un identificador criptográfico; las rutas y los mensajes de excepción se omiten en las exportaciones.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "robots": {
    "introduction": "Compara reglas Allow / Disallow frente a una ruta y un user agent simulados.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "Probador de reglas de robots.txt: Compara reglas Allow / Disallow frente a una ruta y un user agent simulados.",
    "limitations": [
      "Aproximación sin conexión de RFC 9309; sin obtención por red, ejecución de rastreadores ni canonicalización de rutas codificadas.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "sitemap": {
    "introduction": "Cuenta las URL del sitemap, los duplicados, los dominios y las entradas malformadas.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "Inspector de sitemap.xml: Cuenta las URL del sitemap, los duplicados, los dominios y las entradas malformadas.",
    "limitations": [
      "Admite el espacio de nombres de índice de sitemap / conjunto de URL; sin rastreo, DTD, recursos externos ni solicitudes entre sitios.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "iso-duration": {
    "introduction": "Separa los meses de calendario de los segundos fijos y súmalos a un instante UTC.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "P1M",
    "exampleResult": "Inspector de duración ISO 8601: Separa los meses de calendario de los segundos fijos y súmalos a un instante UTC.",
    "limitations": [
      "Los años y meses de calendario no son segundos fijos. Aritmética UTC, hasta 3 dígitos fraccionarios de segundo; sin horario de verano (DST) local, segundos intercalares ni intervalos.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "pg-dsn": {
    "introduction": "Analiza URL de PostgreSQL y DSN de palabra clave con las contraseñas enmascaradas.",
    "steps": [
      "Pega el ejemplo sintético o introduce un archivo; ajusta las opciones específicas de la herramienta si están disponibles.",
      "Inspecciona los conteos, las vistas previas de filas y las advertencias, y copia o descarga explícitamente el informe generado. No se realizan solicitudes a ninguna API."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "Inspector de cadenas de conexión de PostgreSQL: Analiza URL de PostgreSQL y DSN de palabra clave con las contraseñas enmascaradas.",
    "limitations": [
      "Nunca se conecta. Los campos y opciones secretos con nombre se enmascaran en los informes; los demás valores permanecen visibles. No se almacenan credenciales.",
      "Entrada: 64 KiB (restauración de JSON Pointer: 128 KiB), 2000 líneas/registros/nodos cuando corresponda, 100 filas de vista previa, exportación de 128 KiB. No se almacena ni se transmite la entrada."
    ]
  },
  "csv": {
    "introduction": "Comprueba una tabla antes de importarla: examina valores ausentes, tipos mezclados y cabeceras repetidas sin reescribir celdas. Los perfiles de columnas y la vista previa de filas ayudan a localizar problemas de calidad de los datos.",
    "steps": [
      "Pega texto CSV o TSV, o abre un archivo UTF-8. Selecciona el delimitador e indica si la primera fila contiene cabeceras.",
      "Revisa los recuentos de filas y columnas, las celdas vacías y los tipos inferidos. Pulsa Ejecutar si la aplicación automática está desactivada."
    ],
    "exampleResult": "Con la coma como separador y las cabeceras activadas, hay 3 filas de datos y 2 columnas. La columna score tiene 1 celda vacía; sus demás valores se infieren como enteros.",
    "limitations": [
      "Hasta 16 MiB, 100.000 registros y 256 columnas. Los tipos se infieren; los valores de las celdas permanecen como texto. La vista previa de filas y el seguimiento de valores distintos tienen límites de visualización o seguimiento."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Reduce un registro extenso a las líneas relevantes, examina los recuentos por nivel y detecta mensajes repetidos. Esto ayuda a identificar indicios frecuentes al investigar un incidente.",
    "steps": [
      "Pega registros o abre un archivo UTF-8. Opcionalmente, introduce una expresión regular como ERROR|WARN.",
      "Examina los recuentos de coincidencias, los niveles, las líneas repetidas y la vista previa. Activa la comparación sin distinguir mayúsculas y minúsculas si es necesario."
    ],
    "exampleResult": "El filtro ERROR|WARN coincide con 3 líneas. ERROR database timeout aparece dos veces con un texto idéntico y hay 1 línea WARN.",
    "limitations": [
      "Los registros y el filtro admiten hasta 16 MiB en conjunto, con un máximo de 100.000 líneas de registro. Los filtros usan la sintaxis de expresiones regulares de Rust, sin aserciones de anticipación o retrospección ni referencias hacia atrás. La detección de niveles es heurística y la vista previa está limitada."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "Compara listas por líneas como conjuntos para extraer elementos comunes, elementos exclusivos de una lista o el contenido combinado. Los resultados sin duplicados conservan el orden de entrada.",
    "steps": [
      "Introduce un elemento por línea en las listas A y B. Los marcadores A: y B: del ejemplo solo separan las entradas; no los pegues.",
      "Elige intersección, unión o una operación de diferencia. Revisa las opciones de líneas vacías, espacios en los extremos y distinción entre mayúsculas y minúsculas."
    ],
    "exampleResult": "La intersección es Rust. La unión es Vue, Rust, Go, en ese orden; Vue aparece una sola vez aunque esté repetido en A.",
    "limitations": [
      "Ambas listas admiten hasta 16 MiB y 100.000 líneas en conjunto. Cada línea completa es un elemento. El modo que ignora mayúsculas y minúsculas usa la conversión a minúsculas de Unicode, no el plegado completo de mayúsculas y minúsculas. La vista previa muestra los primeros 1.000 elementos; al copiar o descargar se incluyen todos los resultados."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Calcula rangos de red IPv4 e IPv6, máscaras y cantidades exactas de direcciones a partir de la notación CIDR. También puedes comprobar si la dirección proporcionada tiene bits de host activados.",
    "steps": [
      "Introduce una dirección IP y una longitud de prefijo, como 192.0.2.130/26.",
      "Examina la dirección de red, la última dirección, la máscara y el número de direcciones. También se muestran los rangos de hosts IPv4 cuando corresponde."
    ],
    "exampleResult": "La red es 192.0.2.128/26, la última dirección es 192.0.2.191 y la máscara es 255.255.255.192. Contiene 64 direcciones; el rango habitual de hosts IPv4 va de .129 a .190.",
    "limitations": [
      "Solo se hacen cálculos de rangos: sin consultas DNS, solicitudes de red ni escaneos. La difusión IPv4 y los recuentos de hosts utilizables no se aplican a IPv6."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Examina cadenas que parecen idénticas pero no coinciden, o encuentra caracteres invisibles en código pegado. Los hallazgos identifican puntos de código y posiciones, con una visualización etiquetada de los caracteres ocultos.",
    "steps": [
      "Pega el texto original. Opcionalmente, incluye los espacios en blanco y saltos de línea comunes en la inspección.",
      "Revisa los puntos de código, líneas, columnas, categorías y la visualización. Decide si cada carácter es intencionado antes de eliminarlo."
    ],
    "exampleResult": "Hay 1 U+200B ZERO WIDTH SPACE entre user y Name. La cadena parece userName, pero el original contiene un carácter adicional.",
    "limitations": [
      "Hasta 512 KiB y 1.000 hallazgos mostrados. La herramienta diagnostica el texto sin corregirlo automáticamente. Los caracteres de unión y las marcas de dirección pueden ser intencionados en idiomas o emojis."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "Compara la estructura y los valores de JSON ignorando los espacios en blanco y el orden de las claves de los objetos. Los valores añadidos, eliminados y modificados se identifican mediante rutas JSON Pointer.",
    "steps": [
      "Introduce el JSON anterior y el posterior en los dos campos. Los marcadores A: y B: del ejemplo separan las entradas y no forman parte del JSON.",
      "Revisa el tipo y la ruta de cada cambio. Las estructuras y los valores idénticos se consideran iguales aunque el formato difiera."
    ],
    "exampleResult": "/count cambia de 1 a 2 y se añade /tag con el valor new. Mover la clave active no genera una diferencia porque su valor no ha cambiado.",
    "limitations": [
      "Cada entrada se limita a 512 KiB y profundidad 64. El orden de los arrays importa. Se rechazan las claves duplicadas y los números que pierden precisión; si se alcanza el límite de cambios, se genera un resultado indicado como parcial."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Valida la sintaxis JSON y genera una salida con sangría legible o compacta. La herramienta cambia el formato conservando las claves y los valores.",
    "steps": [
      "Pega JSON o abre un archivo UTF-8.",
      "Elige una sangría de 2, 4 u 8 espacios, o selecciona Minificar. Revisa la salida formateada y cópiala o descárgala."
    ],
    "exampleResult": "Con una sangría de 2 espacios, name, scores y active se muestran con saltos de línea y sangría. Minificar elimina los espacios en blanco innecesarios conservando el orden de los arrays y los valores.",
    "limitations": [
      "Hasta 512 KiB y profundidad 64. Se rechazan las claves duplicadas y los números que pierden precisión. No se admiten comentarios JSONC ni comas finales."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Calcula la relación de contraste entre primer plano y fondo y compárala con los umbrales de WCAG 2.x. La vista previa te ayuda a examinar la combinación de colores elegida.",
    "steps": [
      "Introduce los colores del texto y del fondo como valores hexadecimales de 3 o 6 dígitos, por ejemplo #000000. El ejemplo usa texto negro sobre blanco.",
      "Revisa la relación y los resultados para texto normal, texto grande y componentes de interfaz. Cambia o intercambia los colores para recalcular."
    ],
    "exampleResult": "El blanco y el negro tienen una relación de contraste de 21:1. Cumple los umbrales AA y AAA para texto normal y grande, así como el umbral para componentes de interfaz.",
    "limitations": [
      "Solo colores hexadecimales sRGB opacos. No se modelan transparencias, fondos de imagen ni degradados. Esta comprobación por sí sola no permite determinar la conformidad general en materia de accesibilidad."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Lee un HAR exportado desde DevTools del navegador para examinar estados HTTP, agrupaciones por host y tipo de medio y solicitudes lentas. La herramienta analiza localmente el tráfico registrado.",
    "steps": [
      "Pega JSON HAR o abre un archivo HAR UTF-8. Este ejemplo contiene datos sintéticos con una solicitud.",
      "Revisa los recuentos de solicitudes, los errores HTTP, los bytes de respuesta conocidos y las duraciones. Alterna entre la agrupación por host y por tipo de medio."
    ],
    "exampleResult": "La única solicitud se cuenta como un error HTTP 503. Su duración registrada es de 250 ms y el tamaño conocido de su respuesta es de 120 bytes: headersSize más bodySize.",
    "limitations": [
      "Hasta 16 MiB y 100.000 entradas. Nunca se solicitan las URL registradas. Los tamaños y tiempos desconocidos permanecen como desconocidos. La suma de las duraciones de solicitudes simultáneas no es el tiempo de carga de la página."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "Compara dos configuraciones .env por clave para encontrar valores modificados, claves ausentes, definiciones duplicadas y líneas mal formadas. Los valores se ocultan en la tabla de forma predeterminada.",
    "steps": [
      "Introduce .env A y .env B. Los marcadores A: y B: del ejemplo separan las entradas y deben omitirse.",
      "Revisa las claves con diferencias y los diagnósticos. Opcionalmente, muestra los valores o incluye las claves sin cambios."
    ],
    "exampleResult": "LOG_LEVEL cambia de debug a info. OLD_FLAG solo está en A y CACHE solo está en B. APP_NAME no cambia y se omite en la vista de cambios predeterminada.",
    "limitations": [
      "Cada entrada admite hasta 256 KiB, 10.000 líneas y 2.000 definiciones. No se realiza expansión de variables ni de comandos; prevalece la última definición válida. Otras implementaciones de dotenv pueden diferir. Al copiar o descargar se incluyen los valores ocultos."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Examina el esquema, el host, la ruta y el fragmento de una URL y edita individualmente los parámetros de consulta. El editor conserva las claves duplicadas y el orden de los parámetros mientras muestra la URL resultante.",
    "steps": [
      "Introduce una URL absoluta con esquema y host. La herramienta no abre el sitio de destino.",
      "Revisa los componentes y edita, añade o elimina claves y valores de consulta. Copia la URL resultante cuando esté lista."
    ],
    "exampleResult": "El host es example.test, la ruta es /search y el fragmento es results. tag tiene dos entradas, vue y rust; q se convierte en hello world porque + se decodifica como espacio.",
    "limitations": [
      "Hasta 16 KiB y 200 parámetros de consulta. El analizador de URL estándar puede normalizar la dirección. La edición de parámetros codifica los espacios como + y los signos más literales como %2B y omite los segmentos & vacíos. No se hacen solicitudes a la URL."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Consulta atajos predeterminados documentados de aplicaciones en un diccionario local mediante una combinación o secuencia de teclas. Filtra por sistema operativo, aplicación y acción, y examina el contexto y las fuentes de cada atajo.",
    "steps": [
      "Escribe un atajo en la entrada manual o enfoca el campo de captura y púlsalo. Separa las pulsaciones secuenciales con then; se admiten hasta 4 pulsaciones.",
      "Elige un sistema operativo y una aplicación, y después una coincidencia exacta o una secuencia contenida. Revisa la acción, las condiciones de foco, el alcance de la documentación y la fuente de cada resultado."
    ],
    "exampleResult": "Con Windows, Visual Studio Code y coincidencia exacta seleccionados, se encuentra el atajo de dos pulsaciones para añadir comentarios de línea en el editor. Pulsa Ctrl+K y después Ctrl+C; K y C no se pulsan a la vez.",
    "limitations": [
      "La herramienta no detecta aplicaciones en ejecución ni procesos que utilizan una tecla. La ausencia de resultados en el diccionario no demuestra que un atajo no se use o esté libre de conflictos. La configuración personalizada, las versiones, el foco y las distribuciones de teclado pueden cambiar el comportamiento.",
      "Las teclas solo se capturan mientras el campo específico tiene el foco. Tab mueve el foco y Escape sale de la captura. Introduce manualmente las teclas reservadas por el sistema operativo o el navegador. Ctrl y Command son modificadores distintos."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Lee la salida de PostgreSQL EXPLAIN FORMAT JSON para examinar los nodos del plan, las filas estimadas frente a las reales y los tiempos registrados. No se ejecuta SQL ni se establece conexión con ninguna base de datos.",
    "steps": [
      "Pega un EXPLAIN JSON existente. Las filas reales y los tiempos están disponibles cuando la salida original incluye datos de ANALYZE.",
      "Examina la lista de nodos, opcionalmente filtrando por tipo de nodo o nombre de relación. Compara las estimaciones con las filas reales."
    ],
    "exampleResult": "Hay un nodo Seq Scan para users. Estima 1.000 filas y registra 10 filas reales por iteración, una relación real/estimado de 0.01. El tiempo de ejecución registrado es de 0.3 ms.",
    "limitations": [
      "Hasta 512 KiB, profundidad 64, 20 sentencias y 1.000 nodos. Actual Rows y los tiempos de los nodos son medias por iteración. Los tiempos de los nodos padres incluyen a sus hijos, por lo que los tiempos de los nodos nunca se suman."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Comprueba un fragmento o documento HTML para detectar un conjunto reducido de problemas comunes de accesibilidad. El marcado se analiza en una plantilla aislada; no se ejecutan scripts ni se inserta la entrada en la página.",
    "steps": [
      "Pega un fragmento o documento HTML, o carga el ejemplo. Las entradas grandes esperan brevemente antes del análisis automático; puedes aplicar o cancelar el análisis.",
      "Revisa los conteos de reglas, la ubicación de cada elemento o ID y el ejemplo de marcado recomendado. Actualiza el código fuente y vuelve a analizarlo.",
      "Usa los hallazgos como lista de verificación. Verifica la página finalizada con tecnología de asistencia y un proceso completo de accesibilidad."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "El análisis señala el nivel h2 omitido, la imagen sin atributo alt y el botón sin nombre. La etiqueta Email asociada explícitamente se acepta.",
    "limitations": [
      "Es una heurística estática, no un resultado de conformidad WCAG. Comprueba un conjunto limitado de patrones HTML y no calcula nombres accesibles del navegador, visibilidad calculada, CSS externo, pseudoelementos ni contenido generado.",
      "La entrada está limitada a 64 KiB; se analizan como máximo 10,000 elementos y se devuelven 500 filas de hallazgos. Los resultados limitados se marcan como incompletos. La entrada permanece en memoria y no se envía, guarda, ejecuta ni coloca en una URL."
    ]
  },
  "pkce": {
    "introduction": "Genera pares verifier/challenge S256 y un state opcional, o comprueba un verifier existente localmente.",
    "steps": [
      "Elige Generar, establece una longitud para el verifier y opcionalmente una longitud para state, y luego genera un nuevo par. Copia cada campo por separado cuando sea necesario.",
      "Para comprobar un verifier existente, selecciona esa operación y pégalo, o carga el ejemplo público de prueba de la RFC. El challenge S256 se actualiza de inmediato."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM; code_challenge_method: S256",
    "limitations": [
      "Solo S256. Verifier: 43–128 caracteres ASCII no reservados; las cadenas generadas usan el alfabeto base64url. State: omitido o de 16–128 caracteres (política de esta herramienta). Un par por acción; hash de como máximo 128 bytes, tiempo de espera límite de cinco segundos.",
      "La generación usa Web Crypto en un contexto seguro. Cancelar descarta el resultado; el cálculo nativo subyacente del resumen no puede interrumpirse. Las ediciones, limpiar, navegar y recargar descartan los valores. Sin peticiones OAuth ni exportaciones automáticas; ninguna entrada va a URLs, almacenamiento ni peticiones.",
      "Mantén el verifier en privado y genera un par nuevo por cada solicitud. Tu cliente OAuth debe vincular y comparar el state devuelto. Esta herramienta no realiza autorización.",
      "El ejemplo de la RFC son datos públicos de prueba. Nunca lo uses como secreto."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
