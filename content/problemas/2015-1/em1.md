---
title: Espira que se aleja de un cable
topics: [induccion, magnetostatica]
---

# pt

Uma espira condutora retangular (comprimento $a$, largura $b$ e resistência $R$) situa-se nas vizinhanças de um fio reto infinitamente longo que é percorrido por uma corrente $i$ para a direita, conforme a figura. A espira afasta-se do fio com uma velocidade constante $\vec v$, de forma que a distância do centro da espira ao fio é dada por $s(t)=s_0+vt$. Calcule:

![Fio horizontal com corrente i para a direita; abaixo, uma espira retangular de comprimento a paralelo ao fio e largura b, com o centro a uma distância s(t) do fio, que se move para baixo com velocidade v](em1-espira.svg)

(a) o módulo do campo magnético produzido pela corrente num ponto situado a uma distância $r$ do fio. Indique a direção e o sentido do campo na região delimitada pela espira;

(b) o fluxo magnético na região delimitada pela espira para um dado valor de $s(t)$;

(c) a força eletromotriz induzida na espira para uma certa distância $s(t)$;

(d) a corrente induzida na espira, $i_{ind}$. Indique o sentido da mesma.

# es

Una espira conductora rectangular (longitud $a$, ancho $b$ y resistencia $R$) está cerca de un cable recto infinitamente largo por el que circula una corriente $i$ hacia la derecha, como en la figura. La espira se aleja del cable con velocidad constante $\vec v$, de modo que la distancia del centro de la espira al cable es $s(t)=s_0+vt$. Calcula:

![Cable horizontal con corriente i hacia la derecha; debajo, una espira rectangular de longitud a paralela al cable y ancho b, con el centro a una distancia s(t) del cable, que se mueve hacia abajo con velocidad v](em1-espira.svg)

(a) el módulo del campo magnético producido por la corriente en un punto situado a una distancia $r$ del cable. Indica la dirección y el sentido del campo en la región delimitada por la espira;

(b) el flujo magnético en la región delimitada por la espira para un valor dado de $s(t)$;

(c) la fuerza electromotriz inducida en la espira para una cierta distancia $s(t)$;

(d) la corriente inducida en la espira, $i_{ind}$. Indica su sentido.

# pistas

(a) Aplica la ley de Ampère a una circunferencia de radio $r$ centrada en el cable. El sentido sale de la regla de la mano derecha.

(b) El campo cambia con $r$: divide la espira en franjas de largo $a$ y ancho $dr$, paralelas al cable.

(c) Deriva el flujo respecto del tiempo, con $ds/dt=v$.

(d) El flujo disminuye. ¿Qué campo debe crear la corriente inducida para oponerse a ese cambio?

# resultados

(a) $B=\dfrac{\mu_0i}{2\pi r}$, perpendicular al plano de la espira y hacia dentro de la hoja

(b) $\Phi=\dfrac{\mu_0ia}{2\pi}\ln\dfrac{2s+b}{2s-b}$

(c) $\varepsilon=\dfrac{2\mu_0iabv}{\pi(4s^2-b^2)}$

(d) $i_{ind}=\dfrac{2\mu_0iabv}{\pi R(4s^2-b^2)}$, en sentido horario

# solución

(a) Por simetría, $B$ es constante en una circunferencia de radio $r$ centrada en el cable. La ley de Ampère da:

$$B\cdot2\pi r=\mu_0i$$

$$B=\frac{\mu_0i}{2\pi r}$$

**Dirección y sentido.** Con el pulgar de la mano derecha hacia la derecha, los dedos entran en la hoja por debajo del cable. En la espira el campo es perpendicular a la hoja y apunta hacia dentro.

(b) Los lados paralelos al cable están a $s-\frac b2$ y $s+\frac b2$. Una franja a distancia $r$ tiene área $a\,dr$:

$$\Phi=\int_{s-b/2}^{s+b/2}\frac{\mu_0i}{2\pi r}\,a\,dr$$

$$\Phi=\frac{\mu_0ia}{2\pi}\ln\frac{s+b/2}{s-b/2}=\frac{\mu_0ia}{2\pi}\ln\frac{2s+b}{2s-b}$$

(c) Por la ley de Faraday, con $ds/dt=v$:

$$\varepsilon=-\frac{d\Phi}{dt}=-v\,\frac{d\Phi}{ds}$$

$$\varepsilon=-\frac{\mu_0iav}{2\pi}\bigg(\frac2{2s+b}-\frac2{2s-b}\bigg)$$

$$\varepsilon=\frac{2\mu_0iabv}{\pi(4s^2-b^2)}$$

Aquí $s=s_0+vt$.

**Comprobación.** También se obtiene con los dos lados paralelos al cable, donde $\vec v\times\vec B$ empuja las cargas: $\varepsilon=av\big[B(s-\frac b2)-B(s+\frac b2)\big]$ da lo mismo.

(d) Por la ley de Ohm:

$$i_{ind}=\frac\varepsilon R=\frac{2\mu_0iabv}{\pi R(4s^2-b^2)}$$

**Sentido.** El flujo entra en la hoja y disminuye al alejarse la espira. Por la ley de Lenz, la corriente inducida crea un campo que también entra en la hoja: circula en sentido horario.
