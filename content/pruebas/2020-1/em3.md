---
title: Espira dentro de un solenoide con corriente alterna
topics: [induccion]
paper: false
---
# pt
Um solenoide longo de $n$ voltas por unidade de comprimento conduz uma corrente $i=i_0\cos(\omega t)$. No seu interior introduzimos uma espira circular de área $A$, cujo eixo está na mesma direção do eixo do solenoide. Qual a fem $\mathcal E$ induzida na espira?

- [x] $\mathcal E=A\omega\mu_0i_0n\sen(\omega t)$.
- [ ] $\mathcal E=A\omega\mu_0i_0n\cos(\omega t)$.
- [ ] $\mathcal E=A\omega\mu_0i_0n^2\sen(\omega t)$.
- [ ] $\mathcal E=A\omega\mu_0i_0n^2\cos(\omega t)$.
- [ ] $\mathcal E=A\omega\mu_0i_0n\cos^2(\omega t)$.

# es
Un solenoide largo de $n$ vueltas por unidad de longitud conduce una corriente $i=i_0\cos(\omega t)$. En su interior ponemos una espira circular de área $A$, cuyo eje tiene la misma dirección que el eje del solenoide. ¿Cuál es la fem $\mathcal E$ inducida en la espira?

# pistas
1. La fem es $\mathcal E=-\dfrac{\dd\Phi}{\dd t}$. Necesitas el flujo a través de la espira.
2. El campo dentro de un solenoide largo es uniforme y paralelo al eje. ¿Cuántas veces aparece $n$ en él?
3. La espira es una sola vuelta, así que el flujo es el campo por $A$.

# errores

1. Olvida que la derivada del coseno es un seno. La fem es cero cuando la corriente está en su máximo, porque ahí el flujo no cambia.
2. El $n^2$ aparece en la autoinductancia del solenoide. Aquí el flujo atraviesa una sola espira, y el campo lleva un solo $n$.
3. Tiene dos errores: el $n^2$, que es de la autoinductancia del solenoide, y el coseno, que al derivar pasa a seno.
4. $\cos^2$ no sale de derivar un coseno. Además, la fem nunca cambiaría de signo, y con corriente alterna tiene que hacerlo.

# solución
**Paso 1: el campo del solenoide.** Dentro de un solenoide largo, con $n$ vueltas por unidad de longitud, el campo es uniforme y paralelo al eje:

$$B=\mu_0ni=\mu_0ni_0\cos(\omega t)$$

**Paso 2: el flujo por la espira.** El eje de la espira tiene la dirección del eje del solenoide, así que el campo es perpendicular a su plano. La espira es una sola vuelta de área $A$:

$$\Phi=BA=\mu_0nAi_0\cos(\omega t)$$

**Paso 3: la ley de Faraday.** La fem es menos la derivada del flujo. Solo $\cos(\omega t)$ depende del tiempo, y su derivada es $-\omega\sen(\omega t)$:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=-\mu_0nAi_0\left[-\omega\sen(\omega t)\right]$$

$$\mathcal E=A\omega\mu_0i_0n\sen(\omega t)$$

**Comprobación.** En $t=0$ la corriente está en su máximo y por un instante no cambia. La fem debe ser cero, y el seno lo es. Un cuarto de ciclo después la corriente pasa por cero, que es cuando cambia más rápido, y ahí la fem es máxima.

**Error común.** Escribir $n^2$. Ese cuadrado aparece en la autoinductancia del solenoide, donde el campo, proporcional a $n$, atraviesa además todas las vueltas del propio solenoide. Aquí la espira tiene una sola.
