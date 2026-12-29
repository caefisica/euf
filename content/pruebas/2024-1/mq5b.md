---
title: Tres aparatos de Stern-Gerlach en serie
topics: [momento-angular, formalismo]
paper: false
---
# pt
A determinação do estado de spin dos elétrons de um feixe pode ser feita através de aparatos do tipo Stern–Gerlach, que separam o feixe de acordo com a componente de spin ao longo da direção definida pelo campo magnético no interior do aparato. Suponha uma montagem sequencial de três desses aparatos. O primeiro mede a componente $z$ do spin e o valor $-\hbar/2$ é obtido. O segundo mede a componente $x$ do spin e retorna $\hbar/2$. Se o terceiro aparato medir a componente $y$ do spin, qual é a probabilidade de obtermos o valor $-\hbar/2$?

- [x] $1/2$
- [ ] $0$
- [ ] $1/4$
- [ ] $3/4$
- [ ] $1$

# es
El estado de espín de los electrones de un haz se puede determinar con aparatos de tipo Stern-Gerlach, que separan el haz según la componente del espín a lo largo de la dirección definida por el campo magnético dentro del aparato. Supón un montaje con tres de estos aparatos, uno después de otro. El primero mide la componente $z$ del espín y se obtiene el valor $-\hbar/2$. El segundo mide la componente $x$ del espín y da $\hbar/2$. Si el tercer aparato mide la componente $y$ del espín, ¿cuál es la probabilidad de obtener el valor $-\hbar/2$?

# pistas
1. ¿En qué estado queda el espín después de la segunda medida? ¿Importa todavía la primera?
2. Escribe ese estado en la base de $S_z$ y proyéctalo sobre el autoestado de $S_y$ que buscas.

# errores

1. Solo sería cero si el espín apuntara en $+\hat y$. Después de la segunda medida apunta en $+\hat x$, perpendicular a $\hat y$.
2. Multiplica por la probabilidad de la segunda medida, $1/2$. Esa medida ya ocurrió y su resultado se conoce.
3. Exige que el espín forme $60°$ con $-\hat y$, porque $\cos^2(30°)=3/4$. Aquí forma $90°$.
4. Solo sería segura si el espín apuntara en $-\hat y$. Después de la segunda medida apunta en $+\hat x$.

# solución
Después de la segunda medida, el electrón queda en el autoestado de $S_x$ con autovalor $+\hbar/2$. El resultado de la primera ya no cuenta. En la base de $S_z$, ese estado y el que buscamos son

$$\ket{\chi}=\frac{1}{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\qquad \ket{\phi}=\frac{1}{\sqrt2}\begin{bmatrix}1\\-i\end{bmatrix}$$

La proyección es la fila conjugada de $\ket{\phi}$ por la columna $\ket{\chi}$. Al conjugar, $-i$ pasa a $+i$:

$$\langle\phi|\chi\rangle=\frac12\left[1\cdot1+i\cdot1\right]=\frac{1+i}{2}$$

La probabilidad es su módulo al cuadrado:

$$P=\left|\frac{1+i}{2}\right|^2=\frac{1+1}{4}=\frac12$$

**Comprobación.** Un espín bien definido en $x$ no prefiere ningún sentido en $y$: los dos resultados deben tener la misma probabilidad.

**Error común.** Multiplicar por la probabilidad de la segunda medida y responder $1/4$. Esa medida ya ocurrió y su resultado se conoce.
