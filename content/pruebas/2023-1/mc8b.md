---
title: La tercera de cuatro masas con resortes
topics: [oscilaciones-acopladas, newton]
paper: false
---
# pt
Um conjunto de quatro massas acopladas por molas ideais está sobre um plano horizontal sem atrito, com as massas das extremidades ligadas a paredes rígidas e imóveis, tal como ilustrado na figura abaixo. Supondo apenas movimentos unidimensionais, e denotando por $x_i$ a posição da massa $m_i$ em relação à parede da esquerda, qual é a equação de movimento da massa $m_3$? Considere as massas como partículas puntiformes.

![Quatro massas em linha entre duas paredes. Da esquerda para a direita: parede, mola k1, massa m1, mola k2, massa m2, mola k3, massa m3, mola k4, massa m4, mola k5, parede.](mc8b-masas.svg)

- [x] $\ddot x_3+\dfrac{k_3}{m_3}(x_3-x_2)+\dfrac{k_4}{m_3}(x_3-x_4)=0$
- [ ] $\ddot x_3+\dfrac{k_3}{m_3}(x_3+x_2)+\dfrac{k_4}{m_3}(x_3+x_4)=0$
- [ ] $\ddot x_3+\dfrac{k_4}{m_3}(x_3-x_2)+\dfrac{k_3}{m_3}(x_3-x_4)=0$
- [ ] $\ddot x_3-\dfrac{k_3}{m_3}(x_3-x_2)-\dfrac{k_4}{m_3}(x_3-x_4)=0$
- [ ] $\ddot x_3+\dfrac{k_3+k_4}{m_3}x_3=0$

# es
Un conjunto de cuatro masas acopladas por resortes ideales está sobre un plano horizontal sin fricción, con las masas de los extremos unidas a paredes rígidas e inmóviles, como muestra la figura. Supón solo movimientos en una dimensión y llama $x_i$ a la posición de la masa $m_i$ respecto a la pared izquierda. ¿Cuál es la ecuación de movimiento de la masa $m_3$? Considera las masas como partículas puntuales.

![Cuatro masas en línea entre dos paredes. De izquierda a derecha: pared, resorte k1, masa m1, resorte k2, masa m2, resorte k3, masa m3, resorte k4, masa m4, resorte k5, pared.](mc8b-masas.svg)

# pistas
1. Aísla la masa $m_3$ y dibuja solo las fuerzas de los resortes que la tocan.
2. Imagina que $m_3$ se mueve un poco a la derecha y las demás quedan fijas. Las dos fuerzas deben apuntar a la izquierda.

# errores

1. Suma las posiciones. El estiramiento de un resorte depende de la diferencia entre sus extremos: si todas las masas se mueven igual, $k_3$ y $k_4$ no se estiran.
2. Intercambia los resortes. El que une $m_2$ con $m_3$ es $k_3$, y el que une $m_3$ con $m_4$ es $k_4$.
3. Tiene los signos al revés. La fuerza alejaría a la masa del equilibrio en lugar de devolverla.
4. Deja quietas a las vecinas. Solo vale si $x_2=x_4=0$.

# solución
La fuerza sobre $m_3$ sale de derivar la energía potencial de los resortes respecto de $x_3$. El plano no tiene fricción, y no hay más fuerzas horizontales.

**Energía potencial.** La masa $m_3$ está entre los resortes $k_3$ y $k_4$. Medimos cada $x_i$ desde el equilibrio, con el sentido positivo hacia la derecha. El resorte $k_3$ se alarga $x_3-x_2$ y el $k_4$ se alarga $x_4-x_3$:

$$U=\frac12k_3(x_3-x_2)^2+\frac12k_4(x_4-x_3)^2$$

Los otros resortes no dependen de $x_3$. Si ya están estirados en el equilibrio, eso solo agrega términos que se cancelan entre sí, porque ahí la fuerza total es cero.

**Fuerza.** Se deriva cada término con la regla de la cadena. La derivada de $x_3-x_2$ respecto de $x_3$ es $1$, y la de $x_4-x_3$ es $-1$:

$$\frac{\partial U}{\partial x_3}=k_3(x_3-x_2)-k_4(x_4-x_3)$$

**Segunda ley.** La fuerza es $-\partial U/\partial x_3$:

$$m_3\ddot x_3=-k_3(x_3-x_2)+k_4(x_4-x_3)$$

Pasamos todo a un lado y dividimos entre $m_3$. Al cambiar de lado, $-k_4(x_4-x_3)$ se escribe $k_4(x_3-x_4)$:

$$\ddot x_3+\frac{k_3}{m_3}(x_3-x_2)+\frac{k_4}{m_3}(x_3-x_4)=0$$

**Comprobación.** Con las vecinas quietas en su equilibrio, $x_2=x_4=0$, queda $\ddot x_3=-\dfrac{k_3+k_4}{m_3}x_3$. Es un oscilador con los dos resortes ayudándose.

**Error común.** Tomar esa última ecuación como respuesta olvida que las vecinas también se mueven. Y con los signos negativos en los dos términos, la fuerza alejaría a la masa del equilibrio.

**Un detalle del enunciado.** El texto mide $x_i$ desde la pared. Así, la ecuación tendría además un término constante con las longitudes naturales de los resortes, $(k_4l_4-k_3l_3)/m_3$. Al medir desde el equilibrio, ese término desaparece y queda la respuesta oficial.
