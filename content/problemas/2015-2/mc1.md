---
title: Disco con dos densidades
topics: [cuerpo-rigido]
---

# pt

Um disco de raio $R$ é composto por duas metades cada uma com densidades superficiais de massa respectivas de $1\rho$ e de $2\rho$.

![Disco de raio R com centro G na origem: a metade de cima tem densidade ρ e a de baixo 2ρ; o eixo x₁ é horizontal e o x₂ vertical](mc1-disco.svg)

![Disco apoiado no plano: a reta que passa por G e pelo CM forma o ângulo θ com a vertical, e o CM está na metade de densidade 2ρ](mc1-rodando.svg)

(a) Qual é o momento de inércia em relação ao eixo (perpendicular ao plano do disco) que passa pelo seu centro geométrico $G$?

(b) Encontre as coordenadas $x_1$ e $x_2$ do centro de massa do disco.

(c) Qual é o momento de inércia em relação ao eixo (perpendicular ao plano do disco) que passa pelo seu centro de massa?

(d) Considere o movimento em linha reta do disco sobre um plano horizontal perpendicular ao plano do disco, sem deslizar. Encontre $\lambda(\theta)$, implicitamente definido por

$$v(t)=\lambda(\theta)\,R\,\frac{d\theta}{dt},$$

onde $\theta$ é o ângulo entre o eixo vertical e a reta que passa pelo centro geométrico e o centro de massa (veja a figura), $v(t)$ é o módulo da velocidade do centro de massa, e $\frac{d\theta}{dt}$ é o módulo da velocidade de rotação do disco.

# es

Un disco de radio $R$ está formado por dos mitades con densidades superficiales de masa $1\rho$ y $2\rho$, respectivamente.

![Disco de radio R con centro G en el origen: la mitad de arriba tiene densidad ρ y la de abajo 2ρ; el eje x₁ es horizontal y el x₂ vertical](mc1-disco.svg)

![Disco apoyado en el plano: la recta que pasa por G y por el CM forma el ángulo θ con la vertical, y el CM está en la mitad de densidad 2ρ](mc1-rodando.svg)

(a) ¿Cuál es el momento de inercia respecto del eje (perpendicular al plano del disco) que pasa por su centro geométrico $G$?

(b) Encuentra las coordenadas $x_1$ y $x_2$ del centro de masa del disco.

(c) ¿Cuál es el momento de inercia respecto del eje (perpendicular al plano del disco) que pasa por su centro de masa?

(d) Considera el movimiento en línea recta del disco, sin deslizar, sobre un plano horizontal perpendicular al plano del disco. Encuentra $\lambda(\theta)$, definido implícitamente por

$$v(t)=\lambda(\theta)\,R\,\frac{d\theta}{dt},$$

donde $\theta$ es el ángulo entre el eje vertical y la recta que pasa por el centro geométrico y el centro de masa (mira la figura), $v(t)$ es el módulo de la velocidad del centro de masa y $\frac{d\theta}{dt}$ es el módulo de la velocidad de rotación del disco.

# pistas

(a) Integra $r^2\,dm$ en coordenadas polares. Cada mitad cubre un ángulo $\pi$.

(b) Por simetría $x_1=0$. Para $x_2$, integra $x_2=r\sin\varphi$ en cada mitad con su densidad.

(c) Usa el teorema de los ejes paralelos entre $G$ y el centro de masa.

(d) Al rodar sin deslizar, el punto de contacto está en reposo en cada instante. La velocidad del CM es $d\theta/dt$ por su distancia al punto de contacto.

# resultados

(a) $I_G=\dfrac{3\pi}4\rho R^4$

(b) $x_1=0$, $x_2=-\dfrac{4R}{9\pi}\approx-0{,}14R$

(c) $I_{CM}=\bigg(\dfrac{3\pi}4-\dfrac8{27\pi}\bigg)\rho R^4$, unos $2{,}26\,\rho R^4$

(d) $\lambda(\theta)=\sqrt{1+\bigg(\dfrac4{9\pi}\bigg)^2-\dfrac8{9\pi}\cos\theta}$

# solución

(a) El elemento de área es $r\,dr\,d\varphi$. Cada mitad cubre un ángulo $\pi$, una con densidad $\rho$ y la otra con $2\rho$:

$$I_G=(\rho+2\rho)\,\pi\int_0^Rr^3\,dr$$

$$I_G=\frac{3\pi}4\rho R^4$$

(b) **Masa.** Cada mitad tiene área $\pi R^2/2$:

$$M=(\rho+2\rho)\frac{\pi R^2}2=\frac{3\pi}2\rho R^2$$

**Coordenada $x_1$.** El disco es simétrico respecto del eje $x_2$, así que $x_1=0$.

**Coordenada $x_2$.** La mitad de arriba, sin su densidad, aporta:

$$\int_0^R\!\!\int_0^\pi r\sin\varphi\;r\,d\varphi\,dr=\frac{R^3}3\cdot2=\frac{2R^3}3$$

La de abajo aporta lo mismo con signo negativo. Con sus densidades:

$$Mx_2=\rho\,\frac{2R^3}3-2\rho\,\frac{2R^3}3=-\frac23\rho R^3$$

$$x_2=-\frac{\frac23\rho R^3}{\frac{3\pi}2\rho R^2}=-\frac{4R}{9\pi}$$

El centro de masa está en la mitad más densa.

(c) Con $d=4R/9\pi$, la distancia entre $G$ y el centro de masa, el teorema de los ejes paralelos dice $I_G=I_{CM}+Md^2$:

$$Md^2=\frac{3\pi}2\rho R^2\cdot\frac{16R^2}{81\pi^2}=\frac8{27\pi}\rho R^4$$

$$I_{CM}=\bigg(\frac{3\pi}4-\frac8{27\pi}\bigg)\rho R^4$$

$$I_{CM}\approx2{,}26\,\rho R^4$$

(d) **Distancia al punto de contacto.** El disco rueda sin deslizar, así que el punto de contacto $C$ está en reposo en cada instante y todo el disco gira alrededor de él:

$$v=\ell\,\frac{d\theta}{dt}$$

Aquí $\ell$ es la distancia de $C$ al CM. En el triángulo $G$, $C$, CM, los lados que salen de $G$ miden $R$ y $d$, y forman el ángulo $\theta$. Por la ley de cosenos:

$$\ell^2=R^2+d^2-2Rd\cos\theta$$

**Resultado.** Al comparar con $v=\lambda R\,d\theta/dt$, $\lambda=\ell/R$:

$$\lambda(\theta)=\sqrt{1+\bigg(\frac4{9\pi}\bigg)^2-\frac8{9\pi}\cos\theta}$$

**Comprobación.** Con el CM abajo, $\theta=0$ y $\lambda=1-\frac4{9\pi}$, su valor mínimo. Con el CM arriba, $\lambda=1+\frac4{9\pi}$, el máximo. Si las dos mitades fueran iguales, $d=0$ y $\lambda=1$.
