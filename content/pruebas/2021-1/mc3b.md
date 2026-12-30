---
title: Tres bloques que se deslizan con velocidad constante
topics: [newton]
paper: true
---
# pt
![Um plano inclinado duplo, com ângulo α à esquerda e β à direita. O bloco M está na rampa da esquerda, ligado por um fio que passa por uma polia no topo ao bloco m1, na rampa da direita. Outro fio liga m1, por uma polia no canto inferior direito, ao bloco m2, pendurado na vertical.](mc3a-bloques.svg)

Três blocos de massa $M$, $m_1$ e $m_2$ deslizam para a esquerda com uma velocidade constante v, como mostrado na figura. Considere que não haja atrito entre os blocos e as superfícies, que as polias girem sem atrito em torno dos eixos, mas que haja atrito suficiente entre os fios que ligam os blocos e as polias de forma a evitar que os fios deslizem por elas, e que os fios sejam inextensíveis. Sabendo que $2m_1=m_2=2m$, qual das seguintes relações é correta?

- [x] $Mg\sen\alpha=(2+\sen\beta)mg$
- [ ] $Mg\sen\alpha=(1+\sen\beta)mg$
- [ ] $Mg\sen\alpha=(1+2\sen\beta)mg$
- [ ] $Mg\cos\alpha=(2+\cos\beta)mg$
- [ ] $Mg\cos\alpha=(1+\cos\beta)mg$

# es
![Un plano inclinado doble, con ángulo α a la izquierda y β a la derecha. El bloque M está en la rampa izquierda, unido por un hilo que pasa por una polea en la cima al bloque m1, en la rampa derecha. Otro hilo une m1, por una polea en la esquina inferior derecha, al bloque m2, que cuelga en vertical.](mc3a-bloques.svg)

Tres bloques de masa $M$, $m_1$ y $m_2$ se deslizan hacia la izquierda con velocidad constante v, como muestra la figura. Considera que no hay fricción entre los bloques y las superficies, que las poleas giran sin fricción alrededor de sus ejes, pero que hay fricción suficiente entre los hilos y las poleas para que los hilos no resbalen por ellas, y que los hilos son inextensibles. Si $2m_1=m_2=2m$, ¿cuál de las siguientes relaciones es correcta?

# pistas
1. ¿Cuánto vale la aceleración de cada bloque? ¿Y la fuerza neta sobre él?
2. Las poleas giran con velocidad angular constante: compara la tensión del hilo a cada lado.
3. Escribe el equilibrio de cada bloque a lo largo de su hilo, empezando por el que cuelga.

# errores

1. Correspondería a $m_2=m$. De $2m_1=m_2=2m$ sale $m_1=m$ y $m_2=2m$.
2. Intercambia las masas. El bloque de masa $2m$ es $m_2$, que cuelga, y su peso no lleva $\sen\beta$.
3. Usa el coseno, que da la componente perpendicular a la rampa. La que tira a lo largo del hilo va con el seno.
4. Usa el coseno, que da la componente perpendicular a la rampa. Además, toma $m_2=m$ en lugar de $2m$.

# solución
**Aceleración nula.** Los tres bloques van con velocidad constante, así que la fuerza neta sobre cada uno es cero. Las poleas giran con velocidad angular constante, así que el torque neto sobre cada una también es cero. Por eso la tensión de un hilo es la misma a los dos lados de su polea, aunque el hilo no resbale y la polea tenga masa.

Se llama $T_1$ a la tensión del hilo que une $M$ con $m_1$, y $T_2$ a la del hilo que une $m_1$ con $m_2$.

**Bloque $m_2$.** Cuelga en vertical. La tensión sostiene su peso:

$$T_2=m_2g$$

**Bloque $m_1$.** Está en la rampa de ángulo $\beta$. Hacia arriba de la rampa tira $T_1$. Hacia abajo tiran $T_2$ y la componente del peso paralela a la rampa, $m_1g\sen\beta$:

$$T_1=T_2+m_1g\sen\beta=(m_2+m_1\sen\beta)g$$

**Bloque $M$.** Está en la rampa de ángulo $\alpha$. Su peso tira hacia abajo de la rampa con $Mg\sen\alpha$, y el hilo tira hacia arriba con $T_1$:

$$Mg\sen\alpha=T_1=(m_2+m_1\sen\beta)g$$

**Las masas.** La condición $2m_1=m_2=2m$ dice que $m_1=m$ y $m_2=2m$:

$$Mg\sen\alpha=(2+\sen\beta)mg$$

**Comprobación.** Con $\beta=90^\circ$ la rampa derecha es vertical y los dos bloques cuelgan. La relación da $Mg\sen\alpha=3mg$, el peso de los dos. Con $\beta=0$ el bloque $m_1$ está en un plano horizontal, no tira nada, y queda solo el peso de $m_2$.

**Error común.** Tomar $\cos$ en lugar de $\sen$. La componente del peso a lo largo de una rampa se anula cuando la rampa es horizontal, y eso solo lo cumple el seno del ángulo con la horizontal.
