---
title: Hilo cargado frente a un plano conductor
topics: [electrostatica]
---

# pt

Considere um fio infinitamente longo disposto paralelamente ao eixo $z$, interceptando o plano $z=0$ em $x=a$ e $y=0$, conforme mostra a figura. O fio está carregado com densidade linear de carga elétrica $\lambda$ uniforme.

![Fio vertical paralelo ao eixo z, que corta o eixo x em x = a](em1-hilo.svg)

(a) Determine o potencial elétrico $V(x,y,z)$ em todo o espaço, de forma que o potencial seja zero no eixo $z$. Sugestão: pode-se calcular o potencial a partir do campo elétrico do fio longo, que é obtido de forma simples usando a lei de Gauss.

(b) Considere agora, além do fio, um condutor plano infinito (aterrado) ocupando o plano $x=0$. Calcule $V(x,y,z)$ para a região $x>0$ do espaço. Sugestão: utilize o método das imagens.

(c) Qual a densidade superficial de carga $\sigma(y,z)$ induzida no condutor plano em $x=0$?

(d) Calcule a integral $\int_{-\infty}^\infty\sigma(y,z)\,dy$ e discuta o resultado obtido.

# es

Considera un hilo infinitamente largo, paralelo al eje $z$, que corta el plano $z=0$ en $x=a$ e $y=0$, como muestra la figura. El hilo está cargado con densidad lineal de carga eléctrica $\lambda$ uniforme.

![Hilo vertical paralelo al eje z, que corta el eje x en x = a](em1-hilo.svg)

(a) Determina el potencial eléctrico $V(x,y,z)$ en todo el espacio, de modo que el potencial sea cero en el eje $z$. Sugerencia: se puede calcular el potencial a partir del campo eléctrico del hilo largo, que se obtiene de forma sencilla con la ley de Gauss.

(b) Considera ahora, además del hilo, un conductor plano infinito (conectado a tierra) que ocupa el plano $x=0$. Calcula $V(x,y,z)$ para la región $x>0$ del espacio. Sugerencia: usa el método de las imágenes.

(c) ¿Cuál es la densidad superficial de carga $\sigma(y,z)$ inducida en el conductor plano en $x=0$?

(d) Calcula la integral $\int_{-\infty}^\infty\sigma(y,z)\,dy$ y discute el resultado obtenido.

# pistas

(a) Halla $E(\rho)$ a una distancia $\rho$ del hilo e intégralo desde el eje $z$, que está a una distancia $a$.

(b) Reemplaza el plano por un hilo con densidad $-\lambda$ en $x=-a$. Comprueba que $V=0$ en $x=0$.

(c) En la superficie de un conductor, $\sigma=\epsilon_0E_n$, con la normal hacia fuera.

(d) La primitiva es un arcotangente. Compara el resultado con la carga por unidad de longitud del hilo.

# resultados

(a) $V=-\dfrac\lambda{4\pi\epsilon_0}\ln\dfrac{(x-a)^2+y^2}{a^2}$

(b) $V=\dfrac\lambda{4\pi\epsilon_0}\ln\dfrac{(x+a)^2+y^2}{(x-a)^2+y^2}$

(c) $\sigma=-\dfrac{\lambda a}{\pi(y^2+a^2)}$

(d) La integral vale $-\lambda$. Tu respuesta debe decir que la carga inducida, por unidad de longitud en $z$, es opuesta a la del hilo.

# solución

(a) **Campo del hilo.** Con un cilindro de radio $\rho$ y altura $h$ alrededor del hilo:

$$E\cdot2\pi\rho h=\frac{\lambda h}{\epsilon_0}\;\Rightarrow\;E=\frac\lambda{2\pi\epsilon_0\rho}$$

**Potencial.** El eje $z$ está a una distancia $a$ del hilo, y ahí $V=0$:

$$V=-\int_a^\rho\frac{\lambda}{2\pi\epsilon_0\rho'}\,d\rho'=-\frac\lambda{2\pi\epsilon_0}\ln\frac\rho a$$

**En coordenadas.** La distancia al hilo es $\rho=\sqrt{(x-a)^2+y^2}$:

$$V=-\frac\lambda{4\pi\epsilon_0}\ln\frac{(x-a)^2+y^2}{a^2}$$

No depende de $z$.

(b) **Imagen.** Se quita el plano y se pone un hilo con densidad $-\lambda$ en $x=-a$, $y=0$. Su potencial, también nulo en el eje $z$, es:

$$V_-=+\frac\lambda{4\pi\epsilon_0}\ln\frac{(x+a)^2+y^2}{a^2}$$

**Suma.**

$$V=\frac\lambda{4\pi\epsilon_0}\ln\frac{(x+a)^2+y^2}{(x-a)^2+y^2}$$

**Por qué sirve.** En $x=0$ el cociente vale 1 y $V=0$, como pide el plano a tierra. En $x>0$ la única carga es la del hilo real. Por unicidad, es la solución en esa región. En $x<0$ no vale: ahí $V=0$.

(c) **Campo en el plano.** La normal que sale del conductor es $+\hat x$:

$$\sigma=\epsilon_0E_x\Big|_{x=0}=-\epsilon_0\frac{\partial V}{\partial x}\bigg|_{x=0}$$

**Derivada.**

$$\frac{\partial V}{\partial x}=\frac\lambda{4\pi\epsilon_0}\bigg[\frac{2(x+a)}{(x+a)^2+y^2}\allowbreak-\frac{2(x-a)}{(x-a)^2+y^2}\bigg]$$

En $x=0$ los dos términos son iguales:

$$\frac{\partial V}{\partial x}\bigg|_{x=0}=\frac{\lambda a}{\pi\epsilon_0(a^2+y^2)}$$

$$\sigma=-\frac{\lambda a}{\pi(y^2+a^2)}$$

(d) **Integral.**

$$\int_{-\infty}^\infty\sigma\,dy=-\frac\lambda\pi\bigg[\arctan\frac ya\bigg]_{-\infty}^\infty$$

$$\int_{-\infty}^\infty\sigma\,dy=-\frac\lambda\pi\bigg(\frac\pi2+\frac\pi2\bigg)=-\lambda$$

**Discusión.** Es la carga del plano por unidad de longitud en $z$. Es opuesta a la del hilo e igual a la de la imagen: todas las líneas de campo que salen del hilo terminan en el plano. No depende de $a$. Al alejar el hilo, la misma carga se reparte en una franja más ancha.
