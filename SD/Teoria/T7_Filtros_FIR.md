# Tema 7. Diseño de filtros FIR (Señales Digitales)

> **Cómo leer esta guía.** (d. N) = diapositiva del PDF. **➕** = ampliación que no está en las diapositivas. **⚠️** = errata o trampa de examen.

## 0. El tema en un minuto

```text
FILTRO FIR: h(n) = b_n, longitud M
│
├── 1. Forma general ............ solo ceros (los polos, en z = 0)
├── 2. Fase lineal .............. h(n) = ±h(M−1−n)
│        ├── 4 tipos (M par/impar × simétrica/antisimétrica)
│        └── ceros en pares recíprocos
└── 3. Diseño
         ├── Ventanas ........... recortar el filtro ideal
         ├── Muestreo en frec. .. fijar H(k) y hacer IDFT
         └── Rizado óptimo ...... solo se menciona
```

**La idea central:** un FIR permite tener **fase lineal exacta**, y diseñarlo es **aproximar un filtro ideal con un número finito M de coeficientes**.

**Notación:** $M$ = número de coeficientes; orden $= M-1$; $\omega$ en rad/muestra; $f=\omega/2\pi$ es la frecuencia normalizada (de 0 a 0,5).

---

## 1. Forma general (d. 2)

La respuesta impulsiva **son los propios coeficientes**:

$$y(n)=\sum_{k=-\infty}^{\infty}h(k)\,x(n-k)=\sum_{k=0}^{M-1}b_k\,x(n-k)$$

$$H(z)=\sum_{k=0}^{M-1}b_kz^{-k}=\frac{\sum_{k=0}^{M-1}b_kz^{(M-1)-k}}{z^{M-1}}$$

- **$M-1$ ceros** y **$M-1$ polos en $z=0$**.
- Coeficientes reales ⇒ ceros reales o en parejas complejas conjugadas.
- ➕ Como todos los polos están en el origen, un FIR es **siempre estable**.

> ⚠️ **Errata (d. 2):** dice "$M$ ceros". Con $k$ de $0$ a $M-1$ el polinomio tiene grado $M-1$, así que son $M-1$.

---

## 2. Fase lineal

### 2.1. Qué es y por qué importa (d. 3-5)

$$\theta(\omega)=b-a\,\omega\qquad\Longleftrightarrow\qquad \tau_g(\omega)=-\frac{d\theta}{d\omega}=a\ \text{(retardo de grupo constante)}$$

**Intuición:** si todas las frecuencias se retrasan **el mismo tiempo**, la señal sale desplazada pero **sin deformarse**. Para ello el desfase de cada sinusoide debe ser proporcional a su frecuencia. En ciertas aplicaciones interesa, al menos en la banda pasante.

![Efecto de la fase en la suma de dos sinusoides](fig_fase_lineal.png)

| Caso | $\theta_1$ ($\omega_1=\pi/25$) | $\theta_2$ ($\omega_2=\pi/50$) | Resultado |
|---|---|---|---|
| Original | $0$ | $0$ | referencia |
| $\theta=5\omega$ | $\pi/5$ | $\pi/10$ | misma forma, desplazada 5 muestras |
| $\theta$ no proporcional a $\omega$ | $\pi/5$ | $\pi/5$ | la forma cambia |

> Matiz: $\theta=+5\omega$ es un **adelanto** de 5 muestras. Un filtro causal **retrasa**: $\theta=-a\omega$ con $a>0$.

### 2.2. Comparación visual (d. 7)

![Filtro de fase no lineal frente a FIR de fase lineal](fig_fase_lineal_vs_no.png)

| | Fase no lineal (izquierda) | FIR de fase lineal (derecha) |
|---|---|---|
| Fase | curva | recta en la banda pasante |
| Retardo de grupo | variable, con pico cerca del corte | constante: 25 muestras |
| Polos | cerca del círculo unidad | todos (50) en $z=0$ |
| Ceros | en el círculo unidad | en el círculo y en parejas recíprocas |

➕ El de la derecha tiene 50 ceros, luego $M=51$ y el retardo es $(M-1)/2=25$. Los saltos de $\pi$ en la banda eliminada aparecen al cruzar ceros situados sobre el círculo y **no rompen** la fase lineal. El de la izquierda tiene polos fuera del origen: es un IIR, que logra su transición con muchos menos coeficientes.

