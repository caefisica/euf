---
title: Superficie que adsorbe dos tipos de moléculas (tipo 1)
topics: [ensembles]
paper: true
---
# pt
Considere uma superfície com $M$ sítios adsorvedores independentes. Cada sítio pode estar em um dos seguintes estados: vazio, ocupado por uma molécula do tipo 1 ou ocupado por uma molécula do tipo 2. Não é permitida dupla ocupação de um mesmo sítio. O sistema está em contato térmico com um reservatório à temperatura $T$ e, além disso, está em contato com dois reservatórios de partículas distintos, um contendo moléculas do tipo 1 e outro contendo moléculas do tipo 2, caracterizados respectivamente pelos potenciais químicos $\mu_1$ e $\mu_2$. O sistema encontra-se em equilíbrio térmico e químico com ambos os reservatórios. Quando adsorvidas em um sítio, as moléculas do tipo 1 e 2 possuem energias $-\varepsilon_1$ e $-\varepsilon_2$, respectivamente. Isto pode ser simplesmente traduzido por um hamiltoniano efetivo por sítio descrito por

$$\mathcal H_i=-\varepsilon_1n_i^{(1)}-\varepsilon_2n_i^{(2)}-\mu_1n_i^{(1)}-\mu_2n_i^{(2)},$$

onde $n_i^{(a)}\in\{0,1\}$ indica a ocupação do sítio $i$ por uma molécula do tipo $a\in\{1,2\}$, com $n_i^{(1)}+n_i^{(2)}\le1$ e $i\in\{1,2,\ldots,M\}$. O número médio de moléculas do tipo 1 adsorvidas na superfície é

- [x] $\dfrac{M\,e^{\beta(\mu_1+\varepsilon_1)}}{1+e^{\beta(\mu_1+\varepsilon_1)}+e^{\beta(\mu_2+\varepsilon_2)}}$.
- [ ] $M/2$.
- [ ] $\dfrac{M\,e^{\beta(\mu_2+\varepsilon_2)}}{1+e^{\beta(\mu_1+\varepsilon_1)}+e^{\beta(\mu_2+\varepsilon_2)}}$.
- [ ] $M$.
- [ ] $\dfrac{M}{1+e^{\beta(\mu_1+\varepsilon_1)}+e^{\beta(\mu_2+\varepsilon_2)}}$.

# es
Considera una superficie con $M$ sitios de adsorción independientes. Cada sitio puede estar en uno de estos estados: vacío, ocupado por una molécula del tipo 1 u ocupado por una molécula del tipo 2. Un sitio no puede tener dos moléculas. El sistema está en contacto térmico con un reservorio a temperatura $T$ y, además, con dos reservorios de partículas distintos, uno con moléculas del tipo 1 y otro con moléculas del tipo 2, con potenciales químicos $\mu_1$ y $\mu_2$, respectivamente. El sistema está en equilibrio térmico y químico con los dos reservorios. Cuando están adsorbidas en un sitio, las moléculas de los tipos 1 y 2 tienen energías $-\varepsilon_1$ y $-\varepsilon_2$, respectivamente. Esto se puede expresar con un hamiltoniano efectivo por sitio:

$$\mathcal H_i=-\varepsilon_1n_i^{(1)}-\varepsilon_2n_i^{(2)}-\mu_1n_i^{(1)}-\mu_2n_i^{(2)},$$

donde $n_i^{(a)}\in\{0,1\}$ indica la ocupación del sitio $i$ por una molécula del tipo $a\in\{1,2\}$, con $n_i^{(1)}+n_i^{(2)}\le1$ e $i\in\{1,2,\ldots,M\}$. El número medio de moléculas del tipo 1 adsorbidas en la superficie es

# pistas
1. Los sitios son independientes: resuelve uno solo y multiplica por $M$.
2. ¿Cuántos estados tiene un sitio? Escribe el valor de $\mathcal H_i$ en cada uno.
3. El peso de cada estado es $e^{-\beta\mathcal H_i}$, con $\beta=1/\kB T$. ¿Qué fracción del total corresponde al tipo 1?

# errores
1. No depende de la temperatura ni de los potenciales químicos. Solo saldría en un caso particular, no en general.
2. Es el número medio de moléculas del tipo 2.
3. Supone todos los sitios ocupados por el tipo 1. Eso es solo un límite, cuando $\mu_1+\varepsilon_1$ es muy grande frente a $\kB T$ y a $\mu_2+\varepsilon_2$.
4. Es el número medio de sitios vacíos: el 1 del numerador es el peso del estado vacío.

# solución
Los sitios son independientes, así que basta estudiar uno y multiplicar por $M$. El hamiltoniano efectivo ya incluye los potenciales químicos, y por eso el peso de cada estado es $e^{-\beta\mathcal H_i}$, con $\beta=1/\kB T$.

**Estados de un sitio.** La condición $n_i^{(1)}+n_i^{(2)}\le1$ deja solo tres. Para el tipo 1 se pone $n_i^{(1)}=1$ y $n_i^{(2)}=0$ en $\mathcal H_i$, y para el tipo 2, al revés:

| Estado | $\mathcal H_i$ | Peso $e^{-\beta\mathcal H_i}$ |
|---|---|---|
| vacío | $0$ | $1$ |
| tipo 1 | $-(\mu_1+\varepsilon_1)$ | $e^{\beta(\mu_1+\varepsilon_1)}$ |
| tipo 2 | $-(\mu_2+\varepsilon_2)$ | $e^{\beta(\mu_2+\varepsilon_2)}$ |

**Función de partición de un sitio.** Es la suma de los pesos:

$$\xi=1+e^{\beta(\mu_1+\varepsilon_1)}+e^{\beta(\mu_2+\varepsilon_2)}$$

**Promedio en un sitio.** La probabilidad de que el sitio tenga una molécula del tipo 1 es su peso entre $\xi$. Como $n_i^{(1)}$ solo vale 0 o 1, su promedio es esa misma probabilidad:

$$\langle n_i^{(1)}\rangle=0\cdot(1-p_1)+1\cdot p_1=\frac{e^{\beta(\mu_1+\varepsilon_1)}}\xi$$

**Toda la superficie.** Los $M$ sitios son iguales, y el promedio de la suma es la suma de los promedios:

$$\langle N_1\rangle=\frac{M\,e^{\beta(\mu_1+\varepsilon_1)}}{1+e^{\beta(\mu_1+\varepsilon_1)}+e^{\beta(\mu_2+\varepsilon_2)}}$$

**Comprobación.** Al derivar la función de partición sale lo mismo: $\langle N_1\rangle=\dfrac M\beta\,\dfrac{\partial\ln\xi}{\partial\mu_1}$. Además, si $\mu_1\to\infty$, el tipo 1 llena los $M$ sitios, y si $\mu_1\to-\infty$, no queda ninguna molécula de ese tipo.

**Error común.** Poner $1$ en el numerador. Así se obtiene el número medio de sitios vacíos.
