---
title: Detector al triple de distancia
topics: [relatividad]
paper: true
---
# pt
Um acelerador produz um feixe colimado de partículas com velocidade $v=\frac27c$. A vida média dessas partículas é $\tau$ e elas são detectadas em um detetor que se encontra a uma distância $L$ do acelerador. Esse detetor é então movido para uma distância $3L$ do acelerador. Para que a mesma quantidade de partículas por unidade de tempo atinja o detetor, qual deve ser a nova velocidade das partículas no feixe produzido pelo acelerador?

- [x] $\dfrac23c$.
- [ ] $\dfrac67c$.
- [ ] Impossível, não há como combinar a contração de espaço e a dilatação da vida-média das partículas simultaneamente.
- [ ] $\dfrac35c$.
- [ ] $\dfrac47c$.

# es
Un acelerador produce un haz colimado de partículas con velocidad $v=\frac27c$. La vida media de estas partículas es $\tau$, y las detecta un detector que está a una distancia $L$ del acelerador. Luego el detector se mueve a una distancia $3L$ del acelerador. Para que llegue al detector la misma cantidad de partículas por unidad de tiempo, ¿cuál debe ser la nueva velocidad de las partículas del haz que produce el acelerador?

- [x] $\dfrac23c$.
- [ ] $\dfrac67c$.
- [ ] Imposible, no hay cómo combinar la contracción del espacio y la dilatación de la vida media de las partículas al mismo tiempo.
- [ ] $\dfrac35c$.
- [ ] $\dfrac47c$.

# pistas
1. La fracción que sobrevive depende del tiempo de viaje medido en el reloj de las partículas.
2. El tiempo propio del viaje es $t'=\dfrac{L}{\gamma v}$. Debe ser el mismo en los dos casos.
3. Entonces $\gamma v$ tiene que multiplicarse por 3. Con $\beta=v/c$, trabaja con $\gamma\beta=\dfrac{\beta}{\sqrt{1-\beta^2}}$.

# solución
En el laboratorio el viaje dura $L/v$. En el reloj de las partículas dura $L/(\gamma v)$, y la fracción que llega es

$$\frac{N}{N_0}=\ee^{-L/(\gamma v\tau)}$$

Para que no cambie al pasar de $L$ a $3L$, el producto $\gamma\beta$ (con $\beta=v/c$) debe triplicarse.

**Al inicio**, con $\beta=2/7$:

$$\gamma\beta=\frac{2/7}{\sqrt{1-4/49}}=\frac{2}{\sqrt{45}}=\frac{2}{3\sqrt5}$$

**Al final**, debe ser $\gamma'\beta'=\dfrac{2}{\sqrt5}$:

$$\frac{\beta'^2}{1-\beta'^2}=\frac45\quad\Rightarrow\quad\beta'^2=\frac49$$

$$v'=\frac23\,c$$

**Comprobación.** Con $\beta'=2/3$, $\gamma'=3/\sqrt5$ y $\gamma'\beta'=2/\sqrt5$, el triple del valor inicial.

**Error común.** Triplicar la velocidad da $\frac67c$. Eso deja igual el tiempo de viaje en el laboratorio, pero olvida que la vida media se dilata con $\gamma$.