### 2.3. Condición de fase lineal (d. 8 y 12)

$$\boxed{h(n)=\pm h(M-1-n),\qquad n=0,1,\dots,M-1}$$

$+$ simétrica, $-$ antisimétrica (respecto al centro $n=\frac{M-1}{2}$).

**De dónde sale.** Se parte de $H(\omega)=\sum_{k=0}^{M-1}h(k)e^{-j\omega k}$ y se saca factor común el retardo central:

$$H(\omega)=e^{-j\omega\frac{M-1}{2}}\sum_{k=0}^{M-1}h(k)\,e^{j\omega\left(\frac{M-1}{2}-k\right)}$$

Al emparejar el término $k$ con el $M-1-k$ quedan exponenciales conjugadas:

- $h$ simétrica ⇒ $e^{jx}+e^{-jx}=2\cos x$
- $h$ antisimétrica ⇒ $e^{jx}-e^{-jx}=2j\,\mathrm{sen}\,x$, con $j=e^{j\pi/2}$

La suma queda **real** (salvo ese $j$), y toda la fase lineal está en la exponencial exterior. **Retardo de grupo: $(M-1)/2$ muestras.**

> ⚠️ **Errata (d. 8):** escribe $H(\omega)=\lvert H(\omega)\rvert e^{j\omega a}$. Para un retardo $a$ el signo es negativo. En general $H(\omega)=A(\omega)\,e^{j(b-a\omega)}$, con $A(\omega)$ real que **puede ser negativa**.

### 2.4. Los cuatro tipos (d. 9-10)

![Ejemplos de respuesta impulsiva de los cuatro tipos](fig_tipos_h.png)

| Tipo | $M$ | $h(n)$ | $H(\omega)$ |
|---|---|---|---|
| **I** | impar | simétrica | $e^{-j\omega\frac{M-1}{2}}\left[h\left(\frac{M-1}{2}\right)+2\sum_{k=0}^{(M-3)/2}h(k)\cos\left(\omega\frac{M-1-2k}{2}\right)\right]$ |
| **II** | par | simétrica | $e^{-j\omega\frac{M-1}{2}}\;2\sum_{k=0}^{M/2-1}h(k)\cos\left(\omega\frac{M-1-2k}{2}\right)$ |
| **III** | impar | antisimétrica | $e^{-j\left(\omega\frac{M-1}{2}-\frac{\pi}{2}\right)}\;2\sum_{k=0}^{(M-3)/2}h(k)\,\mathrm{sen}\left(\omega\frac{M-1-2k}{2}\right)$ |
| **IV** | par | antisimétrica | $e^{-j\left(\omega\frac{M-1}{2}-\frac{\pi}{2}\right)}\;2\sum_{k=0}^{M/2-1}h(k)\,\mathrm{sen}\left(\omega\frac{M-1-2k}{2}\right)$ |

En el **tipo III** la antisimetría obliga a $h\left(\frac{M-1}{2}\right)=0$.

**Truco para no memorizar cuatro fórmulas:** simétrica → coseno; antisimétrica → seno y $+\pi/2$; $M$ impar → hay muestra central suelta.

### 2.5. Ceros en pares recíprocos (d. 13)

La simetría implica $z^{M-1}H(z)=\pm H(z^{-1})$. Los polinomios en $z$ y en $1/z$ tienen las mismas raíces:

$$(z,\;z^*)\Longrightarrow\left(\frac1z,\;\frac1{z^*}\right)$$

![Agrupaciones de ceros y ceros obligados](fig_ceros.png)

➕ **Cuántos ceros arrastra uno (con $h$ real):**

| Si el cero es... | Van juntos |
|---|---|
| complejo fuera del círculo | 4: $z_0,\ z_0^*,\ 1/z_0,\ 1/z_0^*$ |
| complejo sobre el círculo | 2: $z_0,\ z_0^*$ |
| real distinto de $\pm1$ | 2: $z_0,\ 1/z_0$ |
| $z=\pm1$ | 1 |

➕ **Qué filtros puede hacer cada tipo** (muy preguntable):

