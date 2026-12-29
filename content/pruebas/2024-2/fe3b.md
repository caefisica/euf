---
title: Función de partición de dos bosones idénticos
topics: [ensembles, gases-cuanticos]
paper: true
---
# pt
Considere um sistema de 2 átomos. Cada átomo pode estar em um de dois estados quânticos com energias $0$ e $\varepsilon$. O sistema está em contato com um reservatório térmico a uma temperatura $T$. Supondo que os átomos sejam bósons sem spin, a função de partição canônica do sistema é

- [x] $1+e^{-\frac{\varepsilon}{\kB T}}+e^{-\frac{2\varepsilon}{\kB T}}$.
- [ ] $1+e^{-\frac{2\varepsilon}{\kB T}}+e^{-\frac{3\varepsilon}{\kB T}}$.
- [ ] $e^{-\frac{\varepsilon}{\kB T}}+e^{-\frac{2\varepsilon}{\kB T}}+2e^{-\frac{3\varepsilon}{\kB T}}$.
- [ ] $1+e^{-\frac{\varepsilon}{\kB T}}$.
- [ ] $e^{-\frac{2\varepsilon}{\kB T}}+e^{-\frac{3\varepsilon}{\kB T}}+e^{-\frac{4\varepsilon}{\kB T}}$.

# es
Considera un sistema de 2 átomos. Cada átomo puede estar en uno de dos estados cuánticos con energías $0$ y $\varepsilon$. El sistema está en contacto con un reservorio térmico a una temperatura $T$. Si los átomos son bosones sin espín, la función de partición canónica del sistema es

# pistas
1. La función de partición suma un factor de Boltzmann por cada estado del sistema completo, no de cada átomo.
2. Varios bosones idénticos pueden ocupar el mismo estado.
3. Haz la lista de los estados posibles del par y anota la energía total de cada uno.

# errores

1. Incluye la energía $3\varepsilon$, pero dos átomos suman como máximo $2\varepsilon$. También falta la opción con un átomo en cada estado, de energía $\varepsilon$.
2. Le falta el término 1, el de los dos átomos en el estado de energía cero. Además, dos átomos no pueden sumar $3\varepsilon$.
3. Es la función de partición de un solo átomo. Con dos bosones también pueden estar los dos en $\varepsilon$, con energía $2\varepsilon$.
4. Las energías $3\varepsilon$ y $4\varepsilon$ son imposibles: dos átomos suman como máximo $2\varepsilon$. También faltan las opciones de energía cero y $\varepsilon$.

# solución
La función de partición canónica es la suma de $\ee^{-E/\kB T}$ sobre los estados del sistema completo, no sobre los de un átomo. Primero hay que contar esos estados.

**Reglas de conteo.** Los átomos son idénticos: no se puede decir cuál está en cada estado, y solo importa cuántos hay en cada uno. Además son bosones, así que los dos pueden compartir el mismo estado.

**Estados del sistema.** En el estado $\varepsilon$ puede haber 0, 1 o 2 átomos, y los demás están en el estado $0$. Son tres opciones:

- los dos en $0$: $E=0+0=0$
- uno en $0$ y otro en $\varepsilon$: $E=0+\varepsilon=\varepsilon$
- los dos en $\varepsilon$: $E=\varepsilon+\varepsilon=2\varepsilon$

**Suma.** Un factor de Boltzmann por cada opción. El de $E=0$ es $\ee^0=1$:

$$Z=1+\ee^{-\varepsilon/\kB T}+\ee^{-2\varepsilon/\kB T}$$

**Comprobación.** Si $T\to\infty$, $Z\to3$, el número de estados del sistema. Si $T\to0$, $Z\to1$: los dos átomos quedan en el nivel cero.

**Error común.** Tratar los átomos como distinguibles. Eso da $\left(1+\ee^{-\varepsilon/\kB T}\right)^2$, que cuenta dos veces el estado con un átomo en cada nivel. Otro tropiezo es dar la función de partición de un solo átomo, $1+\ee^{-\varepsilon/\kB T}$.
