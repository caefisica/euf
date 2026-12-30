---
title: Equilibrio y oscilaciones de una partícula en un anillo
topics: [oscilaciones]
paper: true
---
# en
A particle of mass $m$ moves in two dimensions in a ring of radius $R$. In terms of plane polar coordinates $r$ and $\theta$, the equations of motion of the particle are given by

$$r=R\quad\text{and}\quad\ddot\theta+(a-b\cos\theta)\sin\theta=0,$$

where $a$ and $b$ are positive constants with $a\neq b$.

Consider only the angular motion of the particle, analyze the three statements below about this system, and choose the correct alternative.

I. The angle $\theta_0=0$ is a point of stable equilibrium of the particle, regardless of the values of the constants $a$ and $b$.

II. The frequency of small oscillations of the particle in the vicinity of the stable equilibrium point $\theta_0=\pi$ is $\omega=\sqrt{a+b}$.

III. For $a<b$, the angle $\theta_0=\arccos(a/b)$ is a point of equilibrium of the particle.

- [x] Only the statement III is correct.
- [ ] Only the statement I is correct.
- [ ] Only the statement II is correct.
- [ ] Only statements II and III are correct.
- [ ] Only statements I and III are correct.

# es
Una partícula de masa $m$ se mueve en dos dimensiones sobre un anillo de radio $R$. En coordenadas polares planas $r$ y $\theta$, sus ecuaciones de movimiento son

$$r=R\quad\text{y}\quad\ddot\theta+(a-b\cos\theta)\sin\theta=0,$$

donde $a$ y $b$ son constantes positivas y $a\neq b$.

Considera solo el movimiento angular de la partícula, analiza las tres afirmaciones y elige la alternativa correcta.

I. El ángulo $\theta_0=0$ es un punto de equilibrio estable de la partícula para cualquier valor de las constantes $a$ y $b$.

II. La frecuencia de las oscilaciones pequeñas de la partícula alrededor del punto de equilibrio estable $\theta_0=\pi$ es $\omega=\sqrt{a+b}$.

III. Si $a<b$, el ángulo $\theta_0=\arccos(a/b)$ es un punto de equilibrio de la partícula.

- [x] Solo la afirmación III es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones II y III son correctas.
- [ ] Solo las afirmaciones I y III son correctas.

# pistas
1. Hay equilibrio donde $\ddot\theta=0$.
2. Cerca de cada equilibrio, escribe $\theta=\theta_0+\varepsilon$ y quédate con el primer orden en $\varepsilon$.
3. Si queda $\ddot\varepsilon=-k\varepsilon$ con $k>0$, es estable. Si $k<0$, la partícula se aleja.

# errores
1. Cerca de $\theta=0$, $\ddot\theta=-(a-b)\theta$. Solo es estable si $a>b$, no siempre.
2. Cerca de $\theta=\pi$, $\ddot\varepsilon=+(a+b)\varepsilon$. La partícula se aleja: el equilibrio es inestable y no hay oscilaciones.
3. La III es correcta, pero la II no: el equilibrio en $\pi$ es inestable.
4. La III es correcta, pero la I no: si $a<b$, el equilibrio en $0$ es inestable.

# solución
Buscamos dónde se anula $\ddot\theta$ y estudiamos el movimiento cerca de cada punto.

**Puntos de equilibrio.** $(a-b\cos\theta)\sin\theta=0$ se cumple en $\theta=0$, en $\theta=\pi$ y, si $a<b$, donde $\cos\theta=a/b$.

**Afirmación I.** Cerca de $\theta=0$, $\sin\theta\approx\theta$ y $\cos\theta\approx1$:

$$\ddot\theta\approx-(a-b)\,\theta$$

Solo hay oscilación si $a>b$. Si $a<b$, la partícula se aleja. La afirmación es **falsa**.

**Afirmación II.** Con $\theta=\pi+\varepsilon$, $\sin\theta\approx-\varepsilon$ y $\cos\theta\approx-1$:

$$\ddot\varepsilon\approx+(a+b)\,\varepsilon$$

Como $a+b>0$, $\varepsilon$ crece de forma exponencial. El equilibrio es inestable y la afirmación es **falsa**.

**Afirmación III.** Si $a<b$, $a/b<1$ y existe un ángulo con $\cos\theta_0=a/b$. Ahí $a-b\cos\theta_0=0$, así que $\ddot\theta=0$. La afirmación es **correcta**.

**Comprobación.** Es la ecuación de una cuenta en un aro que gira con velocidad angular $\Omega$ alrededor de su diámetro vertical, con $a=g/R$ y $b=\Omega^2$. Con giro lento, la cuenta se queda abajo. Con giro rápido, sube hasta $\cos\theta_0=g/(\Omega^2R)$. Arriba, en $\theta=\pi$, nunca es estable.
