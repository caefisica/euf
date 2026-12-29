---
title: Medir otra magnitud en el estado fundamental de un sistema de tres niveles
topics: [formalismo]
paper: true
---
# pt
Considere um sistema no qual uma quantidade física $\mathcal A$ está associada ao operador $\hat A$, cujos autovalores são todos não-degenerados e dados por $a_1$, $a_2$ e $a_3$, sendo $\ket{a_1}$, $\ket{a_2}$ e $\ket{a_3}$ os seus respectivos autovetores normalizados. A representação matricial do hamiltoniano do sistema na base ordenada $\{\ket{a_1},\ket{a_2},\ket{a_3}\}$ é

$$\frac15\begin{pmatrix}3e_1&4e_1&0\\4e_1&-3e_1&0\\0&0&5e_2\end{pmatrix},$$

onde os $e_i$ são quantidades com dimensão de energia e $e_2>e_1>0$. Se o sistema estiver no estado fundamental, qual das alternativas abaixo é consistente com as probabilidades $\mathrm P_i$ de obter os respectivos autovalores $a_i$ em uma medida de $\mathcal A$?

- [x] $\mathrm P_1=1/5$ e $\mathrm P_2=4/5$
- [ ] $\mathrm P_1=4/5$ e $\mathrm P_3=0$
- [ ] $\mathrm P_1=0$ e $\mathrm P_3=1/5$
- [ ] $\mathrm P_1=1/5$ e $\mathrm P_3=4/5$
- [ ] $\mathrm P_2=1/5$ e $\mathrm P_3=4/5$

# es
Considera un sistema en el que una magnitud física $\mathcal A$ está asociada al operador $\hat A$. Todos sus autovalores son no degenerados y valen $a_1$, $a_2$ y $a_3$; sus autovectores normalizados son $\ket{a_1}$, $\ket{a_2}$ y $\ket{a_3}$, respectivamente. La representación matricial del hamiltoniano del sistema en la base ordenada $\{\ket{a_1},\ket{a_2},\ket{a_3}\}$ es

$$\frac15\begin{pmatrix}3e_1&4e_1&0\\4e_1&-3e_1&0\\0&0&5e_2\end{pmatrix},$$

donde los $e_i$ son cantidades con dimensión de energía y $e_2>e_1>0$. Si el sistema está en el estado fundamental, ¿cuál de las alternativas siguientes es consistente con las probabilidades $\mathrm P_i$ de obtener los respectivos autovalores $a_i$ en una medida de $\mathcal A$?

- [x] $\mathrm P_1=1/5$ y $\mathrm P_2=4/5$
- [ ] $\mathrm P_1=4/5$ y $\mathrm P_3=0$
- [ ] $\mathrm P_1=0$ y $\mathrm P_3=1/5$
- [ ] $\mathrm P_1=1/5$ y $\mathrm P_3=4/5$
- [ ] $\mathrm P_2=1/5$ y $\mathrm P_3=4/5$

# pistas
1. El hamiltoniano tiene un bloque $2\times2$ y un elemento suelto. Diagonaliza el bloque por separado.
2. Ordena las tres energías de menor a mayor. ¿Cuál corresponde al estado pedido?
3. Halla el autovector de esa energía y normalízalo. La probabilidad de $a_i$ es $|\langle a_i|\psi\rangle|^2$.

# errores

1. Es el autoestado de energía $+e_1$, el primer excitado. En el fundamental, de energía $-e_1$, las dos probabilidades se intercambian.
2. El estado fundamental no tiene componente en $\ket{a_3}$, así que $\mathrm P_3=0$.
3. $\mathrm P_1$ es correcta, pero el $4/5$ es de $\mathrm P_2$. El hamiltoniano mezcla $\ket{a_1}$ con $\ket{a_2}$, no con $\ket{a_3}$.
4. El hamiltoniano no mezcla $\ket{a_3}$ con los otros dos. En el fundamental, $\mathrm P_3=0$ y $\mathrm P_2=4/5$.

# solución
La matriz tiene un bloque $2\times2$ y un elemento suelto. El elemento suelto da la energía $e_2$, con autovector $\ket{a_3}$. En el bloque, la traza es cero y el determinante es

$$\frac{-9e_1^2-16e_1^2}{25}=-e_1^2$$

Dos números de suma cero y producto $-e_1^2$ son $-e_1$ y $+e_1$: esos son sus autovalores. El orden de las energías es $-e_1<e_1<e_2$, y el estado fundamental tiene energía $-e_1$.

Sea $u\ket{a_1}+w\ket{a_2}$ ese estado. La primera fila de la ecuación de autovalores, dividida entre $e_1$, da

$$\frac{3u+4w}{5}=-u$$

$$4w=-8u\;\Rightarrow\;w=-2u$$

Para normalizar pedimos $u^2+w^2=1$. Con $w=-2u$ queda $5u^2=1$, y $u=1/\sqrt5$:

$$\ket\psi=\frac{1}{\sqrt5}\left(\ket{a_1}-2\ket{a_2}\right)$$

Las probabilidades son los cuadrados de los coeficientes:

$$\mathrm P_1=\tfrac15,\qquad\mathrm P_2=\tfrac45,\qquad\mathrm P_3=0$$

**Comprobación.** La energía media calculada con la matriz es

$$\frac{e_1}{5}\cdot\frac{3\cdot1-3\cdot4+2\cdot4\cdot(-2)}{5}=-e_1$$

que es la energía del estado, y las probabilidades suman 1.

**Error común.** Tomar el autoestado de energía $+e_1$, que es el primer excitado. En él las dos probabilidades aparecen intercambiadas.
