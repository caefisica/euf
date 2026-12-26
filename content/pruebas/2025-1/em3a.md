---
title: Campo fuera de una cáscara con carga no uniforme
topics: [electrostatica]
paper: true
---
# pt
Uma carga elétrica estática é distribuída em uma casca esférica de raio interno $R_1$ e raio externo $R_2$. A densidade de carga elétrica na casca é dada por $\rho=a+br$, sendo igual a zero para $r<R_1$ e $r>R_2$, em que $r$ é a distância até a origem. Aqui $a$ e $b$ são constantes positivas. Qual é o módulo do campo elétrico $\mathbf E$ na região $r>R_2$?

- [x] $E(r)=\dfrac{1}{\epsilon_0r^2}$ $\left[\dfrac a3\left(R_2^3-R_1^3\right)+\dfrac b4\left(R_2^4-R_1^4\right)\right]$
- [ ] $E(r)=\dfrac{1}{\epsilon_0r^2}$ $\left[\dfrac a3\left(R_2^2-R_1^2\right)+\dfrac b4\left(R_2^3-R_1^3\right)\right]$
- [ ] $E(r)=\dfrac{1}{\epsilon_0r^2}$ $\left[\dfrac a2\left(R_2^3-R_1^3\right)+\dfrac b3\left(R_2^4-R_1^4\right)\right]$
- [ ] $E(r)=\dfrac{1}{\epsilon_0r^2}$ $\left[\dfrac a2\left(R_2^2-R_1^2\right)+\dfrac b3\left(R_2^4-R_1^4\right)\right]$
- [ ] $E(r)=\dfrac{1}{\epsilon_0r^2}$ $\left[\dfrac a3\left(R_2^2-R_1^2\right)+\dfrac b3\left(R_2^2-R_1^2\right)\right]$

# es
Una carga eléctrica estática está distribuida en una cáscara esférica de radio interno $R_1$ y radio externo $R_2$. La densidad de carga eléctrica en la cáscara es $\rho=a+br$, y vale cero para $r<R_1$ y $r>R_2$, donde $r$ es la distancia al origen. Aquí $a$ y $b$ son constantes positivas. ¿Cuál es el módulo del campo eléctrico $\mathbf E$ en la región $r>R_2$?

# pistas
1. La densidad solo depende de $r$. Desde afuera, una distribución así actúa como si toda la carga estuviera en el origen.
2. Halla la carga total sumando capas delgadas de volumen $4\pi r^2\dd r$.

# solución
La carga total es la suma de capas delgadas de radio $r$ y espesor $\dd r$:

$$Q=\int_{R_1}^{R_2}(a+br)\,4\pi r^2\dd r=4\pi\left[\frac a3\left(R_2^3-R_1^3\right)+\frac b4\left(R_2^4-R_1^4\right)\right]$$

Por la ley de Gauss, con una esfera de radio $r>R_2$, $E\,(4\pi r^2)=Q/\epsilon_0$. Entonces

$$E(r)=\frac{Q}{4\pi\epsilon_0r^2}=\frac{1}{\epsilon_0r^2}\left[\frac a3\left(R_2^3-R_1^3\right)+\frac b4\left(R_2^4-R_1^4\right)\right]$$

**Comprobación.** Con $b=0$ queda $Q=a\cdot\frac43\pi\left(R_2^3-R_1^3\right)$, la densidad por el volumen de la cáscara.

**Atajo.** $a$ es carga por volumen, así que debe multiplicar una longitud al cubo. $b$ lleva una longitud más, así que multiplica una longitud a la cuarta. Solo dos opciones cumplen eso, y los factores $1/3$ y $1/4$ salen de integrar $r^2$ y $r^3$.
