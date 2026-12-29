---
title: Escalón de potencial con E > V₀ (transmisión)
topics: [potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ e energia $E$ move-se da esquerda para direita ao longo do eixo $x$ e incide sobre um potencial degrau definido por

$$V(x)=\begin{cases}0,&x\le0,\\V_0,&x>0,\end{cases}$$

com $E>V_0$. A função de onda na região $x\le0$ é dada por $\psi_L(x)=Ae^{ik_Lx}+Be^{-ik_Lx}$, e a função de onda na região $x>0$ é dada por $\psi_R(x)=Ce^{ik_Rx}$. Qual das alternativas a seguir fornece a probabilidade de transmissão para que a partícula seja encontrada na região $x>0$?

- [x] $\dfrac{4k_Lk_R}{(k_L+k_R)^2}$
- [ ] $0$
- [ ] $1$
- [ ] $\dfrac{k_L}{k_R}$
- [ ] $\left(\dfrac{k_L-k_R}{k_L+k_R}\right)^2$

# es
Una partícula de masa $m$ y energía $E$ se mueve de izquierda a derecha a lo largo del eje $x$ e incide sobre un escalón de potencial definido por

$$V(x)=\begin{cases}0,&x\le0,\\V_0,&x>0,\end{cases}$$

con $E>V_0$. La función de onda en la región $x\le0$ es $\psi_L(x)=Ae^{ik_Lx}+Be^{-ik_Lx}$, y en la región $x>0$ es $\psi_R(x)=Ce^{ik_Rx}$. ¿Cuál de las siguientes alternativas da la probabilidad de transmisión, es decir, de que la partícula se encuentre en la región $x>0$?

# pistas
1. ¿Qué dos condiciones cumplen $\psi$ y su derivada en $x=0$?
2. Con esas dos ecuaciones, despeja $C/A$.
3. La probabilidad es un cociente de flujos, y el flujo de cada onda es proporcional a $k|\psi|^2$. La velocidad no es la misma a los dos lados.

# errores
1. Eso pasa si $E<V_0$. Con $E>V_0$ la onda sigue propagándose en $x>0$.
2. Es la respuesta clásica: con $E>V_0$ la partícula pasaría siempre. Una onda se refleja en parte cuando cambia su número de onda.
3. Es mayor que 1, porque $k_L>k_R$. Una probabilidad no puede serlo.
4. Es la probabilidad de reflexión. Si $k_L=k_R$ no hay escalón y debe pasar todo, pero aquí saldría 0.

# solución
La función de onda y su derivada son continuas en $x=0$:

$$\psi_L(0)=\psi_R(0),\qquad\psi_L'(0)=\psi_R'(0)$$

La razón es la ecuación de Schrödinger: el potencial salta un valor finito $V_0$, así que $\psi''$ también da un salto finito, y eso no alcanza para romper $\psi'$ ni $\psi$.

**Qué es cada onda.** $A$ es la amplitud de la onda que llega, $B$ la de la reflejada y $C$ la de la transmitida. En $x>0$ no hay onda hacia la izquierda, porque nada la refleja allí. Los números de onda salen de la energía cinética en cada lado:

$$\frac{\hbar^2k_L^2}{2m}=E,\qquad\frac{\hbar^2k_R^2}{2m}=E-V_0$$

Como $E>V_0$, los dos son reales.

**Las dos condiciones.** En $x=0$ todas las exponenciales valen 1, y la primera condición es

$$A+B=C$$

Las derivadas son

$$\psi_L'=ik_L\left(Ae^{ik_Lx}-Be^{-ik_Lx}\right)$$

$$\psi_R'=ik_RCe^{ik_Rx}$$

Al igualarlas en $x=0$ y dividir entre $i$,

$$k_L(A-B)=k_RC$$

**Despejar $C/A$.** De la primera condición, $B=C-A$. Se reemplaza en la segunda:

$$k_L\big(A-(C-A)\big)=k_RC$$

$$2k_LA-k_LC=k_RC$$

$$2k_LA=(k_L+k_R)C$$

$$\frac CA=\frac{2k_L}{k_L+k_R}$$

**Despejar $B/A$.** Se divide $B=C-A$ entre $A$:

$$\frac BA=\frac CA-1=\frac{2k_L-(k_L+k_R)}{k_L+k_R}=\frac{k_L-k_R}{k_L+k_R}$$

**De amplitudes a probabilidad.** La probabilidad de transmisión compara cuánta probabilidad pasa por segundo con cuánta llega. Eso lo mide la corriente de probabilidad:

$$j=\frac\hbar m\,\mathrm{Im}\left(\psi^*\frac{\dd\psi}{\dd x}\right)$$

Para una onda $\psi=De^{ikx}$ se tiene $\psi^*\psi'=ik|D|^2$, y entonces

$$j=\frac{\hbar k}m|D|^2$$

Es la velocidad $\hbar k/m$ por la densidad $|D|^2$. La transmisión es

$$T=\frac{j_\text{transmitida}}{j_\text{incidente}}=\frac{k_R|C|^2}{k_L|A|^2}$$

Con el valor de $C/A$,

$$T=\frac{k_R}{k_L}\,\frac{4k_L^2}{(k_L+k_R)^2}=\frac{4k_Lk_R}{(k_L+k_R)^2}$$

**Comprobación.** La reflexión es $R=|B/A|^2$. Se cumple $R+T=1$, porque $(k_L-k_R)^2+4k_Lk_R=(k_L+k_R)^2$. Además, si $V_0\to0$, $k_R\to k_L$ y quedan $T=1$ y $R=0$.

**Error común.** Usar $T=|C/A|^2$ sin el factor $k_R/k_L$. Sale $\dfrac{4k_L^2}{(k_L+k_R)^2}$, que es mayor que 1 cuando $k_L>k_R$.
