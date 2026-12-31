# Tema 5 — El transistor bipolar (BJT)

**Componentes y Circuitos Electrónicos** · Grado en Ingeniería de Tecnologías de Telecomunicación (UGR) · Diapositivas de F. Jiménez Molinos y J. B. Roldán Aranda

> **Cómo leerlo**
> - **(p. N)** = página del PDF (la numeración impresa en las diapositivas se repite).
> - **➕** = explicación o resultado añadido que **no está en el PDF**. **⚠️** = errata detectada en el PDF.
> - Las imágenes `T5_figNN_*.png` deben estar en la **misma carpeta** que este archivo.

## Índice

0. [Mapa del tema](#0-mapa-del-tema)
1. [Introducción](#1-introducción-51)
2. [Fundamentos físicos](#2-fundamentos-físicos-52)
3. [Regiones de operación](#3-regiones-de-operación-53)
4. [Modelos DC para análisis a mano](#4-modelos-dc-para-análisis-a-mano-54)
5. [Polarización y curvas características](#5-polarización-y-curvas-características-55)
6. [Método de resolución](#6-método-de-resolución)
7. [Ejemplos de cada región](#7-ejemplos-de-cada-región-56)
8. [Modelo de Ebers-Moll](#8-modelo-de-ebers-moll-57)
9. [Ejercicios resueltos](#9-ejercicios-resueltos-58)
10. [Pequeña señal](#10-modelo-de-pequeña-señal-59)
11. [Erratas](#11-erratas-detectadas-en-el-pdf)
12. [Autoevaluación](#12-autoevaluación)

---

## 0. Mapa del tema

```mermaid
flowchart LR
A[Estructura: dos uniones PN] --> B[Estado de cada unión] --> C[Región de operación]
C --> D[Modelo DC] --> E[Punto de polarización] --> F[Pequeña señal en torno a Q]
```

**La idea en una frase:** en activa, la tensión de la unión BE **inyecta** portadores y la unión BC en inversa los **recoge**. Así, una corriente pequeña ($I_B$) gobierna una grande ($I_C=\beta_F I_B$).

---

## 1. Introducción (5.1)

*(p. 2–4)*

- **Transistor:** dispositivo de (esencialmente) tres terminales. La corriente entre dos de ellos se controla con la tensión o la corriente del tercero.
- **Usos:** interruptor (digital) y amplificador (analógico).
- **BJT** (*bipolar junction transistor*): primer transistor de estado sólido. Laboratorios Bell, 1948: Shockley, Bardeen y Brattain (Nobel 1956).
- Hoy se usa en aplicaciones de **alta frecuencia** y como **componente discreto**.

### 1.1 Tipos, símbolos y criterio de signos

![Estructura, símbolos y signos](T5_fig01_simbolos_y_signos.png)

| | **NPN** | **PNP** |
|---|---|---|
| Portadores principales | Electrones | Huecos |
| Flecha del emisor | Sale | Entra |
| $I_B$ | Entra | Sale |
| $I_C$ | Entra | Sale |
| $I_E$ | Sale | Entra |
| Tensiones de las uniones (positivas = directa) | $V_{BE},\ V_{BC}$ | $V_{EB},\ V_{CB}$ |

$$\boxed{I_E=I_C+I_B}\qquad\text{(siempre, en cualquier región)}$$

➕ **Truco:** la flecha del emisor va **de P a N** y marca el sentido de $I_E$.

### 1.2 Analogía hidráulica

![Analogía con agua](T5_fig02_analogia_agua.png)

La corriente de base abre una compuerta que deja pasar una corriente mucho mayor entre colector y emisor. **Objetivo del dispositivo:** fuente de corriente controlada por corriente.

---

## 2. Fundamentos físicos (5.2)

### 2.1 De la unión PN al transistor *(p. 5–6)*

![Unión PN en inversa](T5_fig03_pn_inversa.png)

1. Una **unión PN en inversa** es ya una **fuente de corriente**: su corriente casi no depende de la tensión.
2. **Problema:** esa corriente ($I_S$) es minúscula, porque depende de los minoritarios generados térmicamente.
3. Se puede aumentar **generando minoritarios**, por ejemplo con luz (fotodiodo).
4. **Solución eléctrica:** añadir al lado una unión **P⁺N en directa** que **inyecte** huecos.

![Inyección de minoritarios](T5_fig04_inyeccion_minoritarios.png)

El número de huecos inyectados depende de la tensión de la unión de control, así que resulta una **fuente de corriente controlada por tensión**.

➕ No contradice el apartado 1: $V_{BE}$ fija $I_C$ (exponencialmente) y también $I_B$; como ambas son proporcionales, se puede decir que controla $V_{BE}$ o que controla $I_B$.

### 2.2 La base debe ser estrecha *(p. 7–12)*

![Flujo de huecos en un PNP](T5_fig05_flujos_pnp.png)

| Base | Qué ocurre |
|---|---|
| **Ancha** ($W_B\gg L_p$) | Los huecos se recombinan antes de llegar al colector: son **dos diodos independientes**, no un transistor |
| **Estrecha** ($W_B\ll L_p$) | Casi todos cruzan y los barre el campo de la unión BC: **efecto transistor** |

($L_p$: longitud de difusión de los huecos, la distancia media que recorren antes de recombinarse.)

- La tensión base-emisor fija la **altura de la barrera** que controla la corriente entre emisor y colector.
- El **emisor está muy dopado**.
- **NPN:** mismo principio, con electrones; cambian de signo tensiones y corrientes.

➕ Por eso **dos diodos discretos unidos no forman un transistor**.

### 2.3 Componentes de la corriente (PNP) *(p. 13)*

![Componentes de la corriente](T5_fig06_flujo_portadores.png)

| Nº | Flujo |
|---|---|
| 1 | Huecos inyectados que **se recombinan en la base** |
| 2 | Huecos **recogidos por el colector** ($I_{Cp}$), el flujo útil |
| 3 | Corriente inversa de saturación de la unión BC |
| 4 | Electrones que entran por la base para recombinarse |
| 5 | Electrones **inyectados de la base al emisor** ($I_{En}$) |

➕ En ecuaciones, llamando $I_{(3)}$ a la corriente 3:

$$I_E=I_{Ep}+I_{En},\qquad I_C=I_{Cp}+I_{(3)},\qquad I_B=I_{En}+(I_{Ep}-I_{Cp})-I_{(3)}$$

### 2.4 Parámetros de calidad *(p. 13–14)*

| Parámetro | Definición | Qué mide | Cómo se consigue $\approx1$ |
|---|---|---|---|
| **Factor de transporte** $\alpha_T\equiv B$ | $\dfrac{I_{Cp}}{I_{Ep}}\approx\dfrac{I_C}{I_{Ep}}$ | Huecos inyectados que llegan al colector | Base estrecha |
| **Eficiencia de emisor** $\gamma$ | $\dfrac{I_{Ep}}{I_{Ep}+I_{En}}$ | Parte útil de $I_E$ | Emisor mucho más dopado que la base |
| **Ganancia en base común** $\alpha_F$ | $\dfrac{I_C}{I_E}\approx\alpha_T\,\gamma$ | Fracción de $I_E$ que sale por colector | Las dos anteriores |
| **Ganancia en emisor común** $\beta_F$ | $\dfrac{I_C}{I_B}$ | Amplificación de corriente | $\alpha_F\to1$ |

$$\boxed{\beta_F=\frac{\alpha_F}{1-\alpha_F}}\qquad\boxed{\alpha_F=\frac{\beta_F}{\beta_F+1}}$$

**Deducción:** $\beta_F=\dfrac{I_C}{I_E-I_C}=\dfrac{1}{I_E/I_C-1}=\dfrac{1}{\alpha_F^{-1}-1}$

**Valores usuales:** $\beta_F\approx200$ (baja potencia), $\approx50$ (potencia).

➕ $\beta_F$ es muy sensible a $\alpha_F$: con 0,99 vale 99; con 0,995 vale 199.

---

## 3. Regiones de operación (5.3)

### 3.1 Las cuatro regiones *(p. 15–17)*

| Región | Unión BE | Unión BC | Uso |
|---|---|---|---|
| **Activa directa** | Directa | Inversa | Amplificadores lineales (audio, RF, sensores), fuentes de corriente |
| **Saturación** | Directa | Directa | Interruptor **ON** (relés, motores, LEDs) |
| **Corte** | Inversa | Inversa | Interruptor **OFF** |
| **Activa inversa** | Inversa | Directa | Indeseada; residual (entradas TTL clásicas) |

- En activa directa la señal no se distorsiona mientras no se salga de la región.
- En microelectrónica digital, CMOS ha sustituido al BJT por eficiencia energética.

### 3.2 Ecuaciones de cada región (NPN) *(p. 16–19)*

| Región | Ecuaciones |
|---|---|
| **Activa directa** | $I_C=I_Se^{V_{BE}/V_T}=\beta_FI_B$, $\quad I_E=I_C\left(1+\dfrac1{\beta_F}\right)=\dfrac{I_C}{\alpha_F}$ |
| **Saturación** | $I_C<\beta_FI_B$, $\quad V_{CE}=V_{CE,sat}\approx0{,}2$ V, $\quad I_E=I_C+I_B$ |
| **Corte** | $I_C\approx I_B\approx I_E\approx0$ |
| **Activa inversa** | $I_{C'}=I_Se^{V_{BE'}/V_T}=\beta_RI_B$, $\quad I_{E'}=I_{C'}+I_B=\dfrac{I_{C'}}{\alpha_R}$ |

**Corriente de saturación:**

$$I_S=\frac{A_E\,q\,D_n\,n_i^2}{N_A\,W_B}$$

| Símbolo | Significado |
|---|---|
| $A_E$ | Área del emisor |
| $q$ | Carga del electrón |
| $D_n$ | Difusividad de los minoritarios en la base |
| $n_i$ | Concentración intrínseca |
| $N_A$ | Dopado aceptador de la base |
| $W_B$ | Anchura efectiva de la base |

**Activa inversa:** se intercambian emisor y colector ($E=C'$, $C=E'$, $V_{BE'}=V_{BC}$, $I_{C'}=I_E$, $I_{E'}=I_C$). El PDF usa en $I_S$ el área $A_{E'}$. Siempre $\beta_R\ll\beta_F$: el BJT **no es simétrico**.

**PNP:** las mismas ecuaciones cambiando $V_{BE}\to V_{EB}$, $V_{BC}\to V_{CB}$, $V_{CE}\to V_{EC}$.

### 3.3 Árbol de decisión (corregido) *(p. 18–19)*

```mermaid
flowchart TD
A{"¿Unión BE en directa?<br/>VBE ≈ 0,7 V"}
A -- Sí --> B{"¿Unión BC en directa?<br/>VBC ≈ 0,5 V"}
A -- No --> C{"¿Unión BC en directa?<br/>VBC ≈ 0,5 V"}
B -- Sí --> S[Saturación]
B -- No --> D[Activa directa]
C -- Sí --> R[Activa inversa]
C -- No --> O[Corte]
```

Para PNP, cambiar $V_{BE}\to V_{EB}$ y $V_{BC}\to V_{CB}$.

⚠️ El PDF (p. 18 y 19) rotula la pregunta de la rama izquierda como "$V_{BC}<0$" ($V_{CB}<0$ en PNP). Esa condición es de unión en **inversa**, justo lo contrario de lo que pregunta.

---

## 4. Modelos DC para análisis a mano (5.4)

Cada región se sustituye por un circuito equivalente, no exacto pero sencillo. La solución exacta requiere Ebers-Moll (§8). *(p. 20–22)*

### 4.1 Activa directa

![Modelo en activa directa](T5_fig07_modelo_activa.png)

Fuente de tensión $V_\gamma=0{,}6$ o $0{,}7$ V en la unión BE y fuente de corriente $\beta_FI_B=\alpha_FI_E$ en el colector. **Receta:** con $V_{BE}$ fijada se calcula $I_B$ o $I_E$, y de ahí $I_C$.

### 4.2 Activa inversa

![Modelo en activa inversa](T5_fig08_modelo_inversa.png)

Mismo modelo intercambiando E y C y usando $\beta_R,\ \alpha_R$. La fuente de corriente vale $I_{C'}=\beta_RI_B=\alpha_RI_{E'}=\alpha_RI_C$.

### 4.3 Saturación

![Modelo en saturación](T5_fig09_modelo_saturacion.png)

Dos uniones en directa, dos fuentes de tensión:

| | NPN | PNP |
|---|---|---|
| Unión de emisor | $V_{BE}\approx0{,}7$ V | $V_{EB}\approx0{,}7$ V |
| Unión de colector | $V_{BC}\approx0{,}5$ V | $V_{CB}\approx0{,}5$ V |
| Entre colector y emisor | $V_{CE}\approx0{,}2$ V | $V_{EC}\approx0{,}2$ V |

> $V_{CE,sat}$ va de 0 a 0,2 V según el problema (con $V_{BC}=0{,}6$ V sale 0,1 V). **Usa siempre el dato del enunciado.**

### 4.4 Corte

Se desprecian las corrientes inversas: **circuito abierto** entre B, C y E.

---

## 5. Polarización y curvas características (5.5)

### 5.1 Planteamiento *(p. 23)*

**Polarizar** es fijar con resistencias y fuentes las tensiones y corrientes en continua (punto de trabajo).

- Seis variables: $V_B,V_C,V_E,I_B,I_C,I_E$.
- Cuatro ecuaciones: $V_{CE}=V_{CB}+V_{BE}$, $I_E=I_B+I_C$ (siempre) y dos propias de la región.
- Por tanto, el **circuito externo** debe aportar **dos** relaciones.

| Región | Dos ecuaciones propias | Condición a comprobar (NPN) |
|---|---|---|
| Activa directa | $V_{BE}=0{,}7$; $I_C=\beta_FI_B$ | $V_{BC}<0{,}5$ V |
| Saturación | $V_{BE}=0{,}7$; $V_{CE}=0{,}2$ | $I_C<\beta_FI_B$ |
| Corte | $I_B=0$; $I_C=0$ | $V_{BE}<0{,}7$ V |
| Activa inversa | $V_{BE'}=0{,}7$; $I_{C'}=\beta_RI_B$ | $V_{BC'}<0{,}5$ V |

⚠️ La p. 23 escribe las condiciones con valor absoluto ($\lvert V_{BC}\rvert<0{,}5$, $\lvert V_{BE}\rvert<0{,}7$). Con él, una unión muy inversa (p. ej. $V_{BC}=-9$ V) fallaría la condición. Hay que usar el valor **con signo**.

### 5.2 Circuito básico y sus dos mallas *(p. 24–26)*

![Circuito de polarización básico](T5_fig10_circuito_polarizacion.png)

| Malla | Ecuación | Recta de carga | Se cruza con |
|---|---|---|---|
| (1) Base-emisor | $V_{BB}=I_BR_B+V_{BE}$ | $I_B=\dfrac{V_{BB}-V_{BE}}{R_B}$ | $I_B=\dfrac{I_S}{\beta_F}e^{V_{BE}/V_T}$ |
| (2) Colector-emisor | $V_{CC}=I_CR_C+V_{CE}$ | $I_C=\dfrac{V_{CC}-V_{CE}}{R_C}$ | Curva $I_C$–$V_{CE}$ de ese $I_B$ |

![Recta de carga de entrada](T5_fig11_recta_IB_VBE.png)

A mano **no se resuelve la exponencial**: se toma $V_{BE}\approx0{,}6$–$0{,}7$ V y se despeja $I_B$ de (1).

➕ La recta (2) corta los ejes en $V_{CE}=V_{CC}$ (corte) e $I_C=V_{CC}/R_C$ (saturación ideal).

### 5.3 Curvas de salida $I_C$–$V_{CE}$ *(p. 27–28)*

![Familia de curvas](T5_fig12_curvas_IC_VCE.png)

- Cada curva corresponde a un $I_B$ constante (equivale a $V_{BE}$ constante).
- En activa son casi **planas**: solo dependen de $I_B$ o $V_{BE}$.

$$I_C=I_Se^{V_{BE}/V_T},\qquad I_B=\frac{I_S}{\beta_F}e^{V_{BE}/V_T},\qquad I_E=\frac{I_S}{\alpha_F}e^{V_{BE}/V_T}$$

- Su ligera pendiente es el **efecto Early** (modulación de la anchura efectiva de la base).

➕ $I_C\approx I_Se^{V_{BE}/V_T}\left(1+\dfrac{V_{CE}}{V_A}\right)$, donde $V_A$ es la **tensión de Early**.

![Regiones en el plano de salida](T5_fig13_regiones_IC_VCE.png)

**Cómo se entra en saturación:**

1. Como $V_{CE}=V_{CB}+V_{BE}$ y $V_{BE}$ es fija, al bajar $V_{CE}$ baja $V_{CB}$.
2. La unión BC pasa de inversa ($V_{CB}>0$) a directa ($V_{CB}<0$).
3. La corriente de la unión BC **contrarresta** la de colector y emisor, que caen.

**Frontera:** $V_{CB}=0\Rightarrow V_{CE}=V_{BE}$, que dibuja una curva exponencial $I_C=I_Se^{V_{CE}/V_T}$.

➕ Esa es la frontera **física**. En el modelo **a mano** se sigue considerando activa hasta $V_{CE}=V_{CE,sat}$, porque una unión apenas polarizada en directa casi no conduce.

> ⚠️ **No confundas:** la **saturación del BJT** (zona de $V_{CE}$ pequeña) equivale a la **región lineal** del MOSFET. La **activa** del BJT equivale a la **saturación** del MOSFET.

---

## 6. Método de resolución

➕ Síntesis del procedimiento que siguen los ejercicios del PDF.

1. Si hay divisor en la base, aplicar **Thévenin**:
$$V_{BB}=V_{CC}\frac{R_{B2}}{R_{B1}+R_{B2}},\qquad R_{BB}=R_{B1}\parallel R_{B2}$$
($R_{B2}$ es la resistencia a masa.)
2. **¿Puede conducir la unión BE?** Si la tensión de entrada no alcanza $V_\gamma$: corte (o activa inversa si conduce la BC).
3. **Suponer activa** y resolver la malla de entrada. NPN con $R_E$ a masa:
$$\boxed{I_B=\frac{V_{BB}-V_\gamma}{R_{BB}+(\beta_F+1)R_E}}$$
PNP con $R_E$ a $V_{CC}$: el numerador es $V_{CC}-V_\gamma-V_{BB}$.
4. Calcular $I_C=\beta_FI_B$, $I_E=(\beta_F+1)I_B$ y las tensiones.
5. **Comprobar:** $I_B>0$ y $V_{CE}>V_{CE,sat}$ ($V_{EC}>V_{EC,sat}$ en PNP).
6. Si falla, **suponer saturación**, con tres ecuaciones y tres incógnitas: malla de entrada, malla de salida (con $V_{CE,sat}$) e $I_E=I_B+I_C$. **No usar $\beta_F$.**
7. **Comprobar saturación:** $I_B>0$ e $I_C<\beta_FI_B$.

> $R_E$ vista desde la base se **multiplica por $(\beta_F+1)$**. Es el error más fácil de cometer.

---

## 7. Ejemplos de cada región (5.6)

Datos comunes: $V^+=12$ V, $R_B=10$ kΩ, $\beta_F=100$, $\beta_R=1$.

### 7.1 Activa directa ($R_C=1$ kΩ) *(p. 29–30)*

| PNP ($V_1=11$ V) | NPN ($V_1=1$ V) |
|---|---|
| ![](T5_fig14_activa_pnp.png) | ![](T5_fig15_activa_npn.png) |
| $V_B=12-0{,}7=11{,}3$ V | $V_B=0{,}7$ V |
| $I_B=\frac{11{,}3-11}{10\text{k}}=30$ µA | $I_B=\frac{1-0{,}7}{10\text{k}}=30$ µA |
| $I_C=3$ mA, $I_E=3{,}03$ mA | $I_C=3$ mA, $I_E=3{,}03$ mA |
| $V_C=I_CR_C=3$ V, $V_{EC}=9$ V ✔ | $V_C=12-I_CR_C=9$ V, $V_{CE}=9$ V ✔ |

⚠️ La figura NPN (p. 30) indica 2,07 y 2,09 mA; según los cálculos son **3 y 3,03 mA**.

### 7.2 Activa inversa ($R_E=1$ kΩ) *(p. 31–32)*

| PNP | NPN |
|---|---|
| ![](T5_fig16_inversa_pnp.png) | ![](T5_fig17_inversa_npn.png) |
| $V_B=V_C-0{,}7=11{,}3$ V | $V_B=V_C+0{,}7=0{,}7$ V |
| $I_B=\frac{11{,}3-11}{10\text{k}}=30$ µA | $I_B=\frac{V_1-0{,}7}{10\text{k}}=30$ µA con $V_1=1$ V |
| $I_E=\beta_RI_B=30$ µA, $I_C=60$ µA | $I_E=30$ µA, $I_C=60$ µA |
| $V_E=I_ER_E=$ **0,03 V** | $V_E=12-I_ER_E=$ **11,97 V** |
| $V_{EC}=V_E-V_C=$ **−11,97 V** | $V_{CE}=V_C-V_E=$ **−11,97 V** |

⚠️ Erratas del PDF:
- p. 31: da $V_E=3$ V y $V_{CE}=9$ V, pero $30\ \mu\text{A}\times1\ \text{k}\Omega=0{,}03$ V, luego $V_{CE}=V_C-V_E=11{,}97$ V.
- p. 32: la fuente figura como $V_1=11$ V, pero para obtener $I_B=30$ µA entrante debe ser **1 V**. Además $V_E=11{,}97$ V (no 9 V) y $V_{CE}=-11{,}97$ V.

### 7.3 Saturación ($R_C=1$ kΩ) *(p. 33–34)*

Se toma $V_{BE}=0{,}7$ y $V_{BC}=0{,}6$, luego $V_{CE}=0{,}1$ V. La base recibe portadores del emisor **y del colector**, por eso $I_C<\alpha_FI_E$ e $I_C<\beta_FI_B$.

| PNP ($V_1=9{,}5$ V) | NPN ($V_1=2{,}5$ V) |
|---|---|
| ![](T5_fig18_saturacion_pnp.png) | ![](T5_fig19_saturacion_npn.png) |
| $V_B=11{,}3$ V, $V_C=11{,}9$ V | $V_B=0{,}7$ V, $V_C=0{,}1$ V |
| $I_B=\frac{11{,}3-9{,}5}{10\text{k}}=0{,}18$ mA | $I_B=\frac{2{,}5-0{,}7}{10\text{k}}=0{,}18$ mA |
| $I_C=11{,}9$ mA, $I_E\approx12{,}1$ mA | $I_C=11{,}9$ mA, $I_E\approx12{,}1$ mA |

**Comprobación:** $11{,}9<\beta_FI_B=18$ mA ✔

### 7.4 Corte *(p. 35)*

![Ejemplos en corte](T5_fig20_corte.png)

| | PNP ($V_1=11{,}7$ V) | NPN ($V_1=0{,}3$ V) |
|---|---|---|
| Unión de emisor | $V_{EB}=0{,}3<0{,}7$ | $V_{BE}=0{,}3<0{,}7$ |
| Corrientes | $I_B=I_C=I_E=0$ | $I_B=I_C=I_E=0$ |
| Nodos | $V_E=12$, $V_B=11{,}7$, $V_C=0$ V | $V_E=0$, $V_B=0{,}3$, $V_C=12$ V |

Sin corriente no hay caída en las resistencias.

---

## 8. Modelo de Ebers-Moll (5.7)

Modelo exacto de **diodos acoplados**, válido en **todas las regiones**: dos diodos (las uniones) y dos fuentes dependientes (el acoplo entre ellas). J. J. Ebers y J. L. Moll, *Proc. IRE* 42, 1761 (1954). *(p. 36–38)*

### 8.1 PNP

![Ebers-Moll PNP](T5_fig21_ebers_moll_pnp.png)

$$\begin{aligned}
I_E&=I_{ES}\left(e^{V_{EB}/V_T}-1\right)-\alpha_RI_{CS}\left(e^{V_{CB}/V_T}-1\right)\\
I_C&=\alpha_FI_{ES}\left(e^{V_{EB}/V_T}-1\right)-I_{CS}\left(e^{V_{CB}/V_T}-1\right)\\
I_B&=I_E-I_C
\end{aligned}$$

⚠️ En la figura de la p. 37 las etiquetas superiores ponen $V_{BE}$; en PNP es $V_{EB}$, como en las ecuaciones.

### 8.2 NPN

![Ebers-Moll NPN](T5_fig22_ebers_moll_npn.png)

Iguales, cambiando $V_{EB}\to V_{BE}$ y $V_{CB}\to V_{BC}$.

➕ **De Ebers-Moll a activa directa:** con la unión BC muy inversa, $e^{V_{BC}/V_T}-1\approx-1$, y eliminando el término de emisor queda $I_C=\alpha_FI_E+(1-\alpha_F\alpha_R)I_{CS}$. El último término es despreciable: $I_C\approx\alpha_FI_E$.

➕ **Reciprocidad:** $\alpha_FI_{ES}=\alpha_RI_{CS}=I_S$.

---

## 9. Ejercicios resueltos (5.8)

> Intenta cada uno antes de desplegar la solución.

### Ejercicio 1: PNP en activa *(p. 39–40)*

Determinar corrientes y $V_{EC}$. $\beta_F=200$, $V_\gamma=0{,}7$ V.

![Ejercicio 1](T5_fig23_ejercicio1.png)

<details><summary>Solución</summary>

**Malla EB:** $V_{CC}=I_ER_E+V_{EB}+I_BR_B+V_{BB}$, con $I_E=(\beta_F+1)I_B$:

$$I_B=\frac{12-0{,}7-8}{47+201\cdot1}\ \text{mA}=13{,}3\ \mu\text{A}$$

$I_C=2{,}66$ mA, $I_E=2{,}67$ mA.

**Comprobación:** $V_E=12-I_ER_E=9{,}33$ V, $V_C=I_CR_C=2{,}66$ V, $V_{EC}=6{,}67$ V $>0{,}2$ V ✔ **Activa.**

</details>

### Ejercicio 2: NPN que resulta saturado *(p. 41–43)*

Corrientes y $V_{CE}$. $\beta_F=200$, $V_\gamma=0{,}7$ V.

![Ejercicio 2](T5_fig24_ejercicio2.png)

<details><summary>Solución</summary>

**Thévenin:** $V_{BB}=4$ V, $R_{BB}=47$ kΩ.

**Hipótesis activa:** $I_B=13{,}31$ µA, $I_C=2{,}66$ mA, $V_E=2{,}67$ V, $V_C=12-I_CR_C=-14{,}6$ V. Resulta $V_{CE}<0{,}2$ V ✘

**Hipótesis saturación** ($V_{CE}=0{,}2$ V), en mA y kΩ:

$$\begin{cases}4=47I_B+0{,}7+1\cdot I_E\\ 12=10I_C+0{,}2+1\cdot I_E\\ I_E=I_B+I_C\end{cases}$$

$I_B=46{,}5$ µA, $I_C=1{,}07$ mA, $I_E=1{,}12$ mA, $V_{CE}=0{,}2$ V.

**Comprobación:** $\beta_FI_B=$ **9,30 mA** $\gg I_C$ ✔ **Saturación.**

⚠️ El PDF escribe $\beta_FI_B\approx5{,}88$ mA; es 9,30 mA (la conclusión no cambia).

</details>

### Ejercicio 3: NPN saturado *(p. 44–46)*

$\beta_F=200$, $V_\gamma=0{,}7$ V, $V_{CE,sat}=0{,}1$ V.

![Ejercicio 3](T5_fig25_ejercicio3.png)

<details><summary>Solución</summary>

**Thévenin:** $V_{BB}=8{,}02$ V, $R_{BB}=23{,}39$ kΩ.

**Hipótesis activa:** $I_B=32{,}6$ µA, $I_C=6{,}52$ mA, $I_E=6{,}55$ mA, $V_C=5{,}48$ V, $V_B=V_{BB}-I_BR_{BB}=7{,}26$ V. Entonces $V_{BC}=1{,}78$ V y $V_{CE}=-1{,}08$ V ✘

**Saturación:**

$$\begin{cases}8{,}02=23{,}39I_B+0{,}7+I_E\\ 12=I_C+0{,}1+I_E\\ I_E=I_B+I_C\end{cases}$$

$I_B=57{,}3$ µA, $I_C=5{,}92$ mA, $I_E=5{,}98$ mA.

**Comprobación:** $I_C/I_B=103{,}3<200$ ✔

</details>

### Ejercicio 4: PNP saturado *(p. 47–48)*

$\beta_F=200$, $V_\gamma=0{,}7$ V, $V_{EC,sat}=0{,}1$ V.

![Ejercicio 4](T5_fig26_ejercicio4.png)

<details><summary>Solución</summary>

**Thévenin:** $V_{BB}=3{,}98$ V, $R_{BB}=23{,}39$ kΩ.

$$\begin{cases}V_{CC}=I_ER_E+V_{EB}+I_BR_{BB}+V_{BB}\\ V_{CC}=I_ER_E+V_{EC,sat}+I_CR_C\\ I_E=I_B+I_C\end{cases}$$

$I_B=57{,}3$ µA, $I_C=5{,}92$ mA, $I_E=5{,}98$ mA.

**Comprobación:** $I_C/I_B=103{,}3<200$ ✔

➕ Es el **complementario** del ejercicio 3: por eso salen las mismas corrientes.

</details>

### Ejercicio 5: usando la exponencial *(p. 49–50)*

Corrientes y $V_C$. $\beta_F=120$, $V_T=26$ mV, $I_S=2$ fA.

![Ejercicio 5](T5_fig27_ejercicio5.png)

<details><summary>Solución</summary>

La fuente fija directamente $V_{BE}=0{,}682$ V, así que se usa la exponencial (no $V_\gamma$). Suponiendo activa:

$$I_C=I_Se^{V_{BE}/V_T}=0{,}493\ \text{mA}$$

(el PDF redondea a 0,494 mA), $I_B=4{,}11$ µA, $I_E=0{,}497$ mA.

$V_C=5-I_CR_C=4{,}01$ V $=V_{CE}>0{,}2$ V ✔

</details>

### Ejercicio 6: PNP en activa inversa *(p. 51–52)*

Punto de operación y justificación. $\beta_R=2$, $V_{CB}=0{,}7$ V.

![Ejercicio 6](T5_fig28_ejercicio6.png)

<details><summary>Solución</summary>

Se renombra $E=C'$, $C=E'$.

**Malla E'B:** $V_{CC}=I_CR_C+V_{CB}+I_BR_B+V_{BB}$, con $I_C=I_{E'}=(\beta_R+1)I_B$:

$$I_B=\frac{10-0{,}7-1}{39+3\cdot1}\ \text{mA}\approx0{,}198\ \text{mA}$$

$I_E=I_{C'}=0{,}395$ mA, $I_C=I_{E'}=0{,}593$ mA.

$V_C=9{,}41$ V, $V_B=V_{BB}+I_BR_B=8{,}71$ V, $V_E=0{,}395$ V.

**Justificación:** $V_{CB}=0{,}7$ V (BC en directa) y $V_{EB}=0{,}395-8{,}71=-8{,}31$ V (EB en inversa) ✔

</details>

---

## 10. Modelo de pequeña señal (5.9)

### 10.1 Circuito en π (NPN en activa) *(p. 53)*

![Modelo en pi](T5_fig29_modelo_pi.png)

B, C, E son los terminales externos; B′ y C′, los nodos internos.

- $r_{bb'}$ y $r_{cc'}$ ($r_b$, $r_c$ en la figura): caída entre el terminal y la zona activa real.
- $r_{ee'}$: despreciable, porque el emisor está más próximo a su contacto y muy dopado.

### 10.2 Linealización *(p. 54)*

Variables independientes: $v_{B'E}$ y $v_{C'E}$. Se cumple $i_e=i_c+i_b$. Con Taylor a primer orden:

$$\boxed{i_c=g_m\,v_{b'e}+\frac{v_{c'e}}{r_o}}\qquad\boxed{i_b=\frac{v_{b'e}}{r_\pi}+\frac{v_{c'e}}{r_\mu}}$$

### 10.3 Parámetros de baja frecuencia *(p. 55)*

| Parámetro | Definición (la otra tensión constante) | Valor | Representa |
|---|---|---|---|
| $g_m$ | $\partial i_C/\partial v_{B'E}$ | $\dfrac{I_C}{V_T}$ | Control de $i_c$ por la unión BE |
| $r_o$ | $(\partial i_C/\partial v_{C'E})^{-1}$ | $\dfrac{V_A}{I_C}$ | Efecto Early |
| $r_\pi$ | $(\partial i_B/\partial v_{B'E})^{-1}$ | $\dfrac{V_T}{I_B}=\dfrac{\beta_FV_T}{I_C}$ | Variación de $i_b$ con la unión BE |
| $r_\mu$ | $(\partial i_B/\partial v_{C'E})^{-1}$ | $\dfrac{\beta_FV_A}{I_C}$ | Variación de $i_b$ con la tensión de colector |

- Con $v_{B'E}$ fija, las variaciones cumplen $v_{c'e}=v_{c'b'}$, por lo que $r_\mu$ puede colocarse **entre B′ y C′**.

➕ **Relaciones útiles:** $r_\pi=\beta_F/g_m$ y $r_\mu=\beta_Fr_o$ (enorme: normalmente se desprecia).

### 10.4 Alta frecuencia *(p. 56)*

| Capacidad | Unión | Expresión |
|---|---|---|
| $C_\pi=C_d+C_{je}$ | BE (difusión + unión) | $\tau_Fg_m+\dfrac{C_{JE}}{\left(1-V_{BE}/V_i\right)^m}$ |
| $C_\mu=C_{jc}$ | BC (solo unión, está en inversa) | $\dfrac{C_{JC}}{\left(1-V_{BC}/V_i\right)^m}$ |

Estas capacidades **limitan la respuesta en frecuencia**. ➕ $\tau_F$: tiempo de tránsito; $C_{JE},C_{JC}$: capacidades a polarización nula; $V_i$: potencial de contacto; $m$: exponente según el perfil de dopado.

### 10.5 ➕ Cómo usarlo

1. **DC:** fuentes de señal anuladas y condensadores abiertos ⇒ $I_C$.
2. Calcular $g_m$, $r_\pi$, $r_o$.
3. **AC:** fuentes DC anuladas, condensadores de acoplo en corto, sustituir el BJT por el modelo.

**Ejemplo con el punto del ejercicio 5** ($I_C=0{,}493$ mA): $g_m\approx19$ mA/V y $r_\pi=120/g_m\approx6{,}3$ kΩ.

**Frente al MOSFET:** $g_m^{BJT}=I_C/V_T$ y $g_m^{MOS}=2I_D/(V_{GS}-V_T)$. A igual corriente, el BJT suele dar más transconductancia, pero tiene $r_\pi$ finita (hay corriente de base). Ojo: aquí $V_T$ es la tensión térmica en el BJT y la umbral en el MOSFET.

---

## 11. Erratas detectadas en el PDF

| p. | Dice | Debe decir |
|---|---|---|
| 18, 19 | $V_{BC}<0$ / $V_{CB}<0$ como "unión CB directa" | $\approx0{,}5$ V |
| 23 | Condiciones con $\lvert\cdot\rvert$ | Valores con signo |
| 30 | 2,07 y 2,09 mA en la figura | 3 y 3,03 mA |
| 31 | $V_E=3$ V, $V_{CE}=9$ V | $V_E=0{,}03$ V, $V_{CE}=11{,}97$ V |
| 32 | $V_1=11$ V, $V_E=9$ V, $V_{CE}=-9$ V | 1 V, 11,97 V, −11,97 V |
| 34 | $V_B=V_{BE}-V_E$, $V_C=V_{CE}-V_E$ | Se suma $V_E$ (sin efecto numérico: $V_E=0$) |
| 37 | $V_{BE}$ en la figura PNP | $V_{EB}$ |
| 43 | $\beta_FI_B\approx5{,}88$ mA | 9,30 mA |
| 45 | $V_B=V_B-I_BR_B$ | $V_B=V_{BB}-I_BR_{BB}$ |

---

## 12. Autoevaluación

1. ¿Por qué dos diodos discretos unidos no forman un BJT?
2. ¿Qué mejoran una base estrecha y un emisor muy dopado?
3. Si $\alpha_F=0{,}98$, ¿cuánto vale $\beta_F$?
4. ¿Cómo sabes que la hipótesis de activa es falsa?
5. ¿Por qué no se puede usar $I_C=\beta_FI_B$ en saturación?
6. ¿Qué le pasa a $g_m$ y $r_\pi$ si se duplica $I_C$?
7. En el ejercicio 1, ¿qué $R_C$ llevaría el transistor al borde de saturación ($V_{EC}=0{,}2$ V)?

<details><summary>Respuestas</summary>

1. La "base" sería ancha y con un contacto metálico en medio: los portadores no llegan a la otra unión.
2. La estrecha, $\alpha_T$; el dopado, $\gamma$.
3. 49.
4. Sale $V_{CE}<V_{CE,sat}$ (o $I_B<0$).
5. La unión BC en directa inyecta en sentido contrario y reduce $I_C$.
6. $g_m$ se duplica y $r_\pi$ se divide por dos.
7. $V_C=9{,}33-0{,}2=9{,}13$ V, luego $R_C=9{,}13/2{,}66\approx3{,}43$ kΩ ($I_C$ no cambia en activa).

</details>
