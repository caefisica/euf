---
title: Un momento generalizado que se conserva
topics: [lagrange]
paper: false
---
# pt
Considere um sistema conservativo sem vínculos descrito por uma lagrangeana $L$. Sejam $q_n$ uma coordenada generalizada e $p_n$ o momento generalizado associado. Se $p_n$ for uma constante, qual das afirmativas abaixo está correta sempre?

- [x] $\partial L/\partial q_n=0$
- [ ] $p_n$ é uma coordenada ignorável
- [ ] $q_n$ não pode ser definida
- [ ] $p_n=\dot q_n$
- [ ] $\dot q_n=\partial L/\partial p_n$

# es
Considera un sistema conservativo sin ligaduras descrito por un lagrangiano $L$. Sean $q_n$ una coordenada generalizada y $p_n$ el momento generalizado asociado. Si $p_n$ es una constante, ¿cuál de las siguientes afirmaciones es siempre correcta?

- [x] $\partial L/\partial q_n=0$
- [ ] $p_n$ es una coordenada ignorable
- [ ] $q_n$ no puede definirse
- [ ] $p_n=\dot q_n$
- [ ] $\dot q_n=\partial L/\partial p_n$

# pistas
1. Que $p_n$ sea constante significa $\dot p_n=0$. ¿Qué ecuación contiene $\dot p_n$?
2. Escribe la ecuación de Euler-Lagrange con $p_n=\dfrac{\partial L}{\partial\dot q_n}$.

# errores

1. La coordenada ignorable es $q_n$, porque no aparece en $L$. $p_n$ es un momento, no una coordenada.
2. $q_n$ sigue siendo una coordenada del sistema. En una partícula libre $p_x$ es constante y $x$ está bien definida.
3. $p_n$ es $\partial L/\partial\dot q_n$, no $\dot q_n$. En una partícula libre, por ejemplo, es $m\dot x$.
4. La ecuación de Hamilton es $\dot q_n=\partial H/\partial p_n$, con $H$ y no con $L$.

# solución
La ecuación de Euler-Lagrange para la coordenada $q_n$ es

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q_n}-\frac{\partial L}{\partial q_n}=0$$

El enunciado define el momento $p_n$ asociado a $q_n$, que es $p_n=\partial L/\partial\dot q_n$. Al reemplazarlo en el primer término y pasar el segundo al otro lado,

$$\dot p_n=\frac{\partial L}{\partial q_n}$$

Si $p_n$ es constante, su derivada $\dot p_n$ es cero. El lado izquierdo se anula, y entonces $\partial L/\partial q_n=0$ a lo largo del movimiento.

**Las otras alternativas.**

- La ignorable sería la coordenada $q_n$, no el momento.
- $p_n=\dot q_n$ solo ocurre con lagrangianos particulares.
- La ecuación de Hamilton es $\dot q_n=\partial H/\partial p_n$, con $H$ y no con $L$.

**Comprobación.** En un tiro parabólico, $L=\frac12m(\dot x^2+\dot y^2)-mgy$. El momento $p_x=m\dot x$ es constante y $\partial L/\partial x=0$. En cambio, $p_y=m\dot y$ cambia y $\partial L/\partial y=-mg$.

**Error común.** Confundir la ecuación de Hamilton con su versión para $L$. El lagrangiano se escribe con $q_n$ y $\dot q_n$, no con $p_n$.
