---
title: Un carrito lanzado hacia un lazo
topics: [newton]
paper: true
---
# pt
Um brinquedo é composto de uma mola de constante elástica $k$, um carrinho de massa $m$ e uma pista que inclui um laço circular de raio $R$. Ao comprimir a mola de $\Delta x$, a partir de seu ponto de relaxação, coloca-se o carrinho na sua extremidade livre, como mostrado na figura. Ao liberarmos a mola, o carrinho é empurrado e ganha velocidade, seguindo em direção ao loop da pista. Supondo que não há atrito entre o carrinho e a superfície da pista, e que $g$ é o módulo da aceleração da gravidade, determine a compressão mínima da mola para que o carrinho possa realizar uma volta completa no laço.

![Uma pista horizontal com um laço circular de raio R à esquerda. À direita, um carrinho de massa m está encostado em uma mola de constante k, presa a uma parede e comprimida de Δx. Outras duas posições do carrinho, dentro do laço: embaixo, movendo-se para a esquerda, e no ponto mais alto B, movendo-se para a direita com velocidade vB.](mc5a-lazo.svg)

- [x] $\Delta x=\sqrt{5\dfrac{mRg}{k}}$
- [ ] $\Delta x=\sqrt{\dfrac{mRg}{k}}$
- [ ] $\Delta x=\sqrt{2\dfrac{mRg}{k}}$
- [ ] $\Delta x=\sqrt{\dfrac52\dfrac{mRg}{k}}$
- [ ] $\Delta x=\sqrt{\dfrac12\dfrac{mRg}{k}}$

# es
Un juguete consta de un resorte de constante elástica $k$, un carrito de masa $m$ y una pista que incluye un lazo circular de radio $R$. Se comprime el resorte una distancia $\Delta x$ desde su posición relajada y se coloca el carrito en su extremo libre, como muestra la figura. Al soltar el resorte, el carrito es empujado y gana velocidad, y sigue en dirección al lazo de la pista. Supón que no hay fricción entre el carrito y la superficie de la pista, y que $g$ es el módulo de la aceleración de la gravedad. Determina la compresión mínima del resorte para que el carrito pueda dar una vuelta completa en el lazo.

![Una pista horizontal con un lazo circular de radio R a la izquierda. A la derecha, un carrito de masa m está apoyado en un resorte de constante k, fijo a una pared y comprimido Δx. Otras dos posiciones del carrito, dentro del lazo: abajo, moviéndose hacia la izquierda, y en el punto más alto B, moviéndose hacia la derecha con velocidad vB.](mc5a-lazo.svg)

# pistas
1. No basta con llegar al punto más alto: ahí el carrito tiene que seguir en contacto con la pista.
2. En el caso límite la normal en B es cero, y el peso solo hace de fuerza centrípeta.
3. Conserva la energía entre el resorte comprimido y el punto B, a una altura $2R$.

# errores

1. Cuenta solo la energía cinética en el punto más alto, $\frac12mgR$. Falta la energía para subir $2R$.
2. La energía del resorte sería $mgR$. Con eso el carrito solo sube hasta la altura del centro del lazo.
3. Olvida el $\frac12$ de la energía del resorte e iguala $k\,\Delta x^2$ con $\frac52mgR$.
4. La energía del resorte sería $\frac14mgR$. Con eso el carrito solo sube $R/4$.

# solución
Primero se halla la velocidad mínima en el punto más alto, que es donde el carrito puede despegarse. Después, la energía dice cuánto hay que comprimir el resorte.

**El punto más alto.** En B, el peso $mg$ y la normal $N$ apuntan hacia abajo, hacia el centro del lazo. Juntos dan la fuerza centrípeta:

$$mg+N=\frac{mv_B^2}{R}$$

La pista solo puede empujar al carrito, no jalarlo, así que $N\ge0$. Entonces

$$\frac{mv_B^2}{R}\ge mg\quad\Rightarrow\quad v_B^2\ge gR$$

La compresión mínima corresponde al caso límite, $N=0$ y $v_B^2=gR$.

**La energía.** No hay fricción y la normal es perpendicular a la velocidad, así que la energía mecánica se conserva. Al inicio está toda en el resorte. B está a una altura $2R$ sobre la pista:

$$\frac12k\,\Delta x^2=mg(2R)+\frac12mv_B^2$$

Se reemplaza $v_B^2=gR$:

$$\frac12k\,\Delta x^2=2mgR+\frac12mgR=\frac52mgR$$

**Compresión.** Se multiplica por $2/k$ y se saca la raíz:

$$\Delta x^2=\frac{5mgR}{k}$$

$$\Delta x=\sqrt{5\,\frac{mRg}{k}}$$

**Comprobación.** $mg/k$ es una longitud, y por $R$ da una longitud al cuadrado. Un resorte más duro necesita menos compresión.

**Error común.** Exigir solo que el carrito llegue arriba con velocidad cero da $\Delta x^2=4mRg/k$. Con esa energía se despega de la pista antes de llegar.
