---
title: Entropía de un gas ideal clásico
topics: [ensembles]
---

# pt

Considere um gás monoatômico clássico constituído por $N$ átomos não interagentes de massa $m$ confinados num recipiente de volume $V$, à temperatura $T$. A hamiltoniana corespondente a um átomo é dada por $\mathcal H=(p_x^2+p_y^2+p_z^2)/2m$.

(a) Mostre que a função de partição canônica atômica é $\zeta=V/\lambda^3$, onde $\lambda=h/\sqrt{2\pi mk_BT}$ é o comprimento de onda térmico de de Broglie.

(b) Utilizando $\zeta$ do item anterior, obtenha a função de partição $Z$ do sistema e a energia livre de Helmholtz $F$. Obtenha, também, a energia livre por átomo $f=F/N$ no limite termodinâmico $N\to\infty$, $V\to\infty$, $v=V/N$ fixo.

(c) Obtenha a energia interna $U$ e a pressão $p$ do gás.

(d) Calcule a entropia por átomo no limite termodinâmico.

# es

Considera un gas monoatómico clásico formado por $N$ átomos que no interactúan, de masa $m$, confinados en un recipiente de volumen $V$, a temperatura $T$. El hamiltoniano de un átomo es $\mathcal H=(p_x^2+p_y^2+p_z^2)/2m$.

(a) Muestra que la función de partición canónica atómica es $\zeta=V/\lambda^3$, donde $\lambda=h/\sqrt{2\pi mk_BT}$ es la longitud de onda térmica de De Broglie.

(b) Con $\zeta$ del ítem anterior, obtén la función de partición $Z$ del sistema y la energía libre de Helmholtz $F$. Obtén también la energía libre por átomo $f=F/N$ en el límite termodinámico $N\to\infty$, $V\to\infty$, $v=V/N$ fijo.

(c) Obtén la energía interna $U$ y la presión $p$ del gas.

(d) Calcula la entropía por átomo en el límite termodinámico.

# pistas

(a) Integra $e^{-\mathcal H/k_BT}/h^3$ sobre posiciones y momentos. Son tres gaussianas iguales.

(b) Los átomos son indistinguibles. Usa $\ln N!\approx N\ln N-N$.

(c) $U=-\partial\ln Z/\partial\beta$ y $p=-(\partial F/\partial V)_T$.

(d) Usa $s=-(\partial f/\partial T)_v$ o $s=(u-f)/T$.

# resultados

(a) Tu respuesta debe integrar sobre posiciones y momentos con una celda $h^3$, y usar $\displaystyle\int_{-\infty}^\infty e^{-p^2/2mk_BT}dp=\sqrt{2\pi mk_BT}$

(b) En el límite termodinámico:

- $Z=\dfrac1{N!}\bigg(\dfrac V{\lambda^3}\bigg)^N$
- $F=-Nk_BT\bigg[\ln\dfrac V{N\lambda^3}+1\bigg]$
- $f=-k_BT\bigg[\ln\dfrac v{\lambda^3}+1\bigg]$

(c) $U=\dfrac32Nk_BT$ y $p=\dfrac{Nk_BT}V$

(d) $s=k_B\bigg[\ln\dfrac v{\lambda^3}+\dfrac52\bigg]$

# solución

(a) **Integral en el espacio de fases.** Con una celda de tamaño $h^3$:

$$\zeta=\frac1{h^3}\int d^3r\int e^{-(p_x^2+p_y^2+p_z^2)/2mk_BT}\,d^3p$$

La integral sobre posiciones da $V$. La de momentos es el producto de tres gaussianas iguales:

$$\int_{-\infty}^\infty e^{-p_x^2/2mk_BT}\,dp_x=\sqrt{2\pi mk_BT}$$

$$\zeta=\frac V{h^3}(2\pi mk_BT)^{3/2}=\frac V{\lambda^3}$$

(b) **Función de partición.** Los átomos no interactúan y son indistinguibles:

$$Z=\frac{\zeta^N}{N!}=\frac1{N!}\bigg(\frac V{\lambda^3}\bigg)^N$$

**Energía libre.** Con $F=-k_BT\ln Z$ y $\ln N!\approx N\ln N-N$:

$$F=-k_BT\bigg[N\ln\frac V{\lambda^3}-N\ln N+N\bigg]$$

$$F=-Nk_BT\bigg[\ln\frac V{N\lambda^3}+1\bigg]$$

**Por átomo.** Con $v=V/N$:

$$f=-k_BT\bigg[\ln\frac v{\lambda^3}+1\bigg]$$

(c) **Energía interna.** Como $\lambda\propto\beta^{1/2}$, $\ln Z$ depende de $\beta$ solo a través de $-\frac{3N}2\ln\beta$:

$$U=-\frac{\partial\ln Z}{\partial\beta}=\frac{3N}{2\beta}=\frac32Nk_BT$$

**Presión.** $F$ depende de $V$ a través de $-Nk_BT\ln V$:

$$p=-\bigg(\frac{\partial F}{\partial V}\bigg)_T=\frac{Nk_BT}V$$

Es la ecuación de estado del gas ideal.

(d) La energía por átomo es $u=\frac32k_BT$, y $f=u-Ts$:

$$s=\frac{u-f}T=\frac32k_B+k_B\bigg[\ln\frac v{\lambda^3}+1\bigg]$$

$$s=k_B\bigg[\ln\frac v{\lambda^3}+\frac52\bigg]$$

Es la fórmula de Sackur-Tetrode. Depende de $v$ y no de $V$ gracias al factor $1/N!$.
