---
title: Partícula que baja un escalón de potencial
topics: [cuantos]
paper: true
---
# pt
Considere o potencial degrau de altura $V_0$ mostrado na figura. Uma partícula com energia total $E=2V_0$ e momento linear $\hbar k$ move-se da região I para a região II incidindo na interface ($x=0$) a partir da esquerda ($x<0$).

![Gráfico de V(x). Na região I, à esquerda de x = 0, o potencial vale V0. Na região II, à direita, vale zero.](escalon.svg)

Na interface entre as regiões I e II ($x=0$), o coeficiente de reflexão $R$ é:

- [x] $\left(\dfrac{1-\sqrt2}{1+\sqrt2}\right)^2$
- [ ] $\left(\dfrac{1+\sqrt2}{1-\sqrt2}\right)^2$
- [ ] $0$.
- [ ] $\left(\dfrac{1-\sqrt2}{2}\right)^2$
- [ ] $\dfrac{4\sqrt2}{1+\sqrt2}$

# es
Considera el potencial escalón de altura $V_0$ que muestra la figura. Una partícula con energía total $E=2V_0$ y momento lineal $\hbar k$ se mueve de la región I a la región II e incide en la interfaz ($x=0$) desde la izquierda ($x<0$).

![Gráfico de V(x). En la región I, a la izquierda de x = 0, el potencial vale V0. En la región II, a la derecha, vale cero.](escalon.svg)

En la interfaz entre las regiones I y II ($x=0$), el coeficiente de reflexión $R$ es:

# pistas
1. Halla el número de onda en cada región a partir de la energía cinética, $E-V$. En la región I no es $2V_0$.
2. En $x=0$ son continuas $\psi$ y $\psi'$. A la izquierda hay onda incidente y reflejada; a la derecha, solo transmitida.
3. El resultado general es $R=\left(\dfrac{k_1-k_2}{k_1+k_2}\right)^2$. Solo importa la razón $k_2/k_1$.

# errores

1. Es la fracción invertida. Vale unos $34$, y un coeficiente de reflexión no puede pasar de $1$.
2. Es el resultado clásico. La onda se refleja en parte cuando su número de onda cambia de golpe, también al bajar un escalón.
3. El denominador es incorrecto. Debe ser la suma de los dos números de onda, $k_1+k_2=(1+\sqrt2)k_1$, no $2k_1$.
4. Vale unos $2{,}3$, más que $1$. Se parece al coeficiente de transmisión, $\frac{4\sqrt2}{(1+\sqrt2)^2}$, sin el cuadrado.

# solución
**Los números de onda.** En cada región la energía cinética es $E-V$. En I el potencial es $V_0$, y en II es cero:

$$E-V_0=V_0,\qquad E-0=2V_0$$

Con $k=\sqrt{2m(E-V)}/\hbar$:

$$k_1=\frac{\sqrt{2mV_0}}\hbar=k,\qquad k_2=\frac{\sqrt{2m(2V_0)}}\hbar=\sqrt2\,k$$

**Las ondas.** En I hay una onda que llega, con amplitud 1, y una reflejada, con amplitud $r$. En II solo hay una transmitida, porque nada viene desde la derecha:

$$\psi_I=\ee^{ik_1x}+r\,\ee^{-ik_1x},\qquad\psi_{II}=t\,\ee^{ik_2x}$$

**Las condiciones en $x=0$.** El salto del potencial es finito, y $\psi$ y $\psi'$ son continuas:

$$1+r=t,\qquad k_1(1-r)=k_2t$$

Se pone $t=1+r$ en la segunda:

$$k_1-k_1r=k_2+k_2r\quad\Rightarrow\quad r=\frac{k_1-k_2}{k_1+k_2}$$

**El coeficiente.** El factor $k$ se cancela. Como las ondas incidente y reflejada tienen la misma velocidad, $R=|r|^2$:

$$R=\left(\frac{1-\sqrt2}{1+\sqrt2}\right)^2\approx0{,}03$$

**Comprobación.** La transmisión lleva el cociente de velocidades. Con $t=1+r=\dfrac2{1+\sqrt2}$:

$$T=\frac{k_2}{k_1}t^2=\frac{4\sqrt2}{(1+\sqrt2)^2}\approx0{,}97$$

$R+T=1$, como debe ser.

**Error común.** Responder $R=0$, porque una partícula clásica no rebota al bajar un escalón. La onda sí se refleja en parte cuando su número de onda cambia de golpe.
