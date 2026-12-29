---
title: La segunda de cuatro masas con resortes
topics: [oscilaciones-acopladas, newton]
paper: false
---
# pt
Um conjunto de quatro massas acopladas por molas ideais está sobre um plano horizontal sem atrito, com as massas das extremidades ligadas a paredes rígidas e imóveis, tal como ilustrado na figura abaixo. Supondo apenas movimentos unidimensionais, e denotando por $x_i$ a posição da massa $m_i$ em relação à parede da esquerda, qual é a equação de movimento da massa $m_2$? Considere as massas como partículas puntiformes.

![Quatro massas em linha entre duas paredes. Da esquerda para a direita: parede, mola k1, massa m1, mola k2, massa m2, mola k3, massa m3, mola k4, massa m4, mola k5, parede.](mc8a-masas.svg)

- [x] $\ddot x_2+\dfrac{k_2}{m_2}(x_2-x_1)+\dfrac{k_3}{m_2}(x_2-x_3)=0$
- [ ] $\ddot x_2+\dfrac{k_2}{m_2}(x_2+x_1)+\dfrac{k_3}{m_2}(x_2+x_3)=0$
- [ ] $\ddot x_2+\dfrac{k_3}{m_2}(x_2-x_1)+\dfrac{k_2}{m_2}(x_2-x_3)=0$
- [ ] $\ddot x_2-\dfrac{k_2}{m_2}(x_2-x_1)-\dfrac{k_3}{m_2}(x_2-x_3)=0$
- [ ] $\ddot x_2+\dfrac{k_2+k_3}{m_2}x_2=0$

# es
Un conjunto de cuatro masas acopladas por resortes ideales está sobre un plano horizontal sin fricción, con las masas de los extremos unidas a paredes rígidas e inmóviles, como muestra la figura. Supón solo movimientos en una dimensión y llama $x_i$ a la posición de la masa $m_i$ respecto a la pared izquierda. ¿Cuál es la ecuación de movimiento de la masa $m_2$? Considera las masas como partículas puntuales.

![Cuatro masas en línea entre dos paredes. De izquierda a derecha: pared, resorte k1, masa m1, resorte k2, masa m2, resorte k3, masa m3, resorte k4, masa m4, resorte k5, pared.](mc8a-masas.svg)

# pistas
1. ¿Qué resortes tocan a $m_2$? Los demás no aparecen en su ecuación.
2. La fuerza de cada resorte depende de la diferencia entre las posiciones de sus dos extremos.
3. Si $m_2$ se mueve a la derecha y las otras quedan quietas, los dos resortes la empujan de vuelta. Usa eso para revisar los signos.

# errores

1. Suma las posiciones. El estiramiento de un resorte depende de la diferencia entre sus extremos: si todas las masas se mueven igual, $k_2$ y $k_3$ no se estiran.
2. Intercambia los resortes. El que une $m_1$ con $m_2$ es $k_2$, y el que une $m_2$ con $m_3$ es $k_3$.
3. Tiene los signos al revés. La fuerza alejaría a la masa del equilibrio en lugar de devolverla.
4. Deja quietas a las vecinas. Solo vale si $x_1=x_3=0$.

# solución
Se suman las fuerzas de los resortes que tocan a $m_2$ y se aplica la segunda ley de Newton. Son dos: $k_2$, que la une a $m_1$, y $k_3$, que la une a $m_3$. El plano no tiene fricción, y no hay más fuerzas horizontales.

Medimos cada $x_i$ desde la posición de equilibrio, con el sentido positivo hacia la derecha. En el equilibrio las fuerzas ya se cancelan, así que solo cuenta lo que cambia la longitud de cada resorte.

**Resorte $k_2$.** Va de $m_1$ a $m_2$ y se alarga $x_2-x_1$. Un resorte estirado se encoge, así que jala a $m_2$ hacia la izquierda:

$$F_2=-k_2(x_2-x_1)$$

**Resorte $k_3$.** Va de $m_2$ a $m_3$ y se alarga $x_3-x_2$. Estirado, jala a $m_2$ hacia la derecha:

$$F_3=k_3(x_3-x_2)=-k_3(x_2-x_3)$$

Si una de esas diferencias es negativa, el resorte está comprimido y la fuerza cambia de sentido sola.

**Segunda ley.**

$$m_2\ddot x_2=-k_2(x_2-x_1)-k_3(x_2-x_3)$$

Dividimos entre $m_2$ y pasamos todo a un lado:

$$\ddot x_2+\frac{k_2}{m_2}(x_2-x_1)+\frac{k_3}{m_2}(x_2-x_3)=0$$

**Comprobación.** Si las tres masas se desplazan lo mismo, $x_1=x_2=x_3$, esos dos resortes no cambian de longitud y la aceleración de $m_2$ es cero.

**Un detalle del enunciado.** El texto mide $x_i$ desde la pared. Así, la ecuación tendría además un término constante con las longitudes naturales de los resortes, $(k_3l_3-k_2l_2)/m_2$. Ese término desaparece al medir desde el equilibrio, que es como hay que leer las opciones.
