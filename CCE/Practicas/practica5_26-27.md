# Práctica 5 — Estudio de un amplificador MOSFET monoetapa

**CCE · Grado en Ingeniería de Tecnologías de Telecomunicación (UGR)**

> Etiquetas: **[GUION]** dato o paso del guion · **[TEÓRICO]** resultado esperado · **[MEDIR]** medida de laboratorio · **[CALCULAR]** cálculo posterior · **[ACLARACIÓN]** no está en el guion (práctica habitual).
> ✋ **El profesor debe verificar los datos en cada paso** (la práctica se evalúa con el trabajo hecho en el laboratorio).

---

## 1. Objetivos [GUION]

Estudiar un **amplificador MOSFET en fuente común**: a partir de **medidas de tensiones**, obtener $g_m$ y **estimar la ganancia en pequeña señal**; compararla con la teórica.

## 2. Material e instrumentación

| Elemento | Detalle |
|---|---|
| Circuito integrado | **CMOS 4007** (6 MOSFET: 3 tipo n y 3 tipo p). **El mismo transistor de la Práctica 4** |
| Fuente DC | **15 V** |
| Generador de señal | Seno, **500 mV de amplitud, 10 kHz, sin offset** |
| Osciloscopio | 2 canales (CH1 = entrada $v_i$, CH2 = salida $v_o$) |
| Multímetro | Para medir resistencias y tensiones DC |
| Resistencias | $R_G=1$ MΩ, $R_D=10$ kΩ, $R_S=100\ \Omega$, $R_{i1}=1$ kΩ, $R_{i2}=100\ \Omega$ |
| Condensadores | $C_1=10\ \mu$F, $C_2=10\ \mu$F |
| Otros | Protoboard, cables; **valor de $V_T$ obtenido en la Práctica 4** |

### Transistor utilizado (Figura 1) [GUION]

| Terminal | **Puerta (G)** | **Fuente (S)** | **Drenador (D)** |
|---|---|---|---|
| Patilla del CD4007 | **6** (GATE$_A$) | **7** (S-N$_A$, también $V_{SS}$) | **8** (D-N$_A$) |

Otras patillas: 14 = $V_{DD}$; 1 D-P$_B$; 2 S-P$_B$; 3 GATE$_B$; 4 S-N$_B$; 5 D-N$_B$; 9 S-N$_C$; 10 GATE$_C$; 11 S-P$_C$; 12 OUT$_C$; 13 D-P$_A$. Muesca/punto en la patilla 1.

> **[ACLARACIÓN]** (no lo dice el guion; repite lo que hiciste en la Práctica 4 o consulta al profesor): conectar $V_{DD}$ (pin 14) a la tensión más alta (+15 V) y $V_{SS}$ (pin 7) a la más baja (aquí coincide con la fuente del transistor); **no dejar sin conectar las puertas de los transistores no usados** (pines 3 y 10) y no tocar las patillas con la mano (sensibilidad electrostática).

---

## 3. Trabajo previo (Pre-Laboratorio) — cálculo teórico de la ganancia [GUION]

Definición: $A_v=\dfrac{v_o}{v_i}$ (cociente de **amplitudes**; $v_i$ es la tensión en el nodo de **puerta**, CH1).

**Modelo de pequeña señal a 10 kHz** (Figura 3): $C_1$ y $C_2$ en **cortocircuito** (a 10 kHz $X_C=1/(2\pi\cdot10^4\cdot10^{-5})\approx1{,}6\ \Omega$); $C_2$ **cortocircuita $R_S$**; fuente de 15 V = tierra en AC; $r_o\to\infty$ (si se conoce $\lambda$, sustituir $R_D$ por $R_D\|r_o$).

**1) Despreciando $R_G$** (circuito abierto):

$$
\boxed{\,A_v=-g_mR_D\,}
$$

**2) Caso general (con $R_G$ entre drenador y puerta):** KCL en el drenador (salen $g_mv_i$, $v_o/R_D$ y $(v_o-v_i)/R_G$):

$$
\boxed{\,A_v=\frac{v_o}{v_i}=-\frac{g_m-1/R_G}{1/R_D+1/R_G}=-\left(g_m-\frac1{R_G}\right)(R_D\|R_G)\,}
$$

