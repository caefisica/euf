---
title: Campo de un cilindro con corriente no uniforme
topics: [magnetostatica]
---

# pt

Um cilindro condutor muito longo de raio $a$ conduz uma corrente $I$ ao longo de seu eixo $z$. A densidade de corrente $\vec J$ no interior do cilindro varia de acordo com a expressão abaixo:

$$\vec J(r,\varphi,z)=\hat z\,\frac{J_0}r\sin\bigg(\frac{\pi r}a\bigg),$$

onde $r$ é a distância radial entre o ponto considerado e o eixo do cilindro.

(a) Determine a constante $J_0$ em termos de $I$ e $a$.

(b) Calcule o campo magnético $\vec B$ fora do cilindro condutor ($r>a$) e expresse seu resultado em termos de $I$ e $a$.

(c) Calcule o campo magnético $\vec B$ no interior do cilindro condutor ($r<a$) e expresse seu resultado em termos de $I$ e $a$.

(d) Esboce um gráfico qualitativo do módulo do campo magnético, $B(r)$, indicando seu comportamento em $r=0$ e $r=a$.

# es

Un cilindro conductor muy largo de radio $a$ conduce una corriente $I$ a lo largo de su eje $z$. La densidad de corriente $\vec J$ en el interior del cilindro varía según la expresión:

$$\vec J(r,\varphi,z)=\hat z\,\frac{J_0}r\sin\bigg(\frac{\pi r}a\bigg),$$

donde $r$ es la distancia radial entre el punto considerado y el eje del cilindro.

(a) Determina la constante $J_0$ en términos de $I$ y $a$.

(b) Calcula el campo magnético $\vec B$ fuera del cilindro conductor ($r>a$) y expresa tu resultado en términos de $I$ y $a$.

(c) Calcula el campo magnético $\vec B$ en el interior del cilindro conductor ($r<a$) y expresa tu resultado en términos de $I$ y $a$.

(d) Esboza un gráfico cualitativo del módulo del campo magnético, $B(r)$, e indica su comportamiento en $r=0$ y $r=a$.

# pistas

(a) $I=\displaystyle\int J\,2\pi r\,dr$. El factor $r$ cancela el $1/r$.

(b) Aplica la ley de Ampère a un círculo de radio $r$ que encierra toda la corriente.

(c) Repite la integral de (a), ahora hasta $r$.

(d) Cerca del eje, $1-\cos x\approx x^2/2$. ¿Hay salto en $r=a$?

# resultados

(a) $J_0=\dfrac I{4a}$

(b) $\vec B=\dfrac{\mu_0I}{2\pi r}\,\hat\varphi$

(c) $\vec B=\dfrac{\mu_0I}{4\pi r}\bigg[1-\cos\bigg(\dfrac{\pi r}a\bigg)\bigg]\hat\varphi$

(d) Tu esquema debe mostrar:

- $B=0$ en $r=0$, con subida lineal
- un máximo antes de $r=a$
- $B=\dfrac{\mu_0I}{2\pi a}$ en $r=a$, sin salto
- caída como $1/r$ fuera

# solución

(a) **Corriente total.**

$$I=\int_0^a\frac{J_0}r\sin\bigg(\frac{\pi r}a\bigg)2\pi r\,dr$$

$$I=2\pi J_0\bigg[-\frac a\pi\cos\frac{\pi r}a\bigg]_0^a=2\pi J_0\cdot\frac{2a}\pi=4aJ_0$$

$$J_0=\frac I{4a}$$

(b) **Ley de Ampère.** Por simetría $\vec B=B(r)\,\hat\varphi$. Un círculo de radio $r>a$ encierra $I$:

$$B\cdot2\pi r=\mu_0I\;\Rightarrow\;\vec B=\frac{\mu_0I}{2\pi r}\,\hat\varphi$$

(c) **Corriente encerrada.** Es la integral de (a) hasta $r$:

$$I(r)=2\pi J_0\,\frac a\pi\bigg[1-\cos\frac{\pi r}a\bigg]$$

Con $J_0=I/4a$:

$$I(r)=\frac I2\bigg[1-\cos\frac{\pi r}a\bigg]$$

**Campo.**

$$\vec B=\frac{\mu_0I(r)}{2\pi r}\,\hat\varphi=\frac{\mu_0I}{4\pi r}\bigg[1-\cos\frac{\pi r}a\bigg]\hat\varphi$$

(d) **Cerca del eje.** Con $1-\cos x\approx x^2/2$:

$$B\approx\frac{\mu_0I}{4\pi r}\cdot\frac{\pi^2r^2}{2a^2}=\frac{\pi\mu_0I}{8a^2}\,r$$

El campo es nulo en el eje y crece en línea recta.

**En $r=a$.** $\cos\pi=-1$, y las dos expresiones dan lo mismo:

$$B(a)=\frac{\mu_0I}{2\pi a}$$

Tampoco cambia la pendiente, porque $J(a)=0$. Fuera, $B$ ya baja como $1/r$, así que el máximo está dentro del cilindro, en $r\approx0{,}74a$.

![B en función de r: sube en línea recta desde cero, tiene un máximo antes de a y baja sin salto como 1/r](em2-campo.svg)
