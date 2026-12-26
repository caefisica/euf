---
title: Temperatura de un planeta que gira alrededor de una estrella
topics: [cuantos]
paper: true
---
# pt
Um planeta descreve uma órbita circular de raio $R$ em torno de uma estrela cuja potência irradiada é $P$. Suponha que o planeta possa ser tratado aproximadamente como um corpo negro de formato esférico em equilíbrio térmico. Sendo $\kB$ a constante de Boltzmann e $\sigma$ a constante de Stefan–Boltzmann, a temperatura desse planeta é:

- [x] $\left(\dfrac{P}{16\pi\sigma R^2}\right)^{\frac14}$
- [ ] $\dfrac{4P}{\pi\kB R^2}$
- [ ] $\dfrac{P}{4\pi\kB R^2}$
- [ ] $\dfrac{P}{\pi\kB R^2}$
- [ ] $\left(\dfrac{P}{\pi\sigma R^2}\right)^{\frac14}$

# es
Un planeta describe una órbita circular de radio $R$ alrededor de una estrella que irradia una potencia $P$. Supón que el planeta se puede tratar aproximadamente como un cuerpo negro esférico en equilibrio térmico. Si $\kB$ es la constante de Boltzmann y $\sigma$ es la constante de Stefan-Boltzmann, la temperatura de ese planeta es:

# pistas
1. En equilibrio, el planeta emite tanta potencia como la que absorbe.
2. A la distancia $R$, la potencia $P$ de la estrella se reparte sobre una esfera de área $4\pi R^2$.
3. El planeta, de radio $r$, intercepta la luz con su sección $\pi r^2$, pero emite por toda su superficie, $4\pi r^2$.

# solución
Sea $r$ el radio del planeta. La intensidad que le llega es $P/(4\pi R^2)$ y la intercepta con su sección transversal:

$$P_{\text{abs}}=\frac{P}{4\pi R^2}\,\pi r^2$$

Como cuerpo negro emite por toda su superficie:

$$P_{\text{em}}=4\pi r^2\,\sigma T^4$$

En equilibrio las dos son iguales y $r$ se cancela:

$$\frac{P}{16\pi R^2}=\sigma T^4\quad\Rightarrow\quad T=\left(\frac{P}{16\pi\sigma R^2}\right)^{1/4}$$

**Comprobación.** Para la Tierra, con $P\approx3{,}8\times10^{26}\un{W}$ y $R\approx1{,}5\times10^{11}\un{m}$, sale $T\approx280\un{K}$, un valor razonable.

**Atajo.** Las opciones con $\kB$ no tienen las unidades correctas: $\kB T$ es una energía, no una potencia por área. Quedan dos, que se distinguen por el factor 16.
