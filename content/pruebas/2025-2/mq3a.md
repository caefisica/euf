---
title: Dos partículas en cuatro estados, con fermiones
topics: [identicas]
paper: true
---
# pt
Um conjunto de quatro estados de partícula única, com energias $\varepsilon_1=-t$ (não degenerado), $\varepsilon_2=0$ (duplamente degenerado) e $\varepsilon_3=t$ (não degenerado), como ilustrado na figura, serão preenchidos por duas partículas não interagentes. Considerando que todos os autoestados admissíveis de duas partículas são igualmente prováveis, quais são as probabilidades de medir a energia total do sistema e encontrar $-t$ se as partículas são distinguíveis e se elas são férmions idênticos, respectivamente? Ignore o número quântico de spin.

![Eixo vertical de energia com um nível em menos t, dois níveis em zero e um nível em t](mq3a-niveles.svg)

- [x] $1/4$ e $1/3$
- [ ] $1/5$ e $1/4$
- [ ] $1/16$ e $1/6$
- [ ] $2/3$ e $1/4$
- [ ] $1/4$ e $1/6$

# es
Dos partículas que no interactúan van a ocupar un conjunto de cuatro estados de una partícula, con energías $\varepsilon_1=-t$ (no degenerado), $\varepsilon_2=0$ (doblemente degenerado) y $\varepsilon_3=t$ (no degenerado), como muestra la figura. Considera que todos los autoestados admisibles de dos partículas son igualmente probables. ¿Cuáles son las probabilidades de medir la energía total del sistema y encontrar $-t$ si las partículas son distinguibles y si son fermiones idénticos, respectivamente? Ignora el número cuántico de espín.

![Eje vertical de energía con un nivel en menos t, dos niveles en cero y un nivel en t](mq3a-niveles.svg)

- [x] $1/4$ y $1/3$
- [ ] $1/5$ y $1/4$
- [ ] $1/16$ y $1/6$
- [ ] $2/3$ y $1/4$
- [ ] $1/4$ y $1/6$

# pistas
1. Para sumar $-t$, una partícula va en $\varepsilon_1$ y la otra en uno de los dos estados de energía $0$.
2. Dos fermiones idénticos no pueden ocupar el mismo estado, e intercambiarlos no da un estado nuevo.
3. Cuenta primero todos los estados de dos partículas y después los que tienen energía $-t$.

# errores

1. Son los resultados de otros casos: $\frac15$ es el de bosones idénticos y $\frac14$ es el de partículas distinguibles.
2. Cuenta un solo caso favorable en los dos conteos. El nivel $\varepsilon_2$ tiene dos estados: hay 4 casos de 16 con partículas distinguibles y 2 de 6 con fermiones.
3. Con partículas distinguibles hay 4 casos favorables de 16, no de 6: las dos pueden estar en el mismo estado. Y con fermiones son 2 de 6.
4. La primera es correcta. Para fermiones cuenta $\varepsilon_2$ como un solo estado, pero son dos, y cada uno da una pareja distinta.

# solución
La energía total es $-t$ cuando una partícula está en $\varepsilon_1$ y la otra en uno de los dos estados de energía cero.

**Distinguibles.** Hay $4\times4=16$ estados. Los favorables son $2\times2=4$: dos estados de energía cero, y dos formas de elegir qué partícula va en $\varepsilon_1$.

$$P=\frac{4}{16}=\frac14$$

**Fermiones.** Cada estado admite una sola partícula, y no importa cuál es cuál. Hay $\binom42=6$ parejas de estados, y 2 de ellas suman $-t$.

$$P=\frac26=\frac13$$

**Comprobación.** Las seis parejas dan energías $-t,-t,0,0,t,t$: la pareja $\varepsilon_1,\varepsilon_3$ y la de los dos estados de energía cero suman $0$. La distribución es simétrica, como los niveles.

**Error común.** $1/6$ sale de contar $\varepsilon_2$ como un solo estado. Son dos, y cada uno da una pareja distinta.
