---
title: Compresión de un gas diatómico con T ∝ Vˣ
topics: [procesos]
paper: true
---
# pt
Um gás ideal diatômico é descrito pelas equações

$$pV=nRT\qquad\text{e}\qquad U=\frac52nRT$$

onde $n$ é o número de moles e $R$ é a constante universal dos gases. Em determinados processos de compressão, a temperatura e o volume do gás variam de um estado inicial dado por $(T_0,V_0)$ até um estado qualquer dado por $(T,V)$ obedecendo a relação

$$T=\left(\frac{V}{V_0}\right)^xT_0$$

onde $x$ é uma constante não nula. O trabalho $W$ realizado pelo gás num processo desse tipo para um valor genérico de $x$, ao ser comprimido a partir de $(T_0,V_0)$ até o volume final $V_1$, e o valor de $x$ tal que o calor transferido para o gás no mesmo processo seja nulo são dados por

- [x] $W=\dfrac{nRT_0}{x}\left[\left(\dfrac{V_1}{V_0}\right)^x-1\right]$ e $x=-\dfrac25$
- [ ] $W=\dfrac{nRT_0}{2}$ e $x=-1$
- [ ] $W=\dfrac{nRT_0}{2}\ln\dfrac{V_1}{V_0}$ e $x=-\dfrac29$
- [ ] $W=\dfrac{nRT_0}{x}\left[\left(\dfrac{V_1}{V_0}\right)^x-1\right]$ e $x=-\dfrac23$
- [ ] $W=\dfrac{nRT_0}{3x}\left[\left(\dfrac{V_1}{V_0}\right)^{3x}-1\right]$ e $x=0$

# es
Un gas ideal diatómico se describe con las ecuaciones

$$pV=nRT\qquad\text{y}\qquad U=\frac52nRT$$

donde $n$ es el número de moles y $R$ es la constante universal de los gases. En ciertos procesos de compresión, la temperatura y el volumen del gas varían desde un estado inicial $(T_0,V_0)$ hasta un estado cualquiera $(T,V)$ según la relación

$$T=\left(\frac{V}{V_0}\right)^xT_0$$

donde $x$ es una constante no nula. El trabajo $W$ que realiza el gas en un proceso de este tipo para un valor genérico de $x$, al comprimirse desde $(T_0,V_0)$ hasta el volumen final $V_1$, y el valor de $x$ para el que el calor transferido al gas en ese proceso es nulo son

- [x] $W=\dfrac{nRT_0}{x}\left[\left(\dfrac{V_1}{V_0}\right)^x-1\right]$ y $x=-\dfrac25$
- [ ] $W=\dfrac{nRT_0}{2}$ y $x=-1$
- [ ] $W=\dfrac{nRT_0}{2}\ln\dfrac{V_1}{V_0}$ y $x=-\dfrac29$
- [ ] $W=\dfrac{nRT_0}{x}\left[\left(\dfrac{V_1}{V_0}\right)^x-1\right]$ y $x=-\dfrac23$
- [ ] $W=\dfrac{nRT_0}{3x}\left[\left(\dfrac{V_1}{V_0}\right)^{3x}-1\right]$ y $x=0$

# pistas
1. El trabajo del gas es $W=\displaystyle\int p\,\dd V$. Escribe $p$ solo en función de $V$ con las dos relaciones del enunciado.
2. Si $Q=0$, la primera ley da $\Delta U=-W$.
3. Escribe $\Delta U$ con $T_1-T_0$ y compáralo con $W$: aparece el mismo corchete.

# solución
La presión a lo largo del proceso es

$$p=\frac{nRT}{V}=\frac{nRT_0}{V_0^x}\,V^{x-1}$$

El trabajo que hace el gas es

$$W=\frac{nRT_0}{V_0^x}\int_{V_0}^{V_1}V^{x-1}\,\dd V$$

$$W=\frac{nRT_0}{x}\left[\left(\frac{V_1}{V_0}\right)^x-1\right]$$

La energía interna cambia en

$$\Delta U=\frac52nR(T_1-T_0)=\frac52nRT_0\left[\left(\frac{V_1}{V_0}\right)^x-1\right]$$

El calor recibido es $Q=\Delta U+W$:

$$Q=nRT_0\left(\frac52+\frac1x\right)\left[\left(\frac{V_1}{V_0}\right)^x-1\right]$$

Es nulo cuando $\dfrac1x=-\dfrac52$, o sea $x=-\dfrac25$.

**Comprobación.** En una adiabática $TV^{\gamma-1}$ es constante, así que $x=1-\gamma$. Con $\gamma=7/5$ queda $x=-2/5$. Además, al comprimir ($V_1<V_0$) el corchete es positivo y $x$ negativo: $W<0$, porque el gas recibe trabajo.

**Error común.** El valor $x=-2/3$ es el de un gas monoatómico, con $U=\frac32nRT$. Aquí el gas es diatómico y guarda más energía a la misma temperatura.
