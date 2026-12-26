---
title: Corriente en una espira pequeña que gira dentro de otra
topics: [induccion, magnetostatica]
paper: true
---
# pt
Duas espiras condutoras concêntricas $A$ e $B$, com raios iguais a $a$ e $b$, respectivamente, estão inicialmente contidas em um mesmo plano. Considere $b\gg a$. No instante $t=0$, a espira $A$, com resistência $R$, começa a girar em torno de um de seus diâmetros com frequência angular constante $\omega$, enquanto a espira $B$ permanece em repouso. Se uma corrente elétrica $I_B$ constante circula na espira $B$, qual é a corrente elétrica $I_A$ induzida na espira $A$? Despreze efeitos de auto-indutância.

- [x] $I_A=\dfrac{\mu_0\omega I_B\pi a^2}{2Rb}\sen(\omega t)$
- [ ] $I_A=\dfrac{\mu_0\omega I_B\pi a^2}{2Rb}\cos(\omega t)$
- [ ] $I_A=\dfrac{\mu_0\omega I_B\pi b^2}{4Ra}\sen(\omega t)$
- [ ] $I_A=\dfrac{\mu_0\omega I_B\pi b^2}{4Ra}\cos(\omega t)$
- [ ] $I_A=\dfrac{\mu_0\omega I_Ba^2}{2\pi Rb}\sen(\omega t)$

# es
Dos espiras conductoras concéntricas $A$ y $B$, de radios $a$ y $b$ respectivamente, están al inicio en un mismo plano. Considera $b\gg a$. En el instante $t=0$, la espira $A$, de resistencia $R$, empieza a girar alrededor de uno de sus diámetros con frecuencia angular constante $\omega$, mientras la espira $B$ sigue en reposo. Si por la espira $B$ circula una corriente eléctrica constante $I_B$, ¿cuál es la corriente eléctrica $I_A$ inducida en la espira $A$? Desprecia los efectos de autoinductancia.

# pistas
1. Como $b\gg a$, el campo de la espira grande es casi uniforme sobre la pequeña. Usa su valor en el centro.
2. Al girar cambia el ángulo entre la normal de $A$ y el campo. En $t=0$ ese ángulo es cero.
3. Halla primero la fem con la ley de Faraday. La corriente sale de la ley de Ohm.

# solución
El campo de la espira $B$ en su centro es

$$B=\frac{\mu_0I_B}{2b}$$

Como $b\gg a$, lo tomamos uniforme sobre toda la espira $A$. La normal de $A$ forma un ángulo $\omega t$ con el campo, porque en $t=0$ las dos espiras están en el mismo plano:

$$\Phi=B\,\pi a^2\cos(\omega t)=\frac{\mu_0I_B\pi a^2}{2b}\cos(\omega t)$$

La ley de Faraday da la fem y la ley de Ohm da la corriente:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=\frac{\mu_0\omega I_B\pi a^2}{2b}\sen(\omega t)$$

$$I_A=\frac{\mathcal E}{R}=\frac{\mu_0\omega I_B\pi a^2}{2Rb}\sen(\omega t)$$

**Comprobación.** En $t=0$ el flujo es máximo, así que su derivada es cero y no hay corriente. Si $R$ crece, la corriente disminuye.

**Error común.** Intercambiar $a$ y $b$. El campo lo crea la espira grande, así que $b$ va en el denominador. El área es la de la espira pequeña, así que $a^2$ va en el numerador.
