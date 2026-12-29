---
title: Soga levantada con velocidad constante
topics: [muchas-particulas, newton]
paper: false
---
# pt
Uma corda inicialmente em repouso sobre uma superfície horizontal é puxada para cima a partir do instante $t=0$ por uma força $F(t)$ tal que a corda sobe com velocidade $v$ constante, como ilustra a figura. A corda é homogênea, de densidade linear de massa $\lambda$, de comprimento total $L$, e a aceleração da gravidade é $g$. Considere as afirmações abaixo, que se referem à situação em que um comprimento $l<L$ de corda já foi puxado. Despreze a altura do montante da corda ainda apoiado na superfície.

![Uma força F puxa para cima a ponta de uma corda enrolada no chão. Um trecho de comprimento l já subiu com velocidade v.](soga.svg)

I. O aumento de energia potencial gravitacional é $\lambda Lgl/2$.

II. A força resultante sobre a corda é constante e igual a $F_R=\lambda v^2$.

III. A força $F$ cresce linearmente com tempo e é igual a $F=\lambda lg=\lambda vgt$.

Assinale a alternativa correta:

- [x] Apenas a afirmação II é correta.
- [ ] Nenhuma das afirmações é correta.
- [ ] Apenas as afirmações I e II são corretas.
- [ ] Todas as afirmações são corretas.
- [ ] Apenas as afirmações I e III são corretas.

# es
Una soga en reposo sobre una superficie horizontal es jalada hacia arriba desde el instante $t=0$ por una fuerza $F(t)$ tal que la soga sube con velocidad $v$ constante, como muestra la figura. La soga es homogénea, con densidad lineal de masa $\lambda$ y longitud total $L$, y la aceleración de la gravedad es $g$. Considera las afirmaciones de abajo, que se refieren a la situación en que ya se levantó una longitud $l<L$ de soga. Desprecia la altura del montón de soga que sigue apoyado en la superficie.

![Una fuerza F jala hacia arriba la punta de una soga enrollada en el piso. Un tramo de longitud l ya subió con velocidad v.](soga.svg)

I. El aumento de energía potencial gravitatoria es $\lambda Lgl/2$.

II. La fuerza resultante sobre la soga es constante e igual a $F_R=\lambda v^2$.

III. La fuerza $F$ crece linealmente con el tiempo y es igual a $F=\lambda lg=\lambda vgt$.

Marca la alternativa correcta:

- [x] Solo la afirmación II es correcta.
- [ ] Ninguna de las afirmaciones es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Todas las afirmaciones son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. La velocidad es constante, pero la masa en movimiento no. Usa $F_R=\dfrac{\dd p}{\dd t}$ en lugar de $F_R=ma$.
2. En el instante $t$ se mueve una masa $\lambda l=\lambda vt$. Su centro de masa está a la altura $l/2$.
3. Las fuerzas externas son $F$ hacia arriba, el peso de toda la soga hacia abajo y la normal del piso, que sostiene la parte apoyada.

# errores

1. La II sí es correcta. En cada segundo, una masa $\lambda v$ pasa del reposo a la velocidad $v$, y eso exige una fuerza resultante $\lambda v^2$.
2. La I es falsa. La masa que subió es $\lambda l$, no $\lambda L$, y su centro está a una altura $l/2$: el aumento es $\lambda gl^2/2$.
3. La I usa la masa de toda la soga, y a la III le falta el término $\lambda v^2$ que pone en movimiento la soga nueva.
4. Las dos son falsas, y además se contradicen con la II. Si $F$ fuera solo $\lambda lg$, equilibraría el peso y la fuerza resultante sería cero.

# solución
En el instante $t$ se levantó una longitud $l=vt$, porque la velocidad es constante. Solo esa parte se mueve, y su masa es $\lambda l$.

**I es falsa.** La parte levantada va de la altura $0$ a la altura $l$, así que su centro de masa subió $l/2$:

$$\Delta U=(\lambda l)\,g\,\frac{l}{2}=\frac{\lambda g l^2}{2}$$

La afirmación pone $L$ donde va $l$.

**II es verdadera.** La masa en movimiento cambia, así que no sirve $F_R=ma$. La segunda ley se usa en su forma general, $F_R=\dd p/\dd t$. El momento lineal de la soga es el de la parte levantada:

$$p=(\lambda l)v=\lambda v^2t$$

$$F_R=\frac{\dd p}{\dd t}=\lambda v^2$$

No depende del tiempo.

**III es falsa.** Sobre la soga actúan $F$, el peso total y la normal del piso. La normal sostiene la parte apoyada, y la fuerza resultante es $F$ menos el peso de la parte levantada:

$$F-\lambda lg=\lambda v^2$$

Se despeja $F$ y se reemplaza $l=vt$:

$$F=\lambda vgt+\lambda v^2$$

$F$ crece linealmente con el tiempo, pero le falta el término $\lambda v^2$, que pone en movimiento la soga que recién despega.
