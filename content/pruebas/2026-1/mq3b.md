---
title: Dos partículas idénticas de espín 1/2
topics: [identicas, momento-angular]
paper: true
---
# pt
Sejam duas partículas idênticas, cada uma delas com número quântico de spin $s=1/2$ e momento angular orbital $l=0$. O estado angular total do sistema pode ser descrito na base de momento angular total $\ket{j,m_j}$, formada por autoestados simultâneos de $J^2$ e $J_z$. Quais valores de $j$ e $m_j$ podem ocorrer ao descrever estados físicos permitidos para esse sistema?

*Observação:* considere que o operador de permutação $P_{12}$, que troca as duas partículas, atua sobre os estados segundo $P_{12}\ket{j,m_j}=(-1)^{2s-j}\ket{j,m_j}$ e que todos os demais números quânticos espaciais das duas partículas são idênticos.

- [x] $j=0$ com $m_j=0$
- [ ] $j=0$ com $m_j=0$ ou $j=1$ com $m_j=-1,0,1$
- [ ] $j=0$ com $m_j=0$ ou $j=1$ com $m_j=-1,1$
- [ ] $j=1$ com $m_j=-1,1$
- [ ] $j=1$ com $m_j=-1,0,1$

# es
Considera dos partículas idénticas, cada una con número cuántico de espín $s=1/2$ y momento angular orbital $l=0$. El estado angular total del sistema se puede describir en la base de momento angular total $\ket{j,m_j}$, formada por autoestados simultáneos de $J^2$ y $J_z$. ¿Qué valores de $j$ y $m_j$ pueden aparecer al describir los estados físicos permitidos de este sistema?

*Observación:* considera que el operador de permutación $P_{12}$, que intercambia las dos partículas, actúa sobre los estados según $P_{12}\ket{j,m_j}=(-1)^{2s-j}\ket{j,m_j}$ y que todos los demás números cuánticos espaciales de las dos partículas son idénticos.

- [x] $j=0$ con $m_j=0$
- [ ] $j=0$ con $m_j=0$ o $j=1$ con $m_j=-1,0,1$
- [ ] $j=0$ con $m_j=0$ o $j=1$ con $m_j=-1,1$
- [ ] $j=1$ con $m_j=-1,1$
- [ ] $j=1$ con $m_j=-1,0,1$

# pistas
1. ¿Las partículas de espín 1/2 son bosones o fermiones?
2. Al intercambiarlas, ¿el estado total debe conservar el signo o cambiarlo? La parte espacial es la misma para las dos.
3. Lista los valores de $j$ que salen de sumar los dos espines y calcula el signo $(-1)^{2s-j}$ de cada uno.

# errores
1. Son todos los estados que permite sumar $\frac12+\frac12$. Con dos fermiones idénticos y el resto igual, $j=1$ es simétrico y no se permite.
2. Acepta $j=1$ con los dos espines paralelos. Con el resto igual, las dos partículas estarían en el mismo estado, y Pauli lo prohíbe.
3. Con $m_j=\pm1$ los dos espines son paralelos y las partículas estarían en el mismo estado. Es lo que Pauli prohíbe.
4. Es el triplete, que es simétrico al intercambiar las partículas. Los fermiones necesitan un estado antisimétrico.

# solución
El espín es semientero: son **fermiones**, y el estado total es antisimétrico al intercambiarlos. La parte espacial es simétrica, así que la parte angular debe cumplir $P_{12}=-1$.

Al sumar dos espines $1/2$ (con $l=0$) sale $j=0,1$. Con $2s=1$, el signo es $(-1)^{1-j}$:

| $j$ | $(-1)^{1-j}$ | ¿Permitido? |
|---|---|---|
| $0$ | $-1$ | sí |
| $1$ | $+1$ | no |

Solo queda el singlete, $j=0$ con $m_j=0$.

**Comprobación.** El singlete es $\frac1{\sqrt2}\left(\ket{\mathord{\uparrow}\mathord{\downarrow}}-\ket{\mathord{\downarrow}\mathord{\uparrow}}\right)$, que cambia de signo al intercambiar las partículas. Es el principio de exclusión: con el mismo estado espacial, los espines deben ser opuestos, como los dos electrones del helio en su estado fundamental.

**Error común.** Aceptar también $j=1$ con $m_j=0$ porque tiene un espín arriba y otro abajo. Ese estado es $\frac1{\sqrt2}\left(\ket{\mathord{\uparrow}\mathord{\downarrow}}+\ket{\mathord{\downarrow}\mathord{\uparrow}}\right)$, que es simétrico.
