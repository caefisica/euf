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

# errores

1. No deriva la exponencial. El momento es $m\dot q\,e^{2\gamma t}$, y su derivada también tiene el término $2\gamma m\dot q\,e^{2\gamma t}$.
2. Pierde el 2 del exponente al derivar $e^{2\gamma t}$.
3. Pasa el 2 de $\gamma$ a $\omega^2$. La exponencial multiplica todo el término del potencial y se cancela sin cambiarlo. Además, le falta el $=0$.
4. Pierde el 2 de $\gamma$ y multiplica $\omega^2$ por 4. Con $\gamma=0$ tiene que quedar el oscilador de frecuencia $\omega$, no $2\omega$.

# solución
La ecuación de movimiento sale de la ecuación de Euler-Lagrange, que vale también si $L$ depende del tiempo:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$$

**Derivadas parciales.** Al derivar respecto de $\dot q$ se dejan fijos $q$ y $t$. Al derivar respecto de $q$ se dejan fijos $\dot q$ y $t$. En los dos casos la exponencial es un factor constante:

$$\frac{\partial L}{\partial\dot q}=m\dot q\,e^{2\gamma t}$$

$$\frac{\partial L}{\partial q}=-m\omega^2q\,e^{2\gamma t}$$

**Derivada en el tiempo.** Ahora cambian $\dot q$ y la exponencial, así que se usa la regla del producto:

$$\frac{\dd}{\dd t}\left(m\dot q\,e^{2\gamma t}\right)=m\ddot q\,e^{2\gamma t}+m\dot q\,(2\gamma)e^{2\gamma t}$$

$$=m\left(\ddot q+2\gamma\dot q\right)e^{2\gamma t}$$

**Ecuación de movimiento.** Se igualan los dos lados:

$$m\left(\ddot q+2\gamma\dot q\right)e^{2\gamma t}=-m\omega^2q\,e^{2\gamma t}$$

La exponencial nunca es cero, así que se cancela junto con $m$:

$$\ddot q+2\gamma\dot q+\omega^2q=0$$

Es el oscilador amortiguado.

**Comprobación.** Con $\gamma=0$ el lagrangiano es el del oscilador armónico, y la ecuación queda $\ddot q+\omega^2q=0$, como debe ser.

**Error común.** Si derivas $\dot q$ pero no la exponencial, pierdes el término con $\dot q$ y obtienes un oscilador sin amortiguamiento.
