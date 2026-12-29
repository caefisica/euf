---
title: Cronómetro a bordo de una nave a 3c/5
topics: [relatividad]
paper: false
---
# pt
Uma nave se move com velocidade $3c/5$ em relação a um eixo $x$ fixo à Terra. Quando a nave passa por $x=0$, a leitura de um cronômetro na nave marca zero. Qual a leitura do cronômetro quando a nave estiver em $x=18000\un{km}$?

- [x] $80\un{ms}$
- [ ] $45\un{ms}$
- [ ] $75\un{ms}$
- [ ] $100\un{ms}$
- [ ] $60\un{ms}$

# es
Una nave se mueve con velocidad $3c/5$ respecto de un eje $x$ fijo a la Tierra. Cuando la nave pasa por $x=0$, un cronómetro a bordo marca cero. ¿Cuánto marca el cronómetro cuando la nave está en $x=18000\un{km}$?

# pistas
1. Primero calcula cuánto tarda el viaje visto desde la Tierra: distancia entre velocidad.
2. El cronómetro viaja con la nave y mide el tiempo propio, que es menor.
3. Divide entre $\gamma=1/\sqrt{1-v^2/c^2}$. Con $3/5$ la raíz es exacta.

# errores

1. Es el tiempo a bordo de una nave con velocidad $4c/5$. Esta va a $3c/5$.
2. Es el tiempo que mediría la Tierra si la nave fuera a $4c/5$. Con $3c/5$, la Tierra mide $100\un{ms}$, y a bordo pasan $80\un{ms}$.
3. Es el tiempo que mide la Tierra. El cronómetro va en la nave y marca menos.
4. Multiplica los $100\un{ms}$ por $v/c=\frac35$ en lugar de $\sqrt{1-v^2/c^2}=\frac45$.

# solución
**En la Tierra.** La nave va a $v=\frac35c=1{,}8\times10^5\un{km/s}$, y el viaje dura

$$\Delta t=\frac{18000\un{km}}{1{,}8\times10^5\un{km/s}}=0{,}1\un{s}=100\un{ms}$$

**En la nave.** Los dos eventos son "la nave pasa por $x=0$" y "la nave pasa por $x=18000\un{km}$". El cronómetro está presente en los dos, así que mide el tiempo propio $\Delta\tau$. La dilatación del tiempo dice que en la Tierra pasa más tiempo, $\Delta t=\gamma\,\Delta\tau$, con $\gamma=1/\sqrt{1-v^2/c^2}$. Entonces

$$\Delta\tau=\frac{\Delta t}\gamma=\Delta t\sqrt{1-\frac{v^2}{c^2}}$$

La raíz vale

$$\sqrt{1-\frac9{25}}=\sqrt{\frac{16}{25}}=\frac45$$

$$\Delta\tau=100\un{ms}\cdot\frac45=80\un{ms}$$

**Comprobación.** Desde la nave, la distancia se contrae a $18000\cdot\frac45=14400\un{km}$. A $1{,}8\times10^5\un{km/s}$ tarda $80\un{ms}$, el mismo resultado.

**Error común.** $100\un{ms}$ es el tiempo que mide la Tierra. Y $60\un{ms}$ sale de multiplicar por $v/c$ en lugar de $\sqrt{1-v^2/c^2}$.
