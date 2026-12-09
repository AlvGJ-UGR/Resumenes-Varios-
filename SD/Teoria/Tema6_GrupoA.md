# Tema 6 — Diseño de filtros IIR

> **Señales Digitales** · Apuntes completos del Tema 6 (`Tema6_GrupoA.pdf`).
>
> **Carpeta de figuras:** este archivo y la carpeta `Tema6_GrupoA_img/` deben estar en el mismo directorio de GitHub. Las figuras 1–8 proceden de las diapositivas del tema; las figuras 9 y 10 son creación propia (se indica en cada una).
>
> **Notación:** $\Omega$ = frecuencia analógica (rad/s); $\omega=\Omega T$ = frecuencia digital (rad/muestra); $T$ = periodo de muestreo; $\Omega_s=2\pi/T$.
>
> **Leyenda:** **📝** ampliación que no figura en las diapositivas (necesaria para entender o deducir) · **⚠️** errata o incoherencia detectada en las diapositivas, con su corrección · **🧪** resultado comprobado numéricamente.

## Índice

1. [Punto de partida: los IIR se copian de los analógicos](#1-punto-de-partida-los-iir-se-copian-de-los-analógicos)
2. [Filtros analógicos y digitales: similitudes y diferencias](#2-filtros-analógicos-y-digitales-similitudes-y-diferencias)
3. [Diseño a partir de filtros analógicos: la idea del mapeo](#3-diseño-a-partir-de-filtros-analógicos-la-idea-del-mapeo)
4. [Método 1: aproximación de la derivada](#4-método-1-aproximación-de-la-derivada)
5. [Método 2: invarianza impulsional](#5-método-2-invarianza-impulsional)
6. [Método 3: transformación bilineal](#6-método-3-transformación-bilineal)
7. [Comparación de los tres métodos](#7-comparación-de-los-tres-métodos)
8. [Transformación en frecuencia](#8-transformación-en-frecuencia)
9. [Flujo completo de diseño](#9-flujo-completo-de-diseño)
10. [Erratas y aclaraciones sobre las diapositivas](#10-erratas-y-aclaraciones-sobre-las-diapositivas)
11. [Fórmulas y resultados clave](#11-fórmulas-y-resultados-clave)
12. [Autoevaluación](#12-autoevaluación)
13. [Errores típicos de examen](#13-errores-típicos-de-examen)
14. [Conexión con el resto de la asignatura](#14-conexión-con-el-resto-de-la-asignatura)

---

## 1. Punto de partida: los IIR se copian de los analógicos

Los filtros **FIR** se diseñan directamente en el dominio digital (por ejemplo, por el método de las ventanas): se eligen los coeficientes $b(n)$ de modo que su respuesta en frecuencia se parezca a la deseada. Con los **IIR** esto no se hace así:

> **Los filtros digitales IIR no se diseñan como en el caso de los FIR. En cambio, se "copian" de los filtros analógicos.**

**¿Por qué?** Un IIR queda definido por la posición de sus **polos y ceros**, y encontrar a mano la ubicación que cumple una máscara (rizado, banda de transición, atenuación) es difícil. En cambio, la teoría de filtros **analógicos** ya ofrece familias de soluciones perfectamente estudiadas (Butterworth, Chebyshev, elípticos…, que se vieron en la Práctica 4). La estrategia consiste en **aprovechar ese diseño** y convertirlo a digital:

```mermaid
flowchart LR
    A["Especificaciones<br/>del filtro digital"] --> B["Filtro analógico H_a(s)<br/>(Butterworth, Chebyshev...)"]
    B --> C["Mapeo s ↔ z<br/>(3 métodos)"]
    C --> D["Filtro digital H(z)"]
    D --> E["Transformación en frecuencia<br/>(opcional: LP → HP, BP, BS)"]
```

El tema responde a dos preguntas: **(1)** ¿qué mapeo se usa para pasar del plano $s$ al plano $z$? **(2)** ¿cómo se obtienen filtros de otro tipo (paso alto, paso banda…) a partir de un paso bajo digital?

---

## 2. Filtros analógicos y digitales: similitudes y diferencias

### 2.1 Similitudes

Las dos familias se describen con la **misma estructura matemática**, con la transformada de Laplace para las señales continuas y la transformada Z para las discretas:

| | **Analógico** | **Digital** |
|---|---|---|
| **Función de transferencia** | $H_a(s)=\dfrac{Y_a(s)}{X_a(s)}=\dfrac{\sum_{k=0}^{M}d_ks^{k}}{\sum_{k=0}^{N}c_ks^{k}}$ | $H(z)=\dfrac{Y(z)}{X(z)}=\dfrac{\sum_{k=0}^{M}b_kz^{-k}}{\sum_{k=0}^{N}a_kz^{-k}}$ |
| **Salida (respuesta impulsiva)** | $y(t)=\displaystyle\int_{-\infty}^{+\infty}x(\tau)h_a(t-\tau)\,d\tau$ | $y(n)=\displaystyle\sum_{k=-\infty}^{\infty}x(k)h(n-k)$ |
| **Ecuación del sistema** | $\displaystyle\sum_{k=0}^{N}c_k\frac{d^ky(t)}{dt^k}=\sum_{k=0}^{M}d_k\frac{d^kx(t)}{dt^k}$ (ecuación **diferencial**) | $\displaystyle\sum_{k=0}^{N}a_ky(n-k)=\sum_{k=0}^{M}b_kx(n-k)$ (ecuación **en diferencias**) |

**Correspondencia de operadores** (la clave del tema): en analógico, derivar $k$ veces equivale a multiplicar por $s^k$ ($\frac{dy}{dt}\leftrightarrow sY(s)$); en digital, retrasar $k$ muestras equivale a multiplicar por $z^{-k}$ ($y(n-k)\leftrightarrow z^{-k}Y(z)$). Convertir un filtro analógico en digital es, en el fondo, **decidir qué operación digital sustituye a la derivada**.

### 2.2 Diferencias: regiones de estabilidad y de respuesta en frecuencia

![Región de estabilidad (sombreada) y respuesta en frecuencia (línea roja) en los planos s y z](Tema6_GrupoA_img/fig01_regiones_plano_s_y_z.png)

| | **Plano $s$ (analógico)** | **Plano $z$ (digital)** |
|---|---|---|
| **Respuesta en frecuencia** | Sobre el **eje imaginario** $s=j\Omega$ (una **recta infinita**, $\Omega\in(-\infty,\infty)$) | Sobre la **circunferencia unidad** $z=e^{j\omega}$ (una **curva cerrada**, periódica de periodo $2\pi$) |
| **Región de estabilidad** | **Semiplano izquierdo** ($\operatorname{Re}\{s\}<0$) | **Interior** de la circunferencia unidad ($\lvert z\rvert<1$) |

Esto explica la dificultad: la información frecuencial vive en una **recta infinita** (analógico) y hay que trasladarla a una **circunferencia finita** (digital). Cualquier mapeo debe "enrollar" la recta sobre la circunferencia y llevar el semiplano izquierdo al interior del círculo.

---

## 3. Diseño a partir de filtros analógicos: la idea del mapeo

### 3.1 Planteamiento

**Idea:** usar una **función biyectiva (mapeo)** que convierta el plano $s$ en el plano $z$:

$$s\equiv\mathcal{F}[z]\qquad\qquad z\equiv\mathcal{F}^{-1}[s]$$

y **sustituirla** en el filtro analógico para obtener el digital:

$$\boxed{H(z)=H_a(s)\Big|_{s=\mathcal{F}[z]}}$$

> ⚠️ En la diapositiva 5 la frase termina en "…obtengamos un filtro digital:" y la expresión no aparece; la fórmula anterior es la que se sobreentiende.

### 3.2 Condiciones que debe cumplir el mapeo

> **No vale cualquier función: la respuesta en frecuencia del filtro digital debe ser lo más parecida a la del filtro analógico.**

| Condición | Significado |
|---|---|
| **(C1) Respuesta en frecuencia** | Lo que ocurre en la **circunferencia unidad** del plano $z$ debe parecerse a lo que ocurre en el **eje imaginario** del plano $s$ |
| **(C2) Estabilidad** | Un filtro analógico estable (polos con $\operatorname{Re}\{s\}<0$) debe dar un filtro digital estable (polos con $\lvert z\rvert<1$) |
| **(C3) Racionalidad** 📝 | $\mathcal{F}$ debe ser una función racional para que $H(z)$ sea una transformada racional (realizable con una ecuación en diferencias) |

### 3.3 Los tres métodos

Hay **tres métodos** para convertir filtros analógicos y **cada uno tiene su propio mapeo**:

| Método | Mapeo | Idea |
|---|---|---|
| **Aproximación de la derivada** | $s=\dfrac{1-z^{-1}}{T}$ | Sustituir la derivada por una diferencia finita |
| **Invarianza impulsional** | $z=e^{sT}$ (polos) | Muestrear la respuesta impulsiva analógica |
| **Transformación bilineal** | $s=\dfrac{2}{T}\dfrac{1-z^{-1}}{1+z^{-1}}$ | Integración trapezoidal; una sola vuelta a la circunferencia |

---

## 4. Método 1: aproximación de la derivada

### 4.1 Obtención del mapeo

**Idea:** una derivada se aproxima por la **pendiente entre dos muestras**:

$$\frac{dy(t)}{dt}\approx\frac{y(nT)-y(nT-T)}{T}=\frac{1}{T}\big(y(n)-y(n-1)\big)$$

(es la **diferencia hacia atrás**, *backward difference*). Se pasa cada miembro a su dominio transformado:

- Propiedad de Laplace: $\dfrac{dy(t)}{dt}\longleftrightarrow Y(s)\cdot s$.
- Transformada Z: $\dfrac{1}{T}\big(y(n)-y(n-1)\big)\longleftrightarrow Y(z)\cdot\dfrac{1-z^{-1}}{T}$.

Al ser aproximadamente la misma operación, se iguala el factor que multiplica a $Y$:

$$\boxed{s\equiv\frac{1-z^{-1}}{T}\qquad\Longleftrightarrow\qquad z=\frac{1}{1-sT}}$$

y el filtro digital resulta de **sustituir** $s$ por $\frac{1-z^{-1}}{T}$ en $H_a(s)$.

### 4.2 ¿Cómo transforma las frecuencias?

Se evalúa el mapeo inverso en el eje imaginario $s=j\Omega$:

$$z\Big|_{s=j\Omega}=\frac{1}{1-j\Omega T}=\frac{1+j\Omega T}{1+\Omega^2T^2}$$

![Mapeo de la derivada: el eje jΩ del plano s se convierte en una circunferencia de radio 1/2 centrada en 1/2](Tema6_GrupoA_img/fig02_derivada_mapeo_circunferencia.png)

**Resultado:** el eje $j\Omega$ no va a la circunferencia unidad, sino a una **circunferencia de radio $\tfrac12$ centrada en $z=\tfrac12$**.

> 📝 **Demostración.** $z-\tfrac12=\dfrac{1+sT}{2(1-sT)}$. En $s=j\Omega$ el numerador y el denominador son complejos conjugados salvo el signo: $\lvert1+j\Omega T\rvert=\lvert1-j\Omega T\rvert$, luego $\lvert z-\tfrac12\rvert=\tfrac12$ ✓. 🧪

**Estabilidad:** $\lvert z-\tfrac12\rvert<\tfrac12\iff\lvert1+sT\rvert<\lvert1-sT\rvert\iff\operatorname{Re}\{s\}<0$. Es decir, **el semiplano izquierdo se transforma exactamente en el disco** $\lvert z-\tfrac12\rvert<\tfrac12$, que está **dentro** de la circunferencia unidad: **un filtro analógico estable da un filtro digital estable** (C2 se cumple).

### 4.3 Cómo se transforma todo el plano

![Cuadrícula del plano s (derecha) y su imagen en el plano z (izquierda) con el mapeo de la derivada](Tema6_GrupoA_img/fig03_derivada_plano_completo.png)

Cada recta del plano $s$ (verticales: $\operatorname{Re}\{s\}=$ cte; horizontales: $\operatorname{Im}\{s\}=$ cte) se convierte en una **circunferencia** (el mapeo $z=1/(1-sT)$ es una transformación de Möbius). Las circunferencias imagen **pasan todas por $z=0$** (imagen de $s=\infty$), y las rectas del semiplano izquierdo (rojo) quedan en el pequeño disco interior.

### 4.4 Limitación: solo funciona en bajas frecuencias

> **Solo funciona bien en las bajas frecuencias, no en las altas** (lo cual tiene sentido teniendo en cuenta la aproximación que hacemos).

Razones:

1. **La circunferencia imagen se aleja de la unidad** salvo cerca de $z=1$: para $\Omega T\ll1$, $z\approx1+j\Omega T$ está muy cerca de $e^{j\Omega T}$; para $\Omega T$ grande, $z\to0$.
2. 📝 **Vista desde el plano $s$:** la respuesta en frecuencia digital (en $z=e^{j\omega}$) equivale a evaluar $H_a$ en $s=\frac{1-e^{-j\omega}}{T}$, que es la circunferencia $\lvert sT-1\rvert=1$ del plano $s$ (centro $\tfrac1T$, radio $\tfrac1T$): **tangente al eje $j\Omega$ en el origen**. Solo cerca del origen coincide con el eje imaginario.
3. **Región de polos limitada:** los polos digitales solo pueden estar en el disco $\lvert z-\tfrac12\rvert<\tfrac12$ (parte real positiva, lejos de la circunferencia unidad), así que **no se pueden obtener resonancias nítidas ni filtros paso alto o paso banda** con buena fidelidad.
4. 📝 **No conserva la inestabilidad:** un polo analógico inestable puede dar uno digital estable (por ejemplo, $s=0.1/T+5j/T$ da $\lvert z\rvert=0.2<1$). El mapeo preserva la estabilidad solo en un sentido.

**Ejemplo** 🧪 (paso bajo de primer orden $H_a(s)=\frac{\Omega_c}{s+\Omega_c}$): $H(z)=\dfrac{\Omega_cT}{1+\Omega_cT-z^{-1}}$, con un único polo en $z=\dfrac{1}{1+\Omega_cT}$ (el polo analógico en $s=-\Omega_c$ se mapea a $z=1/(1+\Omega_cT)$). Con $F_c=1$ kHz y $F_s=8$ kHz ($\Omega_cT=\pi/4$): polo $0.560$, frente a $0.456$ que correspondería a $e^{-\Omega_cT}$; el corte a $-3$ dB cae en $\approx760$ Hz en lugar de 1000 Hz.

---

## 5. Método 2: invarianza impulsional

### 5.1 Idea: mapear exactamente sobre la circunferencia unidad

Si el problema es hacer coincidir la circunferencia unidad con el eje imaginario, se puede **asegurar** eligiendo

$$z\equiv e^{sT}\qquad\qquad e^{sT}\Big|_{s=j\Omega}=e^{j\Omega T}=e^{j\omega}\quad(\omega=\Omega T)$$

El eje $j\Omega$ cae **exactamente** sobre la circunferencia unidad (C1 ✓). Además, con $s=\sigma+j\Omega$: $\lvert z\rvert=e^{\sigma T}$, así que $\sigma<0\Rightarrow\lvert z\rvert<1$ (C2 ✓).

**Problema:** aplicar directamente la sustitución obliga a $s\equiv\dfrac{1}{T}\ln(z)$, y **no resulta una transformada racional** (el logaritmo no es una función racional): no se obtiene un filtro realizable. (C3 ✗)

### 5.2 Solución: muestrear la respuesta impulsiva

Para conseguir un mapeo equivalente basta con **muestrear la respuesta impulsiva** del filtro analógico:

$$h(n)=h_a(t)\Big|_{t=nT}$$

**Desarrollo con fracciones simples** (polos simples $s_k$ y residuos $A_k$):

$$H_a(s)=\sum_{k=1}^{N}\frac{A_k}{s-s_k}\;\;\xrightarrow{\ \mathcal{L}^{-1}\ }\;\;h_a(t)=\sum_{k=1}^{N}A_k\,e^{s_kt}\,u(t)$$

$$h(n)=h_a(nT)=\sum_{k=1}^{N}A_k\,\big(e^{s_kT}\big)^{n}u(n)\;\;\xrightarrow{\ \mathcal{Z}\ }\;\;H(z)=\sum_{k=1}^{N}\frac{A_k}{1-\big(e^{s_kT}\big)z^{-1}}$$

La transformada de Laplace de $e^{s_kt}u(t)$ es $\frac{1}{s-s_k}$ y la Z de $p^nu(n)$ es $\frac{1}{1-pz^{-1}}$ con $p=e^{s_kT}$.

### 5.3 Receta

> 1. Expresar el filtro analógico en **fracciones simples**.
> 2. Construir el filtro digital con **las mismas constantes $A_k$**, transformando los polos $s_k$ en $p_k=e^{s_kT}$.
> 3. **Escalar por $T$**.

### 5.4 ¿Por qué se escala por $T$?

Al muestrear, el espectro se **repite** y se **escala por $\tfrac1T$** (resultado del Tema 3):

$$X(\omega)=\frac1T\sum_{k=-\infty}^{+\infty}X_a(\Omega+k\Omega_s)$$

Para que la respuesta digital se parezca a la analógica se compensa multiplicando por $T$:

$$\boxed{H(z)=T\sum_{k=1}^{N}\frac{A_k}{1-e^{s_kT}z^{-1}},\qquad h(n)=T\,h_a(nT)}$$

y entonces

$$H\!\left(e^{j\Omega T}\right)=\sum_{k=-\infty}^{\infty}H_a\big(j(\Omega+k\Omega_s)\big)$$

> ⚠️ Las diapositivas escriben $X(\omega)=\frac1T\sum X(\Omega+k\Omega_s)$ sin precisar que $X(\Omega)$ designa la transformada de la señal analógica ($X_a$) y que $\Omega=\omega/T$.

### 5.5 Efecto del muestreo: aliasing

> **¡OJO! Si muestreamos la respuesta impulsiva, debemos recordar los efectos del muestreo.**

![Efectos del muestreo en el dominio de la frecuencia: con réplicas solapadas (aliasing) y sin solapamiento](Tema6_GrupoA_img/fig04_muestreo_aliasing.png)

La respuesta digital es la **suma de réplicas desplazadas** de la analógica:

- Si $H_a(j\Omega)\approx0$ para $\lvert\Omega\rvert>\Omega_s/2=\pi/T$ (filtro de **banda limitada**), las réplicas no se solapan y $H(e^{j\omega})\approx H_a(j\Omega)$ en $\lvert\omega\rvert<\pi$ (figura inferior).
- Si no, las réplicas se **solapan** (**aliasing**, figura superior) y la respuesta se deforma.

**Consecuencias prácticas:**

| Tipo de filtro | ¿Es adecuada la invarianza impulsional? |
|---|---|
| Paso bajo | Sí, siempre que su respuesta decaiga lo suficiente antes de $\pi/T$ |
| Paso banda de banda limitada | Sí |
| **Paso alto y supresor de banda** | **No**: su módulo no se anula a altas frecuencias, el aliasing es inevitable |

**Ejemplo** 🧪 (el mismo $H_a=\frac{\Omega_c}{s+\Omega_c}$, $F_c=1$ kHz, $F_s=8$ kHz): $H(z)=\dfrac{\Omega_cT}{1-e^{-\Omega_cT}z^{-1}}$, con polo $e^{-\pi/4}=0.456$. La ganancia en continua es $H(1)=\dfrac{0.785}{1-0.456}=1.44$ **en lugar de 1**: el paso bajo de primer orden decae solo como $1/\Omega$, así que las réplicas se suman y elevan la respuesta (aliasing).

### 5.6 Mapeo: infinitas vueltas

> **Si mapeamos una recta sobre una circunferencia, ¡podemos dar infinitas vueltas!**

![La recta jΩ se enrolla infinitas veces sobre la circunferencia unidad con z = e^{sT}](Tema6_GrupoA_img/fig05_invarianza_infinitas_vueltas.png)

Como $e^{j\Omega T}$ es periódica en $\Omega$ con periodo $\Omega_s=2\pi/T$, **cada franja horizontal de altura $2\pi/T$** del plano $s$ (por ejemplo, $-\pi/T<\Omega\le\pi/T$) se transforma en **todo** el plano $z$. El mapeo **no es biyectivo**: muchos puntos de $s$ van al mismo $z$; es el origen matemático del aliasing.

![Cuadrícula del plano s (derecha) y su imagen en el plano z (izquierda) con z = e^{sT}](Tema6_GrupoA_img/fig06_invarianza_plano_completo.png)

| Recta en el plano $s$ | Imagen en el plano $z$ |
|---|---|
| **Vertical** $\operatorname{Re}\{s\}=\sigma$ | **Circunferencia** concéntrica de radio $e^{\sigma T}$ (dentro de la unidad si $\sigma<0$: rojo; fuera si $\sigma>0$: verde) |
| **Horizontal** $\operatorname{Im}\{s\}=\Omega$ | **Rayo** desde el origen con ángulo $\Omega T$ |

### 5.7 Propiedades resumidas

- **Conserva la respuesta impulsiva** (el filtro digital es la versión muestreada del analógico).
- **Conserva la estabilidad** ($\lvert p_k\rvert=e^{\sigma_kT}<1$).
- **Frecuencia lineal** ($\omega=\Omega T$ en $\lvert\Omega\rvert<\pi/T$): no hay deformación de la escala de frecuencias, pero sí aliasing.
- Los **polos** se mapean con $p_k=e^{s_kT}$; los **ceros no** se mapean con esa regla (resultan de sumar los términos).
- 📝 Polos complejos $s_k=-\sigma\pm j\Omega_0$ dan $p_k=e^{-\sigma T}e^{\pm j\Omega_0T}$: radio $e^{-\sigma T}$ y ángulo $\Omega_0T$.
- 📝 Las fórmulas son para polos **simples** y $H_a(s)$ estrictamente propia ($M<N$); con polos múltiples se necesita el desarrollo general de las fracciones simples.

---

## 6. Método 3: transformación bilineal

### 6.1 Objetivo

> **Podemos forzar el mapeo sobre una única vuelta sobre la circunferencia unidad.**

Es decir, un mapeo **biyectivo** entre el eje $j\Omega$ completo y la circunferencia unidad, sin aliasing.

### 6.2 Deducción (a partir de un filtro analógico de primer orden)

**Filtro de partida:** ecuación diferencial de primer orden

$$\frac{dy(t)}{dt}+a\,y(t)=b\,x(t)\;\;\Longrightarrow\;\;H(s)=\frac{Y(s)}{X(s)}=\frac{b}{s+a}$$

que es un **filtro paso bajo analógico de primer orden**. La deducción consiste en aproximarlo con una ecuación en diferencias.

**Paso 1: la ecuación diferencial en los instantes de muestreo.** $y'(t)=-a\,y(t)+b\,x(t)$ y, en $t=nT$ (notando $y'(n)\equiv y'(nT)$):

$$y'(n)=-a\,y(n)+b\,x(n)$$

**Paso 2: relación exacta con la integral.**

$$y(t)=\int_{t_0}^{t}y'(\tau)\,d\tau+y(t_0)$$

**Paso 3: regla trapezoidal** (el área bajo $y'$ se aproxima por un trapecio):

$$\int_{t_0}^{t}y'(\tau)\,d\tau\approx\frac{t-t_0}{2}\big[y'(t_0)+y'(t)\big]$$

Con $t=nT\equiv n$ y $t_0=nT-T\equiv n-1$:

$$y(n)=\frac T2\big[y'(n)+y'(n-1)\big]+y(n-1)$$

**Paso 4: unir ambas expresiones** (sustituir $y'$ del paso 1):

$$y(n)=\frac T2\big[-a\,y(n)+b\,x(n)-a\,y(n-1)+b\,x(n-1)\big]+y(n-1)$$

$$\Longrightarrow\;\left(1+\frac{aT}{2}\right)y(n)-\left(1-\frac{aT}{2}\right)y(n-1)=\frac{bT}{2}\big(x(n)+x(n-1)\big)$$

**Paso 5: transformada Z** (función de transferencia):

$$H(z)=\frac{(bT/2)\,(1+z^{-1})}{1+aT/2-(1-aT/2)\,z^{-1}}$$

**Paso 6: comparar con $H(s)=\frac{b}{s+a}$.** Sacando factor común en el denominador, $(1+\tfrac{aT}2)-(1-\tfrac{aT}2)z^{-1}=(1-z^{-1})+\tfrac{aT}{2}(1+z^{-1})$. Dividiendo numerador y denominador por $\tfrac T2(1+z^{-1})$:

$$H(z)=\frac{b}{\dfrac2T\cdot\dfrac{1-z^{-1}}{1+z^{-1}}+a}$$

Es la misma $H(s)=\frac{b}{s+a}$ con $s$ sustituida por

$$\boxed{s\equiv\frac{2}{T}\cdot\frac{1-z^{-1}}{1+z^{-1}}\qquad\Longleftrightarrow\qquad z=\frac{1+sT/2}{1-sT/2}}$$

> 📝 **Interpretación:** la regla trapezoidal sustituye al integrador analógico $\frac1s$ por $\frac T2\frac{1+z^{-1}}{1-z^{-1}}$. Como cualquier filtro analógico es una combinación de integradores, **la misma sustitución se aplica a cualquier $H_a(s)$**, no solo al de primer orden. El nombre "bilineal" viene de que es un **cociente de dos funciones lineales** de $z$ (una transformación de Möbius).
>
> 📝 **Inversa:** de $s\frac T2(1+z^{-1})=1-z^{-1}$ se despeja $z^{-1}=\frac{1-sT/2}{1+sT/2}$.

### 6.3 Relación entre frecuencias digital y analógica

Se evalúa el mapeo en la circunferencia unidad $z=e^{j\omega}$:

$$s=\frac2T\cdot\frac{1-e^{-j\omega}}{1+e^{-j\omega}}=\frac2T\cdot\frac{e^{j\omega/2}-e^{-j\omega/2}}{e^{j\omega/2}+e^{-j\omega/2}}=\frac2T\cdot\frac{j\sin(\omega/2)}{\cos(\omega/2)}=j\left[\frac2T\tan\frac\omega2\right]$$

El resultado es **puramente imaginario** ($\sigma=0$): **la circunferencia unidad se transforma exactamente en el eje imaginario** (C1 ✓), y la relación entre las dos frecuencias es

$$\boxed{\Omega=\frac2T\tan\frac\omega2\qquad\qquad\omega=2\arctan\!\left(\frac{T\Omega}{2}\right)}$$

![La tangente relaciona la frecuencia digital ω (circunferencia unidad) con la analógica Ω (eje imaginario)](Tema6_GrupoA_img/fig07_bilineal_tangente.png)

Cuando $\omega$ recorre $(-\pi,\pi)$ la tangente recorre toda la recta real: **la recta infinita $j\Omega$ se comprime una sola vez sobre la circunferencia** ($\Omega\to\infty$ corresponde a $\omega\to\pi$).

### 6.4 Estabilidad

> 📝 **Demostración.** $\lvert z\rvert<1\iff\lvert1+sT/2\rvert<\lvert1-sT/2\iff$ la distancia de $s$ a $-\tfrac2T$ es menor que a $+\tfrac2T\iff\operatorname{Re}\{s\}<0$. El **semiplano izquierdo** se transforma **exactamente** en el **interior** de la circunferencia unidad: el filtro digital es estable **si y solo si** el analógico lo es (C2 ✓). 🧪

### 6.5 Cómo se transforma todo el plano

![Cuadrícula del plano s (derecha) y su imagen en el plano z (izquierda) con la transformación bilineal](Tema6_GrupoA_img/fig08_bilineal_plano_completo.png)

Las rectas verticales (rojo y verde) se convierten en **circunferencias** que **no son concéntricas**, y las horizontales en **arcos de circunferencia**; **todas pasan por $z=-1$**, imagen de $s=\infty$. El semiplano izquierdo (rojo) llena el interior del círculo unidad, a diferencia del método de la derivada, que solo cubría un pequeño disco.

> 📝 **Consecuencia útil:** $s=0\mapsto z=1$ y $s=\infty\mapsto z=-1$. Los **ceros de un filtro analógico en el infinito** (por ejemplo, los $N$ ceros de un Butterworth paso bajo, que es "todo polos") aparecen como **ceros en $z=-1$** del filtro digital. Es lo que se observó en la Práctica 4 y en el Tema 5: Butterworth y Chebyshev tipo I tienen todos los ceros en $z=-1$. 🧪

### 6.6 El problema: la deformación de frecuencias

Esto genera un problema inherente a la transformación bilineal:

- **El mapeo no es lineal.**
- **El filtro se deforma.**

![Alabeo de frecuencias (figura propia): relación entre ω y ΩT, y factor de deformación ω/(ΩT)](Tema6_GrupoA_img/fig09_bilineal_alabeo_frecuencias.png)

*(Figura propia, calculada con $\omega=2\arctan(T\Omega/2)$.)*

- Para $\Omega T\ll1$, $\tan(x)\approx x$ y $\omega\approx\Omega T$ (casi lineal).
- A medida que $\Omega$ crece, **las frecuencias analógicas altas se comprimen** hacia $\pi$: un intervalo largo de $\Omega$ se convierte en un intervalo pequeño de $\omega$ (por ejemplo, con $\Omega T=4$ resulta $\omega=2.21$, un 55 % de lo que sería lineal).

**Qué se conserva y qué se deforma:**

| Se conserva | Se deforma |
|---|---|
| **Forma del módulo** (la lista de valores: un paso bajo sigue siendo paso bajo; el rizado y la atenuación de las bandas) | **Posición de las frecuencias** (frecuencias de corte, bordes de banda) |
| Estabilidad | Respuesta de **fase** (un filtro analógico de fase lineal no da fase lineal) |
| Número de polos y ceros (orden) | Anchuras de las bandas de transición |

### 6.7 Compensación: pre-distorsión (*pre-warping*)

> 📝 Para que una frecuencia de corte digital caiga exactamente en $\omega_c$, se diseña el filtro analógico con la **frecuencia pre-distorsionada**

$$\boxed{\Omega_c=\frac2T\tan\frac{\omega_c}{2}}$$

(y lo mismo para cada borde de banda de la especificación). Así la bilineal devuelve la frecuencia digital deseada.

### 6.8 Ejemplo completo 🧪

Paso bajo de primer orden, $F_c=1$ kHz, $F_s=8$ kHz ($\omega_c=2\pi\frac{1000}{8000}=\frac\pi4$).

1. **Pre-distorsión:** $\Omega_cT/2=\tan(\omega_c/2)=\tan(\pi/8)=0.4142\equiv k$.
2. **Analógico:** $H_a(s)=\dfrac{\Omega_c}{s+\Omega_c}$.
3. **Bilineal:** al sustituir $s=\frac2T\frac{1-z^{-1}}{1+z^{-1}}$ resulta

$$H(z)=\frac{k}{1+k}\cdot\frac{1+z^{-1}}{1-\dfrac{1-k}{1+k}z^{-1}}=0.2929\,\frac{1+z^{-1}}{1-0.4142\,z^{-1}}$$

4. **Comprobación:** $H(1)=\frac{0.2929\cdot2}{1-0.4142}=1$ y $\lvert H(e^{j\pi/4})\rvert=0.7071$ ($-3$ dB exactamente en 1 kHz); cero en $z=-1$ (por el cero del infinito) y polo en $0.4142$.
5. **Sin pre-distorsión** ($k=\Omega_cT/2=0.3927$): el corte cae en $\approx952$ Hz, desplazado hacia abajo un 5 %.

---

## 7. Comparación de los tres métodos

Ejemplo común 🧪: filtro analógico paso bajo de primer orden $H_a(s)=\frac{\Omega_c}{s+\Omega_c}$, $F_c=1$ kHz, $F_s=8$ kHz.

![Comparación de los cuatro diseños digitales con el filtro analógico (figura propia): módulo en escala lineal y en dB](Tema6_GrupoA_img/fig10_comparacion_metodos_ejemplo.png)

*(Figura propia, calculada para este ejemplo.)*

### 7.1 Resultados numéricos del ejemplo

| | **Analógico** | **Derivada** | **Invarianza impulsional** | **Bilineal sin pre-distorsión** | **Bilineal con pre-distorsión** |
|---|:-:|:-:|:-:|:-:|:-:|
| **Polo** | – | 0.560 | 0.456 | 0.436 | 0.414 |
| **$\lvert H(0)\rvert$** | 1 | 1.000 | **1.444** | 1.000 | 1.000 |
| **Corte a $-3$ dB** | 1000 Hz | **760 Hz** | 1056 Hz (sobre su ganancia en continua) | **952 Hz** | **1000 Hz** |
| **$\lvert H\rvert$ a 1 kHz** | 0.707 | 0.609 | 1.047 | 0.688 | 0.707 |
| **$\lvert H\rvert$ a 3 kHz** | 0.316 | 0.303 | 0.577 | 0.161 | 0.169 |
| **$\lvert H\rvert$ a 4 kHz** ($F_s/2$) | 0.243 | 0.282 | 0.539 | **0.000** | **0.000** |

Lectura: la **derivada** desplaza el corte porque el mapeo falla incluso a frecuencia media; la **invarianza** sube todo el módulo por aliasing; la **bilineal** acierta la banda de paso (con pre-distorsión) pero **comprime las altas frecuencias**: anula la respuesta en $F_s/2$ (cero en $z=-1$) y atenúa más que el analógico a 3 kHz.

### 7.2 Tabla comparativa

| Aspecto | **Aproximación de la derivada** | **Invarianza impulsional** | **Transformación bilineal** |
|---|---|---|---|
| **Mapeo** | $s=\frac{1-z^{-1}}{T}$ | Polos: $p_k=e^{s_kT}$ (muestreo de $h_a$) | $s=\frac2T\frac{1-z^{-1}}{1+z^{-1}}$ |
| **Imagen del eje $j\Omega$** | Circunferencia de radio $\frac12$ y centro $\frac12$ | La circunferencia unidad, con **infinitas vueltas** | La circunferencia unidad, **una sola vez** |
| **Imagen del semiplano izquierdo** | Disco $\lvert z-\frac12\rvert<\frac12$ (interior pequeño) | Interior de la circunferencia unidad (muchas veces) | Interior de la circunferencia unidad (**exactamente**) |
| **¿Biyectivo?** | Sí (Möbius) | **No** | Sí |
| **Aliasing** | No | **Sí** | No |
| **Estabilidad** | Se conserva (un analógico estable da digital estable) | Se conserva | Se conserva (⇔) |
| **Relación de frecuencias** | Solo válida en bajas frecuencias | Lineal ($\omega=\Omega T$) pero con aliasing | **No lineal**: $\Omega=\frac2T\tan\frac\omega2$ (alabeo) |
| **Fidelidad** | Solo en $\Omega T\ll1$ | Buena si $H_a$ es de banda limitada | Forma del módulo conservada; frecuencias deformadas |
| **Tipos de filtro adecuados** | Paso bajo a frecuencias muy bajas | Paso bajo y paso banda de banda limitada | **Cualquiera** (paso bajo, alto, banda, supresor) |
| **Ceros del infinito** | Van a $z=0$ | No se mapean por la regla | Van a $z=-1$ |
| **Conserva** | – | **La respuesta impulsiva** | La forma del módulo (bandas y rizado) |

**Qué conviene memorizar:** las tres expresiones del mapeo, $\Omega=\frac2T\tan\frac\omega2$, la receta de la invarianza impulsional (mismos $A_k$, polos $e^{s_kT}$, escalado por $T$) y el resumen de ventajas e inconvenientes. **Qué conviene saber deducir:** el mapeo de la derivada (diferencia hacia atrás + Laplace/Z), la bilineal (regla trapezoidal sobre un primer orden), el círculo de radio $\tfrac12$ y la demostración de estabilidad.

---

## 8. Transformación en frecuencia

### 8.1 Idea

> **El concepto de mapeo se puede explotar para generar filtros de cualquier tipo a partir de filtros paso bajo digitales.** Algo parecido vimos cuando transformábamos filtros LP en HP.

Es una transformación **digital → digital**: a partir de un **filtro prototipo** paso bajo (con frecuencia de corte $\omega_P$), se obtiene otro tipo de filtro **reemplazando $z$** por una **función biyectiva racional** $G$:

$$H_{nuevo}(z)=H_{proto}(z)\Big|_{z^{-1}\to G(z^{-1})}$$

**Condiciones que debe cumplir** $G$:

1. **Los puntos dentro de la circunferencia unidad deben quedar dentro de la circunferencia unidad** (se conserva la estabilidad).
2. **La circunferencia unidad debe corresponderse consigo misma** (la respuesta en frecuencia se reordena, no se pierde).

> 📝 **Consecuencia:** $\lvert G\rvert=1$ en la circunferencia unidad, es decir, $G$ es un **filtro paso todo** (apartado 5.5 del Tema 5): de primer orden para paso bajo→paso bajo y paso bajo→paso alto, y de segundo orden para paso banda y supresor de banda. Un paso todo solo **reordena las frecuencias** ($\theta=-\arg G$) sin cambiar los valores del módulo.
>
> 📝 **Caso conocido:** $G(z^{-1})=-z^{-1}$ (equivale a $z\to-z$, es decir, a multiplicar $h(n)$ por $(-1)^n$) convierte un paso bajo en paso alto con $\omega_c'=\pi-\omega_c$ (Temas 4 y 5). Es el caso particular $a=0$ de las fórmulas siguientes.

Este problema matemático **está ya resuelto** para los filtros de interés, con soluciones **tabuladas**. Notación: $\omega_P$ = frecuencia de corte normalizada **del prototipo**; $\omega_P'$ = nueva frecuencia de corte (paso bajo y alto); $\omega_l,\omega_u$ = frecuencias de corte normalizadas **inferior y superior** (paso banda y supresor).

### 8.2 Paso bajo → paso bajo y paso bajo → paso alto

| Tipo deseado | Transformación $z^{-1}\to G(z^{-1})$ | Constante | Nueva frecuencia de corte |
|---|---|---|---|
| **Paso bajo** | $\dfrac{z^{-1}-a}{1-a\,z^{-1}}$ | $a=\dfrac{\sin\!\big(\frac{\omega_P-\omega_P'}{2}\big)}{\sin\!\big(\frac{\omega_P+\omega_P'}{2}\big)}$ | $\omega_P'$ |
| **Paso alto** ⚠️ | $-\dfrac{z^{-1}-a}{1-a\,z^{-1}}$ | $a=\dfrac{\cos\!\big(\frac{\omega_P+\omega_P'}{2}\big)}{\cos\!\big(\frac{\omega_P-\omega_P'}{2}\big)}$ | $\omega_P'$ |

> ⚠️ **Errata en la diapositiva 27 (paso alto).** La diapositiva escribe $\dfrac{z^{-1}+a}{1+az^{-1}}$ (sin signo menos) con la misma constante $a$. Con esa expresión el filtro **sigue siendo paso bajo**: en $z=1$ vale $\frac{1+a}{1+a}=1$, es decir, la continua del nuevo filtro corresponde a la continua del prototipo. La forma correcta es $-\dfrac{z^{-1}-a}{1-az^{-1}}$ (equivalente a $-\dfrac{z^{-1}+\alpha}{1+\alpha z^{-1}}$ con $\alpha=-a$). 🧪 Comprobación con un prototipo Butterworth de primer orden con $\omega_P=0.4\pi$ y nuevo corte $\omega_P'=0.7\pi$ ($a=-0.1756$): con la fórmula corregida $\lvert H(\omega_P')\rvert=0.7071$, $\lvert H(0)\rvert\approx0$, $\lvert H(\pi)\rvert=1$ (paso alto ✓); con la de la diapositiva, $\lvert H(\omega_P')\rvert=0.251$, $\lvert H(0)\rvert=1$ (sigue siendo paso bajo ✗).

**Deducción de las constantes** 📝 (para entender de dónde salen). Se impone que la nueva frecuencia de corte $\omega'$ se transforme en la del prototipo $\omega_P$.

- *Paso bajo:* $e^{-j\omega_P}=\dfrac{e^{-j\omega'}-a}{1-ae^{-j\omega'}}$. Despejando, $a=\dfrac{e^{-j\omega'}-e^{-j\omega_P}}{1-e^{-j(\omega_P+\omega')}}$; multiplicando numerador y denominador por $e^{j(\omega_P+\omega')/2}$ aparecen senos: $a=\dfrac{\sin\frac{\omega_P-\omega'}{2}}{\sin\frac{\omega_P+\omega'}{2}}$.
- *Paso alto:* se exige $-\dfrac{e^{-j\omega'}-a}{1-ae^{-j\omega'}}=e^{j\omega_P}$ (la banda de paso nueva, $\omega>\omega'$, corresponde a la banda de paso del prototipo, y $\omega=\pi$ corresponde a $\theta=0$); el mismo procedimiento da cosenos: $a=\dfrac{\cos\frac{\omega_P+\omega'}{2}}{\cos\frac{\omega_P-\omega'}{2}}$.

**Ejemplo** 🧪: prototipo Butterworth de primer orden con $\omega_P=0.4\pi$ transformado a paso bajo con $\omega_P'=0.6\pi$: $a=\dfrac{\sin(-0.1\pi)}{\sin(0.5\pi)}=-0.309$; el filtro resultante sigue siendo de **primer orden** y su ganancia a $0.6\pi$ es $0.7071$ ($-3$ dB), con $H(0)=1$.

### 8.3 Paso banda y supresor de banda

Se usa un paso todo de **segundo orden** y, por tanto, el filtro resultante tiene **el doble de orden** que el prototipo.

| Tipo deseado | Transformación $z^{-1}\to G(z^{-1})$ | Constantes | Nuevas frecuencias de corte |
|---|---|---|---|
| **Paso banda** ⚠️ | $-\dfrac{z^{-2}+a_1z^{-1}+a_2}{a_2z^{-2}+a_1z^{-1}+1}$ | $a_1=-2\alpha\dfrac{K}{K+1}$; $a_2=\dfrac{K-1}{K+1}$; $\alpha=\dfrac{\cos\frac{\omega_u+\omega_l}{2}}{\cos\frac{\omega_u-\omega_l}{2}}$; $K=\cot\dfrac{\omega_u-\omega_l}{2}\tan\dfrac{\omega_P}{2}$ | $\omega_u,\;\omega_l$ |
| **Supresor de banda** ⚠️ | $\dfrac{z^{-2}+b_1z^{-1}+b_2}{b_2z^{-2}+b_1z^{-1}+1}$ | $b_1=-2\alpha\dfrac{1}{K+1}$; $b_2=\dfrac{1-K}{1+K}$; $\alpha=\dfrac{\cos\frac{\omega_u+\omega_l}{2}}{\cos\frac{\omega_u-\omega_l}{2}}$; $K=\tan\dfrac{\omega_u-\omega_l}{2}\tan\dfrac{\omega_P}{2}$ | $\omega_u,\;\omega_l$ |

> ⚠️ **Erratas en la diapositiva 28.** Con las constantes tal como se definen (las de la tabla), la diapositiva escribe el término en $z^{-1}$ con el signo cambiado ($-a_1$ en lugar de $+a_1$) y, en el paso banda, **omite el signo menos global**. Las formas de la tabla anterior son las correctas. 🧪 Comprobación con prototipo Butterworth de primer orden, $\omega_P=0.4\pi$, $\omega_l=0.3\pi$, $\omega_u=0.6\pi$:
>
> | | $\lvert H(\omega_l)\rvert$ | $\lvert H(\omega_u)\rvert$ | $\lvert H(0)\rvert$ | $\lvert H(\pi)\rvert$ | Máx./mín. |
> |---|:-:|:-:|:-:|:-:|:-:|
> | **Paso banda corregido** | 0.7071 | 0.7071 | 0 | 0 | máx. 1 en $0.444\pi$ |
> | Paso banda de la diapositiva | 0.699 | 0.144 | 1 | 1 | (no es paso banda) |
> | **Supresor corregido** | 0.7071 | 0.7071 | 1 | 1 | mín. 0 en $0.444\pi$ |
> | Supresor de la diapositiva | 0.880 | 0.266 | 1 | 1 | (bordes mal situados) |
>
> En el filtro corregido los dos bordes están exactamente a $-3$ dB (los de un prototipo de corte $\omega_P$), mientras que la versión de la diapositiva no coloca bien ni un borde ni el otro.

**Cómo comprobar una tabla de transformaciones (para no depender de memorizarla):**

1. Paso bajo→paso alto: $z=1$ (continua) debe ir a $z^{-1}=-1$ (frecuencia $\pi$ del prototipo, atenuada).
2. Paso bajo→paso banda: $\omega=0$ y $\omega=\pi$ deben ir a la **banda atenuada** del prototipo ($\theta=\mp\pi$) y $\omega_l,\omega_u$ a $\mp\omega_P$.
3. $\lvert G\rvert=1$ en la circunferencia unidad (paso todo).

**Utilidad:** basta diseñar **un solo prototipo paso bajo digital** y convertirlo al tipo deseado con una sustitución, sin repetir el diseño analógico.

---

## 9. Flujo completo de diseño

> 📝 Resumen del procedimiento habitual (ensambla lo visto; no está explícito en las diapositivas):

```mermaid
flowchart TD
    A["Especificaciones digitales:<br/>ω_p, ω_s, rizado, atenuación"] --> B["Pre-distorsión: Ω = (2/T)·tan(ω/2)<br/>para cada frecuencia crítica"]
    B --> C["Diseñar el filtro analógico H_a(s)<br/>(Butterworth, Chebyshev, elíptico)"]
    C --> D["Transformación bilineal<br/>s = (2/T)(1 - z⁻¹)/(1 + z⁻¹)"]
    D --> E["H(z): filtro digital IIR paso bajo"]
    E --> F{"¿Otro tipo de filtro?"}
    F -- "Sí" --> G["Transformación en frecuencia<br/>(tabla: HP, BP, BS)"]
    F -- "No" --> H["Comprobar: |H|, estabilidad (polos dentro)"]
    G --> H
```

Para filtros que **no son de banda limitada** (paso alto, supresor), la elección es la bilineal. La **invarianza impulsional** se reserva para paso bajo/paso banda cuando interesa conservar la respuesta impulsiva (por ejemplo, simular un sistema analógico).

---

## 10. Erratas y aclaraciones sobre las diapositivas

| Diapositiva | Observación | Corrección o aclaración |
|:-:|---|---|
| **5** | La frase termina en "obtengamos un filtro digital:" sin la expresión | $H(z)=H_a(s)\big|_{s=\mathcal{F}[z]}$ |
| **14** | $X(\omega)=\frac1T\sum X(\Omega+k\Omega_s)$ con notación ambigua | $X_a$ es la transformada de la señal analógica y $\Omega=\omega/T$ |
| **27** | Paso alto: $\frac{z^{-1}+a}{1+az^{-1}}$ | Correcto: $-\frac{z^{-1}-a}{1-az^{-1}}$ (el de la diapositiva sigue siendo paso bajo) |
| **28** | Paso banda y supresor con $-a_1$ en el término en $z^{-1}$; en el paso banda falta el signo menos global | Correcto: $+a_1$ (o $+b_1$) y, en el paso banda, signo menos global |
| **11, 12** | Son afirmaciones cualitativas ("solo funciona bien en bajas frecuencias", "infinitas vueltas") | Justificadas en los apartados 4.4 y 5.6 |

---

## 11. Fórmulas y resultados clave

| Concepto | Expresión |
|---|---|
| **Mapeo (idea general)** | $H(z)=H_a(s)\big|_{s=\mathcal{F}[z]}$ |
| **Derivada** | $s=\dfrac{1-z^{-1}}{T}$, $\;z=\dfrac1{1-sT}$ |
| **Imagen de $j\Omega$ (derivada)** | Circunferencia $\lvert z-\tfrac12\rvert=\tfrac12$ |
| **Invarianza impulsional** | $H(z)=T\sum_k\dfrac{A_k}{1-e^{s_kT}z^{-1}}$ (polos $p_k=e^{s_kT}$) |
| **Respuesta tras invarianza** | $H(e^{j\Omega T})=\sum_kH_a(j(\Omega+k\Omega_s))$ |
| **Bilineal** | $s=\dfrac2T\dfrac{1-z^{-1}}{1+z^{-1}}$, $\;z=\dfrac{1+sT/2}{1-sT/2}$ |
| **Relación de frecuencias (bilineal)** | $\Omega=\dfrac2T\tan\dfrac\omega2$, $\;\omega=2\arctan\dfrac{T\Omega}2$ |
| **Pre-distorsión** | $\Omega_c=\dfrac2T\tan\dfrac{\omega_c}2$ |
| **Estabilidad (bilineal)** | $\lvert z\rvert<1\iff\operatorname{Re}\{s\}<0$ |
| **Transformación paso bajo→paso bajo** | $z^{-1}\to\frac{z^{-1}-a}{1-az^{-1}}$, $a=\frac{\sin((\omega_P-\omega_P')/2)}{\sin((\omega_P+\omega_P')/2)}$ |
| **Transformación paso bajo→paso alto** | $z^{-1}\to-\frac{z^{-1}-a}{1-az^{-1}}$, $a=\frac{\cos((\omega_P+\omega_P')/2)}{\cos((\omega_P-\omega_P')/2)}$ |
| **Orden tras la transformación** | LP→LP, LP→HP: el mismo; LP→BP, LP→BS: el doble |

---

## 12. Autoevaluación

<details>
<summary><b>1. ¿Por qué los filtros IIR no se diseñan directamente como los FIR?</b></summary>

Porque su respuesta depende de la posición de polos y ceros, difícil de elegir directamente para cumplir una máscara. Se aprovechan los diseños analógicos (Butterworth, Chebyshev…) y se convierten a digital mediante un mapeo.
</details>

<details>
<summary><b>2. ¿Qué dos condiciones debe cumplir un mapeo $s\to z$?</b></summary>

Que el eje $j\Omega$ se corresponda con la circunferencia unidad (respuesta en frecuencia parecida) y que se conserve la estabilidad (semiplano izquierdo → interior del círculo unidad). Además debe ser racional.
</details>

<details>
<summary><b>3. Deduce el mapeo de la aproximación de la derivada.</b></summary>

$\frac{dy}{dt}\approx\frac1T(y(n)-y(n-1))$; Laplace: $sY(s)$; Z: $Y(z)\frac{1-z^{-1}}{T}$; luego $s=\frac{1-z^{-1}}{T}$.
</details>

<details>
<summary><b>4. ¿Dónde caen los puntos $s=j\Omega$ en el método de la derivada y por qué solo funciona a bajas frecuencias?</b></summary>

En la circunferencia de radio $\frac12$ centrada en $\frac12$, que solo roza la circunferencia unidad en $z=1$. Cerca de $z=1$ (bajas frecuencias) coinciden aproximadamente; lejos de él, no.
</details>

<details>
<summary><b>5. ¿Qué hay que hacer para diseñar con invarianza impulsional?</b></summary>

Descomponer $H_a(s)$ en fracciones simples, conservar los residuos $A_k$, cambiar los polos $s_k$ por $e^{s_kT}$ y escalar por $T$: $H(z)=T\sum\frac{A_k}{1-e^{s_kT}z^{-1}}$.
</details>

<details>
<summary><b>6. ¿Por qué la invarianza impulsional produce aliasing y para qué filtros no sirve?</b></summary>

Porque muestrea $h_a$ y las réplicas del espectro se solapan si $H_a$ no es de banda limitada. No sirve para paso alto ni supresor de banda.
</details>

<details>
<summary><b>7. ¿Qué significa que el mapeo de la invarianza dé "infinitas vueltas"?</b></summary>

$e^{j\Omega T}$ es periódica en $\Omega$ con periodo $2\pi/T$: cada franja de altura $2\pi/T$ del plano $s$ cubre todo el plano $z$. El mapeo no es biyectivo.
</details>

<details>
<summary><b>8. Deduce la transformación bilineal.</b></summary>

Se parte de $y'+ay=bx$, se usa $y(n)=y(n-1)+\frac T2[y'(n)+y'(n-1)]$ (regla trapezoidal) y se obtiene $H(z)=\frac{b}{\frac2T\frac{1-z^{-1}}{1+z^{-1}}+a}$, es decir, $s=\frac2T\frac{1-z^{-1}}{1+z^{-1}}$.
</details>

<details>
<summary><b>9. ¿Qué relación hay entre $\omega$ y $\Omega$ en la bilineal y qué problema genera?</b></summary>

$\Omega=\frac2T\tan\frac\omega2$. No es lineal: comprime las altas frecuencias analógicas, deformando el filtro (alabeo). Se corrige con pre-distorsión.
</details>

<details>
<summary><b>10. ¿Por qué la bilineal conserva la estabilidad "si y solo si"?</b></summary>

Porque $\lvert z\rvert<1\iff\lvert1+sT/2\rvert<\lvert1-sT/2\iff\operatorname{Re}\{s\}<0$.
</details>

<details>
<summary><b>11. ¿Dónde quedan los ceros del infinito de un Butterworth tras la bilineal?</b></summary>

En $z=-1$, porque $s=\infty$ se transforma en $z=-1$.
</details>

<details>
<summary><b>12. ¿Qué condiciones debe cumplir la función de una transformación en frecuencia?</b></summary>

Ser racional y biyectiva, llevar el interior del círculo unidad en sí mismo y la circunferencia unidad sobre sí misma (es un filtro paso todo).
</details>

<details>
<summary><b>13. ¿Se duplica el orden al pasar de paso bajo a paso alto? ¿Y a paso banda?</b></summary>

Paso alto: no (el mismo orden). Paso banda y supresor: sí (el doble).
</details>

<details>
<summary><b>14. Diseña un paso bajo digital de primer orden con corte en 1 kHz a $F_s=8$ kHz con la bilineal.</b></summary>

Pre-distorsión: $k=\tan(\pi/8)=0.4142$. $H(z)=\frac{k}{1+k}\frac{1+z^{-1}}{1-\frac{1-k}{1+k}z^{-1}}=0.2929\frac{1+z^{-1}}{1-0.4142z^{-1}}$.
</details>

---

## 13. Errores típicos de examen

- **Confundir el plano del criterio de estabilidad:** semiplano izquierdo en $s$; **interior** del círculo unidad en $z$ (no el semiplano izquierdo de $z$).
- **Olvidar el escalado por $T$** en la invarianza impulsional, o aplicar la regla a polos múltiples sin el desarrollo general.
- **Aplicar invarianza impulsional a paso alto o supresor** (el aliasing lo arruina).
- **Creer que la derivada lleva el eje $j\Omega$ a la circunferencia unidad:** lo lleva a la circunferencia de radio $\frac12$.
- **Pensar que $\omega=\Omega T$ en la bilineal:** solo es válido para $\Omega T\ll1$; en general $\Omega=\frac2T\tan\frac\omega2$.
- **Diseñar el analógico con la frecuencia digital sin pre-distorsión** y obtener un corte desplazado.
- **Tabla de la transformación en frecuencia:** copiar los signos de las diapositivas sin comprobarlos (apartado 10).
- **Orden del filtro resultante:** olvidar que paso banda y supresor duplican el orden.
- **Confundir "mapeo biyectivo" con "inyectivo en una franja":** la invarianza impulsional solo es inyectiva en una franja de altura $2\pi/T$.

---

## 14. Conexión con el resto de la asignatura

| Tema / Práctica | Relación |
|---|---|
| **Tema 2 (transformada Z)** | Polos, ROC y estabilidad; fracciones simples (invarianza impulsional) |
| **Tema 3 (DTFT)** | $X(\omega)=\frac1T\sum X_a(\Omega+k\Omega_s)$: base del aliasing de la invarianza impulsional |
| **Tema 4 (sistemas LTI)** | Ecuación en diferencias, función de transferencia y estabilidad |
| **Tema 5 (filtros digitales)** | Polos y ceros, paso todo (condición de las transformaciones en frecuencia), conversión LP↔HP por $(-1)^n$ |
| **Práctica 4 (FDATool)** | `butter`, `cheby1`, `ellip` diseñan el prototipo analógico y lo convierten a digital con la bilineal (por eso los ceros en $z=-1$) |
| **Práctica 5** | Diseño de un IIR paso banda con `butter` (transformación bilineal + transformación en frecuencia: el orden se duplica) |
