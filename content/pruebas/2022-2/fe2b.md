---
title: Entropía de rotación a baja temperatura
topics: [ensembles]
paper: true
---
# pt
A diferença entre o comportamento de um gás de moléculas diatômicas e aquele de um gás de moléculas monoatômicas deve-se parcialmente à energia rotacional das moléculas diatômicas. Essa energia é dada por $E_{\text{rot}}=J\ell(\ell+1)$, sendo $J>0$ uma constante e $\ell=0,1,2,\ldots,\infty$, com uma degenerescência $2\ell+1$ para cada valor de $\ell$. Supondo o regime de baixas temperaturas ($\beta J\gg1$, com $\beta=1/k_BT$), a contribuição rotacional $s_{\text{rot}}$ para a entropia por molécula é aproximadamente dada por

- [x] $s_{\text{rot}}=6k_B\beta J\,\ee^{-2\beta J}$
- [ ] $s_{\text{rot}}=2k_B\beta J\,\ee^{-2\beta J}$
- [ ] $s_{\text{rot}}=k_B\beta J\,\ee^{-\beta J}$
- [ ] $s_{\text{rot}}=k_B$
- [ ] $s_{\text{rot}}=\dfrac{3k_B}{2}$

# es
La diferencia entre el comportamiento de un gas de moléculas diatómicas y el de un gas de moléculas monoatómicas se debe en parte a la energía de rotación de las moléculas diatómicas. Esa energía es $E_{\text{rot}}=J\ell(\ell+1)$, donde $J>0$ es una constante y $\ell=0,1,2,\ldots,\infty$, con una degeneración $2\ell+1$ para cada valor de $\ell$. En el régimen de bajas temperaturas ($\beta J\gg1$, con $\beta=1/k_BT$), la contribución rotacional $s_{\text{rot}}$ a la entropía por molécula es aproximadamente

# pistas
1. A baja temperatura casi todas las moléculas están en $\ell=0$. Basta con el primer nivel excitado.
2. ¿Qué energía y cuántos estados tiene $\ell=1$? Con eso escribe $Z$ con dos términos.
3. Usa $s=k_B(\ln Z+\beta u)$ y quédate con el término mayor cuando $\beta J\gg1$.

# solución
A baja temperatura bastan los dos primeros niveles. El de $\ell=0$ tiene energía 0 y un estado. El de $\ell=1$ tiene energía $2J$ y tres estados:

$$Z\approx1+3\,\ee^{-2\beta J}$$

El siguiente nivel tiene energía $6J$, y su término es mucho menor. La energía media por molécula es

$$u=-\frac{\partial\ln Z}{\partial\beta}\approx6J\,\ee^{-2\beta J}$$

La entropía por molécula es $s=k_B(\ln Z+\beta u)$. Con $\ln Z\approx3\,\ee^{-2\beta J}$:

$$s_{\text{rot}}\approx k_B\left(3+6\beta J\right)\ee^{-2\beta J}$$

Como $\beta J\gg1$, el 3 se desprecia frente a $6\beta J$:

$$s_{\text{rot}}\approx6k_B\beta J\,\ee^{-2\beta J}$$

**Comprobación.** Debe cumplirse $T\,\partial s/\partial T=c$. Al derivar $k_B(3+6\beta J)\,\ee^{-2\beta J}$ sale

$$T\frac{\partial s}{\partial T}=12k_B(\beta J)^2\,\ee^{-2\beta J}$$

que es también $\partial u/\partial T$. Además, $s_{\text{rot}}\to0$ cuando $T\to0$, como exige la tercera ley.

**Error común.** Olvidar que $\ell=1$ tiene tres estados. Saldría $2k_B\beta J\,\ee^{-2\beta J}$.
