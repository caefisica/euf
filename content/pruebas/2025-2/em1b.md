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

# errores

1. Usa el espesor $D$ en cada mitad y pierde un factor 2. Con $\kappa=1$ debería salir el capacitor vacío, $\epsilon_0A/D$, y sale la mitad.
2. Invierte la fracción. Con $\kappa=1$ da $4\epsilon_0A/D$ en lugar de $\epsilon_0A/D$, y bajaría al aumentar $\kappa$.
3. Invierte la fracción y usa el espesor $D$ en cada mitad. La capacitancia bajaría al aumentar $\kappa$, y un dieléctrico siempre la aumenta.
4. Con $\kappa=1$ da cero. Debería salir la capacitancia del capacitor vacío, $\epsilon_0A/D$.

# solución
La frontera $z=D/2$ es paralela a las placas, así que toda ella está al mismo potencial. Se puede imaginar ahí una lámina conductora muy delgada sin que nada cambie. El capacitor equivale entonces a dos **en serie**, cada uno de espesor $D/2$.

**Cada mitad.** Un capacitor de placas de área $A$ y separación $d$, lleno con un dieléctrico, tiene $C=\kappa\epsilon_0A/d$. Aquí $d=D/2$, y en el vacío la constante es $1$:

$$C_1=\frac{\kappa\epsilon_0A}{D/2}=\frac{2\kappa\epsilon_0A}{D},\qquad C_2=\frac{2\epsilon_0A}{D}$$

**En serie.** Las dos mitades tienen la misma carga y sus tensiones se suman, así que se suman los inversos:

$$\frac1C=\frac1{C_1}+\frac1{C_2}=\frac{D}{2\epsilon_0A}\left(\frac1\kappa+1\right)$$

El paréntesis es $(\kappa+1)/\kappa$. Invertimos toda la fracción:

$$C=\frac{2\epsilon_0A}{D}\,\frac{\kappa}{\kappa+1}$$

**Comprobación.** Con $\kappa=1$ queda $C=\epsilon_0A/D$, el capacitor vacío. Con $\kappa\to\infty$ el dieléctrico se porta como un conductor y queda $C=2\epsilon_0A/D$, el de una separación $D/2$.

**Error común.** Usar el espesor $D$ en cada mitad. Se pierde el factor $2$, y con $\kappa=1$ ya no sale el capacitor vacío.
