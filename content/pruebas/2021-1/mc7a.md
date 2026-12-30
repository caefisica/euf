---
title: Fuerza que decae con el tiempo, con velocidad inicial
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão sob a ação de uma força $F(t)=mAe^{-\gamma t}$, onde $A$ e $\gamma$ são constantes positivas. Considerando que a partícula estava inicialmente na origem do sistema de coordenadas e sua velocidade inicial $v_0=2A/\gamma$, a posição da partícula $x(t)$ em função do tempo é dada por:

- [x] $x(t)=\dfrac{A}{\gamma^2}\left(3\gamma t-1+e^{-\gamma t}\right)$
- [ ] $x(t)=\dfrac{2A}{5\gamma^2}\left(4\gamma t+1-e^{-\gamma t}\right)$
- [ ] $x(t)=\dfrac{2A}{3\gamma^2}\left(\gamma t+2-2e^{-\gamma t}\right)$
- [ ] $x(t)=\dfrac{2A}{3\gamma^2}\left(5\gamma t-2+2e^{-\gamma t}\right)$
- [ ] $x(t)=\dfrac{A}{2\gamma^2}\left(\gamma t+3-3e^{-\gamma t}\right)$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza $F(t)=mAe^{-\gamma t}$, donde $A$ y $\gamma$ son constantes positivas. Si la partícula estaba inicialmente en el origen del sistema de coordenadas y su velocidad inicial era $v_0=2A/\gamma$, la posición de la partícula $x(t)$ en función del tiempo es:

# pistas
1. La fuerza depende solo del tiempo: divide entre $m$ e integra dos veces.
2. $\displaystyle\int_0^te^{-\gamma t'}\,\dd t'=\frac{1-e^{-\gamma t}}{\gamma}$. El límite inferior también cuenta.
3. Pon la velocidad inicial en la primera integral y la posición inicial en la segunda.

# errores

1. Cumple $x(0)=0$ y $v(0)=2A/\gamma$, pero su aceleración inicial es $-\frac25A$. La fuerza da $+A$.
2. Cumple $x(0)=0$ y $v(0)=2A/\gamma$, pero su aceleración inicial es $-\frac43A$. La fuerza da $+A$.
3. Cumple $x(0)=0$ y $v(0)=2A/\gamma$, y acelera hacia el lado correcto, pero con $\frac43A$ al inicio. La fuerza da $A$.
4. Cumple $x(0)=0$ y $v(0)=2A/\gamma$, pero su aceleración inicial es $-\frac32A$. La fuerza da $+A$.

# solución
La fuerza solo depende del tiempo, así que la segunda ley se integra directamente.

**La aceleración.**

$$a(t)=\frac{F(t)}{m}=Ae^{-\gamma t}$$

**La velocidad.** Se integra desde $0$ hasta $t$ y se suma la velocidad inicial $v_0$:

$$v(t)=v_0+\int_0^tAe^{-\gamma t'}\,\dd t'=v_0+\frac A\gamma\left(1-e^{-\gamma t}\right)$$

Con $v_0=\frac{2A}\gamma$:

$$v(t)=\frac{2A}\gamma+\frac A\gamma-\frac A\gamma e^{-\gamma t}=\frac A\gamma\left(3-e^{-\gamma t}\right)$$

**La posición.** Se integra otra vez y se suma la posición inicial $x_0$. Los límites de la exponencial dan

$$\int_0^te^{-\gamma t'}\,\dd t'=\frac1\gamma\left(1-e^{-\gamma t}\right)$$

Aquí $x_0=0$:

$$x(t)=\int_0^t\frac A\gamma\left(3-e^{-\gamma t'}\right)\dd t'=\frac A\gamma\left[3t-\frac1\gamma\left(1-e^{-\gamma t}\right)\right]$$

Se saca $\frac1\gamma$ como factor:

$$x(t)=\frac{A}{\gamma^2}\left(3\gamma t-1+e^{-\gamma t}\right)$$

**Comprobación.** En $t=0$, $x=\frac{A}{\gamma^2}(0-1+1)=0$ y $v=\frac A\gamma(3-1)=\frac{2A}\gamma$. Al derivar dos veces solo sobrevive la exponencial: $\ddot x=\frac{A}{\gamma^2}\gamma^2e^{-\gamma t}=Ae^{-\gamma t}$, la aceleración pedida.

**Atajo.** Prueba las condiciones iniciales y la segunda derivada en cada opción. El coeficiente de $e^{-\gamma t}$ tiene que ser $\frac{A}{\gamma^2}$, y solo una lo cumple.
