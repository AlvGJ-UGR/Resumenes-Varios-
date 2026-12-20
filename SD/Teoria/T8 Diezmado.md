# Tema 8. Diezmado e Interpolación (Señales Digitales)

> **Idea central en una frase:** cambiar la frecuencia de muestreo de una señal *directamente en digital* (sin pasar por D/A y A/D) se reduce a dos operaciones elementales, **comprimir** (↓M) y **expandir** (↑L), y cada una de ellas **necesita un filtro paso bajo (LP)** para que el resultado sea equivalente a haber muestreado la señal analógica original con el nuevo periodo.

---

## 0. Mapa del tema

| Operación | Factor | Efecto en $F_s$ | Efecto en el espectro | Filtro LP | Dónde va el filtro |
|---|---|---|---|---|---|
| **Diezmado** (compresor ↓M) | $M$ | $F_s' = F_s/M$ (baja) | Se **estira** ×M (riesgo de *aliasing*) | Ganancia 1, corte $\pi/M$ | **Antes** del compresor |
| **Interpolación** (expansor ↑L) | $L$ | $F_s' = L\,F_s$ (sube) | Se **comprime** ÷L (aparecen *imágenes*) | Ganancia $L$, corte $\pi/L$ | **Después** del expansor |
| **Conversión racional** | $M/L$ | $F_s' = \frac{L}{M}F_s$ | Combinación | Ganancia $L$, corte $\min(\pi/L,\pi/M)$ | **Entre** expansor y compresor |

**Orden de estudio:** 1) Motivación → 2) Diezmado → 3) Interpolación → 4) Factor racional → 5) Ejercicios resueltos → 6) Chuleta de examen.

---

## 1. Motivación: ¿por qué hacerlo en digital?

**Objetivo:** pasar de una señal muestreada con periodo $T$ a *la misma señal* muestreada con periodo $T'$.

**Método analógico (el "obvio"):** reconstruir con un D/A a $F_s$ y volver a muestrear con un A/D a $F_s'$.

