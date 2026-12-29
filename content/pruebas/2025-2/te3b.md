---
title: Reparto de la energía en el equilibrio térmico
topics: [procesos]
paper: true
flawed: true
---
# pt
Considere um sistema isolado, formado por duas partes 1 e 2 separadas por uma parede impermeável e fixa. As partes 1 e 2 têm temperaturas iniciais $T_1$ e $T_2$ diferentes e satisfazem as equações de estado

$$U_1=\frac{3R}{2}N_1T_1\quad\text{e}\quad U_2=\frac{5R}{2}N_2T_2,$$

onde $U_i$ e $N_i$ denotam, respectivamente, a energia interna e o número de mols do subsistema $i$ e $R$ é a constante dos gases ideais. Em um certo instante, a parede torna-se diatérmica, permitindo troca de calor entre os subsistemas. Sabendo que a energia total do sistema vale $1800\un{J}$, que $N_1=2\un{mol}$ e que $N_2=3\un{mol}$, qual é a energia de cada subsistema após atingido o equilíbrio térmico?

- [x] $U_1=400\un{J}$ e $U_2=1400\un{J}$
- [ ] $U_1=U_2=900\un{J}$
- [ ] $U_1=1400\un{J}$ e $U_2=400\un{J}$
- [ ] $U_1=600\un{J}$ e $U_2=1200\un{J}$
- [ ] $U_1=U_2=1000\un{J}$

# es
Considera un sistema aislado formado por dos partes, 1 y 2, separadas por una pared impermeable y fija. Las partes 1 y 2 tienen temperaturas iniciales $T_1$ y $T_2$ diferentes y cumplen las ecuaciones de estado

$$U_1=\frac{3R}{2}N_1T_1\quad\text{y}\quad U_2=\frac{5R}{2}N_2T_2,$$

donde $U_i$ y $N_i$ son la energía interna y el número de moles del subsistema $i$, y $R$ es la constante de los gases ideales. En cierto instante la pared se vuelve diatérmica y permite el intercambio de calor entre los subsistemas. Si la energía total del sistema es $1800\un{J}$, $N_1=2\un{mol}$ y $N_2=3\un{mol}$, ¿cuál es la energía de cada subsistema después de alcanzar el equilibrio térmico?

- [x] $U_1=400\un{J}$ y $U_2=1400\un{J}$
- [ ] $U_1=U_2=900\un{J}$
- [ ] $U_1=1400\un{J}$ y $U_2=400\un{J}$
- [ ] $U_1=600\un{J}$ y $U_2=1200\un{J}$
- [ ] $U_1=U_2=1000\un{J}$

# pistas
1. La pared deja pasar calor, pero el sistema está aislado. ¿Qué cantidad se conserva y qué cantidad se iguala?
2. En el equilibrio $T_1=T_2=T$. Divide una ecuación de estado entre la otra para hallar $U_1/U_2$.
3. Falta una condición: $U_1+U_2$ es la energía total.

# errores

1. Suman $1800\un{J}$, pero iguala las energías. En el equilibrio se igualan las temperaturas, y el subsistema 2 necesita más energía para llegar a la misma.
2. Intercambia los subsistemas. El 2 tiene más moles y más energía por mol a la misma temperatura, así que le toca la mayor parte.
3. Suman $1800\un{J}$, pero las temperaturas no quedan iguales, ni con el $5R/2$ impreso ni con el $7R/2$ que lleva a la respuesta oficial.
4. Iguala las energías, pero en el equilibrio se igualan las temperaturas. Además, suman $2000\un{J}$ y no $1800\un{J}$.

# solución
Dos condiciones fijan el estado final: las temperaturas se igualan y la energía total se conserva.

**Temperatura común.** Las dos partes intercambian calor hasta que $T_1=T_2=T$. Las ecuaciones de estado valen también en el estado final. Con las ecuaciones impresas,

$$U_1=\frac{3R}{2}(2)T=3RT$$

$$U_2=\frac{5R}{2}(3)T=\frac{15}{2}RT$$

**Energía total.** El sistema está aislado y la pared es fija, así que no entra calor ni se hace trabajo. La suma sigue siendo $1800\un{J}$:

$$3RT+\frac{15}{2}RT=\frac{21}{2}RT=1800\un{J}$$

$$RT=\frac{2\cdot1800}{21}\approx171{,}4\un{J/mol}$$

**Energía de cada parte.**

$$U_1=3RT\approx514\un{J}$$

$$U_2=\frac{15}2RT\approx1286\un{J}$$

**Un detalle del enunciado.** Ese resultado no está entre las opciones. La respuesta oficial es $400\un{J}$ y $1400\un{J}$, y no corresponde a los datos impresos. Sí corresponde a $U_2=\dfrac{7R}{2}N_2T_2$, así que lo más probable es una errata en esa ecuación. Con $7R/2$, la segunda parte tiene

$$U_2=\frac{7R}2(3)T=\frac{21}2RT$$

y la energía total da

$$3RT+\frac{21}{2}RT=\frac{27}{2}RT=1800\un{J}$$

$$RT=\frac{2\cdot1800}{27}=\frac{400}3\un{J/mol}$$

Entonces

$$U_1=3\cdot\frac{400}3=400\un{J}$$

$$U_2=\frac{21}2\cdot\frac{400}3=1400\un{J}$$

**Comprobación.** Con esa corrección, $RT=400/3\approx133\un{J/mol}$ en la parte 1, y en la parte 2 sale lo mismo: $1400/10{,}5\approx133$. Con el $5R/2$ impreso, las dos partes tendrían temperaturas distintas.

**Para recordar.** El método es el mismo: igualar temperaturas y conservar la energía total. En el equilibrio no se igualan las energías.