| Dato | Expresión |
|---|---|
| $R_D\|R_G$ (nominal) | $\dfrac{10\ \text{k}\Omega\cdot1\ \text{M}\Omega}{1\,010\ \text{k}\Omega}=9{,}90$ kΩ |
| Impedancia de entrada (efecto Miller de $R_G$) | $R_{in}=\dfrac{R_G}{1-A_v}=\dfrac{R_G}{1+|A_v|}$ (≈ 90 kΩ para $|A_v|=10$) ⇒ **no carga** a $R_{i2}=100\ \Omega$ |
| Divisor de entrada | $\dfrac{v_i}{v_s}=\dfrac{R_{i2}}{R_{i1}+R_{i2}}=\dfrac1{11}$ ⇒ con $v_s=500$ mV: $v_i\approx45{,}5$ mV de amplitud |
| Ganancia total | $\dfrac{v_o}{v_s}=A_v\cdot\dfrac1{11}$ |

**Tabla de referencia** (con $R_G$, $R_D$ nominales; sustituye por tu $g_m$):

| $g_m$ | $A_v$ ($R_G=\infty$) | $A_v$ (general) | Diferencia |
|---|---|---|---|
| 0,5 mA/V | −5,00 | −4,94 | ≈ 1,2 % |
| 1 mA/V | −10,0 | −9,89 | ≈ 1,1 % |
| 2 mA/V | −20,0 | −19,8 | ≈ 1,1 % |

> El efecto de $R_G$ es de **≈ 1 %**: ambas ganancias serán casi iguales. El signo **negativo** indica **inversión de fase (180°)** entre $v_o$ y $v_i$.

---

## 4. Procedimiento experimental

### 4.1 Circuito de polarización (Figura 2)

**Conexiones del circuito [GUION: Figura 2]:**

| Desde | Hasta |
|---|---|
| +15 V | Extremo superior de $R_D$ (10 kΩ) |
| Extremo inferior de $R_D$ | **Drenador** (pin 8) = nodo $V_D$ |
| $R_G$ (1 MΩ) | **Entre el drenador (pin 8) y la puerta (pin 6)** |
| **Fuente** (pin 7) | $R_S$ (100 Ω) |
| Extremo inferior de $R_S$ | **Tierra** |

**Pasos:**

1. **[MEDIR] Antes de montar**, mide con el multímetro el valor **real** de $R_G$, $R_S$ y $R_D$ → **Tabla 1**.
2. Monta el circuito de la Figura 2. Comprueba conexiones y que la fuente esté **apagada** al montar; conecta después +15 V (y tierra común).
3. **[MEDIR]** $V_{DS}$ y $V_{GS}$ (multímetro entre drenador–fuente y puerta–fuente, o cada nodo respecto a tierra y restar) → **Tabla 2**.
4. **[MEDIR]** La caída de tensión en $R_D$ ($V_{RD}$, entre sus dos extremos) → **Tabla 2**.
5. **[CALCULAR]** $I_D=\dfrac{V_{RD}}{R_{D,real}}$.
6. **[GUION]** Toma $V_T$ del transistor de la **Práctica 4** (idealmente, **vuelve a caracterizarlo** como hiciste en esa práctica).
7. **[CALCULAR]** La transconductancia de pequeña señal:

$$
\boxed{\,g_m=\frac{2I_D}{V_{GS}-V_T}\,}
$$

8. ✋ **Muestra al profesor** $V_{DS}$, $V_{GS}$, $V_{RD}$, $I_D$ y $g_m$ antes de continuar.

**Verificaciones [TEÓRICO]:**

| Comprobación | Debe cumplirse | Motivo |
|---|---|---|
| Tensión en $R_G$ | **≈ 0 V** | $I_G=0$ ⇒ $V_G=V_D$ |
| $V_{GS}$ frente a $V_{DS}$ | **$V_{GS}\approx V_{DS}$** | $V_G=V_D$ |
| Región de trabajo | **Saturación** ($V_{DS}\ge V_{GS}-V_T$) | $V_{GD}=0<V_T$ (siempre se cumple si conduce) |
| $I_D$ | $I_D\approx\dfrac{V_S}{R_S}$ (mide $V_S$ respecto a tierra) | Mismo $I_D$ por $R_S$ y $R_D$ |
| Ecuación de malla | $15=I_D(R_D+R_S)+V_{GS}$ | KVL por $R_D$–transistor–$R_S$ |

> Si conoces $V_T$ y $k_n$ (Práctica 4), el valor esperado se obtiene de: $V_{GS}=V_T+\sqrt{2I_D/k_n}$ y $I_D=\dfrac{15-V_{GS}}{R_D+R_S}$ (resolver iterando o con la cuadrática).

### 4.2 Amplificador completo (Figura 3)

