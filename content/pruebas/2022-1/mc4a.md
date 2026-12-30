---
title: Un lagrangiano que no depende de una coordenada
topics: [lagrange]
paper: false
---
# pt
Considere um sistema conservativo sem vínculos descrito por uma lagrangeana $L$. Sejam $q_n$ uma coordenada generalizada e $p_n$ o momento generalizado associado. Se $\partial L/\partial q_n=0$, qual das alternativas abaixo está correta sempre?

- [x] $p_n$ é uma constante
- [ ] $p_n$ é uma coordenada ignorável
- [ ] $p_n$ não pode ser definido
- [ ] $q_n=0$
- [ ] $p_n=\dot q_n$

# es
Considera un sistema conservativo sin ligaduras descrito por un lagrangiano $L$. Sean $q_n$ una coordenada generalizada y $p_n$ el momento generalizado asociado. Si $\partial L/\partial q_n=0$, ¿cuál de las siguientes alternativas es siempre correcta?

- [x] $p_n$ es una constante
- [ ] $p_n$ es una coordenada ignorable
- [ ] $p_n$ no puede definirse
- [ ] $q_n=0$
- [ ] $p_n=\dot q_n$

# pistas
1. Escribe la ecuación de Euler-Lagrange para $q_n$.
2. La definición del momento es $p_n=\dfrac{\partial L}{\partial\dot q_n}$. Reconócela dentro de esa ecuación.

# errores

1. La coordenada ignorable es $q_n$, porque no aparece en $L$. $p_n$ es un momento, no una coordenada.
2. $p_n=\partial L/\partial\dot q_n$ se puede calcular siempre. Que $L$ no dependa de $q_n$ no lo impide.
3. Que $L$ no dependa de $q_n$ no fija su valor. Una partícula libre tiene $\partial L/\partial x=0$ y $x$ cambia con el tiempo.
4. $p_n$ es $\partial L/\partial\dot q_n$, no $\dot q_n$. En una partícula libre, por ejemplo, es $m\dot x$.

# solución
La ecuación de Euler-Lagrange para la coordenada $q_n$ es

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q_n}-\frac{\partial L}{\partial q_n}=0$$

El enunciado define el momento $p_n$ asociado a $q_n$, que es $p_n=\partial L/\partial\dot q_n$. Al reemplazarlo en el primer término y pasar el segundo al otro lado,

$$\dot p_n=\frac{\partial L}{\partial q_n}$$

Si $L$ no depende de $q_n$, el lado derecho es cero. Entonces $\dot p_n=0$, es decir, $p_n$ no cambia con el tiempo: se conserva.

**Las otras alternativas.**

- La coordenada ignorable, o cíclica, es $q_n$, no $p_n$.
- Que $L$ no dependa de $q_n$ no obliga a $q_n$ a ser cero. Puede variar libremente.
- $p_n=\dot q_n$ solo ocurre con lagrangianos particulares.

**Comprobación.** Una partícula libre tiene $L=\frac12m\dot x^2$, que no depende de $x$. Su momento $p=m\dot x$ es constante, pero $x$ no es cero y $p$ no es $\dot x$, salvo que $m=1$.
