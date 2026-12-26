---
title: Campo dentro del conductor interno de un cable coaxial
topics: [magnetostatica]
paper: true
---
# pt
Um cabo coaxial é constituído por um cilindro condutor interno de raio $a$ envolto por uma casca cilíndrica externa condutora fina, coaxial ao cilindro interno e de raio $b>a$. O cilindro interno é percorrido por uma corrente $I$ uniformemente distribuída em sua seção reta. O cilindro externo é percorrido por uma corrente de mesma intensidade, uniformemente distribuída na sua superfície, mas que flui em sentido oposto à corrente no cilindro interno. Considerando que o eixo de simetria do cabo coaxial é o eixo $z$, qual é o campo magnético $\mathbf B$ na região $0<\rho<a$, no interior do condutor interno?

- [x] $\mathbf B=\dfrac{\mu_0I\rho}{2\pi a^2}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0I\rho}{4\pi a^2}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0I\rho^2}{2\pi a^3}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0Ia}{2\pi\rho^2}\hat\varphi$
- [ ] $\mathbf B=\dfrac{\mu_0Ia}{4\pi\rho^2}\hat\varphi$

# es
Un cable coaxial está formado por un cilindro conductor interno de radio $a$, rodeado por una cáscara cilíndrica conductora delgada, coaxial con él y de radio $b>a$. Por el cilindro interno circula una corriente $I$ distribuida de manera uniforme en su sección transversal. Por el cilindro externo circula una corriente de la misma intensidad, distribuida de manera uniforme en su superficie, pero en sentido opuesto a la del cilindro interno. El eje de simetría del cable es el eje $z$. ¿Cuál es el campo magnético $\mathbf B$ en la región $0<\rho<a$, dentro del conductor interno?

# pistas
1. Por simetría, el campo rodea el eje y solo depende de $\rho$. Usa la ley de Ampère.
2. Toma una circunferencia de radio $\rho$ centrada en el eje. La cáscara externa queda fuera de ella.
3. La corriente encerrada es proporcional al área encerrada.

# solución
Usamos la ley de Ampère con una circunferencia de radio $\rho< a$ centrada en el eje:

$$B\,(2\pi\rho)=\mu_0I_{\text{enc}}$$

La corriente es uniforme en la sección, así que la parte encerrada va con el área:

$$I_{\text{enc}}=I\,\frac{\pi\rho^2}{\pi a^2}=I\,\frac{\rho^2}{a^2}$$

Entonces

$$\mathbf B=\frac{\mu_0I\rho}{2\pi a^2}\,\hat\varphi$$

La corriente de la cáscara externa queda fuera de la circunferencia y no aporta.

**Comprobación.** En el eje el campo es cero. En $\rho=a$ vale $\mu_0I/2\pi a$, igual al de un hilo recto con toda la corriente.

**Error común.** Las opciones con $\rho$ en el denominador se hacen infinitas en el eje. Dentro de un conductor con corriente repartida eso no puede pasar.

**Un detalle del enunciado.** No dice hacia dónde va la corriente. La respuesta supone que en el cilindro interno fluye en el sentido de $+\hat z$.
