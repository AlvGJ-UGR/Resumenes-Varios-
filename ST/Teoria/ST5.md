# Sistemas Telemáticos · Tema 5: Servicios de acceso a la información

Grado en Ingeniería de Tecnologías de Telecomunicación (UGR) · Prof. Óscar Adamuz Hinojosa · Curso 2026–2027

## Cómo usar estos apuntes

| Marca | Significado |
|---|---|
| **[B]** | Diapositivas etiquetadas BÁSICO |
| **[C]** | Diapositivas etiquetadas COMPL. |
| 🔑 | Concepto fundamental |
| ⚠️ | Error frecuente o trampa de examen |
| 💡 **Complemento** | Explicación añadida que **no está en las diapositivas** |
| 🔎 **Revisar** | Punto de una diapositiva que conviene matizar |
| (d. 15) | Número de diapositiva de origen |

Todo lo que no lleva 💡 o 🔎 desarrolla el contenido de las diapositivas. Las explicaciones de las figuras son redacción propia. **[C] no significa necesariamente "no entra en el examen"**: confírmalo con el profesor.

**Índice**

0. Conceptos previos
1. El servicio WWW
2. Correo electrónico
3. Acceso remoto a otros sistemas
4. Síntesis, ejercicios resueltos y glosario

---

## 0. Conceptos previos

> 💡 **Complemento.** Todo este apartado es material añadido, necesario para entender el tema desde cero.

| Concepto | Qué es |
|---|---|
| **Host** | Cualquier equipo conectado a la red. |
| **Cliente / servidor** | El cliente **inicia** la comunicación pidiendo algo; el servidor está **escuchando** y responde. Son papeles, no tipos de máquina. |
| **Dirección IP** | Identifica una interfaz de red (p. ej. `192.0.2.30`). |
| **Puerto** | Número de 16 bits (0–65535) que identifica un servicio o proceso dentro de un host. La IP lleva al equipo; el puerto, al programa. |
| **TCP** | Transporte orientado a conexión, fiable y **ordenado**: retransmite lo perdido y entrega los bytes en orden. Antes de enviar datos hace un establecimiento (*three-way handshake*), que cuesta un tiempo de ida y vuelta (RTT). |
| **UDP** | Transporte sin conexión: envía datagramas sin garantizar entrega ni orden. |
| **DNS** | Traduce nombres (`www.ugr.es`) en direcciones IP y guarda otros registros (A: IPv4; AAAA: IPv6; MX: correo; TXT: texto). |
| **Protocolo** | Reglas sobre el formato de los mensajes, su orden y las acciones que provocan. |
| **Octeto** | 8 bits (en la práctica, un byte). |
| **Cifrado** | Transforma datos para que solo quien tenga la clave pueda leerlos. **Codificar** (p. ej. Base64) no es cifrar: cualquiera puede invertirlo. |
| **Par de claves pública/privada** | La pública se puede difundir; la privada es secreta. Con la privada se **firma**; con la pública se **verifica** la firma. |

El tema cubre tres familias de servicios de la **capa de aplicación**: la **Web** (consultar contenidos), el **correo** (enviar y recibir mensajes) y el **acceso remoto** (usar otro ordenador e intercambiar ficheros).

---

# 1. El servicio WWW

## 1.1. Cómo funciona la Web

### 1.1.1. Internet frente a Web [B] (d. 2)

- 🔑 **Internet** es la infraestructura de red global que conecta ordenadores.
- 🔑 **World Wide Web (WWW)** es un **servicio que funciona sobre Internet** y permite acceder a páginas y otros contenidos mediante un **navegador**.

El navegador (cliente) solicita información y un **servidor web** la proporciona. Se pueden obtener páginas, documentos, imágenes, vídeos y descargas.

⚠️ "Internet" y "la Web" no son sinónimos: el correo o SSH usan Internet y no son la Web.

### 1.1.2. Qué ocurre al abrir una página [B] (d. 3, 7)

```mermaid
sequenceDiagram
    participant N as Navegador
    participant S as Servidor web
    N->>S: GET /home HTTP/1.1
    S-->>N: Documento HTML
    Note over N: Analiza el HTML y descubre recursos
    N->>S: GET /estilos.css
    S-->>N: CSS
    N->>S: GET /app.js
    S-->>N: JavaScript
    N->>S: GET /logo.png
    S-->>N: Imagen
```

La clave de la figura es el orden: el navegador **no puede saber** qué recursos adicionales necesita hasta haber recibido y analizado el HTML.

🔑 Una página no es una única descarga: puede necesitar **muchas solicitudes, incluso a servidores distintos**.

### 1.1.3. HTTP, el protocolo de la Web [B] (d. 4)

**HTTP** (*Hypertext Transfer Protocol*) es un protocolo de **aplicación** basado en **solicitud y respuesta**. La respuesta indica el resultado y puede incluir el contenido.

| Versión | Pila de protocolos |
|---|---|
| HTTP/1.1 y HTTP/2 | HTTP → TCP → IP |
| HTTP/3 | HTTP → QUIC → UDP → IP |

HTTP define **qué** se dice; los protocolos inferiores se encargan de **transportarlo**. Normas de referencia: RFC 9110 (semántica), RFC 9113 (HTTP/2) y RFC 9114 (HTTP/3).

### 1.1.4. Recurso y representación [B] (d. 5)

- 🔑 **Recurso:** aquello que identificamos mediante una dirección y solicitamos.
- 🔑 **Representación:** los **datos concretos** que devuelve el servidor (HTML, PDF, imagen…).

Los dos ejemplos de la figura:

| Recurso | Cómo lo obtiene el servidor | Representación |
|---|---|---|
| `/apuntes/tema5.pdf` | Entrega un documento | PDF |
| `/horarios` | Consulta una base de datos y genera la respuesta | HTML |

⚠️ La dirección de un recurso **no tiene por qué corresponder a un archivo físico** del servidor. Además, un mismo recurso puede tener varias representaciones (ver 1.4.7).

### 1.1.5. De qué está hecha una página [B] (d. 6)

| Tecnología | Función | Ejemplo |
|---|---|---|
| **HTML** | Estructura y contenido | `<h1>Asignatura</h1>` |
| **CSS** | Apariencia: colores, fuentes, tamaños, márgenes | `h1 { color: #1f5fbf; }` |
| **JavaScript** | Comportamiento e interactividad | mostrar un aviso al pulsar un botón |

El HTML referencia otros recursos (imágenes, fuentes, vídeos, hojas de estilo) que **se obtienen por separado**. 🔑 JavaScript **se ejecuta en el navegador**, aunque puede comunicarse con el servidor para enviar u obtener datos.

## 1.2. Cómo se identifican los recursos

### 1.2.1. URI, URL y URN [B] (d. 8)

- **URI** (*Uniform Resource Identifier*): concepto general; secuencia de caracteres que identifica un recurso.
- **URL** (*Locator*): URI que indica **dónde o cómo acceder**. Ej.: `https://www.ugr.es/`.
- **URN** (*Name*): URI que identifica mediante un **nombre dentro de un espacio de nombres**. Ej.: `urn:isbn:9780132350884`.

🔑 Toda URL y toda URN son URI. Lo contrario no es cierto. (RFC 3986 y RFC 8141.)

### 1.2.2. Anatomía de una URL [B] (d. 9)

```text
https://campus.example:8443/st/tema5.html?grupo=C#correo
└─┬─┘   └────────┬────────┘└──────┬──────┘└──┬───┘└──┬──┘
esquema   servidor:puerto        ruta     consulta fragmento
```

| Parte | Significado |
|---|---|
| **Esquema** | Mecanismo de acceso (`http`, `https`). |
| **Servidor y puerto** | Nombre de dominio y, opcionalmente, puerto. |
| **Ruta** | Localización del recurso en el servidor. |
| **Consulta** (`?`) | Parámetros que interpreta la aplicación web. |
| **Fragmento** (`#`) | Lo interpreta **solo el cliente** (p. ej. saltar a una sección). |

No todas las URL tienen puerto, consulta o fragmento. Si se omite el puerto: **443** en HTTPS y **80** en HTTP (d. 33).

⚠️ El **fragmento no se envía al servidor**. En el ejemplo, la petición HTTP/1.1 sería `GET /st/tema5.html?grupo=C HTTP/1.1`.

### 1.2.3. Direcciones absolutas y relativas [B] (d. 10)

- **Absoluta:** incluye esquema y servidor; es autosuficiente.
- **Relativa:** se resuelve a partir de una **URL base**, normalmente la del documento abierto (si el HTML no declara otra).

Base: `https://campus.example/st/tema5/index.html`

| Referencia | Regla | Resultado |
|---|---|---|
| `fig/red.png` | Parte del directorio del documento (`/st/tema5/`) | `https://campus.example/st/tema5/fig/red.png` |
| `../guia.pdf` | `..` sube un nivel | `https://campus.example/st/guia.pdf` |
| `/calendario` | La `/` inicial parte de la raíz del servidor | `https://campus.example/calendario` |

**Método de resolución:**
1. Quitar de la base el nombre del fichero (lo que sigue a la última `/`).
2. Si la referencia empieza por `/`, sustituir la ruta completa.
3. Si no, concatenarla, subiendo un nivel por cada `../`.

⚠️ `fig/red.png` y `/fig/red.png` no apuntan al mismo sitio.

## 1.3. Quién participa en el servicio

### 1.3.1. Servidor de origen y proxy directo [B] (d. 11)

🔑 **Servidor de origen:** el que tiene **autoridad** sobre el recurso: almacena el contenido o lo genera al recibir la solicitud.

Un **proxy directo** es un intermediario **del lado del cliente**. El cliente se conecta a él y este, si es necesario, establece una comunicación separada con el origen. Puede:
- controlar el acceso a sitios,
- registrar solicitudes,
- aplicar políticas de una organización,
- reutilizar copias de respuestas (**caché**).