| Tipo | $\lvert H\rvert=0$ obligado en | Paso bajo | Paso alto | Paso banda | Rechazo banda |
|---|---|---|---|---|---|
| I | ninguno | sí | sí | sí | sí |
| II | $\omega=\pi$ | sí | **no** | sí | **no** |
| III | $\omega=0$ y $\pi$ | **no** | **no** | sí | **no** |
| IV | $\omega=0$ | **no** | sí | sí | **no** |

---

## 3. Diseño de filtros FIR (d. 14)

Tres métodos: **ventanas**, **muestreo en frecuencia** y **rizado óptimo/constante**.

## 4. Diseño mediante ventanas

### 4.1. Procedimiento (d. 15)

1. **Elegir el filtro ideal** (paso bajo, paso alto, paso banda...). El PDF lo llama "filtro óptimo".
2. **Recortar** su respuesta impulsiva, que es infinita, con una ventana $w(n)$. Esto produce lóbulos en frecuencia.
3. **Retardar** $\frac{M-1}{2}$ muestras para que sea causal.

![Proceso de diseño por ventanas](fig_metodo_ventanas.png)

$$\boxed{h(n)=h_D\!\left(n-\tfrac{M-1}{2}\right)\cdot w(n),\qquad 0\le n\le M-1}$$

$$H_r(\omega)=e^{-j\omega\frac{M-1}{2}}\;\mathrm{TF}\left[h_{ideal}(n)\cdot w(n)\right]\quad\text{(ambas centradas en }n=0\text{)}$$

> ⚠️ **La trampa clásica:** la tabla de $h_D(n)$ está centrada en $n=0$, pero las fórmulas de las ventanas van de $0$ a $M-1$. Hay que **desplazar $h_D$, no la ventana**.

**Consecuencias (d. 16):**

- Sale un filtro de **fase lineal**, porque la $h$ ideal es simétrica (y la ventana también).
- El retardo **solo afecta a la fase**: la salida llega retrasada.
- **Lóbulo principal** de la ventana → ancho de la **banda de transición**.
- **Lóbulos laterales** → **rizado**.

### 4.2. Respuestas impulsivas ideales (d. 17)

Con $\omega_c=2\pi f_c$ y $f$ normalizada:

| Filtro | $h_D(n),\ n\neq0$ | $h_D(0)$ |
|---|---|---|
| Paso bajo | $2f_c\dfrac{\mathrm{sen}(n\omega_c)}{n\omega_c}$ | $2f_c$ |
| Paso alto | $-2f_c\dfrac{\mathrm{sen}(n\omega_c)}{n\omega_c}$ | $1-2f_c$ |
| Paso banda | $2f_2\dfrac{\mathrm{sen}(n\omega_2)}{n\omega_2}-2f_1\dfrac{\mathrm{sen}(n\omega_1)}{n\omega_1}$ | $2(f_2-f_1)$ |
| Rechazo banda | $2f_1\dfrac{\mathrm{sen}(n\omega_1)}{n\omega_1}-2f_2\dfrac{\mathrm{sen}(n\omega_2)}{n\omega_2}$ | $1-2(f_2-f_1)$ |

➕ **Basta con aprender el paso bajo (PB):** paso alto $=\delta(n)-$PB; paso banda $=$ PB($f_2$) $-$ PB($f_1$); rechazo banda $=\delta(n)-$ paso banda.
Para paso alto y rechazo banda usa **$M$ impar**.

### 4.3. Las ventanas (d. 18-19)

| Ventana | $w(n),\ 0\le n\le M-1$ | Ancho lóbulo principal | Pico lóbulo lateral |
|---|---|---|---|
| Rectangular | $1$ | $4\pi/M$ | $-13$ dB |
| Bartlett (triangular) | $1-\dfrac{2\left\lvert n-\frac{M-1}{2}\right\rvert}{M-1}$ | $8\pi/M$ | $-27$ dB |
| Hanning | $\dfrac12\left(1-\cos\dfrac{2\pi n}{M-1}\right)$ | $8\pi/M$ | $-32$ dB |
| Hamming | $0{,}54-0{,}46\cos\dfrac{2\pi n}{M-1}$ | $8\pi/M$ | $-43$ dB |

