---
title: Fem en una espira pequeña que gira dentro de otra
topics: [induccion, magnetostatica]
paper: true
---
# pt
Duas espiras condutoras concêntricas $A$ e $B$, com raios iguais a $a$ e $b$, respectivamente, estão inicialmente contidas em um mesmo plano. Considere $b\gg a$. No instante $t=0$, a espira $A$, com resistência $R$, começa a girar em torno de um de seus diâmetros com frequência angular constante $\omega$, enquanto a espira $B$ permanece em repouso. Se uma corrente elétrica $I_B$ constante circula na espira $B$, qual é a força eletromotriz $\mathcal E$ induzida na espira $A$? Despreze efeitos de auto-indutância.

- [x] $\mathcal E=\dfrac{\mu_0\omega I_B\pi a^2}{2b}\sen(\omega t)$
- [ ] $\mathcal E=\dfrac{\mu_0\omega I_B\pi a^2}{2b}\cos(\omega t)$
- [ ] $\mathcal E=\dfrac{\mu_0\omega I_B\pi b^2}{4a}\sen(\omega t)$
- [ ] $\mathcal E=\dfrac{\mu_0\omega I_B\pi b^2}{4a}\cos(\omega t)$
- [ ] $\mathcal E=\dfrac{\mu_0\omega I_Ba^2}{2\pi b}\sen(\omega t)$

# es
Dos espiras conductoras concéntricas $A$ y $B$, de radios $a$ y $b$ respectivamente, están al inicio en un mismo plano. Considera $b\gg a$. En el instante $t=0$, la espira $A$, de resistencia $R$, empieza a girar alrededor de uno de sus diámetros con frecuencia angular constante $\omega$, mientras la espira $B$ sigue en reposo. Si por la espira $B$ circula una corriente eléctrica constante $I_B$, ¿cuál es la fuerza electromotriz $\mathcal E$ inducida en la espira $A$? Desprecia los efectos de autoinductancia.

# pistas
1. Como $b\gg a$, el campo de la espira grande es casi uniforme sobre la pequeña. Usa su valor en el centro.
2. Al girar cambia el ángulo entre la normal de $A$ y el campo. Escribe el flujo en función de $t$.
3. En $t=0$ las espiras están en el mismo plano. ¿El flujo es máximo o cero en ese instante?

# errores

1. Da la fem máxima en $t=0$. En ese instante las espiras están en el mismo plano, el flujo es máximo y la fem es cero.
2. Intercambia los radios. El campo lo crea la espira grande, con $b$ en el denominador, y el área que gira es la de la pequeña, $\pi a^2$.
3. Intercambia los radios y, además, da la fem máxima en $t=0$, cuando tiene que ser cero.
4. Usa el campo de un cable recto, $\mu_0I_B/2\pi b$, en lugar del de una espira, $\mu_0I_B/2b$. También pierde el $\pi$ del área.

# solución
La espira $B$ crea un campo magnético constante. La espira $A$ gira dentro de él, su flujo $\Phi$ cambia, y la ley de Faraday da la fem: $\mathcal E=-\dd\Phi/\dd t$.

**El campo.** En el centro de $B$, cada tramo $\dd l$ está a la distancia $b$ y es perpendicular a la línea que lo une con el centro. Por la ley de Biot-Savart, los aportes van todos a lo largo del eje y suman

$$B=\frac{\mu_0I_B}{4\pi b^2}\,(2\pi b)=\frac{\mu_0I_B}{2b}$$

**El flujo.** Como $b\gg a$, la espira $A$ ocupa solo una zona pequeña cerca del centro, y ahí tomamos el campo uniforme. En $t=0$ las dos espiras están en el mismo plano y la normal de $A$ es paralela al campo. Después de girar un tiempo $t$, el ángulo entre las dos es $\omega t$:

$$\Phi=B\,\pi a^2\cos(\omega t)=\frac{\mu_0I_B\pi a^2}{2b}\cos(\omega t)$$

**La fem.** Solo el coseno depende del tiempo, y su derivada es $-\omega\sen(\omega t)$. Ese signo se cancela con el de la ley de Faraday:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=\frac{\mu_0\omega I_B\pi a^2}{2b}\sen(\omega t)$$

**Comprobación.** En $t=0$ el flujo es máximo, así que su derivada es cero y la fem también. Con $\omega=0$ no hay fem.

**Error común.** Escribir $\cos(\omega t)$ en la fem. Eso valdría si en $t=0$ las espiras fueran perpendiculares. La resistencia $R$ tampoco aparece: afecta a la corriente, no a la fem.
