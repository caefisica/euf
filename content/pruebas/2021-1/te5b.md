---
title: Energía media de un átomo con degeneración 1, 2, 3
topics: [ensembles]
paper: false
---
# pt
Um átomo tem níveis de energia $0,\varepsilon_1,\varepsilon_2,\ldots$, com 1, 2, 3, ... sendo suas respectivas degenerescências. Ele está em equilíbrio com um reservatório térmico a temperatura $T$ que é baixa o suficiente para que $e^{-\beta\varepsilon_j}$ possa ser completamente desprezada para todas as energias $\varepsilon_j$, $j\ge3$. A energia média $\langle\varepsilon\rangle$ deste átomo é dada por:

- [x] $\dfrac{2\varepsilon_1e^{-\beta\varepsilon_1}+3\varepsilon_2e^{-\beta\varepsilon_2}}{1+2e^{-\beta\varepsilon_1}+3e^{-\beta\varepsilon_2}}$
- [ ] $\dfrac{(\varepsilon_1+\varepsilon_2+\varepsilon_3)}{3}$
- [ ] $\dfrac{(2\varepsilon_2+3\varepsilon_3)}{5}$
- [ ] $\dfrac{\varepsilon_1e^{-\beta\varepsilon_1}+\varepsilon_2e^{-\beta\varepsilon_2}}{1+e^{-\beta\varepsilon_1}+e^{-\beta\varepsilon_2}}$
- [ ] $\dfrac{\varepsilon_1e^{-2\beta\varepsilon_1}+\varepsilon_2e^{-3\beta\varepsilon_2}}{1+e^{-2\beta\varepsilon_1}+e^{-3\beta\varepsilon_2}}$

# es
Un átomo tiene niveles de energía $0,\varepsilon_1,\varepsilon_2,\ldots$, con degeneraciones 1, 2, 3, ..., respectivamente. Está en equilibrio con un reservorio térmico a una temperatura $T$ lo bastante baja para que $e^{-\beta\varepsilon_j}$ se pueda despreciar por completo para todas las energías $\varepsilon_j$ con $j\ge3$. La energía media $\langle\varepsilon\rangle$ de este átomo es:

# pistas
1. En el ensemble canónico cada **estado** pesa $e^{-\beta\varepsilon}$. Un nivel con degeneración $g$ son $g$ estados.
2. Escribe $Z=\sum_jg_je^{-\beta\varepsilon_j}$ con los tres niveles que cuentan. La energía media es la suma de energía por probabilidad.

# errores

1. Promedia los niveles sin el peso $e^{-\beta\varepsilon}$ ni la degeneración. Además, incluye $\varepsilon_3$, que el enunciado permite despreciar, y no cuenta el nivel de energía $0$.
2. Asigna las degeneraciones $2$ y $3$ a los niveles equivocados: son de $\varepsilon_1$ y $\varepsilon_2$. También falta el peso $e^{-\beta\varepsilon}$.
3. Olvida las degeneraciones. Hay dos estados con energía $\varepsilon_1$ y tres con $\varepsilon_2$, y cada uno aporta un término.
4. Pone la degeneración en el exponente. Tres estados iguales suman $3e^{-\beta\varepsilon_2}$, no $e^{-3\beta\varepsilon_2}$.

# solución
**Los pesos.** Un sistema en equilibrio con un reservorio a temperatura $T$ sigue la distribución canónica. La probabilidad de cada **estado** de energía $\varepsilon$ es proporcional a $e^{-\beta\varepsilon}$, con $\beta=\frac1{\kB T}$. Un nivel con degeneración $g_j$ reúne $g_j$ estados con la misma energía, y su probabilidad es

$$P_j=\frac{g_je^{-\beta\varepsilon_j}}{Z},\qquad Z=\sum_jg_je^{-\beta\varepsilon_j}$$

**La función de partición.** Desde $j=3$ las exponenciales se desprecian. Quedan tres niveles: energía $0$ con $g_0=1$, $\varepsilon_1$ con $g_1=2$ y $\varepsilon_2$ con $g_2=3$:

$$Z=1+2e^{-\beta\varepsilon_1}+3e^{-\beta\varepsilon_2}$$

**La energía media.** Es la suma de cada energía por su probabilidad:

$$\langle\varepsilon\rangle=0\cdot P_0+\varepsilon_1P_1+\varepsilon_2P_2$$

El primer término es cero. Con las probabilidades de arriba:

$$\langle\varepsilon\rangle=\frac{2\varepsilon_1e^{-\beta\varepsilon_1}+3\varepsilon_2e^{-\beta\varepsilon_2}}{1+2e^{-\beta\varepsilon_1}+3e^{-\beta\varepsilon_2}}$$

**Comprobación.** La identidad $\langle\varepsilon\rangle=-\frac1Z\frac{\partial Z}{\partial\beta}$ da lo mismo: al derivar cada exponencial baja un factor $-\varepsilon_j$. Y cuando $T\to0$, las exponenciales se anulan y $\langle\varepsilon\rangle\to0$, la energía del estado fundamental.

**Error común.** Poner la degeneración en el exponente. $g$ estados iguales suman $g\,e^{-\beta\varepsilon}$, no $e^{-g\beta\varepsilon}$. Otro error es olvidarla: es la opción sin los factores.
