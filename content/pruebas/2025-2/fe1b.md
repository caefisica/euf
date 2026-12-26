---
title: Dos niveles, el de arriba con dos estados
topics: [ensembles]
paper: false
---
# pt
Um sistema composto por $N$ partículas não interagentes está em contato com um reservatório térmico à temperatura $T$. Cada partícula pode ocupar apenas dois níveis de energia: o estado fundamental $\varepsilon_0=0$, não degenerado, ou o estado excitado $\varepsilon_1=\varepsilon>0$, que é duplamente degenerado. Nessas condições, e sendo $\beta^{-1}=\kB T$, a energia média por partícula do sistema é:

- [x] $\dfrac{2\varepsilon e^{-\beta\varepsilon}}{1+2e^{-\beta\varepsilon}}$.
- [ ] $2\varepsilon$.
- [ ] $\dfrac{2\varepsilon e^{-\beta\varepsilon}}{1+e^{-\beta\varepsilon}}$.
- [ ] $\dfrac{\varepsilon e^{-\beta\varepsilon}}{1+2e^{-\beta\varepsilon}}$.
- [ ] $\varepsilon$

# es
Un sistema de $N$ partículas que no interactúan está en contacto con un reservorio térmico a temperatura $T$. Cada partícula puede ocupar solo dos niveles de energía: el estado fundamental $\varepsilon_0=0$, no degenerado, o el estado excitado $\varepsilon_1=\varepsilon>0$, que es doblemente degenerado. En estas condiciones, y con $\beta^{-1}=\kB T$, la energía media por partícula del sistema es:

# pistas
1. Las partículas no interactúan: resuelve una sola.
2. En la función de partición se suma sobre estados, no sobre niveles. ¿Cuántos estados tienen energía $\varepsilon$?
3. La energía media es $\sum_i\varepsilon_i\,e^{-\beta\varepsilon_i}/z$, con la suma sobre todos los estados.

# solución
Las partículas son independientes, así que basta la función de partición de una. El nivel excitado aporta 2 estados:

$$z=1+2e^{-\beta\varepsilon}$$

La energía media es la suma de energía por probabilidad:

$$\mean{\varepsilon}=\frac{0\cdot1+\varepsilon\cdot2e^{-\beta\varepsilon}}{z}=\frac{2\varepsilon e^{-\beta\varepsilon}}{1+2e^{-\beta\varepsilon}}$$

**Comprobación.** Si $T\to0$, la energía media tiende a $0$: todas las partículas están abajo. Si $T\to\infty$, tiende a $2\varepsilon/3$: los 3 estados son igual de probables y 2 tienen energía $\varepsilon$.

**Error común.** La degeneración va en el numerador y también en $z$. Si falta en $z$, a temperatura alta la energía media sale $\varepsilon$, igual a la energía máxima de una partícula.
