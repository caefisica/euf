---
title: Energía media de dos bosones en dos niveles
topics: [gases-cuanticos, ensembles]
paper: false
---
# pt
Considere um sistema formado por 2 **bósons** idênticos de spin zero e não interagentes, cada um dos quais pode ocupar dois níveis de energia: o estado fundamental, de energia 0, e o estado excitado, de energia $\epsilon$. O sistema está em contato com um reservatório térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. A energia média $U$ desse sistema é então dada por:

- [x] $U=\dfrac{\epsilon(\ee^{-\beta\epsilon}+2\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$
- [ ] $U=\dfrac{2\epsilon\ee^{-\beta\epsilon}}{1+\ee^{-\beta\epsilon}}$
- [ ] $U=\dfrac{\epsilon(\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$
- [ ] $U=\kB T$
- [ ] $U=\dfrac{\epsilon(\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon})}{(1+\ee^{-\beta\epsilon})^2}$

# es
Considera un sistema formado por 2 **bosones** idénticos de espín cero que no interactúan. Cada uno puede ocupar dos niveles de energía: el estado fundamental, de energía 0, y el estado excitado, de energía $\epsilon$. El sistema está en contacto con un reservorio térmico de temperatura $T$ $\left[\beta=(\kB T)^{-1}\right]$. La energía media $U$ de este sistema es:

# pistas
1. Haz la lista de los estados del **par**, no de cada partícula. Los bosones pueden compartir un nivel.
2. Como son idénticas, intercambiar las dos partículas no da un estado nuevo.
3. $U=\dfrac1Z\displaystyle\sum_sE_s\,\ee^{-\beta E_s}$, con la suma sobre los estados del par.

# errores

1. Trata los bosones como distinguibles y cuenta dos veces el estado con una partícula en cada nivel.
2. Da energía $\epsilon$ al estado con los dos bosones excitados. Su energía es $2\epsilon$.
3. Es la energía media clásica de dos grados de libertad continuos. Aquí la energía no puede pasar de $2\epsilon$, y $\kB T$ crece sin límite.
4. Da energía $\epsilon$ al estado con los dos bosones excitados y, además, divide entre la función de partición de partículas distinguibles.

# solución
Las partículas son idénticas, así que no se puede decir cuál está en cada nivel. Un estado del par queda definido solo por cuántas partículas hay en cada uno.

**Estados.** Los bosones pueden compartir nivel sin límite. Con dos partículas en dos niveles hay tres casos:

- las dos en el nivel 0: $E=0$;
- una en cada nivel: $E=\epsilon$, un solo estado porque son idénticas;
- las dos en el nivel $\epsilon$: $E=2\epsilon$.

**Función de partición.** El reservorio fija la temperatura, y cada estado pesa $\ee^{-\beta E}$:

$$Z=1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}$$

**Energía media.** La probabilidad de cada estado $s$ es $\ee^{-\beta E_s}/Z$, y la energía media es la suma de cada energía por su probabilidad:

$$U=\frac1Z\sum_sE_s\,\ee^{-\beta E_s}$$

$$U=\frac{0\cdot1+\epsilon\,\ee^{-\beta\epsilon}+2\epsilon\,\ee^{-2\beta\epsilon}}{Z}$$

Con $\epsilon$ como factor común,

$$U=\frac{\epsilon(\ee^{-\beta\epsilon}+2\ee^{-2\beta\epsilon})}{1+\ee^{-\beta\epsilon}+\ee^{-2\beta\epsilon}}$$

**Comprobación.** Si $T\to0$, $U\to0$. Si $T\to\infty$, los tres estados son igual de probables y $U\to(0+\epsilon+2\epsilon)/3=\epsilon$.

**Error común.** Tratar los bosones como distinguibles. El estado con una partícula en cada nivel se contaría dos veces y saldría $U=2\epsilon\ee^{-\beta\epsilon}/(1+\ee^{-\beta\epsilon})$.
