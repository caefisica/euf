---
title: Espines sin interacción y una transición de fase
topics: [ensembles]
paper: true
---
# pt
Um estudante observa uma transição de fase em um material magnético através de uma divergência na capacidade térmica em uma temperatura crítica $T_c>0$. Ele propõe um modelo de $N$ átomos não interagentes de spin 1/2 em equilíbrio a uma temperatura $T$. Na presença de um campo magnético $h$, cada átomo possui dois estados com energias $-\mu h$ e $\mu h$, onde $\mu$ é o momento magnético do átomo.

Este modelo prevê que a capacidade térmica $C$ é dada por

- [x] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{sech}^2\left(\dfrac{\mu h}{\kB T}\right)$, o que não explica a transição de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{sech}^2\left(\dfrac{\mu h}{\kB T}\right)$, o que explica a transição de fase.
- [ ] $C=\dfrac32N\kB$, o que não explica a transição de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{csch}^2\left(\dfrac{T_c}{T_c-T}\right)$, o que explica a transição de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{csch}^2\left(\dfrac{T_c}{T_c-T}\right)$, o que não explica a transição de fase.

# es
Un estudiante observa una transición de fase en un material magnético por una divergencia de la capacidad térmica a una temperatura crítica $T_c>0$. Propone un modelo de $N$ átomos de espín 1/2 que no interactúan, en equilibrio a una temperatura $T$. En presencia de un campo magnético $h$, cada átomo tiene dos estados con energías $-\mu h$ y $\mu h$, donde $\mu$ es el momento magnético del átomo.

Este modelo predice que la capacidad térmica $C$ es

- [x] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{sech}^2\left(\dfrac{\mu h}{\kB T}\right)$, lo que no explica la transición de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{sech}^2\left(\dfrac{\mu h}{\kB T}\right)$, lo que explica la transición de fase.
- [ ] $C=\dfrac32N\kB$, lo que no explica la transición de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{csch}^2\left(\dfrac{T_c}{T_c-T}\right)$, lo que explica la transición de fase.
- [ ] $C=\dfrac{N\mu^2h^2}{\kB T^2}\operatorname{csch}^2\left(\dfrac{T_c}{T_c-T}\right)$, lo que no explica la transición de fase.

# pistas
1. Los átomos no interactúan. Halla la energía media de uno con la función de partición de dos niveles y multiplica por $N$.
2. La capacidad térmica es $C=\dfrac{\partial E}{\partial T}$. La derivada de $\tanh u$ es $\operatorname{sech}^2u$.
3. ¿Hay alguna temperatura $T>0$ donde el resultado diverge? ¿Podría aparecer $T_c$ en un modelo donde nadie la puso?

# errores

1. La fórmula es correcta, pero no diverge a ninguna temperatura. Tiene un máximo redondeado, que no es una transición de fase.
2. Es la de un gas ideal monoatómico, que viene de la energía cinética. Aquí cada átomo tiene solo dos niveles.
3. El modelo no tiene interacciones, así que no puede aparecer ninguna $T_c$. Además, esta expresión se anula en $T_c$ en lugar de divergir.
4. La conclusión es correcta, pero la fórmula no. En el modelo solo hay $\mu h$ y $\kB T$, y ninguna $T_c$.

# solución
**Un átomo.** Tiene dos estados, con energías $-\mu h$ y $+\mu h$. Con $\beta=\dfrac1{\kB T}$, su función de partición es

$$Z_1=\ee^{\beta\mu h}+\ee^{-\beta\mu h}=2\cosh(\beta\mu h)$$

**La energía.** Los átomos no interactúan, y la energía media total es $N$ veces la de uno. La derivada de $\ln\cosh u$ es $\tanh u$:

$$E=-N\frac{\partial\ln Z_1}{\partial\beta}=-N\mu h\tanh(\beta\mu h)$$

**La capacidad térmica.** Es $C=\dfrac{\partial E}{\partial T}$. Se deriva con la regla de la cadena. La derivada de $\tanh u$ es $\operatorname{sech}^2u$, y la del argumento es

$$\frac{\partial}{\partial T}\left(\frac{\mu h}{\kB T}\right)=-\frac{\mu h}{\kB T^2}$$

Los dos signos menos se cancelan:

$$C=\frac{N\mu^2h^2}{\kB T^2}\operatorname{sech}^2\left(\frac{\mu h}{\kB T}\right)$$

**La transición.** Para todo $T>0$ esta función es finita y suave, porque $\operatorname{sech}$ nunca pasa de 1. No diverge en ninguna temperatura, y el modelo no explica la transición. Para eso hacen falta interacciones entre los átomos.

**Comprobación.** Cuando $T\to0$, $\operatorname{sech}^2$ cae de forma exponencial, más rápido de lo que crece $1/T^2$, y $C\to0$. Cuando $T\to\infty$, $\operatorname{sech}\to1$ y $C$ cae como $1/T^2$. Entre los dos extremos hay un máximo finito, la anomalía de Schottky.

**Error común.** Tomar ese máximo por una transición de fase. Es un pico redondeado, no una divergencia, y aparece en cualquier sistema de dos niveles.
