---
title: Caminos en una red de nueve sitios
topics: [probabilidad]
paper: false
---
# pt
Uma partícula partindo de um ponto $A$ é atraída por um certo campo para o ponto $B$ em um reticulado com apenas 9 sítios, conforme a figura. A partícula salta apenas entre sítios que sejam vizinhos mais próximos. Contudo, devido ao efeito do campo, a partícula é impedida de saltar para baixo ou para o lado esquerdo, podendo apenas ir para o lado direito ($\rightarrow$) ou subir ($\uparrow$). Os saltos são executados a intervalos de tempo regulares, de modo que o trajeto de $A$ até $B$ necessariamente ocorrerá com 4 saltos no total, com 2 saltos para direita e 2 saltos para cima.

![Reticulado quadrado de 3 por 3 sítios, com distância l entre vizinhos. A está no canto inferior esquerdo, B no superior direito, C no centro, Q1 no superior esquerdo e Q2 no inferior direito.](red.svg)

Suponha que todas as trajetórias compatíveis com as regras anteriores sejam igualmente prováveis. Qual é a probabilidade de o trajeto passar pelo ponto $C$?

- [x] $2/3$
- [ ] $1/3$
- [ ] $1/2$
- [ ] $1$
- [ ] $1/5$

# es
Una partícula que parte de un punto $A$ es atraída por cierto campo hacia el punto $B$ en una red con solo 9 sitios, como muestra la figura. La partícula salta solo entre sitios que sean vecinos más próximos. Sin embargo, por efecto del campo, la partícula no puede saltar hacia abajo ni hacia la izquierda: solo puede ir hacia la derecha ($\rightarrow$) o subir ($\uparrow$). Los saltos ocurren a intervalos de tiempo regulares, de modo que el trayecto de $A$ a $B$ tiene necesariamente 4 saltos en total: 2 hacia la derecha y 2 hacia arriba.

![Red cuadrada de 3 por 3 sitios, con distancia l entre vecinos. A está en la esquina inferior izquierda, B en la superior derecha, C en el centro, Q1 en la superior izquierda y Q2 en la inferior derecha.](red.svg)

Supón que todas las trayectorias compatibles con las reglas anteriores son igualmente probables. ¿Cuál es la probabilidad de que el trayecto pase por el punto $C$?

# pistas
1. Un trayecto es un orden de dos saltos a la derecha y dos hacia arriba. ¿Cuántos hay?
2. ¿Cuántos trayectos van de $A$ a $C$, y cuántos de $C$ a $B$?

# errores

1. Es la probabilidad de no pasar por $C$. Dos de los seis trayectos van por las esquinas $Q_1$ y $Q_2$.
2. Supone que en cada sitio se elige el salto con una moneda. Lo que tiene igual probabilidad es cada trayecto completo, y 4 de los 6 pasan por $C$.
3. No todos los trayectos pasan por $C$. Subir dos veces seguidas al inicio, por ejemplo, lleva a $Q_1$.
4. Hay 6 trayectos igual de probables, así que la probabilidad debe ser un número de sextos. $\frac15$ no lo es.

# solución
Todos los trayectos tienen la misma probabilidad, así que la que se pide es el número de trayectos que pasan por $C$ entre el número total.

**Total.** Un trayecto es una lista ordenada de 4 saltos, 2 a la derecha (D) y 2 hacia arriba (A). Queda definido al elegir cuáles 2 de los 4 son D:

$$\binom42=\frac{4!}{2!\,2!}=6$$

Son DDAA, DADA, DAAD, ADDA, ADAD y AADD.

**Por $C$.** El punto $C$ está un paso a la derecha y uno arriba de $A$. Se llega a él en dos saltos, uno de cada tipo: DA o AD, 2 maneras. De $C$ a $B$ falta otra vez un salto de cada tipo, otras 2 maneras. Cada primera mitad se combina con cada segunda mitad:

$$2\cdot2=4$$

Son DADA, DAAD, ADDA y ADAD.

**Probabilidad.**

$$P=\frac46=\frac23$$

**Comprobación.** Después de dos saltos, la partícula está en $Q_1$, en $C$ o en $Q_2$. Las probabilidades son $\frac16$, $\frac46$ y $\frac16$, y suman 1.

**Error común.** Si en cada sitio se lanzara una moneda para elegir el salto, $C$ tendría probabilidad $1/2$ y $Q_1$, $1/4$. Aquí lo que tiene igual probabilidad es cada trayecto completo.
