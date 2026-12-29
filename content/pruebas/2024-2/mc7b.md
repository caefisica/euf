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

# errores

1. Es la frecuencia de un bloque que desliza sin fricción. Le falta la energía de rotación de la esfera.
2. Invierte la fracción. La rotación agrega inercia, así que la frecuencia tiene que ser menor que $\sqrt{k/M}$.
3. Solo cuenta la rotación, con inercia $\frac25M$. El centro de la esfera también se traslada.
4. Pone el $\frac25$ del momento de inercia directamente en la frecuencia. Ese factor se suma a la masa: $M+\frac25M=\frac75M$.

# solución
Se escribe la energía con una sola coordenada y se compara con la de una masa unida a un resorte.

**Rodadura.** Sea $x$ el estiramiento del resorte, que es también lo que avanza el centro. Rodar sin resbalar quiere decir que el punto de contacto está en reposo. Eso da $\omega=\dot x/R$, donde $\omega$ es la velocidad de giro.

**Energía cinética.** Se suman la traslación del centro y el giro alrededor de él, $\frac12I_{CM}\omega^2$:

$$K=\frac12M\dot x^2+\frac12\left(\frac25MR^2\right)\frac{\dot x^2}{R^2}$$

El radio se cancela, y $1+\frac25=\frac75$:

$$K=\frac12\left(\frac75M\right)\dot x^2$$

**Energía total.** La fricción estática actúa sobre un punto en reposo y no hace trabajo, así que la energía se conserva:

$$E=\frac12\left(\frac75M\right)\dot x^2+\frac12kx^2$$

**Frecuencia.** La derivada de $E$ en el tiempo es cero:

$$\dot E=\frac75M\dot x\ddot x+kx\dot x=0$$

$$\ddot x=-\frac{5k}{7M}\,x$$

Es un oscilador armónico, $\ddot x=-\omega_0^2x$:

$$\omega_0=\sqrt{\frac57\,\frac kM}$$

**Comprobación.** La frecuencia es menor que $\sqrt{k/M}$, la de un bloque que se desliza sin fricción. Es lo esperado: el resorte también tiene que hacer girar el cuerpo.

**Error común.** Si inviertes la fracción al despejar, la frecuencia sale mayor que $\sqrt{k/M}$.

**Un detalle del enunciado.** Esta pregunta fue anulada. La versión en portugués daba para la esfera $I_{CM}=\frac12MR^2$, el valor del disco de la pregunta gemela. Con ese dato saldría $\omega_0=\sqrt{2k/(3M)}$, que no está entre las opciones. Aquí el enunciado ya lleva el valor correcto de una esfera maciza, $\frac25MR^2$, que lleva a la respuesta oficial.
