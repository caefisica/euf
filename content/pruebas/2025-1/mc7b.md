---
title: Disco que entra resbalando en una zona rugosa
topics: [cuerpo-rigido]
paper: false
---
# pt
Um disco homogêneo de massa $M$ e raio $R$ está inicialmente deslizando sem rolar sobre uma superfície horizontal lisa e sem atrito, com velocidade de translação $V_0$. Em determinado momento, o disco entra em uma região de superfície rugosa, caracterizada por um coeficiente de atrito cinético $\mu_c$. Na região rugosa, a força de atrito atua sobre o disco, gerando uma aceleração que modifica sua velocidade de translação $V(t)$ e, simultaneamente, provoca um movimento de rotação com velocidade angular $\omega(t)$ (veja a figura). Após um intervalo de tempo $\Delta t$ percorrendo a superfície rugosa, o disco alcança a condição de rolamento *sem* deslizamento. Dadas essas informações, indique qual dos gráficos abaixo melhor representa a dependência temporal da velocidade de translação, $V(t)$, e da velocidade de rotação multiplicada pelo raio, $R\times\omega(t)$.

![À esquerda, um disco desliza com velocidade V0 sobre o chão liso. À direita, sobre a região rugosa, o disco avança com V(t) e gira com ω(t).](disco-rugoso.svg)

- [x] ```plot
  alt: "V(t) diminui em linha reta e Rω(t) cresce em linha reta. Encontram-se em Δt e ficam iguais e constantes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*V*(*t*)"}, {at: [0.3, 2.3], text: "*Rω*(*t*)"}]
  curves: [{points: [[0, 9], [6, 3], [9.5, 3]], smooth: false}, {points: [[0, 0], [6, 3], [9.5, 3]], smooth: false}]
  ```
- [ ] ```plot
  alt: "V(t) diminui e Rω(t) cresce, ambas em curva, e só se aproximam depois de Δt."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*V*(*t*)"}, {at: [0.3, 2.7], text: "*Rω*(*t*)"}]
  curves: [{points: [[0, 9], [1.2, 6.6], [3, 4.9], [6, 3.7], [9.5, 3.2]], smooth: true}, {points: [[0, 0], [1.2, 1.3], [3, 2.2], [6, 2.7], [9.5, 2.9]], smooth: true}]
  ```
- [ ] ```plot
  alt: "V(t) diminui e Rω(t) cresce, ambas em curva. Cruzam-se em Δt e se separam."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {4: "Δ*t*"}
  vlines: [4]
  labels: [{at: [1.6, 8.3], text: "*V*(*t*)"}, {at: [5, 1.2], text: "*Rω*(*t*)"}]
  curves: [{points: [[0, 9], [1.2, 6.8], [4, 4.4], [6.5, 3.4], [9.5, 2.9]], smooth: true}, {points: [[0, 0], [1.6, 2.2], [4, 4.4], [6.5, 5.8], [9.5, 6.4]], smooth: true}]
  ```
- [ ] ```plot
  alt: "V(t) diminui em linha reta e Rω(t) cresce em linha reta. Cruzam-se em Δt e depois ficam constantes em valores diferentes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {4.5: "Δ*t*"}
  vlines: [4.5]
  labels: [{at: [1.6, 8.3], text: "*V*(*t*)"}, {at: [5.2, 1.2], text: "*Rω*(*t*)"}]
  curves: [{points: [[0, 9], [6, 3], [9, 3]], smooth: false}, {points: [[0, 0], [6, 5.8], [9, 5.8]], smooth: false}]
  ```
- [ ] ```plot
  alt: "V(t) diminui em curva e Rω(t) cresce em linha reta. Encontram-se em Δt e ficam iguais e constantes."
  x: "*t*"
  y: ""
  xs: [0, 10]
  ys: [0, 10]
  size: [250, 150]
  xticks: {6: "Δ*t*"}
  vlines: [6]
  labels: [{at: [1.6, 8.3], text: "*V*(*t*)"}, {at: [0.3, 2.3], text: "*Rω*(*t*)"}]
  curves: [{points: [[0, 9], [0.7, 6.4], [2, 4.4], [4, 3.3], [6, 3], [9.5, 3]], smooth: true}, {points: [[0, 0], [6, 3]], smooth: false}]
  ```

