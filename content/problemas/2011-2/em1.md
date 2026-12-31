---
title: Campo magnético y energía de un cable coaxial
topics: [magnetostatica, induccion]
---

# pt

Um cabo coaxial é composto por um longo cilindro reto condutor de raio $a$ e uma fina casca cilíndrica condutora de raio $b$ e concêntrica ao cabo interno. Os dois condutores transportam correntes iguais e opostas de intensidade $i$.

(a) Determine o módulo do campo magnético na região entre os dois condutores ($a<r<b$).

(b) Determine o módulo do campo magnético na região externa ao cabo coaxial ($r>b$).

(c) Encontre o módulo do campo magnético no interior do cilindro interno ($r<a$) se a corrente está distribuída uniformemente na seção transversal do mesmo.

(d) Calcule a energia armazenada no campo magnético por unidade de comprimento do cabo.

# es

Un cable coaxial está compuesto por un cilindro conductor recto y largo de radio $a$ y una cáscara cilíndrica conductora delgada de radio $b$, concéntrica al cable interno. Los dos conductores transportan corrientes iguales y opuestas de intensidad $i$.

(a) Determina el módulo del campo magnético en la región entre los dos conductores ($a<r<b$).

(b) Determina el módulo del campo magnético en la región externa al cable coaxial ($r>b$).

(c) Halla el módulo del campo magnético en el interior del cilindro interno ($r<a$) si la corriente está distribuida uniformemente en su sección transversal.

(d) Calcula la energía almacenada en el campo magnético por unidad de longitud del cable.

# pistas

(a) Aplica la ley de Ampère a un círculo de radio $r$ centrado en el eje.

(b) ¿Cuánta corriente total encierra el círculo?

(c) La corriente encerrada es proporcional al área $\pi r^2$.

(d) Integra $B^2/2\mu_0$ en $2\pi r\,dr$, por separado para $r<a$ y $a<r<b$.

# resultados

(a) $B=\dfrac{\mu_0i}{2\pi r}$

(b) $B=0$

(c) $B=\dfrac{\mu_0i\,r}{2\pi a^2}$

(d) $\dfrac U\ell=\dfrac{\mu_0i^2}{4\pi}\bigg[\dfrac14+\ln\dfrac ba\bigg]$

# solución

(a) **Ley de Ampère.** Por simetría, $B$ es tangente al círculo de radio $r$ y constante en él. Entre los conductores encierra $i$:

$$B\cdot2\pi r=\mu_0i\;\Rightarrow\;B=\frac{\mu_0i}{2\pi r}$$

(b) **Fuera.** Las corrientes opuestas se cancelan, $i-i=0$:

$$B=0$$

(c) **Dentro del cilindro.** La corriente encerrada es la fracción de área:

$$i(r)=i\,\frac{\pi r^2}{\pi a^2}=i\,\frac{r^2}{a^2}$$

$$B=\frac{\mu_0i(r)}{2\pi r}=\frac{\mu_0i\,r}{2\pi a^2}$$

(d) **Densidad de energía.** $u=B^2/2\mu_0$, en capas de volumen $2\pi r\ell\,dr$.

**Dentro del cilindro interno.**

$$\frac{U_1}\ell=\int_0^a\frac1{2\mu_0}\bigg(\frac{\mu_0i\,r}{2\pi a^2}\bigg)^2\,2\pi r\,dr$$

$$\frac{U_1}\ell=\frac{\mu_0i^2}{4\pi a^4}\int_0^ar^3dr=\frac{\mu_0i^2}{16\pi}$$

**Entre los conductores.**

$$\frac{U_2}\ell=\int_a^b\frac1{2\mu_0}\bigg(\frac{\mu_0i}{2\pi r}\bigg)^2\,2\pi r\,dr$$

$$\frac{U_2}\ell=\frac{\mu_0i^2}{4\pi}\int_a^b\frac{dr}r=\frac{\mu_0i^2}{4\pi}\ln\frac ba$$

**Total.** Fuera no hay campo:

$$\frac U\ell=\frac{\mu_0i^2}{4\pi}\bigg[\frac14+\ln\frac ba\bigg]$$
