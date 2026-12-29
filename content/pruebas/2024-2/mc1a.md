---
title: Tres cuerpos que giran en un triángulo equilátero
topics: [gravitacion]
paper: true
---
# pt
Uma configuração central é aquela em que a atração gravitacional mútua de vários corpos resulta numa força total sobre cada um deles que aponta para o centro de massa do sistema. A configuração central ilustrada na figura, descrita por Lagrange, permite que três corpos de massas iguais a $M$ girem com velocidade angular $\omega$ em órbita circular de raio $R$ em torno do centro do triângulo equilátero de lado $a=\sqrt3R$. Qual deve ser a velocidade de revolução $\omega$ desses corpos para que eles permaneçam em órbita circular em torno do centro do triângulo?

![Três corpos de massa M nos vértices de um triângulo equilátero de lado a. Os três giram com velocidade angular ω sobre uma circunferência de raio R com centro no centro do triângulo.](mc1a-triangulo.svg)

- [x] $\omega=\sqrt{\dfrac{3GM}{a^3}}$
- [ ] $\omega=\sqrt{\dfrac{3GM}{2a^3}}$
- [ ] $\omega=\sqrt{\dfrac{\sqrt3GM}{a^3}}$
- [ ] $\omega=\sqrt{\dfrac{2GM}{3a^3}}$
- [ ] $\omega=\sqrt{\dfrac{GM}{3a^3}}$

# es
Una configuración central es aquella en que la atracción gravitatoria mutua de varios cuerpos da una fuerza total sobre cada uno que apunta al centro de masa del sistema. La configuración central de la figura, descrita por Lagrange, permite que tres cuerpos de masas iguales a $M$ giren con velocidad angular $\omega$ en una órbita circular de radio $R$ alrededor del centro del triángulo equilátero de lado $a=\sqrt3R$. ¿Cuál debe ser la velocidad de revolución $\omega$ de estos cuerpos para que sigan en órbita circular alrededor del centro del triángulo?

![Tres cuerpos de masa M en los vértices de un triángulo equilátero de lado a. Los tres giran con velocidad angular ω sobre una circunferencia de radio R con centro en el centro del triángulo.](mc1a-triangulo.svg)

# pistas
1. Escribe la fuerza total que recibe uno de los cuerpos por la atracción de los otros dos.
2. Dos lados del triángulo forman $60^\circ$, y la línea que va al centro parte ese ángulo en dos.
3. La fuerza total es la fuerza centrípeta $M\omega^2R$. El radio de la órbita es $R$, no $a$.

# errores

1. Cuenta la atracción de un solo cuerpo. Sobre cada masa actúan dos, y sus componentes hacia el centro se suman.
2. Usa el lado $a$ como radio de la órbita. El radio es $R=a/\sqrt3$.
3. Da un $\omega^2$ menor que el que produciría la atracción de un solo cuerpo, $\frac{3GM}{2a^3}$. Con dos cuerpos tiene que ser mayor.
4. Tiene el 3 en el denominador. Así $\omega^2$ sale nueve veces menor que el necesario.

# solución
Se calcula la fuerza total sobre uno de los cuerpos y se iguala a la que hace falta para girar en un círculo de radio $R$. Por simetría, los otros dos cumplen lo mismo.

**Fuerza de cada vecino.** Los tres cuerpos están a una distancia $a$ entre sí. Cada vecino atrae con

$$F_1=\frac{GM^2}{a^2}$$

**Suma.** El ángulo del triángulo equilátero en cada vértice es $60^\circ$, y la línea al centro lo divide en dos. Cada fuerza forma $30^\circ$ con esa línea. Las componentes perpendiculares a la línea se cancelan, y las otras se suman. Con $\cos30^\circ=\sqrt3/2$,

$$F=2\,\frac{GM^2}{a^2}\cos30^\circ=\frac{\sqrt3\,GM^2}{a^2}$$

**Órbita circular.** Esta fuerza apunta al centro y da la aceleración centrípeta $\omega^2R$. Del enunciado, $R=a/\sqrt3$:

$$\frac{\sqrt3\,GM^2}{a^2}=M\omega^2\frac{a}{\sqrt3}$$

Se multiplica por $\sqrt3/(Ma)$, con $\sqrt3\cdot\sqrt3=3$:

$$\omega^2=\frac{3GM}{a^3}$$

$$\omega=\sqrt{\frac{3GM}{a^3}}$$

**Comprobación.** Es la forma de la tercera ley de Kepler, $\omega^2=GM_{\text{total}}/a^3$, con $M_{\text{total}}=3M$. En dos cuerpos separados una distancia $a$ pasa lo mismo con $M_{\text{total}}=2M$.

**Error común.** Si usas $a$ como radio de la órbita, la fuerza centrípeta queda $M\omega^2a$ y obtienes $\omega^2=\sqrt3GM/a^3$.