> ⚠️ **Errata importante (d. 18):** la diapositiva pone **Hamming $-32$** y **Hanning $-43$**. Están **intercambiados**: lo correcto es Hanning $\approx-32$ dB y Hamming $\approx-43$ dB (lo he comprobado numéricamente y coincide con la gráfica de la d. 19). Conviene confirmar con el profesor qué valores espera en el examen.

![Ventanas en el tiempo, en frecuencia (lineal) y en dB](fig_ventanas.png)

*Izquierda: en el tiempo. Centro: módulo en lineal. Derecha: en dB. Negro = rectangular, rojo = Hanning, azul = Hamming, verde = Bartlett.*

- **Rectangular:** transición más estrecha, pero el peor rizado.
- **Las otras tres:** transición el doble de ancha a cambio de mucho menos rizado.
- Aumentar $M$ **estrecha la transición**, pero **no reduce** apreciablemente el pico lateral: eso lo fija la forma de la ventana.

➕ El rizado junto al corte al usar la ventana rectangular es el **fenómeno de Gibbs**.

➕ **El pico lateral de la ventana no es la atenuación del filtro.** Atenuación mínima típica del filtro resultante: rectangular 21 dB, Bartlett 25 dB, Hanning 44 dB, Hamming 53 dB. Por eso Hanning, aun con lóbulos laterales más altos que Hamming, sigue siendo una buena opción (sus lóbulos decaen más rápido).

### 4.4. ➕ Receta de examen y ejemplo resuelto

1. Elige la **ventana** según la atenuación pedida.
2. Elige **$M$** según la transición: (ancho del lóbulo principal) $\le\Delta\omega$. Es una estimación prudente.
3. Sitúa $f_c$ en el **centro** de la banda de transición.
4. Calcula $h_D(n-\frac{M-1}{2})$, multiplica por $w(n)$ y **comprueba la simetría**.

**Ejemplo:** paso bajo, $f_c=0{,}25$, $M=7$, Hamming. Centro en $n=3$.

| $n$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $h_D(n-3)$ | $-0{,}1061$ | $0$ | $0{,}3183$ | $0{,}5$ | $0{,}3183$ | $0$ | $-0{,}1061$ |
| $w(n)$ | $0{,}08$ | $0{,}31$ | $0{,}77$ | $1$ | $0{,}77$ | $0{,}31$ | $0{,}08$ |
| $h(n)$ | $-0{,}0085$ | $0$ | $0{,}2451$ | $0{,}5$ | $0{,}2451$ | $0$ | $-0{,}0085$ |

---

## 5. Diseño por muestreo en frecuencia

### 5.1. Procedimiento (d. 20)

1. Fijar **$M$ valores** de la magnitud, repartidos uniformemente en la frecuencia: $\omega_k=\frac{2\pi k}{M}$.
2. Aplicar la IDFT: $\;h(n)=\mathrm{IDFT}\{H(k)\}$.

### 5.2. $H(k)$ según el tipo (d. 21)

$H(k)$ es **la tabla del apartado 2.4 evaluada en $\omega=\frac{2\pi k}{M}$**. Así la escribe el PDF:

| Tipo | $M$ y $h(n)$ | $H(k)$ |
|---|---|---|
| I | impar, simétrica | $e^{-j\frac{2\pi k}{M}\frac{M-1}{2}}\left[h\left(\frac{M-1}{2}\right)+\sum_{r=0}^{(M-3)/2}2h(r)\cos\left(\frac{2\pi k}{M}\left(\frac{M-1}{2}-r\right)\right)\right]$ |
| II | par, simétrica | $e^{-j\frac{2\pi k}{M}\frac{M-1}{2}}\sum_{r=0}^{M/2-1}2h(r)\cos\left(\frac{2\pi k}{M}\left(\frac{M-1}{2}-r\right)\right)$ |
| III | impar, antisimétrica | $e^{-j\frac{2\pi k}{M}\frac{M-1}{2}}\sum_{r=0}^{(M-3)/2}2j\,h(r)\,\mathrm{sen}\left(\frac{2\pi k}{M}\left(\frac{M-1}{2}-r\right)\right)$ |
| IV | par, antisimétrica | $e^{-j\frac{2\pi k}{M}\frac{M-1}{2}}\sum_{r=0}^{M/2-1}2j\,h(r)\,\mathrm{sen}\left(\frac{2\pi k}{M}\left(\frac{M-1}{2}-r\right)\right)$ |

