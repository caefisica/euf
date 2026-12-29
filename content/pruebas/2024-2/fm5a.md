---
title: Dos explosiones simultáneas vistas desde otro referencial
topics: [relatividad]
paper: false
---
# pt
Para um observador no referencial $S$, duas bombas nas posições $x=-a$ e $x=+a$ no eixo $x$ explodem no mesmo instante. Um observador $S'$, por sua vez, move-se ao longo do eixo $x$ de $S$ com velocidade constante $v$ na direção de $x$ crescente. Indique a alternativa correta sobre as seguintes observações de $S'$:

I. O intervalo de tempo entre as explosões depende da posição de $S'$.
II. A distância entre as bombas é $2a/\sqrt{1-v^2/c^2}$, onde $c$ é a velocidade da luz.
III. A bomba em $x=+a$ explode antes da bomba em $x=-a$.

- [x] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações II e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] As afirmações I e II estão corretas.

# es
Para un observador en el referencial $S$, dos bombas en las posiciones $x=-a$ y $x=+a$ del eje $x$ explotan en el mismo instante. Un observador $S'$ se mueve a lo largo del eje $x$ de $S$ con velocidad constante $v$ en el sentido de $x$ creciente. Indica la alternativa correcta sobre las siguientes observaciones de $S'$:

I. El intervalo de tiempo entre las explosiones depende de la posición de $S'$.
II. La distancia entre las bombas es $2a/\sqrt{1-v^2/c^2}$, donde $c$ es la velocidad de la luz.
III. La bomba en $x=+a$ explota antes que la bomba en $x=-a$.

- [x] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones II y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Las afirmaciones I y II son correctas.

# pistas
1. Lo que es simultáneo en $S$ no lo es en $S'$ si ocurre en lugares distintos del eje $x$.
2. Usa $t'=\gamma\left(t-vx/c^2\right)$ para cada explosión y compara los tiempos.
3. Las bombas están en reposo en $S$. ¿Quién mide la distancia propia entre ellas?

# errores

1. Acepta la II, que divide entre $\sqrt{1-v^2/c^2}$ y daría una distancia mayor que $2a$. Las bombas se mueven respecto a $S'$, así que su distancia se contrae.
2. El intervalo entre las explosiones es $2\gamma va/c^2$: depende de la velocidad de $S'$, no de su posición. Además, la III es correcta.
3. La distancia entre las bombas se contrae a $2a\sqrt{1-v^2/c^2}$, y la II la alarga. Además, la III es correcta.
4. Las dos son falsas: el intervalo no depende de la posición de $S'$, y la distancia se contrae en lugar de alargarse.

# solución
Dos eventos simultáneos en un referencial no lo son en otro que se mueve. El instante de cada explosión en $S'$ sale de la transformación de Lorentz, con $\gamma=1/\sqrt{1-v^2/c^2}$:

$$t'=\gamma\left(t-\frac{vx}{c^2}\right)$$

En $S$ las dos explosiones ocurren en el mismo instante, y tomamos $t=0$. Reemplazamos $x=+a$ y $x=-a$:

$$t'_{+a}=-\frac{\gamma va}{c^2},\qquad t'_{-a}=+\frac{\gamma va}{c^2}$$

**I es falsa.** El intervalo es $\Delta t'=2\gamma va/c^2$. Depende de $v$ y de $a$, pero no del lugar que ocupa el observador en $S'$. El tiempo en que la luz de cada explosión llega a sus ojos sí depende de dónde está, pero no es el tiempo en que ocurre la explosión.

**II es falsa.** Las bombas están en reposo en $S$, separadas $2a$. En $S'$ se mueven, y su distancia se contrae:

$$L'=2a\sqrt{1-v^2/c^2}$$

La afirmación divide entre la raíz en lugar de multiplicar.

**III es verdadera.** $t'_{+a}<t'_{-a}$: primero explota la bomba hacia la que se mueve $S'$.

**Comprobación.** Si $v\ll c$, $\Delta t'\to0$ y $L'\to2a$, como en la física clásica.

**Error común.** Confundir la distancia entre las bombas con la separación entre los puntos donde $S'$ ve ocurrir las explosiones, que es $2a\gamma$. Como en $S'$ no son simultáneas, las bombas se mueven entre una explosión y la otra, y esa separación no es la distancia entre ellas.
