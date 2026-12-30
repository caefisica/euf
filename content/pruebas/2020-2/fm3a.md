---
title: Energía mínima de un electrón confinado en 1 Å
topics: [cuantos, atomos]
paper: true
---
# pt
Qual é a ordem de grandeza da mínima energia cinética de um elétron confinado a mover-se em uma região unidimensional com comprimento de 1 Å (da ordem do raio atômico)?

Indique a alternativa que **mais se aproxima** do resultado.

- [x] $10^{-18}$ J
- [ ] $10^{-21}$ J
- [ ] $10^{-15}$ J
- [ ] $10^{-12}$ J
- [ ] $10^{-9}$ J

# es
¿Cuál es el orden de magnitud de la mínima energía cinética de un electrón confinado a moverse en una región unidimensional de 1 Å de longitud (del orden del radio atómico)?

Indica la alternativa que **más se aproxima** al resultado.

# pistas
1. Un electrón confinado no puede estar en reposo. El principio de incertidumbre pone un mínimo a su momento.
2. Toma $p\sim\hbar/L$ y $K=p^2/(2m)$. Las alternativas están separadas por factores de mil, así que basta una estimación.

# errores

1. Son unos $0{,}006\un{eV}$. El principio de incertidumbre no permite tan poca energía en una región de $10^{-10}\un m$.
2. Es la energía de un fotón con esa longitud de onda, $\frac{hc}L$. El electrón tiene masa, y su energía cinética es $\frac{p^2}{2m}$.
3. Son unos $6\un{MeV}$, más que la energía en reposo del electrón. Un electrón atómico tiene unos pocos eV o decenas de eV.
4. Son unos $6\un{GeV}$, una energía de acelerador de partículas. Un electrón atómico tiene unos pocos eV o decenas de eV.

# solución
**La idea.** Un electrón confinado en una región de ancho $L$ no puede tener momento cero. Su posición tiene una incertidumbre $\Delta x$ de hasta $L$, y el principio de incertidumbre pide

$$\Delta x\,\Delta p\ge\frac\hbar2$$

Se piden órdenes de magnitud, así que se toma $p\sim\dfrac\hbar L$ sin cuidar los factores cercanos a 1.

**El momento.** Con $L=10^{-10}\un{m}$:

$$p\sim\frac\hbar L\approx\frac{1{,}05\times10^{-34}}{10^{-10}}\approx10^{-24}\un{kg\,m/s}$$

**La energía.** Con la masa del electrón, $m=9{,}1\times10^{-31}\un{kg}$:

$$K\sim\frac{p^2}{2m}\approx\frac{(1{,}05\times10^{-24})^2}{2(9{,}1\times10^{-31})}\un{J}\approx6\times10^{-19}\un{J}$$

Las opciones van de mil en mil. La más cercana es $10^{-18}\un{J}$.

**Comprobación.** El modelo del pozo infinito da un valor preciso para la energía mínima:

$$E_1=\frac{h^2}{8mL^2}\approx\frac{(6{,}6\times10^{-34})^2}{8(9{,}1\times10^{-31})(10^{-10})^2}\un{J}$$

Son $6\times10^{-18}\un{J}$. El número cambia, pero la opción más cercana sigue siendo $10^{-18}\un{J}$. Equivale a unos eV o decenas de eV, la escala de las energías atómicas.

**Error común.** Confundir la energía con la de un fotón, $hc/L\approx2\times10^{-15}\un{J}$. El electrón tiene masa y se mueve mucho más lento que la luz.
