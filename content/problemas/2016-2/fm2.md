---
title: Viaje a un planeta fuera del sistema solar
topics: [relatividad]
---

# pt

Suponha que um planeta extra-solar esteja a uma distância de $cT$ anos-luz da Terra ($c$ é a velocidade da luz e $T$ é o tempo em anos que esta leva para viajar da Terra até lá). Uma expedição é planejada para enviar astronautas ao planeta de tal forma que eles envelheçam $3T/4$ anos durante a viagem de ida. A viagem é quase toda feita a uma velocidade constante. Por isso, desconsidere os pequenos trechos com movimento acelerado.

(a) Qual deverá ser o módulo da velocidade constante dos astronautas, em relação à Terra, na ida?

(b) De acordo com os astronautas, qual será a distância a ser percorrida na ida?

(c) A cada ano (de acordo com o relógio da nave) os astronautas enviam um pulso de luz para a Terra. Qual é a periodicidade dos pulsos recebidos na Terra?

(d) Na metade da jornada de ida um casal de astronautas decide retornar à Terra em um módulo espacial. De acordo com os astronautas que permanecem na nave, o módulo retorna em direção à Terra com velocidade $5c/6$. Calcule o **tempo total** (medido na Terra) que o casal de astronautas terá ficado fora do nosso planeta.

# es

Supón que un planeta fuera del sistema solar está a una distancia de $cT$ años luz de la Tierra ($c$ es la velocidad de la luz y $T$ es el tiempo en años que esta tarda en viajar de la Tierra hasta allí). Se planea una expedición que envía astronautas al planeta de modo que envejezcan $3T/4$ años durante el viaje de ida. Casi todo el viaje se hace a velocidad constante. Por eso, ignora los pequeños tramos con movimiento acelerado.

(a) ¿Cuál debe ser el módulo de la velocidad constante de los astronautas, respecto a la Tierra, en la ida?

(b) Según los astronautas, ¿qué distancia se recorre en la ida?

(c) Cada año (según el reloj de la nave) los astronautas envían un pulso de luz a la Tierra. ¿Cada cuánto tiempo se reciben los pulsos en la Tierra?

(d) A mitad del viaje de ida, una pareja de astronautas decide volver a la Tierra en un módulo espacial. Según los astronautas que siguen en la nave, el módulo vuelve hacia la Tierra con velocidad $5c/6$. Calcula el **tiempo total** (medido en la Tierra) que la pareja habrá estado fuera de nuestro planeta.

# pistas

(a) El tiempo de los astronautas es el tiempo propio. En la Tierra el viaje dura $cT/V$.

(b) Para ellos la distancia está contraída. También puedes multiplicar su velocidad por su tiempo.

(c) Entre dos pulsos la nave se aleja. El segundo tarda más en llegar que el primero.

(d) La velocidad $5c/6$ es respecto a la nave. Pásala primero a la Tierra.

# resultados

(a) $V=\dfrac45c$

(b) $D'=\dfrac35cT$

(c) Cada $3$ años

(d) $\dfrac{45}8T$

En la Tierra, el módulo vuelve a solo $c/10$.

# solución

(a) Medido en la Tierra, el viaje dura $\Delta t=cT/V$. Los astronautas están presentes en la salida y en la llegada, así que su tiempo es el tiempo propio, $\Delta t'=\frac34T$:

$$\Delta t'=\Delta t\sqrt{1-\frac{V^2}{c^2}}\Rightarrow\frac34T=\frac{cT}V\sqrt{1-\frac{V^2}{c^2}}$$

Llamamos $\beta=V/c$ y elevamos al cuadrado:

$$\frac9{16}\beta^2=1-\beta^2\Rightarrow\frac{25}{16}\beta^2=1\Rightarrow\beta=\frac45$$

$$V=\frac45c$$

(b) El factor de Lorentz es:

$$\gamma=\frac1{\sqrt{1-16/25}}=\frac53$$

La distancia entre la Tierra y el planeta se ve contraída desde la nave:

$$D'=\frac{cT}\gamma=\frac35cT$$

**Comprobación.** Los astronautas ven acercarse el planeta a $\frac45c$ durante $\frac34T$, y $\frac45c\cdot\frac34T=\frac35cT$.

(c) **Tiempo entre emisiones.** En la nave pasa $T_0=1$ año. En la Tierra ese intervalo se dilata:

$$\Delta t=\gamma T_0=\frac53\text{ años}$$

**Camino extra.** En ese tiempo la nave se aleja $V\Delta t$, y el segundo pulso tarda $V\Delta t/c$ más en llegar:

$$T_P=\Delta t\left(1+\frac Vc\right)=\frac53\cdot\frac95=3\text{ años}$$

**Comprobación.** Es la fórmula del efecto Doppler, $T_P=T_0\sqrt{\frac{1+\beta}{1-\beta}}=\sqrt9=3$ años.

(d) **Primera mitad.** La nave recorre $cT/2$ con $V=\frac45c$:

$$t_1=\frac{cT/2}{4c/5}=\frac58T$$

**Velocidad del módulo.** Respecto a la nave es $u'=-\frac56c$, porque va hacia la Tierra. La sumamos con la de la nave de manera relativista:

$$u=\frac{u'+V}{1+u'V/c^2}=\frac{-\frac56+\frac45}{1-\frac56\cdot\frac45}c$$

El numerador es $-\frac1{30}$ y el denominador, $\frac13$:

$$u=-\frac1{10}c$$

**Vuelta.** Recorre los mismos $cT/2$ a $c/10$:

$$t_2=\frac{cT/2}{c/10}=5T$$

**Total.**

$$t=t_1+t_2=\frac58T+5T=\frac{45}8T$$
