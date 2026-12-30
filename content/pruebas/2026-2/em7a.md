---
title: Gráfico de la descarga de un capacitor
topics: [circuitos]
paper: false
---
# pt
Considere um circuito constituído por um capacitor de capacitância $C$ e um resistor de resistência $R$. Inicialmente, o circuito está aberto e o capacitor encontra-se carregado com carga total $Q_0$. Em $t=0$, a chave do circuito é fechada. Qual dos gráficos abaixo melhor representa a carga $Q(t)$ no capacitor, em unidades de $Q_0$, em função do tempo $t$, em unidades de $RC$?

![Cinco curvas de Q em unidades de Q0 contra t em unidades de RC, de 0 a 6. A curva I parte de 1 e oscila entre 1 e menos 1. A curva II parte de 0, desce até menos 1 e oscila. A curva III parte de 0 e cresce até se aproximar de 1. A curva IV parte de 1 e decai até se aproximar de 0. A curva V parte de cerca de 0,7, desce até menos 1 e oscila.](em7a-curvas.svg)

- [x] IV
- [ ] I
- [ ] II
- [ ] III
- [ ] V

# es
Considera un circuito formado por un capacitor de capacitancia $C$ y una resistencia $R$. Al inicio, el circuito está abierto y el capacitor tiene una carga total $Q_0$. En $t=0$ se cierra el interruptor. ¿Cuál de los gráficos representa mejor la carga $Q(t)$ del capacitor, en unidades de $Q_0$, en función del tiempo $t$, en unidades de $RC$?

![Cinco curvas de Q en unidades de Q0 contra t en unidades de RC, de 0 a 6. La curva I parte de 1 y oscila entre 1 y menos 1. La curva II parte de 0, baja hasta menos 1 y oscila. La curva III parte de 0 y crece hasta acercarse a 1. La curva IV parte de 1 y decae hasta acercarse a 0. La curva V parte de cerca de 0,7, baja hasta menos 1 y oscila.](em7a-curvas.svg)

# pistas
1. ¿Cuánto vale $Q/Q_0$ en $t=0$?
2. En el circuito no hay fuente ni inductor. ¿Puede el capacitor volver a cargarse?
3. La ley de Kirchhoff da $\dd Q/\dd t=-Q/(RC)$.

# errores
1. Empieza bien, pero oscila. Para oscilar hace falta un inductor; con solo una resistencia, la energía se disipa y la carga no vuelve.
2. Empieza en cero, y el capacitor está cargado al inicio. Además oscila, y aquí no hay inductor.
3. Es la curva de un capacitor que se carga conectado a una fuente. Aquí empieza cargado y no hay fuente.
4. No empieza en $Q_0$ y oscila. La carga en $t=0$ es toda la inicial.

# solución
Al cerrar el interruptor, el capacitor se descarga por la resistencia. La ley de Kirchhoff da la ecuación para la carga.

**Ecuación.** El voltaje del capacitor es $Q/C$ y toda esa tensión cae en la resistencia, $RI$. La corriente sale del capacitor, así que $I=-\dd Q/\dd t$:

$$\frac QC=-R\,\frac{\dd Q}{\dd t}\quad\Rightarrow\quad\frac{\dd Q}{\dd t}=-\frac{Q}{RC}$$

**Solución.** Separamos las variables e integramos desde $Q_0$ en $t=0$:

$$\int_{Q_0}^{Q}\frac{\dd Q'}{Q'}=-\frac{1}{RC}\int_0^t\dd t'\quad\Rightarrow\quad\ln\frac{Q}{Q_0}=-\frac{t}{RC}$$

Tomamos la exponencial:

$$\frac{Q(t)}{Q_0}=e^{-t/RC}$$

**Gráfico.** La curva parte de 1, baja siempre y se acerca a cero sin cruzarlo. En $t=RC$ vale $e^{-1}\approx0{,}37$. Es la **curva IV**.

**Comprobación.** La energía del capacitor, $Q^2/(2C)$, se disipa en la resistencia y nada la repone. La carga solo puede bajar, y eso descarta las tres curvas que oscilan y la que crece.