![Aproximación analógica: D/A a Fs y A/D a Fs'](fig_01_esquema_analogico.png)

- **Inconvenientes:** distorsión de las conversiones D/A y A/D, ruido analógico, etc.
- **Alternativa: método digital directo**, con tres herramientas:
  - **Diezmado** → reducir la frecuencia de muestreo en un factor $M$.
  - **Interpolación** → aumentarla en un factor $L$.
  - **Conversión por factor racional** → $M/L$ (combinación de las dos).

> **Criterio de corrección (clave de todo el tema):** un conversor digital está *bien hecho* si su salida es **idéntica** a la que se obtendría muestreando directamente $x_a(t)$ a $F_s'$. Todos los filtros que veremos existen para garantizar esa equivalencia (los dibujos "A/D ⇔ A/D" de las diapositivas).

**Repaso de ejes de frecuencia** (necesario para leer todos los espectros):
$\omega = 2\pi F/F_s = \Omega T$. El espectro de una secuencia es **periódico de periodo $2\pi$** y la banda útil es $[-\pi,\pi]$. Una señal muestreada correctamente tiene su espectro original en $[-\pi,\pi]$ y *réplicas* centradas en múltiplos de $2\pi$ (con amplitud $1/T$).

---

## 2. Diezmado (reducción en un factor M)

### 2.1 Definición del compresor ↓M

Se **conserva una muestra de cada $M$** y se descartan las demás:

$$y(m) = x(Mm) \;=\; \sum_{k=-\infty}^{\infty} x(Mk)\,\delta(m-k)$$

Relaciones temporales y frecuenciales:

$$\frac{T'}{T} = M \;\Rightarrow\; n = Mm \qquad\qquad \frac{T'}{T}=M=\frac{F_s}{F_s'} \quad (F_s' < F_s)$$

![Compresor: relaciones de periodo, y(m) y ancho de banda](fig_02_compresor_formulas.png)

**Consecuencia en el ancho de banda:** el eje de frecuencias se **estira**. La banda $\left[-\frac{\pi}{M},\frac{\pi}{M}\right]$ de la señal original pasa a ocupar $[-\pi,\pi]$ en la señal diezmada. Es decir, $\omega' = M\omega$.

### 2.2 El problema: aliasing (¡Teorema de muestreo!)

Si la señal **solo ocupa** $|\omega|<\pi/M$, al estirar el espectro cabe justo en $[-\pi,\pi]$ y las réplicas no se solapan (figura inferior, $Y(\omega)$ con amplitud $\frac{1}{MT}$).

![Diezmado sin filtro: X(ω) con banda π/M → Y(ω)](fig_03_diezmado_sin_filtro.png)

Si la señal ocupa **más** de $\pi/M$, las réplicas estiradas **se solapan** → **aliasing** (información irrecuperable). Pasar de $F_s$ a $F_s' = F_s/M$ es *volver a muestrear*, y el teorema de muestreo exige $F_s' > 2B$.

### 2.3 Solución: filtro antialiasing (LP) antes del compresor

$$H_I(\omega)=\begin{cases}1 & |\omega|<\pi/M\\ 0 & \text{c.c.}\end{cases}$$

Cadena completa: $x(n)\;\rightarrow\;\text{Filtro LP}\;\rightarrow\;w(n)\;\rightarrow\;\downarrow M\;\rightarrow\;y(m)=w(Mm)$. **El filtro trabaja a $F_s$** (la frecuencia *alta*, antes de bajarla).

![Diezmado con filtro LP: H_I, w(n) y y(m)](fig_04_diezmado_con_filtro.png)

> **Regla mnemotécnica:** *diezmar = filtrar primero, tirar muestras después.* Si tiras muestras antes de filtrar, el aliasing ya está hecho y no hay vuelta atrás.

### 2.4 Análisis en el dominio transformado

**Sin filtro LP** (demostración de que el diezmado equivale a muestrear $x_a(t)$ con $T'=MT$):

![Diezmado SIN filtro: equivalencia con A/D a Fs' y fórmula con suma de M réplicas](fig_05_dominio_transformado_sin_filtro.png)

Pasos de la deducción (columna izquierda):

1. $y(m)=x(mM)=x_a(t)\sum_n\delta(t-mMT)\big|_{t=mMT}$ → es un muestreo con periodo $MT$.
2. Por el teorema de muestreo: $Y(\omega')=\frac{1}{MT}\sum_{k}X_a\!\left(\frac{\omega'}{MT}-\frac{2\pi k}{MT}\right)$.
3. Agrupando los infinitos $k$ en $M$ clases (aprovechando la periodicidad $2\pi$ de $X$):

$$\boxed{Y(\omega')=\frac{1}{M}\sum_{r=0}^{M-1} X\!\left(\frac{\omega'}{M}-\frac{2\pi r}{M}\right)}$$

Interpretación: **$Y$ es la suma de $M$ copias de $X$, estiradas ×M y desplazadas $2\pi/M$ entre sí, dividida por $M$**. Cuando las copias se solapan hay aliasing. (La columna derecha es el mismo resultado obtenido directamente al muestrear $x_a$ con $T'$: ambas coinciden.)

**Con filtro LP** (misma fórmula, pero aplicada a $W$, la señal ya filtrada):

$$\boxed{Y(\omega')=\frac{1}{M}\sum_{r=0}^{M-1} W\!\left(\frac{\omega'}{M}-\frac{2\pi r}{M}\right)}$$

![Diezmado CON filtro: fórmula de Y(ω') en función de W](fig_06_dominio_transformado_con_filtro.png)

Al ser $W$ de banda limitada a $\pi/M$, solo contribuye una copia en cada zona y **no hay solape**.

**Resultado final (vista espectral completa):** $X(\omega)\cdot H(\omega)\to$ se quedan solo las bandas $|\omega|<\pi/M$ → al comprimir, $Y(\omega')$ ocupa $[-\pi,\pi]$ con amplitud $\frac{1}{MT}$ (= $\frac{1}{T'}$, la que corresponde a muestrear con $T'$).

![Cadena completa A/D + filtro + compresor ⇔ A/D a Fs': X, H e Y](fig_07_espectros_diezmado.png)

---

## 3. Interpolación (aumento en un factor L)

### 3.1 Definición del expansor ↑L

Se **insertan $L-1$ ceros** entre cada par de muestras:

$$y(m)=\begin{cases}x(m/L) & m=0,\pm L,\pm 2L,\dots\\ 0 & \text{c.c.}\end{cases}\;=\;\sum_{k=-\infty}^{\infty}x(k)\,\delta(m-kL)$$

$$\frac{T'}{T}=\frac{1}{L}=\frac{F_s}{F_s'}\quad (F_s'>F_s)\;\Rightarrow\; n=\frac{m}{L}$$

![Expansor: relaciones y rellenado con ceros](fig_08_expansor_formulas.png)

> Ojo: el expansor **solo** mete ceros. **No interpola nada** (no inventa los valores intermedios). De eso se encarga el filtro.

### 3.2 Efecto en frecuencia: aparecen "imágenes"

Dominio transformado: la transformada del expansor es una simple **compresión del eje de frecuencias**:

$$\boxed{W(\omega')=X(\omega' L)}$$

El espectro original se **comprime ÷L** y se repite $L$ veces dentro de $[-\pi,\pi]$. Esas copias extra son las **imágenes** (en la figura, $L=2$). Fíjate en el detalle que resalta la diapositiva: **la amplitud sigue siendo $1/T$** (círculo rojo), pero al nuevo periodo $T'=T/L$ le corresponde $\frac{1}{T'}=\frac{L}{T}$ → falta un **factor $L$**.

![Expansor en frecuencia: X(ω) → X(ω'L) con L=2](fig_09_espectro_expansion.png)

### 3.3 Solución: filtro LP *después* del expansor

Elimina las imágenes **y** repone la amplitud:

$$H_I(\omega')=\begin{cases}L & |\omega'|<\pi/L\\ 0 & \text{c.c.}\end{cases}$$

- **Corte $\pi/L$** → deja pasar solo la copia central (elimina las imágenes).
- **Ganancia $L$** → compensa que al insertar ceros se perdía energía/amplitud: $\frac{1}{T}\cdot L=\frac{L}{T}=\frac{1}{T'}$.
- Trabaja a $F_s'$ (la frecuencia *alta*, tras subirla).

![Interpolación: expansor seguido de filtro LP con ganancia L](fig_10_filtro_interpolacion.png)

**Vista espectral completa** (se obtiene exactamente lo que daría muestrear $x_a(t)$ directamente a $F_s'$, con amplitud $L/T$):

![Interpolación en frecuencia: X(ω'L), H(ω') e Y(ω')](fig_11_espectros_interpolacion.png)

### 3.4 Vista en el dominio de la secuencia

Intuición temporal en tres pasos: **(1)** $x(n)$ muestras de $x_a(t)$ → **(2)** $w(m)$: las mismas muestras con ceros intercalados → **(3)** $y(m)$: el filtro LP "rellena" los ceros con valores que siguen la curva suave original (el filtro actúa como interpolador).

![Interpolación en el tiempo: x(n), w(m) con ceros, y(m) filtrada](fig_12_dominio_secuencia.png)

---

## 4. Conversión por un factor racional M/L

Para cambiar $F_s$ por un factor no entero, se combinan las dos operaciones:

$$\frac{T'}{T}=\frac{M}{L}=\frac{F_s}{F_s'}\quad\Longrightarrow\quad F_s'=\frac{L}{M}F_s$$

Cadena: **Interpolador (↑L + LP) → Decimador (LP + ↓M)**, con una frecuencia intermedia $F_s''=L\,F_s$:

- Interpolador: $\frac{T''}{T}=\frac{1}{L}=\frac{F_s}{F_s''}$
- Decimador: $\frac{T'}{T''}=M=\frac{F_s''}{F_s'}$

![Cadena interpolador + decimador con frecuencias intermedias](fig_13_cadena_M_sobre_L.png)

### 4.1 ¡El orden importa!

**Siempre primero interpolar (↑L) y después diezmar (↓M).**
Razón: si diezmaras primero, filtrarías a $\pi/M$ y **perderías banda de la señal de forma irreversible**; al interpolar primero no se pierde información (solo se añade resolución) y el recorte de banda se hace una sola vez, al final, solo si es necesario.

### 4.2 Un único filtro

Los dos filtros LP quedan **consecutivos** (entre ↑L y ↓M) y se **funden en uno solo**:

$$H_I(\omega'')=\begin{cases}L & |\omega''|<\min\!\left[\dfrac{\pi}{L},\dfrac{\pi}{M}\right]\\ 0 & \text{c.c.}\end{cases}$$

- Se aplica **el más restrictivo de los dos** (el de menor frecuencia de corte).
- Trabaja a la **frecuencia de muestreo más alta**, $F_s''=L\,F_s$.
- Ganancia $L$ (heredada del interpolador; el decimador aporta ganancia 1).

![Filtro LP único entre expansor y compresor](fig_14_filtro_unico_M_L.png)

**Cómo decidir qué corte aplica:**
- Si $L>M$ (interpolación neta, $F_s'>F_s$): manda $\pi/L$ → principal tarea: eliminar imágenes.
- Si $M>L$ (diezmado neto, $F_s'<F_s$): manda $\pi/M$ → principal tarea: evitar aliasing.

---

## 5. Ejercicios resueltos (ambos con $M=L$, **sin** filtros)

Atajo útil: en ambos, aplicaremos $\;W_{\uparrow L}(\omega)=X(L\omega)\;$ para el expansor y $\;Y_{\downarrow M}(\omega)=\frac1M\sum_{r=0}^{M-1}W\!\left(\frac{\omega-2\pi r}{M}\right)\;$ para el compresor.

### Ejercicio T8.1 — Primero ↑L, luego ↓M

![Ejercicio T8.1: expansor seguido de compresor](fig_15_ejercicio_T81.png)

**a) Relación entre $x(n)$ e $y(m)$**

Tras el expansor: $w(n)=x(n/L)$ si $n$ es múltiplo de $L$, y $0$ en otro caso.
Tras el compresor: $y(m)=w(Mm)=w(Lm)$, que es múltiplo de $L$, luego $y(m)=x(Lm/L)$:

$$\boxed{y(m)=x(m)}$$

**b) Relación entre $X(\omega)$ e $Y(\omega)$**

$W(\omega)=X(L\omega)$. Entonces:

$$Y(\omega)=\frac1M\sum_{r=0}^{M-1}W\!\left(\frac{\omega-2\pi r}{M}\right)=\frac1L\sum_{r=0}^{L-1}X\big(\omega-2\pi r\big)=\frac1L\cdot L\cdot X(\omega)$$

(porque $X$ es $2\pi$-periódica, las $L$ sumas son idénticas):

$$\boxed{Y(\omega)=X(\omega)}$$

**c) ¿Se recupera la señal original?** **Sí, siempre y sin condiciones sobre $x$**: no hay pérdida de información, el expansor mete ceros y el compresor tira *justo* esos ceros. Es la operación identidad.

### Ejercicio T8.2 — Primero ↓M, luego ↑L

![Ejercicio T8.2: compresor seguido de expansor](fig_16_ejercicio_T82.png)

**a) Relación entre $x(n)$ e $y(m)$**

Tras el compresor: $w(m)=x(Mm)$. Tras el expansor ($L=M$):

$$y(n)=\begin{cases}w(n/L)=x(n) & n=0,\pm L,\pm 2L,\dots\\ 0 & \text{c.c.}\end{cases}\;=\;x(n)\sum_{k=-\infty}^{\infty}\delta(n-kL)$$

Es decir, **se conservan las muestras múltiplos de $M$ y las demás se anulan** (la señal multiplicada por un tren de deltas).

**b) Relación entre $X(\omega)$ e $Y(\omega)$**

$W(\omega)=\frac1M\sum_{r=0}^{M-1}X\!\left(\frac{\omega-2\pi r}{M}\right)$ y $Y(\omega)=W(L\omega)=W(M\omega)$:

$$\boxed{Y(\omega)=\frac1M\sum_{r=0}^{M-1}X\!\left(\omega-\frac{2\pi r}{M}\right)}$$

Es la **suma de $M$ copias de $X$ desplazadas $2\pi/M$**, dividida por $M$ (ya no se estiran: el expansor deshace el estiramiento, pero no el solape).

**c) ¿Se recupera la señal original?** **En general NO**: se han descartado muestras y $y(n)\ne x(n)$.
**Solo se recupera si $x(n)$ es de banda limitada a $|\omega|<\pi/M$** (no hay aliasing en el diezmado): entonces las copias de $Y(\omega)$ no se solapan y basta un **filtro LP de ganancia $M$ y corte $\pi/M$** para quedarse con la copia central y obtener $x(n)$. (Es justo el esquema diezmado + interpolación "bien hecho" de los apartados 2 y 3.)

> **Moraleja de los dos ejercicios:** **↑L seguido de ↓L es la identidad; ↓M seguido de ↑M no lo es.** Otra forma de verlo: expandir no destruye información, comprimir sí.

---

## 6. Chuleta de examen

**Fórmulas imprescindibles**

| Concepto | Fórmula |
|---|---|
| Compresor | $y(m)=x(Mm)$ |
| Expansor | $y(m)=x(m/L)$ si $L\mid m$; $0$ si no |
| Espectro del diezmado | $Y(\omega')=\frac1M\sum_{r=0}^{M-1}W\!\left(\frac{\omega'-2\pi r}{M}\right)$ |
| Espectro del expansor | $W(\omega')=X(L\omega')$ |
| Filtro de diezmado | ganancia $1$, corte $\pi/M$ (antes de ↓M) |
| Filtro de interpolación | ganancia $L$, corte $\pi/L$ (después de ↑L) |
| Filtro M/L | ganancia $L$, corte $\min(\pi/L,\pi/M)$, a $F_s''=LF_s$ |
| Relación de frecuencias | $\frac{T'}{T}=\frac{M}{L}=\frac{F_s}{F_s'}$ |

**Errores típicos que quitan nota**
1. Poner el filtro del diezmado **después** del compresor (el aliasing ya ocurrió).
2. Olvidar la **ganancia $L$** del filtro interpolador.
3. Creer que el expansor "interpola": solo rellena de ceros, interpola el **filtro**.
4. En $M/L$: diezmar antes de interpolar, o usar dos filtros distintos en vez de uno con corte $\min(\pi/L,\pi/M)$.
5. Confundir $\downarrow M\to\uparrow M$ con $\uparrow L\to\downarrow L$ (solo el segundo es identidad).
6. Olvidar que los espectros son **$2\pi$-periódicos** al simplificar sumatorios.

**Autotest rápido (30 s):** ¿puedes dibujar de memoria $X(\omega)$, $H(\omega)$ e $Y(\omega')$ para $M=2$ y para $L=2$, indicando amplitudes $\frac1T$, $\frac1{MT}$, $\frac LT$? Si sí, dominas el tema.
