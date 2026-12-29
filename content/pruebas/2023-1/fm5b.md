---
title: Cronómetro a bordo de una nave a 4c/5
topics: [relatividad]
paper: false
---
# pt
Uma nave se move com velocidade $4c/5$ em relação a um eixo $x$ fixo à Terra. Quando a nave passa por $x=0$, a leitura de um cronômetro na nave marca zero. Qual a leitura do cronômetro quando a nave estiver em $x=18000\un{km}$?

- [x] $45\un{ms}$
- [ ] $80\un{ms}$
- [ ] $75\un{ms}$
- [ ] $100\un{ms}$
- [ ] $60\un{ms}$

# es
Una nave se mueve con velocidad $4c/5$ respecto de un eje $x$ fijo a la Tierra. Cuando la nave pasa por $x=0$, un cronómetro a bordo marca cero. ¿Cuánto marca el cronómetro cuando la nave está en $x=18000\un{km}$?

# pistas
1. ¿Quién mide el tiempo propio, la Tierra o la nave?
2. Puedes mirar el viaje desde la nave: la distancia se contrae y la velocidad es la misma.
3. El factor es $\sqrt{1-v^2/c^2}$, que con $4/5$ da un número exacto.

# errores

1. Es el tiempo a bordo de una nave con velocidad $3c/5$. Esta va a $4c/5$.
2. Es el tiempo que mide la Tierra. El cronómetro va en la nave y marca menos.
3. Es el tiempo que mediría la Tierra si la nave fuera a $3c/5$. Con $4c/5$, la Tierra mide $75\un{ms}$, y a bordo pasan $45\un{ms}$.
4. Multiplica los $75\un{ms}$ por $v/c=\frac45$ en lugar de $\sqrt{1-v^2/c^2}=\frac35$.

# solución
**En la Tierra.** La nave va a $v=\frac45c=2{,}4\times10^5\un{km/s}$, y el viaje dura

$$\Delta t=\frac{18000\un{km}}{2{,}4\times10^5\un{km/s}}=0{,}075\un{s}=75\un{ms}$$

**En la nave.** Los dos eventos son "la nave pasa por $x=0$" y "la nave pasa por $x=18000\un{km}$". El cronómetro está presente en los dos, así que mide el tiempo propio $\Delta\tau$. La dilatación del tiempo dice que en la Tierra pasa más tiempo, $\Delta t=\gamma\,\Delta\tau$, con $\gamma=1/\sqrt{1-v^2/c^2}$. Entonces

$$\Delta\tau=\frac{\Delta t}\gamma=\Delta t\sqrt{1-\frac{v^2}{c^2}}$$

La raíz vale

$$\sqrt{1-\frac{16}{25}}=\sqrt{\frac9{25}}=\frac35$$

$$\Delta\tau=75\un{ms}\cdot\frac35=45\un{ms}$$

**Comprobación.** Desde la nave, la distancia se contrae a $18000\cdot\frac35=10800\un{km}$. A $2{,}4\times10^5\un{km/s}$ tarda $45\un{ms}$, el mismo resultado.

**Error común.** $75\un{ms}$ es el tiempo que mide la Tierra. Y $60\un{ms}$ sale de multiplicar por $v/c$ en lugar de $\sqrt{1-v^2/c^2}$.
