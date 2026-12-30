---
title: Probabilidad de b1 tras medir primero A y después B
topics: [formalismo]
paper: true
---
# pt
Dois observáveis, $A$ e $B$, são representados por operadores hermitianos $\hat A$ e $\hat B$, respectivamente. Os autoestados de $\hat A$ são $\ket{a_1}$ e $\ket{a_2}$, com respectivos autovalores distintos $a_1$ e $a_2$. Os autoestados de $\hat B$ são

$$\ket{b_1}=\frac{\ket{a_1}+2\ket{a_2}}{\sqrt5}\qquad\text{e}\qquad\ket{b_2}=\frac{2\ket{a_1}-\ket{a_2}}{\sqrt5},$$

com respectivos autovalores distintos $b_1$ e $b_2$. Uma partícula é inicialmente preparada no estado $\ket{b_1}$. Em seguida, são realizadas duas medidas projetivas, primeiro do observável $A$ e depois do observável $B$. Qual é a probabilidade de que o resultado da segunda medida seja $b_1$, independentemente do resultado obtido na primeira medida?

- [x] $\dfrac{17}{25}$
- [ ] $1$
- [ ] $\dfrac15$
- [ ] $\dfrac45$
- [ ] $0$

# es
Dos observables, $A$ y $B$, están representados por operadores hermíticos $\hat A$ y $\hat B$, respectivamente. Los autoestados de $\hat A$ son $\ket{a_1}$ y $\ket{a_2}$, con autovalores distintos $a_1$ y $a_2$. Los autoestados de $\hat B$ son

$$\ket{b_1}=\frac{\ket{a_1}+2\ket{a_2}}{\sqrt5}\qquad\text{y}\qquad\ket{b_2}=\frac{2\ket{a_1}-\ket{a_2}}{\sqrt5},$$

con autovalores distintos $b_1$ y $b_2$. Una partícula se prepara en el estado $\ket{b_1}$. Después se realizan dos medidas proyectivas, primero del observable $A$ y luego del observable $B$. ¿Cuál es la probabilidad de que el resultado de la segunda medida sea $b_1$, sin importar el resultado de la primera?

# pistas
1. La primera medida cambia el estado: después de ella, la partícula está en $\ket{a_1}$ o en $\ket{a_2}$.
2. Calcula la probabilidad de cada camino: primero $a_i$ y después $b_1$.
3. Los dos caminos se distinguen por el resultado de $A$, así que se suman probabilidades, no amplitudes.

# errores
1. Sería así si no se midiera $A$. Esa medida proyecta el estado, que deja de ser $\ket{b_1}$.
2. Es la probabilidad de medir $a_1$, solo el primer paso de uno de los caminos.
3. Es la probabilidad de medir $a_2$. Falta la segunda medida, y falta el otro camino.
4. Sería así si el estado después de medir $A$ fuera $\ket{b_2}$. Tanto $\ket{a_1}$ como $\ket{a_2}$ tienen una parte de $\ket{b_1}$.

# solución
Cada medida proyecta el estado sobre el autoestado del resultado. Hay dos caminos que terminan en $b_1$: pasar por $a_1$ o pasar por $a_2$.

**Primera medida.** El estado inicial es $\ket{b_1}$. Sus coeficientes en la base de $\hat A$ dan

$$P(a_1)=\left|\frac{1}{\sqrt5}\right|^2=\frac15,\qquad P(a_2)=\left|\frac{2}{\sqrt5}\right|^2=\frac45$$

**Segunda medida.** Si salió $a_i$, el estado es $\ket{a_i}$, y la probabilidad de medir $b_1$ es $|\langle b_1|a_i\rangle|^2$. Son los mismos coeficientes:

$$P(b_1|a_1)=\frac15,\qquad P(b_1|a_2)=\frac45$$

**Suma de los caminos.** El resultado de $A$ quedó registrado, así que se suman las probabilidades:

$$P(b_1)=\frac15\cdot\frac15+\frac45\cdot\frac45=\frac{1+16}{25}=\frac{17}{25}$$

**Comprobación.** La probabilidad de medir $b_2$ es $\frac15\cdot\frac45+\frac45\cdot\frac15=\frac{8}{25}$, y $\frac{17}{25}+\frac{8}{25}=1$.

**Error común.** Sumar primero las amplitudes, $\frac15+\frac45=1$, y elevar al cuadrado. Eso describe la partícula cuando nadie mide $A$.
