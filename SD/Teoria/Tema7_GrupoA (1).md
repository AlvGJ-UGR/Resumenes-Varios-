# Tema7_GrupoA (1)

## Tema 7. Diseño de Filtros FIR

### 1. Filtros FIR. Forma General

* **Definición**: Filtro cuya respuesta impulsiva coincide con los propios coeficientes $b_k$.
* **Función de transferencia**: Contiene $M$ ceros y el mismo número de polos en $z=0$.
* **Propiedades de los coeficientes**: Si los coeficientes son reales $\rightarrow$ ceros reales o complejos conjugados.

#### 1.1. Ecuaciones fundamentales

**Ecuación de diferencia (Salida $y(n)$):**
$$y(n) = \sum_{k=-\infty}^{\infty} h(k)x(n-k) = \sum_{k=0}^{M-1} b_k x(n-k)$$

**Función de transferencia $H(z)$:**
$$H(z) = \sum_{k=0}^{M-1} b_k z^{-k} = \frac{\sum_{k=0}^{M-1} b_k z^{(M-1)-k}}{z^{(M-1)}}$$

---

### 2. Filtros FIR. Fase Lineal

* **Definición**: Filtro que presenta un **retardo de grupo** constante.
* **Condición matemática**: $-\frac{d\theta}{d\omega} = a$
* **Utilidad**: En ciertas aplicaciones interesa un filtro de fase lineal (al menos en la banda pasante).

![Gráficas de señales sinusoidales y su suma](Tema7_GrupoA%20%281%29_img/p003.png)
*Gráficas de señales sinusoidales y su suma (p. 3)*

| Componente | Frecuencia angular ($\omega$) | Fase ($\theta$) | Eje vertical | Eje horizontal |
| :--- | :--- | :--- | :--- | :--- |
| **Onda sinusoidal 1** | $\omega_1 = \pi/25$ | $\theta_1 = 0$ | -1 a 1 | 0 a 100 |
| **Onda sinusoidal 2** | $\omega_2 = \pi/50$ | $\theta_2 = 0$ | -1 a 1 | 0 a 100 |
| **Suma $x_1(t) + x_2(t)$** | - | - | -2 a 2 | 0 a 100 |

## Tema 7. Diseño de Filtros FIR
### 1. Filtros FIR. Forma General
#### 1.1. Ecuaciones fundamentales
### 2. Filtros FIR. Fase Lineal

#### 2.1. Concepto de Fase Lineal
La **fase lineal** ocurre cuando las fases de las sinusoides se modifican proporcionalmente a su frecuencia. Esto garantiza que la forma de la señal suma se mantenga tras la transformación.

* **Condición de fase lineal:** $\theta = b - a \cdot \omega$
* **Relación con el retardo de grupo:** $-\frac{d\theta}{d\omega} = a$

![Gráficas de sinusoides y su suma](Tema7_GrupoA%20%281%29_img/p004.png)
*Gráficas de sinusoides y su suma (p. 4)*
* **Caso con fase lineal:**
    * $\omega_1 = \pi/25, \theta_1 = \pi/5$
    * $\omega_2 = \pi/50, \theta_2 = \pi/10$
    * Relación: $\theta = \omega \cdot 5$ (proporcionalidad mantenida).
    * **Resultado:** La forma de la señal suma $x_1(t) + x_2(t)$ se mantiene.

![Gráficas de señales sinusoidales y su suma](Tema7_GrupoA%20%281%29_img/p005.png)
*Gráficas de señales sinusoidales y su suma (p. 5)*
* **Caso sin fase lineal:**
    * $\omega_1 = \pi/25, \theta_1 = \pi/5$
    * $\omega_2 = \pi/50, \theta_2 = \pi/5$
    * Relación: $\theta \not\propto \omega$ (no hay proporcionalidad).
    * **Resultado:** La forma de la señal cambia.

| Característica | Fase Lineal | Fase No Lineal |
| :--- | :--- | :--- |
| **Relación $\theta$ vs $\omega$** | Proporcional ($\theta = b - a \cdot \omega$) | No proporcional ($\theta \not\propto \omega$) |
| **Forma de la señal suma** | Se mantiene la forma original | La forma de la señal cambia |

