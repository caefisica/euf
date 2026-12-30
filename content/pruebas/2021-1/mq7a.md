---
title: "Autovalores de un observable de tres estados"
topics: [formalismo]
paper: true
---
# pt
Um observável de um sistema quântico com três estados é representado pela matriz

$$\mathrm M=\mathfrak m\begin{pmatrix}0&2&0\\2&0&0\\0&0&2\end{pmatrix}$$

onde $\mathfrak m$ é um número real positivo com a dimensão física apropriada.

Selecione a alternativa correta.

- [x] O observável M tem dois autovalores iguais.
- [ ] Todos os possíveis resultados de medidas de M têm valores positivos.
- [ ] Todos os autovalores de M são idênticos.
- [ ] Os autovalores de M são todos diferentes.
- [ ] É possível obter o resultado $\sqrt2\,\mathfrak m$ em uma medida de M.

# es
Un observable de un sistema cuántico con tres estados está representado por la matriz

$$\mathrm M=\mathfrak m\begin{pmatrix}0&2&0\\2&0&0\\0&0&2\end{pmatrix}$$

donde $\mathfrak m$ es un número real positivo con la dimensión física apropiada.

Selecciona la alternativa correcta.

- [x] El observable M tiene dos autovalores iguales.
- [ ] Todos los resultados posibles al medir M tienen valores positivos.
- [ ] Todos los autovalores de M son idénticos.
- [ ] Los autovalores de M son todos diferentes.
- [ ] Es posible obtener el resultado $\sqrt2\,\mathfrak m$ en una medida de M.

# pistas
1. Los resultados posibles de una medida son los autovalores de la matriz.
2. La matriz está hecha de bloques: uno de $1\times1$ y otro de $2\times2$. Cada bloque se resuelve por separado.
3. El bloque de $2\times2$ tiene traza cero. ¿Qué dice eso de sus dos autovalores?

# errores

1. Que los elementos de la matriz sean positivos no hace positivos los autovalores. El bloque de los dos primeros estados da $\pm2\mathfrak m$, y uno es negativo.
2. Los autovalores son $2\mathfrak m$, $2\mathfrak m$ y $-2\mathfrak m$. Si los tres fueran iguales, la matriz sería un múltiplo de la identidad.
3. $2\mathfrak m$ aparece dos veces: una en el bloque de los dos primeros estados y otra en el tercero.
4. Una medida solo puede dar un autovalor, y son $2\mathfrak m$ y $-2\mathfrak m$. $\sqrt2\,\mathfrak m$ no es ninguno de ellos.

# solución
Los resultados posibles al medir M son sus autovalores. Se escribe cada uno como $\mu\,\mathfrak m$, con $\mu$ un número.

**Los bloques.** El tercer estado no se mezcla con los otros dos: su fila y su columna solo tienen el $2$ de la diagonal. Ese $2$ ya es un autovalor. Los dos primeros estados forman un bloque de $2\times2$.

**El bloque de $2\times2$.** Se anula el determinante:

$$\det\begin{pmatrix}-\mu&2\\2&-\mu\end{pmatrix}=\mu^2-2\cdot2=\mu^2-4=0$$

$$\mu=\pm2$$

**Todos los autovalores.** Con el del bloque de $1\times1$:

$$2\mathfrak m,\qquad 2\mathfrak m,\qquad -2\mathfrak m$$

**Las opciones.** Hay dos autovalores iguales, $2\mathfrak m$, y un tercero distinto. Esa es la afirmación correcta: no son todos idénticos ni todos diferentes. Hay un autovalor negativo, así que no todos los resultados son positivos. Y $\sqrt2\,\mathfrak m$ no es un autovalor, así que nunca sale en una medida.

**Comprobación.** La suma de los autovalores es la traza de la matriz: $2+2-2=2=0+0+2$. Y la suma de sus cuadrados es la suma de los módulos al cuadrado de los elementos: $4+4+4=12=2^2+2^2+2^2$.

**Error común.** Leer los elementos de la matriz como si fueran los resultados de la medida. Eso solo vale cuando la matriz es diagonal. Aquí todos los elementos son positivos o nulos y, aun así, hay un autovalor negativo.
