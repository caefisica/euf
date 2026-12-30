---
title: Energía media de un átomo con degeneración 1, 2, 1
topics: [ensembles]
paper: false
---
# pt
Um átomo tem níveis de energia $0,\varepsilon_1,\varepsilon_2,\ldots$, com 1, 2, 1, ... sendo suas respectivas degenerescências. Ele está em equilíbrio com um reservatório térmico a temperatura $T$ que é baixa o suficiente para que $e^{-\beta\varepsilon_j}$ possa ser completamente desprezada para todas as energias $\varepsilon_j$, $j\ge3$. A energia média $\langle\varepsilon\rangle$ deste átomo é dada por:

- [x] $\dfrac{2\varepsilon_1e^{-\beta\varepsilon_1}+\varepsilon_2e^{-\beta\varepsilon_2}}{1+2e^{-\beta\varepsilon_1}+e^{-\beta\varepsilon_2}}$
- [ ] $\dfrac{(\varepsilon_1+\varepsilon_2)}{3}$
- [ ] $\dfrac{(2\varepsilon_1+\varepsilon_2)}{4}$
- [ ] $\dfrac{\varepsilon_1e^{-\beta\varepsilon_1}+\varepsilon_2e^{-\beta\varepsilon_2}}{1+e^{-\beta\varepsilon_1}+e^{-\beta\varepsilon_2}}$
- [ ] $\dfrac{\varepsilon_1e^{-2\beta\varepsilon_1}+\varepsilon_2e^{-\beta\varepsilon_2}}{1+e^{-2\beta\varepsilon_1}+e^{-\beta\varepsilon_2}}$

# es
Un átomo tiene niveles de energía $0,\varepsilon_1,\varepsilon_2,\ldots$, con degeneraciones 1, 2, 1, ..., respectivamente. Está en equilibrio con un reservorio térmico a una temperatura $T$ lo bastante baja para que $e^{-\beta\varepsilon_j}$ se pueda despreciar por completo para todas las energías $\varepsilon_j$ con $j\ge3$. La energía media $\langle\varepsilon\rangle$ de este átomo es:

# pistas
1. En el ensemble canónico cada **estado** pesa $e^{-\beta\varepsilon}$. Un nivel con degeneración $g$ son $g$ estados.
2. Escribe $Z=\sum_jg_je^{-\beta\varepsilon_j}$ con los tres niveles que cuentan. La energía media es la suma de energía por probabilidad.

# errores

1. Promedia los tres niveles como si fueran igual de probables. Falta el peso $e^{-\beta\varepsilon}$, y también la degeneración.
2. Cuenta bien los cuatro estados, pero les da la misma probabilidad. Falta el peso $e^{-\beta\varepsilon}$; así sería si $\kB T$ fuera mucho mayor que esas energías.
3. Olvida la degeneración. El nivel $\varepsilon_1$ tiene dos estados, y cada uno aporta un término $e^{-\beta\varepsilon_1}$.
4. Pone la degeneración en el exponente. Dos estados iguales suman $2e^{-\beta\varepsilon_1}$, no $e^{-2\beta\varepsilon_1}$.

# solución
**Los pesos.** Un sistema en equilibrio con un reservorio a temperatura $T$ sigue la distribución canónica. La probabilidad de cada **estado** de energía $\varepsilon$ es proporcional a $e^{-\beta\varepsilon}$, con $\beta=\frac1{\kB T}$. Un nivel con degeneración $g_j$ reúne $g_j$ estados con la misma energía, y su probabilidad es

$$P_j=\frac{g_je^{-\beta\varepsilon_j}}{Z},\qquad Z=\sum_jg_je^{-\beta\varepsilon_j}$$

**La función de partición.** Desde $j=3$ las exponenciales se desprecian. Quedan tres niveles: energía $0$ con $g_0=1$, $\varepsilon_1$ con $g_1=2$ y $\varepsilon_2$ con $g_2=1$:

$$Z=1+2e^{-\beta\varepsilon_1}+e^{-\beta\varepsilon_2}$$

**La energía media.** Es la suma de cada energía por su probabilidad:

$$\langle\varepsilon\rangle=0\cdot P_0+\varepsilon_1P_1+\varepsilon_2P_2$$

El primer término es cero. Con las probabilidades de arriba:

$$\langle\varepsilon\rangle=\frac{2\varepsilon_1e^{-\beta\varepsilon_1}+\varepsilon_2e^{-\beta\varepsilon_2}}{1+2e^{-\beta\varepsilon_1}+e^{-\beta\varepsilon_2}}$$

**Comprobación.** La identidad $\langle\varepsilon\rangle=-\frac1Z\frac{\partial Z}{\partial\beta}$ da lo mismo: al derivar cada exponencial baja un factor $-\varepsilon_j$. Y cuando $T\to0$, las exponenciales se anulan y $\langle\varepsilon\rangle\to0$, la energía del estado fundamental.

**Error común.** Poner la degeneración en el exponente. $g$ estados iguales suman $g\,e^{-\beta\varepsilon}$, no $e^{-g\beta\varepsilon}$. Otro error es olvidarla: es la opción sin los factores.
