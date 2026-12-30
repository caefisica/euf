---
title: Onda plana en el vacío
topics: [ondas]
---

# pt

O campo elétrico de uma onda plana monocromática no vácuo é dado por

$$\vec E(z,t)=(E_1\,\hat x+E_2\,\hat y)\,e^{i(kz-\omega t)}.$$

onde $\hat x$ e $\hat y$ são versores cartesianos nas direções $x$ e $y$, respectivamente, e $E_1$ e $E_2$ são constantes.

(a) Encontre a indução magnética $\vec B(z,t)$.

(b) Mostre que o campo elétrico e a indução magnética são ortogonais entre si.

(c) Encontre o vetor de Poynting da onda.

# es

El campo eléctrico de una onda plana monocromática en el vacío es

$$\vec E(z,t)=(E_1\,\hat x+E_2\,\hat y)\,e^{i(kz-\omega t)}.$$

donde $\hat x$ y $\hat y$ son versores cartesianos en las direcciones $x$ e $y$, respectivamente, y $E_1$ y $E_2$ son constantes.

(a) Encuentra la inducción magnética $\vec B(z,t)$.

(b) Muestra que el campo eléctrico y la inducción magnética son ortogonales entre sí.

(c) Encuentra el vector de Poynting de la onda.

# pistas

(a) Usa la ley de Faraday. En una onda plana, $\nabla\to ik\,\hat z$ y $\partial_t\to-i\omega$.

(b) Calcula $\vec E\cdot\vec B$ componente a componente.

(c) El vector de Poynting es un producto de campos: toma antes sus partes reales.

# resultados

(a) $\vec B=\dfrac1c\big(E_1\,\hat y-E_2\,\hat x\big)e^{i(kz-\omega t)}$

(b) Tu respuesta debe llegar a $\vec E\cdot\vec B\propto-E_1E_2+E_2E_1=0$

(c) Con $E_1$ y $E_2$ reales: $\vec S=\dfrac{E_1^2+E_2^2}{\mu_0c}\cos^2(kz-\omega t)\,\hat z$. Su promedio temporal es $\dfrac{E_1^2+E_2^2}{2\mu_0c}\,\hat z$.

# solución

(a) **Ley de Faraday.**

$$\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

La onda depende de $z$ y $t$ solo en la exponencial, así que $\nabla\times\vec E=ik\,\hat z\times\vec E$. $\vec B$ tiene la misma exponencial, y $\partial_t\vec B=-i\omega\vec B$:

$$ik\,\hat z\times\vec E=i\omega\vec B$$

**Resultado.** En el vacío $\omega=ck$. Con $\hat z\times\hat x=\hat y$ y $\hat z\times\hat y=-\hat x$:

$$\vec B=\frac1c\,\hat z\times\vec E$$

$$\vec B=\frac1c\big(E_1\,\hat y-E_2\,\hat x\big)e^{i(kz-\omega t)}$$

(b) Los campos físicos son las partes reales. Con $E_1$ y $E_2$ reales y $\varphi=kz-\omega t$:

$$\vec E=(E_1\,\hat x+E_2\,\hat y)\cos\varphi$$

$$\vec B=\frac1c(-E_2\,\hat x+E_1\,\hat y)\cos\varphi$$

El producto escalar es:

$$\vec E\cdot\vec B=\frac{\cos^2\varphi}c\big(-E_1E_2+E_2E_1\big)=0$$

Son ortogonales en todo punto e instante. Si $E_1$ y $E_2$ son complejos también lo son, porque $\vec B=\hat z\times\vec E/c$ vale para las partes reales.

(c) El vector de Poynting es $\vec S=\vec E\times\vec B/\mu_0$, con los campos reales. Solo hay componente $z$:

$$S_z=\frac{E_xB_y-E_yB_x}{\mu_0}$$

$$\vec S=\frac{E_1^2+E_2^2}{\mu_0c}\cos^2(kz-\omega t)\,\hat z$$

**Promedio.** El promedio de $\cos^2$ en un periodo es $\frac12$:

$$\langle\vec S\rangle=\frac{E_1^2+E_2^2}{2\mu_0c}\,\hat z$$

La energía viaja en la dirección de propagación. Si las constantes son complejas, el promedio lleva $|E_1|^2+|E_2|^2$.
