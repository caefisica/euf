---
title: Un capacitor con dos dieléctricos
topics: [materiales, electrostatica]
paper: true
---
# pt
Um capacitor de placas paralelas possui placas de área $A$ separadas por uma distância $D$. Entre as placas, na região $0<z<D/2$ (medida ao longo de um eixo $z$ perpendicular às placas), há um dielétrico de constante $\kappa_1$, enquanto na região $D/2<z<D$, há um dielétrico de constante $\kappa_2$. Qual é a capacitância equivalente $C$ do capacitor?

- [x] $C=\dfrac{2\epsilon_0A}{D}\dfrac{\kappa_1\kappa_2}{\kappa_1+\kappa_2}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa_1\kappa_2}{\kappa_1+\kappa_2}$
- [ ] $C=\dfrac{2\epsilon_0A}{D}\dfrac{\kappa_1+\kappa_2}{\kappa_1\kappa_2}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa_1+\kappa_2}{\kappa_1\kappa_2}$
- [ ] $C=\dfrac{\epsilon_0A}{D}\dfrac{\kappa_1\kappa_2+1}{\kappa_1+\kappa_2}$

# es
Un capacitor de placas paralelas tiene placas de área $A$ separadas por una distancia $D$. Entre las placas, en la región $0<z<D/2$ (medida a lo largo de un eje $z$ perpendicular a las placas), hay un dieléctrico de constante $\kappa_1$, mientras que en la región $D/2<z<D$ hay un dieléctrico de constante $\kappa_2$. ¿Cuál es la capacitancia equivalente $C$ del capacitor?

# pistas
1. La frontera entre las dos regiones es paralela a las placas. ¿Las dos mitades comparten el voltaje o la carga?
2. Trata cada mitad como un capacitor aparte. ¿Qué espesor tiene cada uno?
3. En serie se suman los inversos: $\dfrac1C=\dfrac1{C_1}+\dfrac1{C_2}$.

# errores

1. Usa el espesor $D$ en cada mitad. Cada dieléctrico ocupa solo $D/2$, y de ahí sale el factor 2.
2. Invierte la fracción. Así la capacitancia bajaría al aumentar $\kappa_1$ y $\kappa_2$, y un dieléctrico siempre la aumenta.
3. Invierte la fracción y además usa el espesor $D$ en cada mitad. La capacitancia bajaría al aumentar $\kappa_1$ y $\kappa_2$.
4. Falla cuando las dos mitades son iguales. Con $\kappa_1=\kappa_2=\kappa$ debe salir $\kappa\epsilon_0A/D$, y esta opción da $\frac{\kappa^2+1}{2\kappa}\frac{\epsilon_0A}{D}$.

# solución
La frontera $z=D/2$ es paralela a las placas, así que toda ella está al mismo potencial. Se puede imaginar ahí una lámina conductora muy delgada sin que nada cambie. El capacitor equivale entonces a dos **en serie**, cada uno de espesor $D/2$.

**Cada mitad.** Un capacitor de placas de área $A$ y separación $d$, lleno con un dieléctrico, tiene $C=\kappa\epsilon_0A/d$. Con $d=D/2$:

$$C_1=\frac{\kappa_1\epsilon_0A}{D/2}=\frac{2\kappa_1\epsilon_0A}{D},\qquad C_2=\frac{2\kappa_2\epsilon_0A}{D}$$

**En serie.** Las dos mitades tienen la misma carga y sus tensiones se suman, así que se suman los inversos:

$$\frac1C=\frac1{C_1}+\frac1{C_2}=\frac{D}{2\epsilon_0A}\left(\frac1{\kappa_1}+\frac1{\kappa_2}\right)$$

El paréntesis es $(\kappa_1+\kappa_2)/(\kappa_1\kappa_2)$. Invertimos toda la fracción:

$$C=\frac{2\epsilon_0A}{D}\,\frac{\kappa_1\kappa_2}{\kappa_1+\kappa_2}$$

**Comprobación.** Con $\kappa_1=\kappa_2=\kappa$ queda $C=\kappa\epsilon_0A/D$, el capacitor lleno con un solo dieléctrico.

**Error común.** Usar el espesor $D$ en cada mitad. Se pierde el factor $2$.
