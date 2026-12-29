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

# errores

1. Divide una potencia por área entre $\kB$, y eso no tiene unidades de temperatura. La radiación de un cuerpo negro depende de $\sigma T^4$.
2. Divide entre $\kB$ la intensidad que llega al planeta, $P/4\pi R^2$. Eso no tiene unidades de temperatura: hace falta $\sigma T^4$.
3. También usa $\kB$ en lugar de $\sigma T^4$, y no tiene unidades de temperatura.
4. Pierde el 16 y da el doble de la temperatura. Falta un 4 de la esfera $4\pi R^2$ en que se reparte $P$, y otro porque el planeta absorbe en $\pi r^2$ y emite en $4\pi r^2$.

# solución
En equilibrio térmico la temperatura no cambia, así que el planeta emite tanta potencia como absorbe. Sea $r$ el radio del planeta, que no conocemos.

**Lo que absorbe.** La potencia $P$ de la estrella se reparte sobre una esfera de radio $R$. A la distancia del planeta, cada unidad de área recibe $P/(4\pi R^2)$. Vista desde la estrella, la esfera del planeta tapa un disco de área $\pi r^2$, y como cuerpo negro absorbe todo lo que le llega:

$$P_{\text{abs}}=\frac{P}{4\pi R^2}\,\pi r^2$$

**Lo que emite.** La ley de Stefan-Boltzmann da $\sigma T^4$ por unidad de área, y emite por toda su superficie:

$$P_{\text{em}}=4\pi r^2\,\sigma T^4$$

**El equilibrio.** Igualamos las dos. El factor $\pi r^2$ se cancela, y por eso el radio del planeta no importa:

$$\frac{P}{4\pi R^2}=4\sigma T^4$$

Dividimos entre $4\sigma$ y sacamos la raíz cuarta:

$$T^4=\frac{P}{16\pi\sigma R^2}\quad\Rightarrow\quad T=\left(\frac{P}{16\pi\sigma R^2}\right)^{1/4}$$

**Comprobación.** Para la Tierra, con $P\approx3{,}8\times10^{26}\un{W}$ y $R\approx1{,}5\times10^{11}\un{m}$, sale $T\approx280\un{K}$, un valor razonable.

**Atajo.** Las opciones con $\kB$ no tienen las unidades correctas: $\kB T$ es una energía, no una potencia por área. Quedan dos, que se distinguen por el factor 16.
