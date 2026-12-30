---
title: El espectro de un cuerpo negro
topics: [cuantos]
---

# pt

O gráfico da figura abaixo representa a emitância espectral, $e(\lambda)$, de um corpo negro a uma temperatura $T_1$ como função do comprimento de onda $\lambda$. A energia radiada por unidade de tempo e por unidade de área do corpo, na faixa de comprimentos de onda entre $\lambda$ e $\lambda+d\lambda$, é dada por $e(\lambda)d\lambda$. No gráfico, $\lambda$ é dado em nanometros ($1\text{ nm}=10^{-9}\text{ m}$) e a emitância espectral é dada em unidades arbitrárias.

![Gráfico da emitância espectral entre 0 e 16000 nm. O máximo, de cerca de 3,4 unidades, está em 3000 nm.](fm1-espectro.svg)

(a) Com base no gráfico, estime a temperatura $T_1$.

(b) Calcule a energia total radiada por unidade de tempo e por unidade de área desse corpo negro. Expresse o resultado em $\text{W}/\text{m}^2$.

(c) A partir do gráfico, calcule aproximadamente a energia radiada por unidade de tempo e por unidade de área do corpo, na faixa de comprimentos de onda entre 6000 nm e 8000 nm. Expresse o resultado em $\text{W}/\text{m}^2$.

(d) Considere agora um segundo corpo negro a uma temperatura $T_2=3T_1$. Determine o comprimento de onda de máxima emitância espectral desse segundo corpo (em nm).

# es

El gráfico representa la emitancia espectral, $e(\lambda)$, de un cuerpo negro a una temperatura $T_1$ en función de la longitud de onda $\lambda$. La energía radiada por unidad de tiempo y por unidad de área del cuerpo, en el rango de longitudes de onda entre $\lambda$ y $\lambda+d\lambda$, es $e(\lambda)d\lambda$. En el gráfico, $\lambda$ está en nanómetros ($1\text{ nm}=10^{-9}\text{ m}$) y la emitancia espectral está en unidades arbitrarias.

![Gráfico de la emitancia espectral entre 0 y 16000 nm. El máximo, de unas 3,4 unidades, está en 3000 nm.](fm1-espectro.svg)

(a) A partir del gráfico, estima la temperatura $T_1$.

(b) Calcula la energía total que radia este cuerpo negro por unidad de tiempo y por unidad de área. Expresa el resultado en $\text{W}/\text{m}^2$.

(c) A partir del gráfico, calcula aproximadamente la energía que radia el cuerpo por unidad de tiempo y por unidad de área en el rango de longitudes de onda entre 6000 nm y 8000 nm. Expresa el resultado en $\text{W}/\text{m}^2$.

(d) Ahora considera un segundo cuerpo negro a una temperatura $T_2=3T_1$. Determina la longitud de onda de máxima emitancia espectral de este segundo cuerpo (en nm).

# pistas

(a) Lee la longitud de onda del máximo y usa la ley de Wien, $\lambda_\text{máx}T=2{,}9\times10^{-3}\text{ m K}$.

(b) Ley de Stefan-Boltzmann, con $\sigma=5{,}7\times10^{-8}\text{ W}/(\text{m}^2\,\text{K}^4)$.

(c) No conoces la escala vertical, pero sí cuánto vale el área total bajo la curva. ¿Qué fracción está entre 6000 y 8000 nm?

(d) Si $T$ se multiplica por 3, ¿qué le pasa a $\lambda_\text{máx}$?

# resultados

(a) $T_1\approx970\text{ K}$, con el máximo en 3000 nm.

(b) Unos $5\times10^4\text{ W}/\text{m}^2$.

(c) Entre 6 y $7\times10^3\text{ W}/\text{m}^2$, según cómo leas el gráfico.

(d) $\lambda_\text{máx}=1000\text{ nm}$

# solución

(a) El máximo de la curva está en $\lambda_\text{máx}\approx3000\text{ nm}$. Con la ley de Wien:

$$T_1=\frac{2{,}9\times10^{-3}\text{ m K}}{3{,}0\times10^{-6}\text{ m}}\approx970\text{ K}$$

(b) Con la ley de Stefan-Boltzmann:

$$I_1=\sigma T_1^4=5{,}7\times10^{-8}\cdot(970)^4\ \text{W}/\text{m}^2$$

$$I_1\approx5{,}0\times10^4\text{ W}/\text{m}^2$$

(c) **Idea.** El área bajo toda la curva equivale a $I_1$. La energía entre 6000 y 8000 nm es la misma fracción de $I_1$ que su área es del área total.

**Área total.** Leemos la curva cada 1000 nm:

| $\lambda$ (1000 nm) | $e$ (u. a.) |
| --- | --- |
| 1 | 0,0 |
| 2 | 2,2 |
| 3 | 3,4 |
| 4 | 2,9 |
| 5 | 2,0 |
| 6 | 1,4 |
| 7 | 1,0 |
| 8 | 0,7 |
| 9 | 0,5 |
| 10 | 0,3 |
| 11 a 16 | 0,8 en total |

La suma es 15,2. Cada lectura representa una franja de 1000 nm:

$$A_\text{total}\approx15\times10^3\text{ u. a.}\cdot\text{nm}$$

**Área entre 6000 y 8000 nm.** Son dos trapecios de 1000 nm de ancho:

$$A\approx\left(\frac{1{,}4+1{,}0}2+\frac{1{,}0+0{,}7}2\right)10^3$$

$$A\approx2\times10^3\text{ u. a.}\cdot\text{nm}$$

**Energía.**

$$I\approx\frac2{15}\cdot5{,}0\times10^4\approx6{,}7\times10^3\text{ W}/\text{m}^2$$

El valor exacto, con la ley de Planck, es $6{,}2\times10^3\text{ W}/\text{m}^2$.

(d) El producto $\lambda_\text{máx}T$ no cambia:

$$\lambda_\text{máx,2}=\lambda_\text{máx,1}\,\frac{T_1}{T_2}=\frac{3000\text{ nm}}3=1000\text{ nm}$$
