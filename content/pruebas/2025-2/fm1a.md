---
title: Detector al doble de distancia
topics: [relatividad]
paper: true
---
# pt
Um acelerador produz um feixe colimado de partículas com velocidade $v=\frac13c$. A vida média dessas partículas é $\tau$ e elas são detectadas em um detetor que se encontra a uma distância $L$ do acelerador. Esse detetor é então movido para uma distância $2L$ do acelerador. Para que a mesma quantidade de partículas por unidade de tempo atinja o detetor, qual deve ser a nova velocidade das partículas no feixe produzido pelo acelerador?

- [x] $\dfrac{1}{\sqrt3}c$.
- [ ] $\dfrac12c$.
- [ ] Impossível, não há como combinar a contração de espaço e a dilatação da vida-média das partículas simultaneamente.
- [ ] $\dfrac{1}{\sqrt2}c$.
- [ ] $\dfrac{1}{\sqrt5}c$.

# es
Un acelerador produce un haz colimado de partículas con velocidad $v=\frac13c$. La vida media de estas partículas es $\tau$, y las detecta un detector que está a una distancia $L$ del acelerador. Luego el detector se mueve a una distancia $2L$ del acelerador. Para que llegue al detector la misma cantidad de partículas por unidad de tiempo, ¿cuál debe ser la nueva velocidad de las partículas del haz que produce el acelerador?

- [x] $\dfrac{1}{\sqrt3}c$.
- [ ] $\dfrac12c$.
- [ ] Imposible, no hay cómo combinar la contracción del espacio y la dilatación de la vida media de las partículas al mismo tiempo.
- [ ] $\dfrac{1}{\sqrt2}c$.
- [ ] $\dfrac{1}{\sqrt5}c$.

# pistas
1. La fracción que sobrevive depende del tiempo de viaje medido en el reloj de las partículas.
2. El tiempo propio del viaje es $t'=\dfrac{L}{\gamma v}$. Debe ser el mismo en los dos casos.
3. Entonces $\gamma v$ tiene que multiplicarse por 2. Con $\beta=v/c$, trabaja con $\gamma\beta=\dfrac{\beta}{\sqrt{1-\beta^2}}$.

# solución
En el laboratorio el viaje dura $L/v$. En el reloj de las partículas dura $L/(\gamma v)$, y la fracción que llega es

$$\frac{N}{N_0}=\ee^{-L/(\gamma v\tau)}$$

Para que no cambie al pasar de $L$ a $2L$, el producto $\gamma\beta$ (con $\beta=v/c$) debe duplicarse.

**Al inicio**, con $\beta=1/3$:

$$\gamma\beta=\frac{1/3}{\sqrt{1-1/9}}=\frac{1}{\sqrt8}$$

**Al final**, debe ser $\gamma'\beta'=\dfrac{2}{\sqrt8}=\dfrac{1}{\sqrt2}$:

$$\frac{\beta'^2}{1-\beta'^2}=\frac12\quad\Rightarrow\quad\beta'^2=\frac13$$

$$v'=\frac{1}{\sqrt3}\,c$$

**Comprobación.** Con $\beta'=1/\sqrt3$, $\gamma'=\sqrt{3/2}$ y $\gamma'\beta'=1/\sqrt2$, el doble de $1/\sqrt8$. Además $v'\approx0{,}58c$ es menor que $\frac23c$, el resultado sin relatividad: la dilatación del tiempo ayuda.

**Para recordar.** Basta usar la dilatación del tiempo o la contracción de la longitud. Son el mismo efecto visto desde dos marcos, y no hay que aplicarlo dos veces.