**Conexiones nuevas sobre el circuito anterior [GUION: Figura 3]:**

| Elemento | Conexión |
|---|---|
| Generador $v_s$ → $R_{i1}$ (1 kΩ) | Del generador a un **nodo A** |
| $R_{i2}$ (100 Ω) | **Del nodo A a tierra** |
| $C_1$ (10 µF) | **Del nodo A a la puerta** (pin 6, nodo $v_i$) |
| $C_2$ (10 µF) | **En paralelo con $R_S$** (entre la fuente, pin 7, y tierra) |
| Salida $v_o$ | **Drenador** (pin 8, nodo entre $R_D$ y el transistor) |
| Osciloscopio | **CH1 en la puerta ($v_i$)**; **CH2 en el drenador ($v_o$)** |
| Tierras | Generador, sondas y fuente **al mismo nodo de tierra** |

> **[ACLARACIÓN] Polaridad:** si $C_1$ y $C_2$ son **electrolíticos**: $C_1$ con el **+ hacia la puerta** (DC > 0 V) y el − hacia el nodo A; $C_2$ con el **+ hacia la fuente** (DC $=I_DR_S>0$) y el − a tierra. Con polaridad invertida se dañan.

**Pasos:**

1. Monta el circuito de la Figura 3 (ver tabla). Con **$v_s$ = 0 V** (generador apagado o salida a 0).
2. **[GUION]** **Comprueba que la polarización de gran señal se mantiene:** mide de nuevo $V_{DS}$, $V_{GS}$, $V_{RD}$ → **Tabla 3**; deben coincidir con los de 4.1 (los condensadores bloquean la DC).
3. **[GUION]** Configura el generador: **seno, amplitud 500 mV, 10 kHz, sin offset**. **Verifica con el osciloscopio** que la amplitud real en $v_s$ es 500 mV (muchos generadores asumen carga de 50 Ω y muestran un valor distinto).
4. Ajusta el osciloscopio (sugerencia): disparo en CH1; base de tiempos ≈ 20–50 µs/div (2–5 ciclos); CH1 ≈ 10 mV/div (esperas ≈ 45 mV); CH2 ≈ 0,2–0,5 V/div según $|A_v|$; **factor de sonda correcto**; acoplamiento AC para ver mejor la señal.
5. **[MEDIR]** La **amplitud** de CH1 ($v_i$) y de CH2 ($v_o$) (cursores o medida automática "Vpp/2"). Anota también el **desfase** (CH2 en oposición a CH1).
6. **[CALCULAR]** La ganancia medida: $|A_v|_{med}=\dfrac{V_{o,amp}}{V_{i,amp}}$ (signo negativo por la inversión).
7. **[CALCULAR]** Las ganancias teóricas con **tu $g_m$** del paso 4.1 y con los valores reales de $R_D$ y $R_G$: $-g_mR_D$ y $-\left(g_m-\dfrac1{R_G}\right)(R_D\|R_G)$. Compara con la medida (error %).
8. **[GUION]** 📷 **Foto del osciloscopio** con **CH1 y CH2 a la vez** y **las amplitudes de ambos canales visibles** (cursores o medidas en pantalla).
9. ✋ **Muestra al profesor** las amplitudes, la ganancia medida y su comparación con la teórica.

---

## 5. Tablas para registrar datos

**Tabla 1 — Resistencias [MEDIR]**

| | $R_G$ | $R_S$ | $R_D$ |
|---|---|---|---|
| Nominal | 1 MΩ | 100 Ω | 10 kΩ |
| Medida | | | |

**Tabla 2 — Polarización (Figura 2)**

| Magnitud | Valor |
|---|---|
| $V_{DS}$ [MEDIR] | |
| $V_{GS}$ [MEDIR] | |
| $V_{RD}$ [MEDIR] | |
| $I_D=V_{RD}/R_D$ [CALCULAR] | |
| $V_T$ (Práctica 4) | |
| $V_{GS}-V_T$ [CALCULAR] | |
| $g_m=2I_D/(V_{GS}-V_T)$ [CALCULAR] | |

**Tabla 3 — Polarización con el amplificador (Figura 3, $v_s=0$)**

| $V_{DS}$ | $V_{GS}$ | $V_{RD}$ | ¿Coincide con la Tabla 2? |
|---|---|---|---|
| | | | |

**Tabla 4 — Ganancia de pequeña señal**

