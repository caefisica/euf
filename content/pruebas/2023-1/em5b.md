---
title: La carga de un capacitor después de mover un interruptor
topics: [circuitos, induccion]
paper: false
---
# pt
![Circuito com três ramos. À esquerda, o resistor R em série com a fonte V, com o polo positivo para cima, liga-se ao ponto 1. No centro, a chave, em cima do capacitor C, está no ponto 1. À direita, o indutor L liga-se ao ponto 2. Os três ramos se unem embaixo.](em5b-circuito.svg)

O capacitor $C$ na figura acima é carregado posicionando a chave no ponto 1. No instante $t=0$, a chave é reposicionada para 2. Qual das alternativas abaixo representa corretamente a carga $Q$ no capacitor como função do tempo $t>0$?

- [x] ![Q parte de um máximo, desce até um mínimo e volta ao máximo.](em5b-curva-1.svg)
- [ ] ![Q parte de um valor positivo e decai até um valor pequeno.](em5b-curva-2.svg)
- [ ] ![Q parte de zero, desce até um mínimo, volta a zero, sobe até um máximo e volta a zero.](em5b-curva-3.svg)
- [ ] ![Q parte de zero e cresce até um valor constante.](em5b-curva-4.svg)
- [ ] ![Q é constante e positiva.](em5b-curva-5.svg)

# es
![Circuito con tres ramas. A la izquierda, la resistencia R en serie con la fuente V, con el polo positivo hacia arriba, llega al punto 1. En el centro, el interruptor, encima del capacitor C, está en el punto 1. A la derecha, el inductor L llega al punto 2. Las tres ramas se unen abajo.](em5b-circuito.svg)

El capacitor $C$ de la figura se carga con el interruptor en el punto 1. En el instante $t=0$, el interruptor pasa al punto 2. ¿Cuál de las alternativas representa correctamente la carga $Q$ en el capacitor en función del tiempo $t>0$?

# pistas
1. ¿Cuánta carga tiene el capacitor justo cuando cambia el interruptor?
2. En la posición 2 el capacitor queda conectado solo con el inductor. ¿Hay algo que disipe energía?
3. Compara $L\ddot Q+Q/C=0$ con la ecuación de una masa y un resorte que se suelta desde el reposo.

# solución
En la posición 1 el capacitor se carga hasta $Q_0=CV$. En la posición 2 forma un circuito LC, donde la suma de voltajes es cero:

$$L\,\ddot Q+\frac QC=0$$

Es la ecuación del oscilador armónico, con $\omega=1/\sqrt{LC}$. Al inicio $Q=Q_0$ y la corriente $\dot Q$ es cero, como una masa que se suelta desde el reposo. La solución es

$$Q(t)=Q_0\cos(\omega t)$$

La carga **parte de su máximo**, cambia de signo y vuelve, sin perder amplitud.

**Comprobación.** La energía es $\dfrac{Q^2}{2C}+\dfrac{L\dot Q^2}{2}=\dfrac{Q_0^2}{2C}$ en todo momento, como debe ser sin resistencia.

**Error común.** Elegir la caída exponencial. Esa es la descarga a través de una resistencia, y la resistencia $R$ quedó fuera del circuito.