### 1.3.2. Con proxy hay dos conexiones [B] (d. 12)

Ejemplo con HTTP/1.1 sin TLS:

| Conexión | Extremos TCP | Petición |
|---|---|---|
| Cliente – proxy | `192.0.2.10:51000` → `192.0.2.20:8080` | `GET http://web.example/guia` |
| Proxy – origen | `192.0.2.20:52000` → `192.0.2.30:80` | `GET /guia` |

Secuencia: (1) el cliente pide al proxy; (2) el proxy pide al origen si lo necesita; (3) el origen responde al proxy; (4) el proxy responde al cliente.

🔑 Son **dos conexiones TCP independientes**. Con una copia válida en caché, el proxy responde **sin consultar al origen**.

⚠️ Al proxy se le envía la **URL completa** (necesita saber a qué servidor ir); al origen, solo la **ruta**. El origen ve como IP de su interlocutor la del proxy.

### 1.3.3. Proxy inverso y pasarela [B] (d. 13)

Son intermediarios **del lado del servicio**: el cliente los ve **como si fueran el servidor**.

- **Proxy inverso:** recibe las solicitudes externas y las dirige a servidores internos. Puede **terminar TLS** (descifrar ahí la conexión), **repartir carga** y aplicar políticas de seguridad y control de acceso.
- **Gateway (pasarela):** además puede **traducir** la solicitud a otra interfaz o protocolo, y devuelve al navegador una respuesta HTTP.

| | Proxy directo | Proxy inverso / gateway |
|---|---|---|
| Actúa en nombre de | El cliente | El servicio |
| El cliente sabe que existe | Normalmente está configurado para usarlo | Cree hablar con el servidor |

## 1.4. Cómo funciona HTTP

### 1.4.1. Qué se intercambia [B] (d. 14)

- La **solicitud** dice qué se quiere hacer: **método** (operación) + **recurso** (sobre qué).
- La **respuesta** dice qué ha ocurrido: **código de estado** + contenido (si lo hay).

`GET /saludo.txt` → `200 OK` + `Hola`

### 1.4.2. Métodos [B] (d. 15)

| Método | Función | ¿Seguro? | ¿Idempotente? |
|---|---|---|---|
| `GET` | Obtener un recurso | Sí | Sí |
| `HEAD` | Obtener solo los metadatos, sin contenido | Sí | Sí |
| `POST` | Enviar datos para su procesamiento (formulario) | No | No |
| `PUT` | Crear o reemplazar un recurso | No | Sí |
| `DELETE` | Solicitar su eliminación | No | Sí |

- 🔑 **Seguro:** no solicita modificar el estado del servidor.
- 🔑 **Idempotente:** repetir la operación tiene el **mismo efecto previsto** que hacerla una vez.

**Razonamiento:** `PUT` deja el recurso con el contenido enviado, se haga 1 o 10 veces. `DELETE` lo deja eliminado. Dos `POST` de un pedido pueden crear dos pedidos.

⚠️ Idempotente no significa "misma respuesta": un segundo `DELETE` puede devolver `404`, pero el estado final es el mismo. Todo método seguro es idempotente, pero no al revés (`PUT`, `DELETE`).

### 1.4.3. Códigos de estado [B] (d. 16)

La **primera cifra** indica la familia.

| Familia | Significado | Ejemplos |
|---|---|---|
| **1xx** | Información provisional | `100 Continue` (el cliente puede seguir enviando) |
| **2xx** | Éxito | `200 OK`, `201 Created` |
| **3xx** | Redirección u otra acción | `301 Moved Permanently`, `304 Not Modified` |
| **4xx** | Problema con la solicitud | `401 Unauthorized`, `404 Not Found` |
| **5xx** | Problema del servidor | `503 Service Unavailable` |

Otros que aparecen en el tema: `403 Forbidden` y `407 Proxy Authentication Required`.

Una respuesta **puede no tener cuerpo** (p. ej. `304`).

### 1.4.4. Estructura de un mensaje HTTP/1.1 [B] (d. 17–19)

Se estudia HTTP/1.1 porque es **texto legible**. Tiene cuatro partes:

| Parte | Solicitud | Respuesta |
|---|---|---|
| Línea inicial | `MÉTODO recurso VERSIÓN` | `VERSIÓN código descripción` |
| Cabeceras | `Nombre: valor` | `Nombre: valor` |
| Línea vacía | Fin de cabeceras | Fin de cabeceras |
| Cuerpo (opcional) | Datos enviados | Datos devueltos |

Cada línea de la cabecera termina en **CRLF** (`\r\n`, retorno de carro + salto de línea).

```http
GET /saludo.txt HTTP/1.1
Host: campus.example
Accept: text/plain

```

```http
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
Content-Length: 4

Hola
```

- `Content-Type`: tipo del cuerpo y juego de caracteres.
- `Content-Length`: longitud del cuerpo **en octetos**.

⚠️ La línea vacía es obligatoria aunque no haya cuerpo.

🔎 **Revisar (d. 19):** la figura dibuja un CRLF después de `Hola`. Con `Content-Length: 4` ese CRLF **no forma parte del cuerpo**; si se enviara como contenido, la longitud sería 6.

💡 **Complemento:** `charset=utf-8` importa porque en UTF-8 un carácter puede ocupar varios octetos: `ñ` ocupa 2. `Content-Length` cuenta octetos, no caracteres.

### 1.4.5. Servidores virtuales y cabecera `Host` [B] (d. 20)

Un mismo servidor, con una **misma IP**, puede alojar varios sitios:

1. El cliente resuelve `docencia.example` o `biblioteca.example` y obtiene la misma IP (`192.0.2.30`).
2. Envía la solicitud con `Host: docencia.example`.
3. El servidor examina `Host` y elige el sitio.

🔑 La misma IP y la misma ruta `/` pueden devolver contenidos distintos.

💡 **Complemento:** la conexión TCP solo lleva IP y puerto; sin `Host` el servidor no sabría qué nombre escribió el usuario. Por eso es obligatoria en HTTP/1.1.

### 1.4.6. Cabeceras habituales [B] (d. 21)

| Cabecera | Sentido habitual | Función |
|---|---|---|
| `User-Agent` | Solicitud | Describe el programa cliente |
| `Referer` | Solicitud | Página de procedencia |
| `Authorization` | Solicitud | Credenciales |
| `Content-Type` | Respuesta | Tipo de contenido |
| `Content-Encoding` | Respuesta | Codificación aplicada (p. ej. `gzip`) |
| `Location` | Respuesta | Nueva dirección, p. ej. al redirigir |

Son ejemplos, no una lista cerrada; no todas aparecen siempre ni en ambos sentidos (`Content-Type` también puede ir en una solicitud con cuerpo).

### 1.4.7. Negociación de contenido [B] (d. 22)

El cliente indica sus preferencias:

```http
Accept: text/html, application/pdf;q=0.8
Accept-Language: es, en;q=0.5
Accept-Encoding: gzip
```

🔑 El factor $q$ expresa preferencia, con $0 \le q \le 1$, adimensional. **Si se omite, $q = 1$.**

**Ejemplo resuelto.** El servidor tiene HTML en español, HTML en inglés y PDF en español.

| Opción | $q$ de tipo | $q$ de idioma |
|---|---|---|
| HTML es | 1 | 1 |
| HTML en | 1 | 0,5 |
| PDF es | 0,8 | 1 |

HTML en español es la mejor en ambos criterios: se devuelve, posiblemente comprimida con `gzip`.

El servidor elige entre lo que **tiene disponible**; no está obligado a ofrecer todo.

💡 **Complemento:** $q=0$ significa "no aceptable".

### 1.4.8. Dónde termina el cuerpo [B] (d. 23)

Como TCP entrega un flujo de bytes sin separaciones, el receptor necesita una regla.

**a) Tamaño conocido: `Content-Length`.** Con `Content-Length: 5` se leen exactamente 5 octetos (`Hola!`).

**b) Por fragmentos: `Transfer-Encoding: chunked`.** Cada fragmento anuncia su tamaño **en hexadecimal**; un fragmento de tamaño `0` marca el final.

```text
4␍␊
Hola␍␊
1␍␊
!␍␊
0␍␊
␍␊            ← línea vacía final (si no hay tráileres)
```

El contenido reconstruido es `Hola!`. Los *tráileres* son campos que pueden enviarse tras el último fragmento.

**Método para decodificar:** leer el tamaño → convertir de hexadecimal → leer ese número de octetos → saltar el CRLF → repetir hasta `0`.

⚠️ Un tamaño `1A` significa 26 octetos, no 1. Los CRLF y los tamaños no forman parte del contenido.

💡 **Complemento:** *chunked* es útil cuando el servidor genera la respuesta sobre la marcha y no conoce el tamaño total al empezar.

### 1.4.9. Observar HTTP con `curl` [C] (d. 24)

| Orden | Qué muestra |
|---|---|
| `curl --http1.1 -i https://example.com/` | Cabeceras de respuesta y contenido |
| `curl --http1.1 -I https://example.com/` | Petición `HEAD`: solo cabeceras |
| `curl --http1.1 -v https://example.com/` | Detalles de la conexión |

En la salida se identifican versión, código de estado, cabeceras, línea en blanco y cuerpo.

🔎 **Revisar:** el texto de la diapositiva muestra `–http1.1` (un solo guion, efecto tipográfico). La opción correcta es `--http1.1`, con **dos** guiones, como aparece en su figura. `-i` e `-I` son opciones distintas.

## 1.5. Evolución de HTTP

### 1.5.1. Visión general [B] (d. 25, 31)

🔑 **La semántica no cambia** (métodos, códigos, campos). Cambian la **codificación** y el **transporte**.

