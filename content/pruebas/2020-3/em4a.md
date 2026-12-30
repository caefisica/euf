---
title: Potencial dentro de una esfera con carga uniforme
topics: [electrostatica]
paper: true
---
# en
A solid sphere of radius $R$ is charged uniformly with total charge $Q$. What is the electric potential $V(r)$ in the region $0<r<R$? Set the zero of potential at infinity.

- [x] $V(r)=\dfrac{Q}{8\pi\epsilon_0R}\left(3-\dfrac{r^2}{R^2}\right)$
- [ ] $V(r)=\dfrac{Q}{4\pi\epsilon_0R}\left(\dfrac53-\dfrac{r^2}{R^2}\right)$
- [ ] $V(r)=\dfrac{Q}{4\pi\epsilon_0R}\left(5-\dfrac{r^2}{R^2}\right)$
- [ ] $V(r)=\dfrac{Q}{8\pi\epsilon_0R}\left(5-\dfrac{2r^2}{R^2}\right)$
- [ ] $V(r)=\dfrac{Q}{4\pi\epsilon_0R}\left(3-\dfrac{r^2}{2R^2}\right)$

# es
Una esfera maciza de radio $R$ tiene una carga total $Q$ distribuida uniformemente. ¿Cuál es el potencial eléctrico $V(r)$ en la región $0<r<R$? Toma el cero del potencial en el infinito.

# pistas
1. Primero el campo: usa la ley de Gauss dentro y fuera de la esfera.
2. Integra el campo desde el infinito. Hay dos tramos, porque el campo cambia de forma en $r=R$.
3. Para descartar rápido, evalúa cada opción en $r=R$: tiene que dar $Q/(4\pi\epsilon_0R)$.

# errores
1. En $r=R$ da $\frac23$ del potencial de la superficie, $Q/(4\pi\epsilon_0R)$. El potencial tiene que ser continuo.
2. En $r=R$ da cuatro veces el potencial de la superficie, así que no empalma con el de afuera.
3. En $r=R$ da $\frac32$ del potencial de la superficie. Además, el término en $r^2$ es el doble del que corresponde al campo de adentro.
4. El término en $r^2$ es correcto, pero la constante no: en $r=R$ da $\frac52$ del potencial de la superficie.

# solución
Hallamos el campo en las dos regiones con la ley de Gauss y lo integramos desde el infinito.

**Campo afuera, $r>R$.** La esfera se comporta como una carga puntual:

$$E=\frac{Q}{4\pi\epsilon_0r^2}$$

**Campo adentro, $r<R$.** La carga encerrada crece con el volumen, $q=Q\,r^3/R^3$:

$$E\,4\pi r^2=\frac{Q}{\epsilon_0}\frac{r^3}{R^3}\quad\Rightarrow\quad E=\frac{Qr}{4\pi\epsilon_0R^3}$$

**Potencial en la superficie.** Con cero en el infinito:

$$V(R)=\int_R^\infty\frac{Q}{4\pi\epsilon_0r^2}\,\dd r=\frac{Q}{4\pi\epsilon_0R}$$

**Potencial adentro.** Sumamos el tramo de $r$ a $R$:

$$V(r)=V(R)+\int_r^R\frac{Qr'}{4\pi\epsilon_0R^3}\,\dd r'=\frac{Q}{4\pi\epsilon_0R}+\frac{Q}{8\pi\epsilon_0R^3}(R^2-r^2)$$

Sacamos factor común $Q/(8\pi\epsilon_0R)$:

$$V(r)=\frac{Q}{8\pi\epsilon_0R}\left(2+1-\frac{r^2}{R^2}\right)=\frac{Q}{8\pi\epsilon_0R}\left(3-\frac{r^2}{R^2}\right)$$

**Comprobación.** En $r=R$ el paréntesis vale 2 y queda $Q/(4\pi\epsilon_0R)$, el valor de la superficie. En el centro, $V$ es $\frac32$ de ese valor, el máximo, como debe ser si el campo apunta hacia afuera.
