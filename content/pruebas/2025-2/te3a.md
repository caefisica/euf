---
title: Dos gases que llegan al equilibrio térmico
topics: [procesos]
paper: true
---
# pt
Considere um sistema isolado, formado por duas partes 1 e 2 separadas por uma parede impermeável e fixa. As partes 1 e 2 têm temperaturas iniciais $T_1$ e $T_2$ diferentes e satisfazem as equações de estado

$$U_1=\frac{3R}{2}N_1T_1\quad\text{e}\quad U_2=\frac{5R}{2}N_2T_2,$$

onde $U_i$ e $N_i$ denotam, respectivamente, a energia interna e o número de mols do subsistema $i$ e $R$ é a constante dos gases ideais. Em um certo instante, a parede torna-se diatérmica, permitindo troca de calor entre os subsistemas. Sabendo que a energia total do sistema vale $2100\un{J}$, que $N_1=2\un{mol}$ e que $N_2=3\un{mol}$, qual é a energia de cada subsistema após atingido o equilíbrio térmico?

- [x] $U_1=600\un{J}$ e $U_2=1500\un{J}$
- [ ] $U_1=U_2=1100\un{J}$
- [ ] $U_1=1500\un{J}$ e $U_2=600\un{J}$
- [ ] $U_1=900\un{J}$ e $U_2=1200\un{J}$
- [ ] $U_1=U_2=600\un{J}$

# es
Considera un sistema aislado formado por dos partes, 1 y 2, separadas por una pared impermeable y fija. Las partes 1 y 2 tienen temperaturas iniciales $T_1$ y $T_2$ diferentes y cumplen las ecuaciones de estado

$$U_1=\frac{3R}{2}N_1T_1\quad\text{y}\quad U_2=\frac{5R}{2}N_2T_2,$$

donde $U_i$ y $N_i$ son la energía interna y el número de moles del subsistema $i$, y $R$ es la constante de los gases ideales. En cierto instante la pared se vuelve diatérmica y permite el intercambio de calor entre los subsistemas. Si la energía total del sistema es $2100\un{J}$, $N_1=2\un{mol}$ y $N_2=3\un{mol}$, ¿cuál es la energía de cada subsistema después de alcanzar el equilibrio térmico?

- [x] $U_1=600\un{J}$ y $U_2=1500\un{J}$
- [ ] $U_1=U_2=1100\un{J}$
- [ ] $U_1=1500\un{J}$ y $U_2=600\un{J}$
- [ ] $U_1=900\un{J}$ y $U_2=1200\un{J}$
- [ ] $U_1=U_2=600\un{J}$

# pistas
1. La pared deja pasar calor, pero el sistema está aislado. ¿Qué cantidad se conserva y qué cantidad se iguala?
2. En el equilibrio $T_1=T_2=T$. Divide una ecuación de estado entre la otra para hallar $U_1/U_2$.
3. Falta una condición: $U_1+U_2$ es la energía total.

# errores

1. Iguala las energías, pero en el equilibrio se igualan las temperaturas. Además, suman $2200\un{J}$ y no $2100\un{J}$.
2. Intercambia los subsistemas. El 2 tiene más moles y más energía por mol a la misma temperatura, así que le toca la mayor parte.
3. Suman $2100\un{J}$, pero las temperaturas no quedan iguales: $T_1=300/R$ y $T_2=160/R$.
4. Iguala las energías, pero en el equilibrio se igualan las temperaturas. Además, suman $1200\un{J}$ y no $2100\un{J}$.

# solución
Dos condiciones fijan el estado final: las temperaturas se igualan y la energía total se conserva.

**Temperatura común.** Las dos partes intercambian calor hasta que $T_1=T_2=T$. Las ecuaciones de estado valen también en el estado final. Con $N_1=2\un{mol}$ y $N_2=3\un{mol}$,

$$U_1=\frac{3R}{2}(2)T=3RT$$

$$U_2=\frac{5R}{2}(3)T=\frac{15}{2}RT$$

**Energía total.** El sistema está aislado y la pared es fija, así que no entra calor ni se hace trabajo. La suma sigue siendo $2100\un{J}$:

$$3RT+\frac{15}{2}RT=\frac{21}{2}RT=2100\un{J}$$

$$RT=\frac{2\cdot2100}{21}=200\un{J/mol}$$

**Energía de cada parte.** Se reemplaza $RT$. No hace falta el valor de $R$:

$$U_1=3\,(200)=600\un{J}$$

$$U_2=\frac{15}{2}\,(200)=1500\un{J}$$

**Comprobación.** $600+1500=2100$, y $T=200/8{,}31\approx24\un{K}$ es la misma en las dos partes.

**Error común.** En el equilibrio térmico se iguala la temperatura, no la energía. Las opciones con $U_1=U_2$ parten de esa confusión, y además no suman $2100\un{J}$.
