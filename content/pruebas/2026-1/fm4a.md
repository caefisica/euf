---
title: Distancia máxima de una partícula relativista en un resorte (v₀ = 3c/5)
topics: [relatividad]
paper: true
---
# pt
Em um determinado referencial inercial, uma partícula relativística move-se em uma dimensão sujeita ao potencial $V=kx^2/2$, onde $k>0$ é uma constante. Sendo $m$ a massa de repouso da partícula e sabendo que ela se encontra inicialmente na origem ($x=0$) com velocidade $v_0=3c/5$, qual a máxima distância alcançada pela partícula?

- [x] $\sqrt{\dfrac{mc^2}{2k}}$.
- [ ] $\sqrt{\dfrac{9mc^2}{25k}}$.
- [ ] $\sqrt{\dfrac{25mc^2}{9k}}$.
- [ ] $\sqrt{\dfrac{16mc^2}{25k}}$.
- [ ] $\sqrt{\dfrac{4mc^2}{3k}}$.

# es
En cierto sistema de referencia inercial, una partícula relativista se mueve en una dimensión sujeta al potencial $V=kx^2/2$, donde $k>0$ es una constante. Si $m$ es la masa en reposo de la partícula y al inicio esta se encuentra en el origen ($x=0$) con velocidad $v_0=3c/5$, ¿cuál es la máxima distancia que alcanza la partícula?

# pistas
1. La energía total se conserva. En la distancia máxima la partícula está en reposo por un instante.
2. La velocidad es comparable a $c$: la energía cinética es $(\gamma-1)mc^2$, no $\frac12mv^2$.
3. Calcula $\gamma_0=\dfrac{1}{\sqrt{1-v_0^2/c^2}}$. Con $v_0=3c/5$ sale una fracción exacta.

# errores
1. Usa la energía cinética clásica, $\frac12mv_0^2$. A $3c/5$ se queda corta: la relativista es $(\gamma-1)mc^2$.
2. Pone el cociente $c/v_0=\frac53$ en lugar de $v_0/c$. Con eso, una partícula más lenta llegaría más lejos.
3. Usa $1-v_0^2/c^2=\frac{16}{25}$. Esa cantidad entra en $\gamma$, pero no es la energía cinética.
4. Es el resultado para $v_0=4c/5$, con $\gamma=\frac53$. Con $3c/5$ se tiene $\gamma=\frac54$.

# solución
La única fuerza viene del potencial, así que la energía total se conserva. Es la suma de la energía relativista de la partícula y la potencial:

$$E=\gamma mc^2+\frac12kx^2,\qquad \gamma=\frac1{\sqrt{1-v^2/c^2}}$$

**Dos puntos del movimiento.** En el origen no hay energía potencial, y $\gamma=\gamma_0$. En la distancia máxima $x_m$ la partícula se detiene, y $\gamma=1$. Igualamos la energía en los dos:

$$\gamma_0mc^2=mc^2+\frac12kx_m^2$$

**El factor inicial.** Con $v_0=3c/5$,

$$\gamma_0=\frac{1}{\sqrt{1-9/25}}=\frac54$$

Entonces

$$\frac12kx_m^2=\left(\frac54-1\right)mc^2=\frac14\,mc^2$$

Multiplicamos por $2/k$ y sacamos la raíz:

$$x_m^2=\frac{mc^2}{2k}$$

$$x_m=\sqrt{\frac{mc^2}{2k}}$$

**Comprobación.** $mc^2/k$ es una energía entre una constante de resorte, es decir, una longitud al cuadrado.

**Error común.** Con la energía cinética clásica, $\frac12kx_m^2=\frac12mv_0^2$, sale $\sqrt{\dfrac{9mc^2}{25k}}$. Es menor que lo correcto, porque a esta velocidad la energía cinética relativista es mayor que la clásica.
