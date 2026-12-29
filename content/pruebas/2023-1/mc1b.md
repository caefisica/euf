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

# errores

1. Le falta el término con $\dot q$, que sale de derivar la exponencial. Además, con $\gamma=0$ tendría que quedar $\omega^2$, sin el $\frac13$.
2. Pierde el 3 del exponente al derivar $e^{3\gamma t}$. Además, con $\gamma=0$ tendría que quedar $\omega^2$, no $2\omega^2$.
3. Pasa el 3 de $\gamma$ a $\omega^2$. La exponencial multiplica todo el término del potencial y se cancela sin cambiarlo.
4. Pierde el 3 de $\gamma$ y divide $\omega^2$ entre 3. La exponencial se cancela y deja $\omega^2$ intacto. Además, le falta el $=0$.

# solución
La ecuación de movimiento sale de la ecuación de Euler-Lagrange, que vale también si $L$ depende del tiempo:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$$

**Derivadas parciales.** Al derivar respecto de $\dot q$ se dejan fijos $q$ y $t$. Al derivar respecto de $q$ se dejan fijos $\dot q$ y $t$. En los dos casos la exponencial es un factor constante:

$$\frac{\partial L}{\partial\dot q}=m\dot q\,e^{3\gamma t}$$

$$\frac{\partial L}{\partial q}=-m\omega^2q\,e^{3\gamma t}$$

**Derivada en el tiempo.** Ahora cambian $\dot q$ y la exponencial, así que se usa la regla del producto:

$$\frac{\dd}{\dd t}\left(m\dot q\,e^{3\gamma t}\right)=m\ddot q\,e^{3\gamma t}+m\dot q\,(3\gamma)e^{3\gamma t}$$

$$=m\left(\ddot q+3\gamma\dot q\right)e^{3\gamma t}$$

**Ecuación de movimiento.** Se igualan los dos lados:

$$m\left(\ddot q+3\gamma\dot q\right)e^{3\gamma t}=-m\omega^2q\,e^{3\gamma t}$$

La exponencial nunca es cero, así que se cancela junto con $m$:

$$\ddot q+3\gamma\dot q+\omega^2q=0$$

**Comprobación.** La exponencial multiplica por igual a la energía cinética y a la potencial, así que no puede cambiar el factor de $\omega^2q$. Solo agrega un término con $\dot q$, y con $\gamma=0$ ese término desaparece.
