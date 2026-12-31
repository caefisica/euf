---
title: Carga frente a una placa conductora aterrada
topics: [electrostatica]
---

# pt

Considere uma carga puntiforme $Q>0$ a uma distância $D$ de uma placa infinita, condutora e aterrada, como ilustrada abaixo.

![Carga Q na origem e placa vertical aterrada a uma distância D à direita. O ponto P tem coordenadas x, em direção à placa, e y, paralela a ela](em2-placa.svg)

(a) Desenhe as linhas de campo elétrico e as equipotenciais. Justifique seu desenho.

(b) Calcule as componentes $\hat x$ e $\hat y$ do vetor campo elétrico, em todo o espaço à esquerda da placa, em termos das componentes do ponto $P$ ilustrado na figura abaixo.

(c) Qual a densidade de carga na placa?

(d) Determine a força exercida pela placa sobre a carga $Q$.

# es

Considera una carga puntual $Q>0$ a una distancia $D$ de una placa infinita, conductora y aterrada, como se ilustra.

![Carga Q en el origen y placa vertical aterrada a una distancia D a la derecha. El punto P tiene coordenadas x, hacia la placa, e y, paralela a ella](em2-placa.svg)

(a) Dibuja las líneas de campo eléctrico y las equipotenciales. Justifica tu dibujo.

(b) Calcula las componentes $\hat x$ e $\hat y$ del vector campo eléctrico en todo el espacio a la izquierda de la placa, en términos de las componentes del punto $P$ de la figura.

(c) ¿Cuál es la densidad de carga en la placa?

(d) Determina la fuerza que ejerce la placa sobre la carga $Q$.

# pistas

(a) La placa es una equipotencial. ¿Con qué ángulo llegan las líneas?

(b) Reemplaza la placa por una carga $-Q$ en $x=2D$ y suma los dos campos.

(c) $\sigma=\epsilon_0E_n$, con la normal que sale del conductor hacia la carga.

(d) A la izquierda de la placa, el campo de sus cargas es el de la carga imagen.

# resultados

(a) Tu dibujo debe mostrar:

- líneas que salen de $Q$ y llegan perpendiculares a la placa
- ninguna línea a la derecha de la placa
- equipotenciales cerradas alrededor de $Q$, casi esféricas cerca de ella y más planas junto a la placa
- líneas y equipotenciales siempre perpendiculares entre sí

(b) Con $r_1^2=x^2+y^2$ y $r_2^2=(2D-x)^2+y^2$:

- $E_x=\dfrac Q{4\pi\epsilon_0}\bigg[\dfrac x{r_1^3}+\dfrac{2D-x}{r_2^3}\bigg]$
- $E_y=\dfrac{Qy}{4\pi\epsilon_0}\bigg[\dfrac1{r_1^3}-\dfrac1{r_2^3}\bigg]$

(c) $\sigma=-\dfrac{QD}{2\pi(D^2+y^2)^{3/2}}$

(d) $F=\dfrac{Q^2}{16\pi\epsilon_0D^2}$, hacia la placa

# solución

(a) **Argumentos.**

- La placa es un conductor aterrado: es la equipotencial $V=0$ y las líneas llegan perpendiculares a ella.
- $Q>0$ atrae carga negativa hacia la placa, y todas las líneas que salen de $Q$ terminan ahí.
- Cerca de $Q$ domina su propio campo: líneas radiales y equipotenciales esféricas.
- A la derecha de la placa no hay campo.

![Líneas que salen de Q y se curvan hasta llegar perpendiculares a la placa. Las equipotenciales, discontinuas, rodean a Q](em2-lineas.svg)

(b) **Carga imagen.** Se reemplaza la placa por una carga $-Q$ en $x=2D$. En $x=D$ las dos cargas están a la misma distancia, y sus potenciales se cancelan: se cumple $V=0$ en la placa. Por unicidad, el campo a la izquierda es el de las dos cargas.

**Distancias a P.**

$$r_1^2=x^2+y^2,\qquad r_2^2=(2D-x)^2+y^2$$

**Suma de campos.** El de $Q$ se aleja de ella. El de $-Q$ apunta hacia la imagen, con componentes $2D-x$ y $-y$:

$$E_x=\frac Q{4\pi\epsilon_0}\bigg[\frac x{r_1^3}+\frac{2D-x}{r_2^3}\bigg]$$

$$E_y=\frac{Qy}{4\pi\epsilon_0}\bigg[\frac1{r_1^3}-\frac1{r_2^3}\bigg]$$

(c) **Campo en la placa.** En $x=D$, $r_1=r_2=\sqrt{D^2+y^2}$. Entonces $E_y=0$ y:

$$E_x=\frac{2QD}{4\pi\epsilon_0(D^2+y^2)^{3/2}}$$

**Densidad de carga.** La normal que sale del conductor es $-\hat x$:

$$\sigma=-\epsilon_0E_x=-\frac{QD}{2\pi(D^2+y^2)^{3/2}}$$

Aquí $y$ es la distancia al pie de la perpendicular desde $Q$.

**Comprobación.** La carga total de la placa es la de la imagen:

$$\int_0^\infty\sigma\,2\pi y\,dy=-QD\int_0^\infty\frac{y\,dy}{(D^2+y^2)^{3/2}}=-Q$$

(d) **Fuerza.** Es la de la carga imagen, a una distancia $2D$:

$$F=\frac{Q^2}{4\pi\epsilon_0(2D)^2}=\frac{Q^2}{16\pi\epsilon_0D^2}$$

Apunta hacia la placa, $+\hat x$: la carga inducida es negativa y atrae a $Q$.
