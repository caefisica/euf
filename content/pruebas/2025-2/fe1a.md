---
title: Dos niveles, el de arriba con tres estados
topics: [ensembles]
paper: false
---
# pt
Um sistema composto por $N$ partículas não interagentes está em contato com um reservatório térmico à temperatura $T$. Cada partícula pode ocupar apenas dois níveis de energia: o estado fundamental $\varepsilon_0=0$, não degenerado, ou o estado excitado $\varepsilon_1=\varepsilon>0$, que é triplamente degenerado. Nessas condições, e sendo $\beta^{-1}=\kB T$, a energia média por partícula do sistema é:

- [x] $\dfrac{3\varepsilon e^{-\beta\varepsilon}}{1+3e^{-\beta\varepsilon}}$.
- [ ] $3\varepsilon$.
- [ ] $\dfrac{3\varepsilon e^{-\beta\varepsilon}}{1+e^{-\beta\varepsilon}}$.
- [ ] $\dfrac{\varepsilon e^{-\beta\varepsilon}}{1+3e^{-\beta\varepsilon}}$.
- [ ] $\varepsilon$

# es
Un sistema de $N$ partículas que no interactúan está en contacto con un reservorio térmico a temperatura $T$. Cada partícula puede ocupar solo dos niveles de energía: el estado fundamental $\varepsilon_0=0$, no degenerado, o el estado excitado $\varepsilon_1=\varepsilon>0$, que es triplemente degenerado. En estas condiciones, y con $\beta^{-1}=\kB T$, la energía media por partícula del sistema es:

# pistas
1. Las partículas no interactúan: resuelve una sola.
2. En la función de partición se suma sobre estados, no sobre niveles. ¿Cuántos estados tienen energía $\varepsilon$?
3. La energía media es $\sum_i\varepsilon_i\,e^{-\beta\varepsilon_i}/z$, con la suma sobre todos los estados.

# errores

1. Una partícula tiene como máximo una energía $\varepsilon$. La degeneración da más estados con esa energía, no más energía.
2. Falta la degeneración en la función de partición. A temperatura alta daría $\frac32\varepsilon$, más que la energía máxima de una partícula.
3. Falta la degeneración en el numerador. Los tres estados excitados aportan energía, no solo uno.
4. Supone que todas las partículas están excitadas. Incluso a temperatura muy alta solo lo están tres de cada cuatro.

# solución
Las partículas no interactúan, así que cada una sigue la distribución de Boltzmann por separado. La energía media por partícula es la de una sola.

**Estados.** El peso de un estado de energía $E$ es $e^{-\beta E}$. Una partícula tiene 4 estados:

- uno de energía 0, que pesa $e^0=1$;
- tres de energía $\varepsilon$, que pesan $e^{-\beta\varepsilon}$ cada uno.

**Función de partición.** Es la suma de los pesos de todos los estados, no de los niveles:

$$z=1+3e^{-\beta\varepsilon}$$

**Probabilidades.** La de estar en el nivel fundamental es $p_0=1/z$. La de estar en alguno de los tres estados excitados es $p_1=3e^{-\beta\varepsilon}/z$.

**Energía media.** Es la suma de cada energía por su probabilidad:

$$\mean{\varepsilon}=0\cdot p_0+\varepsilon\cdot p_1=\frac{3\varepsilon e^{-\beta\varepsilon}}{1+3e^{-\beta\varepsilon}}$$

**Comprobación.** Si $T\to0$, la energía media tiende a $0$: todas las partículas están abajo. Si $T\to\infty$, tiende a $3\varepsilon/4$: los 4 estados son igual de probables y 3 tienen energía $\varepsilon$.

**Error común.** La degeneración va en el numerador y también en $z$. Si falta en $z$, a temperatura alta la energía media sale $3\varepsilon/2$, más que la energía máxima de una partícula.
