---
title: Inductancia mutua de dos espiras a distancia 3b
topics: [induccion, magnetostatica]
paper: true
---
# pt
![Duas espiras circulares paralelas com o mesmo eixo vertical. A de cima tem raio a. A de baixo tem raio b e leva uma corrente i. A distância entre elas é D.](em4a-espiras.svg)

Duas espiras de fio com um eixo comum e paralelas, de raios $a$ e $b$, são separadas por uma distância $D$ (ver Figura). Encontre a indução mútua $M$ entre as duas espiras no caso em que $a\ll b$ e $D=3b$.

- [x] $M=\dfrac{\pi\mu_0a^2b^2}{2(10^{3/2}b^3)}$
- [ ] $M=\dfrac{\pi\mu_0a^2b^2}{8^{3/2}a^3}$
- [ ] $M=\dfrac{\mu_0ab^3}{2\pi(10^{3/2}b^3)}$
- [ ] $M=\dfrac{\pi\mu_0ab^3}{8^{3/2}a^3}$
- [ ] $M=\dfrac{\mu_0a^3b}{\pi(10^{3/2}b^3)}$

# es
![Dos espiras circulares paralelas con el mismo eje vertical. La de arriba tiene radio a. La de abajo tiene radio b y lleva una corriente i. La distancia entre ellas es D.](em4a-espiras.svg)

Dos espiras de alambre paralelas y con un eje común, de radios $a$ y $b$, están separadas por una distancia $D$ (ver la figura). Halla la inductancia mutua $M$ entre las dos espiras en el caso en que $a\ll b$ y $D=3b$.

# pistas
1. $M$ es el flujo que atraviesa una espira por unidad de corriente en la otra. Elige la espira que haga fácil el cálculo.
2. Como $a\ll b$, el campo de la espira grande casi no cambia sobre la pequeña. Basta su valor en el eje.
3. El campo en el eje de una espira de radio $b$, a una distancia $D$ de su centro, sale de la ley de Biot-Savart. Cada trozo de alambre está a una distancia $\sqrt{b^2+D^2}$ del punto.

# errores

1. Con $a^3$ en el denominador crece cuando la espira pequeña se achica. Una espira más pequeña debe recibir menos flujo.
2. Es proporcional a $a$. El flujo es el campo por el área $\pi a^2$, así que debe ir con $a^2$.
3. Con $a^3$ en el denominador crece cuando la espira pequeña se achica. Una espira más pequeña debe recibir menos flujo.
4. Es proporcional a $a^3$. El flujo es el campo por el área $\pi a^2$, así que debe ir con $a^2$.

# solución
La inductancia mutua es el flujo que atraviesa una espira dividido entre la corriente de la otra, y vale lo mismo cualquiera sea la que lleva la corriente. Conviene poner la corriente $i$ en la espira grande, de radio $b$: como $a\ll b$, su campo casi no cambia sobre la espira pequeña y basta conocerlo en el eje.

**Campo en el eje de la espira grande.** Cada trozo de alambre $\dd\ell$ está a la misma distancia $s=\sqrt{b^2+D^2}$ del centro de la espira pequeña, y es perpendicular a la línea que los une. La ley de Biot-Savart da

$$\dd B=\frac{\mu_0}{4\pi}\,\frac{i\,\dd\ell}{s^2}$$

Al sumar todos los trozos, las componentes perpendiculares al eje se cancelan. La componente a lo largo del eje es $\dd B$ por $b/s$, y los trozos suman la longitud $2\pi b$:

$$B=\frac{\mu_0i}{4\pi s^2}\cdot\frac bs\cdot2\pi b=\frac{\mu_0ib^2}{2s^3}$$

$$B=\frac{\mu_0ib^2}{2(b^2+D^2)^{3/2}}$$

**La distancia pedida.** Con $D=3b$,

$$b^2+D^2=b^2+9b^2=10b^2$$

y $(10b^2)^{3/2}=10^{3/2}b^3$, de modo que

$$B=\frac{\mu_0ib^2}{2(10^{3/2}b^3)}$$

**Flujo e inductancia mutua.** La espira pequeña es perpendicular al eje y tiene área $\pi a^2$. El flujo es $\Phi=B\,\pi a^2$, y la corriente $i$ se cancela al dividir:

$$M=\frac{\Phi}{i}=\frac{B\,\pi a^2}{i}=\frac{\pi\mu_0a^2b^2}{2(10^{3/2}b^3)}$$

**Comprobación.** $M$ debe tener unidades de $\mu_0$ por una longitud, y aquí queda $\mu_0a^2/b$. Además, el flujo debe ser proporcional al área $\pi a^2$ de la espira pequeña.

**Error común.** Usar $D^3$ en lugar de $(b^2+D^2)^{3/2}$. Eso solo vale cuando $D\gg b$, donde la espira grande actúa como un dipolo.
