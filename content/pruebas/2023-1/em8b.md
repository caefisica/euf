---
title: Trayectorias posibles con E en y y B en z
topics: [magnetostatica, electrostatica]
paper: false
---
# pt
Em uma região do espaço, há um campo elétrico $\vec E=E_0\hat y$ e um campo magnético $\vec B=B_0\hat z$ (com $E_0>0$ e $B_0>0$). Nessa mesma região, há ainda uma partícula massiva de carga elétrica positiva. Além disso, sabe-se que o vetor velocidade dessa partícula está contido no plano $xy$. Dentre as trajetórias ilustradas abaixo, indique aquelas que representam possíveis trajetórias da partícula.

![Eixos: x para a direita, y para cima. Trajetória 1: três arcos salientes para baixo, percorridos da direita para a esquerda. 2: reta para a esquerda. 3: três arcos salientes para cima, percorridos da esquerda para a direita. 4: reta para a direita. 5: curva com laços do lado direito, que avança para cima. 6: curva com laços do lado esquerdo, que avança para cima.](em8b-trayectorias.svg)

- [x] 3 e 4
- [ ] 1 e 2
- [ ] 5 e 6
- [ ] 1 e 4
- [ ] 2 e 3

# es
En una región del espacio hay un campo eléctrico $\vec E=E_0\hat y$ y un campo magnético $\vec B=B_0\hat z$ (con $E_0>0$ y $B_0>0$). En esa misma región hay una partícula masiva de carga eléctrica positiva. Además, se sabe que el vector velocidad de esta partícula está contenido en el plano $xy$. Entre las trayectorias de la figura, indica cuáles son posibles trayectorias de la partícula.

![Ejes: x hacia la derecha, y hacia arriba. Trayectoria 1: tres arcos que sobresalen hacia abajo, recorridos de derecha a izquierda. 2: recta hacia la izquierda. 3: tres arcos que sobresalen hacia arriba, recorridos de izquierda a derecha. 4: recta hacia la derecha. 5: curva con lazos del lado derecho, que avanza hacia arriba. 6: curva con lazos del lado izquierdo, que avanza hacia arriba.](em8b-trayectorias.svg)

- [x] 3 y 4
- [ ] 1 y 2
- [ ] 5 y 6
- [ ] 1 y 4
- [ ] 2 y 3

# pistas
1. ¿Con qué velocidad se cancelan la fuerza eléctrica y la magnética? Esa partícula va en línea recta.
2. Si la carga parte del reposo, ¿hacia dónde se mueve primero? ¿Hacia dónde la desvía después el campo magnético?

# errores

1. Las dos avanzan hacia la izquierda. $\hat y\times\hat z=\hat x$, así que la carga avanza hacia la derecha.
2. Las dos avanzan en la dirección de $\vec E$. Con un campo magnético, el avance promedio es perpendicular a los dos campos.
3. La 1 avanza hacia la izquierda. El avance promedio va en la dirección de $\vec E\times\vec B$, que es $+\hat x$.
4. La 2 es recta, pero va hacia la izquierda. Ahí la fuerza magnética apunta hacia $+y$, igual que la eléctrica, y no la cancela.

# solución
**Las rectas.** Buscamos una velocidad $\vec v=v\,\hat x$ que anule la fuerza $q(\vec E+\vec v\times\vec B)$:

$$E_0\,\hat y+vB_0\,\hat x\times\hat z=0$$

Como $\hat x\times\hat z=-\hat y$,

$$(E_0-vB_0)\,\hat y=0\quad\Rightarrow\quad v=\frac{E_0}{B_0}$$

Es positiva, así que la partícula va hacia la derecha. La trayectoria 4 es posible y la 2 no.

**Las curvas.** Llamamos $\vec v_d=\dfrac{E_0}{B_0}\,\hat x$ a esa velocidad y escribimos cualquier otra como $\vec v=\vec v_d+\vec u$. La fuerza es

$$\vec F=q(\vec E+\vec v_d\times\vec B)+q\,\vec u\times\vec B$$

El paréntesis es cero, porque así elegimos $\vec v_d$. Como $\vec v_d$ es constante, la segunda ley de Newton queda

$$m\,\frac{\dd\vec u}{\dd t}=q\,\vec u\times\vec B$$

Es la ecuación de una carga en un campo magnético solo: $\vec u$ gira en círculos con módulo constante. En el movimiento completo, ese círculo se traslada **hacia la derecha** con velocidad $\vec v_d$. Las trayectorias 5 y 6 avanzan hacia arriba y la 1 hacia la izquierda, así que no son posibles. Queda la 3.

**Comprobación.** En la 3, la partícula parte del reposo y $\vec E$ la empuja hacia arriba. La fuerza magnética la desvía hacia la derecha, porque $\hat y\times\hat z=\hat x$. Eso es lo que muestra cada arco.

**Error común.** Elegir las curvas que avanzan hacia arriba, en la dirección de $\vec E$. La fuerza magnética no deja que la carga siga ganando altura: la hace volver.
