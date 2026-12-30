---
title: Resistencia y capacitancia de un cilindro hueco
topics: [electrostatica, circuitos]
---

# pt

Um cilindro de altura $h$ e raio externo $b$ é feito de um material com condutividade elétrica $\sigma$ e permissividade elétrica $\epsilon$. O cilindro é furado ao longo de seu eixo de forma que seu raio interno é $a$. Um material de alta condutividade elétrica preenche o furo central do cilindro e forma também uma casca cilíndrica em torno da sua borda externa, formando os contatos elétricos do cilindro, conforme ilustra a figura abaixo. Considere $h\gg b$, de modo que os efeitos de borda podem ser desprezados. Aplica-se uma diferença de potencial elétrico $V_0$ entre esses contatos (tome $V=0$ na superfície externa do cilindro).

![Cilindro de altura h com raio interno a e raio externo b. Uma bateria de tensão V0 liga o contato central à superfície externa](em1-cilindro.svg)

(a) Mostre que, no regime estacionário $\big(\frac{\partial\rho}{\partial t}=0\big)$, a densidade de carga no interior do meio condutor homogêneo é nula.

(b) Mostre que, nesse caso, o potencial elétrico obedece à equação de Laplace e obtenha o vetor campo elétrico $\vec E(\vec r)$ no interior do cilindro.

(c) Calcule a carga livre total acumulada na superfície do contato interno (raio $a$) e a capacitância entre os dois contatos elétricos.

(d) Calcule a resistência elétrica entre esses dois contatos elétricos.

# es

Un cilindro de altura $h$ y radio externo $b$ está hecho de un material con conductividad eléctrica $\sigma$ y permitividad eléctrica $\epsilon$. El cilindro está perforado a lo largo de su eje, de modo que su radio interno es $a$. Un material de alta conductividad eléctrica llena el agujero central del cilindro y forma también una capa cilíndrica alrededor de su borde externo: son los contactos eléctricos del cilindro, como ilustra la figura. Considera $h\gg b$, de modo que se pueden despreciar los efectos de borde. Se aplica una diferencia de potencial eléctrico $V_0$ entre esos contactos (toma $V=0$ en la superficie externa del cilindro).

![Cilindro de altura h con radio interno a y radio externo b. Una batería de tensión V0 conecta el contacto central con la superficie externa](em1-cilindro.svg)

(a) Muestra que, en el régimen estacionario $\big(\frac{\partial\rho}{\partial t}=0\big)$, la densidad de carga en el interior del medio conductor homogéneo es nula.

(b) Muestra que, en ese caso, el potencial eléctrico obedece la ecuación de Laplace y obtén el vector campo eléctrico $\vec E(\vec r)$ en el interior del cilindro.

(c) Calcula la carga libre total acumulada en la superficie del contacto interno (radio $a$) y la capacitancia entre los dos contactos eléctricos.

(d) Calcula la resistencia eléctrica entre esos dos contactos eléctricos.

# pistas

(a) Combina la ecuación de continuidad, la ley de Ohm $\vec J=\sigma\vec E$ y la ley de Gauss.

(b) Por simetría, $V$ depende solo de $r$: $\dfrac1r\dfrac d{dr}\bigg(r\dfrac{dV}{dr}\bigg)=0$.

(c) Dentro del contacto $\vec E=0$. Aplica la ley de Gauss a un cilindro de radio apenas mayor que $a$.

(d) La corriente es el flujo de $\vec J$ a través de un cilindro de radio $r$. ¿Depende de $r$?

# resultados

(a) Tu respuesta debe incluir $\nabla\cdot\vec J=0$ y $\nabla\cdot\vec J=\sigma\rho/\epsilon$.

(b) $\vec E=\dfrac{V_0}{r\ln(b/a)}\,\hat r$

(c) $Q=\dfrac{2\pi\epsilon hV_0}{\ln(b/a)}$ y $C=\dfrac{2\pi\epsilon h}{\ln(b/a)}$

(d) $R=\dfrac{\ln(b/a)}{2\pi\sigma h}$

# solución

(a) **Continuidad.** En régimen estacionario:

$$\nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}=0$$

**Ohm y Gauss.** En un medio homogéneo $\sigma$ y $\epsilon$ son constantes:

$$\nabla\cdot\vec J=\sigma\,\nabla\cdot\vec E=\frac{\sigma\rho}\epsilon$$

$$\frac{\sigma\rho}\epsilon=0\;\Rightarrow\;\rho=0$$

(b) **Ecuación de Laplace.** En régimen estacionario $\vec E=-\nabla V$. Con $\rho=0$:

$$\nabla\cdot\vec E=-\nabla^2V=0$$

**Solución.** Como $h\gg b$, $V$ depende solo de $r$:

$$\frac1r\frac d{dr}\bigg(r\frac{dV}{dr}\bigg)=0\;\Rightarrow\;r\frac{dV}{dr}=A$$

$$V(r)=A\ln r+B$$

**Condiciones.** $V(b)=0$ da $B=-A\ln b$. $V(a)=V_0$ da $A\ln(a/b)=V_0$:

$$V(r)=V_0\,\frac{\ln(b/r)}{\ln(b/a)}$$

**Campo.**

$$\vec E=-\frac{dV}{dr}\,\hat r=\frac{V_0}{r\ln(b/a)}\,\hat r$$

(c) **Carga.** Dentro del contacto no hay campo. En un cilindro de radio apenas mayor que $a$, la ley de Gauss para la carga libre da:

$$Q=\epsilon E(a)\cdot2\pi ah$$

$$Q=\epsilon\,\frac{V_0}{a\ln(b/a)}\,2\pi ah=\frac{2\pi\epsilon hV_0}{\ln(b/a)}$$

**Capacitancia.**

$$C=\frac Q{V_0}=\frac{2\pi\epsilon h}{\ln(b/a)}$$

(d) **Corriente.** A través de un cilindro de radio $r$:

$$I=\sigma E\cdot2\pi rh=\frac{2\pi\sigma hV_0}{\ln(b/a)}$$

No depende de $r$, como exige el régimen estacionario.

**Resistencia.**

$$R=\frac{V_0}I=\frac{\ln(b/a)}{2\pi\sigma h}$$

**Comprobación.** $RC=\epsilon/\sigma$ no depende de la geometría: es el tiempo en que el cilindro se descarga por sí solo al desconectar la batería.
