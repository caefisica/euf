---
title: Niveles de energía de un electrón en un campo magnético
topics: [momento-angular]
paper: false
---
# pt
O Hamiltoniano de um elétron em um campo magnético uniforme pode ter a seguinte representação matricial:

$$\mathcal H=b\begin{bmatrix}1&0\\0&-1\end{bmatrix},$$

onde $b=-\hbar\gamma B/2$, $\gamma$ é a razão giromagnética do elétron e $B$ é a intensidade do campo magnético. Das alternativas abaixo, indique a verdadeira:

- [x] Os autovalores de energia são $\pm b$, correspondentes a autoestados de $\mathcal H$ nos quais o spin do elétron está alinhado ou oposto ao campo magnético.
- [ ] Os autovalores de energia são $\pm b/2$, correspondentes a autoestados de $\mathcal H$ nos quais o spin do elétron está alinhado ou oposto ao campo magnético.
- [ ] Os autovalores de energia são $\pm b$, com $-b$ correspondente ao autoestado de $\mathcal H$ no qual o spin do elétron está perpendicular ao campo magnético e $+b$ àquele no qual o spin do elétron está paralelo ao campo magnético.
- [ ] Os autovalores de energia são $\pm b/2$, com $-b/2$ correspondente ao autoestado de $\mathcal H$ no qual o spin do elétron está perpendicular ao campo magnético e $+b/2$ àquele no qual o spin do elétron está paralelo ao campo magnético.
- [ ] Os dois autoestados de $\mathcal H$, um no qual o spin do elétron está oposto ao campo magnético e o outro no qual o spin do elétron está alinhado com o campo magnético, possuem autovalores de energia degenerados, iguais a $b$.

# es
El hamiltoniano de un electrón en un campo magnético uniforme puede tener la siguiente representación matricial:

$$\mathcal H=b\begin{bmatrix}1&0\\0&-1\end{bmatrix},$$

donde $b=-\hbar\gamma B/2$, $\gamma$ es la razón giromagnética del electrón y $B$ es la intensidad del campo magnético. De las siguientes alternativas, indica la verdadera:

- [x] Los autovalores de energía son $\pm b$ y corresponden a autoestados de $\mathcal H$ en los que el espín del electrón está alineado u opuesto al campo magnético.
- [ ] Los autovalores de energía son $\pm b/2$ y corresponden a autoestados de $\mathcal H$ en los que el espín del electrón está alineado u opuesto al campo magnético.
- [ ] Los autovalores de energía son $\pm b$: $-b$ corresponde al autoestado de $\mathcal H$ en el que el espín del electrón está perpendicular al campo magnético y $+b$ a aquel en el que está paralelo al campo magnético.
- [ ] Los autovalores de energía son $\pm b/2$: $-b/2$ corresponde al autoestado de $\mathcal H$ en el que el espín del electrón está perpendicular al campo magnético y $+b/2$ a aquel en el que está paralelo al campo magnético.
- [ ] Los dos autoestados de $\mathcal H$, uno con el espín del electrón opuesto al campo magnético y el otro con el espín alineado con el campo magnético, tienen autovalores de energía degenerados, iguales a $b$.

# pistas
1. La matriz ya es diagonal. ¿Dónde se leen los autovalores?
2. La matriz es $\sigma_z$, con $z$ en la dirección del campo. ¿Qué espín tienen sus autoestados?

# errores

1. Divide otra vez entre 2. El $1/2$ del espín ya está dentro de $b$, y los autovalores de la matriz son $\pm b$.
2. Los dos autoestados son de $S_z$: uno apunta a favor del campo y el otro en contra. Ninguno es perpendicular al campo.
3. Divide otra vez entre 2 y, además, toma como perpendicular al campo un estado que apunta en contra.
4. Los elementos de la diagonal son $b$ y $-b$, dos energías distintas. No hay degeneración mientras $B\neq0$.

# solución
La matriz es diagonal, así que los autovalores están en la diagonal: $+b$ y $-b$. Los autoestados son las columnas $(1,0)$ y $(0,1)$.

Para ver qué espín tienen, escribimos la energía de un momento magnético $\boldsymbol\mu=\gamma\mathbf S$ en un campo $B$ a lo largo de $z$:

$$\mathcal H=-\boldsymbol\mu\cdot\mathbf B=-\gamma BS_z=-\frac{\hbar\gamma B}{2}\begin{bmatrix}1&0\\0&-1\end{bmatrix}$$

Es el hamiltoniano dado. Sus autoestados son los de $S_z$: el espín apunta en el sentido del campo o en el opuesto, nunca perpendicular.

**Comprobación.** La traza de la matriz es cero, y los autovalores suman cero. Dos autovalores iguales a $b$ no cumplen eso.

**Error común.** Dividir otra vez entre 2. El $1/2$ del espín ya está dentro de $b$.
