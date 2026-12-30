---
title: Oscilador amortiguado soltado desde el reposo
topics: [oscilaciones]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão sob a ação das forças

$$F_1=-kx\qquad\text{e}\qquad F_2=-2mbv,$$

onde $k$ e $b$ são constantes positivas e $x$ e $v$ são a posição e a velocidade da partícula, respectivamente. Considere que no instante inicial a partícula está em repouso na posição $x_0>0$ e que a função $x(t)$ descreve a posição da partícula em função do tempo.

Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Para $b=\sqrt{k/(2m)}$, o movimento da partícula está restrito à região $0\le x(t)\le x_0$.
II. Para $b=0$, a energia mecânica total da partícula é uma constante do movimento.
III. Para $b=\sqrt{2k/m}$, o movimento da partícula está restrito à região $0\le x(t)\le x_0$.

- [x] Apenas as afirmações II e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de las fuerzas

$$F_1=-kx\qquad\text{y}\qquad F_2=-2mbv,$$

donde $k$ y $b$ son constantes positivas, y $x$ y $v$ son la posición y la velocidad de la partícula. En el instante inicial la partícula está en reposo en la posición $x_0>0$, y la función $x(t)$ describe su posición en función del tiempo.

Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. Para $b=\sqrt{k/(2m)}$, el movimiento de la partícula está restringido a la región $0\le x(t)\le x_0$.
II. Para $b=0$, la energía mecánica total de la partícula es una constante del movimiento.
III. Para $b=\sqrt{2k/m}$, el movimiento de la partícula está restringido a la región $0\le x(t)\le x_0$.

- [x] Solo las afirmaciones II y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.

# pistas
1. Escribe la ecuación de movimiento como $\ddot x+2b\dot x+\omega_0^2x=0$, con $\omega_0^2=k/m$.
2. Compara $b$ con $\omega_0$. Si $b<\omega_0$ la partícula oscila; si $b\ge\omega_0$, no.
3. Quedarse en $0\le x\le x_0$ significa volver al equilibrio sin cruzar el origen.

# errores

1. La I es falsa: $b=\frac{\omega_0}{\sqrt2}$ es menor que $\omega_0$, así que la partícula oscila y pasa a $x<0$. La II y la III son verdaderas.
2. Falta la III. $b=\sqrt2\,\omega_0$ es mayor que $\omega_0$: el movimiento es sobreamortiguado y vuelve a cero sin cruzarlo.
3. Falta la II. Con $b=0$ solo actúa el resorte, y la energía mecánica se conserva.
4. La I es falsa: el valor crítico es $b=\omega_0$, y $\frac{\omega_0}{\sqrt2}$ no llega. La partícula oscila y pasa a $x<0$. Además, falta la III.

# solución
**La ecuación.** La segunda ley es $m\ddot x=-kx-2mb\dot x$. Se divide entre $m$ y se define $\omega_0=\sqrt{k/m}$:

$$\ddot x+2b\dot x+\omega_0^2x=0$$

Se prueba $x=\ee^{\lambda t}$, que da $\lambda^2+2b\lambda+\omega_0^2=0$. Las raíces son

$$\lambda=-b\pm\sqrt{b^2-\omega_0^2}$$

El signo de $b^2-\omega_0^2$ decide el tipo de movimiento.

**Afirmación I: falsa.** Aquí $b^2=\dfrac k{2m}=\dfrac{\omega_0^2}2$, menor que $\omega_0^2$. Las raíces son complejas y el movimiento es subamortiguado. La partícula oscila con amplitud decreciente y pasa a $x<0$.

**Afirmación II: verdadera.** Con $b=0$ solo queda la fuerza del resorte, que es conservativa.

**Afirmación III: verdadera.** Aquí $b^2=\dfrac{2k}m=2\omega_0^2$, mayor que $\omega_0^2$. El movimiento es sobreamortiguado. Con $\sqrt{b^2-\omega_0^2}=\omega_0$, las raíces son $-\alpha$ y $-\beta$, donde

$$\alpha=(\sqrt2-1)\omega_0,\qquad\beta=(\sqrt2+1)\omega_0$$

La solución general es $x=A\ee^{-\alpha t}+B\ee^{-\beta t}$. Las condiciones iniciales $x(0)=x_0$ y $\dot x(0)=0$ dan

$$A+B=x_0,\qquad\alpha A+\beta B=0$$

De la segunda, $B=-\dfrac\alpha\beta A$. En la primera, $A=\dfrac{\beta x_0}{\beta-\alpha}$ y $B=-\dfrac{\alpha x_0}{\beta-\alpha}$:

$$x(t)=x_0\,\frac{\beta\,\ee^{-\alpha t}-\alpha\,\ee^{-\beta t}}{\beta-\alpha}$$

Como $\beta>\alpha$, también $\ee^{-\alpha t}\ge\ee^{-\beta t}$, y el numerador siempre es positivo. La partícula no cruza el origen. Para ver que no pasa de $x_0$, se deriva:

$$\dot x(t)=-x_0\,\frac{\alpha\beta}{\beta-\alpha}\left(\ee^{-\alpha t}-\ee^{-\beta t}\right)$$

Vale 0 en $t=0$ y después es siempre negativa. Entonces $x(t)$ solo baja, de $x_0$ hacia 0.

**Comprobación.** En $t=0$, la fórmula de $x(t)$ da $x_0\dfrac{\beta-\alpha}{\beta-\alpha}=x_0$. Además $\alpha\beta=(2-1)\omega_0^2=\omega_0^2$ y $\alpha+\beta=2\sqrt2\,\omega_0=2b$, como pide la ecuación de $\lambda$.

**Error común.** Comparar $2b$ con $\omega_0$. El coeficiente de $\dot x$ es $2b$, y el valor crítico es $b=\omega_0$.
