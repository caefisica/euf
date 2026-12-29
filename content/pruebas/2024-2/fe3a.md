---
title: Función de partición de dos fermiones idénticos
topics: [ensembles, gases-cuanticos]
paper: true
---
# pt
Considere um sistema de 2 átomos. Cada átomo pode estar em um de três estados quânticos com energias $0$, $\varepsilon$ e $2\varepsilon$. O sistema está em contato com um reservatório térmico a uma temperatura $T$. Supondo que os átomos sejam férmions sem spin, a função de partição canônica do sistema é

- [x] $e^{-\frac{\varepsilon}{\kB T}}+e^{\frac{-2\varepsilon}{\kB T}}+e^{\frac{-3\varepsilon}{\kB T}}$.
- [ ] $1+e^{\frac{-\varepsilon}{\kB T}}+e^{\frac{-2\varepsilon}{\kB T}}$.
- [ ] $e^{\frac{-\varepsilon}{\kB T}}+e^{\frac{-2\varepsilon}{\kB T}}$.
- [ ] $1+e^{-\frac{2\varepsilon}{\kB T}}+e^{\frac{-3\varepsilon}{\kB T}}$.
- [ ] $1+e^{-\frac{\varepsilon}{\kB T}}$.

# es
Considera un sistema de 2 átomos. Cada átomo puede estar en uno de tres estados cuánticos con energías $0$, $\varepsilon$ y $2\varepsilon$. El sistema está en contacto con un reservorio térmico a una temperatura $T$. Si los átomos son fermiones sin espín, la función de partición canónica del sistema es

# pistas
1. La función de partición suma un factor de Boltzmann por cada estado del sistema completo, no de cada átomo.
2. Dos fermiones idénticos no pueden ocupar el mismo estado.
3. Haz la lista de los estados posibles del par y anota la energía total de cada uno.

# errores

1. Es la función de partición de un solo átomo. Con dos, la energía es la suma de los dos estados ocupados.
2. Le falta la opción con los átomos en $\varepsilon$ y $2\varepsilon$, de energía $3\varepsilon$.
3. El término 1 pide los dos átomos en el estado de energía cero, y la exclusión lo prohíbe. También falta la opción de energía $\varepsilon$.
4. El término 1 pide los dos átomos en el estado de energía cero, y la exclusión lo prohíbe. Además, solo cuenta dos opciones y hay tres.

# solución
La función de partición canónica es la suma de $\ee^{-E/\kB T}$ sobre los estados del sistema completo, no sobre los de un átomo. Primero hay que contar esos estados.

**Reglas de conteo.** Los átomos son idénticos: no se puede decir cuál está en cada estado, y solo importa qué estados están ocupados. Además son fermiones, y la exclusión de Pauli permite uno como máximo en cada estado.

**Estados del sistema.** Hay que elegir 2 estados ocupados entre 3, lo que da $\binom32=3$ opciones. La energía es la suma de las dos ocupadas:

- ocupados $0$ y $\varepsilon$: $E=0+\varepsilon=\varepsilon$
- ocupados $0$ y $2\varepsilon$: $E=0+2\varepsilon=2\varepsilon$
- ocupados $\varepsilon$ y $2\varepsilon$: $E=\varepsilon+2\varepsilon=3\varepsilon$

**Suma.** Un factor de Boltzmann por cada opción:

$$Z=\ee^{-\varepsilon/\kB T}+\ee^{-2\varepsilon/\kB T}+\ee^{-3\varepsilon/\kB T}$$

**Comprobación.** Si $T\to\infty$, $Z\to3$, que es el número de maneras de elegir 2 estados entre 3. Si $T\to0$ domina el estado de menor energía, $\varepsilon$: los dos átomos no caben en el nivel cero.

**Error común.** Escribir la función de partición de un solo átomo, $1+\ee^{-\varepsilon/\kB T}+\ee^{-2\varepsilon/\kB T}$. El término 1 pediría un estado del sistema con energía cero, que la exclusión prohíbe.
