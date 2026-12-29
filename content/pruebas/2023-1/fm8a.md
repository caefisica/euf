---
title: Haces de átomos en un Stern-Gerlach
topics: [atomos]
paper: false
---
# pt
Sobre experimentos do tipo Stern-Gerlach, feitos com campos magnéticos tipicamente acessíveis em laboratório, considere as afirmações abaixo.

I. Se usarmos um feixe de átomos de hidrogênio no estado fundamental, o feixe se divide em 2 feixes após atravessar a região com campo magnético.
II. Se usarmos um feixe de átomos de hélio no estado fundamental, o feixe se divide em 4 feixes após atravessar a região com campo magnético.
III. Se usarmos um feixe de átomos cujo valor esperado do quadrado do momento angular total $\mathbf J$ dos elétrons é $\mean{J^2}=15\hbar^2/4$, o feixe se divide em 4 feixes após atravessar a região com campo magnético.

Apenas estão corretas as afirmações

- [x] I e III
- [ ] I e II
- [ ] II
- [ ] I
- [ ] I, II e III

# es
Sobre experimentos de tipo Stern-Gerlach, hechos con campos magnéticos típicamente accesibles en un laboratorio, considera las afirmaciones de abajo.

I. Si usamos un haz de átomos de hidrógeno en el estado fundamental, el haz se divide en 2 haces después de atravesar la región con campo magnético.
II. Si usamos un haz de átomos de helio en el estado fundamental, el haz se divide en 4 haces después de atravesar la región con campo magnético.
III. Si usamos un haz de átomos cuyo valor esperado del cuadrado del momento angular total $\mathbf J$ de los electrones es $\mean{J^2}=15\hbar^2/4$, el haz se divide en 4 haces después de atravesar la región con campo magnético.

Solo son correctas las afirmaciones

- [x] I y III
- [ ] I y II
- [ ] II
- [ ] I
- [ ] I, II y III

# pistas
1. La fuerza sobre el átomo depende de la proyección $J_z$. Cada valor posible de $J_z$ forma un haz.
2. Para un momento angular $j$ hay $2j+1$ proyecciones.
3. Halla $j$ en cada caso. En la tercera, resuelve $j(j+1)=15/4$. En el helio, los espines de los dos electrones están apareados.

# errores

1. La II es falsa: el helio en su estado fundamental tiene $j=0$ y su haz no se divide. Además, falta la III.
2. La II es falsa. Los dos electrones del helio tienen espines opuestos, $j=0$, y sale un solo haz.
3. Falta la III. De $j(j+1)=\frac{15}4$ sale $j=\frac32$, que da $2j+1=4$ haces.
4. La II es falsa. El helio en su estado fundamental tiene $j=0$, y su haz no se divide.

# solución
En un campo no uniforme, un átomo con momento magnético $\boldsymbol\mu$ siente la fuerza

$$F_z=\mu_z\,\frac{\partial B_z}{\partial z}$$

El momento magnético es proporcional al momento angular de los electrones, así que $\mu_z$ es proporcional a la proyección $m_j$. Esa proyección toma los $2j+1$ valores $-j,-j+1,\dots,j$. Cada valor recibe una fuerza distinta, y el haz se divide en $2j+1$ haces.

**I es verdadera.** El hidrógeno en el estado fundamental tiene $l=0$ y $s=\frac12$, así que $j=\frac12$: salen 2 haces. El espín del protón casi no influye, porque su momento magnético es muchísimo menor.

**II es falsa.** El helio en el estado fundamental tiene los dos electrones en $1s$ con espines opuestos. Entonces $j=0$ y sale un solo haz, sin desviarse.

**III es verdadera.** El valor de $J^2$ es $j(j+1)\hbar^2$, así que $j(j+1)=\frac{15}{4}$. Multiplicamos por 4 y completamos el cuadrado:

$$4j^2+4j+1=16\quad\Rightarrow\quad(2j+1)^2=16$$

La raíz positiva da el número de haces, que corresponde a $j=\frac32$:

$$2j+1=2\cdot\frac32+1=4$$

**Comprobación.** $\frac32\cdot\frac52=\frac{15}{4}$, y las proyecciones son $m_j=-\frac32,-\frac12,\frac12,\frac32$: cuatro valores.
