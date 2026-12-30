---
title: Trabajo máximo entre dos cuerpos finitos
topics: [entropia, ciclos]
---

# pt

Dois corpos idênticos de capacidade térmica constante $C_P$ (finita) estão nas temperaturas $T_1$ e $T_2$, respectivamente, sendo $T_2>T_1$. Considere que nos processos descritos abaixo os corpos permanecem a pressão constante e não sofrem mudança de fase.

(a) Se os corpos forem colocados em contato, mas isolados termicamente do resto do universo, determine a temperatura de equilíbrio.

(b) Determine a variação de entropia do sistema no processo descrito no item (a).

(c) Considere agora que os corpos funcionem como fontes quente e fria para uma pequena máquina térmica, a qual irá funcionar até que os dois corpos atinjam o equilíbrio térmico.

Supondo que esse processo seja reversível, determine a temperatura final de equilíbrio neste caso.

(d) Calcule a quantidade de trabalho produzida pela máquina térmica no processo descrito no item (c).

# es

Dos cuerpos idénticos de capacidad térmica constante $C_P$ (finita) están a las temperaturas $T_1$ y $T_2$, respectivamente, con $T_2>T_1$. Considera que en los procesos descritos los cuerpos permanecen a presión constante y no sufren cambio de fase.

(a) Si los cuerpos se ponen en contacto, pero aislados térmicamente del resto del universo, determina la temperatura de equilibrio.

(b) Determina la variación de entropía del sistema en el proceso descrito en (a).

(c) Considera ahora que los cuerpos funcionan como fuentes caliente y fría para una pequeña máquina térmica, que funcionará hasta que los dos cuerpos alcancen el equilibrio térmico.

Si ese proceso es reversible, determina la temperatura final de equilibrio en este caso.

(d) Calcula la cantidad de trabajo producida por la máquina térmica en el proceso descrito en (c).

# pistas

(a) El calor que cede uno lo recibe el otro.

(b) La entropía es función de estado. Para cada cuerpo, integra $dS=C_P\,dT/T$.

(c) La máquina trabaja en ciclos y su entropía no cambia. ¿Cuánto debe valer la variación total?

(d) El trabajo es el calor que cede el cuerpo caliente menos el que recibe el frío.

# resultados

(a) $T_f=\dfrac{T_1+T_2}2$

(b) $\Delta S=C_P\ln\dfrac{(T_1+T_2)^2}{4T_1T_2}$, siempre positiva

(c) $T_f'=\sqrt{T_1T_2}$

(d) $W=C_P\big(T_1+T_2-2\sqrt{T_1T_2}\big)$

# solución

(a) **Conservación de la energía.** A presión constante, el calor es $C_P\,\Delta T$:

$$C_P(T_f-T_1)+C_P(T_f-T_2)=0$$

$$T_f=\frac{T_1+T_2}2$$

(b) **Entropía de cada cuerpo.** Se calcula por un camino reversible entre los mismos estados:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{C_P\,dT}T=C_P\ln\frac{T_f}{T_i}$$

**Suma.**

$$\Delta S=C_P\ln\frac{T_f}{T_1}+C_P\ln\frac{T_f}{T_2}=C_P\ln\frac{T_f^2}{T_1T_2}$$

$$\Delta S=C_P\ln\frac{(T_1+T_2)^2}{4T_1T_2}$$

**Signo.** $(T_1+T_2)^2-4T_1T_2=(T_2-T_1)^2>0$, así que $\Delta S>0$: el proceso es irreversible.

(c) **Proceso reversible.** La entropía total no cambia. La máquina termina cada ciclo en el mismo estado, así que solo cuentan los cuerpos:

$$C_P\ln\frac{T_f'^{\,2}}{T_1T_2}=0\;\Rightarrow\;T_f'=\sqrt{T_1T_2}$$

(d) **Calores.** El cuerpo caliente cede $Q_2$ y el frío recibe $Q_1$:

$$Q_2=C_P(T_2-T_f'),\qquad Q_1=C_P(T_f'-T_1)$$

**Trabajo.**

$$W=Q_2-Q_1=C_P(T_1+T_2-2T_f')$$

$$W=C_P\big(T_1+T_2-2\sqrt{T_1T_2}\big)\allowbreak=C_P\big(\sqrt{T_2}-\sqrt{T_1}\big)^2$$

Es el máximo trabajo posible. La temperatura final es menor que en (a) porque parte de la energía salió como trabajo.
