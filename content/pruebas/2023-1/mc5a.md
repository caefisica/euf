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

# solución
**El punto más alto.** El peso y la normal apuntan hacia el centro: $mg+N=mv_B^2/R$. La pista solo puede empujar, así que $N\ge0$. En el caso límite $N=0$ y

$$v_B^2=gR$$

**La energía.** No hay fricción. La energía del resorte se convierte en energía cinética y potencial en B:

$$\frac12k\,\Delta x^2=mg(2R)+\frac12mv_B^2=2mgR+\frac12mgR=\frac52mgR$$

Entonces

$$\Delta x=\sqrt{5\,\frac{mRg}{k}}$$

**Comprobación.** $mg/k$ es una longitud, y por $R$ da una longitud al cuadrado. Un resorte más duro necesita menos compresión.

**Error común.** Exigir solo que el carrito llegue arriba con velocidad cero da $\Delta x^2=4mRg/k$. Con esa energía se despega de la pista antes de llegar.
