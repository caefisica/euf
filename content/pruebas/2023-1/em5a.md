---
title: La corriente después de mover un interruptor
topics: [circuitos, induccion]
paper: false
---
# pt
![Circuito com três ramos. À esquerda, o resistor R em série com a fonte V, com o polo positivo para cima, liga-se ao ponto 1. No centro, a chave, em cima do capacitor C, está no ponto 1. À direita, o indutor L liga-se ao ponto 2. Os três ramos se unem embaixo.](em5a-circuito.svg)

O capacitor $C$ na figura acima é carregado posicionando a chave no ponto 1. No instante $t=0$, a chave é reposicionada para 2. Qual das alternativas abaixo representa corretamente, como função do tempo $t>0$, a corrente elétrica $I$ que atravessa o indutor $L$?

- [x] ![I parte de zero, desce até um mínimo, volta a zero, sobe até um máximo e volta a zero.](em5a-curva-1.svg)
- [ ] ![I parte de um máximo, desce até um mínimo e volta ao máximo.](em5a-curva-2.svg)
- [ ] ![I parte de um valor positivo e decai até um valor pequeno.](em5a-curva-3.svg)
- [ ] ![I parte de zero e cresce até um valor constante.](em5a-curva-4.svg)
- [ ] ![I é constante e positiva.](em5a-curva-5.svg)

# es
![Circuito con tres ramas. A la izquierda, la resistencia R en serie con la fuente V, con el polo positivo hacia arriba, llega al punto 1. En el centro, el interruptor, encima del capacitor C, está en el punto 1. A la derecha, el inductor L llega al punto 2. Las tres ramas se unen abajo.](em5a-circuito.svg)

El capacitor $C$ de la figura se carga con el interruptor en el punto 1. En el instante $t=0$, el interruptor pasa al punto 2. ¿Cuál de las alternativas representa correctamente, en función del tiempo $t>0$, la corriente eléctrica $I$ que pasa por el inductor $L$?

# pistas
1. Con el interruptor en 2, la resistencia y la fuente quedan fuera. ¿Qué dos elementos forman el circuito?
2. La corriente en un inductor no puede saltar. ¿Cuánto valía justo antes de $t=0$?
3. Sin resistencia no se pierde energía: pasa del capacitor al inductor y de vuelta.

# solución
Con el interruptor en 2 queda un circuito LC sin resistencia. La carga cumple

$$L\,\frac{\dd^2Q}{\dd t^2}+\frac QC=0,\qquad \omega=\frac{1}{\sqrt{LC}}$$

Al inicio el capacitor tiene su carga máxima, $Q_0=CV$, y por el inductor no pasa corriente. Entonces $Q=Q_0\cos(\omega t)$ y, con $I=\dfrac{\dd Q}{\dd t}$,

$$I(t)=-\omega Q_0\sen(\omega t)$$

La corriente **parte de cero**, baja a un mínimo y oscila sin perder amplitud.

**Comprobación.** La corriente en un inductor no puede saltar, y antes de $t=0$ era cero. Eso descarta las gráficas que no empiezan en cero. La que crece hasta un valor constante necesitaría una fuente y una resistencia en el circuito.

**Un detalle del enunciado.** El signo depende de qué sentido se toma como positivo, y la figura no lo dice. Con $I=\dd Q/\dd t$ la corriente empieza negativa. Solo una de las gráficas es una oscilación que parte de cero, así que la respuesta no cambia.
