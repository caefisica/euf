---
title: Potencial cuártico y diagrama de fase
topics: [newton, oscilaciones]
---

# pt

Uma partícula de massa $m$ está sujeita ao potencial unidimensional

$$V(x)=\frac12kx^2-\frac k{4a^2}x^4,$$

mostrado na figura abaixo, onde $k$ e $a$ são constantes positivas.

![Gráfico de V/ka² em função de x/a. Há um mínimo em x = 0 com V = 0, e dois máximos em x/a = ±1 com V/ka² = 0,25. Para |x|/a maior, V diminui sem limite](mc2-potencial.svg)

(a) Determine a força $F(x)$ e obtenha os pontos de equilíbrio, determinando sua natureza.

(b) Calcule o período das pequenas oscilações que ocorrem em torno do ponto de equilíbrio estável.

(c) Admita que a partícula esteja em repouso no ponto $x=0$ e que receba um impulso que lhe confere, instantaneamente, uma velocidade de módulo $v$ na direção de $x$ positivo. Discuta o que ocorre nos seguintes casos: $0<v\leq a\sqrt{k/2m}$ e $v>a\sqrt{k/2m}$.

(d) Esboce o diagrama de fase do sistema ($\dot x$ versus $x$ para energia constante) para os diversos tipos de movimento. Indique claramente a curva que corresponde à transição de movimento periódico para não periódico, bem como o valor da energia correspondente.

# es

Una partícula de masa $m$ está sometida al potencial unidimensional

$$V(x)=\frac12kx^2-\frac k{4a^2}x^4,$$

que muestra la figura, donde $k$ y $a$ son constantes positivas.

![Gráfica de V/ka² en función de x/a. Hay un mínimo en x = 0 con V = 0, y dos máximos en x/a = ±1 con V/ka² = 0,25. Para |x|/a mayor, V disminuye sin límite](mc2-potencial.svg)

(a) Determina la fuerza $F(x)$ y obtén los puntos de equilibrio, indicando su naturaleza.

(b) Calcula el período de las pequeñas oscilaciones alrededor del punto de equilibrio estable.

(c) Supón que la partícula está en reposo en el punto $x=0$ y recibe un impulso que le da, instantáneamente, una velocidad de módulo $v$ en la dirección de $x$ positivo. Discute qué ocurre en los siguientes casos: $0<v\leq a\sqrt{k/2m}$ y $v>a\sqrt{k/2m}$.

(d) Esboza el diagrama de fase del sistema ($\dot x$ en función de $x$ para energía constante) para los distintos tipos de movimiento. Indica claramente la curva que corresponde a la transición de movimiento periódico a no periódico, y el valor de la energía correspondiente.

# pistas

(a) $F=-dV/dx$. El signo de $V''$ en cada punto dice si es estable.

(b) Cerca de $x=0$, el término en $x^4$ es despreciable.

(c) Compara la energía cinética inicial con la altura de las barreras, $V(\pm a)$.

(d) Despeja $\dot x$ de la conservación de la energía. En la energía de transición, lo que queda bajo la raíz es un cuadrado perfecto.

# resultados

(a) $F(x)=-kx+\dfrac k{a^2}x^3$. Los equilibrios son:

- $x=0$, estable
- $x=\pm a$, inestables

(b) $T=2\pi\sqrt{\dfrac mk}$

(c) Tu respuesta debe decir:

- Si $v<a\sqrt{k/2m}$, oscila entre dos puntos simétricos, con $|x|<a$.
- Si $v=a\sqrt{k/2m}$, se acerca a $x=a$ sin llegar nunca.
- Si $v>a\sqrt{k/2m}$, pasa por $x=a$ y se aleja sin volver.

(d) Tu esquema debe mostrar:

- Curvas cerradas alrededor del origen, para $E<ka^2/4$ y $|x|<a$.
- La curva de transición, $\dot x=\pm\sqrt{\dfrac k{2m}}\,\dfrac{a^2-x^2}a$, que pasa por $(\pm a,0)$, con $E=\dfrac{ka^2}4$.
- Curvas que no cortan el eje $x$, para $E>ka^2/4$.
- Curvas abiertas con un punto de retorno en $|x|>a$, para $E<ka^2/4$.

