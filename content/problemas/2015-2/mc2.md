---
title: Fuerza coulombiana modificada
topics: [gravitacion, oscilaciones]
---

# pt

Considere um objeto de massa $M$ que se desloca sob ação de uma força central do tipo coulombiana modificada por uma força proporcional ao inverso de $r^3$,

$$F(r)=-\frac k{r^2}-\frac q{r^3},$$

onde $r$ é a coordenada radial, e $k$ e $q$ são constantes positivas. Considere que a energia total do sistema é descrita por

$$E=\frac M2\dot r^2+\frac M2r^2\dot\theta^2-\frac kr-\frac q{2r^2},$$

e que o momento angular, do sistema é dado por $L=M\,r^2\,\dot\theta$.

(a) Para o caso em que o objeto descreva uma órbita circular (de equilíbrio) encontre o raio da órbita em função dos parâmetros $k$, $q$, $M$ e $L$, do sistema.

(b) Para as mesmas condições do item a), encontre a energia total, $E$, em função dos parâmetros $k$, $q$, $M$ e $L$, do sistema.

(c) Ao identificar o potencial efetivo para o movimento radial como

$$V_{ef}(r)=\frac{L^2}{2mr^2}-\frac kr-\frac q{2r^2},$$

verifique sob quais condições sobre as constantes $q$, $L$ e $M$, a coordenada radial da órbita circular obedece uma configuração de equilíbrio estável.

(d) No caso da coordenada radial da partícula se deslocar da condição de equilíbrio (estável) e passar a oscilar de forma aproximadamente harmônica (em torno do raio da órbita circular), encontre a relação entre o período de oscilação radial e o período de revolução (movimento angular) em função das constantes $q$, $M$ e $L$.

# es

Considera un objeto de masa $M$ que se mueve bajo la acción de una fuerza central de tipo coulombiano, modificada por una fuerza proporcional al inverso de $r^3$,

$$F(r)=-\frac k{r^2}-\frac q{r^3},$$

donde $r$ es la coordenada radial, y $k$ y $q$ son constantes positivas. Considera que la energía total del sistema es

$$E=\frac M2\dot r^2+\frac M2r^2\dot\theta^2-\frac kr-\frac q{2r^2},$$

y que el momento angular del sistema es $L=M\,r^2\,\dot\theta$.

(a) Para el caso en que el objeto describe una órbita circular (de equilibrio), encuentra el radio de la órbita en función de los parámetros $k$, $q$, $M$ y $L$ del sistema.

(b) Para las mismas condiciones del ítem a), encuentra la energía total, $E$, en función de los parámetros $k$, $q$, $M$ y $L$ del sistema.

(c) Al identificar el potencial efectivo para el movimiento radial como

$$V_{ef}(r)=\frac{L^2}{2mr^2}-\frac kr-\frac q{2r^2},$$

verifica bajo qué condiciones sobre las constantes $q$, $L$ y $M$ la coordenada radial de la órbita circular está en una configuración de equilibrio estable.

(d) Si la coordenada radial de la partícula se aparta de la condición de equilibrio (estable) y pasa a oscilar de forma aproximadamente armónica (alrededor del radio de la órbita circular), encuentra la relación entre el periodo de oscilación radial y el periodo de revolución (movimiento angular) en función de las constantes $q$, $M$ y $L$.

# pistas

(a) En la órbita circular, la fuerza central es la centrípeta: $Mr\dot\theta^2=|F(r)|$. Escribe $\dot\theta$ con $L$.

(b) Con $\dot r=0$, agrupa los dos términos en $1/r^2$ y sustituye el radio de (a).

(c) La $m$ del enunciado es $M$. Calcula $V_{ef}''$ en el radio de (a) y mira su signo.

(d) La frecuencia radial es $\omega_r=\sqrt{V_{ef}''(r_0)/M}$ y la de revolución es $\dot\theta=L/Mr_0^2$.

# resultados

(a) $r_0=\dfrac{L^2-Mq}{Mk}$

(b) $E=-\dfrac{Mk^2}{2(L^2-Mq)}$

(c) $q<\dfrac{L^2}M$: es la misma condición para que exista la órbita, y basta para que sea estable

(d) $\dfrac{T_r}{T_\theta}=\dfrac L{\sqrt{L^2-Mq}}$

# solución

(a) En la órbita circular la fuerza central es la centrípeta:

$$Mr_0\dot\theta^2=\frac k{r_0^2}+\frac q{r_0^3}$$

Con $\dot\theta=L/Mr_0^2$, el lado izquierdo es $L^2/Mr_0^3$. Se multiplica todo por $r_0^3$:

$$\frac{L^2}M=kr_0+q$$

$$r_0=\frac{L^2-Mq}{Mk}$$

El radio es positivo solo si $L^2>Mq$.

(b) Con $\dot r=0$ y $\dot\theta=L/Mr_0^2$:

$$E=\frac1{2r_0^2}\bigg(\frac{L^2}M-q\bigg)-\frac k{r_0}$$

Por (a), el paréntesis vale $kr_0$:

$$E=\frac k{2r_0}-\frac k{r_0}=-\frac k{2r_0}$$

$$E=-\frac{Mk^2}{2(L^2-Mq)}$$

(c) La $m$ del potencial efectivo es la masa $M$. Sus derivadas son:

$$V_{ef}'=-\frac1{r^3}\bigg(\frac{L^2}M-q\bigg)+\frac k{r^2}$$

$$V_{ef}''=\frac3{r^4}\bigg(\frac{L^2}M-q\bigg)-\frac{2k}{r^3}$$

$V_{ef}'=0$ da el radio $r_0$ de (a). En él, el paréntesis vale $kr_0$:

$$V_{ef}''(r_0)=\frac{3k}{r_0^3}-\frac{2k}{r_0^3}=\frac k{r_0^3}$$

Es positivo siempre que $r_0>0$. El equilibrio es estable si:

$$q<\frac{L^2}M$$

Si $q\geq L^2/M$, la barrera centrífuga no compensa la atracción $1/r^3$ y no hay órbita circular.

(d) **Oscilación radial.** Cerca de $r_0$, $M\ddot r\approx-V_{ef}''(r_0)(r-r_0)$:

$$\omega_r=\sqrt{\frac k{Mr_0^3}}$$

**Revolución.**

$$\omega_\theta=\dot\theta=\frac L{Mr_0^2}$$

**Relación.** Los periodos van al revés que las frecuencias:

$$\frac{T_r}{T_\theta}=\frac{\omega_\theta}{\omega_r}=\frac L{\sqrt{Mkr_0}}$$

Por (a), $Mkr_0=L^2-Mq$:

$$\frac{T_r}{T_\theta}=\frac L{\sqrt{L^2-Mq}}=\frac1{\sqrt{1-Mq/L^2}}$$

**Comprobación.** Con $q=0$ los periodos son iguales y la órbita se cierra, como en el problema de Kepler. Con $q>0$ la oscilación radial tarda más que una vuelta, y el punto más cercano al centro avanza en cada una.
