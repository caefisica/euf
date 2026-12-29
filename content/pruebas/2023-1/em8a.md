---
title: Trayectorias posibles con E en x y B en z
topics: [magnetostatica, electrostatica]
paper: false
---
# pt
Em uma região do espaço, há um campo elétrico $\vec E=E_0\hat x$ e um campo magnético $\vec B=B_0\hat z$ (com $E_0>0$ e $B_0>0$). Nessa mesma região, há ainda uma partícula massiva de carga elétrica positiva. Além disso, sabe-se que o vetor velocidade dessa partícula está contido no plano $xy$. Dentre as trajetórias ilustradas abaixo, indique aquelas que representam possíveis trajetórias da partícula.

![Eixos: x para a direita, y para cima. Trajetória 1: três arcos salientes para a direita, percorridos de cima para baixo. 2: reta para baixo. 3: três arcos salientes para a esquerda, percorridos de baixo para cima. 4: reta para cima. 5: curva com laços na parte de cima, que avança para a direita. 6: curva com laços na parte de baixo, que avança para a direita.](em8a-trayectorias.svg)

- [x] 1 e 2
- [ ] 1 e 4
- [ ] 2 e 3
- [ ] 3 e 4
- [ ] 5 e 6

# es
En una región del espacio hay un campo eléctrico $\vec E=E_0\hat x$ y un campo magnético $\vec B=B_0\hat z$ (con $E_0>0$ y $B_0>0$). En esa misma región hay una partícula masiva de carga eléctrica positiva. Además, se sabe que el vector velocidad de esta partícula está contenido en el plano $xy$. Entre las trayectorias de la figura, indica cuáles son posibles trayectorias de la partícula.

![Ejes: x hacia la derecha, y hacia arriba. Trayectoria 1: tres arcos que sobresalen a la derecha, recorridos de arriba hacia abajo. 2: recta hacia abajo. 3: tres arcos que sobresalen a la izquierda, recorridos de abajo hacia arriba. 4: recta hacia arriba. 5: curva con lazos en la parte de arriba, que avanza hacia la derecha. 6: curva con lazos en la parte de abajo, que avanza hacia la derecha.](em8a-trayectorias.svg)

- [x] 1 y 2
- [ ] 1 y 4
- [ ] 2 y 3
- [ ] 3 y 4
- [ ] 5 y 6

# pistas
1. Empieza por las rectas. Para ir en línea recta, la fuerza eléctrica y la magnética deben cancelarse.
2. Una partícula que parte del reposo empieza a moverse en la dirección de $\vec E$.
3. En promedio, la partícula avanza en la dirección de $\vec E\times\vec B$.

# errores

1. La 4 es recta, pero va hacia arriba. Ahí la fuerza magnética apunta hacia $+x$, igual que la eléctrica, y no la cancela.
2. La 3 avanza hacia arriba. El avance promedio va en la dirección de $\vec E\times\vec B$, que es $-\hat y$.
3. Las dos avanzan hacia arriba. $\hat x\times\hat z=-\hat y$, así que la carga avanza hacia abajo.
4. Las dos avanzan en la dirección de $\vec E$. Con un campo magnético, el avance promedio es perpendicular a los dos campos.

# solución
**Las rectas.** La fuerza total es $q(\vec E+\vec v\times\vec B)$. Para anularla con una velocidad $\vec v=v\,\hat y$:

$$\vec v\times\vec B=vB_0\,\hat y\times\hat z=vB_0\,\hat x$$

Tiene que valer $-E_0\,\hat x$, así que $v=-E_0/B_0$. La partícula va **hacia abajo**: la trayectoria 2 es posible y la 4 no.

**Las curvas.** Llamamos $\vec v_d=-\dfrac{E_0}{B_0}\,\hat y$ a esa velocidad y escribimos cualquier otra como $\vec v=\vec v_d+\vec u$. La fuerza es

$$\vec F=q(\vec E+\vec v_d\times\vec B)+q\,\vec u\times\vec B$$

El paréntesis es cero, porque así elegimos $\vec v_d$. Como $\vec v_d$ es constante, la segunda ley de Newton queda

$$m\,\frac{\dd\vec u}{\dd t}=q\,\vec u\times\vec B$$

Es la ecuación de una carga en un campo magnético solo: $\vec u$ gira en círculos con módulo constante. El movimiento completo es ese giro más un arrastre con velocidad $\vec v_d$.

La partícula avanza en promedio hacia abajo. Las trayectorias 5 y 6 avanzan hacia la derecha y la 3 hacia arriba, así que ninguna es posible. Queda la 1.

**Comprobación.** En la 1, la partícula parte del reposo. El campo eléctrico la empuja hacia $+x$, y la fuerza magnética la desvía hacia abajo, porque $\hat x\times\hat z=-\hat y$. Luego frena, se detiene y empieza otro arco. Es una cicloide.

**Error común.** Pensar que la carga avanza en la dirección de $\vec E$. Con un campo magnético, el avance promedio es perpendicular a los dos campos.
