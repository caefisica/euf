---
title: Dos cuerpos unidos por una cuerda
topics: [lagrange, newton]
---

# pt

Dois corpos, cada um de massa $M$, estão ligados por uma corda uniforme inextensível de comprimento $l$. O corpo $A$ está sobre uma mesa uniforme e o corpo $B$ está pendurado na lateral, a corda passando por uma polia de raio desprezível sem atrito, como mostrado na figura. Despreze o atrito entre $A$ e a mesa.

![Bloque A de masa M sobre una mesa, unido por una cuerda que pasa por una polea en el borde al bloque B de masa M, que cuelga formando un ángulo θ con la vertical](mc2-mesa.svg)

(a) Encontre a aceleração comum dos corpos, se o ângulo $\theta$ é **mantido constante e igual a zero** e a massa da corda é desprezível.

(b) Considere agora o movimento mais geral em que o ângulo $\theta$ também pode variar. Suponha que $\theta$ é sempre menor que $\pi/2$ e que o corpo $B$ nunca toca na mesa. Escreva a Lagrangiana do sistema e as equações de movimento (**não tente resolver as equações**). Mostre que recuperamos o resultado do item (a) se fizermos $\theta=0$.

(c) Suponha agora que $\theta$ é novamente mantido constante e igual a zero, mas a corda tem massa **não desprezível** $m$. Escreva a Lagrangiana do sistema e as equações de movimento. Não é necessário resolver as equações.

# es

Dos cuerpos, cada uno de masa $M$, están unidos por una cuerda uniforme e inextensible de longitud $l$. El cuerpo $A$ está sobre una mesa uniforme y el cuerpo $B$ cuelga a un lado. La cuerda pasa por una polea sin fricción y de radio despreciable, como muestra la figura. Desprecia la fricción entre $A$ y la mesa.

![Bloque A de masa M sobre una mesa, unido por una cuerda que pasa por una polea en el borde al bloque B de masa M, que cuelga formando un ángulo θ con la vertical](mc2-mesa.svg)

(a) Encuentra la aceleración común de los cuerpos si el ángulo $\theta$ **se mantiene constante e igual a cero** y la masa de la cuerda es despreciable.

(b) Considera ahora el movimiento más general, en el que el ángulo $\theta$ también puede variar. Supón que $\theta$ es siempre menor que $\pi/2$ y que el cuerpo $B$ nunca toca la mesa. Escribe la lagrangiana del sistema y las ecuaciones de movimiento (**no intentes resolver las ecuaciones**). Muestra que se recupera el resultado de (a) al hacer $\theta=0$.

(c) Supón ahora que $\theta$ se mantiene otra vez constante e igual a cero, pero la cuerda tiene una masa **no despreciable** $m$. Escribe la lagrangiana del sistema y las ecuaciones de movimiento. No hace falta resolver las ecuaciones.

# pistas

(a) La tensión es la misma en los dos extremos de la cuerda. Escribe la segunda ley de Newton para cada cuerpo.

(b) Usa la longitud $r$ de cuerda que cuelga y el ángulo $\theta$. El cuerpo $A$ avanza con rapidez $\dot r$, y $B$ se mueve en polares alrededor de la polea.

(c) Toda la cuerda se mueve con rapidez $\dot r$, pero solo la parte que cuelga, de masa $mr/l$, cambia de energía potencial.

# resultados

(a) $a=g/2$

(b) Con $r$ la longitud de cuerda que cuelga:

$\mathcal L=M\dot r^2+\tfrac12Mr^2\dot\theta^2\allowbreak+Mgr\cos\theta$

$2\ddot r=r\dot\theta^2+g\cos\theta$

$r\ddot\theta+2\dot r\dot\theta=-g\sin\theta$

Con $\theta=0$ queda $\ddot r=g/2$.

(c) $\mathcal L=\tfrac12(2M+m)\dot r^2\allowbreak+Mgr+\dfrac{mgr^2}{2l}$

$(2M+m)\ddot r=Mg+\dfrac{mgr}l$

# solución

(a) Sea $T$ la tensión de la cuerda. Los dos cuerpos tienen la misma aceleración $a$:

$$T=Ma\quad(A)$$

$$Mg-T=Ma\quad(B)$$

Sumamos las dos ecuaciones y la tensión se cancela:

$$Mg=2Ma\;\Rightarrow\;a=\frac g2$$

(b) **Coordenadas.** Sean $r$ la longitud de cuerda que cuelga y $\theta$ su ángulo con la vertical. La cuerda es inextensible, así que $A$ está a una distancia $l-r$ de la polea y su rapidez es $\dot r$.

**Energía cinética.** $B$ se mueve en polares alrededor de la polea:

$$K=\frac12M\dot r^2+\frac12M\left(\dot r^2+r^2\dot\theta^2\right)$$

**Energía potencial.** Medida desde la polea, $B$ está a una profundidad $r\cos\theta$:

$$U=-Mgr\cos\theta$$

**Lagrangiana.**

$$\mathcal L=M\dot r^2+\frac12Mr^2\dot\theta^2+Mgr\cos\theta$$

**Ecuación de $r$.** $\partial\mathcal L/\partial\dot r=2M\dot r$ y $\partial\mathcal L/\partial r=Mr\dot\theta^2+Mg\cos\theta$:

$$2\ddot r=r\dot\theta^2+g\cos\theta$$

**Ecuación de $\theta$.** $\partial\mathcal L/\partial\dot\theta=Mr^2\dot\theta$ y $\partial\mathcal L/\partial\theta=-Mgr\sin\theta$:

$$\frac d{dt}\left(r^2\dot\theta\right)=-gr\sin\theta$$

Derivamos y dividimos entre $r$:

$$r\ddot\theta+2\dot r\dot\theta=-g\sin\theta$$

**Caso $\theta=0$.** Con $\theta=0$ y $\dot\theta=0$, la segunda ecuación se cumple y la primera da

$$2\ddot r=g\;\Rightarrow\;\ddot r=\frac g2$$

Es la aceleración de (a).

(c) **Energía cinética.** Los dos cuerpos y toda la cuerda se mueven con rapidez $\dot r$:

$$K=\frac12(2M+m)\dot r^2$$

**Energía potencial.** Cuelga una longitud $r$ de cuerda, con masa $mr/l$ y centro de masa a una profundidad $r/2$:

$$U=-Mgr-\frac{mr}lg\frac r2$$

**Lagrangiana.**

$$\mathcal L=\frac12(2M+m)\dot r^2+Mgr+\frac{mgr^2}{2l}$$

**Ecuación de movimiento.** Solo queda la coordenada $r$:

$$(2M+m)\ddot r=Mg+\frac{mgr}l$$

**Comprobación.** Con $m=0$ se recupera $\ddot r=g/2$. Con $m\neq0$, la aceleración crece a medida que cuelga más cuerda.
