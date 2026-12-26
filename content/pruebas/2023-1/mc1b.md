---
title: Lagrangiano que crece como e³ᵞᵗ
topics: [lagrange, oscilaciones]
paper: true
---
# pt
Considere a lagrangiana dependente explicitamente do tempo

$$L(q,\dot q,t)=\left(\frac12m\dot q^2-\frac{m\omega^2q^2}{2}\right)e^{3\gamma t},$$

a qual descreve o movimento unidimensional de uma partícula de massa $m$, sendo $\gamma$ uma constante. Nesse caso, podemos afirmar que a equação de movimento do sistema é dada por:

- [x] $\ddot q+3\gamma\dot q+\omega^2q=0$
- [ ] $\ddot q+\frac13\omega^2q=0$
- [ ] $\ddot q+\gamma\dot q+2\omega^2q=0$
- [ ] $\ddot q+\gamma\dot q+3\omega^2q=0$
- [ ] $\ddot q+\gamma\dot q+\frac13\omega^2q$

# es
Considera el lagrangiano que depende explícitamente del tiempo

$$L(q,\dot q,t)=\left(\frac12m\dot q^2-\frac{m\omega^2q^2}{2}\right)e^{3\gamma t},$$

que describe el movimiento unidimensional de una partícula de masa $m$, donde $\gamma$ es una constante. En este caso, podemos afirmar que la ecuación de movimiento del sistema es:

# pistas
1. Usa la ecuación de Euler-Lagrange, $\dfrac{\dd}{\dd t}\dfrac{\partial L}{\partial\dot q}=\dfrac{\partial L}{\partial q}$. La exponencial no la cambia.
2. La derivada total en el tiempo actúa sobre $\dot q$ y también sobre la exponencial.

# solución
Las dos derivadas del lagrangiano son

$$\frac{\partial L}{\partial\dot q}=m\dot q\,e^{3\gamma t},\qquad \frac{\partial L}{\partial q}=-m\omega^2q\,e^{3\gamma t}$$

La derivada en el tiempo de la primera es

$$\frac{\dd}{\dd t}\left(m\dot q\,e^{3\gamma t}\right)=m\left(\ddot q+3\gamma\dot q\right)e^{3\gamma t}$$

La exponencial aparece en los dos lados de la ecuación de Euler-Lagrange y se cancela junto con $m$:

$$\ddot q+3\gamma\dot q+\omega^2q=0$$

**Comprobación.** La exponencial multiplica por igual a la energía cinética y a la potencial, así que no puede cambiar el factor de $\omega^2q$. Solo agrega un término con $\dot q$, y con $\gamma=0$ ese término desaparece.
