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

# errores

1. Es la descarga a través de una resistencia, y $R$ quedó fuera al mover el interruptor. Sin ella la energía no se pierde.
2. Es la forma de la corriente. La carga no empieza en cero, porque el capacitor ya estaba cargado.
3. Es la carga de un capacitor conectado a la fuente. Aquí ya está cargado y la fuente quedó desconectada.
4. El capacitor no conserva su carga, porque el inductor cierra el circuito y deja pasar corriente.

# solución
En la posición 1 el capacitor se carga hasta $Q_0=CV$. En la posición 2 queda conectado solo con el inductor, y la fuente y la resistencia quedan afuera.

**La ecuación.** La corriente es $I=\dot Q$. El voltaje del inductor es $L\dot I=L\ddot Q$ y el del capacitor, $Q/C$. Por la ley de Kirchhoff suman cero:

$$L\,\ddot Q+\frac QC=0$$

Al dividir entre $L$ aparece la ecuación del oscilador armónico:

$$\ddot Q=-\omega^2Q,\qquad \omega=\frac{1}{\sqrt{LC}}$$

**Las condiciones iniciales.** La solución general es $Q=A\cos(\omega t)+D\sen(\omega t)$. En $t=0$ la carga es $Q_0$, así que $A=Q_0$. La corriente en un inductor no salta y antes de $t=0$ era cero:

$$\dot Q(0)=\omega D=0\quad\Rightarrow\quad D=0$$

Es como una masa en un resorte que se suelta desde el reposo:

$$Q(t)=Q_0\cos(\omega t)$$

La carga **parte de su máximo**, cambia de signo y vuelve, sin perder amplitud.

**Comprobación.** La energía es $\dfrac{Q^2}{2C}+\dfrac{L\dot Q^2}{2}=\dfrac{Q_0^2}{2C}$ en todo momento, como debe ser sin resistencia.

**Error común.** Elegir la caída exponencial. Esa es la descarga a través de una resistencia, y la resistencia $R$ quedó fuera del circuito.
