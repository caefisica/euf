---
title: Gas ultrarrelativista en una dimensión
topics: [ensembles]
paper: true
---
# pt
Considere um gás ideal clássico de partículas indistinguíveis confinadas em uma caixa unidimensional de comprimento $L$. As partículas são ultra-relativísticas e sua energia é $E=c|p|$, onde $c$ é a velocidade da luz e $p$ é o momento linear da partícula, com $p\in(-\infty,\infty)$. O sistema está em equilíbrio com um reservatório térmico e de partículas com temperatura $T$ e fugacidade $z=\ee^{\beta\mu}$, onde $\beta=1/(\kB T)$, $\mu$ é o potencial químico e $\kB$ é a constante de Boltzmann.

Se $h$ é a constante de Planck, a função de grande partição $\Xi$ do sistema é dada por:

- [x] $\ln\Xi=\dfrac{2zL}{\beta hc}$
- [ ] $\ln\Xi=\dfrac{zL}{\beta hc}$
- [ ] $\ln\Xi=\dfrac{2z\beta L}{hc}$
- [ ] $\ln\Xi=\dfrac{2zL}{\beta c}$
- [ ] $\ln\Xi=\dfrac{2z}{\beta hcL}$

# es
Considera un gas ideal clásico de partículas indistinguibles confinadas en una caja unidimensional de longitud $L$. Las partículas son ultrarrelativistas y su energía es $E=c|p|$, donde $c$ es la velocidad de la luz y $p$ es el momento lineal de la partícula, con $p\in(-\infty,\infty)$. El sistema está en equilibrio con un reservorio térmico y de partículas con temperatura $T$ y fugacidad $z=\ee^{\beta\mu}$, donde $\beta=1/(\kB T)$, $\mu$ es el potencial químico y $\kB$ es la constante de Boltzmann.

Si $h$ es la constante de Planck, la función de gran partición $\Xi$ del sistema cumple:

# pistas
1. Empieza por la función de partición de una sola partícula: una integral sobre $x$ y $p$, dividida entre $h$.
2. La energía depende de $|p|$. La integral de $-\infty$ a $\infty$ es el doble de la integral de $0$ a $\infty$.
3. Con $N$ partículas indistinguibles, $Z_N=Z_1^N/N!$. Luego $\Xi=\sum_N z^NZ_N$ es una serie conocida.

# errores

1. Integra solo sobre $p>0$. El momento también puede ser negativo, y las dos mitades aportan lo mismo.
2. $\beta$ está en el numerador. La integral es $\int_0^\infty\ee^{-\beta cp}\,\dd p=\frac1{\beta c}$.
3. Falta $h$, y el resultado tiene unidades. Un logaritmo no puede tenerlas: el número de estados es $\frac{\dd x\,\dd p}h$.
4. $L$ está en el denominador. En una caja más grande hay más estados, así que $\ln\Xi$ es proporcional a $L$.

# solución
**Una partícula.** En una dimensión, la función de partición clásica integra sobre $x$ y $p$ y divide entre $h$:

$$Z_1=\frac1h\int_0^L\dd x\int_{-\infty}^\infty\ee^{-\beta c|p|}\,\dd p$$

La integral en $x$ vale $L$. La de $p$ es par, así que es el doble de la integral sobre $p>0$:

$$\int_{-\infty}^\infty\ee^{-\beta c|p|}\,\dd p=2\int_0^\infty\ee^{-\beta cp}\,\dd p=\frac2{\beta c}$$

$$Z_1=\frac{2L}{\beta hc}$$

**$N$ partículas.** Son independientes e indistinguibles, y en el límite clásico se divide entre $N!$:

$$Z_N=\frac{Z_1^N}{N!}$$

**La función de gran partición.** El sistema intercambia partículas con el reservorio. Se suma sobre todos los $N$, cada uno con peso $z^N$:

$$\Xi=\sum_{N=0}^\infty z^NZ_N=\sum_{N=0}^\infty\frac{(zZ_1)^N}{N!}=\ee^{zZ_1}$$

Esa suma es la serie de la exponencial. Entonces

$$\ln\Xi=zZ_1=\frac{2zL}{\beta hc}$$

**Comprobación.** $hc$ es energía por longitud y $1/\beta$ es energía, así que $\dfrac L{\beta hc}$ no tiene unidades, como pide un logaritmo. Además $\mean N=z\,\dfrac{\partial\ln\Xi}{\partial z}=\ln\Xi$. En una dimensión $\ln\Xi=\beta PL$, con $P$ la presión, y sale $PL=\mean N\kB T$, la ecuación del gas ideal.

**Error común.** Integrar solo sobre $p>0$. Se pierde el factor 2, y el resultado también es una opción.
