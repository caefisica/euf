---
title: Una barra sobre rieles, una bobina y fricción
topics: [induccion, circuitos]
paper: false
---
# pt
A figura abaixo ilustra um circuito que se encontra no plano horizontal onde uma barra perfeitamente condutora de massa $m$ está sobre trilhos perfeitamente condutores separados por uma distância $d$. Os coeficientes de atrito estático e dinâmico entre a barra e os trilhos são, respectivamente, $\mu_e$ e $\mu_c$. Perpendicularmente ao circuito, há um campo magnético uniforme de magnitude $B$. O circuito possui uma bateria perfeita de ddp constante $V$ e uma bobina de indutância $L$.

![Circuito visto de cima. À esquerda, uma bobina L em série com uma bateria V. Dois trilhos separados por d seguem para a direita, com uma chave aberta no de baixo. Uma barra de massa m une os trilhos. O campo B entra na página.](em7a-circuito.svg)

No instante de tempo $t=0$, a chave do circuito é fechada. A aceleração da gravidade é $g$ e assuma que o campo gerado pela corrente do circuito é desprezível em relação ao campo externo. Assinale a alternativa correta.

- [x] A barra se move somente após o instante de tempo $\mu_emgL/BVd$.
- [ ] A barra se move imediatamente após a chave do circuito ser fechada.
- [ ] A barra se move imediatamente somente se $B>\mu_emgL/Vd$. Caso contrário, nunca se move.
- [ ] A barra se move imediatamente somente se $B>\mu_cmgL/Vd$. Caso contrário, nunca se move.
- [ ] A barra se move somente após o instante de tempo $\mu_cmgL/BVd$.

# es
La figura muestra un circuito que está en el plano horizontal, donde una barra perfectamente conductora de masa $m$ descansa sobre rieles perfectamente conductores separados por una distancia $d$. Los coeficientes de fricción estática y cinética entre la barra y los rieles son, respectivamente, $\mu_e$ y $\mu_c$. Hay un campo magnético uniforme de magnitud $B$ perpendicular al circuito. El circuito tiene una batería ideal de voltaje constante $V$ y una bobina de inductancia $L$.

![Circuito visto desde arriba. A la izquierda, una bobina L en serie con una batería V. Dos rieles separados por d siguen hacia la derecha, con un interruptor abierto en el de abajo. Una barra de masa m une los rieles. El campo B entra en la página.](em7a-circuito.svg)

En el instante $t=0$ se cierra el interruptor. La aceleración de la gravedad es $g$. Supón que el campo generado por la corriente del circuito es despreciable frente al campo externo. Marca la alternativa correcta.

- [x] La barra se mueve solo después del instante $\mu_emgL/BVd$.
- [ ] La barra se mueve inmediatamente después de cerrar el interruptor.
- [ ] La barra se mueve inmediatamente solo si $B>\mu_emgL/Vd$. En caso contrario, nunca se mueve.
- [ ] La barra se mueve inmediatamente solo si $B>\mu_cmgL/Vd$. En caso contrario, nunca se mueve.
- [ ] La barra se mueve solo después del instante $\mu_cmgL/BVd$.

# pistas
1. La bobina no deja que la corriente salte. ¿Cuánto vale la corriente justo después de cerrar el interruptor?
2. Mientras la barra está quieta y no hay resistencia, todo el voltaje cae en la bobina: $V=L\,\dfrac{\dd i}{\dd t}$.
3. La barra se queda quieta mientras la fuerza magnética $Bid$ no supere la máxima fricción estática.

# errores

1. Olvida la bobina: la corriente empieza en cero y crece poco a poco. Al inicio la fuerza magnética no alcanza a vencer la fricción.
2. La corriente empieza en cero, así que la barra nunca parte de inmediato. Y como crece sin parar, la fuerza vence la fricción con cualquier $B$.
3. La corriente empieza en cero, así que la barra nunca parte de inmediato. Además, para arrancar cuenta $\mu_e$, no $\mu_c$.
4. Usa el coeficiente cinético. Mientras la barra está quieta, la fricción que hay que vencer es la estática, con $\mu_e$.

# solución
Sobre la barra actúan dos fuerzas horizontales: la magnética, que depende de la corriente $i$, y la fricción de los rieles. Hay que saber cómo crece la corriente y cuándo la fuerza magnética vence a la fricción estática.

**Corriente mientras la barra está quieta.** Una barra quieta no corta líneas de campo, así que no hay fuerza electromotriz de movimiento. Tampoco hay resistencia. Por la ley de mallas, todo el voltaje de la batería cae en la bobina:

$$V=L\,\frac{\dd i}{\dd t}\quad\Rightarrow\quad\frac{\dd i}{\dd t}=\frac VL$$

La corriente en una bobina no puede saltar, y por eso $i(0)=0$. Al integrar una derivada constante desde ese valor,

$$i(t)=\frac{V}{L}\,t$$

**Fuerza magnética.** La barra tiene un largo $d$ entre los rieles y es perpendicular a $\vec B$. La fuerza $i\,\vec d\times\vec B$ tiene módulo

$$F(t)=Bid=\frac{BVd}{L}\,t$$

**Cuándo empieza a moverse.** El plano es horizontal, de modo que la normal es $mg$ y la fricción estática puede llegar hasta $\mu_emg$. Mientras $F$ sea menor, la fricción la equilibra y la barra sigue quieta. El límite se alcanza en el instante $t_0$ en que

$$\frac{BVd}{L}\,t_0=\mu_emg\quad\Rightarrow\quad t_0=\frac{\mu_emgL}{BVd}$$

La barra se mueve solo después de $t_0$. Esto ocurre para cualquier $B$ distinto de cero, porque la corriente crece sin límite mientras la barra está quieta.

**Comprobación.** $BVd/L$ es una fuerza dividida entre un tiempo, así que $\mu_emg$ dividido entre ella es un tiempo. En cambio, $\mu_emgL/Vd$ no es un campo magnético: comparar $B$ con esa cantidad no tiene sentido.

**Error común.** Usar $\mu_c$. El coeficiente cinético solo cuenta cuando la barra ya se desliza.