| Versión | Formato | Transporte | Conexiones | Compresión de cabeceras |
|---|---|---|---|---|
| HTTP/1.0 | Texto | TCP | Habitualmente una por recurso | — |
| HTTP/1.1 | Texto | TCP | Persistente y reutilizable | — |
| HTTP/2 | Tramas binarias | TCP | Una, con multiplexación | HPACK |
| HTTP/3 | Tramas sobre QUIC | QUIC/UDP | Una, con flujos independientes | QPACK |

### 1.5.2. HTTP/1.1: conexiones persistentes [B] (d. 26)

- **HTTP/1.0:** abrir TCP → pedir → responder → cerrar. Dos recursos, dos conexiones.
- **HTTP/1.1:** conexión **persistente por defecto**; los dos recursos viajan por la misma.

⚠️ Persistente **no** implica respuestas simultáneas. HTTP/1.0 admitía extensiones de persistencia.

💡 **Complemento (útil para problemas).** Para 1 HTML y $N$ objetos pedidos **uno tras otro**, despreciando DNS, TLS y tiempos de transmisión y proceso:

$$T_{\text{no persistente}} = 2\,(N+1)\,RTT \qquad T_{\text{persistente}} = (N+2)\,RTT$$

donde $RTT$ es el tiempo de ida y vuelta (s). *Deducción:* cada conexión cuesta 1 RTT de establecimiento y cada petición-respuesta 1 RTT. Con $N=10$ y $RTT=50$ ms: 1,1 s frente a 0,6 s.

### 1.5.3. Pipelining [C] (d. 27)

Permite enviar varias solicitudes por una conexión HTTP/1.1 **sin esperar** cada respuesta.

🔑 El servidor **debe responder en el orden de las solicitudes**. Si la primera (`/informe`) es lenta, la segunda (`/icono`), aunque sea rápida, espera: es el **bloqueo de cabeza de línea** (*Head-of-Line blocking*, HoLB).

Es opcional y se ha usado poco.

### 1.5.4. HTTP/2: multiplexación [B] (d. 28)

- Una **única conexión TCP**.
- Un **flujo** es un canal lógico identificado por un número (1, 3…). Cada pareja solicitud-respuesta usa un flujo.
- Las tramas de distintos flujos se **intercalan** (F1 F3 F1 F3 F1), así que una respuesta corta puede **terminar antes** que otra iniciada antes.

### 1.5.5. Tramas binarias [C] (d. 29)

| Campo | Longitud | Función |
|---|---|---|
| Longitud | 24 bits | Tamaño de la carga |
| Tipo | 8 bits | Clase de trama |
| Flags | 8 bits | Indicadores |
| R + identificador de flujo | 1 + 31 bits | A qué flujo pertenece |

Cabecera: $24+8+8+1+31 = 72$ bits $= 9$ octetos. Carga: de 0 a $2^{24}-1 = 16\,777\,215$ octetos.

- **`HEADERS`:** campos de solicitud o respuesta, codificados con **HPACK**.
- **`DATA`:** fragmentos del contenido.

💡 **Complemento:** $2^{24}-1$ es el límite del campo; por defecto cada extremo solo acepta cargas de hasta 16 384 octetos salvo que anuncie más (RFC 9113).

⚠️ HTTP/2 **no elimina** el bloqueo a nivel **TCP**: todos los flujos comparten una secuencia de bytes que se entrega en orden.

### 1.5.6. HTTP/3 y QUIC [B] (d. 30)

Pila habitual de HTTP/2: HTTP/2 → TLS → TCP → IP. Pila de HTTP/3: HTTP/3 → QUIC (con TLS 1.3) → UDP → IP.

**QUIC** es un protocolo de transporte sobre UDP que reúne funciones que antes daban TCP y TLS:

| Función | Detalle |
|---|---|
| Conexión segura | **TLS 1.3 integrado** |
| Múltiples flujos | Independientes y fiables |
| Recuperación de pérdidas | Retransmisión por flujo |
| Control de congestión | **Compartido** por todos los flujos |

Ejemplo de la figura, flujos A y B, se pierde $A_2$:

- **HTTP/2 + TCP:** $B_2$ y $B_3$ quedan **retenidos** hasta recuperar $A_2$.
- **HTTP/3 + QUIC:** $B_2$ y $B_3$ **se entregan** mientras $A_2$ se retransmite.

⚠️ HTTP/3 evita el bloqueo **entre flujos**, pero no elimina pérdidas ni congestión. "Va sobre UDP" no significa "no es fiable": la fiabilidad la pone QUIC.

### 1.5.7. La misma petición en HTTP/2 y HTTP/3 [C] (d. 32)

| HTTP/1.1 | HTTP/2 y HTTP/3 |
|---|---|
| Método de la línea inicial | `:method: GET` |
| (implícito en la conexión) | `:scheme: https` |
| `Host: campus.example` | `:authority: campus.example` |
| Ruta de la línea inicial | `:path: /saludo.txt` |
| `Accept: text/plain` | `accept: text/plain` |
| `HTTP/1.1 200 OK` | `:status: 200` |

Los **pseudocampos** empiezan por `:`. La tabla es la vista **decodificada**: en la red viajan comprimidos (HPACK en HTTP/2, QPACK en HTTP/3). Ya no se transmite la frase `OK`.

🔎 **Revisar (d. 31–32):** se asocia `Content-Length: 5` al cuerpo `Hola`, que tiene 4 octetos. Sería 5 para `Hola!` o para `Hola` más un salto de línea (`\n`).

## 1.6. Seguridad de la comunicación web

### 1.6.1. HTTP frente a HTTPS [B] (d. 33)

| | HTTP | HTTPS |
|---|---|---|
| Protección | Ninguna | HTTP con **TLS** |
| Puerto habitual | TCP/80 | TCP/443 (HTTP/1.1 y 2); UDP/443 (HTTP/3) |
| Un observador | Lee peticiones, credenciales y datos | No puede leer el contenido |

🔑 TLS proporciona:
1. **Confidencialidad:** oculta el contenido.
2. **Integridad:** detecta modificaciones.
3. **Autenticación del servidor:** mediante su **certificado**.

⚠️ HTTPS protege la **comunicación**; no implica que el usuario esté **autenticado ni autorizado**.

💡 **Complemento:** un observador aún puede ver las IP, los puertos, el volumen de tráfico y, a menudo, el nombre del sitio.

### 1.6.2. Autenticación y autorización [B] (d. 34)

- 🔑 **Autenticación:** ¿**quién eres**? Si faltan credenciales válidas → `401`.
- 🔑 **Autorización:** ¿**puedes** acceder a esto? Si no hay permiso → `403`.

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    C->>S: GET /actas
    S-->>C: 401 Unauthorized + WWW-Authenticate
    C->>S: GET /actas + Authorization
    S-->>C: 200 OK (si está autorizado) o 403 Forbidden
```

⚠️ El nombre `401 Unauthorized` engaña: significa **falta de autenticación**.

### 1.6.3. Mecanismos de autenticación HTTP [B] (d. 35)

| | Basic | Digest | De un proxy |
|---|---|---|---|
| Desafío | `401` + `WWW-Authenticate: Basic realm="Actas"` | `401` + `WWW-Authenticate: Digest …` | `407` + `Proxy-Authenticate` |
| Respuesta del cliente | `Authorization: Basic …` | `Authorization: Digest …` | `Proxy-Authorization` |
| Qué viaja | Usuario y contraseña en **Base64** | Respuesta criptográfica a un **nonce** | Depende del esquema |

- **Nonce:** valor de un solo uso que envía el servidor como desafío. En Digest la contraseña no se envía directamente.
- `realm` nombra la zona protegida.

⚠️ **Base64 no cifra.** Basic exige HTTPS, y Digest **tampoco sustituye** a HTTPS.

💡 **Ejemplo:** `ana:demo` en Base64 es `YW5hOmRlbW8=`, reversible por cualquiera.

## 1.7. Cómo recuerda una web al usuario

### 1.7.1. HTTP no tiene estado [B] (d. 36)

🔑 Por sí mismo, HTTP **no relaciona ni recuerda** las solicitudes anteriores. `POST /carrito` y `GET /carrito` son independientes. Para mantener estado, la **aplicación** necesita un identificador, p. ej. una **cookie**.

⚠️ Una conexión persistente no es una sesión de aplicación: HTTP sigue sin estado.

### 1.7.2. La cookie de un carrito [B] (d. 37)

1. `POST /carrito` (añadir un libro).
2. El servidor crea una sesión y responde `Set-Cookie: sid=A7`.
3. El navegador la guarda y envía `Cookie: sid=A7` en `GET /carrito`.
4. El servidor busca `A7` y devuelve el carrito.

| Quién | Qué guarda |
|---|---|
| Navegador | El identificador (`sid=A7`) |
| Servidor | El estado asociado (`A7` → 1 libro) |

### 1.7.3. Atributos [B] (d. 38)

```http
Set-Cookie: sid=A7; Path=/tienda; Max-Age=3600; Secure; HttpOnly; SameSite=Lax
```

| Grupo | Atributo | Efecto |
|---|---|---|
| Dónde se envía | `Domain` | Ámbito de hosts |
| | `Path` | Rutas en las que se envía |
| Duración | `Max-Age` | Segundos de vida (3600 = 1 h) |
| | `Expires` | Fecha y hora de caducidad |
| Seguridad | `Secure` | Solo por HTTPS |
| | `HttpOnly` | Inaccesible a las API habituales de JavaScript |
| | `SameSite` | Limita el envío en solicitudes entre sitios |

- Si están `Max-Age` y `Expires`, **prevalece `Max-Age`**.
- `Set-Cookie` (respuesta) crea y fija atributos; `Cookie` (solicitud) envía solo `nombre=valor`, **sin atributos**.

### 1.7.4. Ámbito de una cookie [B] (d. 39)

Cookie recibida de `https://web.example/tienda`: `sid=A7; Path=/tienda; Secure; HttpOnly`

