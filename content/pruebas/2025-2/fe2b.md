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

# errores

1. Multiplica los exponentes, $2\cdot5=10$. Al multiplicar potencias de 10 los exponentes se suman: $10^2\cdot10^5=10^7$.
2. Toma 10 como el número de microestados, pero son $10^7$. Además, $10^{-3}$ sale de restar los exponentes.
3. La entropía es correcta, pero $10^{-3}$ sale de restar los exponentes. El sistema combinado tiene $10^7$ microestados, y cada uno tiene probabilidad $10^{-7}$.
4. Multiplica los exponentes para la entropía y los resta para la probabilidad. En los dos casos hay que sumarlos.

# solución
Se cuentan los microestados del sistema combinado. De ese número salen la entropía y la probabilidad.

**Conteo.** Un microestado de $A+B$ dice en qué microestado está A y en cuál está B. No hay interacción, así que el estado de A no limita al de B: cada uno de los $\Omega_A$ se combina con cualquiera de los $\Omega_B$. Los números se multiplican, y los exponentes se suman:

$$\Omega_{A+B}=\Omega_A\,\Omega_B=10^2\cdot10^5=10^7$$

**Entropía.** Con microestados igual de probables, la entropía es la de Boltzmann, $S=\kB\ln\Omega$. El exponente baja como factor:

$$S_{A+B}=\kB\ln10^7=7\kB\ln10$$

**Probabilidad.** Las probabilidades de los $\Omega_{A+B}$ microestados son iguales y suman 1:

$$\Omega_{A+B}\,p_j=1$$

$$p_j=\frac1{\Omega_{A+B}}=10^{-7}$$

**Comprobación.** La entropía es aditiva: $S_A+S_B=2\kB\ln10+5\kB\ln10=7\kB\ln10$.

**Error común.** $10\kB\ln10$ sale de multiplicar los exponentes. Al multiplicar potencias de 10, los exponentes se suman.