> ⚠ (REVISAR p. 5: posible corrección «$\theta_2 := \pi/5$» -> «$\theta_2 = \pi/5$»)

#### 2.2. Ejercicio T7.1
**Enunciado:** Calcule la amplitud y fase de la respuesta en frecuencias y el retardo de grupo de un sistema con la siguiente respuesta al impulso unidad $h(n) = \delta(n) - \alpha\delta(n-1)$, con $\alpha$ real. ¿Qué ocurre con la linealidad del sistema para $\alpha=1$? ¿Y para $\alpha=-1$?

## Tema 7. Diseño de Filtros FIR
### 1. Filtros FIR. Forma General
#### 1.1. Ecuaciones fundamentales
### 2. Filtros FIR. Fase Lineal
#### 2.1. Concepto de Fase Lineal

| Característica | Filtro de fase no lineal | Filtro FIR de fase lineal |
| :--- | :--- | :--- |
| **Magnitud** | Caída abrupta (ej. cerca de $\omega = 0.25$) | Caída suave |
| **Fase** | Forma escalonada | Lineal (línea recta con pendiente negativa) |
| **Retardo de grupo** | Presenta un pico pronunciado (ej. cerca de $\omega = 0.25$) | Constante (línea horizontal) |
| **Polos y ceros** | Ceros ('x') y polos ('o') distribuidos de forma asimétrica respecto al círculo unitario | Ceros ('o') situados simétricamente respecto al círculo unitario y polos ('x') en el origen |

![Magnitud y Fase del filtro de fase no lineal](Tema7_GrupoA%20%281%29_img/p007.png)
*Magnitud y Fase del filtro de fase no lineal (p. 7)*


(REVISAR p. 7: posible corrección «Eje Y (der): Fase (radianes) (de 0.224 a -12.116).» -> «Eje Y (der): Fase (radianes) (de 0.224 a -12.1116).»)
(REVISAR p. 7: posible corrección «Eje Y (der): Fase (radianes) (de -0.142 a -35.64).» -> «Eje Y (der): Fase (radianes) (de -0.142 a -35.64).»)
(REVISAR p. 7: posible corrección «Diagrama de polos y ceros: Muestra ceros (círculos 'o') situados simétricamente respecto al círculo unitario y polos (cruces 'x') en el origen (marcado con el valor 50).» -> «Diagrama de polos y ceros: Muestra ceros (círculos 'o') situados simétricamente respecto al círculo unitario y polos (cruces 'x') en el origen (marcado con el valor 50).»)

#### 2.2. Ejercicio T7.1

Un filtro FIR de fase lineal implica que su **respuesta en frecuencia** tiene la forma:
$$H(\omega) = |H(\omega)| e^{j\omega\alpha}$$

Donde la respuesta en frecuencia también se define por la suma de sus coeficientes:
$$H(\omega) = \sum_{k=0}^{M-1} h(k) e^{-j\omega k}$$

Para tratar de ponerlo en pares de exponenciales conjugadas ($\rightarrow$ sinusoides), se utiliza la siguiente expresión:
$$H(\omega) = e^{-j\omega \frac{M-1}{2}} \sum_{k=0}^{M-1} h(k) e^{j\omega (\frac{M-1}{2} - k)}$$

##### Tipos de filtros según simetría de $h(n)$

**a) Si $M$ es par y $h$ es simétrica (Tipo II):**
*   **Condición de simetría:** $h(n) = h(M - 1 - n)$
*   **Respuesta en frecuencia:**
$$H(\omega) = e^{-j\omega(M-1)/2} 2 \sum_{k=0}^{\frac{M}{2}-1} h(k) \cos \left( \frac{\omega}{2}(M - 1 - 2k) \right)$$

![Gráfica Tipo II. Simétrico. N par. Eje vertical $h(n)=h(N-1-n)$ con valores de -0.5 a 1.5. Eje horizontal $n$ de -1 a 4. Muestra una secuencia simétrica con valores positivos en $n=0, 1, 2, 3$ (aproximadamente 0.2, 0.5, 0.5, 0.2).](Tema7_GrupoA%20%281%29_img/p009.png)
*Gráfica Tipo II. Simétrico. N par. Eje vertical $h(n)=h(N-1-n)$ con valores de -0.5 a 1.5. Eje horizontal $n$ de -1 a 4. Muestra una secuencia simétrica con valores positivos en $n=0, 1, 2, 3$ (aproximadamente 0.2, 0.5, 0.5, 0.2). (p. 9)*

