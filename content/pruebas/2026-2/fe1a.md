---
title: Reparto de tres cuantos entre dos sólidos de Einstein
topics: [probabilidad, ensembles]
paper: true
---
# pt
Dois sólidos de Einstein, A e B, formam um sistema isolado. O sólido A possui $N_A=2$ osciladores, enquanto o sólido B possui $N_B=3$ osciladores. A energia total do sistema corresponde a

$$q=q_A+q_B=3$$

quanta de energia, que podem ser distribuídos entre os dois sólidos, onde $q_A$ e $q_B$ são, respectivamente, os números de quanta de energia dos sistemas A e B. Para um sólido de Einstein com $N$ osciladores e $q$ quanta de energia, o número de microestados é

$$\Omega(N,q)=\binom{q+N-1}{q}.$$

Admitindo que todos os microestados acessíveis do sistema composto sejam igualmente prováveis, qual é a probabilidade de que $q_A=1$?

- [x] $\dfrac{12}{35}$
- [ ] $\dfrac27$
- [ ] $\dfrac12$
- [ ] $\dfrac{9}{25}$
- [ ] $\dfrac{4}{35}$

# es
Dos sólidos de Einstein, A y B, forman un sistema aislado. El sólido A tiene $N_A=2$ osciladores y el sólido B tiene $N_B=3$ osciladores. La energía total del sistema corresponde a

$$q=q_A+q_B=3$$

cuantos de energía, que se pueden repartir entre los dos sólidos, donde $q_A$ y $q_B$ son, respectivamente, los números de cuantos de energía de los sistemas A y B. Para un sólido de Einstein con $N$ osciladores y $q$ cuantos de energía, el número de microestados es

$$\Omega(N,q)=\binom{q+N-1}{q}.$$

Si todos los microestados accesibles del sistema compuesto son igualmente probables, ¿cuál es la probabilidad de que $q_A=1$?

# pistas
1. La probabilidad es el número de microestados con $q_A=1$ entre el número total.
2. Si $q_A=1$, ¿cuánto vale $q_B$? Los microestados de A y B se multiplican.
3. Para el total puedes tratar los dos sólidos como uno solo, de 5 osciladores con 3 cuantos.

# errores
1. Es $\frac{10}{35}$, la probabilidad de $q_A=0$: los tres cuantos en B.
2. Ningún reparto llega a la mitad de los 35 microestados. El más probable, $q_A=1$, tiene 12.
3. El total de microestados es 35, no 25. Y el 9 es el número de microestados con $q_A=2$, no con $q_A=1$.
4. Es la probabilidad de $q_A=3$: los tres cuantos en A.

# solución
Todos los microestados son igualmente probables, así que basta contarlos. Para cada reparto, el número de microestados del conjunto es $\Omega(2,q_A)\,\Omega(3,q_B)$.

**Microestados con $q_A=1$.** Entonces $q_B=2$:

$$\Omega(2,1)=\binom21=2,\qquad\Omega(3,2)=\binom42=6$$

$$\Omega(q_A=1)=2\cdot6=12$$

**Total.** Los dos sólidos juntos son 5 osciladores que comparten 3 cuantos:

$$\Omega(5,3)=\binom73=\frac{7\cdot6\cdot5}{3\cdot2\cdot1}=35$$

**Probabilidad.**

$$P(q_A=1)=\frac{12}{35}$$

**Comprobación.** Los otros repartos dan $1\cdot10=10$ para $q_A=0$, $3\cdot3=9$ para $q_A=2$ y $4\cdot1=4$ para $q_A=3$. La suma es $10+12+9+4=35$.
