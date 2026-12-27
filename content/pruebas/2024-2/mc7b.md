---
title: Esfera que rueda unida a un resorte
topics: [oscilaciones, cuerpo-rigido]
paper: true
annulled: true
---
# pt
A figura mostra um sistema composto por uma mola de massa desprezível, constante elástica $k$ e comprimento relaxado $L$, com uma das extremidades presa a uma parede fixa e a outra acoplada a um eixo leve que passa pelo centro de uma esfera maciça homogênea de massa $M$ e raio $R$. Sabendo que a esfera rola sem deslizar sobre uma superfície horizontal rugosa (i.e., sob a ação de atrito estático), determine a frequência angular $\omega_0$ de oscilação do sistema esfera-mola no regime de pequenas oscilações ($\Delta x\ll L$). O momento de inércia da esfera em relação ao eixo é $I_{CM}=\frac25MR^2$.

![Uma mola de constante k e comprimento relaxado L liga a parede ao centro O de uma esfera apoiada no chão. O centro está deslocado Δx para a direita da posição de equilíbrio, e a esfera gira no sentido anti-horário.](mc7a-resorte.svg)

- [x] $\omega_0=\sqrt{\dfrac57\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac75\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac52\,\dfrac kM}$
- [ ] $\omega_0=\sqrt{\dfrac25\,\dfrac kM}$

# es
La figura muestra un sistema formado por un resorte de masa despreciable, constante elástica $k$ y longitud natural $L$, con un extremo fijo a una pared y el otro acoplado a un eje liviano que pasa por el centro de una esfera maciza homogénea de masa $M$ y radio $R$. La esfera rueda sin resbalar sobre una superficie horizontal rugosa (es decir, con fricción estática). Halla la frecuencia angular $\omega_0$ de oscilación del sistema esfera-resorte en el régimen de pequeñas oscilaciones ($\Delta x\ll L$). El momento de inercia de la esfera respecto al eje es $I_{CM}=\frac25MR^2$.

![Un resorte de constante k y longitud natural L une la pared con el centro O de una esfera apoyada en el piso. El centro está desplazado Δx a la derecha de la posición de equilibrio, y la esfera gira en sentido antihorario.](mc7a-resorte.svg)

# pistas
1. La fricción estática no hace trabajo, así que la energía mecánica se conserva.
2. La energía cinética tiene dos partes: la traslación del centro y el giro. Rodar sin resbalar las une con $\dot x=R\omega$.
3. Escribe la energía como $\frac12M_{\text{ef}}\,\dot x^2+\frac12kx^2$ y compárala con la de una masa en un resorte.

# solución
Sea $x$ el estiramiento del resorte. Rodar sin resbalar da $\omega=\dot x/R$, donde $\omega$ es la velocidad de giro. La energía cinética es

$$\frac12M\dot x^2+\frac12\left(\frac25MR^2\right)\frac{\dot x^2}{R^2}=\frac12\left(\frac75M\right)\dot x^2$$

La fricción estática no hace trabajo, así que la energía total se conserva:

$$E=\frac12\left(\frac75M\right)\dot x^2+\frac12kx^2$$

Es la energía de una masa $\frac75M$ unida a un resorte $k$. Entonces

$$\omega_0=\sqrt{\frac57\,\frac kM}$$

**Comprobación.** La frecuencia es menor que $\sqrt{k/M}$, la de un bloque que se desliza sin fricción. Es lo esperado: el resorte también tiene que hacer girar el cuerpo.

**Error común.** Si inviertes la fracción al despejar, la frecuencia sale mayor que $\sqrt{k/M}$.

**Un detalle del enunciado.** Esta pregunta fue anulada. La versión en portugués daba para la esfera $I_{CM}=\frac12MR^2$, el valor del disco de la pregunta gemela. Con ese dato saldría $\omega_0=\sqrt{2k/(3M)}$, que no está entre las opciones. Aquí el enunciado ya lleva el valor correcto de una esfera maciza, $\frac25MR^2$, que lleva a la respuesta oficial.
