---
title: Disco hueco que gira
topics: [electrostatica, magnetostatica]
---

# pt

Considere um disco vazado muito fino, com raio interno $r_1$ e raio externo $r_2$, deitado sobre o plano $xy$ e com o eixo centrado em $z=0$ (conforme ilustrado na figura 1).

![Disco vazado no plano xy, com raio interno r₁ e raio externo r₂, e o eixo z pelo centro](em2-disco.svg)

O anel tem densidade superficial de carga dada por:

$$\sigma(r)=\frac{\sigma_0}r,$$

onde $r=\sqrt{x^2+y^2}$.

(a) Encontre o campo elétrico $\vec E(x=y=0,z)$ sobre o eixo $z$;

(b) Suponha agora que o anel comece a girar com velocidade angular $\omega_0$. Encontre a densidade de corrente $\vec J_s=\sigma\vec v$, onde $\vec v$ é a velocidade linear;

(c) Encontre o campo magnético $\vec H(x=y=0,z)$ sobre o eixo $z$, gerado pela densidade de corrente $\vec J_s$.

# es

Considera un disco hueco muy delgado, de radio interno $r_1$ y radio externo $r_2$, apoyado sobre el plano $xy$ y con el eje centrado en $z=0$ (como se ve en la figura 1).

![Disco hueco en el plano xy, con radio interno r₁ y radio externo r₂, y el eje z por el centro](em2-disco.svg)

El anillo tiene una densidad superficial de carga dada por:

$$\sigma(r)=\frac{\sigma_0}r,$$

donde $r=\sqrt{x^2+y^2}$.

(a) Encuentra el campo eléctrico $\vec E(x=y=0,z)$ sobre el eje $z$;

(b) Supón ahora que el anillo empieza a girar con velocidad angular $\omega_0$. Encuentra la densidad de corriente $\vec J_s=\sigma\vec v$, donde $\vec v$ es la velocidad lineal;

(c) Encuentra el campo magnético $\vec H(x=y=0,z)$ sobre el eje $z$, generado por la densidad de corriente $\vec J_s$.

# pistas

(a) Divide el disco en anillos de radio $r$ y ancho $dr$. Por simetría solo queda la componente $z$.

(b) En un giro alrededor de $z$, $\vec v=\omega_0r\,\hat\phi$.

(c) Cada anillo es una espira con corriente $dI=J_s\,dr$. Usa el campo de una espira en su eje.

# resultados

(a) $\vec E=\dfrac{\sigma_0}{2\epsilon_0z}\bigg[\dfrac{r_2}{R_2}-\dfrac{r_1}{R_1}\bigg]\hat z$, con $R_i=\sqrt{r_i^2+z^2}$

(b) $\vec J_s=\sigma_0\omega_0\,\hat\phi$ para $r_1<r<r_2$

(c) Solo hay componente $z$. Con los mismos $R_i$:

$$H_z=\frac{\sigma_0\omega_0}2\bigg[\ln\frac{r_2+R_2}{r_1+R_1}-\frac{r_2}{R_2}+\frac{r_1}{R_1}\bigg]$$

# solución

(a) **Un anillo.** El anillo de radio $r$ y ancho $dr$ tiene carga:

$$dq=\sigma\,2\pi r\,dr=2\pi\sigma_0\,dr$$

Todos sus puntos están a la distancia $\sqrt{r^2+z^2}$ del punto del eje. Las componentes perpendiculares a $z$ se cancelan, y la componente $z$ lleva el factor $z/\sqrt{r^2+z^2}$:

$$dE_z=\frac{dq}{4\pi\epsilon_0}\frac z{(r^2+z^2)^{3/2}}$$

$$dE_z=\frac{\sigma_0z}{2\epsilon_0}\frac{dr}{(r^2+z^2)^{3/2}}$$

**Integral.** Con $r=|z|\tan u$:

$$\int\frac{dr}{(r^2+z^2)^{3/2}}=\frac1{z^2}\int\cos u\,du$$

$$\int\frac{dr}{(r^2+z^2)^{3/2}}=\frac r{z^2\sqrt{r^2+z^2}}$$

**Suma de los anillos.** Entre $r_1$ y $r_2$:

$$\vec E=\frac{\sigma_0}{2\epsilon_0z}\bigg[\frac{r_2}{\sqrt{r_2^2+z^2}}-\frac{r_1}{\sqrt{r_1^2+z^2}}\bigg]\hat z$$

**Comprobación.** Lejos del disco, $r_i/\sqrt{r_i^2+z^2}\approx r_i/|z|$. La carga total es $Q=2\pi\sigma_0(r_2-r_1)$, y para $z>0$ queda $E_z\approx Q/4\pi\epsilon_0z^2$, el campo de una carga puntual. En el centro, $z\to0$, el campo se anula, como pide la simetría.

(b) El giro es alrededor de $z$, así que $\vec v=\omega_0r\,\hat\phi$:

$$\vec J_s=\frac{\sigma_0}r\,\omega_0r\,\hat\phi=\sigma_0\omega_0\,\hat\phi$$

La densidad de corriente es la misma en todo el anillo $r_1<r<r_2$, y es cero fuera de él.

(c) **Una espira.** El anillo de ancho $dr$ lleva la corriente $dI=J_s\,dr=\sigma_0\omega_0\,dr$. Por la ley de Biot-Savart, el campo de una espira de radio $r$ en su eje es:

$$dH_z=\frac{dI}2\frac{r^2}{(r^2+z^2)^{3/2}}$$

**Integral.** Se escribe $r^2=(r^2+z^2)-z^2$:

$$\begin{aligned}\int\frac{r^2\,dr}{(r^2+z^2)^{3/2}}={}&\int\frac{dr}{\sqrt{r^2+z^2}}\\&-\int\frac{z^2\,dr}{(r^2+z^2)^{3/2}}\end{aligned}$$

La primera integral es $\ln(r+\sqrt{r^2+z^2})$. La segunda se calculó en (a) y da $r/\sqrt{r^2+z^2}$.

**Suma de las espiras.** Con $R_i=\sqrt{r_i^2+z^2}$:

$$\vec H=\frac{\sigma_0\omega_0}2\bigg[\ln\frac{r_2+R_2}{r_1+R_1}-\frac{r_2}{R_2}+\frac{r_1}{R_1}\bigg]\hat z$$

**Comprobación.** En el centro, $R_i=r_i$ y queda $H=\frac{\sigma_0\omega_0}2\ln\frac{r_2}{r_1}$, igual que al sumar directamente $dI/2r$, el campo en el centro de cada espira.