**b) Si $M$ es par y $h$ es antisimétrica (Tipo IV):**
*   **Condición de antisimetría:** $h(n) = -h(M - 1 - n)$
*   **Respuesta en frecuencia:**
$$H(\omega) = e^{-j\left(\omega\frac{M-1}{2} - \frac{\pi}{2}\right)} 2 \sum_{k=0}^{\frac{M}{2}-1} h(k) \operatorname{sen} \left( \frac{\omega}{2}(M - 1 - 2k) \right)$$



##### Tipos de filtros según simetría de $h(n)$

| Tipo | Simetría de $h(n)$ | Condición de $h(n)$ | Características |
| :--- | :--- | :--- | :--- |
| **Tipo I** | **Simétrica** | $h(n) = h(M - 1 - n)$ | $M$ es impar |
| **Tipo III** | **Antisimétrica** | $h(n) = -h(M - 1 - n)$ | $M$ es impar; $h\left(\frac{M-1}{2}\right) = 0$ |

---

## Tema 7. Diseño de Filtros FIR
### 1. Filtros FIR. Forma General
#### 1.1. Ecuaciones fundamentales
#### 2. Filtros FIR. Fase Lineal
#### 2.1. Concepto de Fase Lineal
Un filtro FIR tiene **fase lineal** si se verifica la siguiente condición:
$$h(n) = \pm h(M - 1 - n) \qquad n = 0, 1, \dots, M - 1$$

![Gráfica de la respuesta al impulso $h(n)$ que muestra la simetría o antisimetría respecto al centro del filtro. El eje horizontal tiene un punto marcado como $M$. La gráfica presenta una parte negra (izquierda), una parte verde (superior derecha) y una parte roja (inferior derecha), mostrando la relación de simetría/antisimetría respecto a la línea discontinua vertical central.](Tema7_GrupoA%20%281%29_img/p012.png)
*Gráfica de la respuesta al impulso $h(n)$ que muestra la simetría o antisimetría respecto al centro del filtro. El eje horizontal tiene un punto marcado como $M$. La gráfica presenta una parte negra (izquierda), una parte verde (superior derecha) y una parte roja (inferior derecha), mostrando la relación de simetría/antisimetría respecto a la línea discontinua vertical central. (p. 12)*

**a) Si $M$ impar y $h$ simétrica (Tipo I):**
$$h(n) = h(M - 1 - n)$$

$$H(\omega) = e^{-j\omega\frac{M-1}{2}} \left[ h\left(\frac{M-1}{2}\right) + 2 \sum_{k=0}^{\frac{M-3}{2}} h(k) \cos\left(\omega \frac{M-1-2k}{2}\right) \right]$$

![Tipo I. Simétrico. N impar. Gráfica de $h(n)=h(N-1-n)$ vs $n$. Muestra valores simétricos alrededor de $n=2$: $h(0) \approx 0.3$, $h(1) = 0.5$, $h(2) = 1$, $h(3) = 0.5$, $h(4) \approx 0.3$.](Tema7_GrupoA%20%281%29_img/p010.png)
*Tipo I. Simétrico. N impar. Gráfica de $h(n)=h(N-1-n)$ vs $n$. Muestra valores simétricos alrededor de $n=2$: $h(0) \approx 0.3$, $h(1) = 0.5$, $h(2) = 1$, $h(3) = 0.5$, $h(4) \approx 0.3$. (p. 10)*

**b) Si $M$ impar y $h$ antisimétrica (tipo III):**
$$h(n) = -h(M - 1 - n) \rightarrow h\left(\frac{M-1}{2}\right) = 0$$

$$H(\omega) = e^{-j\left(\omega\frac{M-1}{2} - \frac{\pi}{2}\right)} 2 \sum_{k=0}^{\frac{M-3}{2}} h(k) \operatorname{sen}\left(\omega \frac{M-1-2k}{2}\right)$$



