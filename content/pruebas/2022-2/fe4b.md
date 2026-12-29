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

# errores

1. Cuenta un solo término cuadrático por partícula. Hay dos, $A_ip_{xi}^2$ y $B_ix_i^2$, y cada uno aporta $\frac12k_B$.
2. Es el calor específico de un gas ideal monoatómico en tres dimensiones, con tres términos cuadráticos por partícula. Aquí hay dos.
3. Cada término cuadrático aporta $\frac12k_B$, sea cual sea su constante. Además, $A_i$ y $B_i$ tienen unidades distintas y no se pueden sumar.
4. Cada término cuadrático aporta $\frac12k_B$, sea cual sea su constante. Además, $A_iB_i$ tiene unidades, y el resultado no sería un calor específico.

# solución
Primero se halla la energía media $U$ y después se deriva respecto de $T$.

**Teorema de equipartición.** En un sistema clásico a temperatura $T$, cada variable que entra en la energía solo como un término cuadrático aporta $\tfrac12k_BT$ a la energía media, sea cual sea su coeficiente.

El teorema se puede usar porque el sistema es clásico, está en equilibrio con el reservorio y $\mathcal H$ es una suma de cuadrados con coeficientes positivos.

**Energía media.** Cada partícula tiene dos términos cuadráticos:

$$\mean{A_ip_{xi}^2}=\frac12k_BT,\qquad\mean{B_ix_i^2}=\frac12k_BT$$

Juntos dan $k_BT$ por partícula. Se suma sobre las $N$ partículas:

$$U=\sum_{i=1}^N\left(\frac12k_BT+\frac12k_BT\right)=Nk_BT$$

**Calor específico.** $U$ es proporcional a $T$, y $N$ y $k_B$ son constantes:

$$C=\left(\frac{\partial U}{\partial T}\right)_V=\frac{\dd}{\dd T}\left(Nk_BT\right)=Nk_B$$

**Comprobación.** Se llega a la misma $U$ con la función de partición. Cada variable da una integral gaussiana:

$$\int_{-\infty}^\infty\ee^{-\beta A_ip^2}\dd p=\sqrt{\frac{\pi}{\beta A_i}},\qquad\int_{-\infty}^\infty\ee^{-\beta B_ix^2}\dd x=\sqrt{\frac{\pi}{\beta B_i}}$$

El producto de las dos es $\pi/(\beta\sqrt{A_iB_i})$, y hay uno por partícula:

$$Z\propto\prod_{i=1}^N\frac{1}{\beta\sqrt{A_iB_i}}\propto\beta^{-N}$$

$$U=-\frac{\partial\ln Z}{\partial\beta}=\frac N\beta=Nk_BT$$

Las constantes $A_i$ y $B_i$ quedan en $\ln Z$ como un sumando que no depende de $\beta$, y desaparecen al derivar.

**Error común.** Contar solo la energía cinética, que da $\tfrac N2k_B$. El término $B_ix_i^2$ también es cuadrático y aporta lo mismo.
