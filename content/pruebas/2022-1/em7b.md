---
title: Aceleración de una barra en un circuito con bobina
topics: [induccion, circuitos]
paper: false
---
# pt
A figura abaixo ilustra um circuito que se encontra no plano horizontal onde uma barra perfeitamente condutora de massa $m$ está sobre trilhos perfeitamente condutores separados por uma distância $d$. Os coeficientes de atrito estático e dinâmico entre a barra e os trilhos são, respectivamente, $\mu_e$ e $\mu_c$. Perpendicularmente ao circuito, há um campo magnético uniforme de magnitude $B$. O circuito possui uma bateria perfeita de ddp constante $V$ e uma bobina de indutância $L$.

![Circuito visto de cima. À esquerda, uma bobina L em série com uma bateria V. Dois trilhos separados por d seguem para a direita, com uma chave aberta no de baixo. Uma barra de massa m une os trilhos. O campo B entra na página.](em7a-circuito.svg)

No instante de tempo $t=0$, a chave do circuito é fechada. A aceleração da gravidade é $g$ e assuma que o campo gerado pela corrente do circuito é desprezível em relação ao campo externo. Assinale a alternativa correta sobre a aceleração da barra.

- [x] É nula até o instante de tempo $\mu_emgL/BVd$ e não nula após.
- [ ] É sempre nula se $B<\mu_emgL/Vd$.
- [ ] É sempre nula se $B<\mu_cmgL/Vd$.
- [ ] Em módulo, é igual a $BVd/mL$.
- [ ] Cresce linearmente com o tempo.

# es
La figura muestra un circuito que está en el plano horizontal, donde una barra perfectamente conductora de masa $m$ descansa sobre rieles perfectamente conductores separados por una distancia $d$. Los coeficientes de fricción estática y cinética entre la barra y los rieles son, respectivamente, $\mu_e$ y $\mu_c$. Hay un campo magnético uniforme de magnitud $B$ perpendicular al circuito. El circuito tiene una batería ideal de voltaje constante $V$ y una bobina de inductancia $L$.

![Circuito visto desde arriba. A la izquierda, una bobina L en serie con una batería V. Dos rieles separados por d siguen hacia la derecha, con un interruptor abierto en el de abajo. Una barra de masa m une los rieles. El campo B entra en la página.](em7a-circuito.svg)

En el instante $t=0$ se cierra el interruptor. La aceleración de la gravedad es $g$. Supón que el campo generado por la corriente del circuito es despreciable frente al campo externo. Marca la alternativa correcta sobre la aceleración de la barra.

- [x] Es nula hasta el instante $\mu_emgL/BVd$ y no nula después.
- [ ] Es siempre nula si $B<\mu_emgL/Vd$.
- [ ] Es siempre nula si $B<\mu_cmgL/Vd$.
- [ ] En módulo, es igual a $BVd/mL$.
- [ ] Crece linealmente con el tiempo.

# pistas
1. La bobina no deja que la corriente salte. ¿Cuánto vale la corriente justo después de cerrar el interruptor?
2. Mientras la barra está quieta y no hay resistencia, todo el voltaje cae en la bobina: $V=L\,\dfrac{\dd i}{\dd t}$.
3. La barra se queda quieta mientras la fuerza magnética $Bid$ no supere la máxima fricción estática.

# errores

1. Mientras la barra está quieta la corriente crece sin parar, así que la fuerza vence la fricción con cualquier $B$. Un campo menor solo retrasa el arranque.
2. La corriente crece hasta que la fuerza vence la fricción, con cualquier $B$. Además, para arrancar cuenta $\mu_e$, no $\mu_c$.
3. $BVd/mL$ no es una aceleración: le falta multiplicar por un tiempo. Además, la barra está quieta hasta que vence la fricción.
4. Lo que crece linealmente es la corriente mientras la barra está quieta, y entonces la aceleración es cero. Al moverse, la barra frena ese aumento.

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

**La aceleración.** Hasta $t_0$ es nula. Justo después la barra se desliza y actúa la fricción cinética, $\mu_cmg$, menor que la estática. En ese momento $F=\mu_emg$, y la segunda ley de Newton da

$$ma=\mu_emg-\mu_cmg\quad\Rightarrow\quad a=(\mu_e-\mu_c)g$$

que no es cero.

**Por qué no crece linealmente.** Cuando la barra se mueve con rapidez $v$ aparece una fuerza electromotriz $Bvd$ que se opone a la batería:

$$L\,\frac{\dd i}{\dd t}=V-Bvd$$

La corriente deja de crecer a ritmo constante, y la aceleración también.

**Comprobación.** $BVd/L$ es una fuerza dividida entre un tiempo, así que $\mu_emg$ dividido entre ella es un tiempo. En cambio, $BVd/mL$ es una aceleración dividida entre un tiempo, y $\mu_emgL/Vd$ no es un campo magnético: esas opciones fallan por unidades.

**Un detalle del enunciado.** "No nula después" vale para el arranque. Más tarde la aceleración oscila, como en un circuito con bobina y capacitor, y pasa por cero en algunos instantes. Aun así, es la única opción que describe bien el movimiento.