#### 2.2. Ejercicio T7.1
*(Nota: El material no contiene la resolución de este ejercicio, solo el enunciado del T7.2 que parece referirse a los conceptos previos)*

**Ejercicio T7.2:**
En el caso de un filtro FIR:
a. Qué condiciones debe cumplir un filtro FIR realizable para que sea lineal, describa brevemente por qué.
b. Halle el filtro FIR para $M=5$ y respuesta impulsiva simétrica.
c. Halle el filtro FIR para $M=4$ y respuesta impulsiva antisimétrica.

## Tema 7. Diseño de Filtros FIR
### 1. Filtros FIR. Forma General
#### 1.1. Ecuaciones fundamentales
### 2. Filtros FIR. Fase Lineal
#### 2.1. Concepto de Fase Lineal
* **Propiedad de los ceros**: Los ceros de un filtro FIR de fase lineal aparecen en pares recíprocos:
$$(z, z^*) \implies \left(\frac{1}{z}, \frac{1}{z^*}\right)$$
* **Relación matemática**: Los filtros FIR de fase lineal verifican que:
$$z^{M-1}H(z) = \pm H(z^{-1})$$
* **Implicación**: Ambos polinomios (en $z$ y $1/z$) tienen las mismas raíces.

#### 2.2. Ejercicio T7.1
# Diseño de Filtros FIR
* Diseño por ventanas.
* Diseño mediante muestreo en frecuencias.
* Otros: diseño de rizado óptimo/constante.

# Diseño mediante ventanas
* Diseño intuitivo con el siguiente procedimiento:
    * Escoger un **filtro óptimo** que cumpla con nuestras necesidades (paso bajo, paso alto, paso banda, etc.).
    * Recortar su respuesta impulsiva mediante la aplicación de una ventana $\rightarrow$ lóbulos en frecuencia.
    * Aplicar un retardo a fin de obtener los coeficientes de un filtro causal.

# Diseño de Filtros FIR

## Diseño mediante ventanas

### 1. Concepto de diseño
La respuesta del filtro diseñado se obtiene mediante la convolución de la respuesta impulsiva ideal con una ventana, lo que se expresa matemáticamente como:

$$H_r(\omega) = e^{-j\omega \frac{M-1}{2}} \text{TF}[h_{ideal}(n) \cdot w(n)]$$

**Consecuencias del diseño mediante ventanas:**
* Se obtiene un filtro de **fase lineal** (debido a que la respuesta impulsiva del filtro ideal es simétrica).
* El **retardo** introducido solo afecta a la fase (se refleja en un retardo a la salida del filtro).
* La **ventana** $w(n)$ determina las características del filtro:
    * El **lóbulo principal** marcará el ancho de banda de transición.
    * Los **lóbulos laterales** marcarán el rizado.

### 2. Respuesta impulsiva ideal $h_D(n)$
Dependiendo del tipo de filtro, la respuesta impulsiva ideal se define según los valores de $h_D(n)$ para $n \neq 0$ y para $n = 0$:

| Tipo de filtro | $h_D(n), n \neq 0$ | $h_D(0)$ |
| :--- | :---: | :---: |
| **Paso bajo** | $2f_c \frac{\sin(n\omega_c)}{n\omega_c}$ | $2f_c$ |
| **Paso alto** | $-2f_c \frac{\sin(n\omega_c)}{n\omega_c}$ | $1 - 2f_c$ |
| **Paso banda** | $2f_2 \frac{\sin(n\omega_2)}{n\omega_2} - 2f_1 \frac{\sin(n\omega_1)}{n\omega_1}$ | $2(f_2 - f_1)$ |
| **Rechazo banda** | $2f_1 \frac{\sin(n\omega_1)}{n\omega_1} - 2f_2 \frac{\sin(n\omega_2)}{n\omega_2}$ | $1 - 2(f_2 - f_1)$ |

### 3. Ventanas
Las ventanas se definen para el intervalo $0 \le n \le M-1$.

