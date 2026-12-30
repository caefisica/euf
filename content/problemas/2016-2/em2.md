---
title: Aro cuadrado que sale de un campo magnético
topics: [induccion]
---

# pt

Um aro quadrado rígido de arame com lado $L$ tem resistência elétrica total $R$. O aro está no plano $xy$ de um sistema de coordenadas e move-se com velocidade $\vec v$ para fora da região onde há um campo magnético uniforme $\vec B$ (área sombreada na figura abaixo) apontando para fora da página (sentido de $z$ positivo). Considere o instante em que o vértice da esquerda do aro está a uma distância $s$ dentro da área sombreada $(0<s<\sqrt2L/2)$.

![Um aro quadrado de lado L, com uma diagonal horizontal, sai para a direita com velocidade v da região sombreada com campo B para fora da página. O seu vértice esquerdo está a uma distância s dentro da região.](em2-aro.svg)

(a) Calcule o fluxo do campo magnético através do aro como função de $s$.

(b) Determine o valor e o sentido de circulação da corrente elétrica induzida no aro.

(c) Calcule a força magnética total (módulo, direção e sentido) sobre o aro quando a corrente induzida circula nele. Que força adicional à força magnética deve ser aplicada no aro para que ele se mova com velocidade constante sob a ação exclusiva dessas duas forças?

# es

Un aro cuadrado rígido de alambre, de lado $L$, tiene resistencia eléctrica total $R$. El aro está en el plano $xy$ de un sistema de coordenadas y se mueve con velocidad $\vec v$ hacia fuera de la región donde hay un campo magnético uniforme $\vec B$ (área sombreada en la figura) que apunta hacia fuera de la página (sentido de $z$ positivo). Considera el instante en que el vértice izquierdo del aro está a una distancia $s$ dentro del área sombreada $(0<s<\sqrt2L/2)$.

![Un aro cuadrado de lado L, con una diagonal horizontal, sale hacia la derecha con velocidad v de la región sombreada, con campo B hacia fuera de la página. Su vértice izquierdo está a una distancia s dentro de la región.](em2-aro.svg)

(a) Calcula el flujo del campo magnético a través del aro en función de $s$.

(b) Determina el valor y el sentido de circulación de la corriente eléctrica inducida en el aro.

(c) Calcula la fuerza magnética total (módulo, dirección y sentido) sobre el aro cuando circula en él la corriente inducida. ¿Qué fuerza, además de la magnética, hay que aplicar al aro para que se mueva con velocidad constante solo con esas dos fuerzas?

# pistas

(a) Solo cuenta la parte del aro que está dentro del campo. Es un triángulo con un ángulo recto.

(b) ¿Cómo se relaciona $ds/dt$ con $v$? Para el sentido, mira si el flujo aumenta o disminuye.

(c) Calcula la fuerza sobre cada uno de los dos lados que están en el campo. Una componente se cancela.

# resultados

(a) $\Phi=Bs^2$

(b) $I=\dfrac{2Bsv}R$, en sentido antihorario

(c) $\vec F_m=-\dfrac{4B^2s^2v}R\,\hat x$, hacia la izquierda, contra el movimiento

Hay que aplicar una fuerza de igual módulo hacia la derecha: $\vec F=+\dfrac{4B^2s^2v}R\,\hat x$

# solución

(a) La parte del aro dentro del campo es un triángulo. Su vértice es el del cuadrado, con un ángulo de $90°$, y la diagonal del aro lo divide en dos ángulos de $45°$.

La altura del triángulo es $s$. Como los lados forman $45°$ con ella, a cada lado de la diagonal la base mide $s$, y en total $2s$:

$$A=\frac12(2s)s=s^2$$

El campo es uniforme y perpendicular al aro. Con la normal hacia fuera de la página:

$$\Phi=BA=Bs^2$$

(b) **Valor.** El aro sale, así que $s$ disminuye: $ds/dt=-v$. La ley de Faraday da:

$$\varepsilon=-\frac{d\Phi}{dt}=-2Bs\frac{ds}{dt}=2Bsv$$

$$I=\frac\varepsilon R=\frac{2Bsv}R$$

**Sentido.** El flujo hacia fuera de la página disminuye. Por la ley de Lenz, la corriente crea un campo que se opone a ese cambio, es decir, hacia fuera de la página dentro del aro. Con la regla de la mano derecha, circula en **sentido antihorario**.

Es lo mismo que dice el signo: con la normal hacia fuera, $\varepsilon>0$ corresponde al sentido antihorario.

(c) Solo reciben fuerza los dos tramos que están en el campo, desde el vértice izquierdo hasta el borde de la región. Cada uno mide $\ell=\sqrt2s$.

**Tramo superior.** La corriente antihoraria baja por él hacia el vértice, en la dirección $-(\hat x+\hat y)/\sqrt2$:

$$\vec F_1=I\ell\left[-\frac{\hat x+\hat y}{\sqrt2}\right]\times B\hat z$$

Usamos $\hat x\times\hat z=-\hat y$ y $\hat y\times\hat z=\hat x$:

$$\vec F_1=\frac{I\ell B}{\sqrt2}(-\hat x+\hat y)=IBs(-\hat x+\hat y)$$

**Tramo inferior.** La corriente se aleja del vértice, en la dirección $(\hat x-\hat y)/\sqrt2$:

$$\vec F_2=I\ell\left[\frac{\hat x-\hat y}{\sqrt2}\right]\times B\hat z=IBs(-\hat x-\hat y)$$

**Total.** Las componentes $y$ se cancelan. Con la corriente de (b):

$$\vec F_m=-2IBs\,\hat x=-\frac{4B^2s^2v}R\,\hat x$$

Apunta hacia la izquierda y frena el aro.

**Fuerza adicional.** Con velocidad constante la fuerza total es cero, así que hay que tirar hacia la derecha con el mismo módulo:

$$\vec F=+\frac{4B^2s^2v}R\,\hat x$$

**Comprobación.** La potencia de esa fuerza es $Fv=4B^2s^2v^2/R$, igual a la que disipa la resistencia, $RI^2$.