| Solicitud | ¿Se envía? | Motivo |
|---|---|---|
| `https://web.example/tienda/pago` | ✅ | Mismo host, subruta y HTTPS |
| `https://web.example/tienda2` | ❌ | `/tienda2` no está bajo `/tienda` |
| `https://web.example:8443/tienda` | ✅ | Las cookies **no se aíslan por puerto** |
| `https://otro.web.example/tienda` | ❌ | Sin `Domain`, solo vale para el host exacto |
| `http://web.example/tienda/pago` | ❌ | `Secure` exige HTTPS |

(Suponiendo que no ha caducado ni hay otras restricciones.)

**Método para ejercicios:** comprobar en orden **host → ruta → Secure → caducidad**. Basta que falle una.

⚠️ `HttpOnly` **no impide que el navegador envíe** la cookie; solo restringe su lectura desde JavaScript.

## 1.8. Caché: evitar descargas innecesarias

### 1.8.1. Para qué sirve [C] (d. 40)

- **Fallo de caché:** no hay copia; se pide al origen y, si las reglas lo permiten, se guarda.
- **Acierto:** hay copia reutilizable; se responde **sin consultar al origen**.

Ventajas: **menos tráfico, menor latencia y menor carga** del servidor. Una copia puede estar caducada o no corresponder a la variante pedida.

### 1.8.2. Dónde puede haber cachés [C] (d. 41)

`Navegador ↔ Proxy ↔ CDN ↔ Origen`

| Caché | Tipo | Función |
|---|---|---|
| Navegador | **Privada** | Para un solo usuario |
| Proxy | **Compartida** | Varios usuarios de una organización |
| CDN | Compartida y distribuida | Nodos próximos a los usuarios |
| Próxima al origen (proxy inverso) | Compartida | Evita que lleguen peticiones a la aplicación |

No tienen por qué existir todas.

### 1.8.3. Directivas `Cache-Control` [C] (d. 42)

| Directiva | Significado |
|---|---|
| `no-store` | **No almacenar** |
| `private` | Solo en caché privada |
| `max-age=60` | Fresca durante 60 s |
| `s-maxage=10` | Límite para cachés **compartidas**; prevalece en ellas |
| `no-cache` | Se puede almacenar, pero **hay que validar antes de reutilizar** |

⚠️ `no-cache` **no** significa "no guardar" (eso es `no-store`). Almacenar no implica poder reutilizar siempre. La cabecera `Vary` puede influir en qué variante es reutilizable.

### 1.8.4. Frescura [C] (d. 43)

🔑 **Condición:**

$$\text{edad actual} < \text{vida de frescura}$$

💡 **Complemento (forma simplificada, despreciando retardos de red):**

$$\text{edad actual} \approx \text{Age} + t_{\text{residencia}}$$

- $\text{Age}$: edad (s) con la que llega la respuesta.
- $t_{\text{residencia}}$: tiempo (s) que lleva en esta caché.
- Vida de frescura (s): `s-maxage` en cachés compartidas si existe; si no, `max-age`.

**Ejemplo resuelto.** `max-age=60`, `Age: 20`.

| Tiempo en la caché | Edad | Estado |
|---|---|---|
| 0 s | 20 s | Fresca |
| 30 s | 50 s | Fresca |
| 40 s | 60 s | **Caducada** (no cumple $60<60$) |

Le quedan $60-20 = 40$ s de frescura, no 60.

🔎 **Revisar:** las etiquetas "+30 s (de edad)" y "+40 s (de edad)" de la figura son **tiempos transcurridos en caché**; las edades son 50 y 60 s.

Una copia caducada no se borra necesariamente: puede conservarse y **validarse**.

### 1.8.5. Validación con `ETag` [C] (d. 44)

- **`ETag`:** identificador de versión de la representación, asignado por el servidor.
- **`If-None-Match`:** "envíamela solo si ya no es esta versión".

La caché tiene `/imagen.png` caducada con `ETag: "v7"` y envía:

```http
GET /imagen.png HTTP/1.1
If-None-Match: "v7"
```

| Caso | Origen responde | Caché hace | Navegador recibe |
|---|---|---|---|
| Sin cambios | `304 Not Modified` (**sin cuerpo**) | Actualiza metadatos y reutiliza su cuerpo | `200 OK` + imagen almacenada |
| Ha cambiado | `200 OK`, `ETag: "v8"` + cuerpo | Puede sustituir la copia | `200 OK` + imagen nueva |

🔑 Validar no es volver a descargar.

⚠️ En este escenario el `304` va del origen a la caché; el navegador recibe un `200`. (Si quien valida es la propia caché del navegador, es él quien recibe el `304`.)

## 1.9. Organización de los servicios web actuales

### 1.9.1. Balanceadores y granjas [C] (d. 45)

Un **balanceador** reparte solicitudes o conexiones entre los servidores de una **granja**, evita sobrecargar uno solo, puede dejar de usar un servidor caído y puede aplicar **afinidad de sesión**.

**Problema de sesión:** la 1.ª petición guarda el carrito en el servidor A; la 2.ª llega al B, que no lo encuentra.

| Solución | Idea | 💡 Contrapartida (complemento) |
|---|---|---|
| Afinidad de sesión | El mismo usuario va siempre al mismo servidor | Si cae, se pierde su sesión; reparto menos uniforme |
| Estado compartido | Sesión en base de datos o caché común | Componente adicional que debe ser fiable |

### 1.9.2. CDN [C] (d. 46)

Una **CDN** (*Content Delivery Network*) distribuye copias en nodos cercanos a los usuarios (España → nodo europeo; Japón → nodo asiático).

- **Nodo con copia válida:** la entrega directamente.
- **Sin ella:** la obtiene del origen u otra caché, puede guardarla y la entrega.

🔑 Reduce latencia y carga del origen. El nodo elegido depende de **DNS, encaminamiento y carga**: ⚠️ no siempre es el más cercano geográficamente.

### 1.9.3. Servicios de terceros [C] (d. 47)

Una misma página puede obtener el HTML de `tienda.example`, imágenes y CSS de `cdn.tienda.example` (CDN del propio operador) y vídeo o scripts de `video.proveedor.example`. Implica varios **orígenes** y puede afectar a la **seguridad y privacidad**.

---

# 2. Correo electrónico

## 2.1. Del remitente al servidor de destino

### 2.1.1. Del remitente al buzón [B] (d. 48)

| Siglas | Agente | Función |
|---|---|---|
| **MUA** | *Mail User Agent* | Cliente de correo del usuario: redacta, envía y lee |
| **MSA** | *Mail Submission Agent* | Servidor que **acepta** el mensaje del cliente |
| **MTA** | *Mail Transfer Agent* | Servidor que **transfiere** el correo por SMTP; puede **encolar** mensajes |
| **MDA** | *Mail Delivery Agent* | Realiza la **entrega final** al buzón |

```mermaid
flowchart LR
    U[Remitente] --> A[MUA] --> B[MSA] --> C[MTA] --> C2[MTA] --> D[MDA] --> E[(Buzón)]
    E -->|IMAP o POP3| F[MUA del destinatario]
```

🔑 **SMTP presenta y transfiere mensajes hasta el buzón; IMAP y POP3 permiten al destinatario acceder al correo almacenado.**

💡 **Complemento:** es un servicio de **almacenar y reenviar**: emisor y receptor no necesitan estar conectados a la vez, porque los servidores guardan el mensaje (cola y buzón). Son funciones: un mismo software puede hacer varias.

### 2.1.2. Direcciones y destinatarios [B] (d. 49)

`luis@example.net`:
- **Parte local** (`luis`): identifica el buzón o destinatario dentro del dominio.
- **Dominio** (`example.net`): permite localizar el servicio receptor mediante DNS.

El nombre visible (`Ana Ruiz <ana@example.org>`) es **descriptivo**: no determina el encaminamiento.

| | Grupo en `To` | Lista de distribución |
|---|---|---|
| Ejemplo | `To: Equipo: Luis <luis@example.net>, Eva <eva@example.net>;` | `To: equipo@example.net` |
| Quién reparte | Los miembros figuran explícitamente | El **servidor de la lista** redistribuye |
| ¿Destinatarios visibles? | Sí | No |

⚠️ Los destinatarios visibles en `To` **no tienen por qué coincidir** con los efectivos del transporte SMTP, identificados con `RCPT TO`.

### 2.1.3. Cómo encuentra el servidor el destino: MX [B] (d. 50)

```text
example.net.      IN  MX 10  mx1.example.net.
example.net.      IN  MX 20  mx2.example.net.
mx1.example.net.  IN  A      192.0.2.25
```

**Procedimiento:**
1. El MTA emisor consulta en DNS los **registros MX** del dominio.
2. Elige el de **menor preferencia** (10 antes que 20). 🔑 Menor número = mayor prioridad.
3. Resuelve su dirección IP (A/AAAA): `192.0.2.25`.
4. Transfiere el correo por **SMTP, TCP/25**.
5. Si no responde, puede **probar otro MX** o **conservar el mensaje en cola** y reintentar más tarde.

| Caso especial | Significado |
|---|---|
| **MX implícito** (no hay registros MX) | Se intenta la entrega usando el propio dominio como destino |
| **MX nulo** (`MX 0 .`) | El dominio declara que **no acepta correo** |

⚠️ No confundas "sin MX" (se intenta entregar) con "MX nulo" (no se debe entregar). El MX apunta a un **nombre**, no a una IP.

### 2.1.4. Protocolos y puertos [B] (d. 51)

