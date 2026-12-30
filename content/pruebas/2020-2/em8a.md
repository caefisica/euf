---
title: Fuerza entre un dieléctrico neutro y un conductor cargado
topics: [materiales, electrostatica]
paper: false
---
# pt
Um pequeno dielétrico neutro de susceptibilidade elétrica $\chi_e$ se encontra a uma distância $r$ muito grande de um pequeno condutor isolado cuja carga elétrica total é $Q$.

Nestas condições, podemos afirmar que a força elétrica entre o dielétrico e o condutor:

- [x] tem módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^5}$ e é atrativa.
- [ ] tem módulo $F(r)\propto\dfrac{\chi_eQ}{r^5}$ e é atrativa.
- [ ] tem módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^3}$ e é atrativa.
- [ ] tem módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^3}$ e é repulsiva.
- [ ] tem módulo $F(r)\propto\dfrac{\chi_eQ}{r^3}$ e é repulsiva.

# es
Un pequeño dieléctrico neutro de susceptibilidad eléctrica $\chi_e$ está a una distancia $r$ muy grande de un pequeño conductor aislado cuya carga eléctrica total es $Q$.

En estas condiciones, podemos afirmar que la fuerza eléctrica entre el dieléctrico y el conductor:

- [x] tiene módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^5}$ y es atractiva.
- [ ] tiene módulo $F(r)\propto\dfrac{\chi_eQ}{r^5}$ y es atractiva.
- [ ] tiene módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^3}$ y es atractiva.
- [ ] tiene módulo $F(r)\propto\dfrac{\chi_eQ^2}{r^3}$ y es repulsiva.
- [ ] tiene módulo $F(r)\propto\dfrac{\chi_eQ}{r^3}$ y es repulsiva.

# pistas
1. Desde muy lejos, el conductor se ve como una carga puntual $Q$. ¿Cómo depende de $r$ el campo que llega al dieléctrico?
2. Ese campo polariza al dieléctrico, que pasa a tener un momento dipolar proporcional al campo.
3. La fuerza sobre un dipolo pequeño depende de cuánto cambia el campo con la posición: $F\sim p\,\dfrac{\dd E}{\dd r}$.

# errores

1. Va con $Q$ en lugar de $Q^2$. La carga $Q$ crea el dipolo y además tira de él, así que cuenta dos veces.
2. Es la dependencia de un dipolo permanente. Este es inducido y se debilita con $\frac1{r^2}$, lo que lleva la fuerza a $\frac1{r^5}$.
3. La carga opuesta a $Q$ queda del lado más cercano, así que la fuerza es atractiva. Además, el dipolo es inducido y la fuerza va con $\frac1{r^5}$.
4. Con $Q$ a la primera potencia, la fuerza cambiaría de sentido con el signo de la carga. Siempre es atractiva, y va con $\frac{Q^2}{r^5}$.

# solución
**El campo del conductor.** A una distancia muy grande, el conductor se ve como una carga puntual:

$$E=\frac Q{4\pi\epsilon_0r^2}\propto\frac Q{r^2}$$

**El dipolo inducido.** El dieléctrico es neutro y no tiene momento propio. El campo lo polariza, y crea un momento proporcional a la susceptibilidad y al campo, en la misma dirección que $\vec E$:

$$p\propto\chi_eE\propto\frac{\chi_eQ}{r^2}$$

**La fuerza.** Sobre un dipolo en un campo uniforme la fuerza neta es cero. Aquí el campo cambia con $r$, y la fuerza sobre un dipolo alineado con él es

$$F=p\,\frac{\dd E}{\dd r}$$

La derivada de $1/r^2$ es $-2/r^3$. En módulo:

$$F\propto\frac{\chi_eQ}{r^2}\cdot\frac Q{r^3}=\frac{\chi_eQ^2}{r^5}$$

**El sentido.** El lado del dieléctrico más cercano al conductor queda con carga de signo opuesto a $Q$, y el lado lejano con carga del mismo signo. El campo es más intenso en el lado cercano, y la atracción gana.

**Comprobación.** Si $Q$ cambia de signo, el dipolo también se invierte, y la fuerza sigue siendo de atracción. Por eso debe aparecer $Q^2$ y no $Q$.

**Error común.** Responder $r^{-3}$, que es la fuerza sobre un dipolo permanente. Aquí el dipolo es inducido y también se debilita con la distancia.
