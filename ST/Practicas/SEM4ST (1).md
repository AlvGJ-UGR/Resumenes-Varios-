# Seminario 4 · Configuración y monitorización del servicio Web

**Sistemas Telemáticos · Universidad de Granada**

> **Apuntes de estudio** elaborados a partir del documento original del seminario (convertido desde PDF, con acentos, tablas y algunos símbolos dañados). Cubren **todo** el contenido del seminario, lo explican desde cero y destacan los datos y las confusiones típicas de un examen tipo test.
>
> **Convenciones:**
> - Lo que no lleva marca es contenido **del seminario**.
> - **Aclaración:** explicación añadida por mí (no está en el seminario). Sirve para entender el porqué.
> - **Error / ambigüedad del original:** algo que el seminario dice mal, de forma incompleta o inconsistente (se recogen todos en el [apartado 13](#13-errores-y-ambigüedades-del-documento-original)).

---

## Índice

1. [Visión general y objetivos](#1-visión-general-y-objetivos)
2. [Conceptos previos](#2-conceptos-previos)
3. [Inicio y revisión del servidor Apache](#3-inicio-y-revisión-del-servidor-apache)
4. [Estructura de la configuración de Apache](#4-estructura-de-la-configuración-de-apache)
5. [Creación de una página web](#5-creación-de-una-página-web)
6. [El protocolo HTTP: petición y métodos](#6-el-protocolo-http-petición-y-métodos)
7. [Herramientas para analizar HTTP](#7-herramientas-para-analizar-http)
8. [El three-way handshake de TCP](#8-el-three-way-handshake-de-tcp)
9. [Conexiones persistentes en HTTP/1.1](#9-conexiones-persistentes-en-http11)
10. [Cookies](#10-cookies)
11. [Autenticación HTTP](#11-autenticación-http)
12. [Cuadros de memorización y comparativas](#12-cuadros-de-memorización-y-comparativas)
13. [Errores y ambigüedades del documento original](#13-errores-y-ambigüedades-del-documento-original)
14. [Puntos trampa frecuentes](#14-puntos-trampa-frecuentes)
15. [Comprobación de cobertura](#15-comprobación-de-cobertura)

---

## 1. Visión general y objetivos

En el seminario se explora **cómo funciona el protocolo HTTP usando el servidor web Apache**.

| # | Actividad principal |
|---|---------------------|
| 1 | **Configuración básica** de un servidor **Apache** |
| 2 | **Creación de una página web** con **HTML, CSS, JavaScript y PHP** |
| 3 | **Análisis de las comunicaciones cliente-servidor HTTP** con **Firefox, Wireshark y curl** |
| 4 | Uso de **características avanzadas**: **conexiones persistentes, cookies y autenticación HTTP** |

**Mapa del seminario:**

```
Servidor Apache ──► se configura (apache2.conf, ports.conf, mods-enabled/, sites-enabled/)
      │
      ├─► sirve una página (/var/www/html/index.html) con HTML + JavaScript (+ PHP)
      │
      ├─► se observa la comunicación HTTP con curl · Firefox (F12) · Wireshark (TCP, three-way handshake)
      │
      └─► se amplía con: KeepAlive (conexiones persistentes) · cookies (setcookie) · autenticación Basic/Digest
```

> **Error / ambigüedad del original:** la introducción menciona **CSS**, pero **el seminario no desarrolla ningún ejemplo de CSS**. **PHP** solo aparece en el ejemplo de cookies.

---

## 2. Conceptos previos

| Concepto | Qué es |
|----------|--------|
| **Servidor web** | Programa que **atiende peticiones HTTP** de los clientes y **les devuelve páginas y otros recursos**. En el seminario se usa **Apache** |
| **Cliente** | Quien **inicia** la comunicación: un **navegador** (Firefox) o una **herramienta de línea de comandos** (curl) |
| **HTTP** | Protocolo que **define la comunicación entre un cliente y un servidor web**. **Cada comunicación comienza con una petición HTTP** |
| **TCP** | Protocolo de transporte **sobre el que viaja HTTP**; su inicio usa el **three-way handshake** |
| **Puerto** | Número que identifica el servicio dentro de una máquina: **80 = HTTP**, **443 = HTTPS** |
| **Proceso `apache2`** | El programa del servidor Apache en la máquina (nombre del proceso y del servicio) |
| **`localhost`** | La propia máquina; en el seminario se accede a la web con **`http://localhost`** |

> **Aclaración:** Apache es un servidor web de código abierto muy extendido. **HTTPS** es HTTP protegido con TLS (se estudia en el Tema 5).

---

## 3. Inicio y revisión del servidor Apache

### 3.1 Pasos del seminario

| Paso | Acción |
|------|--------|
| **1** | **Iniciar la máquina virtual en VirtualBox** |
| **2** | **Abrir un terminal** y **aumentar el tamaño de fuente con `Ctrl +`** |
| **3** | **Listar servicios activos en el puerto 80:** `sudo ss -tlnp` |
| **4** | **Verificar el estado del servicio Apache:** `sudo systemctl status apache2` |

### 3.2 Qué hace cada comando

| Comando | Para qué sirve | Qué se espera ver |
|---------|----------------|-------------------|
| `sudo ss -tlnp` | **Muestra qué procesos están escuchando conexiones TCP** | **El proceso `apache2` activo y escuchando en el puerto 80** |
| `sudo systemctl status apache2` | **Verifica el estado del servicio Apache** | Que el servicio está activo |

> **Aclaración (opciones de `ss -tlnp`, ya vistas en la Práctica 1):** `-t` = sockets **TCP**, `-l` = en **escucha** (*listening*), `-n` = puertos en **formato numérico**, `-p` = muestra el **proceso** (necesita `sudo`).
> **Error / ambigüedad del original:** el seminario dice que lista "servicios activos en el puerto 80", pero **ese comando lista todos los sockets TCP en escucha**, no solo el 80. Hay que **localizar la línea del puerto 80** en la salida.

---

## 4. Estructura de la configuración de Apache

**Archivo principal:** **`/etc/apache2/apache2.conf`**. Este archivo **incluye referencias a otros archivos y directorios**:

| Archivo / directorio | Función |
|----------------------|---------|
| **`ports.conf`** | **Configuración de los puertos de escucha**: **80 para HTTP** y **443 para HTTPS** |
| **`mods-enabled/`** | **Módulos habilitados** |
| **`sites-enabled/`** | **Archivos de configuración para los sitios virtuales** |

**Edición del archivo principal:**

```bash
sudo nano /etc/apache2/apache2.conf
```

```
/etc/apache2/
├── apache2.conf        ← archivo principal
├── ports.conf          ← puertos de escucha (80 HTTP, 443 HTTPS)
├── mods-enabled/       ← módulos habilitados
└── sites-enabled/      ← sitios virtuales
```

> **Aclaración:** un **sitio virtual** permite que un mismo servidor Apache sirva **varios sitios web** distintos.
> **Aclaración (qué se configura aquí más adelante):** la directiva **`KeepAlive On`** del apartado 9 se escribe en este archivo (`apache2.conf`).

---

## 5. Creación de una página web

### 5.1 Estructura básica HTML

**Ubicación de la página principal:** **`/var/www/html/index.html`**.

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Seminario ST</title>
</head>
<body>
  <h1>Titulo de Nivel 1</h1>
  <p>Primer parrafo.</p>
</body>
</html>
```

| Elemento | Función (aclaración sobre cada etiqueta) |
|----------|-------------------------------------------|
| `<!DOCTYPE html>` | Indica que el documento es **HTML** (HTML5) |
| `<html>` | Elemento raíz del documento |
| `<head>` | **Metadatos** del documento (no se muestran en la página) |
| `<meta charset="UTF-8">` | **Codificación de caracteres** UTF-8 |
| `<title>` | **Título** de la pestaña del navegador (aquí, "Seminario ST") |
| `<body>` | **Contenido visible** de la página |
| `<h1>` | **Título de nivel 1** |
| `<p>` | **Párrafo** |

**Comprobación:** guardar los cambios y **recargar la página en el navegador accediendo a `http://localhost`**. Si el servidor está bien configurado, **se mostrará el contenido actualizado**.

### 5.2 Funciones JavaScript: `scriptST.js`

Se crea un archivo llamado **`scriptST.js`** con funciones que **se ejecutarán al pulsar los botones** de la página.

```javascript
// Funcion que muestra una ventana emergente
function ventana() {
    alert("Abre una ventana desde el cliente!");
}

// Genera un numero aleatorio y lo asigna a un elemento de la pagina
function aleatorio() {
    document.getElementById("titulo1").innerText =
        Math.floor(Math.random()*10)
}
```

| Función | Qué hace |
|---------|----------|
| **`ventana()`** | **Muestra una ventana emergente** con el mensaje "Abre una ventana desde el cliente!" (mediante `alert`) |
| **`aleatorio()`** | **Genera un número aleatorio** y lo **asigna al texto de un elemento de la página** |

**Funcionamiento de `aleatorio()` paso a paso (según el seminario):**

| Paso | Qué hace | Detalle |
|------|----------|---------|
| **1. Selecciona un elemento del DOM** | **`document.getElementById("titulo1")`** | Busca en la página un elemento **cuyo atributo `id` sea `titulo1`**; **devuelve una referencia al elemento HTML que coincide con ese `id`** |
| **2. Genera un número aleatorio** | **`Math.random()`** | Número **decimal aleatorio entre 0 (inclusive) y 1 (exclusivo)** |
| | **`* 10`** | Lo **escala a un rango entre 0 y 10** |
| | **`Math.floor()`** | **Redondea hacia abajo**, eliminando la parte decimal: **entero entre 0 y 9** |
| **3. Modifica el texto** | **`innerText`** | Propiedad que **cambia el contenido de texto visible** dentro del elemento identificado |

> **Dato clave:** el resultado es un entero **de 0 a 9 (ambos incluidos)**, **nunca 10**: `Math.random()` es **exclusivo** en el 1, y `Math.floor` redondea hacia abajo.
> **Aclaración:** el **DOM** (*Document Object Model*) es la representación de la página como un árbol de elementos que JavaScript puede consultar y modificar.

### 5.3 Vincular el JavaScript con la página: `index.html` completo

Hay que **incluir los botones en `index.html`**, **vinculando las funciones mediante el atributo `onClick`**, y **enlazar `scriptST.js` en el `<head>`**.

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Seminario ST</title>
  <!-- Enlace al archivo de JavaScript -->
  <script src="scriptST.js"></script>
</head>
<body>
  <h1 id="tituloUno">Titulo de nivel uno</h1>
  <p>Este es el primer parrafo de la pagina.</p>
  <br>
  <!-- Boton para abrir una ventana -->
  <button onClick="ventana()">Abrir ventana</button>
  <br>
  <!-- Boton para generar un numero aleatorio -->
  <button onClick="aleatorio()">Generar numero aleatorio</button>
</body>
</html>
```

| Elemento | Función |
|----------|---------|
| `<html lang="es">` | Declara el **idioma** del documento (español) |
| `<meta name="viewport" content="width=device-width, initial-scale=1.0">` | Ajuste para **dispositivos de distinto ancho** (aclaración) |
| `<script src="scriptST.js"></script>` | **Enlaza el archivo de JavaScript**; va **en el `<head>`** |
| `<h1 id="tituloUno">` | Título de nivel 1 **con un `id`** |
| `<button onClick="ventana()">` | Botón **"Abrir ventana"**: al pulsarlo **muestra una ventana emergente con el mensaje definido** |
| `<button onClick="aleatorio()">` | Botón **"Generar numero aleatorio"**: **modifica el contenido del título de nivel uno con un número aleatorio entre 0 y 9** |
| `<br>` | **Salto de línea** |

> **Error / ambigüedad del original (importante):** el JavaScript busca el elemento con **`id` `titulo1`**, pero el HTML define **`id="tituloUno"`**. Con esos nombres, **`getElementById("titulo1")` no encontraría el título** y el botón "Generar número aleatorio" no funcionaría. **Para que funcione, el `id` del HTML y el del JavaScript deben coincidir.**

### 5.4 Qué se ejecuta dónde

| Tecnología | Dónde se ejecuta | Papel en el seminario |
|------------|------------------|-----------------------|
| **HTML** | Lo interpreta el **navegador** | Estructura de la página |
| **JavaScript** | **En el cliente (navegador)**: el mensaje del `alert` dice "desde el cliente" | Funciones de los botones |
| **PHP** | **En el servidor** (aclaración) | Ejemplo de **cookies** (`setcookie`) |
| **CSS** | Navegador (aclaración) | **Mencionado en la introducción, no desarrollado** |

---

## 6. El protocolo HTTP: petición y métodos

> **HTTP** define la comunicación entre **un cliente** (navegador o herramienta de línea de comandos) **y un servidor web**. **Cada comunicación comienza con una petición HTTP.**

### 6.1 Estructura de una petición HTTP

Una petición HTTP se compone de **tres partes**:

| # | Parte | Contenido | Ejemplo |
|---|-------|-----------|---------|
| **1** | **Línea de solicitud** | **Método HTTP + ruta del recurso + versión del protocolo** | `GET /index.html HTTP/1.1` |
| **2** | **Encabezados** | **Información adicional**: tipo de contenido aceptado, agente de usuario, etc. | `Host: localhost` · `User-Agent: curl/7.68.0` · `Accept: */*` |
| **3** | **Cuerpo de la solicitud (opcional)** | **Se usa principalmente en métodos como POST o PUT** para enviar datos al servidor | — |

```
GET /index.html HTTP/1.1         ← línea de solicitud
Host: localhost                  ┐
User-Agent: curl/7.68.0          ├ encabezados
Accept: */*                      ┘
                                 ← (línea en blanco)
[cuerpo: opcional; típico de POST y PUT]
```

| Encabezado del ejemplo | Significado |
|------------------------|-------------|
| **`Host`** | **Servidor al que se dirige la petición** (`localhost`) |
| **`User-Agent`** | **Agente de usuario**: el cliente que hace la petición (**curl, versión 7.68.0**) |
| **`Accept`** | **Tipos de contenido aceptados** (`*/*` = cualquiera, aclaración) |

### 6.2 Métodos HTTP más comunes

| Método | Qué hace |
|--------|----------|
| **GET** | **Solicita un recurso sin modificarlo** |
| **POST** | **Envía datos al servidor para procesarlos** |
| **PUT** | **Actualiza o crea un recurso** en el servidor |
| **DELETE** | **Elimina un recurso especificado** |
| **HEAD** | **Solicita solo los encabezados de respuesta, sin el cuerpo** |

**Cuáles llevan cuerpo de solicitud (según el seminario):** el cuerpo **se usa principalmente en POST y PUT**.

**Diferencias que conviene fijar:**

| Pareja | Diferencia |
|--------|-----------|
| **GET frente a HEAD** | Ambos piden un recurso; **HEAD solo devuelve los encabezados, sin el cuerpo** |
| **GET frente a POST** | **GET solicita sin modificar**; **POST envía datos para procesarlos** |
| **POST frente a PUT** | POST **envía datos para procesarlos**; PUT **actualiza o crea** un recurso |
| **PUT frente a DELETE** | PUT **actualiza o crea**; DELETE **elimina** |

---

## 7. Herramientas para analizar HTTP

### 7.1 curl: peticiones desde la línea de comandos

> **`curl`** permite **realizar peticiones HTTP desde la línea de comandos**.

| Objetivo | Comando |
|----------|---------|
| **Solicitud GET** | `curl http://localhost/index.html` |
| **Solicitud POST con datos** | `curl -X POST -d "nombre=usuario&edad=25" http://localhost/form` |
| **Ver los encabezados de respuesta y petición** | `curl -v http://localhost/index.html` |

| Opción | Significado |
|--------|-------------|
| **`-X POST`** | Indica el **método HTTP** a usar (aquí POST) |
| **`-d "..."`** | **Datos que se envían** en el cuerpo (`nombre=usuario&edad=25`) |
| **`-v`** | ***Verbose***: muestra **encabezados de respuesta y de petición** |

> **Aclaración:** los datos de `-d` tienen formato `clave=valor` separados por `&`. El ejemplo de POST usa la ruta `/form`, que el seminario **no crea** (error / ambigüedad: necesitaría un recurso que procese el formulario).

### 7.2 Firefox: herramientas de desarrollador

| Paso | Acción |
|------|--------|
| **1** | **Abrir las herramientas de desarrollador (`F12`)** y **seleccionar la pestaña "Red"** |
| **2** | **Recargar la página** para observar las solicitudes realizadas |
| **3** | **Seleccionar una petición** para ver sus detalles |

| Detalle de la petición | Qué muestra |
|------------------------|-------------|
| **Headers** | **Encabezados de solicitud y respuesta** |
| **Cuerpo** | **Contenido enviado o recibido** |
| **Tiempo** | **Métricas de latencia** |

### 7.3 Wireshark: HTTP y su transporte TCP

> **Wireshark** permite observar las peticiones HTTP **y su transporte subyacente (TCP)**.

| Actividad | Detalle |
|-----------|---------|
| **Filtrar solicitudes HTTP** | Filtro: **`http`** |
| **Analizar la comunicación TCP subyacente** | Por ejemplo, **el proceso three-way handshake** |
| **Inspeccionar encabezados y cuerpo** | De solicitudes y respuestas |

> **Error / ambigüedad del original:** el seminario propone filtrar por `http` y a la vez analizar el handshake de TCP. **Con el filtro `http` solo se ven los paquetes HTTP**; los paquetes del handshake (SYN, SYN-ACK, ACK) **no son HTTP**. Para verlos hace falta un filtro más amplio, como **`tcp`** (aclaración).

### 7.4 Comparativa de las tres herramientas

| | **curl** | **Firefox (F12 → Red)** | **Wireshark** |
|--|----------|--------------------------|---------------|
| **Tipo** | **Línea de comandos** | **Navegador** | **Analizador de paquetes** |
| **Para qué** | **Generar peticiones** y ver sus encabezados (`-v`) | **Ver peticiones** que hace la página: headers, cuerpo y tiempo | **Observar HTTP y el transporte TCP** (handshake) |
| **Cómo se usa** | `curl [opciones] URL` | `F12` → pestaña **Red** → recargar | Filtro **`http`** (y TCP) |

---

## 8. El three-way handshake de TCP

> **Three-way handshake:** proceso que **establece una conexión fiable entre cliente y servidor antes de iniciar la comunicación mediante el protocolo TCP.**

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    C->>S: 1. SYN (número de secuencia inicial)
    S->>C: 2. SYN-ACK (confirma y envía su número de secuencia inicial)
    C->>S: 3. ACK (confirma el mensaje del servidor)
    Note over C,S: Conexión establecida: ya puede transferirse la información
```

| Paso | Nombre | Quién | Qué envía | Para qué |
|------|--------|-------|-----------|----------|
| **1** | **SYN** (*synchronize*) | **Cliente → servidor** | Paquete con el **flag SYN activado** y **su número de secuencia inicial** | **Solicitar el inicio de la conexión** |
| **2** | **SYN-ACK** (*synchronize-acknowledge*) | **Servidor → cliente** | Paquete con **los flags SYN y ACK activados** y **su propio número de secuencia inicial** | **Confirmar la recepción del paquete del cliente** |
| **3** | **ACK** (*acknowledge*) | **Cliente → servidor** | Último paquete con el **flag ACK activado** | **Confirmar la recepción del mensaje del servidor** |

**Resultado:** **tras el tercer paso la conexión queda establecida y se puede proceder a la transferencia de datos.**

| Flags de cada paquete | |
|-----------------------|--|
| 1.º | **SYN** |
| 2.º | **SYN + ACK** |
| 3.º | **ACK** |

> **Regla para recordarlo:** **SYN → SYN-ACK → ACK** (el que **inicia** envía el primero y el tercero; el servidor, el segundo).
> **Aclaración:** el ACK confirma el número de secuencia recibido sumándole uno; el seminario solo indica que cada extremo confirma al otro y que **cada parte envía su propio número de secuencia inicial**.

---

## 9. Conexiones persistentes en HTTP/1.1

> **Conexiones persistentes:** en **HTTP/1.1** permiten **reutilizar la misma conexión TCP para múltiples solicitudes**.

**Habilitación:** se configura en **`/etc/apache2/apache2.conf`** con la directiva:

```apache
KeepAlive On
```

| Directiva | Qué controla |
|-----------|--------------|
| **`KeepAlive On`** | **Habilita las conexiones persistentes** |
| **`KeepAliveTimeout`** | **Tiempo de espera** que se puede ajustar |
| **`MaxKeepAliveRequests`** | **Número máximo de solicitudes permitidas por conexión** |

```
Sin persistencia (aclaración):          Con persistencia (KeepAlive On):
  conexión TCP → petición 1               una conexión TCP
  conexión TCP → petición 2        →        petición 1 · petición 2 · petición 3 …
  conexión TCP → petición 3
```

> **Aclaración:** en una conexión **no persistente** haría falta un **three-way handshake por cada petición**; con persistencia **se hace una vez** y se aprovecha para varias solicitudes, lo que **reduce el tiempo de apertura de conexiones**. En HTTP/1.1 la persistencia es el comportamiento habitual del protocolo; **`KeepAlive` de Apache es la directiva que la habilita o deshabilita en el servidor**.

**Qué es cada ajuste (según el seminario):** `KeepAliveTimeout` = **tiempo de espera**; `MaxKeepAliveRequests` = **máximo de solicitudes por conexión**.

---

## 10. Cookies

### 10.1 Configuración de cookies en PHP

Se añade una **cookie** en el archivo **`index.php`** utilizando la función **`setcookie()`**:

```php
<?php
$name   = "cookie_test";
$value  = "valor_cookie";
$expire = time() + 3600;
$path   = "/";
setcookie($name, $value, $expire, $path);
?>
```

| Variable | Valor | Significado |
|----------|-------|-------------|
| **`$name`** | `cookie_test` | **Nombre de la cookie** |
| **`$value`** | `valor_cookie` | **Valor** que se guarda |
| **`$expire`** | **`time() + 3600`** | **Caducidad**: instante actual más **3600 s (1 hora)** |
| **`$path`** | **`/`** | **Ruta** a la que se aplica la cookie (`/` = todo el sitio, aclaración) |

**Parámetros de `setcookie` en orden:** **`setcookie($name, $value, $expire, $path)`** → **nombre, valor, caducidad, ruta**.

> **Error / ambigüedad del original:** en el documento convertido, los textos aparecen como `cookie test` y `valor cookie` (con espacio). Casi seguro son **`cookie_test`** y **`valor_cookie`**: los guiones bajos se han perdido en la conversión.

### 10.2 Comportamiento

**Al recargar la página, el navegador almacena la cookie y la envía en solicitudes posteriores.**

```mermaid
sequenceDiagram
    participant N as Navegador
    participant S as Servidor (index.php)
    N->>S: GET /index.php
    S->>N: Respuesta + cookie (setcookie)
    Note over N: El navegador almacena la cookie
    N->>S: Solicitudes posteriores con la cookie
```

> **Aclaración (cómo viaja):** el servidor entrega la cookie en la cabecera **`Set-Cookie`** de la respuesta y el navegador la reenvía en la cabecera **`Cookie`** de las peticiones siguientes. En PHP, **`setcookie()` debe ejecutarse antes de enviar cualquier contenido HTML** de la página, porque forma parte de las cabeceras.
> **Utilidad:** como HTTP no recuerda por sí mismo al cliente entre peticiones, las cookies permiten **mantener información** del usuario entre ellas.

---

## 11. Autenticación HTTP

> **Autenticación HTTP:** exige credenciales antes de dar acceso a un recurso. En el seminario se configuran dos variantes: **Basic** y **Digest**.

### 11.1 Autenticación Basic

**Se habilita creando un archivo `.htaccess` y un archivo de contraseñas** con el comando:

```bash
sudo htpasswd -c /etc/apache2/.htpasswd usuario
```

| Elemento | Significado |
|----------|-------------|
| **`htpasswd`** | Herramienta que **crea y gestiona el archivo de contraseñas** de la autenticación **Basic** |
| **`-c`** | Opción para **crear** el archivo (aclaración: **se usa solo la primera vez; si el archivo ya existe lo sobrescribe**) |
| **`/etc/apache2/.htpasswd`** | **Archivo de contraseñas** |
| **`usuario`** | **Nombre de usuario** que se da de alta |

> **Error / ambigüedad del original:** el seminario dice que se crean `.htaccess` **y** el archivo de contraseñas "utilizando el comando", pero **el comando solo crea el archivo de contraseñas**. **No se muestra el contenido del `.htaccess`** (en la práctica define el tipo de autenticación y qué archivo de usuarios consultar).

### 11.2 Autenticación Digest

**Para una autenticación más segura** se usa **Digest**. Se configura un archivo de contraseñas con:

```bash
sudo htdigest -c /etc/apache2/.htdigest "Privado" usuario
```

| Elemento | Significado |
|----------|-------------|
| **`htdigest`** | Herramienta que **crea el archivo de contraseñas** de la autenticación **Digest** |
| **`-c`** | **Crear** el archivo |
| **`/etc/apache2/.htdigest`** | **Archivo de contraseñas** |
| **`"Privado"`** | **Dominio (*realm*) de protección** (aclaración: nombre del área protegida) |
| **`usuario`** | **Nombre de usuario** |

**Por qué es más segura:** **utiliza un hash de la contraseña, lo que reduce riesgos de exposición.**

### 11.3 Basic frente a Digest

| | **Basic** | **Digest** |
|--|-----------|------------|
| **Seguridad según el seminario** | Menos segura | **Más segura**: usa **un hash de la contraseña**, lo que **reduce riesgos de exposición** |
| **Herramienta** | **`htpasswd`** | **`htdigest`** |
| **Archivo de contraseñas** | **`/etc/apache2/.htpasswd`** | **`/etc/apache2/.htdigest`** |
| **Parámetros del comando** | `-c` + archivo + usuario | `-c` + archivo + **"Privado" (realm)** + usuario |
| **Archivo adicional** | **`.htaccess`** | — (no se detalla en el seminario) |

> **Aclaración:** en **Basic**, el navegador envía usuario y contraseña **solo codificados en Base64 (no cifrados)**, de modo que **sin HTTPS pueden leerse en la red**. **Digest** evita enviar la contraseña en claro mediante un intercambio con *hash*.

---

## 12. Cuadros de memorización y comparativas

### 12.1 Rutas y archivos

| Qué | Ruta / nombre |
|-----|---------------|
| **Configuración principal de Apache** | **`/etc/apache2/apache2.conf`** |
| **Puertos de escucha** | **`ports.conf`** (80 HTTP, 443 HTTPS) |
| **Módulos habilitados** | **`mods-enabled/`** |
| **Sitios virtuales** | **`sites-enabled/`** |
| **Página principal** | **`/var/www/html/index.html`** |
| **JavaScript del seminario** | **`scriptST.js`** (enlazado en el `<head>`) |
| **Página PHP de la cookie** | **`index.php`** |
| **Contraseñas Basic** | **`/etc/apache2/.htpasswd`** |
| **Contraseñas Digest** | **`/etc/apache2/.htdigest`** |
| **Archivo de acceso** | **`.htaccess`** |

### 12.2 Comandos

| Comando | Función |
|---------|---------|
| `sudo ss -tlnp` | Procesos escuchando conexiones TCP (**`apache2` en el puerto 80**) |
| `sudo systemctl status apache2` | Estado del servicio Apache |
| `sudo nano /etc/apache2/apache2.conf` | Editar la configuración principal |
| `curl http://localhost/index.html` | **GET** |
| `curl -X POST -d "nombre=usuario&edad=25" http://localhost/form` | **POST con datos** |
| `curl -v http://localhost/index.html` | **Encabezados de petición y respuesta** |
| `sudo htpasswd -c /etc/apache2/.htpasswd usuario` | Contraseñas **Basic** |
| `sudo htdigest -c /etc/apache2/.htdigest "Privado" usuario` | Contraseñas **Digest** |

### 12.3 Puertos, protocolos y herramientas

| Dato | Valor |
|------|-------|
| **Puerto HTTP** | **80** |
| **Puerto HTTPS** | **443** |
| **URL local de prueba** | **`http://localhost`** |
| **Versión de HTTP del ejemplo** | **HTTP/1.1** |
| **Agente de usuario del ejemplo** | **`curl/7.68.0`** |
| **Atajo de herramientas de desarrollador** | **`F12`** (pestaña **Red**) |
| **Aumentar fuente del terminal** | **`Ctrl +`** |
| **Filtro de Wireshark** | **`http`** |

### 12.4 Directivas y funciones

| Elemento | Qué es |
|----------|--------|
| **`KeepAlive On`** | Activa las **conexiones persistentes** |
| **`KeepAliveTimeout`** | **Tiempo de espera** |
| **`MaxKeepAliveRequests`** | **Máximo de solicitudes por conexión** |
| **`setcookie($name, $value, $expire, $path)`** | Crea una **cookie** (PHP) |
| **`time() + 3600`** | **Caducidad a 1 hora** |
| **`document.getElementById(id)`** | **Referencia** al elemento con ese `id` |
| **`Math.random()`** | **Decimal en [0, 1)** |
| **`Math.floor()`** | **Redondea hacia abajo** |
| **`innerText`** | **Texto visible** de un elemento |
| **`alert()`** | **Ventana emergente** |
| **`onClick`** | **Atributo HTML** que ejecuta una función al pulsar |

### 12.5 HTTP

| Concepto | Resumen |
|----------|---------|
| **Petición** | **Línea de solicitud + encabezados + cuerpo (opcional)** |
| **Línea de solicitud** | **Método + ruta + versión** |
| **Métodos** | **GET, POST, PUT, DELETE, HEAD** |
| **Cuerpo** | **Principalmente en POST y PUT** |

### 12.6 Three-way handshake

| Paso | Flags | Sentido |
|------|-------|---------|
| 1 | **SYN** | Cliente → servidor |
| 2 | **SYN, ACK** | Servidor → cliente |
| 3 | **ACK** | Cliente → servidor |

### 12.7 Cliente frente a servidor en este seminario

| Cliente | Servidor |
|---------|----------|
| **Navegador (Firefox)** | **Apache (`apache2`)** |
| **`curl`** | **Escucha en el puerto 80** |
| **JavaScript (`alert`, DOM)** | **PHP (`setcookie`)** (aclaración) |

---

## 13. Errores y ambigüedades del documento original

| # | Dónde | Problema | Cómo interpretarlo |
|---|-------|----------|--------------------|
| 1 | **Apartado 3** | El `id` en JavaScript es **`titulo1`** y en el HTML **`tituloUno`** | **Deben coincidir** para que el botón funcione |
| 2 | **Introducción** | Menciona **CSS**, pero **no hay ningún ejemplo de CSS** | Tema no desarrollado en el seminario |
| 3 | **Apartado 2.1** | `ss -tlnp` se describe como "servicios en el puerto 80" | **Lista todos** los sockets TCP en escucha; hay que localizar el puerto 80 |
| 4 | **Apartado 4.5** | Filtro **`http`** y análisis del **handshake TCP** | El handshake **no es HTTP**: no aparece con `http`; hace falta p. ej. **`tcp`** |
| 5 | **Apartado 4.3** | El POST usa **`http://localhost/form`** | La ruta `/form` **no se crea** en el seminario |
| 6 | **Apartado 6.1** | Nombres `cookie test` y `valor cookie` con espacio | Casi seguro **`cookie_test`** y **`valor_cookie`** (guiones bajos perdidos) |
| 7 | **Apartado 7.1** | Se dice que se crea `.htaccess` **y** el archivo de contraseñas con un comando | **El comando solo crea el archivo de contraseñas**; el contenido del `.htaccess` **no se muestra** |
| 8 | **Apartado 7.2** | No se indica cómo se usa el archivo `.htdigest` en la configuración | Falta el **`.htaccess`/configuración** asociada |
| 9 | **Todo el documento** | Conversión de PDF: **acentos rotos** (`Configuracio´n`), tablas y símbolos dañados, comillas tipográficas (`”`) y `−` en lugar de `-` | Al **copiar comandos** hay que **escribir los guiones y las comillas a mano** |
| 10 | **Apartado 3.2** | La función `aleatorio()` **no termina en `;`** y el comentario dice "ventana emergente desde el cliente" | Solo estilo; el comportamiento es el descrito |

---

## 14. Puntos trampa frecuentes

| Afirmación (puede cambiar por una palabra) | Lo correcto |
|--------------------------------------------|-------------|
| "`Math.random()` devuelve un número entre 0 y 1, ambos incluidos" | **0 incluido, 1 exclusivo** |
| "`aleatorio()` genera un entero entre 0 y 10" | **Entre 0 y 9** (por `Math.floor(...*10)`) |
| "`Math.floor` redondea al entero más cercano" | **Redondea hacia abajo** |
| "`getElementById` devuelve el texto del elemento" | **Devuelve una referencia al elemento**; el texto se cambia con **`innerText`** |
| "Los botones llaman a las funciones con `onclick` en el `<body>` del JS" | Se usa el **atributo `onClick`** en el HTML y **`scriptST.js` se enlaza en el `<head>`** |
| "El archivo principal de Apache es `ports.conf`" | Es **`apache2.conf`**; `ports.conf` guarda los **puertos** |
| "`sites-enabled/` guarda los módulos" | Guarda **sitios virtuales**; los **módulos** están en **`mods-enabled/`** |
| "El puerto 443 es HTTP" | **80 = HTTP; 443 = HTTPS** |
| "La página principal está en `/etc/apache2/index.html`" | Está en **`/var/www/html/index.html`** |
| "`HEAD` devuelve el cuerpo y los encabezados" | **Solo los encabezados** |
| "`GET` envía datos al servidor para procesarlos" | Eso es **POST**; **GET solicita sin modificar** |
| "`PUT` solo crea recursos" | **Actualiza o crea** |
| "`DELETE` elimina todos los recursos" | **Elimina un recurso especificado** |
| "El cuerpo de la petición es obligatorio" | Es **opcional** (típico de **POST/PUT**) |
| "La línea de solicitud contiene los encabezados" | Contiene **método, ruta y versión**; los **encabezados** son otra parte |
| "`curl -v` envía datos POST" | **`-v` muestra encabezados**; el POST usa **`-X POST -d`** |
| "`curl -X` muestra los encabezados" | **`-X` indica el método** |
| "En Firefox, los métricas de latencia están en Headers" | Están en **Tiempo**; **Headers** = encabezados de solicitud y respuesta |
| "Las herramientas de desarrollador se abren con F5" | Con **`F12`** (pestaña **Red**) |
| "El three-way handshake empieza con ACK" | Empieza con **SYN** |
| "El servidor responde con SYN solo" | Responde con **SYN y ACK** |
| "El tercer paso lo envía el servidor" | Lo envía el **cliente (ACK)** |
| "El handshake se hace tras la transferencia de datos" | Se hace **antes** de la comunicación |
| "`KeepAlive` limita el nº de solicitudes por conexión" | Eso es **`MaxKeepAliveRequests`**; **`KeepAliveTimeout`** es el **tiempo de espera** |
| "Las conexiones persistentes abren una conexión TCP por solicitud" | **Reutilizan la misma conexión TCP** para varias solicitudes |
| "`setcookie` tiene por parámetros nombre, ruta, valor y caducidad" | El orden es **nombre, valor, caducidad, ruta** |
| "`time() + 3600` caduca en 24 horas" | **3600 s = 1 hora** |
| "La cookie se almacena en el servidor" | La **almacena el navegador** y la **envía en solicitudes posteriores** |
| "`htpasswd` es para Digest" | **`htpasswd` = Basic; `htdigest` = Digest** |
| "`htdigest` no necesita realm" | Lleva el **dominio ("Privado")** |
| "Basic es más segura que Digest" | **Digest es más segura** (usa un hash de la contraseña) |
| "El archivo Digest es `.htpasswd`" | Es **`.htdigest`** |
| "El `.htaccess` guarda las contraseñas" | Las contraseñas están en **`.htpasswd`/`.htdigest`**; `.htaccess` es otro archivo |

---

## 15. Comprobación de cobertura

| Apartado del seminario | Dónde está en estos apuntes |
|------------------------|------------------------------|
| **1. Introducción** (actividades) | [1](#1-visión-general-y-objetivos) |
| **2.1 Inicio y revisión de servicios** | [3](#3-inicio-y-revisión-del-servidor-apache) |
| **2.2 Estructura del archivo de configuración** | [4](#4-estructura-de-la-configuración-de-apache) |
| **3.1 Estructura básica de la página web** | [5.1](#51-estructura-básica-html) |
| **3.2 Funciones JavaScript** (y HTML con botones) | [5.2](#52-funciones-javascript-scriptstjs) y [5.3](#53-vincular-el-javascript-con-la-página-indexhtml-completo) |
| **4. Uso de herramientas / 4.1 Petición HTTP** | [6.1](#61-estructura-de-una-petición-http) |
| **4.2 Métodos HTTP** | [6.2](#62-métodos-http-más-comunes) |
| **4.3 Peticiones con curl** | [7.1](#71-curl-peticiones-desde-la-línea-de-comandos) |
| **4.4 Análisis en Firefox** | [7.2](#72-firefox-herramientas-de-desarrollador) |
| **4.5 Análisis en Wireshark** y three-way handshake | [7.3](#73-wireshark-http-y-su-transporte-tcp) y [8](#8-el-three-way-handshake-de-tcp) |
| **5. Conexiones persistentes** | [9](#9-conexiones-persistentes-en-http11) |
| **6. Cookies** | [10](#10-cookies) |
| **7.1 Autenticación Basic** | [11.1](#111-autenticación-basic) |
| **7.2 Autenticación Digest** | [11.2](#112-autenticación-digest) |
| **8. Conclusión** | Resumen: se exploraron **configuraciones básicas y avanzadas de Apache**, el **análisis de tráfico HTTP** y el uso de **cookies y autenticación** |

---

*Apuntes elaborados a partir del Seminario 4 de Sistemas Telemáticos (Universidad de Granada). Las "Aclaraciones" son material de apoyo propio. Material de estudio personal.*
