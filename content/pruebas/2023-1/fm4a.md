---
title: Incertidumbre en la energía de un estado excitado
topics: [atomos]
paper: true
---
# pt
O tempo de vida de um estado excitado de um átomo é $3{,}29\times10^{-3}\un{s}$. Qual a incerteza mínima na energia desse estado?

- [x] $1{,}00\times10^{-13}\un{eV}$
- [ ] $4{,}00\times10^{-14}\un{eV}$
- [ ] $6{,}28\times10^{-12}\un{eV}$
- [ ] $3{,}14\times10^{-15}\un{eV}$
- [ ] $5{,}00\times10^{-11}\un{eV}$

# es
El tiempo de vida de un estado excitado de un átomo es $3{,}29\times10^{-3}\un{s}$. ¿Cuál es la incertidumbre mínima en la energía de ese estado?

# pistas
1. Un estado que dura poco no tiene una energía perfectamente definida. ¿Qué relación une $\Delta E$ con el tiempo?
2. Usa $\Delta E\,\Delta t\ge\hbar/2$, con $\Delta t$ igual al tiempo de vida.
3. Conviene tener $\hbar$ en las unidades de las opciones: $\hbar\approx6{,}58\times10^{-16}\un{eV\,s}$.

# errores

1. Es menor que el mínimo. Con ese valor, $\Delta E\,\Delta t$ sería $0{,}2\hbar$, y no puede bajar de $0{,}5\hbar$.
2. Tiene las cifras de usar $h$ en lugar de $\hbar$, que multiplica por $2\pi$. Aun así, con $h$ saldría $6{,}28\times10^{-13}\un{eV}$, diez veces menos.
3. Es unas 30 veces menor que el mínimo que permite el principio de incertidumbre.
4. Cumple la desigualdad, pero no es el mínimo: es 500 veces mayor que $\hbar/2\Delta t$.

# solución
La relación de incertidumbre entre energía y tiempo es

$$\Delta E\,\Delta t\ge\frac\hbar2$$

Aquí $\Delta t$ es el tiempo que el sistema tarda en cambiar de forma apreciable. Para un estado excitado, ese tiempo es su tiempo de vida, $\Delta t=3{,}29\times10^{-3}\un{s}$.

**El mínimo.** La incertidumbre es la menor posible cuando la relación se cumple como igualdad. Usamos $\hbar=6{,}58\times10^{-16}\un{eV\,s}$ para tener el resultado en eV:

$$\Delta E=\frac{\hbar}{2\,\Delta t}=\frac{6{,}58\times10^{-16}\un{eV\,s}}{2\,(3{,}29\times10^{-3}\un{s})}$$

$$\Delta E=1{,}00\times10^{-13}\un{eV}$$

**Comprobación.** En joules, con $\hbar=1{,}055\times10^{-34}\un{J\,s}$ y $2\,\Delta t=6{,}58\times10^{-3}\un{s}$, sale $\Delta E\approx1{,}60\times10^{-32}\un{J}$. Al dividir entre $1{,}60\times10^{-19}$ sale $1{,}00\times10^{-13}\un{eV}$.

**Error común.** Usar $h$ en lugar de $\hbar$ multiplica el resultado por $2\pi$, y olvidar el $1/2$ lo duplica.
