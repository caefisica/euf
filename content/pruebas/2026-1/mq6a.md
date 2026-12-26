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

# solución
La función de onda y su derivada son continuas en $x=0$:

$$A+B=C$$

$$k_L(A-B)=k_RC$$

Al resolver,

$$\frac BA=\frac{k_L-k_R}{k_L+k_R},\qquad\frac CA=\frac{2k_L}{k_L+k_R}$$

El flujo de una onda plana es $\dfrac{\hbar k}m$ por su amplitud al cuadrado. La transmisión es el flujo que pasa entre el flujo que llega:

$$T=\frac{k_R|C|^2}{k_L|A|^2}=\frac{k_R}{k_L}\,\frac{4k_L^2}{(k_L+k_R)^2}$$

$$T=\frac{4k_Lk_R}{(k_L+k_R)^2}$$

**Comprobación.** La reflexión es $R=|B/A|^2$. Se cumple $R+T=1$, porque $(k_L-k_R)^2+4k_Lk_R=(k_L+k_R)^2$. Además, si $V_0\to0$, $k_R\to k_L$ y quedan $T=1$ y $R=0$.

**Error común.** Usar $T=|C/A|^2$ sin el factor $k_R/k_L$. Sale $\dfrac{4k_L^2}{(k_L+k_R)^2}$, que es mayor que 1 cuando $k_L>k_R$.
