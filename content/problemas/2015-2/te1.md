---
title: Ciclo de Carnot con un paramagneto
topics: [ciclos, procesos]
---

# pt

Considere uma máquina de Carnot operando com um paramagneto ideal, cuja equação de estado é dada pela lei de Curie

$$M=D\frac HT,$$

sendo $M$ a magnetização, $H$ o campo magnético, $T$ a temperatura e $D$ uma constante. A variação de energia interna é dada em termos da variação da entropia e da magnetização por $dU=T\,dS+H\,dM$ (o termo $H\,dM$ é análogo ao termo $-P\,dV$ para o gás ideal), e vale também que $dU=C_M\,dT$, com $C_M$ constante.

(a) Determine a relação que vincula os valores iniciais da magnetização e da temperatura $M_i$, $T_i$ aos valores finais $M_f$, $T_f$ em uma transformação adiabática, em termos de $C_M$ e $D$.

(b) Represente o ciclo, composto por duas transformações adiabáticas e duas transformações isotérmicas, em um diagrama $H$-$M$. As isotermas correspondem respectivamente a uma temperatura mais alta, $T_Q$, e outra mais baixa, $T_F$. Indique os quatro estados nos vértices do diagrama como $(M_1,H_1)$ (início do ciclo, no valor mais alto para a magnetização e à temperatura $T_Q$), $(M_2,H_2)$, $(M_3,H_3)$, $(M_4,H_4)$.

(c) Calcule o trabalho total realizado no ciclo, em função de $M_1$, $M_2$, $T_Q$, $T_F$ e da constante $D$.

(d) Obtenha a eficiência do ciclo, dada pela razão entre o trabalho total realizado e o calor absorvido (à temperatura $T_Q$).

# es

Considera una máquina de Carnot que opera con un paramagneto ideal, cuya ecuación de estado es la ley de Curie

$$M=D\frac HT,$$

donde $M$ es la magnetización, $H$ el campo magnético, $T$ la temperatura y $D$ una constante. La variación de la energía interna en términos de las variaciones de la entropía y de la magnetización es $dU=T\,dS+H\,dM$ (el término $H\,dM$ es análogo al término $-P\,dV$ del gas ideal), y también vale $dU=C_M\,dT$, con $C_M$ constante.

(a) Determina la relación que vincula los valores iniciales de la magnetización y de la temperatura $M_i$, $T_i$ con los valores finales $M_f$, $T_f$ en una transformación adiabática, en términos de $C_M$ y $D$.

(b) Representa el ciclo, compuesto por dos transformaciones adiabáticas y dos isotérmicas, en un diagrama $H$-$M$. Las isotermas corresponden a una temperatura más alta, $T_Q$, y a otra más baja, $T_F$. Indica los cuatro estados en los vértices del diagrama como $(M_1,H_1)$ (inicio del ciclo, en el valor más alto de la magnetización y a la temperatura $T_Q$), $(M_2,H_2)$, $(M_3,H_3)$, $(M_4,H_4)$.

(c) Calcula el trabajo total realizado en el ciclo, en función de $M_1$, $M_2$, $T_Q$, $T_F$ y de la constante $D$.

(d) Obtén la eficiencia del ciclo, dada por la razón entre el trabajo total realizado y el calor absorbido (a la temperatura $T_Q$).

# pistas

(a) En una adiabática $dS=0$, así que $C_M\,dT=H\,dM$. Sustituye $H=MT/D$ y separa las variables.

(b) Con la ley de Curie, una isoterma es una recta por el origen. ¿Qué recta es más empinada, la de $T_Q$ o la de $T_F$?

(c) En un ciclo $\Delta U=0$, y el trabajo es el calor neto. En una isoterma $dU=0$, así que $dQ=-H\,dM$. La relación de (a) une $M_3$ y $M_4$ con $M_1$ y $M_2$.

(d) Divide $W$ entre el calor de la isoterma $T_Q$.

# resultados

(a) $\ln\dfrac{T_f}{T_i}=\dfrac{M_f^2-M_i^2}{2DC_M}$

(b) Tu esquema debe mostrar:

- dos rectas que pasan por el origen, la de $T_Q$ más empinada que la de $T_F$
- el estado 1 en la recta $T_Q$, con la mayor magnetización, y el 2 más abajo en la misma recta
- los estados 3 y 4 en la recta $T_F$, con $M_3<M_2$ y $M_4<M_1$
- dos adiabáticas, de 2 a 3 y de 4 a 1, más empinadas que las rectas

(c) $W=\dfrac{(T_Q-T_F)(M_1^2-M_2^2)}{2D}$

(d) $\eta=1-\dfrac{T_F}{T_Q}$

# solución

(a) En una adiabática $dS=0$, y las dos expresiones de $dU$ dan:

$$C_M\,dT=H\,dM=\frac{MT}D\,dM$$

Se separan las variables y se integra:

$$C_M\int_{T_i}^{T_f}\frac{dT}T=\frac1D\int_{M_i}^{M_f}M\,dM$$

$$\ln\frac{T_f}{T_i}=\frac{M_f^2-M_i^2}{2DC_M}$$

(b) **Isotermas.** Con $T$ fija, $H=(T/D)M$: una recta por el origen, más empinada cuanto mayor es $T$.

**Adiabáticas.** Cuando $M$ baja, $T$ también baja. Entonces $H=MT/D$ baja más rápido que en una isoterma, y la curva es más empinada que la recta.

**Recorrido.** El ciclo empieza en 1, a $T_Q$ y con la magnetización más alta:

- de 1 a 2, isoterma $T_Q$: $M$ baja y entra calor
- de 2 a 3, adiabática: $M$ baja y el material se enfría hasta $T_F$
- de 3 a 4, isoterma $T_F$: $M$ sube y sale calor
- de 4 a 1, adiabática: $M$ sube y el material se calienta hasta $T_Q$

![Ciclo de Carnot en el plano H-M: rectas T_Q y T_F por el origen, unidas por dos adiabáticas; el estado 1 está arriba a la derecha y el recorrido 1, 2, 3, 4 es antihorario](te1-ciclo.svg)

(c) **Calor en las isotermas.** Con $dU=0$, $dQ=T\,dS=-H\,dM$:

$$Q_Q=-\frac{T_Q}D\int_{M_1}^{M_2}M\,dM=\frac{T_Q}{2D}(M_1^2-M_2^2)$$

$$Q_F=-\frac{T_F}D\int_{M_3}^{M_4}M\,dM=-\frac{T_F}{2D}(M_4^2-M_3^2)$$

Como $M_1>M_2$, $Q_Q$ es positivo: el material lo absorbe.

**Relación entre los vértices.** La relación de (a), en las dos adiabáticas:

$$\ln\frac{T_Q}{T_F}=\frac{M_2^2-M_3^2}{2DC_M}=\frac{M_1^2-M_4^2}{2DC_M}$$

$$M_4^2-M_3^2=M_1^2-M_2^2$$

**Trabajo.** En el ciclo $\Delta U=0$ y las adiabáticas no intercambian calor, así que $W=Q_Q+Q_F$:

$$W=\frac{(T_Q-T_F)(M_1^2-M_2^2)}{2D}$$

(d) El calor absorbido es $Q_Q$:

$$\eta=\frac W{Q_Q}=\frac{T_Q-T_F}{T_Q}=1-\frac{T_F}{T_Q}$$

Es la eficiencia de Carnot, que no depende del material.
