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

# errores

1. La exponencial no es la correcta: el primer nivel excitado, $\ell=1$, tiene energía $2J$, no $J$.
2. Invierte el factor $\left(\frac{J}{k_BT}\right)^2$. Al derivar $\ee^{-2J/k_BT}$ respecto de $T$, $J$ queda en el numerador y $T$ en el denominador.
3. Es el valor de equipartición, que vale a temperatura alta. A temperatura baja la rotación casi no se excita y $c_{\text{rot}}$ tiende a cero.
4. Es el calor específico de traslación y rotación juntas a temperatura alta. A temperatura baja, el de la rotación tiende a cero.

# solución
El camino es: función de partición $Z$, energía media $u$ y calor específico $c_{\text{rot}}=\partial u/\partial T$.

**Función de partición.** Se suma el factor de Boltzmann de todos los estados. El nivel $\ell$ tiene $2\ell+1$ estados de energía $J\ell(\ell+1)$:

$$Z=\sum_{\ell=0}^\infty(2\ell+1)\,\ee^{-\beta J\ell(\ell+1)}$$

$$Z=1+3\,\ee^{-2\beta J}+5\,\ee^{-6\beta J}+\cdots$$

**Baja temperatura.** Si $\beta J\gg1$, cada exponencial es mucho menor que la anterior: $\ee^{-6\beta J}=(\ee^{-2\beta J})^3$. Bastan los dos primeros niveles:

$$Z\approx1+3\,\ee^{-2\beta J}$$

**Energía media.** Se usa $u=-\partial\ln Z/\partial\beta$. Como $\ln(1+x)\approx x$ para $x$ pequeño,

$$\ln Z\approx3\,\ee^{-2\beta J}$$

$$u\approx-3\,(-2J)\,\ee^{-2\beta J}=6J\,\ee^{-2\beta J}$$

**Calor específico.** La temperatura está en $\beta=1/k_BT$, cuya derivada es

$$\frac{\dd\beta}{\dd T}=-\frac1{k_BT^2}$$

Por la regla de la cadena,

$$c_{\text{rot}}=\frac{\dd u}{\dd\beta}\frac{\dd\beta}{\dd T}\approx\left(-12J^2\,\ee^{-2\beta J}\right)\left(-\frac1{k_BT^2}\right)$$

$$c_{\text{rot}}\approx\frac{12J^2}{k_BT^2}\,\ee^{-2\beta J}$$

Se multiplica y se divide entre $k_B$ para formar $J/k_BT$:

$$c_{\text{rot}}\approx12k_B\left(\frac{J}{k_BT}\right)^2\ee^{-2\beta J}$$

**Comprobación.** Las unidades son las de $k_B$, porque $J/k_BT$ no tiene dimensiones. Cuando $T\to0$ la exponencial gana a la potencia y $c_{\text{rot}}\to0$, como exige la tercera ley.

**Error común.** Usar la equipartición y contestar $k_B$. Ese es el valor de la rotación a temperatura alta, con $k_BT\gg J$.
