---
title: Blume-Capel con campo cristalino fuerte
topics: [ensembles]
paper: true
---
# pt
O modelo de Blume-Capel é uma extensão do modelo de Ising para spins $S=1$, permitindo o estudo de transições de fase mais complexas do que no modelo de Ising original. Na ausência de campo externo, para dois átomos, seu hamiltoniano é dado por

$$\mathcal H=-Js_1s_2+D(s_1^2+s_2^2),$$

onde $s_i=0,\pm1$, $J>0$ é o acoplamento ferromagnético e $D>0$ é o parâmetro de campo cristalino. Supondo $D>J/2$, o estado fundamental do sistema é:

- [x] $s_1=s_2=0$.
- [ ] $s_1=s_2=\pm1$.
- [ ] $s_1=-s_2$ e $s_2=\pm1$.
- [ ] $s_1=0$ e $s_2=\pm1$.
- [ ] $s_2=0$ e $s_1=\pm1$.

# es
El modelo de Blume-Capel es una extensión del modelo de Ising para espines $S=1$, y permite estudiar transiciones de fase más complejas que las del modelo de Ising original. Sin campo externo y para dos átomos, su hamiltoniano es

$$\mathcal H=-Js_1s_2+D(s_1^2+s_2^2),$$

donde $s_i=0,\pm1$, $J>0$ es el acoplamiento ferromagnético y $D>0$ es el parámetro de campo cristalino. Si $D>J/2$, el estado fundamental del sistema es:

- [x] $s_1=s_2=0$.
- [ ] $s_1=s_2=\pm1$.
- [ ] $s_1=-s_2$ y $s_2=\pm1$.
- [ ] $s_1=0$ y $s_2=\pm1$.
- [ ] $s_2=0$ y $s_1=\pm1$.

# pistas
1. Al estado fundamental le corresponde la energía más baja. Son pocas configuraciones: calcula la energía de cada tipo.
2. El término con $J$ favorece espines iguales y no nulos. El término con $D$ favorece espines nulos.
3. Compara la energía de los dos espines alineados con la de los dos espines nulos.

# solución
Hay pocos casos. La energía de cada uno es:

| Configuración | Energía |
|:-:|:-:|
| $s_1=s_2=\pm1$ | $2D-J$ |
| $s_1=-s_2=\pm1$ | $2D+J$ |
| $s_1=s_2=0$ | $0$ |
| uno $0$, otro $\pm1$ | $D$ |

Como $J$ y $D$ son positivos, $2D+J$ y $D$ son mayores que $0$. Solo compiten $2D-J$ y $0$.

Con $D>J/2$ se cumple $2D-J>0$. La energía más baja es $0$, la de $s_1=s_2=0$.

**Comprobación.** Con $D$ muy grande, cualquier espín no nulo cuesta mucha energía, y los dos quedan en cero.

**Error común.** Alinear los espines gana $J$, pero cuesta $2D$. Aquí $2D>J$ y no conviene.
