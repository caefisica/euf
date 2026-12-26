---
title: Lagrangiano que crece como e²ᵞᵗ
topics: [lagrange, oscilaciones]
paper: true
---
# pt
Considere a lagrangiana dependente explicitamente do tempo

$$L(q,\dot q,t)=\left(\frac12m\dot q^2-\frac{m\omega^2q^2}{2}\right)e^{2\gamma t},$$

a qual descreve o movimento unidimensional de uma partícula de massa $m$, sendo $\gamma$ uma constante. Nesse caso, podemos afirmar que a equação de movimento do sistema é dada por:

- [x] $\ddot q+2\gamma\dot q+\omega^2q=0$
- [ ] $\ddot q+\omega^2q=0$
- [ ] $\ddot q+\gamma\dot q+\omega^2q=0$
- [ ] $\ddot q+\gamma\dot q+2\omega^2q$
- [ ] $\ddot q+\gamma\dot q+4\omega^2q=0$

# es
Considera el lagrangiano que depende explícitamente del tiempo

$$L(q,\dot q,t)=\left(\frac12m\dot q^2-\frac{m\omega^2q^2}{2}\right)e^{2\gamma t},$$

que describe el movimiento unidimensional de una partícula de masa $m$, donde $\gamma$ es una constante. En este caso, podemos afirmar que la ecuación de movimiento del sistema es:

# pistas
1. La ecuación de Euler-Lagrange vale igual cuando $L$ depende del tiempo.
2. El momento canónico $p=\dfrac{\partial L}{\partial\dot q}$ también lleva la exponencial. Al derivarlo respecto del tiempo hay que usar la regla del producto.

# solución
El momento canónico y la otra derivada son

$$\frac{\partial L}{\partial\dot q}=m\dot q\,e^{2\gamma t},\qquad \frac{\partial L}{\partial q}=-m\omega^2q\,e^{2\gamma t}$$

Al derivar el primero en el tiempo aparecen dos términos:

$$\frac{\dd}{\dd t}\left(m\dot q\,e^{2\gamma t}\right)=m\left(\ddot q+2\gamma\dot q\right)e^{2\gamma t}$$

Igualamos las dos expresiones. La exponencial nunca es cero, así que se cancela junto con $m$:

$$\ddot q+2\gamma\dot q+\omega^2q=0$$

Es el oscilador amortiguado.

**Comprobación.** Con $\gamma=0$ el lagrangiano es el del oscilador armónico, y la ecuación queda $\ddot q+\omega^2q=0$, como debe ser.

**Error común.** Si derivas $\dot q$ pero no la exponencial, pierdes el término con $\dot q$ y obtienes un oscilador sin amortiguamiento.
