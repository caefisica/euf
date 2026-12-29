---
title: Dos niveles, el excitado triplemente degenerado, a alta temperatura
topics: [ensembles]
paper: false
---
# pt
Considere um sistema formado por partículas localizadas e não interagentes, cada uma das quais pode ocupar dois níveis de energia: o nível fundamental (com energia nula) e um nível excitado triplamente degenerado (com energia $\epsilon>0$). No limite de altas temperaturas ($k_BT\gg\epsilon$), a razão entre a probabilidade $p_\epsilon$ de observar o sistema com energia $\epsilon$ e a probabilidade $p_0$ de observá-lo com energia nula é

- [x] $p_\epsilon/p_0=3$
- [ ] $p_\epsilon/p_0=4$
- [ ] $p_\epsilon/p_0=1$
- [ ] $p_\epsilon/p_0=1/3$
- [ ] $p_\epsilon/p_0=1/4$

# es
Considera un sistema formado por partículas localizadas que no interactúan. Cada una puede ocupar dos niveles de energía: el nivel fundamental (con energía nula) y un nivel excitado triplemente degenerado (con energía $\epsilon>0$). En el límite de altas temperaturas ($k_BT\gg\epsilon$), la razón entre la probabilidad $p_\epsilon$ de observar el sistema con energía $\epsilon$ y la probabilidad $p_0$ de observarlo con energía nula es

# pistas
1. Cada **estado** pesa $\ee^{-E/k_BT}$. Un nivel degenerado reúne varios estados.
2. Escribe la razón $p_\epsilon/p_0$ con la degeneración delante de la exponencial.
3. ¿A qué tiende $\ee^{-\epsilon/k_BT}$ cuando $k_BT\gg\epsilon$?

# errores

1. Cuenta los cuatro estados del sistema. Con energía $\epsilon$ solo hay tres; el cuarto es el fundamental.
2. Iguala los dos niveles. A alta temperatura se igualan los estados, y el nivel excitado tiene tres.
3. Es la razón invertida, $p_0/p_\epsilon$.
4. Es la probabilidad $p_0$: un estado de los cuatro. La pregunta pide $p_\epsilon/p_0=\frac{3/4}{1/4}$.

# solución
**Distribución de Boltzmann.** Las partículas no interactúan, así que basta mirar una. A temperatura $T$, la probabilidad de cada **estado** de energía $E$ es

$$p_{\text{estado}}=\frac{\ee^{-E/k_BT}}{Z}$$

donde $Z$ es la función de partición, la suma de $\ee^{-E/k_BT}$ sobre todos los estados.

**De estados a niveles.** Un nivel con degeneración $g$ reúne $g$ estados de la misma energía. Su probabilidad es la suma de las de esos estados, $g\,\ee^{-E/k_BT}/Z$. El fundamental tiene $g=1$ y $E=0$. El excitado tiene $g=3$ y $E=\epsilon$:

$$p_0=\frac{1\cdot\ee^{0}}{Z}=\frac1Z,\qquad p_\epsilon=\frac{3\,\ee^{-\epsilon/k_BT}}{Z}$$

**Razón.** Al dividir, $Z$ se cancela:

$$\frac{p_\epsilon}{p_0}=3\,\ee^{-\epsilon/k_BT}$$

**Alta temperatura.** Si $k_BT\gg\epsilon$, el exponente $\epsilon/k_BT$ tiende a 0 y la exponencial tiende a $\ee^0=1$:

$$\frac{p_\epsilon}{p_0}\to3$$

**Comprobación.** A temperatura muy alta los 4 estados son igual de probables, con probabilidad $1/4$ cada uno. Entonces $p_\epsilon=3/4$ y $p_0=1/4$, y su razón es 3. A temperatura muy baja la razón tiende a 0, como debe ser.

**Error común.** Decir que a alta temperatura los dos **niveles** son igual de probables, lo que daría 1. Los que se igualan son los estados.

**Un detalle del enunciado.** Las probabilidades se refieren a una partícula, aunque el texto diga «el sistema».
