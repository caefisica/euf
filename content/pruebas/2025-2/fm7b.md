---
title: Comparar estrellas por su longitud de onda máxima
topics: [cuantos]
paper: false
---
# pt
Suponha que o máximo da radiação emitida pela Estrela X corresponda ao comprimento de onda $\lambda_X=600\un{nm}$, enquanto o máximo da radiação emitida pela Estrela Y corresponda a $\lambda_Y=200\un{nm}$. Considere que ambas as estrelas emitem radiação como corpos negros ideais e admita que elas estão em repouso em relação à Terra. Entre as opções abaixo, indique a melhor estimativa para a razão $T_X/T_Y$ entre as temperaturas superficiais da Estrela X ($T_X$) e a da Estrela Y ($T_Y$).

- [x] $1/3$
- [ ] $1/9$
- [ ] $3$
- [ ] $9$
- [ ] $1$

# es
Supón que el máximo de la radiación emitida por la Estrella X corresponde a la longitud de onda $\lambda_X=600\un{nm}$, mientras que el máximo de la radiación emitida por la Estrella Y corresponde a $\lambda_Y=200\un{nm}$. Considera que las dos estrellas emiten radiación como cuerpos negros ideales y que están en reposo respecto de la Tierra. Entre las opciones de abajo, indica la mejor estimación de la razón $T_X/T_Y$ entre la temperatura superficial de la Estrella X ($T_X$) y la de la Estrella Y ($T_Y$).

# pistas
1. ¿Qué estrella es más caliente, la que brilla más en longitudes de onda largas o en cortas?
2. La ley de Wien dice que $\lambda_{\text{máx}}T$ es la misma constante para todo cuerpo negro.

# errores

1. Eleva la razón al cuadrado. En la ley de Wien, $\lambda_{\text{máx}}T$ es constante, sin potencias.
2. Toma la temperatura proporcional a $\lambda_{\text{máx}}$. Es inversamente proporcional: la estrella más roja es la más fría.
3. Toma la temperatura proporcional a $\lambda_{\text{máx}}$ y además eleva al cuadrado. La estrella X es la más fría, así que la razón es menor que 1.
4. Con la misma temperatura, los dos máximos estarían en la misma longitud de onda.

# solución
La ley de desplazamiento de Wien relaciona la temperatura de un cuerpo negro con la longitud de onda en la que emite más:

$$\lambda_{\text{máx}}T=b$$

La constante $b$ es la misma para todos los cuerpos negros, así que vale para las dos estrellas:

$$\lambda_XT_X=\lambda_YT_Y$$

Dividimos entre $\lambda_XT_Y$:

$$\frac{T_X}{T_Y}=\frac{\lambda_Y}{\lambda_X}=\frac{200}{600}=\frac13$$

**Comprobación.** Con $b\approx2{,}9\times10^{-3}\un{m\,K}$ salen $T_X\approx4800\un{K}$ y $T_Y\approx14\,500\un{K}$. La Estrella Y, con el máximo en el ultravioleta, es la más caliente.

**Error común.** La temperatura es inversamente proporcional a $\lambda_{\text{máx}}$. Con la proporción directa sale $3$, como si la estrella más roja fuera la más caliente.
