---
title: Potencia de una estrella a partir de la temperatura de un planeta
topics: [cuantos]
paper: true
---
# pt
Um planeta cuja temperatura média é $T$ descreve uma órbita circular de raio $R$ em torno de uma estrela. Suponha que o planeta possa ser tratado aproximadamente como um corpo negro de formato esférico em equilíbrio térmico. Sendo $\kB$ a constante de Boltzmann e $\sigma$ a constante de Stefan–Boltzmann, a potência irradiada pela estrela é:

- [x] $16\pi\sigma R^2T^4$
- [ ] $\dfrac{\pi}{4}R^2\kB T$
- [ ] $4\pi R^2\kB T$
- [ ] $\pi R^2\kB T$
- [ ] $\pi\sigma R^2T^4$

# es
Un planeta cuya temperatura media es $T$ describe una órbita circular de radio $R$ alrededor de una estrella. Supón que el planeta se puede tratar aproximadamente como un cuerpo negro esférico en equilibrio térmico. Si $\kB$ es la constante de Boltzmann y $\sigma$ es la constante de Stefan-Boltzmann, la potencia irradiada por la estrella es:

# pistas
1. En equilibrio, el planeta emite tanta potencia como la que absorbe.
2. A la distancia $R$, la potencia $P$ de la estrella se reparte sobre una esfera de área $4\pi R^2$.
3. El planeta, de radio $r$, intercepta la luz con su sección $\pi r^2$, pero emite por toda su superficie, $4\pi r^2$.

# errores

1. Usa $\kB T$, que es una energía, y el resultado no tiene unidades de potencia. La radiación de un cuerpo negro depende de $\sigma T^4$.
2. Usa el área correcta de la esfera, $4\pi R^2$, pero la multiplica por $\kB T$, que no es una potencia por área.
3. También usa $\kB T$ en lugar de $\sigma T^4$, y no tiene unidades de potencia.
4. Pierde el 16. Falta un 4 de la esfera $4\pi R^2$ en que se reparte $P$, y otro porque el planeta absorbe en $\pi r^2$ y emite en $4\pi r^2$.

# solución
En equilibrio térmico la temperatura no cambia, así que el planeta emite tanta potencia como absorbe. Sean $P$ la potencia de la estrella, que buscamos, y $r$ el radio del planeta, que no conocemos.

**Lo que absorbe.** La potencia $P$ de la estrella se reparte sobre una esfera de radio $R$. A la distancia del planeta, cada unidad de área recibe $P/(4\pi R^2)$. Vista desde la estrella, la esfera del planeta tapa un disco de área $\pi r^2$, y como cuerpo negro absorbe todo lo que le llega:

$$P_{\text{abs}}=\frac{P}{4\pi R^2}\,\pi r^2$$

**Lo que emite.** La ley de Stefan-Boltzmann da $\sigma T^4$ por unidad de área, y emite por toda su superficie:

$$P_{\text{em}}=4\pi r^2\,\sigma T^4$$

**El equilibrio.** Igualamos las dos. El factor $\pi r^2$ se cancela, y por eso el radio del planeta no importa:

$$\frac{P}{4\pi R^2}=4\sigma T^4$$

Multiplicamos por $4\pi R^2$:

$$P=16\pi\sigma R^2T^4$$

**Comprobación.** Para la Tierra, con $T\approx280\un{K}$ y $R\approx1{,}5\times10^{11}\un{m}$, sale $P\approx4\times10^{26}\un{W}$, la potencia del Sol.

**Atajo.** Las opciones con $\kB$ no tienen las unidades correctas: $\kB T$ es una energía, no una potencia por área. Quedan dos, que se distinguen por el factor 16.
