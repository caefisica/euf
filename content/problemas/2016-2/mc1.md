---
title: Caída en un fluido con resistencia lineal
topics: [newton]
---

# pt

Um corpo de massa $m$ cai em linha reta a partir do repouso em um fluido. A aceleração da gravidade $\vec g$ pode ser considerada constante. O corpo é sujeito também a uma força de resistência proporcional à velocidade: $\vec F_r=-km\vec v$, onde $k$ é uma constante. A força de empuxo do fluido é desprezível.

(a) Obtenha o módulo da velocidade do corpo como função do tempo.

(b) Qual é a velocidade terminal do corpo (módulo da velocidade no limite $t\to\infty$)?

(c) Encontre $z(t)$, a posição do corpo como função do tempo (considere $z(0)=0$).

(d) Encontre $z(v)$, a posição do corpo como função do módulo da velocidade.

# es

Un cuerpo de masa $m$ cae en línea recta desde el reposo en un fluido. La aceleración de la gravedad $\vec g$ puede considerarse constante. Sobre el cuerpo actúa también una fuerza de resistencia proporcional a la velocidad: $\vec F_r=-km\vec v$, donde $k$ es una constante. El empuje del fluido es despreciable.

(a) Obtén el módulo de la velocidad del cuerpo en función del tiempo.

(b) ¿Cuál es la velocidad terminal del cuerpo (módulo de la velocidad en el límite $t\to\infty$)?

(c) Halla $z(t)$, la posición del cuerpo en función del tiempo (considera $z(0)=0$).

(d) Halla $z(v)$, la posición del cuerpo en función del módulo de la velocidad.

# pistas

(a) Escribe la segunda ley de Newton y deja a un lado todo lo que tenga $v$ y al otro $dt$.

(b) ¿Qué le pasa a la exponencial cuando $t\to\infty$?

(c) Integra la velocidad de (a) y ajusta la constante para que $z(0)=0$.

(d) Despeja $e^{-kt}$ y $t$ del resultado de (a) y ponlos en $z(t)$.

# resultados

(a) $v(t)=\dfrac gk\left(1-e^{-kt}\right)$

(b) $v_{term}=\dfrac gk$

(c) Con el eje $z$ hacia abajo:

$$z(t)=\frac gkt-\frac g{k^2}\left(1-e^{-kt}\right)$$

Con el eje hacia arriba, cambia todo el signo.

(d) Con el eje $z$ hacia abajo:

$$z(v)=-\frac g{k^2}\ln\left(1-\frac{kv}g\right)-\frac vk$$

Con el eje hacia arriba, cambia todo el signo.

# solución

(a) Tomamos el eje $z$ hacia abajo, así que la velocidad $v$ es positiva y coincide con su módulo. Actúan el peso, hacia abajo, y la resistencia, hacia arriba:

$$m\frac{dv}{dt}=mg-kmv\Rightarrow\frac{dv}{dt}=g-kv$$

Separamos las variables e integramos desde el reposo, $v(0)=0$:

$$\int_0^v\frac{dv'}{g-kv'}=\int_0^tdt'$$

La integral de la izquierda es $-\frac1k\ln(g-kv')$. Entre los límites:

$$-\frac1k\ln\frac{g-kv}g=t\Rightarrow1-\frac{kv}g=e^{-kt}$$

$$v(t)=\frac gk\left(1-e^{-kt}\right)$$

(b) Cuando $t\to\infty$, la exponencial tiende a cero:

$$v_{term}=\frac gk$$

**Comprobación.** A esa velocidad la resistencia vale $km\cdot g/k=mg$. Equilibra el peso y el cuerpo deja de acelerar.

(c) La velocidad es $v=dz/dt$. Integramos desde $z(0)=0$:

$$z(t)=\int_0^t\frac gk\left(1-e^{-kt'}\right)dt'$$

La integral de $1$ da $t$. La de la exponencial es:

$$\int_0^te^{-kt'}dt'=\frac1k\left(1-e^{-kt}\right)$$

Entonces:

$$z(t)=\frac gkt-\frac g{k^2}\left(1-e^{-kt}\right)$$

**Comprobación.** Para tiempos cortos, $1-e^{-kt}\approx kt-\frac12k^2t^2$, y queda $z\approx\frac12gt^2$: la caída libre, porque la resistencia aún es pequeña.

(d) De (a) sacamos las dos cantidades que aparecen en $z(t)$:

$$1-e^{-kt}=\frac{kv}g,\quad t=-\frac1k\ln\left(1-\frac{kv}g\right)$$

Las ponemos en (c):

$$z=\frac gk\left[-\frac1k\ln\left(1-\frac{kv}g\right)\right]-\frac g{k^2}\cdot\frac{kv}g$$

$$z(v)=-\frac g{k^2}\ln\left(1-\frac{kv}g\right)-\frac vk$$

**Comprobación.** Cuando $v\to g/k$, el logaritmo tiende a $-\infty$ y $z\to\infty$: el cuerpo solo se acerca a la velocidad terminal, nunca la alcanza.
