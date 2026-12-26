---
title: Calor específico de rotación a baja temperatura
topics: [ensembles]
paper: true
---
# pt
A diferença entre o comportamento de um gás de moléculas diatômicas e aquele de um gás de moléculas monoatômicas deve-se parcialmente à energia rotacional das moléculas diatômicas. Essa energia é dada por $E_{\text{rot}}=J\ell(\ell+1)$, sendo $J>0$ uma constante e $\ell=0,1,2,\ldots,\infty$, com uma degenerescência $2\ell+1$ para cada valor de $\ell$. Supondo o regime de baixas temperaturas ($\beta J\gg1$, com $\beta=1/k_BT$), a contribuição rotacional $c_{\text{rot}}$ para o calor específico por molécula é aproximadamente dada por

- [x] $c_{\text{rot}}=12k_B\left(\dfrac{J}{k_BT}\right)^2\ee^{-2\beta J}$
- [ ] $c_{\text{rot}}=2k_B\left(\dfrac{J}{k_BT}\right)^2\ee^{-\beta J}$
- [ ] $c_{\text{rot}}=12k_B\left(\dfrac{k_BT}{J}\right)^2\ee^{-2\beta J}$
- [ ] $c_{\text{rot}}=k_B$
- [ ] $c_{\text{rot}}=\dfrac{5k_B}{2}$

# es
La diferencia entre el comportamiento de un gas de moléculas diatómicas y el de un gas de moléculas monoatómicas se debe en parte a la energía de rotación de las moléculas diatómicas. Esa energía es $E_{\text{rot}}=J\ell(\ell+1)$, donde $J>0$ es una constante y $\ell=0,1,2,\ldots,\infty$, con una degeneración $2\ell+1$ para cada valor de $\ell$. En el régimen de bajas temperaturas ($\beta J\gg1$, con $\beta=1/k_BT$), la contribución rotacional $c_{\text{rot}}$ al calor específico por molécula es aproximadamente

# pistas
1. A baja temperatura casi todas las moléculas están en $\ell=0$. Basta con el primer nivel excitado.
2. ¿Qué energía y cuántos estados tiene $\ell=1$? Con eso escribe $Z$ con dos términos.
3. Calcula $u=-\partial\ln Z/\partial\beta$ y después $c=\partial u/\partial T$.

# solución
A baja temperatura bastan los dos primeros niveles. El de $\ell=0$ tiene energía 0 y un estado. El de $\ell=1$ tiene energía $2J$ y tres estados:

$$Z\approx1+3\,\ee^{-2\beta J}$$

El siguiente nivel tiene energía $6J$, y su término es mucho menor. La energía media por molécula es

$$u=-\frac{\partial\ln Z}{\partial\beta}\approx6J\,\ee^{-2\beta J}$$

Se deriva respecto de $T$, con $\beta=1/k_BT$:

$$c_{\text{rot}}=\frac{\partial u}{\partial T}\approx6J\cdot\frac{2J}{k_BT^2}\,\ee^{-2\beta J}$$

$$c_{\text{rot}}\approx12k_B\left(\frac{J}{k_BT}\right)^2\ee^{-2\beta J}$$

**Comprobación.** Las unidades son las de $k_B$, porque $J/k_BT$ no tiene dimensiones. Cuando $T\to0$ la exponencial gana a la potencia y $c_{\text{rot}}\to0$, como exige la tercera ley.

**Error común.** Usar la equipartición y contestar $k_B$. Ese es el valor de la rotación a temperatura alta, con $k_BT\gg J$.