| Ventana | $h(n), 0 \le n \le M-1$ | Ancho lobular | Pico lóbulo lateral [dB] |
| :--- | :--- | :---: | :---: |
| **Rectangular** | $1$ | $4\pi/M$ | $-13$ |
| **Bartlett (triangular)** | $1 - \frac{2 \left| n - \frac{M-1}{2} \right|}{M-1}$ | $8\pi/M$ | $-27$ |
| **Hamming** | $0,54 - 0,46 \cos \frac{2\pi n}{M-1}$ | $8\pi/M$ | $-32$ |
| **Hanning** | $\frac{1}{2} \left( 1 - \cos \frac{2\pi n}{M-1} \right)$ | $8\pi/M$ | $-43$ |

## Diseño mediante ventanas

### 1. Concepto de diseño
Gráficamente, las ventanas se representan en el dominio del tiempo y de la frecuencia.

![Gráficas de comparación de ventanas: Rectangular, Hanning, Hamming y Bartlett en el dominio del tiempo y la frecuencia.](Tema7_GrupoA%20%281%29_img/p019.png)
*Gráficas de comparación de ventanas: Rectangular, Hanning, Hamming y Bartlett en el dominio del tiempo y la frecuencia. (p. 19)*

*   **Dominio del tiempo:**
    *   **Rectangular:** Es constante.
    *   **Hanning, Hamming y Bartlett:** Decaen hacia los extremos.
*   **Dominio de la frecuencia (magnitud):**
    *   Se observa el espectro de las ventanas.
    *   Se evidencia la presencia de **lóbulos laterales** y la atenuación de la ventana rectangular en comparación con las demás.

### 2. Diseño por muestreo en frecuencia

*   **Concepto:** En este método se establecen $M$ valores de la respuesta en magnitud, distribuidos uniformemente sobre la frecuencia normalizada.
*   **Procedimiento:** Mediante la $\text{IDFT}$ se obtiene la respuesta impulsiva del filtro correspondiente:
    $$h(n) = \text{IDFT}(H(k))$$

#### 2.1. Tipos de filtros según simetría de $h(n)$ y longitud $M$

Dependiendo del tipo de simetría y de longitud (par o impar) se obtienen distintos tipos de filtros:

| Filtro | Características | Expresión analítica de $H(k)$ |
| :--- | :--- | :--- |
| **Tipo I** | $M$ impar y $h(n)$ simétrica | $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})} \left[ h\left(\frac{M-1}{2}\right) + \sum_{r=0}^{\frac{M-3}{2}} 2h(r) \cos\left(\frac{2\pi k}{M} \left(\frac{M-1}{2} - r\right)\right) \right]$ |
| **Tipo II** | $M$ par y $h(n)$ simétrica | $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})} \left[ \sum_{r=0}^{\frac{M}{2}-1} 2h(r) \cos\left(\frac{2\pi k}{M} \left(\frac{M-1}{2} - r\right)\right) \right]$ |
| **Tipo III** | $M$ impar y $h(n)$ antisimétrica | $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})} \left[ \sum_{r=0}^{\frac{M-3}{2}} 2jh(r) \operatorname{sen}\left(\frac{2\pi k}{M} \left(\frac{M-1}{2} - r\right)\right) \right]$ |
| **Tipo IV** | $M$ par y $h(n)$ antisimétrica | $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})} \left[ \sum_{r=0}^{\frac{M}{2}-1} 2jh(r) \operatorname{sen}\left(\frac{2\pi k}{M} \left(\frac{M-1}{2} - r\right)\right) \right]$ |

## Diseño mediante ventanas
### 2. Diseño por muestreo en frecuencia

#### 2.1. Tipos de filtros según simetría de $h(n)$ y longitud $M$

* **Consecuencias del diseño mediante muestreo en frecuencia:**
    * El diseño asegura que la respuesta en $H(k) = H(\omega)|_{\omega = \frac{2\pi k}{M}}$ va a ser exactamente la que hemos establecido.
    * **No asegura** lo que ocurre en el resto de puntos.

---

# Ejercicio

#### 2.2. Ejercicio T7.1

**Enunciado:**
La relación entre la entrada y la salida de un filtro FIR es la siguiente:
$$y(n) = \sum_{k=0}^{N} b(k)x(n-k)$$
Encuentre los coeficientes $b(k)$ del filtro de menor orden que satisface todas las siguientes condiciones:
a. El filtro tenga **fase lineal**.
b. El filtro **rechace** la sinusoide de frecuencia $\omega = \pi/3$.
c. La **magnitud** de la respuesta en frecuencias sea igual a 1 en $\omega = 0$ y $\omega = \pi$.