# solución

(a) **Fuerza.**

$$F(x)=-\frac{dV}{dx}=-kx+\frac k{a^2}x^3$$

**Equilibrios.** Con $F=0$:

$$-kx\bigg(1-\frac{x^2}{a^2}\bigg)=0\;\Rightarrow\;x=0,\ x=\pm a$$

**Naturaleza.** La segunda derivada del potencial es:

$$V''(x)=k-\frac{3k}{a^2}x^2$$

- $V''(0)=k>0$: mínimo, equilibrio estable.
- $V''(\pm a)=-2k<0$: máximos, equilibrio inestable.

(b) Cerca de $x=0$, $F\approx-kx$:

$$m\ddot x=-kx\;\Rightarrow\;\omega=\sqrt{\frac km}$$

$$T=2\pi\sqrt{\frac mk}$$

(c) **Altura de las barreras.**

$$V(\pm a)=\frac{ka^2}2-\frac{ka^2}4=\frac{ka^2}4$$

**Velocidad crítica.** En $x=0$ toda la energía es cinética. Alcanza justo para subir a la barrera si:

$$\frac12mv^2=\frac{ka^2}4\;\Rightarrow\;v=a\sqrt{\frac k{2m}}$$

**Caso $v<a\sqrt{k/2m}$.** La partícula no llega a $x=a$. Oscila entre $-x_m$ y $x_m$, donde $V(x_m)=mv^2/2$:

$$x_m^4-2a^2x_m^2+\frac{2ma^2v^2}k=0$$

$$x_m^2=a^2\bigg(1-\sqrt{1-\frac{2mv^2}{ka^2}}\,\bigg)$$

El movimiento es periódico, y solo es armónico si $x_m\ll a$.

**Caso $v=a\sqrt{k/2m}$.** La velocidad se anula justo en $x=a$. Por la conservación de la energía:

$$\dot x=\sqrt{\frac k{2m}}\,\frac{a^2-x^2}a$$

$$x(t)=a\tanh\bigg(\sqrt{\frac k{2m}}\,t\bigg)$$

Se acerca a $x=a$, pero tardaría un tiempo infinito en llegar. Este movimiento no es periódico.

**Caso $v>a\sqrt{k/2m}$.** Pasa por $x=a$ con velocidad:

$$\dot x=\sqrt{v^2-\frac{ka^2}{2m}}$$

Para $x>a$ la fuerza es positiva. La partícula acelera hacia $x\to\infty$ y no vuelve.

(d) **Curvas de energía constante.**

$$\dot x=\pm\sqrt{\frac2m\bigg(E-\frac{kx^2}2+\frac{kx^4}{4a^2}\bigg)}$$

**Transición.** Con $E=ka^2/4$:

$$\dot x^2=\frac k{2ma^2}(a^2-x^2)^2$$

$$\dot x=\pm\sqrt{\frac k{2m}}\,\frac{a^2-x^2}a$$

Son dos parábolas que se cruzan en $(\pm a,0)$. Es la curva gruesa:

![Diagrama de fase. Dos parábolas gruesas se cruzan en x = −a y x = a. Entre ellas hay curvas cerradas alrededor del origen. Arriba y abajo hay curvas que no cortan el eje x. A los lados hay curvas abiertas que lo cortan una vez](mc2-fase.svg)

**Tipos de movimiento.**

- $E<ka^2/4$ y $|x|<a$: curvas cerradas, movimiento periódico.
- $E>ka^2/4$: la partícula cruza todo el eje sin cambiar de sentido.
- $E<ka^2/4$ y $|x|>a$: viene de lejos, se detiene ante la barrera y regresa.

En la mitad superior, $\dot x>0$ y las curvas se recorren hacia la derecha. En la inferior, hacia la izquierda.
