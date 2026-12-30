---
title: Campo de un segmento de alambre y de una espira cuadrada
topics: [magnetostatica, induccion]
---

# pt

![Figura (a): segmento de fio de comprimento L com corrente i e ponto P a uma distância R do seu centro. Figura (b): espira quadrada de lado L com corrente i e centro S. Figura (c): espira quadrada de lado L cujo centro está a uma distância D de um fio longo com corrente i'.](em2-hilos.svg)

(a) Um segmento retilíneo de fio, de comprimento $L$, transporta uma corrente $i$. Calcule o módulo do campo magnético $B$, produzido pelo segmento no ponto $P$, localizado a uma distância $R$ do segmento e equidistante de suas extremidades, como mostra a Figura (a).

(b) Use o resultado do item (a) e obtenha $B$ quando $R\ll L$. Compare o resultado com o módulo do campo magnético gerado por um fio muito longo.

(c) Considere agora uma espira quadrada de fio, de lado $L$, transportando uma corrente $i$, como na Figura (b). Calcule o módulo do campo magnético $B$ no ponto $S$, localizado no centro da espira.

(d) Uma espira quadrada de fio, de lado $L$ e sem nenhuma corrente, é colocada próxima a um fio infinitamente longo que transporta uma corrente $i'$. A distância do fio longo ao centro da espira é $D$, como mostrado na Figura (c). Determine a intensidade do fluxo magnético gerado pelo fio através da espira.

# es

![Figura (a): segmento de alambre de longitud L con corriente i y un punto P a una distancia R de su centro. Figura (b): espira cuadrada de lado L con corriente i y centro S. Figura (c): espira cuadrada de lado L cuyo centro está a una distancia D de un alambre largo con corriente i'.](em2-hilos.svg)

(a) Un segmento recto de alambre, de longitud $L$, lleva una corriente $i$. Calcula el módulo del campo magnético $B$ que produce en el punto $P$, a una distancia $R$ del segmento y equidistante de sus extremos, como muestra la Figura (a).

(b) Con el resultado de la parte (a), obtén $B$ cuando $R\ll L$. Compáralo con el módulo del campo magnético de un alambre muy largo.

(c) Considera ahora una espira cuadrada de alambre, de lado $L$, con una corriente $i$, como en la Figura (b). Calcula el módulo del campo magnético $B$ en el punto $S$, el centro de la espira.

(d) Una espira cuadrada de alambre, de lado $L$ y sin corriente, está cerca de un alambre infinitamente largo que lleva una corriente $i'$. La distancia del alambre largo al centro de la espira es $D$, como muestra la Figura (c). Determina la intensidad del flujo magnético del alambre a través de la espira.

# pistas

(a) Ley de Biot-Savart. En $P$, todos los trozos del alambre producen un campo en la misma dirección.

(b) ¿Qué término de la raíz se puede despreciar?

(c) El centro está a una distancia $L/2$ de cada lado. ¿Los cuatro campos se suman o se cancelan?

(d) El campo del alambre cambia con la distancia. Divide la espira en tiras paralelas al alambre.

# resultados

(a) $B=\dfrac{\mu_0iL}{2\pi R\sqrt{L^2+4R^2}}$

(b) $B\approx\dfrac{\mu_0i}{2\pi R}$, igual al de un alambre muy largo.

(c) $B=\dfrac{2\sqrt2\,\mu_0i}{\pi L}$

(d) $\Phi=\dfrac{\mu_0i'L}{2\pi}\ln\dfrac{2D+L}{2D-L}$

# solución

(a) **Biot-Savart.** Ponemos el segmento en el eje $x$, con su centro en el origen. El trozo $dx$ está a una distancia $r=\sqrt{x^2+R^2}$ de $P$. El ángulo $\varphi$ entre la corriente y la línea hacia $P$ cumple $\sin\varphi=R/r$:

$$dB=\frac{\mu_0i}{4\pi}\frac{\sin\varphi\,dx}{r^2}=\frac{\mu_0i}{4\pi}\frac{R\,dx}{(x^2+R^2)^{3/2}}$$

Todos los $dB$ son perpendiculares al plano de la figura y apuntan hacia el mismo lado, así que se suman:

$$B=\frac{\mu_0iR}{4\pi}\int_{-L/2}^{L/2}\frac{dx}{(x^2+R^2)^{3/2}}$$

**Integral.** La primitiva es $\dfrac x{R^2\sqrt{x^2+R^2}}$. Entre los límites:

$$B=\frac{\mu_0i}{4\pi R}\cdot\frac L{\sqrt{L^2/4+R^2}}$$

$$B=\frac{\mu_0iL}{2\pi R\sqrt{L^2+4R^2}}$$

(b) Si $R\ll L$, despreciamos $4R^2$ frente a $L^2$ y la raíz vale $L$:

$$B\approx\frac{\mu_0i}{2\pi R}$$

Es el campo que da la ley de Ampère para un alambre infinito, $B\cdot2\pi R=\mu_0i$. Muy cerca del segmento, sus extremos no se notan.

(c) **Un lado.** El centro está a $R=L/2$ de cada lado, así que $4R^2=L^2$:

$$B_1=\frac{\mu_0iL}{2\pi\frac L2\sqrt{2L^2}}=\frac{\mu_0i}{\sqrt2\,\pi L}$$

**Los cuatro.** Por la regla de la mano derecha, los cuatro campos apuntan hacia el mismo lado:

$$B=4B_1=\frac{4\mu_0i}{\sqrt2\,\pi L}=\frac{2\sqrt2\,\mu_0i}{\pi L}$$

(d) **Una tira.** A una distancia $y$ del alambre, el campo es $\mu_0i'/2\pi y$, perpendicular a la espira. Una tira de largo $L$ y ancho $dy$ recibe el flujo:

$$d\Phi=\frac{\mu_0i'}{2\pi y}L\,dy$$

**Toda la espira.** Va de $y=D-L/2$ a $y=D+L/2$:

$$\Phi=\frac{\mu_0i'L}{2\pi}\int_{D-L/2}^{D+L/2}\frac{dy}y$$

$$\Phi=\frac{\mu_0i'L}{2\pi}\ln\frac{2D+L}{2D-L}$$

**Comprobación.** Si $D\gg L$, el logaritmo tiende a $L/D$ y $\Phi\approx\frac{\mu_0i'}{2\pi D}L^2$: el campo en el centro por el área.