## Imprescindible para el examen (ideas y fórmulas que hay que dominar)

**Ecuaciones fundamentales de filtros FIR**
*   Ecuación de diferencia: $y(n) = \sum_{k=0}^{M-1} b_k x(n-k)$
*   Función de transferencia: $H(z) = \sum_{k=0}^{M-1} b_k z^{-k} = \frac{\sum_{k=0}^{M-1} b_k z^{(M-1)-k}}{z^{(M-1)}}$
*   Respuesta en frecuencia: $H(\omega) = \sum_{k=0}^{M-1} h(k) e^{-j\omega k}$

**Fase Lineal**
*   Condición matemática: $-\frac{d\theta}{d\omega} = a$ (retardo de grupo constante).
*   Condición de fase lineal: $\theta = b - a \cdot \omega$.
*   Propiedad de los ceros: Aparecen en pares recíprocos: $(z, z^*) \implies \left(\frac{1}{z}, \frac{1}{z^*}\right)$.
*   Relación matemática: $z^{M-1}H(z) = \pm H(z^{-1})$.
*   Condición de simetría/antisimetría: $h(n) = \pm h(M - 1 - n)$.

**Tipos de filtros según simetría de $h(n)$ y longitud $M$**
*   **Tipo I:** $M$ impar y $h(n)$ simétrica.
*   **Tipo II:** $M$ par y $h(n)$ simétrica.
*   **Tipo III:** $M$ impar y $h(n)$ antisimétrica ($h\left(\frac{M-1}{2}\right) = 0$).
*   **Tipo IV:** $M$ par y $h(n)$ antisimétrica.

**Diseño mediante ventanas**
*   Fórmula de diseño: $H_r(\omega) = e^{-j\omega \frac{M-1}{2}} \text{TF}[h_{ideal}(n) \cdot w(n)]$
*   **Ventanas:**
    *   Rectangular: $w(n) = 1$. Ancho lobular: $4\pi/M$. Pico lóbulo lateral: $-13$ dB.
    *   Bartlett: $w(n) = 1 - \frac{2 \left| n - \frac{M-1}{2} \right|}{M-1}$. Ancho lobular: $8\pi/M$. Pico lóbulo lateral: $-27$ dB.
    *   Hamming: $w(n) = 0,54 - 0,46 \cos \frac{2\pi n}{M-1}$. Ancho lobular: $8\pi/M$. Pico lóbulo lateral: $-32$ dB.
    *   Hanning: $w(n) = \frac{1}{2} \left( 1 - \cos \frac{2\pi n}{M-1} \right)$. Ancho lobular: $8\pi/M$. Pico lóbulo lateral: $-43$ dB.

**Diseño por muestreo en frecuencia**
*   Procedimiento: $h(n) = \text{IDFT}(H(k))$.
*   Garantiza la respuesta en los puntos establecidos $H(k) = H(\omega)|_{\omega = \frac{2\pi k}{M}}$, pero no asegura el comportamiento en el resto de puntos.

## Errores típicos

*   Asumir que el diseño por muestreo en frecuencia asegura la respuesta en todos los puntos de frecuencia (solo asegura los puntos muestreados).
*   Confundir la condición de simetría para filtros de $M$ par e impar (por ejemplo, en el Tipo III, el coeficiente central debe ser cero).

## Autoevaluación

**Teoría**
¿Qué determina el ancho de banda de transición y el rizado en un filtro diseñado mediante ventanas?
<details><summary>Respuesta</summary>El lóbulo principal de la ventana determina el ancho de banda de transición y los lóbulos laterales determinan el rizado.</details>

¿Cuál es la diferencia principal entre un filtro de fase lineal y uno de fase no lineal en cuanto a su retardo de grupo?
<details><summary>Respuesta</summary>El filtro de fase lineal presenta un retardo de grupo constante (línea horizontal), mientras que el de fase no lineal presenta un pico pronunciado en su retardo de grupo.</details>

