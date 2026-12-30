---
title: Gas ideal ultrarrelativista
topics: [ensembles]
---

# pt

Considere um gás composto por $N$ partículas ultrarrelativísticas (de forma que sua energia $\varepsilon$ possa ser escrita como $\varepsilon=cp$, onde $p$ é o seu momento linear) confinado em um recipiente de volume $V$ e a temperatura $T$. Suponha que as partículas sejam indistinguíveis e não interagentes, e que sua energia térmica seja suficientemente alta para desprezar efeitos quânticos.

(a) Mostre que a função de partição do gás é $Z=\dfrac{(8\pi V)^N}{N!\,(hc/k_BT)^{3N}}$, onde $h$ é a constante de Planck, $c$ é a velocidade da luz no vácuo e $k_B$ é a constante de Boltzmann.

(b) Determine a pressão do gás.

(c) Calcule a entropia do gás.

(d) Determine a energia interna do gás.

# es

Considera un gas compuesto por $N$ partículas ultrarrelativistas (de forma que su energía $\varepsilon$ se pueda escribir como $\varepsilon=cp$, donde $p$ es su momento lineal) confinado en un recipiente de volumen $V$ y a temperatura $T$. Supón que las partículas son indistinguibles y no interactúan, y que su energía térmica es suficientemente alta para despreciar efectos cuánticos.

(a) Muestra que la función de partición del gas es $Z=\dfrac{(8\pi V)^N}{N!\,(hc/k_BT)^{3N}}$, donde $h$ es la constante de Planck, $c$ es la velocidad de la luz en el vacío y $k_B$ es la constante de Boltzmann.

(b) Determina la presión del gas.

(c) Calcula la entropía del gas.

(d) Determina la energía interna del gas.

# pistas

(a) Integra $e^{-cp/k_BT}$ en coordenadas esféricas de momento. $\displaystyle\int_0^\infty u^2e^{-u}du=2$.

(b) $F=-k_BT\ln Z$ y $P=-\bigg(\dfrac{\partial F}{\partial V}\bigg)_{T,N}$.

(c) $S=-\bigg(\dfrac{\partial F}{\partial T}\bigg)_{V,N}$. Usa $\ln N!\approx N\ln N-N$.

(d) $U=F+TS$, o deriva $\ln Z$ respecto a $\beta$.

# resultados

(a) Tu respuesta debe incluir:

- $Z=\dfrac{Z_1^N}{N!}$
- $Z_1=\dfrac V{h^3}\displaystyle\int_0^\infty4\pi p^2e^{-cp/k_BT}dp$

(b) $P=\dfrac{Nk_BT}V$

(c) $S=Nk_B\bigg\{\ln\bigg[\dfrac{8\pi V}N\bigg(\dfrac{k_BT}{hc}\bigg)^3\bigg]+4\bigg\}$

(d) $U=3Nk_BT$

# solución

(a) **Una partícula.** La integral en la posición da $V$:

$$Z_1=\frac V{h^3}\int_0^\infty4\pi p^2\,e^{-cp/k_BT}dp$$

**Cambio de variable.** Con $u=cp/k_BT$:

$$Z_1=\frac{4\pi V}{h^3}\bigg(\frac{k_BT}c\bigg)^3\int_0^\infty u^2e^{-u}du$$

$$Z_1=8\pi V\bigg(\frac{k_BT}{hc}\bigg)^3$$

**$N$ partículas.** No interactúan y son indistinguibles:

$$Z=\frac{Z_1^N}{N!}=\frac{(8\pi V)^N}{N!\,(hc/k_BT)^{3N}}$$

(b) **Energía libre.** Con $\ln N!\approx N\ln N-N$:

$$F=-k_BT\ln Z=-Nk_BT\bigg[\ln\frac{Z_1}N+1\bigg]$$

**Presión.** $Z_1$ es proporcional a $V$:

$$P=-\bigg(\frac{\partial F}{\partial V}\bigg)_{T,N}=\frac{Nk_BT}V$$

Es la ecuación del gas ideal: no depende de la relación entre $\varepsilon$ y $p$.

(c) **Entropía.** $Z_1$ es proporcional a $T^3$, así que $T\,\partial\ln Z_1/\partial T=3$:

$$S=-\bigg(\frac{\partial F}{\partial T}\bigg)_{V,N}=Nk_B\bigg[\ln\frac{Z_1}N+1\bigg]+3Nk_B$$

$$S=Nk_B\bigg\{\ln\bigg[\frac{8\pi V}N\bigg(\frac{k_BT}{hc}\bigg)^3\bigg]+4\bigg\}$$

(d) **Energía interna.**

$$U=F+TS=3Nk_BT$$

Es el doble que en un gas monoatómico no relativista. Con (b), $PV=U/3$, la misma relación que en un gas de fotones.
