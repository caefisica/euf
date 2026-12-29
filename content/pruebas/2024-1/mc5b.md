---
title: Velocidad inicial a partir de la compresión del resorte
topics: [muchas-particulas]
paper: true
---
# pt
Em um experimento de colisões realizado na disciplina de Física Experimental, os alunos colocam dois blocos $A$ e $B$, de mesma massa $m$, sobre um trilho de ar.

![O bloco A se move para a direita sobre o trilho, em direção ao bloco B. Uma mola de constante k está presa ao lado esquerdo de B.](mc5b-riel.svg)

O bloco $B$ tem preso a si uma mola de constante elástica $k$ e massa desprezível. Antes da colisão, o bloco $B$ está em repouso, enquanto o bloco $A$ se aproxima com velocidade linear de módulo $v_0$, como mostrado na figura acima. Pelas filmagens do experimento, os alunos foram capazes de estimar a compressão máxima $\Delta x_\text{max}$ sofrida pela mola durante a colisão. Assumindo que perdas de energia por atrito sejam desprezíveis, determine o módulo da velocidade inicial $v_0$ do bloco $A$. Expresse seu resultado como função dos parâmetros $m$, $k$ e $\Delta x_\text{max}$.

- [x] $v_0=\sqrt{\dfrac{2k\Delta x_\text{max}^2}{m}}$
- [ ] $v_0=\sqrt{\dfrac{k\Delta x_\text{max}^2}{m}}$
- [ ] $v_0=\sqrt{\dfrac{4k\Delta x_\text{max}^2}{m}}$
- [ ] $v_0=\sqrt{\dfrac{k\Delta x_\text{max}^2}{2m}}$
- [ ] $v_0=\sqrt{\dfrac{2k\Delta x_\text{max}^2}{3m}}$

# es
En un experimento de colisiones del curso de Física Experimental, los alumnos colocan dos bloques $A$ y $B$, de la misma masa $m$, sobre un riel de aire.

![El bloque A se mueve hacia la derecha sobre el riel, en dirección al bloque B. Un resorte de constante k está sujeto al lado izquierdo de B.](mc5b-riel.svg)

El bloque $B$ lleva sujeto un resorte de constante elástica $k$ y masa despreciable. Antes de la colisión, el bloque $B$ está en reposo y el bloque $A$ se acerca con velocidad de módulo $v_0$, como muestra la figura. Con las filmaciones del experimento, los alumnos lograron estimar la compresión máxima $\Delta x_\text{max}$ del resorte durante la colisión. Suponiendo que las pérdidas de energía por fricción son despreciables, determina el módulo de la velocidad inicial $v_0$ del bloque $A$. Expresa el resultado en función de los parámetros $m$, $k$ y $\Delta x_\text{max}$.

# pistas
1. En el instante de compresión máxima, la distancia entre los bloques deja de disminuir. ¿Qué dice eso de sus velocidades?
2. Sin fricción, durante la colisión se conservan el momento lineal y la energía mecánica, contando la del resorte.
3. Halla primero la velocidad común de los bloques. La energía cinética que falta está en el resorte.

# errores

1. Pasa toda la energía inicial al resorte, como si los bloques quedaran quietos. En la compresión máxima los dos se mueven con $v_0/2$.
2. Olvida el $\frac12$ de la energía del resorte: escribe $k\,\Delta x_\text{max}^2=\frac14mv_0^2$.
3. Con esa velocidad, el resorte guardaría $mv_0^2$, el doble de la energía inicial.
4. Con esa velocidad, el resorte guardaría $\frac34mv_0^2$, más que la energía inicial, $\frac12mv_0^2$.

# solución
Se comparan dos instantes: antes de que $A$ toque el resorte y cuando la compresión es máxima.

**Condición del máximo.** El resorte se comprime mientras $A$ va más rápido que $B$, y se estira cuando $B$ va más rápido. En la compresión máxima los dos tienen la misma velocidad $v$.

**Momento lineal.** El riel no tiene fricción y la fuerza del resorte es interna, así que el momento lineal se conserva:

$$mv_0=mv+mv=2mv\quad\Rightarrow\quad v=\frac{v_0}{2}$$

**Energía.** No hay pérdidas, y la energía mecánica también se conserva. Lo que falta de energía cinética está en el resorte:

$$\frac12mv_0^2=\frac12(2m)\left(\frac{v_0}{2}\right)^2+\frac12k\,\Delta x_\text{max}^2$$

El primer término de la derecha es $\frac14mv_0^2$. Se pasa al otro lado:

$$\frac12k\,\Delta x_\text{max}^2=\frac12mv_0^2-\frac14mv_0^2=\frac14mv_0^2$$

Se multiplica por $4/m$ y se saca la raíz:

$$v_0=\sqrt{\frac{2k\,\Delta x_\text{max}^2}{m}}$$

**Comprobación.** En el sistema del centro de masa, los bloques forman un oscilador de masa reducida $m/2$, con $\omega=\sqrt{2k/m}$. La velocidad relativa inicial es $\omega\,\Delta x_\text{max}$, que da el mismo resultado.

**Error común.** Suponer que en la compresión máxima los bloques están quietos. Toda la energía inicial iría al resorte y saldría $\sqrt{k\,\Delta x_\text{max}^2/m}$, pero eso viola la conservación del momento lineal.
