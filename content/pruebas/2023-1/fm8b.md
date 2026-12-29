---
title: Cuántos haces salen de un Stern-Gerlach
topics: [atomos]
paper: false
---
# pt
Sobre experimentos do tipo Stern-Gerlach, feitos com campos magnéticos tipicamente acessíveis em laboratório, considere as afirmações abaixo.

I. Se usarmos um feixe de átomos de hidrogênio no estado fundamental, o feixe se divide em 2 feixes após atravessar a região com campo magnético.
II. Se usarmos um feixe de átomos de hélio no estado fundamental, o feixe se divide em 4 feixes após atravessar a região com campo magnético.
III. Se usarmos um feixe de átomos cujo valor esperado do quadrado do momento angular total $\mathbf J$ é $\mean{J^2}=15\hbar^2/4$, o feixe se divide em 2 feixes após atravessar a região com campo magnético.

Apenas estão corretas as afirmações

- [x] I
- [ ] I e II
- [ ] II
- [ ] I e III
- [ ] I, II e III

# es
Sobre experimentos de tipo Stern-Gerlach, hechos con campos magnéticos típicamente accesibles en un laboratorio, considera las afirmaciones de abajo.

I. Si usamos un haz de átomos de hidrógeno en el estado fundamental, el haz se divide en 2 haces después de atravesar la región con campo magnético.
II. Si usamos un haz de átomos de helio en el estado fundamental, el haz se divide en 4 haces después de atravesar la región con campo magnético.
III. Si usamos un haz de átomos cuyo valor esperado del cuadrado del momento angular total $\mathbf J$ es $\mean{J^2}=15\hbar^2/4$, el haz se divide en 2 haces después de atravesar la región con campo magnético.

Solo son correctas las afirmaciones

- [x] I
- [ ] I y II
- [ ] II
- [ ] I y III
- [ ] I, II y III

# pistas
1. El número de haces es el número de valores posibles de $J_z$.
2. ¿Qué momento angular total tiene un átomo con todos sus electrones apareados?
3. Para la tercera, encuentra $j$ con $\mean{J^2}=j(j+1)\hbar^2$ y cuenta las proyecciones.

# errores

1. La II es falsa. El helio en su estado fundamental tiene $j=0$, y su haz no se divide.
2. La II es falsa: el helio tiene $j=0$ y da un solo haz. Además, falta la I: el hidrógeno tiene $j=\frac12$ y da 2 haces.
3. La III es falsa. De $j(j+1)=\frac{15}4$ sale $j=\frac32$, que da $2j+1=4$ haces, no 2.
4. La II y la III son falsas. El helio da un solo haz, y $j=\frac32$ da 4.

# solución
En un campo no uniforme, un átomo con momento magnético $\boldsymbol\mu$ siente la fuerza

$$F_z=\mu_z\,\frac{\partial B_z}{\partial z}$$

El momento magnético es proporcional al momento angular de los electrones, así que $\mu_z$ es proporcional a la proyección $m_j$. Esa proyección toma los $2j+1$ valores $-j,-j+1,\dots,j$. Cada valor recibe una fuerza distinta, y el haz se divide en $2j+1$ haces.

**I es verdadera.** En el hidrógeno en el estado fundamental solo cuenta el espín del electrón, $j=\frac12$. Salen 2 haces.

**II es falsa.** En el helio en el estado fundamental los dos electrones están en $1s$ con espines opuestos, y $j=0$. Sale un solo haz.

**III es falsa.** El valor de $J^2$ es $j(j+1)\hbar^2$, así que $j(j+1)=\frac{15}{4}$. Multiplicamos por 4 y completamos el cuadrado:

$$4j^2+4j+1=16\quad\Rightarrow\quad(2j+1)^2=16$$

La raíz positiva da el número de haces, que corresponde a $j=\frac32$:

$$2j+1=2\cdot\frac32+1=4$$

Salen 4 haces, no 2.

**Comprobación.** Dos haces piden $j=\frac12$, que tiene $\mean{J^2}=\frac34\hbar^2$. Ese valor es 5 veces menor que el dado.

**Error común.** Creer que todo Stern-Gerlach da 2 haces. Eso pasa con la plata y el hidrógeno porque tienen $j=\frac12$.
