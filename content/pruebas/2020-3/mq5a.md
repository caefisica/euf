---
title: Transiciones y energía del nivel 3P3/2 del hidrógeno
topics: [hidrogeno]
paper: false
---
# en
An electron in a $3p$ orbital is found at the $3P_{3/2}$ energy level of the hydrogen atom. The following statements are made about this electron:

I. The electron can make an electrical dipole transition to the level $2S_{1/2}$.

II. The electron can make an electrical dipole transition to the level $2P_{1/2}$.

III. The electron has exactly the same energy that it would have at the level $3D_{5/2}$.

Which statements are correct?

- [x] Only statement I is correct.
- [ ] Only statement II is correct.
- [ ] Only statement III is correct.
- [ ] All statements are correct.
- [ ] All statements are incorrect.

# es
Un electrón en un orbital $3p$ está en el nivel de energía $3P_{3/2}$ del átomo de hidrógeno. Se hacen estas afirmaciones sobre él:

I. El electrón puede hacer una transición dipolar eléctrica al nivel $2S_{1/2}$.

II. El electrón puede hacer una transición dipolar eléctrica al nivel $2P_{1/2}$.

III. El electrón tiene exactamente la misma energía que tendría en el nivel $3D_{5/2}$.

¿Qué afirmaciones son correctas?

- [x] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Todas las afirmaciones son correctas.
- [ ] Todas las afirmaciones son incorrectas.

# pistas
1. Las reglas de selección dipolares son $\Delta\ell=\pm1$ y $\Delta j=0,\pm1$.
2. ¿Cuánto vale $\ell$ en los niveles $S$, $P$ y $D$?
3. Con la estructura fina, la energía depende de $n$ y de $j$.

# errores
1. De $P$ a $P$, $\ell$ no cambia. La regla $\Delta\ell=\pm1$ prohíbe esa transición.
2. Los dos niveles tienen $n=3$, pero distinto $j$: $3/2$ y $5/2$. La estructura fina los separa.
3. La I es correcta, pero en la II $\Delta\ell=0$ y en la III los niveles tienen distinto $j$.
4. La I es correcta: de $P$ a $S$, $\Delta\ell=-1$ y $\Delta j=-1$, las dos permitidas.

# solución
Aplicamos las reglas de selección dipolares, $\Delta\ell=\pm1$ y $\Delta j=0,\pm1$, y la estructura fina.

**Afirmación I.** De $3P_{3/2}$ a $2S_{1/2}$, $\ell$ pasa de 1 a 0 y $j$ de $3/2$ a $1/2$. Las dos reglas se cumplen. Es **correcta**.

**Afirmación II.** De $3P_{3/2}$ a $2P_{1/2}$, $\ell$ sigue en 1. Como $\Delta\ell=0$, la transición está prohibida. Es **falsa**.

**Afirmación III.** Con la estructura fina, la energía depende de $n$ y $j$:

$$E_{nj}=-\frac{13{,}6\text{ eV}}{n^2}\left[1+\frac{\alpha^2}{n^2}\left(\frac{n}{j+\frac12}-\frac34\right)\right]$$

Con $n=3$, el término $n/(j+\frac12)$ vale $3/2$ para $j=3/2$ y $1$ para $j=5/2$. Las energías son muy parecidas, pero no exactamente iguales. Es **falsa**.

**Comprobación.** El nivel $3D_{3/2}$ sí tiene la misma energía que $3P_{3/2}$ con esa fórmula, porque comparte $n$ y $j$. La paridad confirma la II: $P$ y $P$ tienen la misma, y el dipolo eléctrico solo une estados de paridad opuesta.
