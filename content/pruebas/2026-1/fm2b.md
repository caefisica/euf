---
title: Constante de Hubble a partir del corrimiento al rojo de una galaxia
topics: [relatividad]
paper: true
---
# pt
A Lei de Hubble estabelece que a velocidade de recessão $v$ de uma galáxia é proporcional à sua distância própria $x$ em relação a um observador, sendo expressa por $v=Hx$, onde $H$ é a constante de Hubble. Considere uma galáxia que se afasta da Terra radialmente (ao longo da linha de visada). O desvio para o vermelho (*redshift*) $z$ é definido como $z=f_{\mathrm e}/f_{\mathrm o}-1$, onde $f_{\mathrm e}$ é a frequência da luz emitida no referencial da galáxia e $f_{\mathrm o}$ é a frequência medida pelo receptor na Terra. Adotando o regime relativístico ($v$ comparável à velocidade da luz $c$) e um Universo cujo espaço-tempo é estático, calcule $H$.

- [x] $H=\dfrac{(z+1)^2-1}{(z+1)^2+1}\left(\dfrac cx\right)$.
- [ ] $H=\dfrac{zc}x$.
- [ ] $H=\dfrac{z}{z+2}\left(\dfrac cx\right)$.
- [ ] $H=\dfrac{z}{z+2}\left(\dfrac 1x\right)$.
- [ ] $H=\dfrac zx$.

# es
La ley de Hubble dice que la velocidad de recesión $v$ de una galaxia es proporcional a su distancia propia $x$ respecto de un observador, y se expresa como $v=Hx$, donde $H$ es la constante de Hubble. Considera una galaxia que se aleja de la Tierra en dirección radial (a lo largo de la línea de visión). El corrimiento al rojo (*redshift*) $z$ se define como $z=f_{\mathrm e}/f_{\mathrm o}-1$, donde $f_{\mathrm e}$ es la frecuencia de la luz emitida en el sistema de referencia de la galaxia y $f_{\mathrm o}$ es la frecuencia que mide el receptor en la Tierra. En el régimen relativista ($v$ comparable a la velocidad de la luz $c$) y en un Universo cuyo espacio-tiempo es estático, calcula $H$.

# pistas
1. En un espacio-tiempo estático, el corrimiento viene solo del movimiento de la galaxia: es el efecto Doppler relativista.
2. Si la fuente se aleja con $\beta=v/c$, la frecuencia recibida es $f_{\mathrm o}=f_{\mathrm e}\sqrt{\dfrac{1-\beta}{1+\beta}}$.
3. Escribe $(z+1)^2$ en función de $\beta$, despeja $\beta$ y luego usa $v=Hx$.

# errores
1. Usa $v=zc$, que solo vale si $z\ll1$. Con $z>1$ la galaxia iría más rápido que la luz.
2. Olvida la raíz en la fórmula de Doppler relativista. Con $z\ll1$ daría $v\approx zc/2$, la mitad de lo correcto.
3. Olvida la raíz en la fórmula de Doppler y también el factor $c$. Sin $c$, el resultado no tiene las unidades de $H$, que son el inverso de un tiempo.
4. Le falta el factor $c$: $z/x$ no tiene las unidades de $H$, que son el inverso de un tiempo. Además usa $v=zc$, que solo vale si $z\ll1$.

# solución
El corrimiento al rojo da la velocidad de la galaxia por el efecto Doppler. La ley de Hubble une después esa velocidad con la distancia.

**Efecto Doppler.** En un espacio-tiempo estático, el corrimiento se debe solo al movimiento de la fuente. Si se aleja con $\beta=v/c$, la fórmula relativista da

$$z+1=\frac{f_{\mathrm e}}{f_{\mathrm o}}=\sqrt{\frac{1+\beta}{1-\beta}}$$

**La velocidad.** Elevamos al cuadrado y multiplicamos por $1-\beta$:

$$(z+1)^2(1-\beta)=1+\beta$$

Juntamos los términos con $\beta$ a la derecha:

$$(z+1)^2-1=\beta\left[(z+1)^2+1\right]$$

$$\beta=\frac{(z+1)^2-1}{(z+1)^2+1}$$

**La constante.** Por la ley de Hubble, $H=v/x=\beta c/x$. Entonces

$$H=\frac{(z+1)^2-1}{(z+1)^2+1}\left(\frac cx\right)$$

**Comprobación.** Si $z\ll1$, $(z+1)^2\approx1+2z$ y queda $H\approx zc/x$, el resultado no relativista. Si $z\to\infty$, $v\to c$ y nunca la supera.

**Error común.** Olvidar la raíz en la fórmula de Doppler lleva a $\beta=z/(z+2)$. Con $z\ll1$ eso da $v\approx zc/2$, la mitad de lo correcto.
