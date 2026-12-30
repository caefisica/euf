---
title: Siete años luz en veinticuatro años de a bordo
topics: [relatividad]
paper: true
---
# pt
Uma nave espacial viaja da Terra até uma estrela localizada a uma distância $D$ do Sol (medida no referencial do Sol), sendo $D$ muito maior que a distância entre a Terra e o Sol. A nave percorre a distância $D$ em um tempo próprio $\Delta t$, com uma velocidade praticamente constante $v$ medida em relação ao Sol.

Sendo $c$ a velocidade da luz no vácuo, indique entre os valores abaixo o que melhor aproxima, com um algarismo significativo, a razão $v/c$ quando $D$ é igual a 7 anos-luz e $\Delta t$ é igual a 24 anos terrestres.

- [x] $0{,}3$
- [ ] $0{,}4$
- [ ] $0{,}5$
- [ ] $0{,}6$
- [ ] $0{,}7$

# es
Una nave espacial viaja de la Tierra a una estrella ubicada a una distancia $D$ del Sol (medida en el referencial del Sol), con $D$ mucho mayor que la distancia entre la Tierra y el Sol. La nave recorre la distancia $D$ en un tiempo propio $\Delta t$, con una velocidad prácticamente constante $v$ medida respecto del Sol.

Si $c$ es la velocidad de la luz en el vacío, indica cuál de los valores de abajo aproxima mejor, con una cifra significativa, la razón $v/c$ cuando $D$ es igual a 7 años luz y $\Delta t$ es igual a 24 años terrestres.

# pistas
1. $\Delta t$ lo mide el reloj de la nave y $D$ se mide en el referencial del Sol. No se pueden dividir directamente.
2. En el referencial del Sol el viaje dura $\gamma\Delta t$, así que $D=v\gamma\Delta t$.
3. Llama $\beta=v/c$ y eleva al cuadrado $\gamma\beta=\dfrac{D}{c\Delta t}$.

# errores

1. A $0{,}4c$ el viaje dura $16$ años en la nave, y el enunciado dice $24$.
2. A $0{,}5c$ el viaje dura $12$ años en la nave, la mitad de los $24$ del enunciado.
3. A $0{,}6c$ el viaje dura $9{,}3$ años en la nave, mucho menos que los $24$ del enunciado.
4. A $0{,}7c$ el viaje dura $7{,}1$ años en la nave, mucho menos que los $24$ del enunciado.

# solución
**Los dos tiempos.** El tiempo propio $\Delta t$ lo mide un reloj de la nave, que está presente en la salida y en la llegada. Visto desde el Sol, ese reloj va lento, y el viaje dura más:

$$\Delta t_{\text{Sol}}=\gamma\,\Delta t,\qquad\gamma=\frac1{\sqrt{1-\beta^2}},\qquad\beta=\frac vc$$

**La distancia.** $D$ también está medida desde el Sol. En ese referencial, distancia y tiempo cumplen $D=v\,\Delta t_{\text{Sol}}$:

$$D=v\gamma\,\Delta t\quad\Rightarrow\quad\frac\beta{\sqrt{1-\beta^2}}=\frac D{c\,\Delta t}$$

Un año luz es $c$ por un año, así que el lado derecho es un número:

$$\frac\beta{\sqrt{1-\beta^2}}=\frac{7}{24}$$

**Despejar $\beta$.** Se eleva al cuadrado y se multiplica en cruz:

$$24^2\beta^2=7^2(1-\beta^2)\quad\Rightarrow\quad\beta^2=\frac{7^2}{24^2+7^2}=\frac{49}{625}$$

$$\beta=\frac7{25}=0{,}28\approx0{,}3$$

**Comprobación.** Con ese valor, $\gamma=\frac{25}{24}$. Desde el Sol el viaje dura $\frac{7}{0{,}28}=25$ años, y el reloj de la nave marca $\frac{25}\gamma=24$ años, como dice el enunciado.

**Error común.** Dividir $D$ entre $\Delta t$, que mezcla una distancia medida desde el Sol con un tiempo medido en la nave. Aquí da $\frac7{24}\approx0{,}29$ y se redondea al mismo valor, porque la velocidad es baja. Pero el método es incorrecto: con $D=4$ años luz y $\Delta t=3$ años daría una velocidad mayor que $c$.
