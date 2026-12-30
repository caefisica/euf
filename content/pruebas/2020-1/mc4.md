---
title: Lagrangiano en polares con un potencial y una fuerza
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em duas dimensões (plano $xy$) sob a ação de um potencial $U_1(x,y)=axy$ e de uma força $\mathbf F_2(r)=br^{-4}\hat r$, onde $a$ e $b$ são constantes e $r=\sqrt{x^2+y^2}$.

Em termos das coordenadas polares no plano $r$ e $\theta$, a lagrangiana da partícula é dada por:

- [x] $L=\frac12m\dot r^2+\frac12mr^2\dot\theta^2$ $-\,ar^2\sen\theta\cos\theta-\dfrac{b}{3r^3}$
- [ ] $L=\frac12m\dot r^2+\frac12mr^2\dot\theta^2$ $-\,ar^2\sen\theta\cos\theta+\dfrac{b}{3r^3}$
- [ ] $L=\frac12m\dot r^2$ $-\,ar^2\sen\theta\cos\theta+\dfrac{b}{3r^3}$
- [ ] $L=\frac12m\dot r^2+\frac12mr^2\dot\theta^2$ $-\,ar^2\sen\theta\cos\theta-\dfrac{b}{r^4}$
- [ ] $L=\frac12m\dot r^2$ $-\,ar^2\sen\theta\cos\theta-\dfrac{b}{r^4}$

# es
Una partícula de masa $m$ se mueve en dos dimensiones (plano $xy$) bajo la acción de un potencial $U_1(x,y)=axy$ y de una fuerza $\mathbf F_2(r)=br^{-4}\hat r$, donde $a$ y $b$ son constantes y $r=\sqrt{x^2+y^2}$.

En términos de las coordenadas polares del plano, $r$ y $\theta$, el lagrangiano de la partícula es:

# pistas
1. El lagrangiano es $L=T-U$, y $U$ suma las dos energías potenciales. La fuerza $\mathbf F_2$ también tiene la suya.
2. Halla $U_2$ con $F_2=-\dfrac{\dd U_2}{\dd r}$, tomando $U_2=0$ en el infinito.
3. En polares, $x=r\cos\theta$, $y=r\sen\theta$, y la velocidad tiene una parte radial y otra angular.

# errores

1. El signo del último término es incorrecto. La energía potencial es $+\frac b{3r^3}$, y en el lagrangiano se resta.
2. Falta la energía cinética del movimiento angular, $\frac12mr^2\dot\theta^2$. Además, el signo del último término es incorrecto.
3. Pone la fuerza, $\frac b{r^4}$, en lugar de la energía potencial. Al integrarla sale $\frac b{3r^3}$.
4. Tiene dos errores: falta $\frac12mr^2\dot\theta^2$ y pone la fuerza, $\frac b{r^4}$, en lugar de la energía potencial.

# solución
El lagrangiano es $L=T-U$, con $T$ la energía cinética y $U=U_1+U_2$ la energía potencial total. La fuerza $\mathbf F_2$ también tiene una energía potencial, porque es central y solo depende de $r$.

**Paso 1: la energía cinética.** En polares $x=r\cos\theta$ e $y=r\sen\theta$. Derivamos respecto del tiempo:

$$\dot x=\dot r\cos\theta-r\dot\theta\sen\theta$$

$$\dot y=\dot r\sen\theta+r\dot\theta\cos\theta$$

Al elevar al cuadrado y sumar, los productos cruzados $\mp2r\dot r\dot\theta\sen\theta\cos\theta$ se cancelan. Con $\sen^2\theta+\cos^2\theta=1$ queda

$$\dot x^2+\dot y^2=\dot r^2+r^2\dot\theta^2$$

$$T=\frac12m\dot r^2+\frac12mr^2\dot\theta^2$$

**Paso 2: el primer potencial.** Reemplazamos $x$ e $y$:

$$U_1=axy=ar^2\sen\theta\cos\theta$$

**Paso 3: el potencial de la fuerza.** Una fuerza radial cumple $F_2=-\dfrac{\dd U_2}{\dd r}$. Integramos desde el infinito, donde tomamos $U_2=0$:

$$U_2(r)=-\int_\infty^r\frac{b}{r'^4}\,\dd r'=-\left[-\frac{b}{3r'^3}\right]_\infty^r=\frac{b}{3r^3}$$

**Paso 4: el lagrangiano.** Restamos los dos potenciales:

$$L=\frac12m\dot r^2+\frac12mr^2\dot\theta^2-ar^2\sen\theta\cos\theta-\frac{b}{3r^3}$$

**Comprobación.** Derivamos: $-\dfrac{\dd}{\dd r}\left(\dfrac{b}{3r^3}\right)=\dfrac{b}{r^4}$, la fuerza dada. Si $b>0$ la fuerza es repulsiva, y $U_2$ crece al acercarse al origen, como debe ser.

**Error común.** Poner $b/r^4$ en el lagrangiano. Eso es una fuerza, no una energía. El otro tropiezo es el signo: $U_2$ es positivo y $L$ lleva $-U_2$. Y si falta $\frac12mr^2\dot\theta^2$, se perdió el movimiento angular.