| Fase | Entre | Protocolo y puerto |
|---|---|---|
| 1. **Presentación** | MUA → MSA | SMTP: **587 STARTTLS** o **465 TLS implícito**, normalmente con autenticación |
| 2. **Transferencia** | MTA → MTA | SMTP: **TCP/25**, quizá en varios saltos |
| 3. **Acceso al buzón** | Cliente → servidor del buzón | IMAP / POP3 / HTTPS (webmail). **La consulta la inicia el cliente** |

🔑 El servidor de envío controla **qué clientes** pueden presentar mensajes y **hacia qué destinos** puede reenviarlos, para no ser un ***relay* abierto** (un servidor que reenvía correo de cualquiera a cualquiera).

### 2.1.5. Inicio de una sesión ESMTP [B] (d. 52)

```text
(conexión TCP al puerto 25)
S: 220 mx.example.net ESMTP ready
C: EHLO mx.example.org
S: 250-mx.example.net
S: 250-SIZE 10485760
S: 250-STARTTLS
S: 250 8BITMIME
```

| Elemento | Significado |
|---|---|
| `220` | Servidor preparado |
| `HELO` | Saludo del SMTP básico |
| `EHLO` | Saludo de ESMTP: anuncia el host del cliente y **pide las extensiones** |
| `250-` | Respuesta correcta y **quedan más líneas** |
| `250 ` (con espacio) | **Última** línea |
| `SIZE 10485760` | Tamaño máximo aceptado: 10 485 760 octetos (≈ 10 MiB) |

⚠️ `EHLO` **no autentica** al remitente.

### 2.1.6. Negociación del sobre [B] (d. 53)

```text
C: MAIL FROM:<ana@example.org>
S: 250 OK
C: RCPT TO:<luis@example.net>
S: 250 OK
C: RCPT TO:<eva@example.net>
S: 550 No such user
C: DATA
S: 354 End data with <CRLF>.<CRLF>
```

- `MAIL FROM` y `RCPT TO` forman el **sobre SMTP**, usado para la entrega.
- `250`: aceptado; `550`: rechazo permanente (usuario inexistente); `354`: listo para recibir el contenido.

🔑 SMTP negocia **cada destinatario por separado**: el rechazo de Eva **no impide** entregar a Luis.

⚠️ No confundas el sobre con las cabeceras `From` y `To`, que van **dentro** del contenido.

### 2.1.7. Contenido y confirmación [B] (d. 54)

```text
C: From: Ana <ana@example.org>
C: To: Luis <luis@example.net>
C: Date: Thu, 19 Nov 2026 10:00:00 +0100
C: Subject: Apuntes
C:
C: Ya estan disponibles.
C: .
S: 250 Queued as B172
C: QUIT
S: 221 Bye
```

El contenido enviado tras `DATA` tiene **cabeceras**, una **línea vacía** y el **cuerpo**. Termina con `<CRLF>.<CRLF>`.

🔑 **Dot-stuffing:** si una línea del cuerpo empieza por punto, el emisor envía **dos** (`.Inicio` → `..Inicio`) para que no se interprete como el final.

💡 El receptor elimina el punto añadido.

### 2.1.8. Respuestas y notificaciones [B] (d. 55)

| Familia | Significado | Ejemplo |
|---|---|---|
| **2xx** | Éxito | `250 OK` |
| **3xx** | Continuar: se espera más información | `354` |
| **4xx** | Fallo **temporal**: se puede reintentar | `450 Mailbox busy` |
| **5xx** | Fallo **permanente** | `550 No such user` |

⚠️ Un `250` tras `DATA` indica que el servidor **ha aceptado** el mensaje; **no garantiza** que esté en el buzón.

| | **DSN** (*Delivery Status Notification*) | **MDN** (*Message Disposition Notification*) |
|---|---|---|
| La genera | La infraestructura (servidores SMTP) | El **cliente de correo** del destinatario |
| Informa de | Entrega, retraso o fallo | Que el mensaje se mostró |
| Límite | Es sobre la **entrega** | **No demuestra lectura humana** |

`EHLO` anuncia extensiones como `AUTH` (autenticación), `DSN` (notificaciones de entrega) o `DELIVERBY` (entrega antes de una fecha/hora). Las capacidades **pueden cambiar tras `STARTTLS`**, por lo que se repite `EHLO`.

## 2.2. Contenido y acceso al buzón

### 2.2.1. Quién envía y quién recibe las respuestas [B] (d. 56)

```text
From: Ana <ana@example.org>
Sender: Lista de clase <lista@example.org>
To: Clase <clase@example.org>
Reply-To: clase@example.org
Return-Path: <avisos+luis=example.net@example.org>
```

| Campo | Indica |
|---|---|
| `From` | La **autora** (Ana) |
| `Sender` | El agente que **transmite** (la lista), puede ser distinto del autor |
| `To` | Destinatario visible |
| `Reply-To` | Adónde se propone **responder** |
| `Return-Path` | Dirección de retorno para las **notificaciones de fallo (DSN)** |

- Si Luis pulsa "Responder", va a `Reply-To`.
- Si la entrega a Luis falla, la DSN va a `Return-Path`.
- **VERP** (*Variable Envelope Return Path*): la lista **codifica el destinatario en la dirección de retorno** (`avisos+luis=example.net@…`) para saber qué entrega falló.

⚠️ Las direcciones visibles no son necesariamente las que usa SMTP.

### 2.2.2. Interpretar las cabeceras [B] (d. 57)

```text
Received: from mx2.example.net (mx2.example.net [198.51.100.25])
    by mail.ugr.es (Postfix) with ESMTP id 4F3A2C8
    for <luis@ugr.es>; Thu, 19 Nov 2026 10:24:37 +0100
Received: from pc-ana.example.org (203.0.113.10)
    by mx2.example.net (Postfix) with ESMTP id 7D91F4
    for <luis@ugr.es>; Thu, 19 Nov 2026 10:23:54 +0100
Date: Thu, 19 Nov 2026 10:23:50 +0100
Message-ID: <af3c9e72@example.org>
From: Ana Pérez <ana@example.org>
To: luis@ugr.es
Cc: eva@ugr.es
Subject: =?UTF-8?Q?Pr=C3=A1cticas?=
```

| Campo | Cómo interpretarlo |
|---|---|
| `Received` | Cada salto entre MTA. **El más reciente arriba**: el recorrido se lee **de abajo arriba** |
| `Date` | Fecha y hora de origen **declarada** |
| `Message-ID` | Identificador globalmente único, puesto normalmente por el MUA u otro agente de origen |
| `To` / `Cc` / `Bcc` | Principales / copia visible / copia oculta (no aparece en lo que reciben los demás) |
| `Subject` | Asunto; el texto no ASCII se codifica según **RFC 2047** |

**Ejemplo resuelto:** reconstruye el recorrido. De abajo arriba: `pc-ana` → `mx2.example.net` (10:23:54) → `mail.ugr.es` (10:24:37). El salto entre ambos registros tarda 43 s.

`=?UTF-8?Q?Pr=C3=A1cticas?=` = juego de caracteres UTF-8, codificación Q → **Prácticas** (`C3 A1` es `á`).

💡 **Complemento:** las cabeceras pueden falsificarse; solo son fiables los `Received` añadidos por servidores de confianza.

### 2.2.3. MIME: tipos y codificación [B] (d. 58)

**MIME** extiende el correo para transportar texto, HTML, imágenes y archivos, indicando **formato, codificación y presentación**.

```text
Content-Type: text/plain; charset=utf-8
Content-Transfer-Encoding: quoted-printable
Content-Disposition: inline
```

**`Content-Type`: qué es** (`charset` indica la codificación de caracteres):
`text/plain`, `text/html`, `image/*`, `audio/*`, `video/*`, `application/*` (p. ej. `application/pdf`), `message/rfc822` (un correo completo como adjunto).

**`Content-Transfer-Encoding`: cómo se transmite:**

| Valor | Significado |
|---|---|
| `base64` | Datos binarios como caracteres ASCII (adjuntos) |
| `quoted-printable` | Algunos octetos como `=HH`; el texto ASCII sigue legible (`Prácticas` → `Pr=C3=A1cticas`) |
| `7bit` | Solo ASCII (antigua y muy soportada) |
| `8bit` | Octetos de 8 bits; no siempre aceptados |
| `binary` | Binario directo (poco usado) |

**`Content-Disposition`: cómo presentarlo:** `inline` (dentro del mensaje), `attachment` (archivo adjunto), con `filename` como nombre sugerido.

⚠️ Ni Base64 ni quoted-printable **cifran ni protegen**.

### 2.2.4. Varias representaciones [B] (d. 59)

```text
MIME-Version: 1.0
Content-Type: multipart/alternative; boundary="st5"

--st5
Content-Type: text/plain; charset=utf-8

Apuntes disponibles.
--st5
Content-Type: text/html; charset=utf-8

<p>Apuntes <b>disponibles</b>.</p>
--st5--
```

- `--st5` separa partes; `--st5--` marca el **final**.
- `multipart/alternative`: **el mismo contenido** en dos formas. El cliente **elige una**; no son dos correos ni se muestran seguidas.

### 2.2.5. Archivos adjuntos [B] (d. 60)

```text
Content-Type: multipart/mixed; boundary="limite"

--limite
Content-Type: text/plain; charset=utf-8

Adjunto el fichero.
--limite
Content-Type: application/octet-stream
Content-Disposition: attachment; filename="muestra.bin"
Content-Transfer-Encoding: base64

AAEC
--limite--
```

| Tipo | Agrupa |
|---|---|
| `multipart/alternative` | Representaciones del mismo contenido |
| `multipart/mixed` | Partes independientes (texto y adjuntos) |
| `multipart/related` | Contenidos relacionados (HTML e imágenes que referencia) |

