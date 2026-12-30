---
title: Ciclo con isobara, isocora y adiabática
topics: [ciclos]
paper: true
---
# pt
Um possível ciclo termodinâmico usado por uma máquina térmica, que emprega como substância de trabalho 22,4 moles de um gás ideal, pode ser descrito como:

(I) de um estado inicial $(p_1,V_1)$ o gás é resfriado a pressão constante até $(p_1,V_2)$;

(II) o gás é então aquecido a volume constante até $(p_2,V_2)$;

(III) finalmente, o gás se expande adiabaticamente de volta para $(p_1,V_1)$.

Considerando que as capacidades térmicas a pressão e volume constantes do gás, $C_p$ e $C_V$, respectivamente, não variam ao longo do ciclo e sendo $\gamma=C_p/C_V$, qual é a eficiência térmica desta máquina?

- [x] $1-\gamma\dfrac{V_1/V_2-1}{p_2/p_1-1}$
- [ ] $1-\gamma\dfrac{1-V_2/V_1}{p_2/p_1-1}$
- [ ] $1-\gamma\dfrac{V_1/V_2-1}{1-p_1/p_2}$
- [ ] $1-\gamma\dfrac{V_2/V_1-1}{p_1/p_2-1}$
- [ ] $\gamma\dfrac{1-V_2/V_1}{p_2/p_1-1}$

# es
Un posible ciclo termodinámico de una máquina térmica, que usa como sustancia de trabajo 22,4 moles de un gas ideal, se describe así:

(I) desde un estado inicial $(p_1,V_1)$, el gas se enfría a presión constante hasta $(p_1,V_2)$;

(II) luego el gas se calienta a volumen constante hasta $(p_2,V_2)$;

(III) por último, el gas se expande adiabáticamente de vuelta a $(p_1,V_1)$.

Las capacidades térmicas del gas a presión y a volumen constantes, $C_p$ y $C_V$ respectivamente, no varían a lo largo del ciclo, y $\gamma=C_p/C_V$. ¿Cuál es la eficiencia térmica de esta máquina?

# pistas
1. La eficiencia es $\eta=1-Q_f/Q_c$, con $Q_c$ el calor absorbido y $Q_f$ el módulo del calor cedido.
2. En la adiabática no hay calor. Identifica en cuál de los otros dos procesos entra y en cuál sale.
3. Escribe cada calor con $C_V$ o $C_p$ y una diferencia de temperaturas. Luego usa $T=pV/(nR)$.

# errores

1. Divide $V_1-V_2$ entre $V_1$. El calentamiento ocurre con volumen $V_2$, y es $V_2$ el que queda en el denominador.
2. Divide $p_2-p_1$ entre $p_2$. El enfriamiento ocurre a presión $p_1$, y es $p_1$ la que divide.
3. Divide entre $V_1$ y $p_2$. Los calores llevan los otros dos: el enfriamiento es a $p_1$ y el calentamiento a $V_2$.
4. Falta restar de $1$: la razón entre los calores es lo que se pierde, no la eficiencia. Además, divide entre $V_1$ en lugar de $V_2$.

# solución
**Dónde hay calor.** El proceso III es adiabático y no intercambia calor. En la isobara (I) el gas se enfría y cede calor. En la isocora (II) se calienta y lo absorbe.

**Las temperaturas.** Por la ecuación del gas ideal, $T=\dfrac{pV}{nR}$. Se toman $C_p$ y $C_V$ como capacidades de todo el gas.

En (I), a presión $p_1$, el volumen pasa de $V_1$ a $V_2$. El módulo del calor cedido es

$$Q_f=C_p(T_1-T_2)=\frac{C_p\,p_1(V_1-V_2)}{nR}$$

En (II), a volumen $V_2$, la presión pasa de $p_1$ a $p_2$:

$$Q_c=C_V(T_3-T_2)=\frac{C_V\,V_2(p_2-p_1)}{nR}$$

**La eficiencia.** En un ciclo la energía interna no cambia, y el trabajo es $Q_c-Q_f$. Entonces

$$\eta=\frac{Q_c-Q_f}{Q_c}=1-\frac{Q_f}{Q_c}$$

Al dividir se cancela $nR$, y $C_p/C_V=\gamma$:

$$\eta=1-\gamma\,\frac{p_1(V_1-V_2)}{V_2(p_2-p_1)}$$

Se divide arriba y abajo entre $p_1V_2$:

$$\eta=1-\gamma\,\frac{V_1/V_2-1}{p_2/p_1-1}$$

El número de moles se cancela, y el dato 22,4 no hace falta.

**Comprobación.** En un ciclo muy pequeño, $V_1/V_2=1+\delta$ con $\delta\ll1$. La adiabática da $p_2/p_1=(1+\delta)^\gamma\approx1+\gamma\delta$. Entonces $\eta\approx1-\gamma\dfrac\delta{\gamma\delta}=0$. Es lo correcto: las temperaturas casi no cambian, y la eficiencia tiende a cero.

**Error común.** Dividir entre $V_1$ en lugar de $V_2$. El volumen de la isocora es $V_2$, el menor.
