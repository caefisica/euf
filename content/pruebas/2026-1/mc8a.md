---
title: Proyectil que se incrusta y da una vuelta completa
topics: [newton, muchas-particulas]
paper: true
---
# pt
Um projétil de massa $m$, movendo-se na horizontal com velocidade de módulo $v_0$, colide com uma partícula de massa $M$ inicialmente em repouso, presa à extremidade de um fio ideal (inextensível e de massa desprezível) de comprimento $L$. A outra extremidade do fio está fixada a um suporte, como ilustrado na figura. Após a colisão, o projétil fica preso à partícula e ambos passam a se mover juntos. Determine a menor velocidade $v_0$ do projétil para que o conjunto “partícula + projétil” consiga efetuar uma volta completa após a colisão. Considere $g$ como a aceleração da gravidade.

![Um projétil de massa m avança com velocidade v0 na direção de uma partícula de massa M, pendurada por um fio vertical de comprimento L. Uma linha tracejada circular mostra a volta que o conjunto deve completar.](proyectil-pendulo.svg)

- [x] $v_0=\left(\dfrac{m+M}m\right)\sqrt{5Lg}$
- [ ] $v_0=\left(\dfrac{m+M}m\right)\sqrt{4Lg}$
- [ ] $v_0=\left(\dfrac{m+M}m\right)\sqrt{3Lg}$
- [ ] $v_0=\left(\dfrac{m+M}m\right)\sqrt{2Lg}$
- [ ] $v_0=\left(\dfrac{m+M}m\right)\sqrt{Lg}$

# es
Un proyectil de masa $m$, que se mueve en horizontal con velocidad de módulo $v_0$, choca con una partícula de masa $M$ inicialmente en reposo, sujeta al extremo de un hilo ideal (inextensible y de masa despreciable) de longitud $L$. El otro extremo del hilo está fijo a un soporte, como muestra la figura. Después del choque, el proyectil queda pegado a la partícula y los dos se mueven juntos. Halla la menor velocidad $v_0$ del proyectil para que el conjunto “partícula + proyectil” logre dar una vuelta completa después del choque. Considera $g$ como la aceleración de la gravedad.

![Un proyectil de masa m avanza con velocidad v0 hacia una partícula de masa M, que cuelga de un hilo vertical de longitud L. Una línea punteada circular muestra la vuelta que el conjunto debe completar.](proyectil-pendulo.svg)

# pistas
1. Separa el problema en dos etapas: el choque y la subida. En cada una se conserva una cantidad distinta.
2. El conjunto cuelga de un hilo, no de una barra. ¿Qué debe cumplir la tensión en el punto más alto?
3. En el punto más alto, la velocidad mínima cumple $v_{\mathrm s}^2=gL$. Usa la energía para volver al punto más bajo.

# errores
1. Pide velocidad cero en el punto más alto. Eso vale para una barra rígida: un hilo se afloja antes si arriba no se cumple $v^2\ge gL$.
2. Usa bien $v^2=gL$ arriba, pero toma $L$ como altura. Del punto más bajo al más alto hay $2L$.
3. Solo alcanza para subir hasta la altura del soporte, $L$, y detenerse ahí.
4. Es la velocidad mínima en el punto más alto. Abajo hace falta más, porque el conjunto todavía tiene que subir $2L$.

# solución
Se resuelve de atrás hacia adelante: la velocidad mínima arriba, la que hace falta abajo y la que debe traer el proyectil.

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

Se divide entre $m$ y se reemplaza $v=\sqrt{5gL}$:

$$v_0=\left(\frac{m+M}m\right)\sqrt{5Lg}$$

**Comprobación.** Si $M\to0$, queda $v_0=\sqrt{5gL}$, el resultado conocido para una partícula en un hilo.

**Error común.** Pedir velocidad cero arriba da $\sqrt{4Lg}$. Eso vale para una barra rígida. Un hilo se aflojaría antes de llegar.
