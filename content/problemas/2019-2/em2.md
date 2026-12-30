---
title: Energía que entra a un condensador
topics: [circuitos, maxwell]
---

# pt

Um circuito RC é composto de um resistor de resistência $R$ ligado em série a um capacitor de capacitância $C$. No instante $t=0$, uma bateria de voltagem $V$ é conectada ao circuito. O capacitor, inicialmente descarregado, consiste em duas placas metálicas circulares de raio $a$ separadas por uma distância $d$ ($d\ll a$) e com vácuo entre elas. Despreze efeitos de borda no capacitor, ou seja, considere o campo elétrico uniforme entre as placas e nulo fora delas. Assuma o limite quase-estático.

(a) Calcule a capacitância $C$ do capacitor.

(b) Calcule a corrente elétrica no circuito como função do tempo para $t>0$.

(c) Calcule o vetor campo magnético $\mathbf B$ nas bordas laterais da região entre as placas do capacitor como função do tempo para $t>0$.

(d) Calcule o vetor de Poynting e a taxa temporal de energia eletromagnética entrando na região entre as placas do capacitor enquanto ele é carregado.

# es

Un circuito RC tiene una resistencia $R$ en serie con un condensador de capacitancia $C$. En el instante $t=0$ se conecta al circuito una batería de voltaje $V$. El condensador, que empieza descargado, consta de dos placas metálicas circulares de radio $a$, separadas una distancia $d$ ($d\ll a$) y con vacío entre ellas. Desprecia los efectos de borde: el campo eléctrico es uniforme entre las placas y nulo fuera de ellas. Supón el límite cuasiestático.

(a) Calcula la capacitancia $C$ del condensador.

(b) Calcula la corriente eléctrica en el circuito en función del tiempo para $t>0$.

(c) Calcula el vector campo magnético $\mathbf B$ en los bordes laterales de la región entre las placas en función del tiempo para $t>0$.

(d) Calcula el vector de Poynting y la energía electromagnética que entra por unidad de tiempo a la región entre las placas mientras el condensador se carga.

# pistas

(a) Relaciona el campo entre las placas con la carga, y la diferencia de potencial con el campo.

(b) Suma las caídas de voltaje en el circuito. La corriente es $I=dq/dt$.

(c) Entre las placas no hay corriente de conducción. Usa la ley de Ampère-Maxwell en un círculo de radio $a$.

(d) $\mathbf S=\mathbf E\times\mathbf B/\mu_0$. ¿Hacia dónde apunta en el borde? La energía entra por la superficie lateral, de área $2\pi ad$.

# resultados

(a) $C=\dfrac{\varepsilon_0\pi a^2}d$

(b) $I(t)=\dfrac VRe^{-t/RC}$

(c) $\mathbf B=\dfrac{\mu_0V}{2\pi aR}e^{-t/RC}\,\hat\varphi$, con $\hat z$ en el sentido de la corriente.

(d) En el borde, el vector de Poynting apunta hacia el eje:

$$\mathbf S=-\frac{V^2}{2\pi adR}e^{-t/RC}\allowbreak\left(1-e^{-t/RC}\right)\hat r$$

La energía que entra por unidad de tiempo es:

$$P=\frac{V^2}Re^{-t/RC}\left(1-e^{-t/RC}\right)$$

# solución

(a) **Campo.** Con carga $q$ en una placa y $-q$ en la otra, la ley de Gauss da un campo uniforme:

$$E=\frac\sigma{\varepsilon_0}=\frac q{\varepsilon_0\pi a^2}$$

**Capacitancia.** La diferencia de potencial entre las placas es $Ed$:

$$C=\frac q{Ed}=\frac{\varepsilon_0\pi a^2}d$$

(b) **Ley de Kirchhoff.** El voltaje de la batería se reparte entre la resistencia y el condensador:

$$V=R\frac{dq}{dt}+\frac qC$$

Separamos variables:

$$\frac{dq}{CV-q}=\frac{dt}{RC}$$

Integramos desde $q=0$ en $t=0$:

$$-\ln\frac{CV-q}{CV}=\frac t{RC}$$

$$q(t)=CV\left(1-e^{-t/RC}\right)$$

**Corriente.** Derivamos la carga:

$$I(t)=\frac{dq}{dt}=\frac VRe^{-t/RC}$$

(c) **Ley de Ampère-Maxwell.** Entre las placas solo hay corriente de desplazamiento. En un círculo de radio $a$, coaxial con las placas:

$$\oint\mathbf B\cdot d\boldsymbol\ell=\mu_0\varepsilon_0\frac{d\Phi_E}{dt}$$

El flujo eléctrico es $\Phi_E=E\pi a^2=q/\varepsilon_0$, así que el lado derecho vale $\mu_0\,dq/dt=\mu_0I$:

$$2\pi aB=\mu_0I(t)$$

**Dirección.** Tomamos $\hat z$ en el sentido de la corriente, de la placa positiva a la negativa. Por la regla de la mano derecha, $\mathbf B$ gira en el sentido de $\hat\varphi$:

$$\mathbf B=\frac{\mu_0V}{2\pi aR}e^{-t/RC}\,\hat\varphi$$

(d) **Campo eléctrico.** Con la carga de (b), $E=\dfrac q{Cd}$:

$$\mathbf E=\frac Vd\left(1-e^{-t/RC}\right)\hat z$$

**Vector de Poynting.** Como $\hat z\times\hat\varphi=-\hat r$, en el borde apunta hacia dentro:

$$\mathbf S=\frac{\mathbf E\times\mathbf B}{\mu_0}$$

$$\mathbf S=-\frac{V^2}{2\pi adR}e^{-t/RC}\allowbreak\left(1-e^{-t/RC}\right)\hat r$$

**Potencia.** $\mathbf S$ es paralelo a las placas y no las atraviesa. Toda la energía entra por la superficie lateral, de área $2\pi ad$:

$$P=|\mathbf S|\,2\pi ad=\frac{V^2}Re^{-t/RC}\left(1-e^{-t/RC}\right)$$

**Comprobación.** La energía guardada en el condensador es $U=q^2/2C$, y aumenta al ritmo $\dfrac{dU}{dt}=\dfrac qCI$. Con la carga y la corriente de (b), es la misma $P$.
