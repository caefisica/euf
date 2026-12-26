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

# solución
El campo de la espira $B$ en su centro es

$$B=\frac{\mu_0I_B}{2b}$$

Como $b\gg a$, lo tomamos uniforme sobre toda la espira $A$. La normal de $A$ forma un ángulo $\omega t$ con el campo, porque en $t=0$ las dos espiras están en el mismo plano:

$$\Phi=B\,\pi a^2\cos(\omega t)=\frac{\mu_0I_B\pi a^2}{2b}\cos(\omega t)$$

La ley de Faraday da

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=\frac{\mu_0\omega I_B\pi a^2}{2b}\sen(\omega t)$$

**Comprobación.** En $t=0$ el flujo es máximo, así que su derivada es cero y la fem también. Con $\omega=0$ no hay fem.

**Error común.** Escribir $\cos(\omega t)$ en la fem. Eso valdría si en $t=0$ las espiras fueran perpendiculares. La resistencia $R$ tampoco aparece: afecta a la corriente, no a la fem.
