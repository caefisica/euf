---
title: Altura máxima para no despegar en un tobogán de agua
topics: [newton]
paper: true
---
# pt
Um toboágua de um parque aquático é representado na figura. Uma pessoa parte do repouso no ponto A, situado a uma altura $H$ em relação ao solo. Nas proximidades do ponto B, o toboágua apresenta uma curva que é aproximadamente um arco de circunferência de raio $R$. O ponto B encontra-se a uma altura $h=R$ em relação ao solo, com $H>R$.

![Toboágua que parte do ponto A, a uma altura H, desce, sobe até o ponto B no alto de uma lombada e desce até o solo. Perto de B a lombada segue um semicírculo de raio R com o centro no solo.](mc7a-tobogan.svg)

Desprezando o atrito, determine o valor máximo da altura $H$ para que a pessoa passe pelo ponto B sem perder contato com a superfície do toboágua, evitando acidentes. Considere $g$ como a aceleração da gravidade e assuma que a pessoa é uma partícula puntiforme.

- [x] $H=\dfrac{3R}{2}$
- [ ] $H=R$
- [ ] $H=2R$
- [ ] $H=\dfrac{5R}{2}$
- [ ] $H=3R$

# es
La figura representa un tobogán de un parque acuático. Una persona parte del reposo en el punto A, a una altura $H$ respecto al suelo. Cerca del punto B, el tobogán tiene una curva que es aproximadamente un arco de circunferencia de radio $R$. El punto B está a una altura $h=R$ respecto al suelo, con $H>R$.

![Tobogán que parte del punto A, a una altura H, baja, sube hasta el punto B en lo alto de una loma y baja hasta el suelo. Cerca de B la loma sigue un semicírculo de radio R con el centro en el suelo.](mc7a-tobogan.svg)

Despreciando el rozamiento, determina el valor máximo de la altura $H$ para que la persona pase por el punto B sin perder contacto con la superficie del tobogán, evitando accidentes. Considera que $g$ es la aceleración de la gravedad y que la persona es una partícula puntual.

# pistas
1. ¿Qué fuerzas actúan en B y hacia dónde apunta la aceleración centrípeta?
2. Hay contacto mientras la normal sea positiva. En el límite, $N=0$.
3. La velocidad en B sale de la conservación de la energía, con una caída $H-R$.

# errores
1. Con $H=R$ la persona llega a B sin velocidad. Es la altura mínima para alcanzar B, no la máxima para no despegar.
2. Pierde el factor $\frac12$ de la energía cinética y usa $v^2=g(H-R)$. Con $H=2R$ sale $v^2=2gR$, el doble de lo permitido.
3. Es la altura mínima para completar un rizo vertical de radio $R$. Ahí la persona va por dentro y hace falta velocidad; aquí va por encima y la velocidad es lo que la despega.
4. Con $H=3R$, $v^2=4gR$: haría falta una fuerza hacia abajo de $4mg$, y el peso solo da $mg$.

# solución
En B la persona pasa por lo alto de una curva. Para seguirla necesita una aceleración centrípeta hacia abajo, que solo puede darle su peso, porque el tobogán empuja hacia arriba.

**Segunda ley de Newton en B.** Con el sentido positivo hacia abajo, hacia el centro de la curva:

$$mg-N=\frac{mv^2}{R}\quad\Rightarrow\quad N=mg-\frac{mv^2}{R}$$

Hay contacto mientras $N\ge0$, es decir,

$$v^2\le gR$$

**Energía entre A y B.** No hay rozamiento y la persona parte del reposo. La energía potencial que pierde al bajar de $H$ a $R$ pasa a ser cinética:

$$\tfrac12mv^2=mg(H-R)\quad\Rightarrow\quad v^2=2g(H-R)$$

**Altura máxima.** Reemplazamos en la condición de contacto y dividimos entre $2g$:

$$2g(H-R)\le gR\quad\Rightarrow\quad H-R\le\frac R2$$

El valor máximo es

$$H=\frac{3R}{2}$$

**Comprobación.** Con $H=3R/2$, $v^2=2g\cdot R/2=gR$ y la normal en B es justo cero. Si se parte de más arriba, la persona llega más rápido y despega.
