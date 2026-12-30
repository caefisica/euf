---
title: Un choque elástico, un resorte y un plano con fricción
topics: [newton, oscilaciones]
---

# pt

A figura abaixo mostra esquematicamente um sistema formado pelo bloco 1, de massa $m_1=2m$, conectado a uma mola de constante elástica $k$ e massa desprezível, e pelo bloco 2, de massa $m_2=m$. No instante inicial o bloco 1 está em repouso, a mola encontra-se relaxada, e o bloco 2 movimenta-se em direção ao bloco 1 com velocidade $\vec v_{2,i}=-v_0\hat x$, sendo $v_0>0$. Os dois blocos colidem elasticamente e o bloco 1 passa a oscilar após a colisão. Há atrito entre os blocos e a superfície **apenas no trecho inclinado AB** e o módulo da aceleração da gravidade vale $g$.

![Bloco 1 preso a uma mola na origem O. À direita, o bloco 2 se move para a esquerda. Mais à direita, um plano inclinado de ângulo θ sobe do ponto A ao ponto B, a uma altura h.](mc1-bloques.svg)

(a) Determine, em termos de $v_0$, os **vetores** velocidade dos blocos 1 e 2 imediatamente após a colisão ($\vec v_{1,f}$ e $\vec v_{2,f}$). Assuma que a mola não afeta o processo de colisão.

(b) Determine a amplitude $x_m$ do movimento oscilatório do bloco 1 após a colisão em termos de $m$, $k$ e $v_0$.

(c) Após a colisão, o bloco 2 movimenta-se em direção ao plano inclinado e atinge o repouso permanente no ponto B. Determine o coeficiente de atrito cinético $\mu$ entre o bloco 2 e o trecho inclinado AB em termos de $g$, $v_0$, da altura $h$ e do ângulo $\theta$.

(d) Indique esquematicamente todas as forças que atuam no bloco 2 quando ele se encontra em repouso no ponto B.

# es

La figura muestra un sistema formado por el bloque 1, de masa $m_1=2m$, unido a un resorte de constante elástica $k$ y masa despreciable, y por el bloque 2, de masa $m_2=m$. En el instante inicial el bloque 1 está en reposo, el resorte está relajado y el bloque 2 se mueve hacia el bloque 1 con velocidad $\vec v_{2,i}=-v_0\hat x$, donde $v_0>0$. Los dos bloques chocan elásticamente y el bloque 1 empieza a oscilar después del choque. Hay fricción entre los bloques y la superficie **solo en el tramo inclinado AB**, y el módulo de la aceleración de la gravedad es $g$.

![Bloque 1 unido a un resorte en el origen O. A la derecha, el bloque 2 se mueve hacia la izquierda. Más a la derecha, un plano inclinado de ángulo θ sube del punto A al punto B, a una altura h.](mc1-bloques.svg)

(a) Determina, en términos de $v_0$, los **vectores** velocidad de los bloques 1 y 2 inmediatamente después del choque ($\vec v_{1,f}$ y $\vec v_{2,f}$). Supón que el resorte no afecta el choque.

(b) Determina la amplitud $x_m$ de la oscilación del bloque 1 después del choque en términos de $m$, $k$ y $v_0$.

(c) Después del choque, el bloque 2 se mueve hacia el plano inclinado y queda en reposo permanente en el punto B. Determina el coeficiente de fricción cinética $\mu$ entre el bloque 2 y el tramo inclinado AB en términos de $g$, $v_0$, la altura $h$ y el ángulo $\theta$.

(d) Dibuja un esquema con todas las fuerzas que actúan sobre el bloque 2 cuando está en reposo en el punto B.

# pistas

(a) En un choque elástico se conservan el momento y la energía cinética. En una dimensión, la velocidad relativa cambia de signo.

(b) Toda la energía cinética del bloque 1 pasa al resorte.

(c) La energía mecánica que se pierde es el trabajo de la fricción a lo largo de AB. ¿Cuánto mide AB?

(d) Sin fricción, el bloque bajaría. ¿Hacia dónde apunta la fricción estática?

# resultados

(a) $\vec v_{1,f}=-\dfrac23v_0\,\hat x$; $\vec v_{2,f}=+\dfrac13v_0\,\hat x$

(b) $x_m=\dfrac{2v_0}3\sqrt{\dfrac{2m}k}$

(c) $\mu=\left(\dfrac{v_0^2}{18gh}-1\right)\tan\theta$

(d) Tu esquema debe tener tres fuerzas: el peso, la normal y la fricción estática, que apunta hacia arriba a lo largo del plano.

![El peso mg apunta hacia abajo, la normal N es perpendicular al plano y la fricción estática apunta hacia arriba a lo largo del plano.](mc1-fuerzas.svg)

# solución

(a) **Momento.** Usamos componentes a lo largo de $\hat x$:

$$2m\,v_{1,f}+m\,v_{2,f}=-mv_0$$

**Velocidad relativa.** En un choque elástico en una dimensión se invierte. Antes, $v_{2,i}-v_{1,i}=-v_0$, así que después

$$v_{2,f}-v_{1,f}=v_0$$

Sustituimos $v_{2,f}=v_{1,f}+v_0$ en la primera ecuación, dividida entre $m$:

$$3v_{1,f}+v_0=-v_0$$

$$v_{1,f}=-\frac23v_0$$

$$v_{2,f}=-\frac23v_0+v_0=\frac13v_0$$

El bloque 1 comprime el resorte y el bloque 2 rebota hacia el plano.

(b) El bloque 1 parte de la posición de equilibrio con rapidez $2v_0/3$. En el punto de máxima compresión toda su energía está en el resorte:

$$\frac12kx_m^2=\frac12(2m)\left(\frac{2v_0}3\right)^2$$

$$x_m=\frac{2v_0}3\sqrt{\frac{2m}k}$$

(c) **Fricción.** En el plano la normal es $N=mg\cos\theta$, así que la fricción cinética vale $\mu mg\cos\theta$. Actúa a lo largo de $AB=h/\sin\theta$.

**Energía.** El bloque llega a A con rapidez $v_0/3$, porque la parte horizontal no tiene fricción:

$$\frac12m\left(\frac{v_0}3\right)^2=mgh+\mu mg\cos\theta\,\frac h{\sin\theta}$$

Dividimos entre $mgh$:

$$\frac{v_0^2}{18gh}=1+\frac\mu{\tan\theta}$$

$$\mu=\left(\frac{v_0^2}{18gh}-1\right)\tan\theta$$

**Comprobación.** Hace falta $v_0^2>18gh$: con menos energía el bloque no llegaría a B ni sin fricción.

(d) Actúan el peso $mg$, la normal $N$ y la fricción estática $f_e$. Esta apunta hacia arriba a lo largo del plano, porque impide que el bloque baje:

![El peso mg apunta hacia abajo, la normal N es perpendicular al plano y la fricción estática apunta hacia arriba a lo largo del plano.](mc1-fuerzas.svg)

El bloque está en equilibrio, así que $N=mg\cos\theta$ y $f_e=mg\sin\theta$. Para que se quede en B, el coeficiente de fricción estática debe ser al menos $\tan\theta$.
