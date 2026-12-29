---
title: Dos partículas idénticas de espín 1
topics: [identicas, momento-angular]
paper: true
---
# pt
Sejam duas partículas idênticas, cada uma delas com número quântico de spin $s=1$ e momento angular orbital $l=0$. O estado angular total do sistema pode ser descrito na base de momento angular total $\ket{j,m_j}$, formada por autoestados simultâneos de $J^2$ e $J_z$. Quais valores de $j$ podem ocorrer ao descrever estados físicos permitidos para esse sistema?

*Observação:* considere que o operador de permutação $P_{12}$, que troca as duas partículas, atua sobre os estados segundo $P_{12}\ket{j,m_j}=(-1)^{2s-j}\ket{j,m_j}$ e que todos os demais números quânticos espaciais das duas partículas são idênticos.

- [x] $j=0$ ou $2$
- [ ] $j=0$, $1$ ou $2$
- [ ] $j=0$ ou $1$
- [ ] $j=2$
- [ ] $j=1$

# es
Considera dos partículas idénticas, cada una con número cuántico de espín $s=1$ y momento angular orbital $l=0$. El estado angular total del sistema se puede describir en la base de momento angular total $\ket{j,m_j}$, formada por autoestados simultáneos de $J^2$ y $J_z$. ¿Qué valores de $j$ pueden aparecer al describir los estados físicos permitidos de este sistema?

*Observación:* considera que el operador de permutación $P_{12}$, que intercambia las dos partículas, actúa sobre los estados según $P_{12}\ket{j,m_j}=(-1)^{2s-j}\ket{j,m_j}$ y que todos los demás números cuánticos espaciales de las dos partículas son idénticos.

- [x] $j=0$ o $2$
- [ ] $j=0$, $1$ o $2$
- [ ] $j=0$ o $1$
- [ ] $j=2$
- [ ] $j=1$

# pistas
1. ¿Las partículas de espín 1 son bosones o fermiones?
2. Al intercambiarlas, ¿el estado total debe conservar el signo o cambiarlo? La parte espacial es la misma para las dos.
3. Lista los valores de $j$ que salen de sumar los dos espines y calcula el signo $(-1)^{2s-j}$ de cada uno.

# errores
1. Son todos los $j$ que permite sumar $1+1$. Eso vale para partículas distinguibles: con dos bosones idénticos, $j=1$ es antisimétrico y no se permite.
2. Acepta $j=1$, que es antisimétrico y no sirve para bosones. También olvida $j=2$, que es simétrico.
3. Olvida $j=0$. También es simétrico, porque $(-1)^{2-0}=+1$.
4. Es justo el único que se prohíbe: $(-1)^{2-1}=-1$. Ese signo corresponde a fermiones, y con $s=1$ las partículas son bosones.

# solución
El espín es entero: son **bosones**, y el estado total es simétrico al intercambiarlos. La parte espacial ya es simétrica, así que la parte angular debe cumplir $P_{12}=+1$.

Al sumar dos espines 1 (con $l=0$) sale $j=0,1,2$. Con $2s=2$, el signo es $(-1)^{2-j}$:

| $j$ | $(-1)^{2-j}$ | ¿Permitido? |
|---|---|---|
| $0$ | $+1$ | sí |
| $1$ | $-1$ | no |
| $2$ | $+1$ | sí |

Quedan $j=0$ y $j=2$.

**Comprobación.** Contemos estados. Dos espines 1 tienen $3\times3=9$ estados, y los simétricos son $\frac{3\cdot4}2=6$. Con $j=0$ y $j=2$ hay $1+5=6$.

**Error común.** Aceptar todos los $j$ que permite la suma de momentos angulares. Eso vale para partículas distinguibles. Al ser idénticas, la simetría elimina $j=1$.