**Ejemplo resuelto: por qué `00 01 02` es `AAEC`.**

1. 24 bits: `00000000 00000001 00000010`.
2. Grupos de 6: `000000 000000 000100 000010`.
3. Valores: 0, 0, 4, 2.
4. Alfabeto Base64 (0–25 `A–Z`, 26–51 `a–z`, 52–61 `0–9`, 62 `+`, 63 `/`): `AAEC`.

💡 **Complemento:** para $n$ octetos salen $L = 4\lceil n/3\rceil$ caracteres (con relleno `=`, sin saltos de línea): los binarios crecen aproximadamente un 33 %.

### 2.2.6. POP3 frente a IMAP [B] (d. 61)

| | **POP3** (recuperación) | **IMAP** (gestión y sincronización) |
|---|---|---|
| Mensajes | El cliente los recupera y puede guardarlos localmente | Mensajes y estado en el **servidor** |
| En el servidor | Configurable: dejar copia o borrar | Permanecen y se gestionan allí |
| Varios dispositivos | Sincronización limitada | Comparten carpetas y banderas |
| Descarga parcial | — | Sí (solo cabeceras o un adjunto) |
| Puertos | **110**; TLS implícito **995** | **143**; TLS implícito **993** |

**Pregunta típica:** lees un correo en el ordenador; ¿aparece leído en el móvil? Con IMAP, **normalmente sí**; con POP3, **no necesariamente**.

Ninguno sirve para enviar: eso es SMTP.

### 2.2.7. POP3: los tres estados [B] (d. 62)

```mermaid
stateDiagram-v2
    [*] --> AUTHORIZATION: conexión TCP, +OK
    AUTHORIZATION --> TRANSACTION: USER y PASS correctos
    TRANSACTION --> UPDATE: QUIT
    UPDATE --> [*]: aplica borrados y cierra
```

```text
S: +OK mailbox ready
C: USER ana
S: +OK
C: PASS ******
S: +OK
C: LIST 1
S: +OK 1 240
```

`LIST 1` devuelve número de mensaje y **tamaño en octetos** (240). Las credenciales deben protegerse con TLS. El servidor puede **bloquear el buzón** durante la transacción para evitar accesos concurrentes.

### 2.2.8. POP3: recuperar y eliminar [B] (d. 63)

```text
C: RETR 1
S: +OK 240 octets
S: (contenido del mensaje)
S: .
C: DELE 1
S: +OK marked
C: QUIT
S: +OK goodbye
```

| Orden | Efecto |
|---|---|
| `RETR` | **Descarga**; el mensaje sigue en el buzón |
| `DELE` | Solo **marca** para borrar |
| `RSET` | **Cancela** las marcas |
| `QUIT` | Entra en **UPDATE** y el servidor intenta borrar lo marcado |

La respuesta multilínea de `RETR` termina con una línea que solo tiene un punto.

⚠️ Si la conexión se interrumpe **antes de `QUIT`**, no se entra en UPDATE y **no se borra nada**.

### 2.2.9. IMAP: gestión y sincronización [B] (d. 64)

Fases: **autenticación** (`LOGIN`) → **selección del buzón** (`SELECT INBOX`) → **operaciones** (`SEARCH`, `FETCH`, `STORE`…).

| Bandera | Significado |
|---|---|
| `\Seen` | Leído |
| `\Answered` | Respondido |
| `\Flagged` | Marcado como importante |
| `\Draft` | Borrador |
| `\Deleted` | Marcado para borrado (se elimina con `EXPUNGE`) |

🔑 **Número de secuencia frente a UID:**

| Mensaje | Antes: sec. / UID | Tras `EXPUNGE` de B: sec. / UID |
|---|---|---|
| A | 1 / 480 | 1 / 480 |
| B | 2 / 481 | eliminado |
| C | 3 / 482 | **2** / 482 |

El número de secuencia es la **posición** actual y cambia; el **UID** no cambia mientras no se modifique **UIDVALIDITY**. Para identificar un mensaje de forma persistente se usa **buzón + UIDVALIDITY + UID**.

### 2.2.10. IMAP: buscar y consultar [B] (d. 65)

```text
C: A1 UID SEARCH UNSEEN
S: * ESEARCH (TAG "A1") UID COUNT 1 ALL 482
S: A1 OK SEARCH completed
C: A2 UID FETCH 482 (FLAGS RFC822.SIZE)
S: * 7 FETCH (UID 482 FLAGS () RFC822.SIZE 240)
S: A2 OK FETCH completed
```

| Elemento | Significado |
|---|---|
| `A1`, `A2` | **Etiquetas** que relacionan cada orden con su respuesta final |
| `*` | Respuesta **no etiquetada** (resultados) |
| `UNSEEN` | Mensajes no leídos |
| `ESEARCH` | Respuesta de búsqueda de IMAP4rev2; `COUNT 1` resultado, `ALL 482` su UID |
| `7` | Número de **secuencia** actual (no es el UID) |
| `FLAGS ()` | Ninguna bandera |
| `RFC822.SIZE 240` | Tamaño: 240 octetos |

🔑 Se obtienen metadatos **sin descargar el cuerpo**.

### 2.2.11. IMAP: recuperar partes y eliminar [B] (d. 66)

```text
C: A3 UID FETCH 482 BODY.PEEK[HEADER.FIELDS (SUBJECT)]
S: * 7 FETCH (UID 482 BODY[HEADER.FIELDS (SUBJECT)] {20}
S: Subject: Apuntes
S:
S: )
S: A3 OK FETCH completed
```

- `BODY.PEEK` recupera **sin poner `\Seen`**.
- `HEADER.FIELDS (SUBJECT)` pide solo el asunto.
- `{20}` anuncia 20 octetos: `Subject: Apuntes` (16) + CRLF (2) + línea vacía CRLF (2).
- `BODY[]` puede recuperar el mensaje completo (`BODY.PEEK[]` sin marcarlo); `FULL` pide metadatos y estructura, no necesariamente el contenido completo.

**Borrado en dos pasos:**
```text
UID STORE 482 +FLAGS (\Deleted)     ← marca; sigue almacenado
EXPUNGE                             ← elimina definitivamente
```

⚠️ `EXPUNGE` elimina **todos** los marcados `\Deleted` del buzón seleccionado, no solo el último.

## 2.3. Confianza y seguridad

### 2.3.1. TLS y cifrado extremo a extremo [B] (d. 67)

```text
TLS:   Remitente ═🔒═ MTA A ═🔒═ MTA B ═🔒═ Receptor    (los MTA ven el contenido)
E2E:   Remitente ──[contenido cifrado]── MTA A ── MTA B ── Receptor
```

| | TLS | Extremo a extremo |
|---|---|---|
| Protege | Cada conexión | El contenido, desde origen hasta destino |
| Intermediarios | Pueden acceder al contenido | Transportan sin poder leer |

| Mecanismo E2E | Base de confianza | Ofrece |
|---|---|---|
| **S/MIME** | Certificados X.509 | Cifrado y firma digital |
| **OpenPGP** | Clave pública (*web of trust*) | Cifrado y firma digital |

⚠️ El cifrado extremo a extremo **no protege necesariamente los metadatos** (`From`, `To`, `Cc`).

### 2.3.2. SPF, DKIM y DMARC [B] (d. 68)

| Mecanismo | Pregunta | Cómo |
|---|---|---|
| **SPF** | ¿Está autorizada **esta IP**? | Registro DNS **TXT**; respecto al **dominio del sobre** |
| **DKIM** | ¿Es válida la **firma**? | Firma digital verificada con la clave pública publicada en DNS |
| **DMARC** | ¿**Coinciden** los dominios? | Exige que SPF **o** DKIM esté **alineado** con el dominio del `From` visible y aplica una política |

| Política | Solicita |
|---|---|
| `p=none` | Supervisar sin tratamiento especial |
| `p=quarantine` | Cuarentena (p. ej. spam) |
| `p=reject` | Rechazar los mensajes que fallen DMARC |

**Método:** DMARC pasa si (SPF válido **y** alineado) **o** (DKIM válido **y** alineado).

**Ejemplo resuelto** (`From: …@banco.example`):

| Caso | SPF (dominio) | DKIM (dominio) | DMARC |
|---|---|---|---|
| A | pasa (`banco.example`) | falla | ✅ |
| B | pasa (`malo.example`) | pasa (`malo.example`) | ❌ sin alineación |
| C | falla | pasa (`banco.example`) | ✅ |

⚠️ Superar DMARC **no garantiza** que el correo sea legítimo ni libre de *phishing*.

---

# 3. Acceso remoto a otros sistemas

Idea guía de este bloque: en cada protocolo distingue **quién escucha, quién abre la conexión y qué tramo se protege**.

## 3.1. Telnet

### 3.1.1. Terminal virtual [C] (d. 69)

**Telnet** permite usar un sistema remoto desde un terminal, por **TCP/23**.

- **NVT** (*Network Virtual Terminal*): representación **común** de terminal, independiente de los sistemas reales; estandariza caracteres y secuencias de control.
- **Control y datos viajan por el mismo flujo.** El octeto **255 = IAC** (*Interpret As Command*) introduce una orden. Para enviar el dato 255 se **duplica** (`255 255`).

Negociación del eco:

```text
S → C: IAC WILL ECHO     (ofrezco hacer el eco)
C → S: IAC DO ECHO       (acepto que lo hagas)
C → S: "a"
S → C: "a"               (eco; así se muestra en pantalla)
```

⚠️ Telnet básico **no cifra**: usuario, contraseña y datos pueden observarse.

### 3.1.2. Opciones y órdenes de control [C] (d. 70)

| Comando | Significado |
|---|---|
| `IAC WILL X` | Estoy dispuesto a realizar la opción X |
| `IAC WONT X` | No la realizaré |
| `IAC DO X` | Solicito que **tú** la realices |
| `IAC DONT X` | Solicito que no la realices |

