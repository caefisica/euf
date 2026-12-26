---
title: Calor específico de partículas con energía cuadrática
topics: [ensembles]
paper: false
---
# pt
Considere um sistema unidimensional formado por $N$ partículas clássicas em contato com um reservatório térmico à temperatura $T$ e descrito pela hamiltoniana $\mathcal H=\sum_{i=1}^N\left(A_ip_{xi}^2+B_ix_i^2\right)$, onde $A_i>0$ e $B_i>0$ denotam constantes associadas ao momento generalizado $p_{xi}$ e posição $x_i$, respectivamente. O calor específico do sistema, $C=\left(\frac{\partial U}{\partial T}\right)_V$, é dado por

- [x] $C=Nk_B$
- [ ] $C=\dfrac N2k_B$
- [ ] $C=\dfrac{3N}{2}k_B$
- [ ] $C=\displaystyle\sum_{i=1}^N(A_i+B_i)k_B$
- [ ] $C=\displaystyle\sum_{i=1}^N(A_iB_i)k_B$

# es
Considera un sistema unidimensional formado por $N$ partículas clásicas en contacto con un reservorio térmico a temperatura $T$ y descrito por el hamiltoniano $\mathcal H=\sum_{i=1}^N\left(A_ip_{xi}^2+B_ix_i^2\right)$, donde $A_i>0$ y $B_i>0$ son constantes asociadas al momento generalizado $p_{xi}$ y a la posición $x_i$, respectivamente. El calor específico del sistema, $C=\left(\frac{\partial U}{\partial T}\right)_V$, es

# pistas
1. El sistema es clásico y la energía es una suma de cuadrados. ¿Qué teorema se aplica?
2. ¿Cuántos términos cuadráticos hay por partícula?
3. Suma los aportes para tener $U$ y deriva respecto de $T$. ¿Dependen de $A_i$ y $B_i$?

# solución
El teorema de equipartición dice que cada término cuadrático de la energía aporta $\tfrac12k_BT$, sea cual sea su coeficiente. Aquí hay dos por partícula, $A_ip_{xi}^2$ y $B_ix_i^2$, es decir, $2N$ en total:

$$U=2N\cdot\frac12k_BT=Nk_BT$$

Al derivar respecto de $T$:

$$C=\left(\frac{\partial U}{\partial T}\right)_V=Nk_B$$

**Comprobación.** Con la función de partición: la integral gaussiana de cada variable es proporcional a $\beta^{-1/2}$. Entonces

$$Z\propto\prod_{i=1}^N\frac{1}{\beta\sqrt{A_iB_i}}\propto\beta^{-N}$$

$$U=-\frac{\partial\ln Z}{\partial\beta}=\frac N\beta=Nk_BT$$

Las constantes $A_i$ y $B_i$ quedan en $\ln Z$ como un sumando que no depende de $\beta$, y desaparecen al derivar.

**Error común.** Contar solo la energía cinética, que da $\tfrac N2k_B$. El término $B_ix_i^2$ también es cuadrático y aporta lo mismo.