**Aplicación**
Si un filtro FIR tiene ceros en $z = 0.5e^{j\pi/4}$, ¿dónde se encuentran sus pares recíprocos?
<details><summary>Respuesta</summary>Los ceros aparecen en pares recíprocos: $\frac{1}{0.5}e^{-j\pi/4} = 2e^{-j\pi/4}$ y su conjugado $2e^{j\pi/4}$.</details>

**Relación entre conceptos**
¿Cómo afecta la aplicación de una ventana al diseño de un filtro FIR ideal?
<details><summary>Respuesta</summary>La aplicación de una ventana mediante la convolución de la respuesta impulsiva ideal con la ventana $w(n)$ permite obtener un filtro de fase lineal (si la respuesta ideal es simétrica) y determina las características de transición y rizado del filtro resultante.</details>

## Posibles erratas del material

Sugerencias del modelo, compruébalas:

* Página 4: Dice que la relación matemática es $\theta = \omega \cdot 5$. Sin embargo, para la segunda sinusoide $\omega_2 = \pi/50$ y $\theta_2 = \pi/10$, la relación sería $\theta_2 = \omega_2 \cdot 5$, pero para la primera $\omega_1 = \pi/25$ y $\theta_1 = \pi/5$, la relación es $\theta_1 = \omega_1 \cdot 5$. Aunque la relación es consistente entre ambas, el texto dice "Si modificamos las fases de las sinusoides proporcionalmente a su frecuencia", lo cual es coherente, pero la expresión $(\theta = \omega \cdot 5)$ es una simplificación que solo se cumple para esos valores específicos. (REVISAR p. 4).
* Página 5: En la Gráfica 2, el parámetro se indica como $\theta_2 = \pi/5$, mientras que en la Gráfica 1 es $\theta_1 = \pi/5$. Esto implica que $\theta_1 = \theta_2$, por lo que la fase no es proporcional a la frecuencia ($\theta \not\propto \omega$), lo cual es coherente con el texto, pero contradice la estructura de la página 4 donde se usaba una constante de proporcionalidad. (REVISAR p. 5).

* Página 9, en la descripción de la , la descripción del eje horizontal ($n$ de -1 a 4) es inconsistente con la definición de la secuencia simétrica para $M$ par donde los índices de la suma van de $k=0$ a $\frac{M}{2}-1$. Si el eje horizontal comienza en $n=-1$, no se ajusta a la definición de la suma de la respuesta al impulso $h(k)$ que parte de $k=0$. Se debe comprobar el rango de los índices $n$ en la gráfica.

* Página 9, en la descripción de la , la descripción de la secuencia es inconsistente con la definición de antisimetría $h(n) = -h(M - 1 - n)$ para $M$ par. Si la secuencia es antisimétrica y $M$ es par, el número de elementos es par, pero la descripción de los valores en $n=0, 1, 2, 3$ sugiere una longitud de 4 elementos, lo cual es consistente, pero la transición de signos debe ser revisada para asegurar que se cumple la condición de antisimetría respecto al centro de la secuencia. Se debe comprobar la correspondencia entre los valores de la gráfica y la condición $h(n) = -h(M - 1 - n)$.

