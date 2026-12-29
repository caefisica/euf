---
title: Tres polarizadores con luz circular
topics: [ondas]
paper: true
---
# pt
Um feixe de luz circularmente polarizada incide normalmente e consecutivamente sobre três polarizadores ideais todos paralelos entre si como ilustrado abaixo. O ângulo entre os eixos de polarização do primeiro e do segundo polarizador é $\alpha$, e entre o primeiro e o terceiro é $0\le\theta\le\frac\pi2$. Com relação à intensidade da luz que atravessa o último polarizador, pode-se dizer que

![Um feixe horizontal atravessa três polarizadores. O eixo do primeiro está marcado como referência e aparece tracejado nos outros dois. O eixo do segundo faz um ângulo α com ele, e o do terceiro, um ângulo θ maior, no mesmo sentido.](em7a-polarizadores.svg)

- [x] É máxima quando $\alpha=\frac12\theta$
- [ ] É máxima quando $\alpha=0$ ou $\alpha=\theta$
- [ ] É mínima quando $\alpha=\frac12\theta$
- [ ] É mínima quando $\alpha=0$ ou $\alpha=\theta$
- [ ] Nenhuma luz é transmitida quando $\theta=\frac\pi2$

# es
Un haz de luz circularmente polarizada incide de manera normal y consecutiva sobre tres polarizadores ideales, todos paralelos entre sí, como muestra la figura. El ángulo entre los ejes de polarización del primer y el segundo polarizador es $\alpha$, y entre el primero y el tercero es $0\le\theta\le\frac\pi2$. Sobre la intensidad de la luz que atraviesa el último polarizador se puede decir que

![Un haz horizontal atraviesa tres polarizadores. El eje del primero sirve de referencia y aparece en línea discontinua en los otros dos. El eje del segundo forma con él un ángulo α, y el del tercero, un ángulo θ mayor, en el mismo sentido.](em7a-polarizadores.svg)

- [x] Es máxima cuando $\alpha=\frac12\theta$
- [ ] Es máxima cuando $\alpha=0$ o $\alpha=\theta$
- [ ] Es mínima cuando $\alpha=\frac12\theta$
- [ ] Es mínima cuando $\alpha=0$ o $\alpha=\theta$
- [ ] No se transmite nada de luz cuando $\theta=\frac\pi2$

# pistas
1. Después del primer polarizador la luz ya es lineal, sin importar el valor de $\alpha$. ¿Con qué intensidad sale?
2. Aplica la ley de Malus, $I=I_0\cos^2\phi$, dos veces. El ángulo entre el segundo y el tercero no es $\theta$.
3. Para hallar el máximo de $\cos\alpha\cos(\theta-\alpha)$, usa $2\cos A\cos B=\cos(A+B)+\cos(A-B)$.

# errores

1. Con $\alpha=0$ o $\alpha=\theta$ el segundo polarizador no ayuda, y sale $\frac{I_0}2\cos^2\theta$. Con $\alpha=\frac12\theta$ sale más: $\frac{I_0}2\cos^4\frac\theta2$.
2. Es al revés. Con $\alpha=\frac12\theta$, $\cos(2\alpha-\theta)$ vale 1, su máximo.
3. Solo vale si $\alpha$ se queda entre $0$ y $\theta$, como en el dibujo. El enunciado no pone ese límite, y con $\alpha=\frac\pi2$ no pasa nada de luz.
4. Olvida el segundo polarizador. Con $\theta=\frac\pi2$ y $\alpha=\frac\pi4$ pasa $I_0/8$.

# solución
La luz con polarización circular tiene la misma intensidad en cualquier par de ejes perpendiculares, así que pierde la mitad en el primer polarizador: $I_1=I_0/2$. Sale con polarización lineal a lo largo del primer eje.

Desde ahí vale la ley de Malus: si la luz polarizada llega a un polarizador cuyo eje forma un ángulo $\beta$ con su polarización, pasa la fracción $\cos^2\beta$ y sale polarizada a lo largo del nuevo eje.

**Segundo polarizador.** Su eje está a un ángulo $\alpha$ del primero:

$$I_2=I_1\cos^2\alpha=\frac{I_0}2\cos^2\alpha$$

**Tercer polarizador.** Su eje está a un ángulo $\theta-\alpha$ del segundo:

$$I=I_2\cos^2(\theta-\alpha)=\frac{I_0}2\cos^2\alpha\,\cos^2(\theta-\alpha)$$

**El máximo.** Para ver cómo depende de $\alpha$, usamos la identidad $\cos A\cos B=\frac12[\cos(A+B)+\cos(A-B)]$ con $A=\alpha$ y $B=\theta-\alpha$. Entonces $A+B=\theta$ y $A-B=2\alpha-\theta$:

$$\cos\alpha\,\cos(\theta-\alpha)=\frac12\left[\cos\theta+\cos(2\alpha-\theta)\right]$$

Al elevar al cuadrado aparece un factor $\frac14$:

$$I=\frac{I_0}8\left[\cos\theta+\cos(2\alpha-\theta)\right]^2$$

Con $\theta$ fijo entre $0$ y $\pi/2$, $\cos\theta\ge0$ no cambia. El corchete tiene su mayor módulo cuando $\cos(2\alpha-\theta)=1$, es decir $2\alpha-\theta=0$:

$$\alpha=\frac\theta2$$

**Comprobación.** Con $\theta=\pi/2$ y $\alpha=\pi/4$ queda $I=I_0/8$. No es cero, aunque el primer eje y el tercero sean perpendiculares: el polarizador del medio gira la polarización.

**Un detalle del enunciado.** Los valores $\alpha=0$ y $\alpha=\theta$ dan $I=\frac{I_0}2\cos^2\theta$. Ese es el mínimo solo si $\alpha$ se limita al intervalo entre $0$ y $\theta$, como en el dibujo. El enunciado no pone ese límite, y con $\alpha=\pi/2$ no pasa nada de luz. Por eso la opción que siempre vale es la del máximo.
