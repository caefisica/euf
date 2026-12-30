---
title: Espira en un campo que crece con x y con t
topics: [induccion]
paper: true
---
# pt
Uma espira retangular de fio com resistência $R$, localizada no plano $(x,y)$, possui seus vértices localizados nas posições $(0,0)$, $(0,L)$, $(2L,0)$ e $(2L,L)$. Nesta região existe um campo magnético não uniforme dado por $\mathbf B(x,t)=3Ktx\,\hat n$, onde $K$ é uma constante e $\hat n=(\hat x\times\hat y)$. Qual é o módulo da força eletromotriz $\mathcal E$ induzida na espira num certo instante $t$?

- [x] $\mathcal E=6KL^3$
- [ ] $\mathcal E=2KL^3$
- [ ] $\mathcal E=6KtL^2$
- [ ] $\mathcal E=2KtL^2$
- [ ] $\mathcal E=3KtL^2$

# es
Una espira rectangular de alambre con resistencia $R$, ubicada en el plano $(x,y)$, tiene sus vértices en las posiciones $(0,0)$, $(0,L)$, $(2L,0)$ y $(2L,L)$. En esta región hay un campo magnético no uniforme dado por $\mathbf B(x,t)=3Ktx\,\hat n$, donde $K$ es una constante y $\hat n=(\hat x\times\hat y)$. ¿Cuál es el módulo de la fuerza electromotriz $\mathcal E$ inducida en la espira en cierto instante $t$?

# pistas
1. La espira está quieta. Lo que cambia es el campo, y con él el flujo que la atraviesa.
2. El campo depende de $x$: no basta multiplicarlo por el área. Divide la espira en franjas de ancho $\dd x$ y altura $L$.
3. La ley de Faraday da $|\mathcal E|=\left|\dfrac{\dd\Phi}{\dd t}\right|$.

# errores

1. Pierde el $3$ del campo, $B=3Ktx$. El flujo es $3KtL\cdot2L^2$.
2. No deriva respecto del tiempo. Además, el flujo lleva $L^3$: dos longitudes del área y una de $x$ en el campo.
3. Pierde el $3$ del campo y deja el tiempo. El flujo crece en proporción a $t$, así que su derivada es constante.
4. Deja el tiempo, y la derivada del flujo es constante. Además, el flujo lleva $L^3$, no $L^2$.

# solución
La ley de Faraday dice que la fuerza electromotriz inducida es, en módulo, la rapidez con que cambia el flujo magnético $\Phi$ a través de la espira. La espira está quieta, pero el campo crece con el tiempo, y el flujo con él.

**Flujo.** La espira ocupa $0\le x\le2L$ y $0\le y\le L$. El campo es perpendicular a ella, así que en cada trozo de área el flujo es $B\,\dd A$. Como $B$ depende de $x$, se divide la espira en franjas de ancho $\dd x$ y altura $L$. En cada una $B$ es uniforme y $\dd A=L\,\dd x$:

$$\Phi=\int_0^{2L}(3Ktx)\,L\,\dd x=3KtL\int_0^{2L}x\,\dd x$$

La integral vale $\dfrac{(2L)^2}{2}=2L^2$, y

$$\Phi=3KtL\cdot2L^2=6KtL^3$$

**Fuerza electromotriz.** El flujo es proporcional a $t$, y su derivada es el factor que lo acompaña:

$$|\mathcal E|=\left|\frac{\dd\Phi}{\dd t}\right|=6KL^3$$

La resistencia $R$ no influye en la fuerza electromotriz. Solo haría falta para hallar la corriente.

**Comprobación.** El campo crece linealmente con $x$, así que su promedio es el valor en el centro de la espira, $x=L$. El flujo es ese valor por el área: $3KtL\cdot2L^2=6KtL^3$.

**Error común.** Dejar el tiempo en la respuesta. El flujo crece en proporción a $t$, así que su derivada es constante.