### 5.3. Consecuencias (d. 22)

- ✅ En las muestras, $H(k)=H(\omega)\big\rvert_{\omega=2\pi k/M}$ es **exactamente** la fijada.
- ❌ **No asegura nada** entre muestras.

![Respuesta exacta en las muestras y rizado entre ellas](fig_muestreo.png)

### 5.4. ➕ Fórmula práctica y ejemplo

Para $h$ simétrica, escribe $H(k)=A_k\,e^{-j\pi k(M-1)/M}$ (con $A_k$ real) y usa $H(M-k)=H^*(k)$:

$$h(n)=\frac1M\left[A_0+2\sum_{k=1}^{\lfloor (M-1)/2\rfloor}A_k\cos\left(\frac{2\pi k}{M}\left(n-\frac{M-1}{2}\right)\right)\right]$$

**Ejemplo:** $M=5$, $A_0=A_1=1$, $A_2=0$:

$$h(n)=\tfrac15\left[1+2\cos\left(\tfrac{2\pi}{5}(n-2)\right)\right]=\{-0{,}1236,\ 0{,}3236,\ 0{,}6,\ 0{,}3236,\ -0{,}1236\}$$

➕ Para suavizar el rizado se deja alguna **muestra de transición** con un valor intermedio (entre 1 y 0).

## 6. Rizado óptimo / constante

El PDF solo lo menciona (d. 14). ➕ Es el método de **Parks-McClellan** (algoritmo de intercambio de Remez): reparte el error en rizados de igual altura, minimizando el error máximo. Para unas mismas especificaciones suele necesitar menos coeficientes que las ventanas.

| Método | Ventaja | Inconveniente |
|---|---|---|
| Ventanas | sencillo e intuitivo | poco control del rizado y de los bordes |
| Muestreo en frecuencia | fija valores exactos en $\omega_k$ | sin control entre muestras |
| Rizado óptimo | mínimo error máximo | requiere algoritmo iterativo |

---

## 7. Ejercicios del PDF resueltos

> Intenta cada uno **antes** de leer la solución. Las soluciones son mías, no del PDF.

### T7.1 (d. 6)

**Enunciado:** $h(n)=\delta(n)-\alpha\,\delta(n-1)$, $\alpha$ real. Amplitud, fase y retardo de grupo. ¿Qué ocurre con la linealidad para $\alpha=1$ y $\alpha=-1$?

**Solución:**

$$H(\omega)=1-\alpha e^{-j\omega}=(1-\alpha\cos\omega)+j\,\alpha\,\mathrm{sen}\,\omega$$

$$\lvert H(\omega)\rvert=\sqrt{1+\alpha^2-2\alpha\cos\omega}\qquad\theta(\omega)=\arctan\frac{\alpha\,\mathrm{sen}\,\omega}{1-\alpha\cos\omega}$$

(si $1-\alpha\cos\omega<0$, suma $\pm\pi$ al arcotangente)

$$\tau_g(\omega)=-\frac{d\theta}{d\omega}=\frac{\alpha^2-\alpha\cos\omega}{1+\alpha^2-2\alpha\cos\omega}$$

En general $\tau_g$ depende de $\omega$: **fase no lineal** (salvo el caso trivial $\alpha=0$). La "linealidad" del enunciado se refiere a la **fase**; el sistema es lineal para cualquier $\alpha$.

| | $\alpha=1$ | $\alpha=-1$ |
|---|---|---|
| $h(n)$ | $\{1,-1\}$ antisimétrica | $\{1,1\}$ simétrica |
| Tipo ($M=2$) | IV | II |
| $H(\omega)$ | $2\,\mathrm{sen}(\omega/2)\,e^{j(\pi/2-\omega/2)}$ | $2\cos(\omega/2)\,e^{-j\omega/2}$ |
| $\tau_g$ | $1/2$ | $1/2$ |
| Cero en | $\omega=0$ (paso alto) | $\omega=\pi$ (paso bajo) |

Ambos tienen **fase lineal**, con retardo de media muestra.

