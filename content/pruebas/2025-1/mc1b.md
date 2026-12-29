---
title: Soga levantada, en función de su masa
topics: [muchas-particulas, newton]
paper: false
---
# pt
Uma corda de massa $M$, inicialmente em repouso sobre uma superfície horizontal, é puxada para cima a partir do instante $t=0$ por uma força $F$ tal que a corda sobe com velocidade $v$ constante, como ilustra a figura. A corda é homogênea, de comprimento total $L$, e a aceleração da gravidade é $g$. Considere as afirmações abaixo, que se referem à situação em que um comprimento $l<L$ de corda já foi puxado. Despreze a altura do montante da corda ainda apoiado na superfície.

![Uma força F puxa para cima a ponta de uma corda enrolada no chão. Um trecho de comprimento l já subiu com velocidade v.](soga.svg)

I. O aumento de energia potencial gravitacional é $Mgl/2$.

II. A força resultante sobre a corda é constante e igual a $F_R=Mv^2/L$.

III. A força $F$ cresce linearmente com tempo e é igual a $F=Mlg/L=Mvgt/L$.

Assinale a alternativa correta:

- [x] Apenas a afirmação II é correta.
- [ ] Nenhuma das afirmações é correta.
- [ ] Apenas as afirmações I e II são corretas.
- [ ] Todas as afirmações são corretas.
- [ ] Apenas as afirmações I e III são corretas.

# es
Una soga de masa $M$, en reposo sobre una superficie horizontal, es jalada hacia arriba desde el instante $t=0$ por una fuerza $F$ tal que la soga sube con velocidad $v$ constante, como muestra la figura. La soga es homogénea, de longitud total $L$, y la aceleración de la gravedad es $g$. Considera las afirmaciones de abajo, que se refieren a la situación en que ya se levantó una longitud $l<L$ de soga. Desprecia la altura del montón de soga que sigue apoyado en la superficie.

![Una fuerza F jala hacia arriba la punta de una soga enrollada en el piso. Un tramo de longitud l ya subió con velocidad v.](soga.svg)

I. El aumento de energía potencial gravitatoria es $Mgl/2$.

II. La fuerza resultante sobre la soga es constante e igual a $F_R=Mv^2/L$.

III. La fuerza $F$ crece linealmente con el tiempo y es igual a $F=Mlg/L=Mvgt/L$.

Marca la alternativa correcta:

- [x] Solo la afirmación II es correcta.
- [ ] Ninguna de las afirmaciones es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Todas las afirmaciones son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Escribe la masa que ya se mueve cuando se levantó una longitud $l$: es una fracción $l/L$ de $M$.
2. La velocidad no cambia, pero la masa en movimiento sí. La fuerza resultante es $\dfrac{\dd p}{\dd t}$.
3. Para hallar $F$, suma a la fuerza resultante el peso de la parte levantada.

# errores

1. La II sí es correcta. En cada segundo, una masa $Mv/L$ pasa del reposo a la velocidad $v$, y eso exige una fuerza resultante $Mv^2/L$.
2. La I es falsa. La masa que subió es $Ml/L$, no $M$, y su centro está a una altura $l/2$: el aumento es $\frac{Mgl^2}{2L}$.
3. La I usa la masa de toda la soga, y a la III le falta el término $Mv^2/L$ que pone en movimiento la soga nueva.
4. Las dos son falsas, y además se contradicen con la II. Si $F$ fuera solo $Mlg/L$, equilibraría el peso y la fuerza resultante sería cero.

# solución
La soga es homogénea, y cada unidad de longitud tiene masa $M/L$. En el instante $t$ se levantó una longitud $l=vt$, porque la velocidad es constante. Solo esa parte se mueve, y su masa es

$$m(t)=\frac{M}{L}\,l=\frac{M}{L}\,vt$$

**I es falsa.** La parte levantada va de la altura $0$ a la altura $l$, así que su centro de masa subió $l/2$:

$$\Delta U=\frac{Ml}{L}\,g\,\frac{l}{2}=\frac{Mgl^2}{2L}$$

Es igual a $Mgl/2$ solo cuando $l=L$.

**II es verdadera.** La masa en movimiento cambia, así que no sirve $F_R=ma$. La segunda ley se usa en su forma general, $F_R=\dd p/\dd t$. El momento lineal de la soga es el de la parte levantada:

$$p=mv=\frac{M}{L}\,v^2t$$

$$F_R=\frac{\dd p}{\dd t}=\frac{Mv^2}{L}$$

No depende del tiempo.

**III es falsa.** Sobre la soga actúan $F$, el peso total y la normal del piso. La normal sostiene la parte apoyada, y la fuerza resultante es $F$ menos el peso de la parte levantada:

$$F-mg=\frac{Mv^2}{L}$$

Se despeja $F$ y se reemplaza $m=Mvt/L$:

$$F=\frac{Mvgt}{L}+\frac{Mv^2}{L}$$

La afirmación olvida el segundo término.
