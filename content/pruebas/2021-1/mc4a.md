---
title: "Polea móvil: aceleración del bloque que cuelga"
topics: [newton]
paper: true
---
# pt
![Um bloco M sobre uma mesa horizontal leva presa uma polia móvel. Um fio sai do suporte na borda da mesa, dá a volta na polia móvel, volta por cima até uma polia fixa na borda e desce até o bloco m, pendurado.](mc4a-poleas.svg)

Um bloco de massa m está suspenso por um fio inextensível e é ligado a um bloco de massa M pelo arranjo de polias mostrado na figura. Há atrito suficiente entre o fio e as polias para que o fio não deslize nas polias, e não há atrito entre a superfície horizontal e o bloco de massa M. Quando liberado a partir do repouso, o bloco de massa m é acelerado para baixo. A aceleração do bloco de massa $m$ pode ser escrita como:

- [x] $a_m=mg\left(m+\dfrac M4\right)^{-1}$
- [ ] $a_m=mg\left(m+\dfrac M2\right)^{-1}$
- [ ] $a_m=mg\left(2m+\dfrac M2\right)^{-1}$
- [ ] $a_m=mg$
- [ ] $a_m=mg\left(m+2M\right)^{-1}$

# es
![Un bloque M sobre una mesa horizontal lleva sujeta una polea móvil. Un hilo sale del soporte en el borde de la mesa, da la vuelta a la polea móvil, regresa por arriba hasta una polea fija en el borde y baja hasta el bloque m, que cuelga.](mc4a-poleas.svg)

Un bloque de masa m cuelga de un hilo inextensible y está unido a un bloque de masa M por el sistema de poleas de la figura. Hay fricción suficiente entre el hilo y las poleas para que el hilo no resbale en ellas, y no hay fricción entre la superficie horizontal y el bloque de masa M. Al soltarlo desde el reposo, el bloque de masa m acelera hacia abajo. La aceleración del bloque de masa $m$ se puede escribir como:

# pistas
1. Si $M$ avanza una distancia $x$, ¿cuánto se acortan los dos tramos horizontales del hilo? ¿Cuánto baja $m$?
2. La polea sujeta a $M$ recibe la tensión de dos tramos de hilo.
3. Escribe la segunda ley para cada bloque y elimina la tensión.

# errores

1. Supone que los dos bloques tienen la misma aceleración. Por la polea móvil, $M$ avanza la mitad de lo que baja $m$.
2. Es la aceleración del bloque $M$. La de $m$ es el doble.
3. No es una aceleración: $mg$ es una fuerza. Tampoco depende de $M$, que frena la caída.
4. Invierte la relación entre los bloques, como si $M$ avanzara el doble que $m$, y cuenta un solo tramo de hilo tirando de $M$. Son dos tramos, y $M$ avanza la mitad.

# solución
El enunciado no da la masa de las poleas, así que se toma despreciable. Entonces la tensión $T$ es la misma en todo el hilo.

**La relación entre las aceleraciones.** Entre la polea móvil y el borde de la mesa hay dos tramos horizontales de hilo. Si $M$ avanza una distancia $x$ hacia el borde, cada tramo se acorta $x$. El hilo no se estira, así que los $2x$ que sobran pasan al tramo vertical, y $m$ baja

$$y=2x$$

Se deriva dos veces respecto del tiempo:

$$a_m=2a_M$$

**Bloque $M$.** Los dos tramos tiran de la polea móvil hacia el borde, cada uno con $T$. No hay fricción con la mesa:

$$2T=Ma_M$$

**Bloque $m$.** Hacia abajo tira el peso y hacia arriba el hilo:

$$mg-T=ma_m$$

**Despejar $a_m$.** De la relación entre las aceleraciones, $a_M=a_m/2$. La tensión es

$$T=\frac{Ma_M}{2}=\frac{Ma_m}{4}$$

Se pone en la ecuación de $m$:

$$mg=ma_m+\frac{Ma_m}{4}=\left(m+\frac M4\right)a_m$$

$$a_m=mg\left(m+\frac M4\right)^{-1}$$

**Comprobación.** Por energía: cuando $m$ baja $y$, se pierde $mgy$ de energía potencial y la energía cinética es $\frac12mv_m^2+\frac12M\left(\frac{v_m}{2}\right)^2=\frac12\left(m+\frac M4\right)v_m^2$. El bloque que cuelga se comporta como si la masa total fuera $m+\frac M4$, y $a_m=mg/(m+\frac M4)$. Con $M\to0$ queda caída libre, $a_m=g$.

**Error común.** Suponer que los dos bloques tienen la misma aceleración. Con $2T=Ma$ y $mg-T=ma$ sale $mg\left(m+\frac M2\right)^{-1}$, que está entre las opciones.
