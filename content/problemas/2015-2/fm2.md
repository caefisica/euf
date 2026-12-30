---
title: Osciladores de Planck
topics: [cuantos]
---

# pt

Considere uma partícula não relativística, de massa $m$, executando um movimento harmônico simples com frequência $\nu$.

(a) Determine, em termos de $\nu$, os níveis de energia $E$ permitidos para esta partícula a partir da regra de quantização de Bohr-Sommerfeld $\oint p_q\,dq=nh$.

(b) Considere um sistema contendo um grande número destas partículas em equilíbrio térmico. A partir dos níveis de energia permitidos para cada partícula, determinados no ítem anterior, calcule a energia total média $\langle E\rangle$, onde $P(E_n)=Ae^{-E_n/k_BT}$ é a função de distribuição.

# es

Considera una partícula no relativista, de masa $m$, que realiza un movimiento armónico simple con frecuencia $\nu$.

(a) Determina, en términos de $\nu$, los niveles de energía $E$ permitidos para esta partícula a partir de la regla de cuantización de Bohr-Sommerfeld $\oint p_q\,dq=nh$.

(b) Considera un sistema con un gran número de estas partículas en equilibrio térmico. A partir de los niveles de energía permitidos para cada partícula, determinados en el ítem anterior, calcula la energía total media $\langle E\rangle$, donde $P(E_n)=Ae^{-E_n/k_BT}$ es la función de distribución.

# pistas

(a) En el plano $(q,p)$, la energía constante dibuja una elipse. La integral $\oint p\,dq$ es su área, $\pi$ por el producto de los semiejes.

(b) Normaliza $P(E_n)$ con una serie geométrica. La media sale de derivar esa serie respecto de $\beta=1/k_BT$.

# resultados

(a) $E_n=nh\nu$, con $n=0,1,2,\dots$

(b) $\langle E\rangle=\dfrac{h\nu}{e^{h\nu/k_BT}-1}$ por partícula; para $N$ partículas, $N\langle E\rangle$

# solución

(a) **Órbita en el plano $(q,p)$.** Con $\omega=2\pi\nu$:

$$E=\frac{p^2}{2m}+\frac12m\omega^2q^2$$

Es una elipse con estos semiejes:

$$p_{\max}=\sqrt{2mE},\qquad q_{\max}=\sqrt{\frac{2E}{m\omega^2}}$$

**Cuantización.** La integral es el área de la elipse:

$$\oint p\,dq=\pi\,p_{\max}\,q_{\max}=\frac{2\pi E}\omega=\frac E\nu$$

Al igualarla a $nh$:

$$E_n=nh\nu,\qquad n=0,1,2,\dots$$

(b) **Normalización.** Con $x=h\nu/k_BT$, la suma de las probabilidades es 1:

$$A\sum_{n=0}^\infty e^{-nx}=\frac A{1-e^{-x}}=1$$

$$A=1-e^{-x}$$

**Media por partícula.**

$$\langle E\rangle=\sum_{n=0}^\infty E_nP(E_n)=h\nu A\sum_{n=0}^\infty n\,e^{-nx}$$

La suma es menos la derivada de la serie geométrica:

$$\sum_{n=0}^\infty n\,e^{-nx}=-\frac d{dx}\frac1{1-e^{-x}}=\frac{e^{-x}}{(1-e^{-x})^2}$$

Entonces:

$$\langle E\rangle=h\nu\,\frac{e^{-x}}{1-e^{-x}}=\frac{h\nu}{e^{h\nu/k_BT}-1}$$

Para $N$ partículas la energía total media es $N\langle E\rangle$.

**Comprobación.** A temperatura alta, $k_BT\gg h\nu$, queda $\langle E\rangle\approx k_BT$, el valor clásico. La mecánica cuántica da $E_n=(n+\frac12)h\nu$, que solo suma la constante $\frac12h\nu$ a la media; la regla de Bohr-Sommerfeld no la incluye.
