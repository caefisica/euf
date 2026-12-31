---
title: Partícula en un aro que gira
topics: [lagrange]
---

# pt

Uma partícula de massa $m$ pode se mover sem atrito num aro de raio $R$, como mostrado na figura abaixo. O aro gira com velocidade angular constante $\omega$ em torno do eixo vertical, como mostra a figura abaixo. Considere a aceleração da gravidade $g$.

![Aro vertical de raio R que gira com velocidade angular ω em torno do seu diâmetro vertical. A partícula m está a um ângulo θ medido desde o ponto mais baixo](mc2-aro.svg)

(a) Determine a energia cinética da partícula em função de $\theta$, $\dot\theta$, $R$, $m$ e $\omega$.

(b) Determine a lagrangiana da partícula, adotando energia potencial nula no ponto correspondente a $\theta=0$.

(c) Determine a equação de movimento da partícula.

(d) Determine os pontos de equilíbrio.

# es

Una partícula de masa $m$ se puede mover sin fricción en un aro de radio $R$, como muestra la figura. El aro gira con velocidad angular constante $\omega$ alrededor del eje vertical. Considera la aceleración de la gravedad $g$.

![Aro vertical de radio R que gira con velocidad angular ω alrededor de su diámetro vertical. La partícula m está a un ángulo θ medido desde el punto más bajo](mc2-aro.svg)

(a) Determina la energía cinética de la partícula en función de $\theta$, $\dot\theta$, $R$, $m$ y $\omega$.

(b) Determina la lagrangiana de la partícula, con energía potencial nula en el punto que corresponde a $\theta=0$.

(c) Determina la ecuación de movimiento de la partícula.

(d) Determina los puntos de equilibrio.

# pistas

(a) La velocidad a lo largo del aro y la del giro son perpendiculares. ¿A qué distancia del eje está la partícula?

(b) La altura sobre el punto más bajo es $R(1-\cos\theta)$.

(c) Usa $\dfrac d{dt}\dfrac{\partial\mathcal L}{\partial\dot\theta}=\dfrac{\partial\mathcal L}{\partial\theta}$.

(d) En el equilibrio $\ddot\theta=0$. Un producto se anula si se anula uno de sus factores.

# resultados

(a) $T=\dfrac12mR^2\big(\dot\theta^2+\omega^2\sin^2\theta\big)$

(b) $\begin{aligned}\mathcal L={}&\tfrac12mR^2\big(\dot\theta^2+\omega^2\sin^2\theta\big)\\&-mgR(1-\cos\theta)\end{aligned}$

(c) $\ddot\theta=\bigg(\omega^2\cos\theta-\dfrac gR\bigg)\sin\theta$

(d) $\theta=0$ y $\theta=\pi$ siempre

Si $\omega^2>g/R$, también $\cos\theta=\dfrac g{\omega^2R}$, uno a cada lado del eje

# solución

(a) **Dos componentes de la velocidad.** A lo largo del aro vale $R\dot\theta$. Por el giro, la partícula describe un círculo de radio $R\sin\theta$ y su velocidad es $\omega R\sin\theta$, perpendicular al plano del aro. Se suman los cuadrados:

$$T=\frac12mR^2\big(\dot\theta^2+\omega^2\sin^2\theta\big)$$

(b) **Energía potencial.** La altura sobre $\theta=0$ es $R-R\cos\theta$:

$$U=mgR(1-\cos\theta)$$

**Lagrangiana.** $\mathcal L=T-U$:

$$\begin{aligned}\mathcal L={}&\tfrac12mR^2\big(\dot\theta^2+\omega^2\sin^2\theta\big)\\&-mgR(1-\cos\theta)\end{aligned}$$

(c) **Derivadas.**

$$\frac d{dt}\frac{\partial\mathcal L}{\partial\dot\theta}=mR^2\ddot\theta$$

$$\frac{\partial\mathcal L}{\partial\theta}=mR^2\omega^2\sin\theta\cos\theta-mgR\sin\theta$$

**Se igualan y se divide entre $mR^2$.**

$$\ddot\theta=\bigg(\omega^2\cos\theta-\frac gR\bigg)\sin\theta$$

(d) **Condición de equilibrio.** Con $\ddot\theta=0$:

$$\bigg(\omega^2\cos\theta-\frac gR\bigg)\sin\theta=0$$

**Primer factor nulo.** $\sin\theta=0$ da $\theta=0$, el punto más bajo, y $\theta=\pi$, el más alto.

**Segundo factor nulo.**

$$\cos\theta_e=\frac g{\omega^2R}$$

Como $\cos\theta_e<1$ fuera del punto más bajo, solo existe si $\omega^2>g/R$. Hay dos posiciones, una a cada lado del eje.

**Estabilidad.** El punto más alto es inestable. El más bajo es estable mientras $\omega^2<g/R$. Al pasar ese valor se vuelve inestable, y aparecen las dos posiciones $\pm\theta_e$, que son estables.
