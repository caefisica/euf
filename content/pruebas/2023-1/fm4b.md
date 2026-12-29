---
title: Ancho en energía de un estado de vida larga
topics: [atomos]
paper: true
---
# pt
O tempo de vida de um estado excitado de um átomo é $13{,}2\times10^{-3}\un{s}$. Qual a incerteza mínima na energia desse estado?

- [x] $0{,}25\times10^{-13}\un{eV}$
- [ ] $2{,}00\times10^{-14}\un{eV}$
- [ ] $1{,}57\times10^{-12}\un{eV}$
- [ ] $0{,}79\times10^{-15}\un{eV}$
- [ ] $0{,}13\times10^{-11}\un{eV}$

# es
El tiempo de vida de un estado excitado de un átomo es $13{,}2\times10^{-3}\un{s}$. ¿Cuál es la incertidumbre mínima en la energía de ese estado?

# pistas
1. Cuanto más vive un estado, mejor definida está su energía. Usa la relación de incertidumbre entre energía y tiempo.
2. El mínimo es $\Delta E=\hbar/(2\,\Delta t)$, con $\hbar\approx6{,}58\times10^{-16}\un{eV\,s}$.
3. Las opciones usan potencias de diez distintas. Escribe todo con la misma antes de comparar.

# errores

1. Está cerca, pero es menor que el mínimo, que es $2{,}5\times10^{-14}\un{eV}$. Compara con la misma potencia de diez.
2. Tiene las cifras de usar $h$ en lugar de $\hbar$, que multiplica por $2\pi$. Aun así, con $h$ saldría $1{,}57\times10^{-13}\un{eV}$, diez veces menos.
3. Es unas 30 veces menor que el mínimo que permite el principio de incertidumbre.
4. Cumple la desigualdad, pero no es el mínimo: es unas 50 veces mayor que $\hbar/2\Delta t$.

# solución
La relación de incertidumbre entre energía y tiempo es

$$\Delta E\,\Delta t\ge\frac\hbar2$$

Aquí $\Delta t$ es el tiempo que el sistema tarda en cambiar de forma apreciable. Para un estado excitado, ese tiempo es su tiempo de vida, $\Delta t=13{,}2\times10^{-3}\un{s}$.

**El mínimo.** La incertidumbre es la menor posible cuando la relación se cumple como igualdad. Usamos $\hbar=6{,}58\times10^{-16}\un{eV\,s}$ para tener el resultado en eV:

$$\Delta E=\frac{\hbar}{2\,\Delta t}=\frac{6{,}58\times10^{-16}\un{eV\,s}}{2\,(13{,}2\times10^{-3}\un{s})}$$

$$\Delta E\approx2{,}5\times10^{-14}\un{eV}=0{,}25\times10^{-13}\un{eV}$$

**Comprobación.** Un estado que vive $3{,}3\times10^{-3}\un{s}$ tiene $\Delta E=1{,}0\times10^{-13}\un{eV}$. Este vive 4 veces más, y su incertidumbre es 4 veces menor.

**Error común.** $2{,}00\times10^{-14}$ está cerca, pero no es el resultado: $0{,}25\times10^{-13}$ equivale a $2{,}5\times10^{-14}$. Hay que comparar con la misma potencia de diez.
