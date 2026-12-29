---
title: Dos partículas en cuatro estados, con bosones
topics: [identicas]
paper: true
---
# pt
Um conjunto de quatro estados de partícula única, com energias $\varepsilon_1=-t$ (não degenerado), $\varepsilon_2=0$ (duplamente degenerado) e $\varepsilon_3=t$ (não degenerado), como ilustrado na figura, serão preenchidos por duas partículas não interagentes. Considerando que todos os autoestados admissíveis de duas partículas são igualmente prováveis, quais são as probabilidades de medir a energia total do sistema e encontrar $-t$ se as partículas são distinguíveis e se elas são bósons idênticos, respectivamente? Ignore o número quântico de spin.

![Eixo vertical de energia com um nível em menos t, dois níveis em zero e um nível em t](mq3b-niveles.svg)

- [x] $1/4$ e $1/5$
- [ ] $1/4$ e $1/3$
- [ ] $1/3$ e $1/3$
- [ ] $1/5$ e $2/3$
- [ ] $2/3$ e $1/3$

# es
Dos partículas que no interactúan van a ocupar un conjunto de cuatro estados de una partícula, con energías $\varepsilon_1=-t$ (no degenerado), $\varepsilon_2=0$ (doblemente degenerado) y $\varepsilon_3=t$ (no degenerado), como muestra la figura. Considera que todos los autoestados admisibles de dos partículas son igualmente probables. ¿Cuáles son las probabilidades de medir la energía total del sistema y encontrar $-t$ si las partículas son distinguibles y si son bosones idénticos, respectivamente? Ignora el número cuántico de espín.

![Eje vertical de energía con un nivel en menos t, dos niveles en cero y un nivel en t](mq3b-niveles.svg)

- [x] $1/4$ y $1/5$
- [ ] $1/4$ y $1/3$
- [ ] $1/3$ y $1/3$
- [ ] $1/5$ y $2/3$
- [ ] $2/3$ y $1/3$

# pistas
1. Para sumar $-t$, una partícula va en $\varepsilon_1$ y la otra en uno de los dos estados de energía $0$.
2. Dos bosones idénticos sí pueden ocupar el mismo estado, e intercambiarlos no da un estado nuevo.
3. Cuenta primero todos los estados de dos partículas y después los que tienen energía $-t$.

# errores

1. $\frac13$ es el resultado para fermiones: deja fuera los 4 estados con las dos partículas juntas. Con bosones hay 10 estados, no 6.
2. $\frac13$ es el resultado para fermiones, y aquí aparece en los dos casos. Tanto las partículas distinguibles como los bosones pueden compartir estado.
3. $\frac15$ es el resultado para bosones, y aquí está en el lugar de las distinguibles. Con bosones los casos favorables son 2 de 10, no $\frac23$.
4. Con partículas distinguibles hay 4 casos favorables de 16, no de 6. Y $\frac13$ es el resultado para fermiones, no para bosones.

# solución
La energía total es $-t$ cuando una partícula está en $\varepsilon_1$ y la otra en uno de los dos estados de energía cero.

**Distinguibles.** Hay $4\times4=16$ estados. Los favorables son $2\times2=4$: dos estados de energía cero, y dos formas de elegir qué partícula va en $\varepsilon_1$.

$$P=\frac{4}{16}=\frac14$$

**Bosones.** No importa cuál es cuál, y pueden compartir estado. Hay $\binom42=6$ parejas de estados distintos y 4 estados dobles: 10 en total. Solo 2 suman $-t$.

$$P=\frac{2}{10}=\frac15$$

**Comprobación.** Las energías posibles son $-2t$ (1 estado), $-t$ (2), $0$ (4), $t$ (2) y $2t$ (1). Suman $1+2+4+2+1=10$, y la distribución es simétrica, como los niveles.

**Error común.** $1/3$ es el resultado para fermiones: deja fuera los 4 estados con las dos partículas juntas.