### T7.2 (d. 11)

**a) Condiciones.** Para ser realizable: causal y de longitud finita. Para fase lineal: $h(n)=\pm h(M-1-n)$. Motivo: los términos se emparejan en exponenciales conjugadas y queda $e^{-j\omega(M-1)/2}$ por una función real (por $j$ si es antisimétrica).

**b) $M=5$, simétrica (tipo I):** $h=\{h_0,h_1,h_2,h_1,h_0\}$

$$y(n)=h_0[x(n)+x(n-4)]+h_1[x(n-1)+x(n-3)]+h_2\,x(n-2)$$

$$H(\omega)=e^{-j2\omega}\left[h_2+2h_1\cos\omega+2h_0\cos2\omega\right],\qquad\tau_g=2$$

**c) $M=4$, antisimétrica (tipo IV):** $h=\{h_0,h_1,-h_1,-h_0\}$

$$y(n)=h_0[x(n)-x(n-3)]+h_1[x(n-1)-x(n-2)]$$

$$H(\omega)=e^{-j\left(\frac{3\omega}{2}-\frac{\pi}{2}\right)}\,2\left[h_0\,\mathrm{sen}\frac{3\omega}{2}+h_1\,\mathrm{sen}\frac{\omega}{2}\right],\qquad\tau_g=1{,}5$$

### CT7.1 (d. 23)

**Enunciado:** $y(n)=\sum_{k=0}^{N}b(k)x(n-k)$. Hallar el filtro de **menor orden** con: fase lineal; rechazo de $\omega=\pi/3$; $\lvert H\rvert=1$ en $\omega=0$ y $\omega=\pi$.

**1. El rechazo** exige ceros en $e^{\pm j\pi/3}$:

$$(1-e^{j\pi/3}z^{-1})(1-e^{-j\pi/3}z^{-1})=1-z^{-1}+z^{-2}$$

**2. ¿Basta orden 2?** $H=c\,(1-z^{-1}+z^{-2})$ da $H(1)=c$ y $H(-1)=3c$. No.

**3. ¿Orden 3?** El factor añadido tendría que mantener la fase lineal: $(1\pm z^{-1})$, que anula $\omega=0$ o $\omega=\pi$. No.

**4. Orden 4:**

$$H(z)=(1-z^{-1}+z^{-2})(c_0+c_1z^{-1}+c_0z^{-2})$$

$$H(1)=2c_0+c_1=\pm1\qquad H(-1)=3(2c_0-c_1)=\pm1$$

Como solo se pide **magnitud** 1, el signo es libre y hay dos soluciones distintas (y sus opuestas):

| Solución | $c_0,\ c_1$ | $b(0),\dots,b(4)$ |
|---|---|---|
| **A** ($H(1)=H(-1)=1$) | $1/3,\ 1/3$ | $\{1/3,\ 0,\ 1/3,\ 0,\ 1/3\}$ |
| **B** ($H(1)=1,\ H(-1)=-1$) | $1/6,\ 2/3$ | $\{1/6,\ 1/2,\ -1/3,\ 1/2,\ 1/6\}$ |

![Magnitud de las dos soluciones](fig_ct71.png)

---

## 8. Para el 10: autoexamen

Tapa las respuestas (están debajo) y contesta:

1. ¿Cuántos ceros y polos tiene un FIR de longitud $M$?
2. ¿Qué retardo de grupo tiene un FIR de fase lineal con $M=21$?
3. ¿Por qué no sirve el tipo II para un paso alto?
4. Si $z_0=0{,}5e^{j\pi/4}$ es cero de un FIR real de fase lineal, ¿cuáles más lo son?
5. ¿Cómo estrechas la transición en el método de ventanas? ¿Y cómo bajas el rizado?
6. ¿Qué garantiza el muestreo en frecuencia?

**Respuestas:** 1) $M-1$ y $M-1$ (en $z=0$). 2) 10 muestras. 3) Tiene un cero obligado en $\omega=\pi$. 4) $0{,}5e^{-j\pi/4}$, $2e^{j\pi/4}$, $2e^{-j\pi/4}$. 5) Subiendo $M$; cambiando de ventana. 6) La respuesta exacta solo en $\omega_k=2\pi k/M$.
