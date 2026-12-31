---
title: Partícula que choca con el extremo de una barra
topics: [cuerpo-rigido, muchas-particulas]
---

# pt

Uma partícula de massa $m$ colide com uma barra fina e homogênea inicialmente em repouso, de momento de inércia $I=Ml^2/12$ relativo ao seu centro de massa, sendo $M$ a sua massa e $l$ o seu comprimento. Antes da colisão, a partícula move-se perpendicularmente à barra com velocidade $v_0$. A partícula colide elasticamente com a extremidade da barra, conforme ilustra a figura ao lado.

![Barra vertical de massa M e comprimento l. Uma partícula de massa m se move para a direita, em x, com velocidade v0 em direção à extremidade inferior da barra](mc1-barra.svg)

(a) Escreva as equações que expressam as grandezas físicas conservadas na colisão.

(b) Determine o vetor velocidade de translação do centro de massa da barra imediatamente após a colisão.

(c) Determine o vetor velocidade angular de rotação da barra imediatamente após a colisão.

(d) Determine o vetor velocidade da partícula imediatamente após a colisão.

# es

Una partícula de masa $m$ choca con una barra fina y homogénea que está inicialmente en reposo. La barra tiene masa $M$, longitud $l$ y momento de inercia $I=Ml^2/12$ respecto a su centro de masa. Antes del choque, la partícula se mueve perpendicularmente a la barra con velocidad $v_0$. La partícula choca elásticamente con el extremo de la barra, como ilustra la figura.

![Barra vertical de masa M y longitud l. Una partícula de masa m se mueve hacia la derecha, en x, con velocidad v0 hacia el extremo inferior de la barra](mc1-barra.svg)

(a) Escribe las ecuaciones que expresan las magnitudes físicas que se conservan en el choque.

(b) Determina el vector velocidad de traslación del centro de masa de la barra inmediatamente después del choque.

(c) Determina el vector velocidad angular de rotación de la barra inmediatamente después del choque.

(d) Determina el vector velocidad de la partícula inmediatamente después del choque.

# pistas

(a) La barra está libre: no hay fuerzas externas. ¿Qué tres magnitudes se conservan en un choque elástico?

(b) Escribe $v$ y $\omega$ en función de la velocidad $V$ del centro de masa y ponlas en la energía.

(c) Combina el momento lineal y el angular: dan $\omega$ en función de $V$.

(d) Usa la conservación del momento lineal con la $V$ que hallaste.

# resultados

(a) Con $v$, $V$ y $\omega$ después del choque, y el momento angular respecto al centro inicial de la barra:

- $mv_0=mv+MV$
- $mv_0\dfrac l2=mv\dfrac l2+\dfrac{Ml^2}{12}\omega$
- $\dfrac{mv_0^2}2=\dfrac{mv^2}2+\dfrac{MV^2}2+\dfrac{Ml^2\omega^2}{24}$

(b) $\vec V=\dfrac{2m}{M+4m}\,v_0\,\hat x$

(c) $\vec\omega=\dfrac{12m}{M+4m}\,\dfrac{v_0}l\,\hat z$, antihoraria

(d) $\vec v=\dfrac{4m-M}{4m+M}\,v_0\,\hat x$

# solución

Se toma $\hat z$ hacia fuera de la página. Después del choque, la partícula tiene velocidad $v\,\hat x$, el centro de masa de la barra $V\,\hat x$ y la barra gira con $\omega\,\hat z$.

(a) **Momento lineal.** Sobre el sistema no actúan fuerzas externas:

$$mv_0=mv+MV$$

**Momento angular.** Respecto al punto donde estaba el centro de la barra, la partícula pasa a una distancia $l/2$:

$$mv_0\frac l2=mv\frac l2+\frac{Ml^2}{12}\omega$$

**Energía cinética.** El choque es elástico:

$$\frac{mv_0^2}2=\frac{mv^2}2+\frac{MV^2}2+\frac12\,\frac{Ml^2}{12}\,\omega^2$$

(b) **$\omega$ en función de $V$.** Del momento lineal, $m(v_0-v)=MV$. En el momento angular:

$$MV\,\frac l2=\frac{Ml^2}{12}\omega\;\Rightarrow\;\omega=\frac{6V}l$$

**Energía.** Se pasa $v$ al lado izquierdo y se factoriza:

$$m(v_0-v)(v_0+v)=MV^2+\frac{Ml^2}{12}\,\frac{36V^2}{l^2}=4MV^2$$

Se divide entre $m(v_0-v)=MV$:

$$v_0+v=4V$$

Es la condición de choque elástico: el extremo de la barra, con velocidad $V+\omega l/2=4V$, se aleja de la partícula tan rápido como ella se acercaba.

**Se elimina $v$.** Con $v=v_0-\dfrac{MV}m$:

$$2v_0=\bigg(4+\frac Mm\bigg)V$$

$$\vec V=\frac{2m}{M+4m}\,v_0\,\hat x$$

(c) **Velocidad angular.** Con $\omega=6V/l$:

$$\vec\omega=\frac{12m}{M+4m}\,\frac{v_0}l\,\hat z$$

El extremo inferior se mueve hacia la derecha: la barra gira en sentido antihorario.

(d) **Velocidad de la partícula.**

$$v=4V-v_0=\frac{8m-(M+4m)}{M+4m}\,v_0$$

$$\vec v=\frac{4m-M}{4m+M}\,v_0\,\hat x$$

La partícula sigue hacia la derecha si $M<4m$, se detiene si $M=4m$ y rebota si $M>4m$.
