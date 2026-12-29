---
title: La constante del resorte que lanza un carrito
topics: [newton]
paper: true
---
# pt
Um brinquedo é composto de uma mola de constante elástica $k$, um carrinho de massa $m$ e uma pista que inclui um laço circular de raio $R$. Nota-se que a deformação mínima da mola para que o carrinho consiga dar uma volta completa no laço é $\Delta x$, como mostrado na figura. Supondo que não há atrito entre o carrinho e a superfície da pista, e que $g$ é o módulo da aceleração da gravidade, determine a constante elástica $k$ da mola.

![Uma pista horizontal com um laço circular de raio R à esquerda. À direita, um carrinho de massa m está encostado em uma mola de constante k, presa a uma parede e comprimida de Δx. Outras duas posições do carrinho, dentro do laço: embaixo, movendo-se para a esquerda, e no ponto mais alto B, movendo-se para a direita com velocidade vB.](mc5b-lazo.svg)

- [x] $k=5\dfrac{mRg}{\Delta x^2}$
- [ ] $k=\dfrac{mRg}{\Delta x^2}$
- [ ] $k=2\dfrac{mRg}{\Delta x^2}$
- [ ] $k=\dfrac52\dfrac{mRg}{\Delta x^2}$
- [ ] $k=\dfrac12\dfrac{mRg}{\Delta x^2}$

# es
Un juguete consta de un resorte de constante elástica $k$, un carrito de masa $m$ y una pista que incluye un lazo circular de radio $R$. Se observa que la deformación mínima del resorte para que el carrito logre dar una vuelta completa en el lazo es $\Delta x$, como muestra la figura. Supón que no hay fricción entre el carrito y la superficie de la pista, y que $g$ es el módulo de la aceleración de la gravedad. Determina la constante elástica $k$ del resorte.

![Una pista horizontal con un lazo circular de radio R a la izquierda. A la derecha, un carrito de masa m está apoyado en un resorte de constante k, fijo a una pared y comprimido Δx. Otras dos posiciones del carrito, dentro del lazo: abajo, moviéndose hacia la izquierda, y en el punto más alto B, moviéndose hacia la derecha con velocidad vB.](mc5b-lazo.svg)

# pistas
1. "Mínima" quiere decir que el carrito está a punto de despegarse en el punto más alto.
2. En B, con normal cero, la segunda ley de Newton da $v_B$ en función de $g$ y $R$.
3. La energía $\frac12k\,\Delta x^2$ paga dos cosas: subir hasta $2R$ y llegar con la velocidad $v_B$.

# errores

1. Cuenta solo la energía cinética en el punto más alto, $\frac12mgR$. Falta la energía para subir $2R$.
2. La energía del resorte sería $mgR$. Con eso el carrito solo sube hasta la altura del centro del lazo.
3. Olvida el $\frac12$ de la energía del resorte e iguala $k\,\Delta x^2$ con $\frac52mgR$.
4. La energía del resorte sería $\frac14mgR$. Con eso el carrito solo sube $R/4$.

# solución
Con la deformación mínima el carrito pasa por el punto más alto a punto de despegarse. Esa condición da su velocidad, y la energía la relaciona con $k$.

**El punto más alto.** En B, el peso $mg$ y la normal $N$ apuntan hacia abajo, hacia el centro del lazo. Juntos dan la fuerza centrípeta:

$$mg+N=\frac{mv_B^2}{R}$$

La pista solo puede empujar, así que $N\ge0$ y $v_B^2\ge gR$. En el caso mínimo $N=0$:

$$mg=\frac{mv_B^2}{R}\quad\Rightarrow\quad \frac12mv_B^2=\frac12mgR$$

**La energía.** No hay fricción y la normal es perpendicular a la velocidad, así que la energía mecánica se conserva. Al inicio está toda en el resorte, y B está a una altura $2R$:

$$\frac12k\,\Delta x^2=mg(2R)+\frac12mv_B^2$$

$$\frac12k\,\Delta x^2=2mgR+\frac12mgR=\frac52mgR$$

**Constante.** Se multiplica por $2/\Delta x^2$:

$$k=5\,\frac{mRg}{\Delta x^2}$$

**Comprobación.** $mRg$ es una energía, y energía entre longitud al cuadrado es $\mathrm{N/m}$, la unidad de $k$.

**Error común.** Si olvidas el factor $\frac12$ de la energía del resorte, obtienes $\frac52$ en lugar de $5$.
