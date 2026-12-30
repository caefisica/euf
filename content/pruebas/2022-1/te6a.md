---
title: Energía de una aleación de átomos A y B
topics: [ensembles]
paper: true
---
# pt
Uma liga binária é composta por $N_A$ átomos do tipo A e $N_B$ átomos do tipo B. Cada átomo do tipo A pode estar localizado no estado fundamental (de energia nula) ou em um estado excitado de energia $\epsilon>0$, enquanto cada átomo do tipo B pode estar no estado fundamental (de energia nula) ou em um estado excitado de energia $2\epsilon>0$. Sabendo que esse sistema está em contato com um reservatório térmico a uma temperatura $T$, assinale a alternativa que contém a expressão correta para a energia interna do sistema, expressa em termos de $\beta=(\kB T)^{-1}$.

- [x] $\dfrac{N_A\epsilon}{e^{\beta\epsilon}+1}+\dfrac{2N_B\epsilon}{e^{2\beta\epsilon}+1}$
- [ ] $\dfrac{N_A\epsilon}{e^{\beta\epsilon}+1}+\dfrac{N_B\epsilon}{e^{2\beta\epsilon}+1}$
- [ ] $\dfrac{N_A\epsilon}{e^{\beta\epsilon}+1}+\dfrac{2N_B\epsilon}{2e^{2\beta\epsilon}+1}$
- [ ] $\dfrac{N_A\epsilon}{e^{\beta\epsilon}-1}+\dfrac{2N_B\epsilon}{e^{2\beta\epsilon}-1}$
- [ ] $\dfrac{N_A\epsilon}{e^{\beta\epsilon}-1}+\dfrac{N_B\epsilon}{e^{2\beta\epsilon}-1}$

# es
Una aleación binaria está compuesta por $N_A$ átomos del tipo A y $N_B$ átomos del tipo B. Cada átomo del tipo A puede estar en el estado fundamental (de energía nula) o en un estado excitado de energía $\epsilon>0$, mientras que cada átomo del tipo B puede estar en el estado fundamental (de energía nula) o en un estado excitado de energía $2\epsilon>0$. El sistema está en contacto con un reservorio térmico a temperatura $T$. Marca la alternativa que contiene la expresión correcta para la energía interna del sistema, expresada en términos de $\beta=(\kB T)^{-1}$.

# pistas
1. Los átomos son independientes: la energía total es la suma de las energías medias.
2. Cada átomo tiene solo dos estados. Escribe la probabilidad de que un átomo A esté excitado, con los factores de Boltzmann $1$ y $e^{-\beta\epsilon}$.
3. Para un átomo B, cambia $\epsilon$ por $2\epsilon$ en todos los lugares donde aparece.

# errores

1. Usa bien $2\epsilon$ en la exponencial de los átomos B, pero no en el numerador. Cada átomo B excitado aporta $2\epsilon$.
2. Sobra el 2 que multiplica la exponencial. A temperatura muy alta cada átomo B debe estar excitado la mitad de las veces, y así lo estaría un tercio.
3. El signo $-1$ corresponde a un oscilador, que tiene infinitos niveles. Con solo dos niveles el signo es $+1$.
4. Tiene dos errores: el signo $-1$ corresponde a un oscilador, no a dos niveles, y cada átomo B excitado aporta $2\epsilon$, no $\epsilon$.

# solución
Los átomos no interactúan, así que la energía interna es la suma de las energías medias de cada uno. Basta resolver un átomo con dos niveles, $0$ y $E$, y después usar $E=\epsilon$ para los A y $E=2\epsilon$ para los B.

**Un átomo de dos niveles.** Su función de partición tiene dos términos:

$$z=e^{0}+e^{-\beta E}=1+e^{-\beta E}$$

La energía media es cada energía por su probabilidad. El nivel $0$ no aporta:

$$u=0\cdot\frac1z+E\cdot\frac{e^{-\beta E}}{z}=\frac{E\,e^{-\beta E}}{1+e^{-\beta E}}$$

Se multiplica arriba y abajo por $e^{\beta E}$:

$$u=\frac{E}{e^{\beta E}+1}$$

**Todos los átomos.** Cada átomo A aporta $\epsilon/(e^{\beta\epsilon}+1)$ y cada átomo B aporta $2\epsilon/(e^{2\beta\epsilon}+1)$. Hay $N_A$ y $N_B$ de ellos:

$$U=\frac{N_A\epsilon}{e^{\beta\epsilon}+1}+\frac{2N_B\epsilon}{e^{2\beta\epsilon}+1}$$

**Comprobación.** Con $T\to0$, $U\to0$: todos en el estado fundamental. Con $T\to\infty$, cada nivel tiene probabilidad $1/2$ y $U\to\epsilon(N_A+2N_B)/2$.

**Error común.** El signo $-1$ en el denominador corresponde a un oscilador, que tiene infinitos niveles. Aquí cada átomo tiene solo dos, y la energía no puede pasar de $\epsilon(N_A+2N_B)$.
