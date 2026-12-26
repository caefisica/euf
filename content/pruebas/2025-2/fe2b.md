---
title: Microestados de dos sistemas juntos
topics: [entropia, ensembles]
paper: true
---
# pt
Dois sistemas isolados, A e B, possuem respectivamente $\Omega_A=10^2$ e $\Omega_B=10^5$ microestados acessíveis. Eles são combinados para formar um sistema total $A+B$, sem interação entre eles. Supondo que todos os microestados continuem igualmente prováveis e acessíveis, a entropia total $S_{A+B}$ do sistema combinado e a probabilidade $p_j$ de ocorrência de cada microestado particular nesse sistema são, respectivamente:

- [x] $S_{A+B}=7\kB\ln10$ e $p_j=10^{-7}$.
- [ ] $S_{A+B}=10\kB\ln10$ e $p_j=10^{-7}$.
- [ ] $S_{A+B}=\kB\ln10$ e $p_j=10^{-3}$.
- [ ] $S_{A+B}=7\kB\ln10$ e $p_j=10^{-3}$.
- [ ] $S_{A+B}=10\kB\ln10$ e $p_j=10^{-3}$.

# es
Dos sistemas aislados, A y B, tienen $\Omega_A=10^2$ y $\Omega_B=10^5$ microestados accesibles, respectivamente. Se combinan para formar un sistema total $A+B$, sin interacción entre ellos. Supón que todos los microestados siguen siendo igualmente probables y accesibles. La entropía total $S_{A+B}$ del sistema combinado y la probabilidad $p_j$ de que ocurra cada microestado particular de ese sistema son, respectivamente:

- [x] $S_{A+B}=7\kB\ln10$ y $p_j=10^{-7}$.
- [ ] $S_{A+B}=10\kB\ln10$ y $p_j=10^{-7}$.
- [ ] $S_{A+B}=\kB\ln10$ y $p_j=10^{-3}$.
- [ ] $S_{A+B}=7\kB\ln10$ y $p_j=10^{-3}$.
- [ ] $S_{A+B}=10\kB\ln10$ y $p_j=10^{-3}$.

# pistas
1. Fija un microestado de A. ¿Con cuántos microestados de B se puede combinar?
2. La entropía de Boltzmann es $S=\kB\ln\Omega$.
3. Si hay $\Omega$ microestados igual de probables, ¿qué probabilidad tiene cada uno?

# solución
Cada microestado de A se combina con cualquiera de B. Los números de microestados se multiplican:

$$\Omega_{A+B}=\Omega_A\,\Omega_B=10^2\cdot10^5=10^7$$

La entropía es la de Boltzmann:

$$S_{A+B}=\kB\ln10^7=7\kB\ln10$$

Todos los microestados son igual de probables, así que

$$p_j=\frac1{\Omega_{A+B}}=10^{-7}$$

**Comprobación.** La entropía es aditiva: $S_A+S_B=2\kB\ln10+5\kB\ln10=7\kB\ln10$.

**Error común.** $10\kB\ln10$ sale de multiplicar los exponentes. Al multiplicar potencias de 10, los exponentes se suman.
