---
title: Energía en el espacio de un alambre cortado
topics: [maxwell]
---

# pt

Considere o arranjo hipotético ilustrado na figura abaixo, em que um fio sólido de raio $a$ estendido ao longo do eixo $z$ conduz uma corrente elétrica $I$, uniformemente distribuída sobre a sua seção transversal, que é mantida constante. A pequena lacuna no fio, de largura $w\ll a$, forma um capacitor de placas paralelas. A carga no capacitor é zero no instante $t=0$.

![Fio cilíndrico de raio a ao longo de z com uma lacuna de largura w. A corrente I vai no sentido de z e as faces da lacuna têm densidades +σ e −σ](em2-alambre.svg)

(a) Encontre o vetor campo elétrico na lacuna em função da distância $\rho$ a partir do eixo $z$ e do tempo $t$, além dos parâmetros $I$, $w$ e $a$. Despreze os efeitos de borda.

(b) Encontre o vetor campo magnético na lacuna em função de $\rho$ e $t$ e dos parâmetros $I$, $w$ e $a$.

(c) Calcule a densidade de energia eletromagnética $u_{em}$ e o vetor de Poynting na lacuna, indicando explicitamente a sua direção e o seu sentido.

(d) Determine a energia total $U_{em}$ na lacuna em função do tempo. Compare a taxa de variação de $U_{em}$ com o tempo e o fluxo de energia por unidade de tempo (fluxo de potência), obtido fazendo-se a integral de superfície do vetor de Poynting.

# es

Considera el arreglo hipotético de la figura, en el que un alambre sólido de radio $a$ extendido a lo largo del eje $z$ conduce una corriente eléctrica $I$, distribuida uniformemente en su sección transversal, que se mantiene constante. El pequeño espacio en el alambre, de ancho $w\ll a$, forma un condensador de placas paralelas. La carga en el condensador es cero en el instante $t=0$.

![Alambre cilíndrico de radio a a lo largo de z con un espacio de ancho w. La corriente I va en el sentido de z y las caras del espacio tienen densidades +σ y −σ](em2-alambre.svg)

(a) Halla el vector campo eléctrico en el espacio en función de la distancia $\rho$ al eje $z$ y del tiempo $t$, además de los parámetros $I$, $w$ y $a$. Desprecia los efectos de borde.

(b) Halla el vector campo magnético en el espacio en función de $\rho$ y $t$ y de los parámetros $I$, $w$ y $a$.

(c) Calcula la densidad de energía electromagnética $u_{em}$ y el vector de Poynting en el espacio, e indica explícitamente su dirección y su sentido.

(d) Determina la energía total $U_{em}$ en el espacio en función del tiempo. Compara la rapidez con que cambia $U_{em}$ con el flujo de energía por unidad de tiempo (flujo de potencia), que se obtiene con la integral de superficie del vector de Poynting.

# pistas

(a) La carga de las caras es $It$. Es un condensador de placas paralelas.

(b) No hay corriente en el espacio, pero $\vec E$ cambia con el tiempo. Usa la corriente de desplazamiento en un círculo de radio $\rho$.

(c) $u=\dfrac{\epsilon_0}2E^2+\dfrac{B^2}{2\mu_0}$ y $\vec S=\dfrac1{\mu_0}\vec E\times\vec B$.

(d) Integra $u$ en anillos de radio $\rho$. El flujo pasa por la superficie lateral, $\rho=a$.

# resultados

(a) $\vec E=\dfrac{It}{\pi\epsilon_0a^2}\,\hat z$, igual para todo $\rho<a$

(b) $\vec B=\dfrac{\mu_0I\rho}{2\pi a^2}\,\hat\varphi$, constante en el tiempo

(c) $u_{em}=\dfrac{\mu_0I^2}{2\pi^2a^4}\bigg[c^2t^2+\dfrac{\rho^2}4\bigg]$

$\vec S=-\dfrac{I^2t\,\rho}{2\pi^2\epsilon_0a^4}\,\hat\rho$, radial y hacia el eje

(d) $U_{em}=\dfrac{\mu_0wI^2}{2\pi a^2}\bigg[c^2t^2+\dfrac{a^2}8\bigg]$

$\dfrac{dU_{em}}{dt}=\dfrac{I^2wt}{\pi\epsilon_0a^2}$, igual a la potencia que entra por los lados

# solución

(a) **Carga.** La corriente es constante y $Q(0)=0$, así que $Q=It$ y:

$$\sigma=\frac{It}{\pi a^2}$$

**Campo.** Como $w\ll a$, es el de dos placas paralelas. La corriente deja carga positiva en la cara izquierda, y el campo va hacia $+z$:

$$\vec E=\frac\sigma{\epsilon_0}\,\hat z=\frac{It}{\pi\epsilon_0a^2}\,\hat z$$

No depende de $\rho$ ni de $w$.

(b) **Ampère-Maxwell.** En un círculo de radio $\rho<a$ dentro del espacio solo hay corriente de desplazamiento:

$$B\cdot2\pi\rho=\mu_0\epsilon_0\,\frac{dE}{dt}\,\pi\rho^2=\mu_0I\,\frac{\rho^2}{a^2}$$

$$\vec B=\frac{\mu_0I\rho}{2\pi a^2}\,\hat\varphi$$

Es el mismo campo que hay dentro del alambre.

(c) **Densidad de energía.**

$$u_{em}=\frac{\epsilon_0}2\,\frac{I^2t^2}{\pi^2\epsilon_0^2a^4}+\frac1{2\mu_0}\,\frac{\mu_0^2I^2\rho^2}{4\pi^2a^4}$$

Con $1/\epsilon_0=\mu_0c^2$:

$$u_{em}=\frac{\mu_0I^2}{2\pi^2a^4}\bigg[c^2t^2+\frac{\rho^2}4\bigg]$$

**Vector de Poynting.** $\hat z\times\hat\varphi=-\hat\rho$:

$$\vec S=\frac{EB}{\mu_0}(\hat z\times\hat\varphi)=-\frac{I^2t\,\rho}{2\pi^2\epsilon_0a^4}\,\hat\rho$$

Es radial y apunta hacia el eje: la energía entra por los lados.

(d) **Energía total.** Con $dV=w\,2\pi\rho\,d\rho$:

$$U_{em}=\frac{\mu_0wI^2}{\pi a^4}\int_0^a\bigg[c^2t^2+\frac{\rho^2}4\bigg]\rho\,d\rho$$

La integral vale $c^2t^2a^2/2+a^4/16$:

$$U_{em}=\frac{\mu_0wI^2}{2\pi a^2}\bigg[c^2t^2+\frac{a^2}8\bigg]$$

**Rapidez de cambio.** Con $\mu_0c^2=1/\epsilon_0$:

$$\frac{dU_{em}}{dt}=\frac{\mu_0wI^2c^2t}{\pi a^2}=\frac{I^2wt}{\pi\epsilon_0a^2}$$

**Potencia que entra.** La superficie lateral tiene área $2\pi aw$, y en ella $|\vec S|=\dfrac{I^2t}{2\pi^2\epsilon_0a^3}$:

$$P=2\pi aw\,\frac{I^2t}{2\pi^2\epsilon_0a^3}=\frac{I^2wt}{\pi\epsilon_0a^2}$$

Son iguales: toda la energía que gana el espacio entra por los lados. Es el teorema de Poynting.
