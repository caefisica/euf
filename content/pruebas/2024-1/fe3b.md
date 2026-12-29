---
title: Energía media de dos fermiones en tres niveles
topics: [gases-cuanticos, ensembles]
paper: false
---
# pt
Considere um sistema formado por **2 férmions** idênticos sem spin e não interagentes. Cada férmion pode ocupar três níveis de energia: o estado fundamental, de energia 0, um primeiro estado excitado, de energia $\epsilon$, e um segundo estado excitado, de energia $2\epsilon$. O sistema está em contato com um reservatório térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. A energia média $U$ desse sistema é então dada por:

- [x] $U=\dfrac{\epsilon(1+2\ee^{-\beta\epsilon}+3\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$
- [ ] $U=\dfrac{3\epsilon\ee^{-\beta\epsilon}}{1+\ee^{-\beta\epsilon}}$
- [ ] $U=\dfrac{\epsilon(\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$
- [ ] $U=\kB T$
- [ ] $U=\dfrac{\epsilon(1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon})}{(1+\ee^{-\beta\epsilon})^3}$

# es
Considera un sistema formado por **2 fermiones** idénticos sin espín que no interactúan. Cada fermión puede ocupar tres niveles de energía: el estado fundamental, de energía 0, un primer estado excitado, de energía $\epsilon$, y un segundo estado excitado, de energía $2\epsilon$. El sistema está en contacto con un reservorio térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. La energía media $U$ de este sistema es:

# pistas
1. Haz la lista de los estados del **par**, no de cada partícula. Dos fermiones no pueden compartir un estado.
2. Como son idénticas, intercambiar las dos partículas no da un estado nuevo.
3. $U=\dfrac1Z\displaystyle\sum_sE_s\,\ee^{-\beta E_s}$, con la suma sobre los estados del par.

# errores

1. Se anula cuando $T\to0$, como si los dos fermiones cupieran en el nivel de energía 0. Por el principio de Pauli, la energía mínima es $\epsilon$.
2. También se anula cuando $T\to0$. Cuenta estados de energía 0, $\epsilon$ y $\epsilon$, y los de dos fermiones tienen $\epsilon$, $2\epsilon$ y $3\epsilon$.
3. Se anula cuando $T\to0$ y crece sin límite con la temperatura. Aquí la energía está siempre entre $\epsilon$ y $3\epsilon$.
4. Cuando $T\to\infty$ da $\frac38\epsilon$, menos que la energía mínima del sistema, que es $\epsilon$.

# solución
Las partículas son idénticas, así que no se puede decir cuál está en cada nivel. Un estado del par queda definido solo por qué niveles están ocupados.

**Estados.** Los fermiones cumplen la exclusión de Pauli. Como no tienen espín, en cada nivel cabe uno solo, y los dos deben estar en niveles distintos. De tres niveles se eligen dos, $\binom32=3$ estados:

- niveles $0$ y $\epsilon$: $E=\epsilon$;
- niveles $0$ y $2\epsilon$: $E=2\epsilon$;
- niveles $\epsilon$ y $2\epsilon$: $E=3\epsilon$.

**Función de partición.** El reservorio fija la temperatura, y cada estado pesa $\ee^{-\beta E}$:

$$Z=\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}+\ee^{-3\beta\epsilon}$$

**Energía media.** La probabilidad de cada estado $s$ es $\ee^{-\beta E_s}/Z$, y la energía media es la suma de cada energía por su probabilidad:

$$U=\frac{\epsilon\ee^{-\beta\epsilon}+2\epsilon\ee^{-2\beta\epsilon}+3\epsilon\ee^{-3\beta\epsilon}}{Z}$$

**Simplificación.** El numerador es $\epsilon\ee^{-\beta\epsilon}(1+2\ee^{-\beta\epsilon}+3\ee^{-2\beta\epsilon})$, y $Z=\ee^{-\beta\epsilon}(1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon})$. El factor $\ee^{-\beta\epsilon}$ se cancela arriba y abajo:

$$U=\frac{\epsilon(1+2\ee^{-\beta\epsilon}+3\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$$

**Comprobación.** Si $T\to0$, $U\to\epsilon$: por la exclusión de Pauli, los dos fermiones no caben en el nivel 0. Si $T\to\infty$, $U\to(\epsilon+2\epsilon+3\epsilon)/3=2\epsilon$.

**Error común.** Elegir una expresión que se anula cuando $T\to0$. Para eso los dos fermiones tendrían que estar en el nivel fundamental.
