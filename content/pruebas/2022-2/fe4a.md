---
title: Energía media de partículas con energía cuadrática
topics: [ensembles]
paper: false
---
# pt
Considere um sistema unidimensional formado por $N$ partículas clássicas em contato com um reservatório térmico à temperatura $T$ e descrito pela hamiltoniana $\mathcal H=\sum_{i=1}^N\left(A_ip_{xi}^2+B_ix_i^2\right)$, onde $A_i>0$ e $B_i>0$ denotam constantes associadas ao momento generalizado $p_{xi}$ e posição $x_i$, respectivamente. A energia média do sistema, $U=\mean{\mathcal H}$, é dada por

- [x] $U=Nk_BT$
- [ ] $U=\dfrac N2k_BT$
- [ ] $U=\dfrac{3N}{2}k_BT$
- [ ] $U=\displaystyle\sum_{i=1}^N(A_i+B_i)k_BT$
- [ ] $U=\displaystyle\sum_{i=1}^N(A_iB_i)k_BT$

# es
Considera un sistema unidimensional formado por $N$ partículas clásicas en contacto con un reservorio térmico a temperatura $T$ y descrito por el hamiltoniano $\mathcal H=\sum_{i=1}^N\left(A_ip_{xi}^2+B_ix_i^2\right)$, donde $A_i>0$ y $B_i>0$ son constantes asociadas al momento generalizado $p_{xi}$ y a la posición $x_i$, respectivamente. La energía media del sistema, $U=\mean{\mathcal H}$, es

# pistas
1. El sistema es clásico y la energía es una suma de cuadrados. ¿Qué teorema se aplica?
2. ¿Cuántos términos cuadráticos hay por partícula?
3. ¿Depende ese aporte de los coeficientes $A_i$ y $B_i$?

# solución
El teorema de equipartición dice que cada término cuadrático de la energía aporta $\tfrac12k_BT$, sea cual sea su coeficiente. Aquí hay dos por partícula, $A_ip_{xi}^2$ y $B_ix_i^2$, es decir, $2N$ en total:

$$U=2N\cdot\frac12k_BT=Nk_BT$$

**Comprobación.** Con la función de partición: la integral gaussiana de cada variable es proporcional a $\beta^{-1/2}$. Entonces

$$Z\propto\prod_{i=1}^N\frac{1}{\beta\sqrt{A_iB_i}}\propto\beta^{-N}$$

$$U=-\frac{\partial\ln Z}{\partial\beta}=\frac N\beta=Nk_BT$$

Las constantes $A_i$ y $B_i$ quedan en $\ln Z$ como un sumando que no depende de $\beta$, y desaparecen al derivar.

**Error común.** Contar solo la energía cinética, que da $\tfrac N2k_BT$. El término $B_ix_i^2$ también es cuadrático y aporta lo mismo.
