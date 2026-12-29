---
title: Escalón de potencial con E > V₀ (reflexión)
topics: [potenciales-1d]
paper: true
---
# pt
Uma partícula de massa $m$ e energia $E$ move-se da esquerda para direita ao longo do eixo $x$ e incide sobre um potencial degrau definido por

$$V(x)=\begin{cases}0,&x\le0,\\V_0,&x>0,\end{cases}$$

com $E>V_0$. A função de onda na região $x\le0$ é dada por $\psi_L(x)=Ae^{ik_Lx}+Be^{-ik_Lx}$, e a função de onda na região $x>0$ é dada por $\psi_R(x)=Ce^{ik_Rx}$. Qual das alternativas a seguir fornece a probabilidade de reflexão para que a partícula seja encontrada na região $x<0$?

- [x] $\left(\dfrac{k_L-k_R}{k_L+k_R}\right)^2$
- [ ] $0$
- [ ] $1$
- [ ] $\dfrac{k_L}{k_R}$
- [ ] $\dfrac{4k_Lk_R}{(k_L+k_R)^2}$

# es
Una partícula de masa $m$ y energía $E$ se mueve de izquierda a derecha a lo largo del eje $x$ e incide sobre un escalón de potencial definido por

$$V(x)=\begin{cases}0,&x\le0,\\V_0,&x>0,\end{cases}$$

con $E>V_0$. La función de onda en la región $x\le0$ es $\psi_L(x)=Ae^{ik_Lx}+Be^{-ik_Lx}$, y en la región $x>0$ es $\psi_R(x)=Ce^{ik_Rx}$. ¿Cuál de las siguientes alternativas da la probabilidad de reflexión, es decir, de que la partícula se encuentre en la región $x<0$?

# pistas
1. ¿Qué dos condiciones cumplen $\psi$ y su derivada en $x=0$?
2. Con esas dos ecuaciones, despeja $B/A$.
3. La probabilidad es un cociente de flujos. La onda incidente y la reflejada están en la misma región: ¿qué factor se cancela?

# errores
1. Es la respuesta clásica: con $E>V_0$ la partícula pasaría siempre. Una onda se refleja en parte cuando cambia su número de onda.
2. Eso pasa si $E<V_0$. Con $E>V_0$ una parte de la onda sigue propagándose en $x>0$.
3. Es mayor que 1, porque $k_L>k_R$. Una probabilidad no puede serlo.
4. Es la probabilidad de transmisión. Si $k_L=k_R$ no hay escalón y no debe reflejarse nada, pero aquí saldría 1.

# solución
La función de onda y su derivada son continuas en $x=0$:

$$A+B=C$$

$$k_L(A-B)=k_RC$$

La segunda sale de $\psi_L'(0)=ik_L(A-B)$ y $\psi_R'(0)=ik_RC$, después de dividir entre $i$.

**Despejar $B/A$.** Se reemplaza $C=A+B$ en la segunda condición y se juntan los términos con $A$ y con $B$:

$$k_LA-k_LB=k_RA+k_RB$$

$$(k_L-k_R)A=(k_L+k_R)B$$

$$\frac BA=\frac{k_L-k_R}{k_L+k_R}$$

**Despejar $C/A$.** Se divide $C=A+B$ entre $A$:

$$\frac CA=1+\frac BA=\frac{2k_L}{k_L+k_R}$$

El flujo de una onda plana es $\dfrac{\hbar k}m$ por su amplitud al cuadrado. La onda incidente y la reflejada tienen el mismo $k_L$, que se cancela:

$$R=\frac{k_L|B|^2}{k_L|A|^2}=\left(\frac{k_L-k_R}{k_L+k_R}\right)^2$$

**Comprobación.** La transmisión es $T=\dfrac{k_R|C|^2}{k_L|A|^2}=\dfrac{4k_Lk_R}{(k_L+k_R)^2}$. Se cumple $R+T=1$, porque $(k_L-k_R)^2+4k_Lk_R=(k_L+k_R)^2$. Además, si $V_0\to0$, $k_R\to k_L$ y quedan $T=1$ y $R=0$.

**Error común.** Responder 0 porque $E>V_0$. Una partícula clásica pasaría siempre, pero una onda se refleja en parte cuando cambia su número de onda.
