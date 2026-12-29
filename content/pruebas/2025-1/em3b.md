---
title: Potencial fuera de una cáscara con carga no uniforme
topics: [electrostatica]
paper: true
---
# pt
Uma carga elétrica estática é distribuída em uma casca esférica de raio interno $R_1$ e raio externo $R_2$. A densidade de carga elétrica na casca é dada por $\rho=a+br$, sendo igual a zero para $r<R_1$ e $r>R_2$, em que $r$ é a distância até a origem. Aqui $a$ e $b$ são constantes. Qual é o potencial elétrico $V$ na região $r>R_2$? Considere $V(\infty)=0$.

- [x] $V(r)=\dfrac{1}{\epsilon_0r}$ $\left[\dfrac a3\left(R_2^3-R_1^3\right)+\dfrac b4\left(R_2^4-R_1^4\right)\right]$
- [ ] $V(r)=\dfrac{1}{\epsilon_0r}$ $\left[\dfrac a3\left(R_2^2-R_1^2\right)+\dfrac b4\left(R_2^3-R_1^3\right)\right]$
- [ ] $V(r)=\dfrac{1}{\epsilon_0r}$ $\left[\dfrac a2\left(R_2^3-R_1^3\right)+\dfrac b3\left(R_2^4-R_1^4\right)\right]$
- [ ] $V(r)=\dfrac{1}{\epsilon_0r}$ $\left[\dfrac a2\left(R_2^2-R_1^2\right)+\dfrac b3\left(R_2^4-R_1^4\right)\right]$
- [ ] $V(r)=\dfrac{1}{\epsilon_0r}$ $\left[\dfrac a3\left(R_2^2-R_1^2\right)+\dfrac b3\left(R_2^2-R_1^2\right)\right]$

# es
Una carga eléctrica estática está distribuida en una cáscara esférica de radio interno $R_1$ y radio externo $R_2$. La densidad de carga eléctrica en la cáscara es $\rho=a+br$, y vale cero para $r<R_1$ y $r>R_2$, donde $r$ es la distancia al origen. Aquí $a$ y $b$ son constantes. ¿Cuál es el potencial eléctrico $V$ en la región $r>R_2$? Considera $V(\infty)=0$.

# pistas
1. La densidad solo depende de $r$. Desde afuera, una distribución así actúa como si toda la carga estuviera en el origen.
2. Halla la carga total sumando capas delgadas de volumen $4\pi r^2\dd r$.

# errores

1. Las potencias son una menos de lo debido. $a$ es carga por volumen y debe multiplicar una longitud al cubo, no al cuadrado.
2. Las potencias son correctas, pero no los factores. Las integrales $\int r^2\,\dd r$ y $\int r^3\,\dd r$ dan $\frac13$ y $\frac14$, no $\frac12$ y $\frac13$.
3. Integra $a$ con $r\,\dd r$, como en un cilindro. En una esfera el elemento de volumen es $4\pi r^2\,\dd r$. El factor de $b$ también está mal: es $\frac14$.
4. Todas las potencias son 2. Al multiplicar por $r^2\,\dd r$ e integrar, el término con $a$ queda con $R^3$ y el término con $b$, con $R^4$.

# solución
La densidad depende solo de $r$, así que la carga tiene simetría esférica. El campo es radial y sale de la ley de Gauss. El potencial se obtiene integrando ese campo desde el infinito.

**La carga total.** Dividimos la cáscara en capas delgadas de radio $r$ y espesor $\dd r$. Cada una tiene volumen $4\pi r^2\dd r$:

$$Q=\int_{R_1}^{R_2}(a+br)\,4\pi r^2\dd r=4\pi\int_{R_1}^{R_2}\left(ar^2+br^3\right)\dd r$$

Las primitivas de $r^2$ y $r^3$ son $r^3/3$ y $r^4/4$:

$$Q=4\pi\left[\frac a3\left(R_2^3-R_1^3\right)+\frac b4\left(R_2^4-R_1^4\right)\right]$$

**El campo.** Una esfera de radio $r>R_2$ encierra toda la carga, y su área es $4\pi r^2$:

$$E\,(4\pi r^2)=\frac{Q}{\epsilon_0}\quad\Rightarrow\quad E(r)=\frac{Q}{4\pi\epsilon_0r^2}$$

**El potencial.** Con $V(\infty)=0$, integramos el campo desde $r$ hasta el infinito:

$$V(r)=\int_r^{\infty}\frac{Q}{4\pi\epsilon_0r'^2}\,\dd r'=\frac{Q}{4\pi\epsilon_0r}$$

Al reemplazar $Q$ se cancela el $4\pi$:

$$V(r)=\frac{1}{\epsilon_0r}\left[\frac a3\left(R_2^3-R_1^3\right)+\frac b4\left(R_2^4-R_1^4\right)\right]$$

**Comprobación.** Con $b=0$ queda $Q=a\cdot\frac43\pi\left(R_2^3-R_1^3\right)$, la densidad por el volumen de la cáscara.

**Atajo.** $a$ es carga por volumen, así que debe multiplicar una longitud al cubo. $b$ lleva una longitud más, así que multiplica una longitud a la cuarta. Solo dos opciones cumplen eso, y los factores $1/3$ y $1/4$ salen de integrar $r^2$ y $r^3$.
