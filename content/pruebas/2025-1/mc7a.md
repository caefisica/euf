---
title: Disco que gira y se suelta sobre el piso
topics: [cuerpo-rigido]
paper: false
---
# pt
Um disco homogêneo de massa $M$ e raio $R$ é inicialmente colocado em rotação com velocidade angular $\omega_0$ em torno de seu eixo de simetria, conforme ilustrado no painel à esquerda na figura. Em seguida, o disco é liberado sobre uma superfície horizontal com coeficiente de atrito cinético $\mu_c$, partindo com velocidade inicial de translação nula. Devido à força de atrito entre o disco e a superfície, surge uma aceleração que altera tanto a velocidade de translação $V(t)$ quanto a velocidade de rotação $\omega(t)$; veja o painel à direita na figura. Inicialmente, o disco rola e desliza sobre a superfície, mas, após um intervalo de tempo $\Delta t$, ele atinge a condição de rolamento *sem* deslizamento. Dadas essas informações, indique qual dos gráficos abaixo melhor representa a dependência temporal da velocidade de translação, $V(t)$, e da velocidade de rotação multiplicada pelo raio, $R\times\omega(t)$.

![À esquerda, um disco no ar gira com velocidade angular ω0. À direita, o disco sobre o chão gira com ω(t) e avança com V(t).](disco-girando.svg)

- [x] ```plot
  alt: "Rω(t) diminui em linha reta e V(t) cresce em linha reta. Encontram-se em Δt e ficam iguais e constantes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*Rω*(*t*)"}, {at: [0.3, 2.3], text: "*V*(*t*)"}]
  curves: [{points: [[0, 9], [6, 3], [9.5, 3]], smooth: false}, {points: [[0, 0], [6, 3], [9.5, 3]], smooth: false}]
  ```
- [ ] ```plot
  alt: "Rω(t) diminui e V(t) cresce, ambas em curva, e só se aproximam depois de Δt."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*Rω*(*t*)"}, {at: [0.3, 2.7], text: "*V*(*t*)"}]
  curves: [{points: [[0, 9], [1.2, 6.6], [3, 4.9], [6, 3.7], [9.5, 3.2]], smooth: true}, {points: [[0, 0], [1.2, 1.3], [3, 2.2], [6, 2.7], [9.5, 2.9]], smooth: true}]
  ```
- [ ] ```plot
  alt: "Rω(t) diminui e V(t) cresce, ambas em curva. Cruzam-se em Δt e se separam."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {4: "Δ*t*"}
  vlines: [4]
  labels: [{at: [1.6, 8.3], text: "*Rω*(*t*)"}, {at: [5, 1.2], text: "*V*(*t*)"}]
  curves: [{points: [[0, 9], [1.2, 6.8], [4, 4.4], [6.5, 3.4], [9.5, 2.9]], smooth: true}, {points: [[0, 0], [1.6, 2.2], [4, 4.4], [6.5, 5.8], [9.5, 6.4]], smooth: true}]
  ```
- [ ] ```plot
  alt: "Rω(t) diminui em linha reta e V(t) cresce em linha reta. Cruzam-se em Δt e depois ficam constantes em valores diferentes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {4.5: "Δ*t*"}
  vlines: [4.5]
  labels: [{at: [1.6, 8.3], text: "*Rω*(*t*)"}, {at: [5.2, 1.2], text: "*V*(*t*)"}]
  curves: [{points: [[0, 9], [6, 3], [9, 3]], smooth: false}, {points: [[0, 0], [6, 5.8], [9, 5.8]], smooth: false}]
  ```
- [ ] ```plot
  alt: "Rω(t) diminui em curva e V(t) cresce em linha reta. Encontram-se em Δt e ficam iguais e constantes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*Rω*(*t*)"}, {at: [0.3, 2.3], text: "*V*(*t*)"}]
  curves: [{points: [[0, 9], [0.7, 6.4], [2, 4.4], [4, 3.3], [6, 3], [9.5, 3]], smooth: true}, {points: [[0, 0], [6, 3]], smooth: false}]
  ```

