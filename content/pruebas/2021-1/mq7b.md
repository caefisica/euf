---
title: "Autovalores de un observable de tres estados, con elementos imaginarios"
topics: [formalismo]
paper: true
---
# pt
Um observável de um sistema quântico com três estados é representado pela matriz

$$\mathrm M=\mathfrak m\begin{pmatrix}1&0&0\\0&0&-2i\\0&2i&0\end{pmatrix}$$

onde $\mathfrak m$ é um número real positivo com a dimensão física apropriada e $i=\sqrt{-1}$.

Selecione a alternativa correta.

- [x] Todos os autovalores de M são diferentes.
- [ ] Todos os possíveis resultados de medidas de M têm valores positivos.
- [ ] Esse observável tem dois autovalores iguais.
- [ ] Todos os autovalores de M são iguais.
- [ ] É possível obter o resultado $\sqrt2\,\mathfrak m$ em uma medida de M.

# es
Un observable de un sistema cuántico con tres estados está representado por la matriz

$$\mathrm M=\mathfrak m\begin{pmatrix}1&0&0\\0&0&-2i\\0&2i&0\end{pmatrix}$$

donde $\mathfrak m$ es un número real positivo con la dimensión física apropiada e $i=\sqrt{-1}$.

Selecciona la alternativa correcta.

- [x] Todos los autovalores de M son diferentes.
- [ ] Todos los resultados posibles al medir M tienen valores positivos.
- [ ] Ese observable tiene dos autovalores iguales.
- [ ] Todos los autovalores de M son iguales.
- [ ] Es posible obtener el resultado $\sqrt2\,\mathfrak m$ en una medida de M.

# pistas
1. Los resultados posibles de una medida son los autovalores de la matriz.
2. La matriz está hecha de bloques: uno de $1\times1$ y otro de $2\times2$. Cada bloque se resuelve por separado.
3. El bloque de $2\times2$ tiene traza cero. ¿Qué dice eso de sus dos autovalores?

# errores

1. El bloque de los dos últimos estados da $\pm2\mathfrak m$, y uno es negativo. Su traza es cero, así que sus dos autovalores tienen signos opuestos.
2. Los autovalores son $\mathfrak m$, $2\mathfrak m$ y $-2\mathfrak m$. $2\mathfrak m$ y $-2\mathfrak m$ tienen el mismo módulo, pero no son iguales.
3. Los autovalores son $\mathfrak m$, $2\mathfrak m$ y $-2\mathfrak m$. Si los tres fueran iguales, la matriz sería un múltiplo de la identidad.
4. Una medida solo puede dar un autovalor, y son $\mathfrak m$, $2\mathfrak m$ y $-2\mathfrak m$. $\sqrt2\,\mathfrak m$ no es ninguno de ellos.

# solución
Los resultados posibles al medir M son sus autovalores. Se escribe cada uno como $\mu\,\mathfrak m$, con $\mu$ un número.

**Los bloques.** El primer estado no se mezcla con los otros dos: su fila y su columna solo tienen el $1$ de la diagonal. Ese $1$ ya es un autovalor. Los otros dos estados forman un bloque de $2\times2$.

**El bloque de $2\times2$.** Se anula el determinante:

$$\det\begin{pmatrix}-\mu&-2i\\2i&-\mu\end{pmatrix}=\mu^2-(-2i)(2i)=\mu^2-4=0$$

$$\mu=\pm2$$

**Todos los autovalores.** Con el del bloque de $1\times1$:

$$\mathfrak m,\qquad 2\mathfrak m,\qquad -2\mathfrak m$$

**Las opciones.** Los tres autovalores son diferentes. Esa es la afirmación correcta: no hay dos iguales, ni son todos iguales. Hay un autovalor negativo, así que no todos los resultados son positivos. Y $\sqrt2\,\mathfrak m$ no es un autovalor, así que nunca sale en una medida.

**Comprobación.** La suma de los autovalores es la traza de la matriz: $1+2-2=1=1+0+0$. Y la suma de sus cuadrados es la suma de los módulos al cuadrado de los elementos: $1+4+4=9=1^2+2^2+2^2$.

**Error común.** Olvidar que $i^2=-1$ y escribir $\mu^2+4=0$. Saldrían autovalores imaginarios, algo imposible en un observable: la matriz es hermítica, porque $-2i$ y $2i$ son conjugados uno del otro.
