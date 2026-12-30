---
title: Oscilador amortiguado y forzado
topics: [oscilaciones]
paper: true
---
# en
A particle of mass $m$ moves in one dimension under the action of the forces $F_1=-kx$, $F_2=-bv$ and $F_3=a\cos(\omega t)$, where $v$ is the particle's velocity. In the analysis of the statements below, assume that $a$, $b$, $k$, and $\omega$ are all positive (non-zero) constants, unless otherwise specified.

Analyze the three statements below about this system and choose the correct alternative.

I. The particle's equation of motion is given by $\ddot x+2\beta\dot x+\omega_0^2x=A\cos\omega t$, where $\beta=b/(2m)$, $\omega_0=\sqrt{k/m}$, $A=a/m$.

II. For $a=0$ and $b^2=3km$, the particle's motion is underdamped.

III. For $a\neq0$ and an instant of time $t\gg m/b$, the general solution of the particle's equation of motion is given by $x(t)\approx D(a,b,k,m,\omega)\cos(\omega t-\delta)$, where $\delta$ is a constant and $D(a,b,k,m,\omega)$ is a function of $a$, $b$, $k$, $m$, and $\omega$ only.

- [x] All statements I, II, and III are correct.
- [ ] Only the statement I is correct.
- [ ] Only the statement II is correct.
- [ ] Only statements I and III are correct.
- [ ] Only statements I and II are correct.

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de las fuerzas $F_1=-kx$, $F_2=-bv$ y $F_3=a\cos(\omega t)$, donde $v$ es la velocidad de la partícula. En las afirmaciones, supón que $a$, $b$, $k$ y $\omega$ son constantes positivas, distintas de cero, salvo que se indique otra cosa.

Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. La ecuación de movimiento de la partícula es $\ddot x+2\beta\dot x+\omega_0^2x=A\cos\omega t$, donde $\beta=b/(2m)$, $\omega_0=\sqrt{k/m}$, $A=a/m$.

II. Si $a=0$ y $b^2=3km$, el movimiento de la partícula es subamortiguado.

III. Si $a\neq0$ y $t\gg m/b$, la solución general de la ecuación de movimiento es $x(t)\approx D(a,b,k,m,\omega)\cos(\omega t-\delta)$, donde $\delta$ es una constante y $D(a,b,k,m,\omega)$ es una función solo de $a$, $b$, $k$, $m$ y $\omega$.

- [x] Las afirmaciones I, II y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Solo las afirmaciones I y II son correctas.

# pistas
1. Divide la segunda ley entre $m$ y compara término a término con la I.
2. El movimiento es subamortiguado si $\beta<\omega_0$. Escribe esa condición con $b$, $k$ y $m$.
3. ¿Qué parte de la solución general depende de las condiciones iniciales? ¿Qué le pasa con el tiempo?

# errores
1. La I es correcta, pero no es la única. Revisa la condición $b^2<4km$ y lo que queda cuando se apaga el transitorio.
2. La II es correcta, pero la I también: es la segunda ley dividida entre $m$.
3. Descarta la II, pero $b^2=3km$ es menor que $4km$, el valor del amortiguamiento crítico.
4. Descarta la III, pero el transitorio decae como $e^{-bt/2m}$ y solo queda la oscilación forzada.

# solución
Escribimos la segunda ley y revisamos cada afirmación con la solución general del oscilador.

**Afirmación I.** La suma de las tres fuerzas da

$$m\ddot x=-kx-b\dot x+a\cos\omega t$$

Al dividir entre $m$ y pasar los términos queda la ecuación de la I, con $2\beta=b/m$, $\omega_0^2=k/m$ y $A=a/m$. Es **correcta**.

**Afirmación II.** Sin fuerza externa, el movimiento es subamortiguado si $\beta<\omega_0$:

$$\frac{b^2}{4m^2}<\frac km\quad\Leftrightarrow\quad b^2<4km$$

Con $b^2=3km$ se cumple. Es **correcta**.

**Afirmación III.** La solución general es la suma de un transitorio, que depende de las condiciones iniciales, y la oscilación forzada. En el caso subamortiguado, el transitorio decae como $e^{-\beta t}=e^{-bt/2m}$. Con $t\gg m/b$ desaparece y queda

$$x(t)\approx D\cos(\omega t-\delta)$$

$$D=\frac{a/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\beta^2\omega^2}}$$

$D$ no depende de las condiciones iniciales. Es **correcta**.

Las tres afirmaciones son correctas.

**Un detalle.** Si el amortiguamiento es muy fuerte, $b^2\gg4km$, una parte del transitorio decae más despacio, en un tiempo cercano a $b/k$. En ese caso hay que esperar más que $m/b$ para que la III valga. El examen no lo tuvo en cuenta.
