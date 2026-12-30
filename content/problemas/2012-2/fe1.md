---
title: Gas ideal en una caja con gravedad
topics: [ensembles]
---

# pt

Um gás ideal monoatômico de $N$ moléculas de massa $m$ está em equilíbrio térmico a uma temperatura absoluta $T$. O gás está contido em uma caixa cúbica de aresta $L$, cujos lados de baixo e de cima estão paralelos à superfície da Terra. Considere o efeito do campo gravitacional sobre as moléculas. A aceleração da gravidade é $g$. Determine:

(a) a função de partição de uma molécula do gás;

(b) a energia cinética média de uma molécula do gás;

(c) a energia potencial média de uma molécula do gás;

(d) a energia potencial média de uma molécula do gás no caso em que $mgL/k_BT\ll1$. Faça o cálculo até 2ª ordem da razão $mgL/k_BT$.

# es

Un gas ideal monoatómico de $N$ moléculas de masa $m$ está en equilibrio térmico a una temperatura absoluta $T$. El gas está contenido en una caja cúbica de arista $L$, cuyas caras inferior y superior son paralelas a la superficie de la Tierra. Considera el efecto del campo gravitacional sobre las moléculas. La aceleración de la gravedad es $g$. Determina:

(a) la función de partición de una molécula del gas;

(b) la energía cinética media de una molécula del gas;

(c) la energía potencial media de una molécula del gas;

(d) la energía potencial media de una molécula del gas en el caso en que $mgL/k_BT\ll1$. Haz el cálculo hasta 2.º orden en la razón $mgL/k_BT$.

# pistas

(a) Integra $e^{-\beta H}/h^3$ en momentos y posiciones, con $H=p^2/2m+mgz$ y $0\leq z\leq L$.

(b) La parte cinética se separa de la potencial. Son tres términos cuadráticos.

(c) Con $\alpha=\beta mg$, $\langle z\rangle=-\dfrac\partial{\partial\alpha}\ln\displaystyle\int_0^Le^{-\alpha z}dz$.

(d) Desarrolla $e^x-1$ hasta $x^3$, porque hay que dividir entre $x$.

# resultados

(a) $z_1=\bigg(\dfrac{2\pi mk_BT}{h^2}\bigg)^{3/2}\dfrac{L^2k_BT}{mg}\allowbreak\big(1-e^{-mgL/k_BT}\big)$

(b) $\dfrac32k_BT$

(c) $k_BT-\dfrac{mgL}{e^{mgL/k_BT}-1}$, con la energía potencial nula en el fondo de la caja

(d) $\dfrac{mgL}2\bigg(1-\dfrac{mgL}{6k_BT}\bigg)$

# solución

(a) **Función de partición.** Con la energía potencial nula en el fondo de la caja, $H=p^2/2m+mgz$ y $\beta=1/k_BT$:

$$z_1=\frac1{h^3}\int e^{-\beta p^2/2m}d^3p\int e^{-\beta mgz}d^3r$$

**Momentos.** Son tres gaussianas iguales:

$$\int e^{-\beta p^2/2m}d^3p=(2\pi mk_BT)^{3/2}$$

**Posiciones.** $x$ e $y$ dan $L^2$:

$$L^2\int_0^Le^{-\beta mgz}dz=L^2\,\frac{k_BT}{mg}\big(1-e^{-mgL/k_BT}\big)$$

**Resultado.**

$$z_1=\bigg(\frac{2\pi mk_BT}{h^2}\bigg)^{3/2}\frac{L^2k_BT}{mg}\allowbreak\big(1-e^{-mgL/k_BT}\big)$$

(b) **Parte cinética.** Solo depende de $\beta$ a través de $\beta^{-3/2}$:

$$\langle K\rangle=-\frac\partial{\partial\beta}\ln\beta^{-3/2}=\frac3{2\beta}=\frac32k_BT$$

La gravedad no la cambia: es la misma a cualquier altura.

(c) **Altura media.** Sea $\alpha=\beta mg$ y $J$ la integral en $z$:

$$J=\int_0^Le^{-\alpha z}dz=\frac{1-e^{-\alpha L}}\alpha$$

$$\langle z\rangle=\frac1J\int_0^Lz\,e^{-\alpha z}dz=-\frac{\partial\ln J}{\partial\alpha}$$

$$\langle z\rangle=\frac1\alpha-\frac{L\,e^{-\alpha L}}{1-e^{-\alpha L}}=\frac1\alpha-\frac L{e^{\alpha L}-1}$$

**Energía potencial.** $\langle U\rangle=mg\langle z\rangle$:

$$\langle U\rangle=k_BT-\frac{mgL}{e^{mgL/k_BT}-1}$$

(d) **Desarrollo.** Sea $x=mgL/k_BT$. Entonces:

$$\langle U\rangle=k_BT\bigg(1-\frac x{e^x-1}\bigg)$$

$$\frac{e^x-1}x=1+\frac x2+\frac{x^2}6+\cdots$$

**Inverso.** Con $1/(1+s)=1-s+s^2$ y $s=x/2+x^2/6$:

$$\frac x{e^x-1}\approx1-\frac x2-\frac{x^2}6+\frac{x^2}4=1-\frac x2+\frac{x^2}{12}$$

**Resultado.**

$$\langle U\rangle\approx k_BT\bigg(\frac x2-\frac{x^2}{12}\bigg)=\frac{mgL}2\bigg(1-\frac{mgL}{6k_BT}\bigg)$$

El primer término es el de un gas uniforme, con altura media $L/2$. La corrección es negativa porque hay más moléculas cerca del fondo.
