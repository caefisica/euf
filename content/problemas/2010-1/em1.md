---
title: Energía que viaja por un cable coaxial
topics: [maxwell]
---

# pt

Um cabo coaxial é constituído por um fio sólido de raio $a$ envolto por uma casca cilíndrica concêntrica de raio $b$, com comprimento $L\gg b$. Ele é usado como linha de transmissão entre uma bateria de fem $V$ e uma resistência $R$, como indicado na figura abaixo. Despreze a resistência do cabo.

![Cabo coaxial com fio de raio a e casca de raio b. Uma bateria V liga o fio e a casca em uma ponta, e uma resistência R na outra](em1-cable.svg)

Observação: Indique claramente as superfícies gaussianas e/ou caminhos de integração utilizados nos cálculos acima.

(a) Calcule o vetor campo elétrico no interior do cabo coaxial ($a<r<b$).

(b) Calcule o vetor campo magnético no interior do cabo coaxial ($a<r<b$).

(c) Calcule o vetor de Poynting, indicando esquematicamente os vetores $\vec E$, $\vec B$ e $\vec S$ com relação à seção transversal do cabo coaxial. O que aconteceria se os polos da bateria fossem invertidos?

(d) Usando o vetor de Poynting, calcule a potência que flui da bateria para o resistor e explique por que este resultado é esperado.

# es

Un cable coaxial está formado por un alambre sólido de radio $a$ rodeado por una cáscara cilíndrica concéntrica de radio $b$, con longitud $L\gg b$. Se usa como línea de transmisión entre una batería de fem $V$ y una resistencia $R$, como indica la figura. Desprecia la resistencia del cable.

![Cable coaxial con alambre de radio a y cáscara de radio b. Una batería V une el alambre y la cáscara en un extremo, y una resistencia R en el otro](em1-cable.svg)

Observación: indica claramente las superficies gaussianas y los caminos de integración que uses en los cálculos.

(a) Calcula el vector campo eléctrico en el interior del cable coaxial ($a<r<b$).

(b) Calcula el vector campo magnético en el interior del cable coaxial ($a<r<b$).

(c) Calcula el vector de Poynting e indica en un esquema los vectores $\vec E$, $\vec B$ y $\vec S$ respecto a la sección transversal del cable coaxial. ¿Qué pasaría si se invirtieran los polos de la batería?

(d) Con el vector de Poynting, calcula la potencia que fluye de la batería a la resistencia y explica por qué se espera ese resultado.

# pistas

(a) Usa la ley de Gauss en un cilindro de radio $r$. La carga se elimina con la diferencia de potencial $V$.

(b) Usa la ley de Ampère en un círculo de radio $r$. La corriente es $V/R$.

(c) $\vec S=\dfrac1{\mu_0}\vec E\times\vec B$. Al invertir los polos, ¿qué signos cambian?

(d) Integra $S$ en la corona entre $a$ y $b$, con $dA=2\pi r\,dr$.

# resultados

(a) $\vec E=\dfrac V{r\ln(b/a)}\,\hat r$, con el alambre en el polo positivo. La superficie gaussiana es un cilindro coaxial de radio $r$.

(b) $\vec B=\dfrac{\mu_0V}{2\pi Rr}\,\hat\varphi$, con $\hat z$ de la batería a la resistencia. El camino es un círculo de radio $r$.

(c) $\vec S=\dfrac{V^2}{2\pi R\ln(b/a)\,r^2}\,\hat z$

Tu esquema debe mostrar $\vec E$ radial, $\vec B$ en círculos y $\vec S$ perpendicular a la sección, hacia la resistencia. Al invertir los polos, $\vec E$ y $\vec B$ cambian de sentido y $\vec S$ no.

(d) $P=\dfrac{V^2}R$. Tu respuesta debe decir que es la potencia que disipa la resistencia, porque el cable no disipa nada.

# solución

Se toma el alambre conectado al polo positivo y $\hat z$ de la batería a la resistencia.

(a) **Superficie gaussiana.** Un cilindro coaxial de radio $r$, con $a<r<b$, y longitud $\ell$. Como $L\gg b$, el campo es radial y no atraviesa las tapas. Con $\lambda$, la carga por unidad de longitud del alambre:

$$E\cdot2\pi r\ell=\frac{\lambda\ell}{\epsilon_0}\;\Rightarrow\;E=\frac\lambda{2\pi\epsilon_0r}$$

**Diferencia de potencial.** El cable no tiene resistencia, así que en todo él vale $V$:

$$V=\int_a^bE\,dr=\frac\lambda{2\pi\epsilon_0}\ln\frac ba$$

**Se elimina $\lambda$.**

$$\vec E=\frac V{r\ln(b/a)}\,\hat r$$

(b) **Camino de integración.** Un círculo de radio $r$ alrededor del alambre. Encierra la corriente $I=V/R$, que va hacia $+\hat z$:

$$B\cdot2\pi r=\mu_0I$$

$$\vec B=\frac{\mu_0V}{2\pi Rr}\,\hat\varphi$$

(c) **Vector de Poynting.** $\hat r\times\hat\varphi=\hat z$:

$$\vec S=\frac{EB}{\mu_0}\,\hat z=\frac{V^2}{2\pi R\ln(b/a)\,r^2}\,\hat z$$

![Sección del cable vista desde la resistencia: E sale del alambre hacia la cáscara, B gira en sentido antihorario y S sale de la página](em1-seccion.svg)

La energía viaja por el espacio entre los conductores, de la batería a la resistencia.

**Polos invertidos.** Cambian de signo $V$ e $I$, y con ellos $\vec E$ y $\vec B$. Su producto no cambia: $\vec S$ sigue apuntando hacia la resistencia.

(d) **Potencia.** Se integra $S$ en la sección entre los conductores:

$$P=\int_a^bS\,2\pi r\,dr=\frac{V^2}{R\ln(b/a)}\int_a^b\frac{dr}r$$

$$P=\frac{V^2}R$$

**Por qué se espera.** Es la potencia $VI$ que entrega la batería y la que disipa la resistencia. El cable no tiene resistencia, así que no se pierde nada en el camino.
