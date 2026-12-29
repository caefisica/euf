---
title: Dos osciladores y la energía de uno
topics: [formalismo, oscilador]
paper: false
---
# pt
Duas partículas não interagentes, de mesma massa $m$, estão sujeitas ao mesmo potencial harmônico unidimensional. Denotamos por

$$H_1=\frac{P_1^2}{2m}+\frac{m\omega^2X_1^2}{2}$$

e

$$H_2=\frac{P_2^2}{2m}+\frac{m\omega^2X_2^2}{2}$$

os hamiltonianos atuando nos espaços de estados das partículas 1 e 2, respectivamente. Em um determinado instante, prepara-se o sistema no estado

$$\ket{\psi_0}=\frac{1}{\sqrt3}(\ket{\Phi_{0,0}}+\ket{\Phi_{1,0}}+\ket{\Phi_{0,1}}),$$

expresso em termos dos autoestados $\ket{\Phi_{n_1,n_2}}$ comuns a $H_1$ e $H_2$. Determine (i) a probabilidade $\mathcal P_{12}$ de medir a energia total do sistema e encontrar $\hbar\omega$ e (ii) a probabilidade $\mathcal P_1$ de, preparando-se novamente o sistema em $\ket{\psi_0}$, medir a energia apenas da partícula 1 e encontrar $\hbar\omega/2$.

- [x] $\mathcal P_{12}=\dfrac13$ e $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac23$ e $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac23$ e $\mathcal P_1=\dfrac13$
- [ ] $\mathcal P_{12}=0$ e $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac13$ e $\mathcal P_1=\dfrac13$

# es
Dos partículas que no interactúan, de igual masa $m$, están sometidas al mismo potencial armónico unidimensional. Llamamos

$$H_1=\frac{P_1^2}{2m}+\frac{m\omega^2X_1^2}{2}$$

y

$$H_2=\frac{P_2^2}{2m}+\frac{m\omega^2X_2^2}{2}$$

a los hamiltonianos que actúan en los espacios de estados de las partículas 1 y 2, respectivamente. En cierto instante se prepara el sistema en el estado

$$\ket{\psi_0}=\frac{1}{\sqrt3}(\ket{\Phi_{0,0}}+\ket{\Phi_{1,0}}+\ket{\Phi_{0,1}}),$$

expresado en los autoestados $\ket{\Phi_{n_1,n_2}}$ comunes a $H_1$ y $H_2$. Determina (i) la probabilidad $\mathcal P_{12}$ de medir la energía total del sistema y encontrar $\hbar\omega$ y (ii) la probabilidad $\mathcal P_1$ de medir solo la energía de la partícula 1 y encontrar $\hbar\omega/2$, después de preparar otra vez el sistema en $\ket{\psi_0}$.

- [x] $\mathcal P_{12}=\dfrac13$ y $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac23$ y $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac23$ y $\mathcal P_1=\dfrac13$
- [ ] $\mathcal P_{12}=0$ y $\mathcal P_1=\dfrac23$
- [ ] $\mathcal P_{12}=\dfrac13$ y $\mathcal P_1=\dfrac13$

# pistas
1. El estado $\ket{\Phi_{n_1,n_2}}$ tiene energía total $(n_1+n_2+1)\hbar\omega$. La partícula $i$ sola tiene $(n_i+\tfrac12)\hbar\omega$.
2. La probabilidad de un resultado es la suma de $|c|^2$ sobre todos los estados que dan esa energía.
3. Para la partícula 1, fíjate solo en $n_1$. El otro número puede ser cualquiera.

# errores

1. $\mathcal P_1$ es correcta, pero $\frac23$ es la probabilidad de encontrar una energía total $2\hbar\omega$. La energía $\hbar\omega$ solo la tiene $\ket{\Phi_{0,0}}$.
2. Intercambia las dos probabilidades. Solo $\ket{\Phi_{0,0}}$ tiene energía total $\hbar\omega$, y la partícula 1 está en su nivel más bajo en dos de los tres términos.
3. Olvida que cada partícula tiene al menos $\hbar\omega/2$. En $\ket{\Phi_{0,0}}$ las dos suman $\hbar\omega$, así que esa energía sí puede salir.
4. Para $\mathcal P_1$ cuenta solo $\ket{\Phi_{0,0}}$. En $\ket{\Phi_{0,1}}$ la partícula 1 también tiene $\hbar\omega/2$, y no importa en qué estado está la otra.

# solución
Cada uno de los tres estados tiene probabilidad $1/3$. Sus energías son:

| Estado | Total | Partícula 1 | Partícula 2 |
|:-:|:-:|:-:|:-:|
| $\ket{\Phi_{0,0}}$ | $\hbar\omega$ | $\hbar\omega/2$ | $\hbar\omega/2$ |
| $\ket{\Phi_{1,0}}$ | $2\hbar\omega$ | $3\hbar\omega/2$ | $\hbar\omega/2$ |
| $\ket{\Phi_{0,1}}$ | $2\hbar\omega$ | $\hbar\omega/2$ | $3\hbar\omega/2$ |

**(i)** Solo $\ket{\Phi_{0,0}}$ tiene energía total $\hbar\omega$, así que $\mathcal P_{12}=1/3$.

**(ii)** La partícula 1 tiene $\hbar\omega/2$ en $\ket{\Phi_{0,0}}$ y en $\ket{\Phi_{0,1}}$:

$$\mathcal P_1=\frac13+\frac13=\frac23$$

**Comprobación.** El promedio de la energía total es $\tfrac13\hbar\omega+\tfrac23(2\hbar\omega)=\tfrac53\hbar\omega$. El de cada partícula es $\tfrac23\cdot\tfrac12\hbar\omega+\tfrac13\cdot\tfrac32\hbar\omega=\tfrac56\hbar\omega$. Las dos juntas suman $\tfrac53\hbar\omega$.

**Error común.** $\mathcal P_1=1/3$ sale de contar solo $\ket{\Phi_{0,0}}$. Al medir la partícula 1 no importa en qué estado está la otra.
