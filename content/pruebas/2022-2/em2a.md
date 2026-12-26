---
title: Corriente de desplazamiento al cargar un capacitor
topics: [maxwell]
paper: false
---
# pt
Um capacitor de placas paralelas é constituído por dois discos de raio $R$ separados por uma distância $d\ll R$. O capacitor é carregado, com a sua carga $q(t)=q_0(1-e^{-2t/\tau})$ sendo distribuída de forma uniforme nos discos. Qual é a corrente de deslocamento $i_d$ em função do tempo?

- [x] $i_d=\dfrac{2q_0}{\tau}e^{-2t/\tau}$
- [ ] $i_d=\dfrac{q_0}{\tau}e^{-2t/\tau}$
- [ ] $i_d=\dfrac{2q_0}{\tau}e^{-t/\tau}$
- [ ] $i_d=\dfrac{q_0}{\tau}e^{-t/\tau}$
- [ ] $i_d=\dfrac{q_0}{2\tau}e^{-2t/\tau}$

# es
Un capacitor de placas paralelas está formado por dos discos de radio $R$ separados por una distancia $d\ll R$. El capacitor se carga, y su carga $q(t)=q_0(1-e^{-2t/\tau})$ se distribuye de manera uniforme en los discos. ¿Cuál es la corriente de desplazamiento $i_d$ en función del tiempo?

# pistas
1. La corriente de desplazamiento es $i_d=\epsilon_0\dfrac{\dd\Phi_E}{\dd t}$.
2. Entre las placas el campo es uniforme, $E=\dfrac{q}{\epsilon_0\pi R^2}$. Multiplícalo por el área y mira qué se cancela.

# solución
Como $d\ll R$, el campo entre los discos es uniforme y vale $E=\dfrac{q}{\epsilon_0\pi R^2}$. Su flujo por el área de los discos es

$$\Phi_E=E\,\pi R^2=\frac{q(t)}{\epsilon_0}$$

Entonces la corriente de desplazamiento es igual a la corriente que carga las placas:

$$i_d=\epsilon_0\frac{\dd\Phi_E}{\dd t}=\frac{\dd q}{\dd t}$$

$$i_d=\frac{2q_0}{\tau}e^{-2t/\tau}$$

**Comprobación.** La integral de $i_d$ desde $t=0$ hasta infinito es $\dfrac{2q_0}\tau\cdot\dfrac\tau2=q_0$, la carga final del capacitor.

**Error común.** Al derivar la exponencial hay que bajar el factor $2/\tau$, no solo $1/\tau$. Y el exponente no cambia.
