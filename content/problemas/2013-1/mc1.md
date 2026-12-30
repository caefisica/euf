---
title: Refracción de una partícula entre dos potenciales
topics: [newton]
---

# pt

Uma partícula de massa $m$ move-se com velocidade $\vec v_1$ no semi-plano superior até ser desviada ao atingir o semi-plano inferior, onde passa a se propagar com velocidade $\vec v_2$, conforme ilustrado na figura abaixo. Observa-se experimentalmente as seguintes características: *i)* a partícula passa do meio 1 ao meio 2 desde que $v_1>v_{min}$; *ii)* a partícula se move de modo retilíneo e uniforme em cada um dos semi-planos; *iii)* o ângulo de saída $\theta_2$ é diferente do ângulo de entrada $\theta_1$, o que nos faz presumir que em cada meio a partícula esteja sob ação de diferentes potenciais $U_1$ e $U_2$.

![A partícula chega à origem pelo semi-plano superior, de potencial U1, com ângulo θ1 em relação ao eixo y. Sai pelo semi-plano inferior, de potencial U2, com ângulo θ2, menor no desenho](mc1-refraccion.svg)

(a) Com base no experimento, esboce o gráfico do potencial $U$ em função de $y$ para $x$ fixo (justificando o gráfico).

(b) Determine $v_2$ em termos de $v_1$, de $m$ e dos potenciais $U_1$ e $U_2$. Qual é a velocidade $v_{min}$ acima da qual observa-se a passagem da partícula do meio 1 para o meio 2?

(c) Determine o índice de refração $\sin\theta_1/\sin\theta_2$ em termos de $m$, $v_1$ e dos potenciais em cada meio.

# es

Una partícula de masa $m$ se mueve con velocidad $\vec v_1$ en el semiplano superior hasta que se desvía al llegar al semiplano inferior, donde pasa a propagarse con velocidad $\vec v_2$, como ilustra la figura. Se observan experimentalmente las siguientes características: *i)* la partícula pasa del medio 1 al medio 2 siempre que $v_1>v_{min}$; *ii)* la partícula se mueve de modo rectilíneo y uniforme en cada uno de los semiplanos; *iii)* el ángulo de salida $\theta_2$ es diferente del ángulo de entrada $\theta_1$, lo que nos hace suponer que en cada medio la partícula está bajo la acción de potenciales diferentes $U_1$ y $U_2$.

![La partícula llega al origen por el semiplano superior, de potencial U1, con ángulo θ1 respecto al eje y. Sale por el semiplano inferior, de potencial U2, con ángulo θ2, menor en el dibujo](mc1-refraccion.svg)

(a) Con base en el experimento, esboza la gráfica del potencial $U$ en función de $y$ para $x$ fijo (justifica la gráfica).

(b) Determina $v_2$ en términos de $v_1$, de $m$ y de los potenciales $U_1$ y $U_2$. ¿Cuál es la velocidad $v_{min}$ por encima de la cual se observa el paso de la partícula del medio 1 al medio 2?

(c) Determina el índice de refracción $\sin\theta_1/\sin\theta_2$ en términos de $m$, $v_1$ y de los potenciales en cada medio.

# pistas

(a) ¿Qué dice *ii)* sobre la fuerza dentro de cada medio? ¿Qué dice *i)* sobre cuál potencial es mayor?

(b) Conserva la energía. Para $v_{min}$, piensa qué componente de la velocidad cambia al cruzar.

(c) La fuerza en la frontera es vertical, así que $v_x$ no cambia.

# resultados

(a) Tu esquema debe mostrar:

- $U=U_1$ constante para $y>0$ y $U=U_2$ constante para $y<0$, porque no hay fuerza dentro de cada medio.
- Un salto en $y=0$, con $U_2>U_1$, porque existe una velocidad mínima para pasar.

(b) Las dos velocidades son:

- $v_2=\sqrt{v_1^2-\dfrac{2(U_2-U_1)}m}$
- $v_{min}=\dfrac1{\cos\theta_1}\sqrt{\dfrac{2(U_2-U_1)}m}$, que en incidencia normal es $\sqrt{\dfrac{2(U_2-U_1)}m}$

(c) $\dfrac{\sin\theta_1}{\sin\theta_2}=\sqrt{1-\dfrac{2(U_2-U_1)}{mv_1^2}}$

Con $U_2>U_1$ es menor que 1 y $\theta_2>\theta_1$. El dibujo del examen muestra lo contrario, y no concuerda con *i)*.

# solución

(a) **Dentro de cada medio.** El movimiento es rectilíneo y uniforme, así que no hay fuerza. Como $\vec F=-\nabla U$, $U$ es constante en cada semiplano.

**En la frontera.** La velocidad cambia, así que hay una fuerza en $y=0$ y el potencial salta de un valor al otro.

**Cuál es mayor.** Solo hace falta una velocidad mínima si la partícula debe subir un escalón. Entonces $U_2>U_1$:

![Gráfica de U en función de y. Para y negativo, U vale U2. Para y positivo, U vale U1, que es menor. El salto está en y = 0](mc1-potencial.svg)

**Sobre el dibujo del examen.** Muestra $\theta_2<\theta_1$. Eso corresponde a una partícula que gana velocidad, con $U_2<U_1$, y en ese caso pasaría siempre, sin velocidad mínima. El enunciado *i)* y el dibujo no concuerdan. Aquí se sigue el enunciado. Las fórmulas de $v_2$ y del índice valen en los dos casos.

(b) **Conservación de la energía.**

$$\frac12mv_1^2+U_1=\frac12mv_2^2+U_2$$

$$v_2=\sqrt{v_1^2-\frac{2(U_2-U_1)}m}$$

**Componentes.** $U$ no depende de $x$, así que no hay fuerza en esa dirección y $v_x$ se conserva. Todo el cambio ocurre en $v_y$:

$$\frac12mv_{2y}^2=\frac12mv_{1y}^2-(U_2-U_1)$$

**Velocidad mínima.** La partícula pasa si $v_{2y}^2>0$. Con $v_{1y}=v_1\cos\theta_1$:

$$\frac12mv_1^2\cos^2\theta_1>U_2-U_1$$

$$v_{min}=\frac1{\cos\theta_1}\sqrt{\frac{2(U_2-U_1)}m}$$

Es menor en incidencia normal, $\theta_1=0$. Si $v_1<v_{min}$, la partícula se refleja.

(c) **Conservación de $v_x$.**

$$v_1\sin\theta_1=v_2\sin\theta_2$$

$$\frac{\sin\theta_1}{\sin\theta_2}=\frac{v_2}{v_1}=\sqrt{1-\frac{2(U_2-U_1)}{mv_1^2}}$$

En la luz, el índice relativo es $v_1/v_2$. Aquí el cociente es el inverso.
