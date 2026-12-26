---
title: Un capacitor lleno hasta la mitad
topics: [materiales, electrostatica]
paper: true
---
# pt
Um capacitor de placas paralelas possui placas de área $A$ separadas por uma distância $D$. Entre as placas, na região $0<z<D/2$ (medida ao longo de um eixo $z$ perpendicular às placas), há um dielétrico de constante $\kappa$, enquanto na região $D/2<z<D$ há vácuo. Qual é a capacitância equivalente $C$ do capacitor?

- [x] $C=\dfrac{2\epsilon_0A}{D}\dfrac{\kappa}{\kappa+1}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa}{\kappa+1}$
- [ ] $C=\dfrac{2\epsilon_0A}{D}\dfrac{\kappa+1}{\kappa}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa+1}{\kappa}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa-1}{\kappa+1}$

# es
Un capacitor de placas paralelas tiene placas de área $A$ separadas por una distancia $D$. Entre las placas, en la región $0<z<D/2$ (medida a lo largo de un eje $z$ perpendicular a las placas), hay un dieléctrico de constante $\kappa$, mientras que en la región $D/2<z<D$ hay vacío. ¿Cuál es la capacitancia equivalente $C$ del capacitor?

# pistas
1. La frontera entre las dos regiones es paralela a las placas. ¿Las dos mitades comparten el voltaje o la carga?
2. Trata cada mitad como un capacitor aparte. ¿Qué espesor tiene cada uno?
3. En serie se suman los inversos: $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$.

# solución
La frontera $z=D/2$ es paralela a las placas, así que el capacitor equivale a dos **en serie**, cada uno de espesor $D/2$:

$$C_1=\frac{2\kappa\epsilon_0A}{D},\qquad C_2=\frac{2\epsilon_0A}{D}$$

En serie,

$$\frac1C=\frac{D}{2\epsilon_0A}\left(\frac1\kappa+1\right)=\frac{D}{2\epsilon_0A}\,\frac{\kappa+1}{\kappa}$$

$$C=\frac{2\epsilon_0A}{D}\,\frac{\kappa}{\kappa+1}$$

**Comprobación.** Con $\kappa=1$ queda $C=\epsilon_0A/D$, el capacitor vacío. Con $\kappa\to\infty$ el dieléctrico se porta como un conductor y queda $C=2\epsilon_0A/D$, el de una separación $D/2$.

**Error común.** Usar el espesor $D$ en cada mitad. Se pierde el factor $2$, y con $\kappa=1$ ya no sale el capacitor vacío.
