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

# errores

1. Una partícula tiene como máximo una energía $\varepsilon$. La degeneración da más estados con esa energía, no más energía.
2. Falta la degeneración en la función de partición. A temperatura alta daría $\varepsilon$, como si ninguna partícula quedara en el estado fundamental.
3. Falta la degeneración en el numerador. Los dos estados excitados aportan energía, no solo uno.
4. Supone que todas las partículas están excitadas. Incluso a temperatura muy alta solo lo están dos de cada tres.

# solución
Las partículas no interactúan, así que cada una sigue la distribución de Boltzmann por separado. La energía media por partícula es la de una sola.

**Estados.** El peso de un estado de energía $E$ es $e^{-\beta E}$. Una partícula tiene 3 estados:

- uno de energía 0, que pesa $e^0=1$;
- dos de energía $\varepsilon$, que pesan $e^{-\beta\varepsilon}$ cada uno.

**Función de partición.** Es la suma de los pesos de todos los estados, no de los niveles:

$$z=1+2e^{-\beta\varepsilon}$$

**Probabilidades.** La de estar en el nivel fundamental es $p_0=1/z$. La de estar en alguno de los dos estados excitados es $p_1=2e^{-\beta\varepsilon}/z$.

**Energía media.** Es la suma de cada energía por su probabilidad:

$$\mean{\varepsilon}=0\cdot p_0+\varepsilon\cdot p_1=\frac{2\varepsilon e^{-\beta\varepsilon}}{1+2e^{-\beta\varepsilon}}$$

**Comprobación.** Si $T\to0$, la energía media tiende a $0$: todas las partículas están abajo. Si $T\to\infty$, tiende a $2\varepsilon/3$: los 3 estados son igual de probables y 2 tienen energía $\varepsilon$.

**Error común.** La degeneración va en el numerador y también en $z$. Si falta en $z$, a temperatura alta la energía media sale $\varepsilon$, igual a la energía máxima de una partícula.
