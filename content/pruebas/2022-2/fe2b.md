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

# errores

1. Olvida la degeneración: el nivel $\ell=1$ tiene $2\ell+1=3$ estados, y eso triplica el resultado.
2. Toma $J$ como energía del primer nivel excitado y olvida su degeneración. Con $\ell=1$ la energía es $2J$ y hay tres estados.
3. A temperatura baja casi todas las moléculas están en $\ell=0$, que es un solo estado, así que la entropía tiende a cero.
4. Es una constante, y la entropía de rotación tiende a cero a temperatura baja. $\frac32k_B$ es el calor específico de traslación.

# solución
El camino es: función de partición $Z$, energía media $u$ y entropía $s_{\text{rot}}$.

**Función de partición.** Se suma el factor de Boltzmann de todos los estados. El nivel $\ell$ tiene $2\ell+1$ estados de energía $J\ell(\ell+1)$:

$$Z=\sum_{\ell=0}^\infty(2\ell+1)\,\ee^{-\beta J\ell(\ell+1)}$$

$$Z=1+3\,\ee^{-2\beta J}+5\,\ee^{-6\beta J}+\cdots$$

**Baja temperatura.** Si $\beta J\gg1$, cada exponencial es mucho menor que la anterior: $\ee^{-6\beta J}=(\ee^{-2\beta J})^3$. Bastan los dos primeros niveles:

$$Z\approx1+3\,\ee^{-2\beta J}$$

Como $\ln(1+x)\approx x$ para $x$ pequeño,

$$\ln Z\approx3\,\ee^{-2\beta J}$$

**Energía media por molécula.**

$$u=-\frac{\partial\ln Z}{\partial\beta}\approx-3\,(-2J)\,\ee^{-2\beta J}=6J\,\ee^{-2\beta J}$$

**Entropía.** La energía libre por molécula se escribe de dos maneras, $f=-k_BT\ln Z$ y $f=u-Ts$. Al igualarlas y despejar $s$,

$$s=\frac{u}{T}+k_B\ln Z=k_B\left(\beta u+\ln Z\right)$$

Se reemplazan $u$ y $\ln Z$:

$$s_{\text{rot}}\approx k_B\left(6\beta J\,\ee^{-2\beta J}+3\,\ee^{-2\beta J}\right)$$

$$s_{\text{rot}}\approx k_B\left(6\beta J+3\right)\ee^{-2\beta J}$$

Como $\beta J\gg1$, el 3 se desprecia frente a $6\beta J$:

$$s_{\text{rot}}\approx6k_B\beta J\,\ee^{-2\beta J}$$

**Comprobación.** Debe cumplirse $T\,\partial s/\partial T=c$. Al derivar $k_B(3+6\beta J)\,\ee^{-2\beta J}$ sale

$$T\frac{\partial s}{\partial T}=12k_B(\beta J)^2\,\ee^{-2\beta J}$$

que es también $\partial u/\partial T$. Además, $s_{\text{rot}}\to0$ cuando $T\to0$, como exige la tercera ley.

**Error común.** Olvidar que $\ell=1$ tiene tres estados. Saldría $2k_B\beta J\,\ee^{-2\beta J}$.
