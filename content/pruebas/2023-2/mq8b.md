---
title: Medida de J después de medir J², estado con mayor peso en +a
topics: [formalismo]
paper: false
---
# pt
Considere um sistema quântico com um espaço de estados tridimensional e a seguinte representação de um operador quântico $J$, numa certa base ortonormal do espaço,

$$J=a\begin{bmatrix}1&0&0\\0&0&0\\0&0&-1\end{bmatrix},$$

onde $a$ é uma constante. Suponha que o sistema esteja no seguinte estado

$$\begin{bmatrix}1/\sqrt2\\1/2\\1/2\end{bmatrix},$$

representado na mesma base. Uma medida da quantidade física associada ao operador $J^2$ é realizada e o valor $a^2$ é obtido. Ao medirmos a quantidade física associada ao operador $J$ imediatamente em seguida, podemos afirmar que

- [x] obtemos $+a$ com probabilidade 2/3 e $-a$ com probabilidade 1/3.
- [ ] obtemos $+a$ com probabilidade 1/3 e $-a$ com probabilidade 2/3.
- [ ] obtemos $+a$ com probabilidade 1/2, $0$ com probabilidade 1/4 e $-a$ com probabilidade 1/4.
- [ ] obtemos $0$ com probabilidade 1.
- [ ] obtemos $+a$ com probabilidade 1/2 e $0$ com probabilidade 1/2.

# es
Considera un sistema cuántico con un espacio de estados tridimensional y la siguiente representación de un operador cuántico $J$ en cierta base ortonormal del espacio,

$$J=a\begin{bmatrix}1&0&0\\0&0&0\\0&0&-1\end{bmatrix},$$

donde $a$ es una constante. Supón que el sistema está en el estado

$$\begin{bmatrix}1/\sqrt2\\1/2\\1/2\end{bmatrix},$$

representado en la misma base. Se mide la magnitud física asociada al operador $J^2$ y se obtiene el valor $a^2$. Si inmediatamente después se mide la magnitud física asociada al operador $J$, podemos afirmar que

- [x] obtenemos $+a$ con probabilidad 2/3 y $-a$ con probabilidad 1/3.
- [ ] obtenemos $+a$ con probabilidad 1/3 y $-a$ con probabilidad 2/3.
- [ ] obtenemos $+a$ con probabilidad 1/2, $0$ con probabilidad 1/4 y $-a$ con probabilidad 1/4.
- [ ] obtenemos $0$ con probabilidad 1.
- [ ] obtenemos $+a$ con probabilidad 1/2 y $0$ con probabilidad 1/2.

# pistas
1. Calcula $J^2$. ¿Qué vectores de la base tienen el autovalor $a^2$?
2. Después de medir, el estado es la proyección sobre ese subespacio, y hay que normalizarlo de nuevo.
3. La probabilidad de cada valor de $J$ se calcula con el estado nuevo, no con el inicial.

# errores

1. Intercambia las dos probabilidades. La componente de $+a$ es la mayor: $1/\sqrt2$ frente a $1/2$.
2. Usa el estado inicial. La primera medida ya dio $J^2=a^2$, y eso eliminó la componente con $J=0$.
3. Si $J$ valiera $0$, la primera medida habría dado $J^2=0$, no $a^2$.
4. Después de medir $J^2=a^2$, obtener $0$ es imposible. Además, falta el resultado $-a$, que tiene probabilidad 1/3.

# solución
**Primera medida.** Los autovalores de $J$ son $+a$, $0$ y $-a$. Al elevar al cuadrado, los dos extremos dan $a^2$:

$$J^2=a^2\begin{bmatrix}1&0&0\\0&0&0\\0&0&1\end{bmatrix}$$

El valor $a^2$ corresponde a los vectores primero y tercero de la base. El resultado elimina la componente del segundo. La probabilidad de ese resultado era $\frac12+\frac14=\frac34$.

**Segunda medida.** Entre las componentes que quedan, el primer vector da $J=+a$ y el tercero da $J=-a$. Al normalizar de nuevo se divide por $\frac34$:

$$P(+a)=\frac{1/2}{3/4}=\frac23$$

$$P(-a)=\frac{1/4}{3/4}=\frac13$$

**Comprobación.** Las dos probabilidades suman 1, y su cociente es el mismo que en el estado inicial: la proyección no cambia el peso relativo de las componentes que conserva.

**Error común.** Usar el estado inicial en la segunda medida da también una probabilidad 1/4 de obtener $0$. Después de medir $J^2=a^2$, obtener $J=0$ es imposible.