# es
Un disco homogéneo de masa $M$ y radio $R$ se desliza sin rodar sobre una superficie horizontal lisa y sin fricción, con velocidad de traslación $V_0$. En cierto momento entra en una región rugosa, caracterizada por un coeficiente de fricción cinética $\mu_c$. En la región rugosa la fricción actúa sobre el disco y produce una aceleración que modifica su velocidad de traslación $V(t)$ y, a la vez, lo hace girar con velocidad angular $\omega(t)$ (mira la figura). Después de un intervalo de tiempo $\Delta t$ sobre la superficie rugosa, el disco alcanza la condición de rodar *sin* resbalar. Con esta información, indica cuál de los gráficos representa mejor cómo dependen del tiempo la velocidad de traslación, $V(t)$, y la velocidad de rotación multiplicada por el radio, $R\times\omega(t)$.

![A la izquierda, un disco se desliza con velocidad V0 sobre el piso liso. A la derecha, sobre la región rugosa, el disco avanza con V(t) y gira con ω(t).](disco-rugoso.svg)

# pistas
1. Mientras el disco resbala, la fricción cinética vale $\mu_cMg$. ¿Cambia con el tiempo?
2. La fricción frena la traslación y, con su torque, pone a girar el disco. ¿Qué forma tienen $V(t)$ y $R\omega(t)$ si las dos aceleraciones son constantes?
3. Rodar sin resbalar significa $V=R\omega$. ¿Qué pasa con la fricción después de ese instante?

# errores

1. La fricción cinética es constante, así que las dos velocidades cambian en línea recta, no en curva. Además, se igualan justo en $\Delta t$.
2. Después de $\Delta t$ el disco rueda sin resbalar: $V=R\omega$ y las dos ya no se separan. Además, los tramos anteriores deben ser rectos.
3. Los tramos rectos son correctos, pero desde $\Delta t$ el disco rueda sin resbalar y $V=R\omega$. No pueden quedar en valores distintos.
4. $V$ también baja en línea recta. La fuerza de fricción, $\mu_cMg$, es constante, igual que su torque.

# solución
Se aplica la segunda ley de Newton al centro y al giro, y se busca cuándo $V=R\omega$. El tiempo se cuenta desde que el disco entra en la región rugosa.

**Fricción.** El disco no se mueve en la vertical, así que la normal es $N=Mg$. Mientras resbala, la fricción cinética es **constante**: $f=\mu_cN=\mu_cMg$.

**Traslación.** La fricción es la única fuerza horizontal y frena el centro:

$$M\dot V=-\mu_cMg\quad\Rightarrow\quad V(t)=V_0-\mu_cg\,t$$

**Rotación.** Respecto del centro, la fricción tiene brazo $R$ y su torque hace girar el disco. Con $I=\frac12MR^2$,

$$\frac12MR^2\,\dot\omega=\mu_cMgR$$

Se multiplica por $2/(MR)$. El disco entra sin girar, $\omega(0)=0$:

$$R\dot\omega=2\mu_cg\quad\Rightarrow\quad R\omega(t)=2\mu_cg\,t$$

**Encuentro.** Las dos son **líneas rectas**. Se cruzan cuando $V=R\omega$:

$$V_0-\mu_cg\,\Delta t=2\mu_cg\,\Delta t$$

$$\Delta t=\frac{V_0}{3\mu_cg},\qquad V=2\mu_cg\,\Delta t=\frac{2V_0}3$$

**Después.** Desde ese instante el punto de contacto está en reposo y el disco rueda sin resbalar. La fricción desaparece y las dos velocidades siguen **iguales y constantes**.

El gráfico oficial acierta en la forma, pero no está a escala: el encuentro debería quedar a dos tercios de $V_0$, y el dibujo de la prueba lo pone más abajo.
