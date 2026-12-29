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

# errores

1. Triplica la velocidad. Eso deja igual el tiempo de viaje en el laboratorio, pero olvida que la vida media se dilata con $\gamma$.
2. No hay que combinar nada: son el mismo efecto visto desde dos marcos. Basta usar la dilatación de la vida media en el laboratorio.
3. No alcanza. La distancia recorrida en una vida media es proporcional a $\gamma\beta$, que debe triplicarse, y con $\frac35c$ solo crece unas 2,5 veces.
4. Es solo el doble de la velocidad inicial. Con ella, $\gamma\beta$ crece unas 2,3 veces, y la distancia se triplicó.

# solución
Las partículas decaen durante el viaje. De $N_0$ quedan $N=N_0\,\ee^{-t'/\tau}$, donde $t'$ es el tiempo que pasa en el reloj de las partículas, porque $\tau$ se mide en su propio marco.

**La fracción que llega.** En el laboratorio el viaje dura $t=L/v$. En el reloj de las partículas dura menos, por la dilatación del tiempo:

$$t'=\frac t\gamma=\frac{L}{\gamma v},\qquad \gamma=\frac1{\sqrt{1-v^2/c^2}}$$

Con $\beta=v/c$, la fracción es

$$\frac{N}{N_0}=\ee^{-L/(\gamma v\tau)}=\ee^{-L/(\gamma\beta c\tau)}$$

**La condición.** Para que llegue la misma cantidad, el exponente no debe cambiar. Como $c\tau$ es fijo,

$$\frac{L}{\gamma\beta}=\frac{3L}{\gamma'\beta'}\quad\Rightarrow\quad\gamma'\beta'=3\,\gamma\beta$$

**Al inicio**, con $\beta=2/7$:

$$\gamma\beta=\frac{2/7}{\sqrt{1-4/49}}=\frac{2}{\sqrt{45}}=\frac{2}{3\sqrt5}$$

**Al final**, debe ser $\gamma'\beta'=\dfrac{2}{\sqrt5}$:

Elevamos al cuadrado, con $\gamma'^2=1/(1-\beta'^2)$, y despejamos:

$$\frac{\beta'^2}{1-\beta'^2}=\frac45\quad\Rightarrow\quad5\beta'^2=4-4\beta'^2$$

$$\beta'^2=\frac49$$

$$v'=\frac23\,c$$

**Comprobación.** Con $\beta'=2/3$, $\gamma'=3/\sqrt5$ y $\gamma'\beta'=2/\sqrt5$, el triple del valor inicial.

**Error común.** Triplicar la velocidad da $\frac67c$. Eso deja igual el tiempo de viaje en el laboratorio, pero olvida que la vida media se dilata con $\gamma$.
