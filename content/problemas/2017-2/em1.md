---
title: Espectrómetro de masas
topics: [magnetostatica]
---

# pt

Um espectrômetro de massa simples pode ser construído como esquematizado na figura. Um feixe de íons positivos de massa $m$ e carga $q$ (linha pontilhada) sai de uma fonte $S$, é acelerado pela diferença de potencial elétrico $V$ e penetra por uma fenda de entrada numa câmara onde há um campo magnético uniforme $B$ saindo perpendicularmente do plano do papel. Após percorrer uma trajetória semicircular de raio $r$, o feixe sai pela fenda de saída e é detectado por um detector $D$ se a massa for compatível com a trajetória. Dessa forma, é possível selecionar íons pelo valor de sua massa, ajustando o valor de $B$. As fendas de entrada e de saída da câmara são iguais. Todo o sistema está em vácuo. Despreze a interação gravitacional do feixe.

![Os íons saem da fonte S, são acelerados pela tensão V, entram na câmara com campo B, percorrem um semicírculo de raio r e saem em direção ao detector D.](em1-espectrometro.svg)

(a) Determine o módulo da velocidade dos íons ao passarem pela fenda de saída em termos de $V$, $m$ e $q$.

(b) Determine $m$ em função de $V$, $B$, $r$ e $q$.

(c) A resolução das medidas de massa do aparelho é limitada pelo tamanho da fenda de saída, que determina o erro do raio $r$. Considere uma situação em que $r=10$ cm, $V=4{,}0\times10^3$ V, $B=1{,}00$ T e que cada íon tem um elétron a menos que o átomo neutro correspondente. Se as fendas têm tamanho 100 $\mu$m, qual é a resolução das medidas de massa?

(d) É possível usar esse aparelho para distinguir os isótopos de carbono $^{12}$C de $^{14}$C? Justifique.

# es

La figura muestra el esquema de un espectrómetro de masas sencillo. Un haz de iones positivos de masa $m$ y carga $q$ (línea punteada) sale de una fuente $S$, es acelerado por la diferencia de potencial eléctrico $V$ y entra por una rendija en una cámara donde hay un campo magnético uniforme $B$ que sale perpendicularmente del plano del papel. Después de recorrer una trayectoria semicircular de radio $r$, el haz sale por la rendija de salida y llega a un detector $D$ si la masa es compatible con la trayectoria. Así se pueden seleccionar iones por su masa ajustando el valor de $B$. Las rendijas de entrada y de salida son iguales. Todo el sistema está en el vacío. Desprecia la interacción gravitatoria del haz.

![Los iones salen de la fuente S, son acelerados por la tensión V, entran en la cámara con campo B, recorren un semicírculo de radio r y salen hacia el detector D.](em1-espectrometro.svg)

(a) Determina el módulo de la velocidad de los iones al pasar por la rendija de salida en términos de $V$, $m$ y $q$.

(b) Determina $m$ en función de $V$, $B$, $r$ y $q$.

(c) La resolución de las medidas de masa del aparato está limitada por el tamaño de la rendija de salida, que determina el error del radio $r$. Considera una situación en la que $r=10$ cm, $V=4{,}0\times10^3$ V, $B=1{,}00$ T y cada ion tiene un electrón menos que el átomo neutro correspondiente. Si las rendijas miden 100 $\mu$m, ¿cuál es la resolución de las medidas de masa?

(d) ¿Se puede usar este aparato para distinguir los isótopos de carbono $^{12}$C y $^{14}$C? Justifica.

# pistas

(a) El campo magnético no cambia el módulo de la velocidad. Toda la energía cinética viene de la diferencia de potencial.

(b) La fuerza magnética es la fuerza centrípeta. Elimina $v$ con (a).

(c) Con $V$, $B$ y $q$ fijos, $m\propto r^2$, así que $\Delta m/m=2\Delta r/r$. Toma $\Delta r\approx100\ \mu$m.

(d) Compara la diferencia relativa entre las dos masas con la resolución de (c).

# resultados

(a) $v=\sqrt{\dfrac{2qV}m}$

(b) $m=\dfrac{qB^2r^2}{2V}$

(c) $\dfrac{\Delta m}m\approx2\times10^{-3}$, o sea $\Delta m\approx4\times10^{-28}$ kg para $m=2{,}0\times10^{-25}$ kg. Aquí $\Delta r=100\ \mu$m. Si tomas ese ancho como error del diámetro, sale la mitad.

(d) Sí. Tu respuesta debe comparar la diferencia entre las masas, de un 17 %, con la resolución, de un 0,2 %.

# solución

(a) **Aceleración.** La diferencia de potencial entrega la energía $qV$ a cada ion, que parte casi del reposo:

$$\frac12mv^2=qV$$

$$v=\sqrt{\frac{2qV}m}$$

**En la cámara.** La fuerza magnética es perpendicular a la velocidad y no hace trabajo, así que los iones salen con la misma rapidez.

(b) **Órbita circular.**

$$qvB=\frac{mv^2}r$$

$$v=\frac{qBr}m$$

**Igualamos con (a).**

$$\frac{q^2B^2r^2}{m^2}=\frac{2qV}m$$

$$m=\frac{qB^2r^2}{2V}$$

(c) **Propagación del error.** Con $q$, $B$ y $V$ fijos, $m\propto r^2$:

$$\frac{\Delta m}m=2\frac{\Delta r}r$$

$$\frac{\Delta m}m\approx2\times\frac{100\times10^{-6}}{0{,}10}=2\times10^{-3}$$

**Masa seleccionada.** Al ion le falta un electrón, así que $q=e$:

$$m=\frac{(1{,}6\times10^{-19})(1{,}00)^2(0{,}10)^2}{2(4{,}0\times10^3)}=2{,}0\times10^{-25}\text{ kg}$$

**Error absoluto.**

$$\Delta m\approx(2\times10^{-3})(2{,}0\times10^{-25})=4\times10^{-28}\text{ kg}$$

Son unas 0,24 unidades de masa atómica en un ion de unas 120.

(d) **Diferencia entre los isótopos.** Las masas son proporcionales a 12 y 14:

$$\frac{m_{14}-m_{12}}{m_{12}}\approx\frac2{12}\approx0{,}17$$

Es unas 80 veces mayor que la resolución relativa, $2\times10^{-3}$. El aparato los distingue sin problema.

**Campo necesario.** De (b), $B=\sqrt{2mV/q}/r$. Con el mismo $V$ y el mismo $r$ hacen falta 0,32 T para $^{12}$C y 0,34 T para $^{14}$C.
