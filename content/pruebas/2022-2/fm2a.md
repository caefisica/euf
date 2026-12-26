---
title: Transición entre niveles vecinos muy altos del He⁺
topics: [atomos]
paper: true
---
# pt
Um íon $\mathrm{He^+}$ ($Z=2$) se encontra em um estado de energia elevada, $n\gg1$, onde $n$ é o número quântico principal. Qual é, aproximadamente, a energia do fóton emitido na transição $n\to(n-1)$?

- [x] $\dfrac{1{,}09\times10^2}{n^3}\un{eV}$
- [ ] $\dfrac{5{,}44\times10^1}{n^3}\un{eV}$
- [ ] $\dfrac{1{,}36\times10^1}{n^3}\un{eV}$
- [ ] $\dfrac{7{,}40\times10^2}{n^3}\un{eV}$
- [ ] $\dfrac{3{,}70\times10^2}{n^3}\un{eV}$

# es
Un ion $\mathrm{He^+}$ ($Z=2$) está en un estado de energía elevada, $n\gg1$, donde $n$ es el número cuántico principal. ¿Cuál es, aproximadamente, la energía del fotón emitido en la transición $n\to(n-1)$?

# pistas
1. Un ion con un solo electrón tiene los niveles del hidrógeno con otra carga nuclear: $E_n=-13{,}6\un{eV}\,\dfrac{Z^2}{n^2}$.
2. La energía del fotón es la diferencia entre dos niveles vecinos.
3. Como $n\gg1$, la diferencia se aproxima con una derivada: $\left|\dfrac{\dd E_n}{\dd n}\right|$.

# solución
Los niveles son $E_n=-13{,}6\un{eV}\,Z^2/n^2$. La energía del fotón es $13{,}6\un{eV}\,Z^2$ por la diferencia

$$\frac{1}{(n-1)^2}-\frac{1}{n^2}=\frac{2n-1}{n^2(n-1)^2}\approx\frac{2}{n^3}$$

En el último paso se usó $n\gg1$. Con $Z^2=4$:

$$E_{\text{fotón}}\approx\frac{2\cdot13{,}6\cdot4}{n^3}\un{eV}\approx\frac{1{,}09\times10^2}{n^3}\un{eV}$$

**Comprobación.** Con $n=100$, la fórmula exacta da $1{,}10\times10^{-4}\un{eV}$ y la aproximada, $1{,}09\times10^{-4}\un{eV}$.

**Error común.** Olvidar el factor 2 de la diferencia da $5{,}44\times10^1/n^3$.
