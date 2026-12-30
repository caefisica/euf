---
title: Energía de una aleación de átomos A y B a alta temperatura
topics: [ensembles]
paper: false
---
# pt
Cada átomo do tipo A pode estar localizado no estado fundamental (de energia nula) ou em um estado excitado de energia $\epsilon>0$, enquanto cada átomo do tipo B pode estar no estado fundamental (de energia nula) ou em um estado excitado de energia $2\epsilon>0$. Sabendo que esse sistema está em contato com um reservatório térmico a uma temperatura $T$, assinale a alternativa que contém a expressão correta para a energia interna do sistema, supondo o regime de altas temperaturas ($\beta\epsilon=\epsilon/\kB T\ll1$).

- [x] $\epsilon(N_A+2N_B)/2$
- [ ] $\epsilon(N_A+N_B)/2$
- [ ] $\epsilon\dfrac{N_A}{2}+\epsilon\dfrac{2N_B}{3}$
- [ ] $\epsilon(N_A+2N_B)$
- [ ] $\epsilon(N_A+N_B)$

# es
Cada átomo del tipo A puede estar en el estado fundamental (de energía nula) o en un estado excitado de energía $\epsilon>0$, mientras que cada átomo del tipo B puede estar en el estado fundamental (de energía nula) o en un estado excitado de energía $2\epsilon>0$. El sistema está en contacto con un reservorio térmico a temperatura $T$. Marca la alternativa que contiene la expresión correcta para la energía interna del sistema, en el régimen de altas temperaturas ($\beta\epsilon=\epsilon/\kB T\ll1$).

# pistas
1. Los átomos son independientes: la energía total es la suma de las energías medias.
2. Cada átomo tiene solo dos estados. Cuando $\kB T$ es mucho mayor que la separación de los niveles, ¿con qué probabilidad está en cada uno?

# errores

1. Toma $\epsilon$ como energía de excitación de los átomos B, y es $2\epsilon$.
2. Supone que solo un tercio de los átomos B está excitado. A temperatura muy alta los dos niveles se ocupan por igual, así que es la mitad.
3. Es la energía con todos los átomos excitados. A temperatura muy alta los dos niveles se ocupan por igual, así que solo se excita la mitad.
4. Tiene dos errores: supone que todos los átomos están excitados, cuando es la mitad, y toma $\epsilon$ en lugar de $2\epsilon$ para los átomos B.

# solución
Los átomos no interactúan, así que la energía interna es la suma de las energías medias de cada uno. Basta resolver un átomo con dos niveles, $0$ y $E$, y después usar $E=\epsilon$ para los A y $E=2\epsilon$ para los B.

**Un átomo de dos niveles.** Su función de partición tiene dos términos:

$$z=e^{0}+e^{-\beta E}=1+e^{-\beta E}$$

La energía media es cada energía por su probabilidad. El nivel $0$ no aporta:

$$u=0\cdot\frac1z+E\cdot\frac{e^{-\beta E}}{z}=\frac{E\,e^{-\beta E}}{1+e^{-\beta E}}$$

Se multiplica arriba y abajo por $e^{\beta E}$:

$$u=\frac{E}{e^{\beta E}+1}$$

**Altas temperaturas.** Con $\beta\epsilon\ll1$, tanto $\beta E=\beta\epsilon$ como $\beta E=2\beta\epsilon$ son pequeños. Entonces $e^{\beta E}\approx1$ y

$$u\approx\frac{E}{1+1}=\frac E2$$

Los dos niveles son igual de probables, y la mitad de los átomos está excitada.

- Átomos A: $E=\epsilon$, y cada uno aporta $\epsilon/2$.
- Átomos B: $E=2\epsilon$, y cada uno aporta $\epsilon$.

**Todos los átomos.** Con $N_A$ átomos A y $N_B$ átomos B,

$$U=\frac{N_A\epsilon}{2}+N_B\epsilon=\frac{\epsilon(N_A+2N_B)}{2}$$

**Comprobación.** Si todos los átomos fueran A, quedaría $N_A\epsilon/2$: la mitad excitados, cada uno con energía $\epsilon$.

**Error común.** $\epsilon(N_A+2N_B)$ es la energía con todos los átomos excitados. Por más alta que sea la temperatura, en equilibrio solo se excita la mitad.

**Un detalle del enunciado.** Falta decir que $N_A$ y $N_B$ son los números de átomos de cada tipo. La versión hermana de esta pregunta sí lo dice: es una aleación binaria con $N_A$ átomos A y $N_B$ átomos B.
