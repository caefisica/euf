---
title: Un bloque que sale de una rampa curva
topics: [newton]
paper: true
---
# pt
Um bloco de massa $M$ é liberado do repouso no ponto $A$, localizado no topo de uma plataforma com altura $H$. Sob ação da gravidade, o bloco desliza sem atrito ao longo da superfície da plataforma até ser lançado horizontalmente a partir do ponto $B$, situado a uma altura $h$, conforme ilustrado na figura. O bloco então atinge o solo no ponto $C$, localizado a uma distância horizontal $d$ do ponto $B$. Despreze o atrito com o ar. Com base nessas informações, determine a distância horizontal $d$ como função de $H$ e $h$.

![Um bloco no ponto A, no topo de uma plataforma de altura H. A superfície desce em curva até o ponto B, horizontal, a uma altura h do solo. De B, o bloco cai até C, a uma distância horizontal d.](mc5a-plataforma.svg)

- [x] $d=2\sqrt{(H-h)h}$
- [ ] $d=2\sqrt{Hh}$
- [ ] $d=\sqrt{2(H-h)h}$
- [ ] $d=\sqrt{2Hh}$
- [ ] $d=\sqrt{(H+h)h}$

# es
Un bloque de masa $M$ se suelta del reposo en el punto $A$, en lo alto de una plataforma de altura $H$. Por acción de la gravedad, el bloque se desliza sin fricción por la superficie de la plataforma hasta salir lanzado horizontalmente desde el punto $B$, situado a una altura $h$, como muestra la figura. El bloque llega al suelo en el punto $C$, a una distancia horizontal $d$ del punto $B$. Desprecia la resistencia del aire. Con esta información, determina la distancia horizontal $d$ en función de $H$ y $h$.

![Un bloque en el punto A, en lo alto de una plataforma de altura H. La superficie baja en curva hasta el punto B, horizontal, a una altura h del suelo. Desde B, el bloque cae hasta C, a una distancia horizontal d.](mc5a-plataforma.svg)

# pistas
1. Separa el movimiento en dos: de $A$ a $B$ se conserva la energía, y de $B$ a $C$ es un tiro horizontal.
2. Entre $A$ y $B$ el bloque baja $H-h$, no $H$.
3. El tiempo de caída desde $B$ depende solo de la altura $h$.

# errores

1. Usa $v=\sqrt{2gH}$, como si el bloque hubiera bajado toda la altura. Hasta $B$ solo baja $H-h$.
2. Pierde un factor $\sqrt2$. Tanto la velocidad, $\sqrt{2g(H-h)}$, como el tiempo de caída, $\sqrt{2h/g}$, llevan un 2 dentro de la raíz.
3. Usa $H$ en lugar de $H-h$ para la velocidad y además pierde un factor $\sqrt2$. Con $h=H$ el bloque no baja, y $d$ debería ser cero.
4. Suma las alturas. Con $h=H$ el bloque no gana velocidad y $d$ debería ser cero, pero esta opción da $\sqrt2H$.

# solución
El movimiento tiene dos etapas: el deslizamiento de $A$ a $B$ da la velocidad, y la caída de $B$ a $C$ da el tiempo.

**De $A$ a $B$.** No hay fricción, y la normal es perpendicular al movimiento y no hace trabajo. Se conserva la energía mecánica. El bloque parte del reposo y baja $H-h$:

$$\frac12Mv^2=Mg(H-h)\quad\Rightarrow\quad v=\sqrt{2g(H-h)}$$

**De $B$ a $C$.** Solo actúa el peso. La velocidad en $B$ es horizontal, así que la caída vertical empieza desde el reposo y recorre $h$:

$$h=\frac12gt^2\quad\Rightarrow\quad t=\sqrt{\frac{2h}{g}}$$

**Distancia.** En la horizontal no hay fuerza, y el bloque avanza con $v$ constante durante ese tiempo:

$$d=vt=\sqrt{2g(H-h)}\cdot\sqrt{\frac{2h}{g}}$$

Se juntan las raíces. La $g$ se cancela y $\sqrt{2\cdot2}=2$:

$$d=\sqrt{4(H-h)h}=2\sqrt{(H-h)h}$$

**Comprobación.** Con $h=H$ el bloque no baja nada antes de $B$, no gana velocidad y $d=0$. Con $h=0$ sale a ras del suelo y también $d=0$. La gravedad se cancela: $d$ solo depende de longitudes.

**Error común.** Usar $v=\sqrt{2gH}$, como si el bloque hubiera bajado toda la altura. Eso da $2\sqrt{Hh}$.