| Opción | Función |
|---|---|
| `ECHO` | Quién muestra los caracteres |
| `BINARY` | Datos de 8 bits sin conversión |
| `TERMINAL-TYPE` | Tipo de terminal (`xterm`, `vt100`…) |
| `LINEMODE` | Edición local de la línea, en vez de carácter a carácter |

| Orden | Función | Orden | Función |
|---|---|---|---|
| `IP` | Interrumpir proceso | `EC` | Borrar último carácter |
| `AO` | Abortar salida | `EL` | Borrar línea |
| `BRK` | Señal de interrupción (*break*) | `AYT` | ¿Sigues ahí? |

### 3.1.3. Telnet frente a SSH [C] (d. 71)

| Característica | Telnet (TCP/23) | SSH (TCP/22) |
|---|---|---|
| Confidencialidad | No | Sí |
| Integridad criptográfica | No | Sí |
| Identidad del servidor | Sin verificación criptográfica propia | **Clave de host** |
| Acceso | Terminal NVT | Sesiones y canales (varios servicios) |

## 3.2. FTP

### 3.2.1. Control y datos separados [C] (d. 72)

| | Canal de **control** | Canal de **datos** |
|---|---|---|
| Lleva | Órdenes y respuestas | Archivos y **listados** |
| Puerto | TCP/21 | Conexión TCP independiente |
| Duración | Toda la sesión | **Una por transferencia** |

- **PI** (*Protocol Interpreter*): intercambia órdenes y respuestas.
- **DTP** (*Data Transfer Process*): gestiona la transferencia por el canal de datos.

El cliente siempre inicia el control. Quién inicia los datos depende del modo. FTP básico **no cifra** órdenes, credenciales ni contenido.

### 3.2.2. Modo activo [C] (d. 73)

🔑 El cliente **escucha**; el **servidor inicia** la conexión de datos, desde su **TCP/20**.

```text
C → S: PORT 192,0,2,5,12,0
S → C: 200 PORT command successful
C → S: RETR informe.pdf
S → C: 150 Opening data connection
S ⇒ C: conexión TCP de datos  (servidor:20 → cliente:3072)
S → C: 226 Transfer complete
```

`PORT h1,h2,h3,h4,p1,p2`: los cuatro primeros son la IPv4 del cliente; los dos últimos, el puerto:

$$\text{puerto} = 256\,p_1 + p_2$$

donde $p_1$ es el octeto alto y $p_2$ el bajo (cada uno de 0 a 255). Aquí $256\cdot12+0 = 3072$, en la IP `192.0.2.5`.

**Problema:** un NAT o cortafuegos en el cliente puede bloquear la conexión **entrante**.

### 3.2.3. Modo pasivo [C] (d. 74)

🔑 El **servidor escucha** y anuncia dónde; el **cliente inicia** ambas conexiones.

```text
C → S: EPSV
S → C: 229 Entering Extended Passive Mode (|||50000|)
C ⇒ S: conexión TCP de datos al puerto 50000
C → S: RETR informe.pdf
S → C: 150 Opening data connection
S ⇒ C: contenido (por el canal de datos)
S → C: 226 Transfer complete
```

| | `PASV` (RFC 959) | `EPSV` (RFC 2428) |
|---|---|---|
| Respuesta | `227 (h1,h2,h3,h4,p1,p2)` | `229 (\|\|\|puerto\|)` |
| Anuncia | IPv4 y puerto | **Solo el puerto** |
| IP | IPv4 | IPv4 e IPv6 |

| | **Activo** | **Pasivo** |
|---|---|---|
| Quién escucha los datos | Cliente | Servidor |
| Quién inicia los datos | Servidor | Cliente |
| Negociación | `PORT` / `EPRT` | `PASV` / `EPSV` |
| Posible dificultad | NAT/cortafuegos del **cliente** | Cortafuegos del **servidor** |

### 3.2.4. Comandos y respuestas [C] (d. 75)

| Operación | Comandos |
|---|---|
| Autenticación | `USER`, `PASS` |
| Tipo de transferencia | `TYPE A` (ASCII), `TYPE I` (binario) |
| Navegación | `PWD`, `CWD` |
| Listar | `LIST` |
| Descargar / subir | `RETR` / `STOR` |
| Control | `ABOR`, `QUIT` |

| Código | Significado |
|---|---|
| `150` | Se va a iniciar la transferencia |
| `221` | Cierre del control |
| `226` | Transferencia finalizada |
| `230` | Autenticado |
| `331` | Falta la contraseña |
| `425` | No se puede abrir la conexión de datos |

Primera cifra: **1** preliminar, **2** satisfactoria, **3** se necesita más información, **4** error transitorio, **5** permanente (p. ej. `530`).

⚠️ La secuencia de ejemplo de esta diapositiva omite `PORT`/`PASV` para simplificar.

### 3.2.5. Comandos adicionales y acceso anónimo [C] (d. 76)

| Comando | Función | Comando | Función |
|---|---|---|---|
| `DELE` | Borrar archivo | `TYPE A` / `TYPE I` | Representación ASCII / binaria |
| `MKD` / `RMD` | Crear / borrar directorio | `MODE S` | Flujo continuo |
| `SYST` | Consultar sistema remoto | `MODE B` | Por bloques |
| `NOOP` | No hacer nada | `MODE C` | Comprimido |

```text
C: USER anonymous
S: 331 Password required
C: PASS invitado@example.org
S: 230 Login successful
```

El servidor debe **permitir** el acceso anónimo y puede limitarlo (p. ej. a listar y descargar).

⚠️ En `DELE`: en FTP borra el archivo; en POP3 solo **marca** un mensaje.

### 3.2.6. Descarga completa en modo pasivo [C] (d. 77)

| Paso | Mensajes | Fase |
|---|---|---|
| 1 | `220 FTP ready` | Saludo |
| 2–5 | `USER ana` → `331`; `PASS demo` → `230` | Autenticación |
| 6–7 | `TYPE I` → `200` | Tipo binario |
| 8–9 | `PASV` → `227 (192,0,2,30,7,232)` | Negociación |
| 10–11 | `RETR guia.pdf` → `150` | Solicitud |
| — | Transferencia por el canal de datos | Datos |
| 12 | `226` | Fin |
| Final | `QUIT` → `221` | Cierre |

**Cálculo:** IP `192.0.2.30`; puerto $= 256\cdot7+232 = 2024$. El cliente conecta a `192.0.2.30:2024`. La conexión de datos se cierra al acabar; la de control sigue hasta `QUIT`.

## 3.3. SSH y transferencia segura

### 3.3.1. Fases y autenticación [C] (d. 78)

| Fase | RFC | Hace |
|---|---|---|
| 1. **Transporte** | 4253 | Negocia algoritmos y claves, **autentica al servidor** (clave de host); confidencialidad e integridad |
| 2. **Autenticación del usuario** | 4252 | El cliente demuestra la identidad del usuario (contraseña, clave pública u otro) |
| 3. **Conexión** | 4254 | **Multiplexa canales**: terminal, subsistema SFTP, reenvío de puertos |

🔑 Hay **dos autenticaciones distintas y sucesivas**: primero la del servidor (verificando su clave de host, p. ej. en `known_hosts`), después la del usuario.

El tráfico se protege con cifrado y **MAC** (código de autenticación de mensajes) o con cifrado autenticado (**AEAD**), según lo negociado.

💡 **Complemento:** en la primera conexión comprueba la huella de la clave de host por un canal fiable; si cambia más adelante, investiga antes de aceptar (puede ser un intermediario).

### 3.3.2. Autenticación por clave pública [C] (d. 79)

1. Se copia la **clave pública** al servidor.
2. El servidor la guarda en **`authorized_keys`**.
3. El servidor envía un reto o datos de sesión.
4. El cliente **firma** con su **clave privada**.
5. El servidor **verifica** la firma con la pública.
6. Si es correcta, el usuario queda autenticado.

Crear las claves: `ssh-keygen -t ed25519`.

| Clave | Autentica | Se anota en |
|---|---|---|
| De **host** | Al servidor | `known_hosts` (cliente) |
| De **usuario** | Al usuario | `authorized_keys` (servidor) |

🔑 **La clave privada nunca se envía.** Puede protegerse con frase de paso y gestionarse con **`ssh-agent`**.

### 3.3.3. SSH, SCP y SFTP [C] (d. 80)

```bash
ssh ana@practicas.example                       # terminal remoto
scp guia.pdf ana@practicas.example:material/    # copia directa
sftp ana@practicas.example                      # sesión interactiva
```
```text
sftp> put guia.pdf          (subir)
sftp> get resultados.txt    (descargar)
sftp> bye
```

Los tres usan SSH (TCP/22). SFTP permite además listar, borrar y organizar. En **OpenSSH 9.0 y posteriores, `scp` usa SFTP por defecto**, con la misma sintaxis.

⚠️ En `scp`, sin los `:` el destino se toma como un fichero **local**.

### 3.3.4. FTP, FTPS y SFTP [C] (d. 81)

| | FTP | FTPS | SFTP |
|---|---|---|---|
| Seguridad | Sin cifrado | TLS | SSH |
| Puerto | TCP/21 | 21 (explícito) o 990 (implícito) | TCP/22 |
| Conexiones | Control + datos | Control + datos | **Una** |
| Modos activo/pasivo | Sí | Sí | **No** |
| Autenticación del servidor | No criptográfica | Certificado TLS | Clave de host |

FTPS explícito:

```text
C: AUTH TLS          → S: 234 (se negocia TLS)
C: PBSZ 0            → S: 200
C: PROT P            → S: 200
```