* Página 10, en la sección de Tipo I: La fórmula de $H(\omega)$ utiliza el índice de sumatoria hasta $\frac{M-3}{2}$, pero la gráfica de la FIGURA:10 indica que para un filtro con $M$ impar (donde $M=5$ según los valores mostrados $h(0)$ a $h(4)$), el centro es $n=2$. Sin embargo, la fórmula de la respuesta al impulso $h(n) = h(M-1-n)$ para $M=5$ daría $h(n) = h(4-n)$, lo cual es consistente, pero la expresión de la sumatoria en $H(\omega)$ debe ser verificada con el término central $h(\frac{M-1}{2})$ para asegurar que no se duplique el valor central o se omita.
* Página 10, en la sección de Tipo III: La gráfica de la FIGURA:10 muestra valores antisimétricos respecto a $n=2$ (ej. $h(1) \approx -0.5$ y $h(3) \approx 0.5$), pero el texto dice "M impar" y la gráfica muestra valores para $n=0, 1, 2, 3, 4$ (5 muestras), lo cual es consistente con $M=5$. Sin embargo, la fórmula de $H(\omega)$ para el caso antisimétrico incluye un término de fase $e^{-j(\omega\frac{M-1}{2} - \frac{\pi}{2})}$, lo cual debe comprobarse frente a la definición estándar de fase lineal para filtros antisimétricos.
* Página 11, Ejercicio T7.2, inciso c: El enunciado pide hallar el filtro para $M=4$ y respuesta impulsiva antisimétrica. Según la teoría de la página 10, los filtros antisimétricos (Tipo III) requieren que $M$ sea impar para que el término central sea cero ($h(\frac{M-1}{2}) = 0$). Si $M=4$ (par), la condición de antisimetría $h(n) = -h(M-1-n)$ implicaría que no hay un término central único, lo que podría entrar en conflicto con la definición de Tipo III presentada. (REVISAR p. 10 y 11).
* Página 12, FIGURA:12: La descripción indica que el eje horizontal tiene un punto marcado como $M$, pero en la definición de la página 10 y 12, los índices de $n$ van de $0$ a $M-1$. (REVISAR p. 12).

* Página 17, en la tabla de tipos de filtro, la respuesta impulsiva ideal $h_D(n)$ para el filtro de Paso alto es $-2f_c \frac{\sin(n\omega_c)}{n\omega_c}$ para $n \neq 0$ y $1 - 2f_c$ para $n=0$; sin embargo, la expresión para $n \neq 0$ es el negativo de la del filtro de Paso bajo, lo cual es coherente, pero el valor de $h_D(0)$ para el Paso alto ($1 - 2f_c$) no sigue la lógica de la suma de componentes si se considera como un filtro de paso alto ideal (que debería ser $1 - h_{paso\_bajo}(n)$), lo que podría implicar una inconsistencia en la definición de los términos $f_c$ o la normalización. Se debe comprobar la definición de $h_D(0)$ para el filtro de Paso alto.
* Página 17, en la tabla de tipos de filtro, el valor de $h_D(0)$ para el filtro de Rechazo banda es $1 - 2(f_2 - f_1)$; si el filtro de Rechazo banda es la resta de dos filtros de Paso bajo (como indica la fórmula de $h_D(n)$), el valor en $n=0$ debería ser $2f_2 - 2f_1$ (o $2(f_2 - f_1)$), pero el texto indica $1 - 2(f_2 - f_1)$. Se debe comprobar si el filtro de Rechazo banda se define como la resta de los filtros de Paso bajo o como el complemento de un filtro de Paso banda.

* Página 21, Tabla de tipos de filtros (Tipo II y Tipo IV), la expresión analítica de $H(k)$ para el Tipo II incluye el término $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})}$ y el sumatorio comienza en $r=0$ hasta $\frac{M}{2}-1$, mientras que el Tipo IV tiene la misma estructura de sumatorio pero con el término $2jh(r) \operatorname{sen}(\dots)$; sin embargo, la expresión del Tipo II no incluye el término de la componente central $h(\frac{M-1}{2})$ que sí aparece en el Tipo I, lo cual es coherente con la simetría, pero la estructura de los límites de los sumatorios y la ausencia de un término central en el Tipo II (donde $M$ es par) debe ser contrastada con la definición de la sumatoria para asegurar que no se esté omitiendo el valor central en la reconstrucción de la señal simétrica.
* Página 21, Tabla de tipos de filtros (Tipo II y Tipo IV), la expresión analítica de $H(k)$ para el Tipo II y Tipo IV utiliza el factor de fase $e^{-j \frac{2\pi k}{M} (\frac{M-1}{2})}$. Si $M$ es par (como indica la tabla para ambos tipos), el término $\frac{M-1}{2}$ resultará en un valor semientero, lo cual es matemáticamente inconsistente con la definición estándar de la fase para filtros simétricos/antisimétricos en muestras enteras. Habría que comprobar si el exponente debería ser $\frac{M-1}{2}$ o si la definición de la fase para $M$ par requiere un ajuste.

## Revisar a mano

Números que no aparecen en el PDF (pueden ser cálculos o errores): 1.1, 12.1116, 2.1, 2.2