# es
Un disco homogéneo de masa $M$ y radio $R$ se pone a girar con velocidad angular $\omega_0$ alrededor de su eje de simetría, como muestra el lado izquierdo de la figura. Luego se suelta sobre una superficie horizontal con coeficiente de fricción cinética $\mu_c$, con velocidad inicial de traslación nula. Por la fuerza de fricción entre el disco y la superficie aparece una aceleración que cambia tanto la velocidad de traslación $V(t)$ como la velocidad de rotación $\omega(t)$; mira el lado derecho de la figura. Al principio el disco rueda y resbala, pero después de un intervalo de tiempo $\Delta t$ alcanza la condición de rodar *sin* resbalar. Con esta información, indica cuál de los gráficos representa mejor cómo dependen del tiempo la velocidad de traslación, $V(t)$, y la velocidad de rotación multiplicada por el radio, $R\times\omega(t)$.

![A la izquierda, un disco en el aire gira con velocidad angular ω0. A la derecha, el disco sobre el piso gira con ω(t) y avanza con V(t).](disco-girando.svg)

# pistas
1. Mientras el disco resbala, la fricción cinética vale $\mu_cMg$. ¿Cambia con el tiempo?
2. Una fuerza constante da una aceleración constante, y su torque da una aceleración angular constante. ¿Qué forma tienen entonces $V(t)$ y $R\omega(t)$?
3. Rodar sin resbalar significa $V=R\omega$. A partir de ahí, ¿qué hace la fricción sobre un piso horizontal?

# errores

1. La fricción cinética es constante, así que las dos velocidades cambian en línea recta, no en curva. Además, se igualan justo en $\Delta t$.
2. Después de $\Delta t$ el disco rueda sin resbalar: $V=R\omega$ y las dos ya no se separan. Además, los tramos anteriores deben ser rectos.
3. Los tramos rectos son correctos, pero desde $\Delta t$ el disco rueda sin resbalar y $V=R\omega$. No pueden quedar en valores distintos.
4. $R\omega$ también baja en línea recta. El torque de la fricción, $\mu_cMgR$, es constante, igual que la fuerza.

# solución
Se aplica la segunda ley de Newton al centro y al giro, y se busca cuándo $V=R\omega$.

**Fricción.** El disco no se mueve en la vertical, así que la normal es $N=Mg$. Mientras resbala, la fricción cinética es **constante**: $f=\mu_cN=\mu_cMg$.

**Traslación.** La fricción es la única fuerza horizontal y acelera el centro:

$$M\dot V=\mu_cMg\quad\Rightarrow\quad\dot V=\mu_cg$$

Parte con $V=0$, así que

$$V(t)=\mu_cg\,t$$

**Rotación.** Respecto del centro, la fricción tiene brazo $R$ y su torque frena el giro. Con $I=\frac12MR^2$,

$$\frac12MR^2\,\dot\omega=-\mu_cMgR$$

Se multiplica por $2/(MR)$:

$$R\dot\omega=-2\mu_cg\quad\Rightarrow\quad R\omega(t)=R\omega_0-2\mu_cg\,t$$

**Encuentro.** Las dos son **líneas rectas**. Se cruzan cuando $V=R\omega$:

$$\mu_cg\,\Delta t=R\omega_0-2\mu_cg\,\Delta t$$

$$\Delta t=\frac{R\omega_0}{3\mu_cg},\qquad V=\mu_cg\,\Delta t=\frac{R\omega_0}3$$

**Después.** Desde ese instante el punto de contacto está en reposo y el disco rueda sin resbalar. La fricción desaparece y las dos velocidades siguen **iguales y constantes**.

Las curvas necesitarían una fuerza que cambie con el tiempo, y las rectas que se cruzan y se separan no cumplen $V=R\omega$ después de $\Delta t$.