`AUTH TLS` protege el **control**; `PROT P` pide proteger también los **datos**.

💡 **Complemento:** `PBSZ 0` es un paso previo obligatorio antes de `PROT`.

⚠️ **SFTP no es FTP sobre SSH ni FTPS.** Es otro protocolo, sin `PORT`, `PASV` ni conexión de datos aparte.

## 3.4. Túneles y aplicaciones gráficas

### 3.4.1. Reenvío local `-L` [C] (d. 82)

```bash
ssh -N -L 127.0.0.1:5110:buzon.example:110 ana@salto.example
```

| Parámetro | Función |
|---|---|
| `-N` | No ejecutar orden remota |
| `-L` | Reenvío **local** |
| `127.0.0.1:5110` | Dónde **escucha** el cliente SSH |
| `buzon.example:110` | Destino al que conecta el **servidor SSH** |
| `ana@salto.example` | Usuario y servidor SSH |

```text
Cliente POP3 → 127.0.0.1:5110 [cliente SSH] ══cifrado══ [salto.example] → buzon.example:110
              (local, sin SSH)                                        (sin protección SSH)
```

⚠️ SSH cifra **solo** el tramo entre el cliente SSH y `salto.example`.

### 3.4.2. Reenvío remoto `-R` [C] (d. 83)

```bash
ssh -N -R 127.0.0.1:8000:127.0.0.1:8080 ana@salto.example
```

```text
Proceso en salto → 127.0.0.1:8000 [servidor SSH] ══cifrado══ [cliente SSH] → 127.0.0.1:8080 (web local)
```

El primer par (`127.0.0.1:8000`) es donde escucha el **servidor SSH**; el segundo (`127.0.0.1:8080`), el servicio en el **equipo local**.

| | `-L` | `-R` |
|---|---|---|
| Dónde se escucha | Cliente SSH (local) | Servidor SSH |
| Quién conecta con el destino | Servidor SSH | Cliente SSH |
| Uso habitual | Llegar desde local a un servicio remoto | Ofrecer al remoto un servicio local |

**Método para cualquier túnel** `[escucha]:puerto:[destino]:puerto`:
1. `-L` o `-R` decide quién **escucha**.
2. El primer par es la escucha.
3. El segundo par se interpreta **desde el otro extremo** del túnel.

⚠️ Con escucha en `127.0.0.1`, solo acceden procesos de esa misma máquina.

### 3.4.3. Aplicaciones gráficas: X11 *forwarding* [C] (d. 84)

**X11** (*X Window System*) comunica las aplicaciones gráficas con un **servidor de visualización**. SSH permite ejecutar la aplicación en remoto y ver la ventana en local.

| Equipo | Papel X11 |
|---|---|
| **Local** (tu pantalla) | **Servidor** X11 |
| **Remoto** (ejecuta `xclock`) | **Cliente** X11 |

⚠️ Los papeles están "invertidos" respecto a SSH: el servidor SSH es el cliente X11.

```bash
ssh -X usuario@servidor   # con restricciones (recomendado)
ssh -Y usuario@servidor   # de confianza: menos restricciones, más riesgo
```

**Requisitos:** servidor X en el cliente (Xorg, Xming, VcXsrv), opción `X11Forwarding` en el servidor SSH y la aplicación instalada allí.

---

# 4. Síntesis, ejercicios y glosario

## 4.1. Comparación de los tres servicios (d. 85)

| Aspecto | WWW | Correo | Acceso remoto |
|---|---|---|---|
| Objetivo | Consultar recursos | Enviar y recibir mensajes | Ejecutar órdenes y transferir archivos |
| Identificación | URI | Dirección de correo | Host, cuenta y servicio |
| Funcionamiento | Petición/respuesta, cachés | Transferencia entre agentes y buzones | Sesiones remotas y transferencias |
| Protocolos | HTTP, HTTPS | SMTP, POP3, IMAP | Telnet, SSH, FTP, FTPS, SFTP |
| Seguridad | HTTPS (TLS) | TLS y extremo a extremo | SSH o FTPS; Telnet y FTP sin cifrado |

## 4.2. Puertos

| Servicio | Puerto | Servicio | Puerto |
|---|---|---|---|
| HTTP | TCP 80 | SMTP entre MTA | TCP 25 |
| HTTPS (1.1, 2) | TCP 443 | SMTP presentación | TCP 587 / 465 |
| HTTP/3 | UDP 443 | IMAP / TLS | TCP 143 / 993 |
| SSH, SCP, SFTP | TCP 22 | POP3 / TLS | TCP 110 / 995 |
| Telnet | TCP 23 | FTPS implícito | TCP 990 |
| FTP control / datos activo | TCP 21 / 20 | | |

## 4.3. Parejas que se confunden

| No confundir | Diferencia |
|---|---|
| URI / URL | Identifica / además indica cómo acceder |
| 401 / 403 | No autenticado / sin permiso |
| `no-cache` / `no-store` | Validar antes de usar / no guardar |
| Persistencia / multiplexación | Reutilizar conexión / intercalar respuestas |
| Sobre / cabecera | Transporte / contenido visible |
| Número de secuencia / UID | Posición / identificador estable |
| DSN / MDN | Estado de entrega / mensaje mostrado |
| Activo / pasivo | Datos los inicia el servidor / el cliente |
| `-L` / `-R` | Escucha local / en el servidor SSH |
| SFTP / FTPS | Sobre SSH / FTP con TLS |

## 4.4. Ejercicios resueltos

> 💡 **Complemento:** ejercicios de elaboración propia.

**E1. URL.** Base `https://a.example/x/y/pag.html`, referencia `../img/l.png` → directorio `/x/y/`, subir a `/x/` → `https://a.example/x/img/l.png`.

**E2. Cookie.** `s=1; Path=/app; Max-Age=600; Secure` de `https://t.example`. A los 700 s no se envía: host, ruta y HTTPS cumplen, pero $700>600$.

**E3. Caché.** `max-age=60, s-maxage=10`; a los 30 s: en el proxy está caducada ($30\ge10$); en el navegador, fresca ($30<60$).

**E4. Chunked.** `3 / Sis / A / ␠telematic / 0`: $3_{16}=3$ octetos y $A_{16}=10$ (incluye el espacio) → `Sis telematic`.

**E5. FTP.** `227 (10,0,0,4,195,80)` → IP `10.0.0.4`, puerto $195\cdot256+80 = 50\,000$.

**E6. PORT inverso.** ¿Cómo anunciar el puerto 5001? $p_1=\lfloor 5001/256\rfloor = 19$, $p_2 = 5001-19\cdot256 = 137$ → `…,19,137`.

**E7. POP3.** `DELE 1`, `DELE 2`, `RSET`, `DELE 2`, `QUIT` → se borra **solo el 2**.

**E8. IMAP.** UID 10, 11, 14, 15; se hace `EXPUNGE` del 11. El 14 pasa de secuencia 3 a 2 y mantiene UID 14.

**E9. Túnel.** `ssh -L 8080:127.0.0.1:80 u@s.example`: se escucha en tu puerto 8080; `127.0.0.1:80` es el **del servidor** `s.example`.

## 4.5. Autoevaluación

1. ¿Qué diferencia a "sin MX" de "MX nulo"?
2. ¿Puede rechazarse un destinatario y entregarse a otro?
3. ¿Cómo se ordenan temporalmente las líneas `Received`?
4. ¿Qué ocurre si POP3 se corta tras `DELE`?
5. ¿Puede DKIM ser válido y DMARC fallar?
6. ¿Quién inicia los datos en FTP pasivo?
7. ¿Qué equipo es el servidor X11?

**Respuestas:** 1) sin MX se intenta el propio dominio, con MX nulo no se acepta correo; 2) sí; 3) de abajo arriba; 4) no se borra; 5) sí, sin alineación y sin SPF alineado; 6) el cliente; 7) el local.

## 4.6. Glosario (d. 86–87)

| Sigla | Significado |
|---|---|
| WWW, HTTP, HTTPS | World Wide Web; Hypertext Transfer Protocol; HTTP sobre TLS |
| HTML, CSS | HyperText Markup Language; Cascading Style Sheets |
| URI, URL, URN | Uniform Resource Identifier, Locator, Name |
| DNS, CDN | Domain Name System; Content Delivery Network |
| QUIC | Nombre del protocolo de transporte de HTTP/3 |
| RFC, HoLB | Request for Comments; Head-of-Line Blocking |
| IP, TCP, UDP | Internet Protocol; Transmission Control Protocol; User Datagram Protocol |
| TLS, NAT | Transport Layer Security; Network Address Translation |
| ASCII, CRLF | American Standard Code for Information Interchange; Carriage Return + Line Feed |
| MUA, MSA, MTA, MDA | Mail User, Submission, Transfer, Delivery Agent |
| SMTP, ESMTP, MX | Simple Mail Transfer Protocol; Extended SMTP; Mail Exchanger |
| POP3, IMAP, UID | Post Office Protocol v3; Internet Message Access Protocol; Unique Identifier |
| MIME | Multipurpose Internet Mail Extensions |
| VERP, DSN, MDN | Variable Envelope Return Path; Delivery Status Notification; Message Disposition Notification |
| SPF, DKIM | Sender Policy Framework; DomainKeys Identified Mail |
| DMARC | Domain-based Message Authentication, Reporting and Conformance |
| FTP, FTPS, SFTP | File Transfer Protocol; FTP sobre TLS; SSH File Transfer Protocol |
| SCP, SSH | Secure Copy; Secure Shell |
| NVT, IAC | Network Virtual Terminal; Interpret As Command |
| PI, DTP | Protocol Interpreter; Data Transfer Process |
| PASV, EPSV | Passive; Extended Passive Mode |
| MAC, AEAD | Message Authentication Code; Authenticated Encryption with Associated Data |
