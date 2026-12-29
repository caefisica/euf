---
title: Transición entre niveles vecinos muy altos del Li²⁺
topics: [atomos]
paper: true
---
# pt
Um íon $\mathrm{Li^{2+}}$ ($Z=3$) se encontra em um estado de energia elevada, $n\gg1$, onde $n$ é o número quântico principal. Qual é, aproximadamente, a energia do fóton absorvido na transição $n\to(n+1)$?

- [x] $\dfrac{2{,}45\times10^2}{n^3}\un{eV}$
- [ ] $\dfrac{1{,}22\times10^1}{n^3}\un{eV}$
- [ ] $\dfrac{1{,}36\times10^1}{n^3}\un{eV}$
- [ ] $\dfrac{3{,}70\times10^2}{n^3}\un{eV}$
- [ ] $\dfrac{1{,}85\times10^2}{n^3}\un{eV}$

# es
Un ion $\mathrm{Li^{2+}}$ ($Z=3$) está en un estado de energía elevada, $n\gg1$, donde $n$ es el número cuántico principal. ¿Cuál es, aproximadamente, la energía del fotón absorbido en la transición $n\to(n+1)$?

# pistas
1. Un ion con un solo electrón tiene los niveles del hidrógeno con otra carga nuclear: $E_n=-13{,}6\un{eV}\,\dfrac{Z^2}{n^2}$.
2. La energía del fotón es la diferencia entre dos niveles vecinos.
3. Como $n\gg1$, la diferencia se aproxima con una derivada: $\left|\dfrac{\dd E_n}{\dd n}\right|$.

# errores

1. Es veinte veces menor. Olvidar el factor 2 de la diferencia daría $122$, y aquí además falta un factor 10.
2. Usa $Z=1$, como si fuera hidrógeno, y olvida el factor 2 de la diferencia.
3. Eleva al cuadrado los $13{,}6\un{eV}$ y no el $Z$. El factor correcto es $2\cdot13{,}6\,Z^2$.
4. Es $13{,}6^2$. Lo que va al cuadrado es $Z$, y falta el factor 2 de la diferencia.

# solución
El fotón aporta la diferencia de energía entre los dos niveles. El $\mathrm{Li^{2+}}$ tiene un solo electrón, así que sus niveles son los del hidrógeno multiplicados por $Z^2$:

$$E_n=-13{,}6\un{eV}\,\frac{Z^2}{n^2}$$

**La energía del fotón.** El ion sube de $n$ a $n+1$:

$$E_{\text{fotón}}=E_{n+1}-E_n=13{,}6\un{eV}\,Z^2\left[\frac1{n^2}-\frac1{(n+1)^2}\right]$$

**La diferencia.** Llevamos las dos fracciones a un denominador común:

$$\frac{1}{n^2}-\frac{1}{(n+1)^2}=\frac{(n+1)^2-n^2}{n^2(n+1)^2}=\frac{2n+1}{n^2(n+1)^2}$$

**La aproximación.** Con $n\gg1$, el 1 no cuenta frente a $n$. El numerador es casi $2n$ y el denominador, casi $n^4$:

$$\frac{2n+1}{n^2(n+1)^2}\approx\frac{2n}{n^4}=\frac2{n^3}$$

**El resultado.** Con $Z=3$, $Z^2=9$:

$$E_{\text{fotón}}\approx\frac{2\cdot13{,}6\cdot9}{n^3}\un{eV}=\frac{244{,}8}{n^3}\un{eV}$$

$$E_{\text{fotón}}\approx\frac{2{,}45\times10^2}{n^3}\un{eV}$$

**Comprobación.** Con $n=100$, la fórmula exacta da $2{,}41\times10^{-4}\un{eV}$ y la aproximada, $2{,}45\times10^{-4}\un{eV}$.

**Error común.** Usar $Z$ en lugar de $Z^2$. Los niveles de un ion con un solo electrón se multiplican por $Z^2=9$, no por 3.
