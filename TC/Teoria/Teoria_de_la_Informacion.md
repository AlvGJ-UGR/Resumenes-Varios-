# Teoría de la Información

*Teoría de la Comunicación · Dpto. de Teoría de la Señal, Telemática y Comunicaciones (UGR)*

> **Leyenda:** ⚠️ errata o matiz respecto a las diapositivas · ➕ añadido que no está en ellas y ayuda a entender o resolver ejercicios.
> Salvo que se indique otra cosa, $\log = \log_2$.

**Índice**

1. [Introducción](#1-introducción)
2. [Medida de la información](#2-incertidumbre-y-medida-de-la-información)
3. [Fuentes de información y entropía](#3-fuentes-de-información-entropía)
4. [Codificación de fuente](#4-codificación-de-fuente)
5. [Compactación: Kraft y Huffman](#5-compactación-de-datos-y-códigos)
6. [Canales de información](#6-canales-de-información)
7. [Capacidad de canal](#7-capacidad-de-un-canal)
8. [Fuentes y canales continuos](#8-información-en-fuentes-continuas)
9. [Trampas de examen](#9-trampas-de-examen)
10. [Resumen de fórmulas](#10-resumen-de-fórmulas)

---

## 1. Introducción

**Información** (definición general): conjunto organizado de datos procesados que forman un mensaje y cambian el estado de conocimiento de quien lo recibe.

**Teoría (matemática) de la Información:** estudia la estructura matemática y estadística de los mensajes, **sin importar su significado**. Se ocupa de:

1. Medir la información transmitida.
2. Modelar matemáticamente las fuentes.
3. Comprimir la información.
4. Hallar la capacidad de transmisión de los canales.

Pioneros: **Hartley, Nyquist y Shannon**.

### Las dos preguntas fundamentales

| Pregunta | Respuesta |
|---|---|
| ¿Cuánto se puede **comprimir** la información? | La **entropía** $H$ |
| ¿A qué **velocidad** máxima se puede transmitir? | La **capacidad** $C$ |

Si la velocidad que necesita la fuente es menor que la capacidad del canal, se puede transmitir sin error (con probabilidad de error tan pequeña como se quiera), siempre que se usen códigos adecuados.

### Elementos de un sistema de comunicaciones

- **Fuente:** emite mensajes.
- **Mensaje:** contiene información de interés que el destinatario no conoce de antemano.
- **Código:** conjunto de unos y ceros que representa cada mensaje según reglas preestablecidas.
- **Información:** proporcional al número mínimo de bits necesarios para representar el mensaje.
- **Destinatario:** recibe el mensaje.

### Modelo de fuente

Una fuente se modela como un **proceso aleatorio**. Si genera señales limitadas en banda, al muestrearlas se obtiene un proceso discreto en el tiempo $\dots X_{-1}, X_0, X_1, X_2 \dots$ El alfabeto puede ser **discreto** (datos binarios) o **continuo** (voz muestreada).

El modelo más simple es la **fuente discreta sin memoria (DMS)**: discreta en tiempo y amplitud, y sus símbolos son **independientes e idénticamente distribuidos**. Queda descrita por completo con:

- su alfabeto $\mathcal A=\{a_1,\dots,a_M\}$,
- las probabilidades $p_i = p(X=a_i)$, $i=1,\dots,M$.

Ejemplo, fuente binaria sin memoria: $\mathcal A=\{0,1\}$, con $p(1)=p$ y $p(0)=1-p$.

### Primera idea de código

**Código 1** (ambiguo): $s_1{=}0,\ s_2{=}01,\ s_3{=}001,\ s_4{=}111$. La secuencia `111001` puede ser $s_4s_3$ o $s_4s_1s_2$.

**Código 2** (código coma): $s_1{=}0,\ s_2{=}10,\ s_3{=}110,\ s_4{=}1110$. No hay ambigüedad, pero el precio es una longitud media mayor.

**La clave de la compresión:** dar palabras cortas a lo probable. Con 4 símbolos equiprobables (00, 01, 10, 11) se gastan 2 dígitos/símbolo. Si las probabilidades son $\tfrac12,\tfrac14,\tfrac18,\tfrac18$, el código 2 gasta de media
$$\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot4=1{,}875 \text{ dígitos/símbolo}$$

➕ Todavía se puede mejorar usando `111` para $s_4$: 1,75 (lo verás con Huffman).

---

## 2. Incertidumbre y medida de la información

La información que puede llevar un mensaje depende del número de estados posibles del sistema, es decir, de cuántos estados distintos puede representar mediante la codificación.

**Intuición (Shannon):** informa lo que **sorprende**.

- Un mensaje poco probable aporta **mucha** información; uno muy probable, poca.
- La información mide la **libertad** de la fuente para elegir mensaje. Si solo puede elegir uno, la información es 0.

> Si has recibido `string of ch`, completar con `imichurri` informa más que con `aracters`: era mucho menos esperable.

### Información de un mensaje (autoinformación)

Si el mensaje $x_i$ se emite con probabilidad $P_i$:

$$\boxed{I_i = I(x_i) = -\log_b P_i = \log_b \frac{1}{P_i}}$$

**Propiedades:**

1. No depende del contenido ni de la interpretación del mensaje, solo de su probabilidad.
2. $I_i \ge 0$, porque $0\le P_i\le1$.
3. Si $P_i>P_j$, entonces $I_i<I_j$.

**Unidades** según la base ($\log_b x = \log_2 x/\log_2 b$):

| Base | Unidad | Equivalencia |
|---|---|---|
| 2 | bit | — |
| $e$ | nat | 1 nat = 1,44 bits |
| 10 | hartley (o dit) | 1 hartley = 3,32 bits |

**Qué es 1 bit:** la información necesaria para decidir entre **dos alternativas equiprobables** ($\log_2 2=1$). Es la medida para la fuente más elemental.

- Lanzar una moneda: 1 bit.
- Lanzar un dado: más de 1 bit ($\log_2 6 = 2{,}58$).

---

## 3. Fuentes de información. Entropía

### 3.1 Entropía de una DMS

$I(x)$ es la información de **un** símbolo concreto. La **entropía** es la información **media** por símbolo: cada $I(x)$ ponderada por lo a menudo que aparece.

$$\boxed{H(X)=\sum_{x\in X}p(x)\log_2\frac{1}{p(x)} = E\!\left[\log_2\frac1{p(X)}\right]\quad\text{bits/símbolo}}$$

**Dos formas de interpretarla** (saber ambas):

- **Incertidumbre media** (sorpresa media) antes de ver lo que emite la fuente.
- **Número mínimo de dígitos binarios por símbolo**, en promedio, para codificar la fuente.

**Ejemplo.** Resultado de un partido: gana A con $3/4$, gana B con $1/4$.
$$H=\tfrac34\log\tfrac43+\tfrac14\log 4=0{,}31+0{,}5=0{,}81\ \text{bits/símbolo}$$
El resultado más probable contribuye menos a la entropía.

> ⚠️ Las diapositivas lo presentan como obvio. Cierto es que un suceso muy probable tiene poca **información** $I$, pero su **contribución** $p\log\frac1p$ no siempre es la menor: también pesa la $p$ (es máxima en $p=1/e$ y tiende a 0 si $p\to0$).

### 3.2 Propiedades

| | Propiedad | Por qué |
|---|---|---|
| p1 | $H(X)\ge0$ | $0\le p\le1 \Rightarrow \log\frac1p\ge0$ |
| p2 | $H(X)\le\log M$ | Máxima con símbolos **equiprobables** ($P_i=1/M$): máxima incertidumbre |
| p3 | $H(X)=0$ si no hay incertidumbre | Un $P_1=1$ y el resto 0 |
| p4 | $H_b(X)=(\log_b a)\,H_a(X)$ | Cambio de unidades |

$$\boxed{0\le H(X)\le \log_2 M}$$

### 3.3 Función entropía binaria

Fuente binaria con $p(0)=p$, $p(1)=1-p=q$:
$$H_b(p)=-p\log p-(1-p)\log(1-p)$$

| $p$ | 0 | 0,1 | 0,25 | 0,5 | 0,75 | 0,9 | 1 |
|---|---|---|---|---|---|---|---|
| $H_b(p)$ | 0 | 0,47 | 0,81 | **1** | 0,81 | 0,47 | 0 |

![Curvas de entropía binaria y capacidad del BSC][fig1]

Tiene forma de campana: vale **0** en $p=0$ o $1$ (no hay azar) y es **máxima (1 bit)** en $p=1/2$. Es simétrica.

### 3.4 Razón de transmisión de una fuente

Si la fuente emite $r$ símbolos por segundo:
$$\boxed{R = r\cdot H(X)\quad\text{bits/s}}$$

**Ejemplo.** Señal de 4000 Hz muestreada a Nyquist ($r=8000$ muestras/s), con alfabeto $\{-2,-1,0,1,2\}$ y probabilidades $\{\tfrac12,\tfrac14,\tfrac18,\tfrac1{16},\tfrac1{16}\}$:

$$H=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+2\cdot\tfrac1{16}\cdot4=\tfrac{15}{8}\ \text{bits/muestra}\;\Rightarrow\;R=8000\cdot\tfrac{15}{8}=15000\ \text{bits/s}$$

### 3.5 Entropía conjunta, condicional y regla de la cadena

**Conjunta** (incertidumbre sobre el par):
$$H(X,Y)=\sum_{x}\sum_{y}p(x,y)\log\frac1{p(x,y)}$$

**Condicional** (incertidumbre que queda sobre $Y$ **conocida** $X$): media de las entropías de $Y$ para cada valor de $X$.
$$H(Y\mid X)=\sum_x p(x)\,H(Y\mid X{=}x)=\sum_x\sum_y p(x,y)\log\frac1{p(y\mid x)}$$

**Regla de la cadena:**
$$\boxed{H(X,Y)=H(X)+H(Y\mid X)=H(Y)+H(X\mid Y)}$$

*Demostración:* $p(x,y)=p(x)\,p(y\mid x)$, así que $H(X,Y)=-E[\log p(x)]-E[\log p(y\mid x)]=H(X)+H(Y\mid X)$.

*Idea:* la duda sobre el par = duda sobre $X$ + duda que queda sobre $Y$ una vez sabida $X$.

- Si $X$ e $Y$ son **independientes**: $H(X,Y)=H(X)+H(Y)$.
- Corolario: $H(X,Y\mid Z)=H(X\mid Z)+H(Y\mid X,Z)$.

#### Ejemplo completo

| $Y \backslash X$ | 1 | 2 | 3 | 4 | $p(y)$ |
|---|---|---|---|---|---|
| **1** | 1/8 | 1/16 | 1/32 | 1/32 | 1/4 |
| **2** | 1/16 | 1/8 | 1/32 | 1/32 | 1/4 |
| **3** | 1/16 | 1/16 | 1/16 | 1/16 | 1/4 |
| **4** | 1/4 | 0 | 0 | 0 | 1/4 |
| $p(x)$ | 1/2 | 1/4 | 1/8 | 1/8 | |

1. Marginales: sumando columnas, $H(X)=7/4=1{,}75$; sumando filas, $H(Y)=2$.
2. Conjunta (sobre las 16 casillas): $H(X,Y)=27/8=3{,}375$.
3. Condicional columna a columna (dividir cada columna por $p(x)$): $H(Y\mid X{=}1)=1{,}75$ y $H(Y\mid X{=}2,3,4)=1{,}5$.
4. $H(Y\mid X)=\tfrac12(1{,}75)+\tfrac14(1{,}5)+\tfrac18(1{,}5)+\tfrac18(1{,}5)=13/8=1{,}625$.
5. Comprobación: $H(X,Y)-H(X)=27/8-7/4=13/8$ ✓
6. $H(X\mid Y)=H(X,Y)-H(Y)=27/8-2=11/8=1{,}375$.

Fíjate en que $H(X\mid Y)\ne H(Y\mid X)$.

### 3.6 Extensión de una fuente

Consiste en agrupar los símbolos **de $n$ en $n$** y tratar cada bloque como un símbolo nuevo. La fuente extendida de orden $n$ tiene:

- alfabeto $\mathcal A^n$ con $M^n$ símbolos $\sigma_i$,
- probabilidades $P(\sigma_i)=p_{i1}\cdot p_{i2}\cdots p_{in}$ (por ser sin memoria),
- entropía $\boxed{H(\mathcal A^n)=n\,H(\mathcal A)}$ (cada bloque lleva $n$ símbolos originales).

**Ejemplo.** $P=\{\tfrac12,\tfrac14,\tfrac14\}$, $H=1{,}5$. Orden 2:

| Bloque | $s_1s_1$ | $s_1s_2$ | $s_1s_3$ | $s_2s_1$ | $s_2s_2$ | $s_2s_3$ | $s_3s_1$ | $s_3s_2$ | $s_3s_3$ |
|---|---|---|---|---|---|---|---|---|---|
| $P$ | 1/4 | 1/8 | 1/8 | 1/8 | 1/16 | 1/16 | 1/8 | 1/16 | 1/16 |

$$H(\mathcal A^2)=\tfrac14\log4+4\cdot\tfrac18\log8+4\cdot\tfrac1{16}\log16=3=2\cdot1{,}5\ ✓$$

### 3.7 Fuentes de Markov (con memoria)

La DMS se queda corta en muchos casos (por ejemplo, el lenguaje: tras una «q» viene casi seguro una «u»).

**Fuente de Markov de orden $m$:** la probabilidad de cada símbolo depende de los $m$ anteriores. Se define con el alfabeto y las probabilidades $P(s_i\mid s_{j1},\dots,s_{jm})$.

**Estado:** la secuencia de los últimos $m$ símbolos. Hay $M^m$ estados y se representan en un **diagrama de estados**.

**Entropía**, en dos pasos:

1. Entropía **estando en un estado**:
$$H(\mathcal A\mid \text{estado})=\sum_{i=1}^{M}P(s_i\mid\text{estado})\log\frac{1}{P(s_i\mid\text{estado})}$$
2. **Promedio** sobre todos los estados:
$$\boxed{H(\mathcal A)=\sum_{j=1}^{M^m}P(\text{estado}_j)\;H(\mathcal A\mid\text{estado}_j)}$$

> ⚠️ En la diapositiva 35 falta el **logaritmo** en la primera fórmula.

Para la extensión de orden $n$ también se cumple $H(\mathcal A^n)=n\,H(\mathcal A)$.

#### Ejemplo: fuente binaria de orden 2

$P(0\mid00)=P(1\mid11)=0{,}8$ · $P(1\mid00)=P(0\mid11)=0{,}2$ · en los estados 01 y 10, ambos símbolos con 0,5.

Estados = 4. Al emitir un bit, el nuevo estado es (último bit del estado actual, bit nuevo).

| Estado actual | Sale 0 → va a | Sale 1 → va a |
|---|---|---|
| 00 | 00 (0,8) | 01 (0,2) |
| 01 | 10 (0,5) | 11 (0,5) |
| 10 | 00 (0,5) | 01 (0,5) |
| 11 | 10 (0,2) | 11 (0,8) |

➕ **Cálculo de la entropía.** Hacen falta las probabilidades estacionarias: cada estado cumple «probabilidad del estado = suma de lo que entra», y todas suman 1.

$$P(00)=0{,}8P(00)+0{,}5P(10),\quad P(11)=0{,}5P(01)+0{,}8P(11),\quad \dots$$

Resultado: $P(00)=P(11)=\tfrac5{14}$ y $P(01)=P(10)=\tfrac2{14}$.

$$H=\tfrac{10}{14}H_b(0{,}8)+\tfrac4{14}H_b(0{,}5)=\tfrac{10}{14}(0{,}722)+\tfrac4{14}(1)=0{,}80\ \text{bits/símbolo}$$

### 3.8 Ejemplo: el inglés como fuente ($M=27$, letras + espacio)

| Modelo | Entropía (bits/letra) |
|---|---|
| Sin memoria, equiprobables | $\log 27=4{,}75$ |
| Sin memoria, con las frecuencias reales | 4,03 |
| Markov de orden 1 | 3,32 |
| Estimación de Shannon (contexto largo) | entre 0,6 y 1,3 |

**Moraleja:** cuanta más memoria tiene en cuenta el modelo, menos incertidumbre y más se puede comprimir.

### 3.9 Ejemplo tipo examen: estimar las probabilidades de una secuencia

Secuencia `(AB) AABAABAA`: se analizan 8 símbolos y el par inicial sirve de contexto.

**1. Orden 0.** $P(A)=6/8=3/4$, $P(B)=1/4$.
$$H_0=\tfrac34\log\tfrac43+\tfrac14\log4=0{,}81$$

**2. Condicionales** (contar qué sigue a qué):

| Anterior \ siguiente | A | B | $P(\cdot\mid$anterior$)$ |
|---|---|---|---|
| A | 3 | 2 | $P(A\mid A)=3/5,\ P(B\mid A)=2/5$ |
| B | 3 | 0 | $P(A\mid B)=1,\ P(B\mid B)=0$ |

**3. Conjuntas**, $P(\text{anterior, siguiente})=P(\text{anterior})\,P(\text{siguiente}\mid\text{anterior})$:

- $(A,A)=\tfrac34\cdot\tfrac35=\tfrac9{20}$
- $(A,B)=\tfrac34\cdot\tfrac25=\tfrac3{10}$
- $(B,A)=\tfrac14\cdot1=\tfrac14$
- $(B,B)=0$

**4. Orden 1.**
$$H_1=\tfrac9{20}\log\tfrac53+\tfrac3{10}\log\tfrac52+\tfrac14\log1=0{,}73\ \text{bits/símbolo}$$

> ⚠️ **Errata (diapositivas 38 y 39):** ponen $1/4$ como conjunta de «A seguida de B», cuando es $3/10$ (con $1/4$ las conjuntas no suman 1), y dan $H_1=0{,}56$. El valor correcto con su método es **0,73**.
> ➕ Si usaras las frecuencias del anterior que salen de la tabla ($5/8$ y $3/8$) obtendrías 0,61. La diferencia se debe a que la secuencia es muy corta. En el examen, sigue el método de clase.

**5. Orden 2** (dependencia de los dos anteriores): tras `AA` siempre viene B; tras `AB` y `BA` siempre viene A. El siguiente símbolo queda determinado, así que $\boxed{H_2=0}$.

Se ve que $H_0>H_1>H_2$: más memoria, menos incertidumbre.

---

## 4. Codificación de fuente

**Objetivo:** representar la información de forma eficiente, con los bits estrictamente necesarios para guardarla o transmitirla.

**Código:** correspondencia entre los símbolos del **alfabeto fuente** $\mathcal A=\{s_1,\dots,s_M\}$ y secuencias del **alfabeto código** $\mathcal X=\{x_1,\dots,x_p\}$. Es binario si $p=2$ y ternario si $p=3$.

```
Fuente ──x1 x2 x3──▶ CODIFICADOR ──C(x1) C(x2) C(x3)──▶
```

### 4.1 Clasificación de códigos

**Código bloque:** a cada símbolo fuente le corresponde una secuencia fija, la **palabra código** (algunos autores exigen además que todas tengan la misma longitud).

| Tipo | Condición |
|---|---|
| **No singular** | Todas las palabras son distintas (si no, no sirve) |
| **Unívoco** | Cualquier secuencia de palabras se puede separar de **una sola forma** |
| **Instantáneo** | Ninguna palabra es **prefijo** de otra: cada palabra se decodifica en cuanto llega, sin mirar lo siguiente |

**Prefijo** de una palabra $(x_{i1},\dots,x_{im})$: cualquier comienzo suyo $(x_{i1},\dots,x_{ij})$ con $j\le m$.

```
┌─ Todos los códigos ───────────────────────────┐
│  ┌─ No singulares ─────────────────────────┐  │
│  │  ┌─ Unívocos ────────────────────────┐  │  │
│  │  │     ┌─ Instantáneos ──────────┐   │  │  │
│  │  │     └─────────────────────────┘   │  │  │
│  │  └───────────────────────────────────┘  │  │
│  └─────────────────────────────────────────┘  │
└───────────────────────────────────────────────┘
```

| Símbolo | A | B | C |
|---|---|---|---|
| $s_1$ | 00 | 0 | 0 |
| $s_2$ | 01 | 10 | 01 |
| $s_3$ | 10 | 110 | 011 |
| $s_4$ | 11 | 1110 | 0111 |

Los tres son unívocos. **A y B son instantáneos.** C no: al recibir un `0` hay que esperar para saber si la palabra ha terminado.

**Construir códigos instantáneos:** se van reservando prefijos. Con 5 símbolos, empezando por 1 bit: `0, 10, 110, 1110, 1111`. Empezando por 2 bits: `00, 01, 10, 110, 111`. El mejor es el que dé **menor longitud media** según las probabilidades.

### 4.2 Longitud media y Primer Teorema de Shannon

Si el símbolo $i$ (probabilidad $p_i$) usa una palabra de $N_i$ bits:

$$\boxed{\bar N=\sum_i p_i\,N_i\quad\text{bits/símbolo}}$$

Queremos $\bar N$ lo menor posible **sin perder información**. ¿Hasta dónde se puede bajar?

> **Primer Teorema de Shannon (codificación de fuente).** Una fuente de entropía $H$ se puede codificar con probabilidad de error arbitrariamente pequeña con una longitud media $\bar N$ siempre que $\bar N>H$.
>
> **Recíproco:** si $\bar N<H$, la probabilidad de error está acotada inferiormente por un valor claramente mayor que cero, por complejo que sea el codificador o el decodificador.

El teorema dice **cuál es el límite**, pero **no cómo construir** el código que lo alcanza.

En otras palabras: $H(X)\le\bar N_{min}\le H(X)+\varepsilon$, con $\varepsilon$ tan pequeño como se quiera (**codificando bloques suficientemente largos**). El código óptimo es el que consigue $\bar N=H(X)$.

**Eficiencia:**
$$\boxed{\eta=\frac{H(X)}{\bar N}\le1}$$

### 4.3 Cómo acercarse al límite: extender la fuente

Si $\bar N_n$ es la longitud media de cada bloque de $n$ símbolos:
$$nH(X)\le\bar N_n\le nH(X)+\varepsilon\;\Rightarrow\;H(X)\le\frac{\bar N_n}{n}\le H(X)+\frac{\varepsilon}{n}$$
$$\lim_{n\to\infty}\frac{\bar N_n}{n}=H(X)$$

**Estrategia óptima:** extender a orden $n$ y hacer $n\to\infty$.
**Coste:** retardo y complejidad de codificación y decodificación.

### 4.4 Ejemplo clave

DMS binaria con $P(0)=3/4$ y $P(1)=1/4$, $H=0{,}8113$.

**$n=1$:** código `0`, `1`. $\bar N=1$, $\eta=81{,}13\%$.

**$n=2$:** $H(X^2)=2H=1{,}6226$.

| Bloque | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| $P$ | 9/16 | 3/16 | 3/16 | 1/16 |
| Código | 0 | 11 | 100 | 101 |

$\bar N_2=\frac{9\cdot1+3\cdot2+3\cdot3+1\cdot3}{16}=1{,}6875$, $\eta=96{,}15\%$.

**$n=3$:** $H(X^3)=3H=2{,}4338$.

| Bloque | 000 | 001 | 010 | 100 | 011 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $P$ (/64) | 27 | 9 | 9 | 9 | 3 | 3 | 3 | 1 |
| Código | 0 | 110 | 101 | 100 | 11111 | 11110 | 11101 | 11100 |

$\bar N_3=2{,}4688$, $\eta=98{,}59\%$.

| $n$ | Bits por símbolo original $\bar N_n/n$ | $\eta$ |
|---|---|---|
| 1 | 1 | 81,1 % |
| 2 | 0,844 | 96,2 % |
| 3 | 0,823 | 98,6 % |
| ∞ | $H=0{,}811$ | 100 % |

#### ¿Qué orden $n$ asegura $\le 0{,}82$ bits/símbolo?

Se usa la cota $\dfrac{\bar N_n}{n}\le H+\dfrac1n$. Se exige $H+\frac1n\le0{,}82$:
$$n\ge\frac{1}{0{,}82-0{,}8113}=114{,}9\;\Rightarrow\;n=115$$

Es una cota **muy conservadora** (garantiza, pero exagera). Para $\le0{,}83$ pide $n=54$, y ya se había conseguido con $n=3$.

➕ Para $\le0{,}82$, en realidad basta $n=4$ (Huffman da 0,818).

---

## 5. Compactación de datos y códigos

| Tipo | Qué se recupera | Ejemplos |
|---|---|---|
| **Sin pérdidas** (este apartado) | La señal original exacta | Textos, ficheros |
| **Con pérdidas** | Una aproximación (hay distorsión, p. ej. por cuantificar) | Voz, imágenes |

### 5.1 Desigualdad de Kraft

Existe un código binario **instantáneo** con palabras de longitudes $N_1,\dots,N_p$ **si y solo si**:

$$\boxed{K=\sum_{i=1}^{p}2^{-N_i}\le1}$$

*Idea:* cada palabra corta «gasta» mucho espacio de prefijos (1 bit gasta la mitad); no puedes gastar más del 100 %.

| Símbolo | A | B | C | D | E |
|---|---|---|---|---|---|
| $s_1$ | 00 | 0 | 0 | 0 | 0 |
| $s_2$ | 01 | 100 | 111 | 100 | 10 |
| $s_3$ | 10 | 110 | 110 | 110 | 110 |
| $s_4$ | 11 | 111 | 10 | 11 | 11 |
| $K$ | 1 | 7/8 | 1 | 1 | **9/8** |
| ¿Instantáneo? | Sí | Sí | Sí | **No** | No |

> **Trampa de examen:** Kraft garantiza que **existe** un código instantáneo con esas longitudes, no que **ese** código lo sea. D cumple $K\le1$ pero `11` es prefijo de `110`. E no cumple Kraft: es imposible un instantáneo con esas longitudes.

### 5.2 Códigos compactos

**Compacto** = instantáneo y de **longitud media mínima**.

**a) Longitud fija** ($N_i=N$). Kraft: $M\cdot2^{-N}\le1\Rightarrow N\ge\log_2 M$. El mínimo es $\log_2 M$ (redondeado al entero superior).

**b) Longitud variable.** Palabras cortas a símbolos probables. A cada símbolo se le da el **menor entero mayor o igual que su información**:
$$I_i\le N_i<I_i+1\quad\Longleftrightarrow\quad\log\frac1{P_i}\le N_i<\log\frac1{P_i}+1$$

> ⚠️ En las diapositivas 59 y 60 falta $N_i$ en el centro de la segunda desigualdad.

Multiplicando por $P_i$ y sumando los $M$ términos:
$$\boxed{H(X)\le\bar N<H(X)+1}$$

**¿Cuándo sale un código muy eficiente símbolo a símbolo?**

1. Si la **entropía es alta** ($H\gg1$). Como $\bar N<H+1$, se tiene $\eta>\dfrac{H}{H+1}$, que tiende al 100 %.
2. Si las probabilidades son **aproximadamente potencias de 2**: $P_i\approx2^{-N_i}$.

> ⚠️ La diapositiva 60 escribe $\eta<\frac{H}{H+1}$. El signo correcto es $>$: es una cota **inferior** de la eficiencia.

### 5.3 Código de Huffman

Da la codificación **óptima**: la menor longitud media entre los métodos estadísticos.
➕ «Óptimo» significa entre códigos que asignan una palabra a cada símbolo; con extensiones se puede bajar más.

**Algoritmo:**

1. Ordenar los símbolos por probabilidad decreciente.
2. Unir los **dos menos probables** en un nodo con la suma de sus probabilidades.
3. Repetir (contando los nodos nuevos) hasta llegar a la raíz, de probabilidad 1.
4. Desde la raíz, asignar `0` a la rama superior y `1` a la inferior en cada nodo. La palabra se lee **de la raíz a la hoja**.

**Ejemplo 1:** $\{0{,}5;\ 0{,}25;\ 0{,}125;\ 0{,}125\}$

```
(1) ─┬─0── s1 (0,5)                                 s1 = 0
     └─1── (0,5) ─┬─0── s2 (0,25)                   s2 = 10
                  └─1── (0,25) ─┬─0── s3 (0,125)    s3 = 110
                                └─1── s4 (0,125)    s4 = 111
```

$\bar N=0{,}5\cdot1+0{,}25\cdot2+0{,}125\cdot3\cdot2=1{,}75=H(X)$, así que $\eta=100\%$ (probabilidades potencias de 2).

**Ejemplo 2:** $\{0{,}4;\ 0{,}1\times6\}$

```
(1) ─┬─0─ (0,6) ─┬─0─ s1 (0,4)                      s1 = 00
     │           └─1─ (0,2) ─┬─0─ s2 (0,1)          s2 = 010
     │                       └─1─ s3 (0,1)          s3 = 011
     └─1─ (0,4) ─┬─0─ (0,2) ─┬─0─ s4 (0,1)          s4 = 100
                 │           └─1─ s5 (0,1)          s5 = 101
                 └─1─ (0,2) ─┬─0─ s6 (0,1)          s6 = 110
                             └─1─ s7 (0,1)          s7 = 111
```

$\bar N=0{,}4\cdot2+0{,}1\cdot3\cdot6=2{,}6$ bits/símbolo. ➕ $H=2{,}52$, $\eta=97\%$.

---

## 6. Canales de información

Hasta aquí, la fuente. Ahora, la **transmisión** y su fiabilidad.

### 6.1 Canal discreto sin memoria (DMC)

Modelo estadístico con entrada $X$ y salida $Y$ (una versión **ruidosa** de $X$).

- **Discreto:** alfabetos de entrada y salida finitos.
- **Sin memoria:** la salida solo depende del símbolo de entrada actual.

Se caracteriza por:

- alfabeto de entrada $\mathcal X=\{x_0,\dots,x_{J-1}\}$,
- alfabeto de salida $\mathcal Y=\{y_0,\dots,y_{K-1}\}$,
- **probabilidades de transición** $p(y_k\mid x_j)$.

**Matriz del canal** (o de transición), de tamaño $J\times K$:

$$P=\begin{bmatrix}p(y_0\mid x_0)&\cdots&p(y_{K-1}\mid x_0)\\\vdots&\ddots&\vdots\\p(y_0\mid x_{J-1})&\cdots&p(y_{K-1}\mid x_{J-1})\end{bmatrix}$$

- Cada **fila** es una entrada; cada **columna**, una salida.
- **Cada fila suma 1:** $\sum_{k=0}^{K-1}p(y_k\mid x_j)=1$. Las columnas no tienen por qué.

### 6.2 Canal binario simétrico (BSC)

$J=K=2$, y la probabilidad de error $p$ es la misma para los dos símbolos.

```
        1−p
 x0=0 ●───────● y0=0
        ╲   ╱
       p  ╳  p            P = | 1−p    p  |
        ╱   ╲                 |  p    1−p |
 x1=1 ●───────● y1=1
        1−p
```

### 6.3 Probabilidades a la salida

Las $p(x_j)$ son las **probabilidades a priori** (las fija la fuente). Por probabilidad total:
$$\boxed{p(y_k)=\sum_{j=0}^{J-1}p(y_k\mid x_j)\,p(x_j)}$$

**Ejemplo:** $p(x{=}0)=\tfrac34$, $p(x{=}1)=\tfrac14$, $P=\begin{bmatrix}2/3&1/3\\1/10&9/10\end{bmatrix}$

$$p(y{=}0)=\tfrac23\cdot\tfrac34+\tfrac1{10}\cdot\tfrac14=\tfrac{21}{40},\qquad p(y{=}1)=\tfrac{19}{40}$$

### 6.4 Entropías a priori y a posteriori

- **A priori, $H(X)$:** incertidumbre sobre la entrada **antes** de ver la salida.
- Tras recibir $y_k$, las probabilidades pasan a ser las **a posteriori** $p(x_j\mid y_k)$ (se obtienen con Bayes: $p(x_j\mid y_k)=\dfrac{p(y_k\mid x_j)p(x_j)}{p(y_k)}$).
- **A posteriori:**
$$H(X\mid y_k)=-\sum_{j=0}^{J-1}p(x_j\mid y_k)\log p(x_j\mid y_k),\qquad k=0,\dots,K-1$$
Bits medios necesarios para codificar la entrada sabiendo que ha salido $y_k$.

> ⚠️ En la diapositiva 70 falta el signo menos.

- **Entropía condicional o equivocación del canal:** el promedio de las anteriores.
$$H(X\mid Y)=\sum_k p(y_k)\,H(X\mid y_k)$$
Es la incertidumbre que **queda** sobre la entrada después de observar la salida.

### 6.5 Información mutua

$$\boxed{I(X;Y)=H(X)-H(X\mid Y)}$$

«Lo que dudaba antes» menos «lo que sigo dudando». Es:

- la incertidumbre sobre la entrada que **se resuelve** al ver la salida,
- la información que $Y$ aporta sobre $X$,
- la **información que atraviesa el canal**.

**Definición formal** (tres formas equivalentes):
$$I(X;Y)=\sum_{j,k}p(x_j,y_k)\log\frac{p(x_j,y_k)}{p(x_j)p(y_k)}=\sum_{j,k}p(x_j,y_k)\log\frac{p(x_j\mid y_k)}{p(x_j)}=\sum_{j,k}p(x_j,y_k)\log\frac{p(y_k\mid x_j)}{p(y_k)}$$

**Propiedades:**

1. Simétrica: $I(X;Y)=I(Y;X)=H(Y)-H(Y\mid X)$.
2. No negativa: $I(X;Y)\ge0$.
3. $I(X;Y)=H(X)+H(Y)-H(X,Y)$.

**Relaciones entre entropías** (memoriza el dibujo y sale todo):

```
|<---------------------- H(X,Y) --------------------->|
|<------------ H(X) ------------->|
                 |<-------------- H(Y) -------------->|
|     H(X|Y)     |     I(X;Y)     |      H(Y|X)       |
```

Casos extremos ➕: canal sin ruido → $H(X\mid Y)=0$ e $I=H(X)$. Salida independiente de la entrada → $I=0$.

➕ **Ejemplo completo** (con el canal de 6.3). Lo más cómodo es usar $I=H(Y)-H(Y\mid X)$, porque las filas de $P$ dan directamente $H(Y\mid X)$:

- $H(Y)=H_b(21/40)=0{,}998$
- $H(Y\mid X)=\tfrac34H_b(1/3)+\tfrac14H_b(1/10)=0{,}806$
- $I(X;Y)=0{,}192$ bits
- $H(X)=H_b(3/4)=0{,}811$, así que $H(X\mid Y)=0{,}811-0{,}192=0{,}619$ bits

---

## 7. Capacidad de un canal

**Pregunta:** ¿cuánta información como máximo se puede transmitir por un DMC?

$$I(X;Y)=\sum_{k=0}^{K-1}\sum_{j=0}^{J-1}p(x_j,y_k)\log\frac{p(y_k\mid x_j)}{p(y_k)},\quad\text{con }\begin{cases}p(x_j,y_k)=p(y_k\mid x_j)p(x_j)\\p(y_k)=\sum_j p(y_k\mid x_j)p(x_j)\end{cases}$$

$I$ depende del canal **y de cómo se usa** (de las $p(x_j)$). Para tener una medida que dependa **solo del canal**, se toma el mejor uso posible:

$$\boxed{C=\max_{\{p(x_j)\}}I(X;Y)}$$

**Propiedades** (con $M$ símbolos de entrada y $L$ de salida):

1. Se mide en **bits por uso del canal** (o por transmisión).
2. $C\ge0$, porque $I\ge0$.
3. $C\le\log_2 M$, porque $I\le H(X)$.
4. $C\le\log_2 L$, porque $I\le H(Y)$.

### ➕ Capacidad del BSC (muy preguntada)

$H(Y\mid X)=H_b(p)$ sea cual sea la entrada. Como $H(Y)\le1$, con el máximo en entradas equiprobables:
$$\boxed{C_{BSC}=1-H_b(p)}$$

| $p$ | 0 | 0,1 | 0,5 | 0,9 | 1 |
|---|---|---|---|---|---|
| $C$ | 1 | 0,53 | **0** | 0,53 | 1 |

Curva en forma de **U** (figura del apartado 3.3, derecha): $p=0{,}5$ es el peor canal (la salida no dice nada). $p=1$ es tan bueno como $p=0$: basta con invertir los bits.

### 7.1 Codificación de canal

El ruido provoca errores inevitables. Por ejemplo, un canal inalámbrico puede tener una probabilidad de error de hasta $10^{-1}$ (1 de cada 10 bits), algo inaceptable.

**Codificación de canal:** transformar la secuencia de datos antes de entrar al canal para minimizar el efecto de los errores; a la salida se hace la operación inversa.

```
                                 Ruido
                                   │
                                   ▼
Fuente ──▶ Codificador ──▶ Canal discreto ──▶ Decodificador ──▶ Destino
 DMS        de canal        sin memoria         de canal
```

El método habitual es **añadir redundancia** para poder reconstruir el mensaje en el receptor.

**Códigos bloque:** los datos se parten en bloques de $k$ bits y cada uno se convierte en un bloque de $n>k$ bits (ejemplo de clase: CRC ➕, que se usa sobre todo para **detectar** errores).

$$\text{Razón del código:}\quad r=\frac kn<1$$

Con $k$ fijo, $r\to0$ cuando $n\to\infty$: más protección añadiendo redundancia sin más cuesta velocidad.

**Pregunta:** ¿se puede conseguir una probabilidad de error tan pequeña como se quiera **sin** una razón muy baja? La responde el segundo teorema de Shannon.

> ➕ **Segundo Teorema de Shannon (codificación de canal)** — las diapositivas lo nombran pero no lo enuncian.
> Si la razón de transmisión es **menor que la capacidad** ($r<C$, para datos binarios equiprobables), existen códigos con probabilidad de error arbitrariamente pequeña. Si $r>C$, no es posible.
> En general: $\dfrac{H(X)}{T_s}\le\dfrac{C}{T_c}$, donde $T_s$ es el tiempo entre símbolos de la fuente y $T_c$ entre usos del canal.
> Como el primer teorema, asegura que el código existe, pero no dice cómo construirlo.

---

## 8. Información en fuentes continuas

Una fuente continua emite una señal $X(t)$ de ancho de banda finito. Sus muestras forman una v.a. continua $X$ con función densidad de probabilidad $f_X(x)$.

Como $X$ puede tomar infinitos valores, $H(X)$ sería infinita. Hace falta otra medida útil.

### 8.1 Entropía diferencial

$$\boxed{h(X)=-\int_{-\infty}^{\infty}f_X(x)\log_2 f_X(x)\,dx}$$

Cantidad media de información por muestra. ➕ Sirve sobre todo para **comparar** y calcular diferencias (información mutua); no es un número de bits para codificar como $H$.

**Uniforme en $(0,a)$:** $f_X=1/a$
$$h(X)=\int_0^a\frac1a\log a\,dx=\log a$$

A diferencia del caso discreto, **puede ser negativa** (si $a<1$).

**Gaussiana** $\mathcal N(\mu,\sigma^2)$: $f_X(x)=\dfrac{1}{\sqrt{2\pi\sigma^2}}e^{-(x-\mu)^2/2\sigma^2}$

$$h(X)=\tfrac12\log(2\pi\sigma^2)\underbrace{\int f_X}_{=1}+\frac{\log e}{2\sigma^2}\underbrace{\int(x-\mu)^2f_X}_{=\sigma^2}$$
$$\boxed{h(X)=\tfrac12\log_2(2\pi e\,\sigma^2)}$$

Solo depende de la varianza $\sigma^2$, no de la media.

**Propiedad clave:** si $Y$ es cualquier v.a. con varianza $\sigma^2$ y $X$ es gaussiana con la misma varianza:
$$\boxed{h(Y)\le h(X)}$$
Para una varianza dada, **la gaussiana tiene la máxima entropía diferencial**.

**Entropías condicionales:**
$$h(X\mid Y)=-\iint f_{XY}(x,y)\log f_{X\mid Y}(x\mid y)\,dx\,dy$$
$$h(Y\mid X)=-\iint f_{XY}(x,y)\log f_{Y\mid X}(y\mid x)\,dx\,dy$$

### 8.2 Capacidad de un canal continuo

$$\boxed{I(X;Y)=\iint f_{XY}(x,y)\log_2\frac{f_{X\mid Y}(x\mid y)}{f_X(x)}\,dx\,dy}$$

Mismas propiedades que en el caso discreto:

1. $I(X;Y)=I(Y;X)$
2. $I(X;Y)\ge0$
3. $I(X;Y)=h(X)-h(X\mid Y)=h(Y)-h(Y\mid X)$

$$\boxed{C=\max_{\{f_X(x)\}}I(X;Y)}$$

➕ En la práctica el máximo se calcula **limitando la potencia** de la señal (si no, sería infinito). Con ruido gaussiano aditivo de potencia $N$ y señal de potencia $P$: $C=\tfrac12\log_2(1+P/N)$ bits por muestra, y la entrada óptima es gaussiana.

---

## 9. Trampas de examen

- Información $I$ (de un símbolo) no es entropía $H$ (media de la fuente).
- Unívoco no implica instantáneo.
- Cumplir Kraft no implica que un código concreto sea instantáneo.
- En extensiones, para comparar divide la longitud media entre $n$; para $\eta$ usa $nH/\bar N_n$.
- En la matriz del canal suman 1 las **filas**.
- En Markov se pondera por la probabilidad de **cada estado**, no se hace la media simple.
- $H$ discreta nunca es negativa; $h$ diferencial sí puede serlo.
- Primer teorema: comprimir (límite $H$). Segundo: transmitir (límite $C$).

---

## 10. Resumen de fórmulas

($\log=\log_2$)

### Información y fuentes

| Concepto | Fórmula |
|---|---|
| Autoinformación | $I_i=\log(1/P_i)$ |
| Cambio de unidades | $H_b(X)=(\log_b a)\,H_a(X)$ |
| Entropía | $H(X)=\sum_x p(x)\log\dfrac{1}{p(x)}$ |
| Cotas | $0\le H(X)\le\log M$ |
| Entropía binaria | $H_b(p)=-p\log p-(1-p)\log(1-p)$ |
| Tasa de la fuente | $R=r\,H(X)$ bits/s |
| Conjunta | $H(X,Y)=\sum_{x,y}p(x,y)\log\dfrac{1}{p(x,y)}$ |
| Condicional | $H(Y\mid X)=\sum_{x,y}p(x,y)\log\dfrac{1}{p(y\mid x)}$ |
| Regla de la cadena | $H(X,Y)=H(X)+H(Y\mid X)=H(Y)+H(X\mid Y)$ |
| Independencia | $H(X,Y)=H(X)+H(Y)$ |
| Extensión de orden $n$ | $P(\sigma_i)=p_{i1}p_{i2}\cdots p_{in}$, $H(\mathcal A^n)=nH(\mathcal A)$ |
| Markov, en un estado $e$ | $H(\mathcal A\mid e)=\sum_i P(s_i\mid e)\log\dfrac{1}{P(s_i\mid e)}$ |
| Markov, total | $H(\mathcal A)=\sum_{e}P(e)\,H(\mathcal A\mid e)$ |

### Codificación

| Concepto | Fórmula |
|---|---|
| Longitud media | $\bar N=\sum_i p_iN_i$ |
| Eficiencia | $\eta=H(X)/\bar N$ |
| Eficiencia con bloques de $n$ | $\eta=nH(X)/\bar N_n$ |
| Desigualdad de Kraft | $\sum_i 2^{-N_i}\le1$ |
| Longitud fija | $N\ge\log M$ |
| Longitud de cada palabra | $\log(1/P_i)\le N_i<\log(1/P_i)+1$ |
| Símbolo a símbolo | $H\le\bar N<H+1$ |
| Bloques de $n$ | $H\le\bar N_n/n<H+1/n$ |
| Primer teorema de Shannon | $\bar N>H$ |

### Canales discretos

| Concepto | Fórmula |
|---|---|
| Filas de la matriz | $\sum_k p(y_k\mid x_j)=1$ |
| Salida | $p(y_k)=\sum_j p(y_k\mid x_j)\,p(x_j)$ |
| A posteriori (Bayes) | $p(x_j\mid y_k)=\dfrac{p(y_k\mid x_j)\,p(x_j)}{p(y_k)}$ |
| Entropía a posteriori | $H(X\mid y_k)=-\sum_j p(x_j\mid y_k)\log p(x_j\mid y_k)$ |
| Equivocación | $H(X\mid Y)=\sum_k p(y_k)\,H(X\mid y_k)$ |
| Información mutua | $I(X;Y)=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)$ |
| | $I(X;Y)=H(X)+H(Y)-H(X,Y)$ |
| Capacidad | $C=\max_{p(x_j)}I(X;Y)$ |
| Cotas | $0\le C\le\min(\log M,\log L)$ |
| BSC ➕ | $C=1-H_b(p)$ |
| Razón del código | $r=k/n$ |
| Segundo teorema ➕ | $H(X)/T_s\le C/T_c$ |

### Continuo

| Concepto | Fórmula |
|---|---|
| Entropía diferencial | $h(X)=-\int f_X(x)\log f_X(x)\,dx$ |
| Uniforme en $(0,a)$ | $h(X)=\log a$ |
| Gaussiana | $h(X)=\tfrac12\log(2\pi e\sigma^2)$ |
| Máximo para varianza fija | $h(Y)\le h(X_{gauss})$ |
| Información mutua | $I(X;Y)=h(X)-h(X\mid Y)=h(Y)-h(Y\mid X)$ |
| Capacidad | $C=\max_{f_X(x)}I(X;Y)$ |
| Canal gaussiano ➕ | $C=\tfrac12\log(1+P/N)$ bits/muestra |

[fig1]: data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABBAAAAGgCAYAAAATl5QiAAAAOnRFWHRTb2Z0d2FyZQBNYXRwbG90bGliIHZlcnNpb24zLjExLjIsIGh0dHBzOi8vbWF0cGxvdGxpYi5vcmcvgI3uAAAAAAlwSFlzAAAT/gAAE/4BB5Q5hAAA0ypJREFUeF7s3Qd0FGUXBuBLOgkhECChBAgQeu+9d6RIFQQBG4IIoqJi4VfsFQsqSFEQAZGiVFGk99577wRCIJT08p/3w9mWTbJpm9nN+5yzB012p+1mv5k797s3T1JSUpIQEREREREREaXChUeHiIiIiIiIiNLCAAIRERERERERpYkBBCIiIiIiIiJKEwMIRERERERERJQmBhCIiIiIiIiIKE0MIBARERERERFRmhhAICIiIiIiIqI0MYBARERERERERGliAIGIiIiIiIiI0sQAAhERERERERGliQEEIiIiIiIiIkoTAwhERERERERElCYGEIiIiIiIiIgoTQwgEBEREREREVGaGEAgIiIiIiIiojQxgEBEREREREREaWIAgYiIiIiIiIjSxAACEREREREREaWJAQQiIiIiIiIiShMDCERERERERESUJgYQiIiIiIiIiChNDCAQERERERERUZoYQCBycsuXL5fx48fL2rVrdbGne/fulQcPHuhiW0xdvXpVTp8+rbvtyoylS5fKZ599JjExMZlZjLJt2zb55JNP1HEiIscUFxcniYmJjrnxGXDhwgXZvXt3Bl5J9oTPZHx8fIZWidfic50dsE1XrlxRn6Po6OjsWAVl0rx58+Sdd96R2NjYTC5JZMOGDfL222/LpUuXMr0sZ8cAAjmVM2fOSP369dN84AsnN8CA9+yzz8qUKVOkevXqWbrLEydOVMf5n3/+sXm5X3/9tdStW1eaNm1q82vs4fr161K2bFmpUKGC7Nu3L9tW+eOPP0q1atXklVdeSXUdH330kXrexx9/nOFtwUnPgAEDZOfOneLp6Znh5WiKFSsm//vf/+T111/P9LKIyH4QGH3uueckKChIfRf4+PhIrVq15NVXX5Vbt27Zb0Ps7M6dO1KlShU1Tq1evdrmtX/wwQdSuXLldI1t6XXx4kW1joEDB6b3pVb1799fLS+zAd5WrVqp5SQkJKS5XWvWrFHPtXzUq1dPHn/8cfnuu+9SvbDH+4ObGzg3wWfS29tbLWv06NFqTE5NeHi4vPXWW1KpUiXx8PBQr61YsaIMGTJETp06lea2p+b27dvy/vvvq78RLBt/N8HBweLr6ysNGzaUyZMnZ8nFanohULJ161b59ttvZfDgweq4Ybs6duyY3kVlq6+++kpt14svvpjqet588031PPy9ZdTZs2dl6NChcu7cOfVeZVaZMmXk888/53mOLZKInMjhw4eTREQ93NzcUnx88803mdrrgwcPJvXp0yfTy8lu33//vToWv/32W5avasyYMele9syZM5Py5MmT1KZNmyzfnsy4fft2kr+/f5KXl1fSiRMnMrOoVOEzg/fjvffeS/V5zZs3V8+bOnVqhrfliSeeSHJxcVF/E1nlueeeU+/fzp07s2qRRJSNpk+fnuTh4WEYF4sWLZpUokQJ9XeM75j8+fMnrVixIhu3IOdER0cnlStXLsnHxyfpwIEDNm/ICy+8oI7NwoULbX5Nep0+fVqto1mzZul9qVWNGjVSyzt//nymlhcUFKSWEx8fn+Zy/vzzT8O5VoECBQwPT09Pw+etYsWKSaGhocmWderUqaTChQur5/n6+ibVr18/qWHDhurziJ/hPUtpnNm0aVNSoUKFDOvAa8qUKZPk6upq2J7PP/88ze23BvsUEBCgloO/m1atWiUNHTo06fHHH0+qXLmyYZ2dOnXK0PIz49q1a4b1a+e5+Ldq1aqZWWyW6969u9quTz75JNVl4/3G83BemFG9evVS5/n4e8oqI0aMUN+P27dvz6pFOiUGEMipaAGESpUqZet+/fvvv+qLb9CgQdm6nsz66KOPkt5///3MLsaqjAQQAINgQkJCtmxTZjx48EAFErJT2bJl1edm+fLlKa4mMTHRcBK1e/fuDG3O2bNn1QDYvn37DL0+JUeOHFHb36NHjyxdLhFlvdWrVxsuNEaNGpV06dIlw0rwPfziiy+q3+fLly9p7969Wb8BOoAL4Xv37qVrSxhASF8AoWvXrmbHF+M7xgqMP/h89evXz+z3GOOqVKmifvfyyy8n3b9/3/B7jMPjxo1TvytWrFhSVFSU2WsvX76sggv4PS7ijx49qpYHWM6XX36ZlDdvXjX+zZkzJ13vO260aEEIXERev3492eu3bduWVK9ePRWgt7ewsLCkzp07J40fP14FOn7++WddBhC0IBS+f1KCv0u8T3gfcUMuI/De4/XdunXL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LxXkpZzoe1+sWDHPdC5fvnxM8m3cuNHp0KGDU6JECXuOjhkyZIhz8ODBVEjqHPnyyy+dxo0bh9L2uOOOc1544QXf92jSpEnc773SvFevXqH3ePnll+Mee8011/heK9WorPTt2zeUZj///LNvEtCO5L9Ro0Y5GRkZNp+KFy/utG7d2lm1alVSH0Rt0QUXXGDbcJ2vtur666+3bZeXhx9+2KlSpYo9VnXhySef7Pzwww9JXSuVqO9UrVq1UNk56aSTnIULFyaVBOqzDR8+PJQnSmvVjZ9++mnM+c8++2zcOu2mm25K6nqpIi/lpG3btnHTef78+RFJmJ2d7QwcONApV66cPadkyZJOly5dnC1btqRKUictt32kQYMGJWz31X9wbdiwIe6xdevWTfqzpopDhw45Dz30UKj+mTx5su+fHvR2hBEICSjS2bFjR/Pdd9+ZkSNHmjZt2pjPP//cPPDAA2b9+vVmzpw5NiIXz+LFi83ZZ59tI90TJkwwxx57rHnuuefM4MGD7VPtW265JeLUiy++2HzyySf2dV13/vz55u677zbnnHOO+eabb5KOVhV1PXr0MO+//74ZOnSoOe+882z+KJ3OOussM2/evIRPPPWE/IILLjAbNmwwjz76qDn55JPN999/b8aNG2e6du1qvv3224jRDHrCXadOHZv/0U477bSintRJyWs5+eWXX+zTt169etnveriSJSOrqN9++820bdvWbN682dxzzz3mpJNOMu+995554okn7O+mTp2a1GdOBV9//bU599xzzfHHH28mT55snxxMnDjRXHvttTbPrr/++rjJ8Pe//91kZWXF/H7t2rU23cNH7KiMiOrF8KcToiev+MPChQvNFVdcYdNR9YfqLj+0I/nv5ptvNo899pi56qqrzJ///GezatUq28ao7pk7d66pVatW3A+lJ9ft2rWzo9tGjx5tWrRoYWbNmmXfb9OmTWb69OkR5+p977jjDtO9e3fTr18/s3HjRnPffffZ9uzLL7+0I6xgzCOPPGKGDx9uLrzwQnPdddfZNkB1jvpY6pc1b948YTKp3/X888+bYcOGmfPPP9/mxb333mv7A+prqS1xuXXa448/btLS0iLeN/y4VJeXciJKZ5WPv/zlLzFJqXYrXM+ePc0777xj87FLly5m0aJFtt/m9vvKlSuX6tlh5aWP1Lt3b3PqqafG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
