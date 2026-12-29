---
title: Razón de masas para dar una vuelta completa
topics: [newton, muchas-particulas]
paper: true
---
# pt
Um projétil de massa $m$, movendo-se na horizontal com velocidade de módulo $v_0$, colide com uma partícula de massa $M$ inicialmente em repouso, presa à extremidade de um fio ideal (inextensível e de massa desprezível) de comprimento $L$. A outra extremidade do fio está fixada a um suporte, como ilustrado na figura. Após a colisão, o projétil fica preso à partícula e ambos passam a se mover juntos. Determine a maior razão $M/m$ que ainda permite que o conjunto “partícula + projétil” consiga efetuar uma volta completa após a colisão, dada a velocidade $v_0$ do projétil. Considere $g$ como a aceleração da gravidade.

![Um projétil de massa m avança com velocidade v0 na direção de uma partícula de massa M, pendurada por um fio vertical de comprimento L. Uma linha tracejada circular mostra a volta que o conjunto deve completar.](proyectil-pendulo.svg)

- [x] $\dfrac Mm=\dfrac{v_0}{\sqrt{5Lg}}-1$
- [ ] $\dfrac Mm=\dfrac{v_0}{\sqrt{4Lg}}-1$
- [ ] $\dfrac Mm=\dfrac{v_0}{\sqrt{4Lg}}$
- [ ] $\dfrac Mm=\dfrac{v_0}{\sqrt{5Lg}}$
- [ ] $\dfrac Mm=\dfrac{v_0}{\sqrt{Lg}}$

# es
Un proyectil de masa $m$, que se mueve en horizontal con velocidad de módulo $v_0$, choca con una partícula de masa $M$ inicialmente en reposo, sujeta al extremo de un hilo ideal (inextensible y de masa despreciable) de longitud $L$. El otro extremo del hilo está fijo a un soporte, como muestra la figura. Después del choque, el proyectil queda pegado a la partícula y los dos se mueven juntos. Halla la mayor razón $M/m$ que todavía permite que el conjunto “partícula + proyectil” dé una vuelta completa después del choque, dada la velocidad $v_0$ del proyectil. Considera $g$ como la aceleración de la gravedad.

![Un proyectil de masa m avanza con velocidad v0 hacia una partícula de masa M, que cuelga de un hilo vertical de longitud L. Una línea punteada circular muestra la vuelta que el conjunto debe completar.](proyectil-pendulo.svg)

# pistas
1. Cuanto mayor es $M$, más lento sale el conjunto después del choque. Busca la velocidad mínima que necesita para dar la vuelta.
2. En el punto más alto el hilo debe seguir tenso. En el límite, el peso solo da la fuerza centrípeta.
3. En el choque se conserva el momento lineal: $\dfrac{v_0}v=\dfrac{m+M}m=1+\dfrac Mm$.

# errores
1. Pide velocidad cero en el punto más alto. Eso vale para una barra rígida: un hilo se afloja antes si arriba no se cumple $v^2\ge gL$.
2. Tiene dos errores: pide velocidad cero arriba, como con una barra rígida, y olvida que el proyectil sigue en el conjunto, que es lo que da el $-1$.
3. Olvida que el proyectil también forma parte del conjunto. La masa que gira es $m+M$, y de ahí sale el $-1$.
4. Usa abajo la velocidad mínima del punto más alto, $\sqrt{gL}$, y olvida que el proyectil sigue en el conjunto, que es lo que da el $-1$.

# solución
Se resuelve de atrás hacia adelante: la velocidad mínima arriba, la que hace falta abajo y la masa que el proyectil puede llevar con esa velocidad.

**Punto más alto.** Sean $v_{\mathrm s}$ la velocidad y $T$ la tensión en ese punto. El peso y la tensión apuntan hacia abajo, que es hacia el centro del círculo:

$$T+(m+M)g=\frac{(m+M)v_{\mathrm s}^2}L$$

Un hilo solo puede jalar, así que $T\ge0$. La menor velocidad corresponde a $T=0$:

$$(m+M)g=\frac{(m+M)v_{\mathrm s}^2}L\quad\Rightarrow\quad v_{\mathrm s}^2=gL$$

**Subida.** La tensión es perpendicular a la velocidad y no hace trabajo. Se conserva la energía. El conjunto sube $2L$ desde que sale con velocidad $v$:

$$\frac12(m+M)v^2=\frac12(m+M)v_{\mathrm s}^2+(m+M)g(2L)$$

Se multiplica por $2/(m+M)$:

$$v^2=v_{\mathrm s}^2+4gL=5gL$$

**Choque.** Es perfectamente inelástico, así que la energía no se conserva. Es muy corto, y en ese instante el hilo y el peso son verticales. No hay fuerza externa horizontal, y se conserva el momento lineal horizontal:

$$mv_0=(m+M)v$$

Se divide entre $mv$, y sale $1+\dfrac Mm=\dfrac{v_0}v$. La mayor razón corresponde a la menor velocidad permitida, $v=\sqrt{5gL}$:

$$\frac Mm=\frac{v_0}{\sqrt{5Lg}}-1$$

**Comprobación.** Si $v_0=\sqrt{5gL}$, la razón es cero: el proyectil sin partícula apenas daría la vuelta, y no puede llevar nada más.

**Error común.** Olvidar que el proyectil también forma parte del conjunto. Entonces se pierde el $-1$.