| Magnitud | Valor |
|---|---|
| Amplitud $v_i$ (CH1) [MEDIR] | |
| Amplitud $v_o$ (CH2) [MEDIR] | |
| $\lvert A_v\rvert$ medida [CALCULAR] | |
| $A_v$ teórica sin $R_G$: $-g_mR_D$ [CALCULAR] | |
| $A_v$ teórica general [CALCULAR] | |
| Error relativo (medida frente a teórica) [CALCULAR] | |

---

## 6. Qué entregar [GUION]

- Los resultados se verifican **en el laboratorio** (✋ validación del profesor en cada paso).
- **Completar la breve plantilla** de la práctica con: resistencias medidas, $V_{DS}$, $V_{GS}$, $V_{RD}$, $I_D$, $V_T$, $g_m$, ganancias teóricas (sin $R_G$ y general), ganancia medida y la **foto del osciloscopio**.
- **Trabajo posterior:** si la práctica se ha hecho completa en el laboratorio y los resultados son satisfactorios, **no es necesario trabajo adicional**. **En caso contrario**, **simular con Spice** los datos experimentales que se piden y completar la plantilla con ellos.

### Si hay que simular (esqueleto, LTspice) [ACLARACIÓN]

Sustituye $V_T$ y $k_n$ por los de la Práctica 4 (con $W=L=1$ µm, `Kp` = $k_n$ en A/V²):

```
VDD vdd 0 15
RD vdd d 10k
RG g d 1Meg
M1 d g s s NM
RS s 0 100
.model NM NMOS(Vto=<VT> Kp=<kn>)
.op
```

Amplificador completo: añade `Vs a 0 SINE(0 0.5 10k)`, `Ri1 a b 1k`, `Ri2 b 0 100`, `C1 b g 10u`, `C2 s 0 10u` y `.tran 0 1m 0 1u`; mide amplitudes de `V(g)` y `V(d)`.

---

## 7. Errores habituales y precauciones

| Error | Cómo evitarlo |
|---|---|
| Usar valores nominales de $R$ | Mide $R_G$, $R_S$, $R_D$ **antes de montar** y úsalos en todos los cálculos |
| Confundir las patillas del CD4007 | **G = 6, S = 7, D = 8** (círculo de la Figura 1); patilla 1 = punto |
| Dejar entradas CMOS al aire | Conecta las puertas de los transistores no usados (ver [ACLARACIÓN] de la sec. 2) |
| Medir $I_D$ de otra forma | Usa $V_{RD}/R_D$ (la corriente por $R_G$ es nula) |
| $V_T$ equivocada | Usa la de la Práctica 4 (o caracterízala de nuevo); cambia mucho $g_m$ |
| Condensadores polarizados al revés | $C_1$: + a la puerta; $C_2$: + a la fuente |
| Tierras separadas | Generador, osciloscopio y fuente al **mismo nodo de tierra** |
| Medir $v_i$ en el generador | $v_i$ está **en la puerta (después de $C_1$)**, no en $v_s$ (≈ $v_s/11$) |
| Escalas del osciloscopio inadecuadas ($v_i$ muy pequeña) | CH1 sensible (≈ 10 mV/div); anota la amplitud de cada canal con su escala |
| Factor de sonda ×1/×10 | Revisarlo en cada canal |
| Foto sin amplitudes | Mostrar las amplitudes de **ambos canales** en pantalla |

---

## 8. Checklist final

- [ ] $R_G$, $R_S$, $R_D$ medidas (Tabla 1)
- [ ] Circuito de la Figura 2 montado; $V_{DS}$, $V_{GS}$, $V_{RD}$ medidas (Tabla 2)
- [ ] $I_D$ calculada; $V_T$ (Práctica 4) anotada; $g_m$ calculada
- [ ] Verificaciones: $V_{R_G}\approx0$, $V_{GS}\approx V_{DS}$, saturación
- [ ] ✋ Datos de polarización validados por el profesor
- [ ] Circuito de la Figura 3 montado; polarización comprobada (Tabla 3)
- [ ] Generador a 500 mV, 10 kHz, sin offset (comprobado con el osciloscopio)
- [ ] Amplitudes de $v_i$ (CH1) y $v_o$ (CH2) medidas; inversión de fase comprobada
- [ ] Ganancia medida frente a teórica (sin $R_G$ y general) (Tabla 4)
- [ ] 📷 Foto de CH1 y CH2 con las amplitudes visibles
- [ ] ✋ Resultados validados por el profesor
- [ ] Plantilla completada (y simulación en Spice solo si los resultados no son satisfactorios)

---

*Fin de la guía de la Práctica 5.*
