---
title: Capacitor de discos que se carga
topics: [maxwell]
paper: false
---
# pt
Um capacitor de placas paralelas é constituído por dois discos de raio $R$ separados por uma distância $d\ll R$. O capacitor é então carregado, com a sua carga $q(t)=q_0(1-e^{-t/\tau})$ sendo distribuída de forma uniforme nos discos. Qual é a corrente de deslocamento $i_d$ em função do tempo?

- [x] $i_d=\dfrac{q_0}{\tau}e^{-t/\tau}$
- [ ] $i_d=\dfrac{q_0}{\tau}e^{-2t/\tau}$
- [ ] $i_d=\dfrac{2q_0}{\tau}e^{-t/\tau}$
- [ ] $i_d=\dfrac{2q_0}{\tau}e^{-2t/\tau}$
- [ ] $i_d=\dfrac{q_0}{2\tau}e^{-2t/\tau}$

# es
Un capacitor de placas paralelas está formado por dos discos de radio $R$ separados por una distancia $d\ll R$. El capacitor se carga luego, y su carga $q(t)=q_0(1-e^{-t/\tau})$ se distribuye de manera uniforme en los discos. ¿Cuál es la corriente de desplazamiento $i_d$ en función del tiempo?

# pistas
1. La corriente de desplazamiento es $i_d=\epsilon_0\dfrac{\dd\Phi_E}{\dd t}$.
2. Entre las placas el campo es uniforme, $E=\dfrac{q}{\epsilon_0\pi R^2}$. Multiplícalo por el área y mira qué se cancela.

# errores

1. Cambia el exponente. Derivar $e^{-t/\tau}$ baja el factor $1/\tau$, pero la exponencial queda igual.
2. Le sobra el $2$. De $e^{-t/\tau}$ baja solo el factor $1/\tau$.
3. Es la derivada de una carga con $e^{-2t/\tau}$. Aquí el exponente es $-t/\tau$.
4. Cambia el exponente y divide entre $2$. En $t=0$ la corriente es $q_0/\tau$, no la mitad.

# solución
La corriente de desplazamiento es el término que Maxwell agregó a la ley de Ampère. Depende del flujo eléctrico $\Phi_E$ que cambia en el tiempo:

$$i_d=\epsilon_0\frac{\dd\Phi_E}{\dd t}$$

**El campo.** Como $d\ll R$, podemos ignorar los bordes y tomar un campo uniforme entre los discos. La densidad de carga es $\sigma=q/(\pi R^2)$, y la ley de Gauss da

$$E=\frac{\sigma}{\epsilon_0}=\frac{q}{\epsilon_0\pi R^2}$$

**El flujo.** El campo es perpendicular a los discos, de área $\pi R^2$:

$$\Phi_E=E\,\pi R^2=\frac{q(t)}{\epsilon_0}$$

**La corriente.** Al reemplazar el flujo, $\epsilon_0$ se cancela y queda la corriente que carga las placas:

$$i_d=\epsilon_0\,\frac{1}{\epsilon_0}\frac{\dd q}{\dd t}=\frac{\dd q}{\dd t}$$

Derivamos $q(t)=q_0-q_0e^{-t/\tau}$. El primer término es constante, y el exponente aporta un factor $-1/\tau$:

$$i_d=-q_0\left(-\frac1\tau\right)e^{-t/\tau}=\frac{q_0}{\tau}e^{-t/\tau}$$

**Comprobación.** La integral de $i_d$ desde $t=0$ hasta infinito es $\dfrac{q_0}\tau\cdot\tau=q_0$, la carga final del capacitor.

**Error común.** Derivar no cambia el exponente: si la carga lleva $e^{-t/\tau}$, la corriente también.
