---
title: Cuatro años luz en tres años de a bordo
topics: [relatividad]
paper: true
---
# pt
Uma nave espacial viaja da Terra até uma estrela localizada a uma distância $D$ do Sol (medida no referencial do Sol), sendo $D$ muito maior que a distância entre a Terra e o Sol. A nave percorre a distância $D$ em um tempo próprio $\Delta t$, com uma velocidade praticamente constante $v$ medida em relação ao Sol.

Sendo $c$ a velocidade da luz no vácuo, indique entre os valores abaixo o que melhor aproxima, com um algarismo significativo, a razão $v/c$ quando $D$ é igual a 4 anos-luz e $\Delta t$ é igual a 3 anos terrestres.

- [x] $0{,}8$
- [ ] $0{,}5$
- [ ] $0{,}6$
- [ ] $0{,}7$
- [ ] $0{,}9$

# es
Una nave espacial viaja de la Tierra a una estrella ubicada a una distancia $D$ del Sol (medida en el referencial del Sol), con $D$ mucho mayor que la distancia entre la Tierra y el Sol. La nave recorre la distancia $D$ en un tiempo propio $\Delta t$, con una velocidad prácticamente constante $v$ medida respecto del Sol.

Si $c$ es la velocidad de la luz en el vacío, indica cuál de los valores de abajo aproxima mejor, con una cifra significativa, la razón $v/c$ cuando $D$ es igual a 4 años luz y $\Delta t$ es igual a 3 años terrestres.

# pistas
1. $\Delta t$ lo mide el reloj de la nave y $D$ se mide en el referencial del Sol. No se pueden dividir directamente.
2. En el referencial del Sol el viaje dura $\gamma\Delta t$, así que $D=v\gamma\Delta t$.
3. Llama $\beta=v/c$ y eleva al cuadrado $\gamma\beta=\dfrac{D}{c\Delta t}$.

# errores

1. A $0{,}5c$ el viaje dura $6{,}9$ años en la nave, más del doble de los $3$ del enunciado.
2. Intercambia los catetos $3$ y $4$. A $0{,}6c$ el viaje dura $5{,}3$ años en la nave, no $3$.
3. A $0{,}7c$ el viaje dura $4{,}1$ años en la nave. Para llegar en $3$ hay que ir más rápido.
4. A $0{,}9c$ el viaje dura solo $1{,}9$ años en la nave, menos que los $3$ del enunciado.

# solución
**Los dos tiempos.** El tiempo propio $\Delta t$ lo mide un reloj de la nave, que está presente en la salida y en la llegada. Visto desde el Sol, ese reloj va lento, y el viaje dura más:

$$\Delta t_{\text{Sol}}=\gamma\,\Delta t,\qquad\gamma=\frac1{\sqrt{1-\beta^2}},\qquad\beta=\frac vc$$

**La distancia.** $D$ también está medida desde el Sol. En ese referencial, distancia y tiempo cumplen $D=v\,\Delta t_{\text{Sol}}$:

$$D=v\gamma\,\Delta t\quad\Rightarrow\quad\frac\beta{\sqrt{1-\beta^2}}=\frac D{c\,\Delta t}$$

Un año luz es $c$ por un año, así que el lado derecho es un número:

$$\frac\beta{\sqrt{1-\beta^2}}=\frac{4}{3}$$

**Despejar $\beta$.** Se eleva al cuadrado y se multiplica en cruz:

$$3^2\beta^2=4^2(1-\beta^2)\quad\Rightarrow\quad\beta^2=\frac{4^2}{3^2+4^2}=\frac{16}{25}$$

$$\beta=\frac45=0{,}8$$

**Comprobación.** Con ese valor, $\gamma=\frac53$. Desde el Sol el viaje dura $\frac{4}{0{,}8}=5$ años, y el reloj de la nave marca $\frac{5}\gamma=3$ años, como dice el enunciado.

**Error común.** Dividir $D$ entre $\Delta t$. Da $\frac43$, una velocidad mayor que la de la luz. El fallo es mezclar una distancia medida desde el Sol con un tiempo medido en la nave.
