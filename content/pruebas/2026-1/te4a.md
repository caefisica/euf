---
title: Pared que se vuelve diatérmica y móvil, con n₁ = 2n₂
topics: [entropia, procesos]
paper: false
---
# pt
Considere um sistema isolado, formado por duas partes 1 e 2 separadas inicialmente por uma parede adiabática, impermeável e fixa. As equações de estado que descrevem ambas as partes são

$$U_i=\frac{3R}{2}n_iT_i\qquad\text{e}\qquad p_i=\frac{n_iRT_i}{V_i},$$

onde $R$ é uma constante e $U_i$, $n_i$, $p_i$ e $T_i$ denotam, respectivamente, a energia interna, o número de mols, a pressão e a temperatura do subsistema $i\in\{1,2\}$. A partir de um certo instante, a parede torna-se diatérmica e móvel, permitindo troca de calor e variação de volume entre os subsistemas até o sistema atingir o novo estado de equilíbrio. Sendo $n_1=2n_2$, assinale a alternativa que indica relações corretas envolvendo as novas temperaturas e os novos volumes dos subsistemas.

- [x] $T_1=T_2$ e $V_1=2V_2$
- [ ] $T_1=2T_2$ e $V_1=2V_2$
- [ ] $T_1=2T_2$ e $V_1=V_2$
- [ ] $T_1=3T_2$ e $V_2=2V_1$
- [ ] $T_1=T_2$ e $V_1=V_2$

# es
Considera un sistema aislado, formado por dos partes 1 y 2 separadas al inicio por una pared adiabática, impermeable y fija. Las ecuaciones de estado que describen ambas partes son

$$U_i=\frac{3R}{2}n_iT_i\qquad\text{y}\qquad p_i=\frac{n_iRT_i}{V_i},$$

donde $R$ es una constante y $U_i$, $n_i$, $p_i$ y $T_i$ son, respectivamente, la energía interna, el número de moles, la presión y la temperatura del subsistema $i\in\{1,2\}$. A partir de cierto instante, la pared se vuelve diatérmica y móvil, y permite intercambio de calor y variación de volumen entre los subsistemas hasta que el sistema alcanza el nuevo estado de equilibrio. Si $n_1=2n_2$, marca la alternativa que indica relaciones correctas entre las nuevas temperaturas y los nuevos volúmenes de los subsistemas.

- [x] $T_1=T_2$ y $V_1=2V_2$
- [ ] $T_1=2T_2$ y $V_1=2V_2$
- [ ] $T_1=2T_2$ y $V_1=V_2$
- [ ] $T_1=3T_2$ y $V_2=2V_1$
- [ ] $T_1=T_2$ y $V_1=V_2$

# pistas
1. Cada cosa que la pared deja pasar iguala una magnitud entre los dos lados. ¿Qué iguala el paso de calor? ¿Y el movimiento de la pared?
2. En el equilibrio final hay equilibrio térmico y mecánico. Escribe las dos condiciones y usa $p_i=n_iRT_i/V_i$.

# errores
1. Acierta en los volúmenes, pero no en las temperaturas. La pared deja pasar calor hasta que $T_1=T_2$.
2. Pone en las temperaturas la razón que va en los volúmenes. Con la pared diatérmica $T_1=T_2$, y con presiones iguales $V_1=2V_2$.
3. Las temperaturas se igualan, porque la pared es diatérmica. Además invierte los volúmenes: el lado con más moles ocupa más espacio.
4. Los volúmenes serían iguales solo con $n_1=n_2$. A igual $T$ y $p$, el volumen es proporcional al número de moles.

# solución
El sistema está aislado, así que en el equilibrio la entropía total $S=S_1+S_2$ es máxima. Cada intercambio que permite la pared da una condición.

**Cambio de la entropía.** En cada parte, con $n_i$ fijo,

$$\dd S_i=\frac1{T_i}\dd U_i+\frac{p_i}{T_i}\dd V_i$$

La energía y el volumen totales no cambian: $\dd U_2=-\dd U_1$ y $\dd V_2=-\dd V_1$. Entonces

$$\dd S=\left(\frac1{T_1}-\frac1{T_2}\right)\dd U_1+\left(\frac{p_1}{T_1}-\frac{p_2}{T_2}\right)\dd V_1$$

**Condiciones de equilibrio.** En el máximo, $\dd S=0$ para cualquier intercambio pequeño, así que cada paréntesis vale cero:

- La pared deja pasar calor, $\dd U_1$ es libre y $T_1=T_2$.
- La pared se mueve, $\dd V_1$ es libre y $p_1/T_1=p_2/T_2$. Con las temperaturas iguales, $p_1=p_2$.

**Volúmenes.** Con la ecuación de estado, la igualdad de presiones es

$$\frac{n_1RT_1}{V_1}=\frac{n_2RT_2}{V_2}$$

El factor $RT_1=RT_2$ se cancela. La pared es impermeable, así que $n_1=2n_2$ sigue valiendo:

$$\frac{V_1}{V_2}=\frac{n_1}{n_2}=2$$

$$V_1=2V_2$$

**Comprobación.** Con la misma temperatura y presión, cada mol ocupa el mismo volumen. El lado con el doble de moles ocupa el doble de volumen.

**Error común.** $V_1=V_2$ sería cierto solo con $n_1=n_2$. La pared es impermeable: los moles no se reparten, y el lado con más moles necesita más espacio.
