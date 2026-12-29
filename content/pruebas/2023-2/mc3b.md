---
title: Oscilaciones pequeñas de la molécula de Ar₂
topics: [oscilaciones]
paper: true
---
# pt
A energia potencial de uma molécula de Ar$_2$ pode ser descrita aproximadamente como

$$U(r)=\frac{D}{12}\left[\frac{a^{12}}{r^{12}}-\frac{2a^6}{r^6}\right],$$

onde $a$ e $D$ são constantes positivas e $r$ é a distância relativa entre os dois átomos. O comportamento de $U(r)$ é apresentado na figura abaixo. Determine a distância interatômica $r_0$ de equilíbrio da molécula e a "constante de mola" $k$ (ou constante de força), assumindo uma aproximação harmônica no entorno de $r_0$.

```plot
alt: "U(r) desce de valores muito positivos, cruza o zero, tem um mínimo negativo em r0 e depois sobe devagar até zero. Uma parábola tracejada acompanha o mínimo."
x: "*r*"
y: "*U*(*r*)"
xs: [0, 2.4]
ys: [-1.2, 1.1]
yticks: {0: "0"}
hlines: [0]
size: [340, 200]
curves: [{points: [[0.861, 1.091], [0.862, 1.070], [0.863, 1.008], [0.865, 0.909], [0.868, 0.776], [0.872, 0.617], [0.877, 0.439], [0.882, 0.249], [0.889, 0.056], [0.896, -0.133], [0.904, -0.312], [0.913, -0.476], [0.923, -0.619], [0.934, -0.741], [0.945, -0.839], [0.958, -0.912], [0.971, -0.962], [0.985, -0.991], [1.000, -1.000], [1.016, -0.992], [1.032, -0.970], [1.050, -0.936], [1.068, -0.893], [1.088, -0.843], [1.108, -0.790], [1.129, -0.734], [1.150, -0.677], [1.173, -0.620], [1.197, -0.565], [1.221, -0.513], [1.246, -0.463], [1.272, -0.416], [1.299, -0.373], [1.327, -0.333], [1.356, -0.296], [1.385, -0.263], [1.415, -0.233], [1.447, -0.206], [1.479, -0.182], [1.512, -0.161], [1.545, -0.141], [1.580, -0.124], [1.615, -0.109], [1.652, -0.096], [1.689, -0.084], [1.727, -0.074], [1.766, -0.065], [1.806, -0.057], [1.846, -0.050], [1.888, -0.044], [1.930, -0.038], [1.973, -0.034], [2.017, -0.029], [2.062, -0.026], [2.108, -0.023], [2.154, -0.020], [2.202, -0.017], [2.250, -0.015], [2.299, -0.013], [2.349, -0.012], [2.400, -0.010]]}, {dashed: true, points: [[0.870, -0.392], [0.886, -0.534], [0.902, -0.658], [0.919, -0.762], [0.935, -0.848], [0.951, -0.914], [0.968, -0.962], [0.984, -0.990], [1.000, -1.000], [1.016, -0.990], [1.032, -0.962], [1.049, -0.914], [1.065, -0.848], [1.081, -0.762], [1.097, -0.658], [1.114, -0.534], [1.130, -0.392]]}, {dashed: true, points: [[1, 0], [1, -1.000]]}]
labels: [{at: [1, 0.1], text: "*r*_0", anchor: "start"}]
```

- [x] $r_0=a$ e $k=\dfrac{6D}{a^2}$
- [ ] $r_0=a$ e $k=\dfrac{13D}{a^2}$
- [ ] $r_0=\dfrac{a}{\sqrt[6]{2}}$ e $k=\dfrac{6D}{a^2}$
- [ ] $r_0=\dfrac{a}{\sqrt[6]{2}}$ e $k=\dfrac{13D}{a^2}$
- [ ] $r_0=\dfrac a2$ e $k=\dfrac{D}{a^4}$

# es
La energía potencial de una molécula de Ar$_2$ se puede describir de forma aproximada como

$$U(r)=\frac{D}{12}\left[\frac{a^{12}}{r^{12}}-\frac{2a^6}{r^6}\right],$$

donde $a$ y $D$ son constantes positivas y $r$ es la distancia relativa entre los dos átomos. La figura muestra el comportamiento de $U(r)$. Determina la distancia interatómica de equilibrio $r_0$ de la molécula y la "constante de resorte" $k$ (o constante de fuerza), con una aproximación armónica alrededor de $r_0$.

```plot
alt: "U(r) baja desde valores muy positivos, cruza el cero, tiene un mínimo negativo en r0 y luego sube despacio hacia cero. Una parábola punteada acompaña al mínimo."
x: "*r*"
y: "*U*(*r*)"
xs: [0, 2.4]
ys: [-1.2, 1.1]
yticks: {0: "0"}
hlines: [0]
size: [340, 200]
curves: [{points: [[0.861, 1.091], [0.862, 1.070], [0.863, 1.008], [0.865, 0.909], [0.868, 0.776], [0.872, 0.617], [0.877, 0.439], [0.882, 0.249], [0.889, 0.056], [0.896, -0.133], [0.904, -0.312], [0.913, -0.476], [0.923, -0.619], [0.934, -0.741], [0.945, -0.839], [0.958, -0.912], [0.971, -0.962], [0.985, -0.991], [1.000, -1.000], [1.016, -0.992], [1.032, -0.970], [1.050, -0.936], [1.068, -0.893], [1.088, -0.843], [1.108, -0.790], [1.129, -0.734], [1.150, -0.677], [1.173, -0.620], [1.197, -0.565], [1.221, -0.513], [1.246, -0.463], [1.272, -0.416], [1.299, -0.373], [1.327, -0.333], [1.356, -0.296], [1.385, -0.263], [1.415, -0.233], [1.447, -0.206], [1.479, -0.182], [1.512, -0.161], [1.545, -0.141], [1.580, -0.124], [1.615, -0.109], [1.652, -0.096], [1.689, -0.084], [1.727, -0.074], [1.766, -0.065], [1.806, -0.057], [1.846, -0.050], [1.888, -0.044], [1.930, -0.038], [1.973, -0.034], [2.017, -0.029], [2.062, -0.026], [2.108, -0.023], [2.154, -0.020], [2.202, -0.017], [2.250, -0.015], [2.299, -0.013], [2.349, -0.012], [2.400, -0.010]]}, {dashed: true, points: [[0.870, -0.392], [0.886, -0.534], [0.902, -0.658], [0.919, -0.762], [0.935, -0.848], [0.951, -0.914], [0.968, -0.962], [0.984, -0.990], [1.000, -1.000], [1.016, -0.990], [1.032, -0.962], [1.049, -0.914], [1.065, -0.848], [1.081, -0.762], [1.097, -0.658], [1.114, -0.534], [1.130, -0.392]]}, {dashed: true, points: [[1, 0], [1, -1.000]]}]
labels: [{at: [1, 0.1], text: "*r*_0", anchor: "start"}]
```

- [x] $r_0=a$ y $k=\dfrac{6D}{a^2}$
- [ ] $r_0=a$ y $k=\dfrac{13D}{a^2}$
- [ ] $r_0=\dfrac{a}{\sqrt[6]{2}}$ y $k=\dfrac{6D}{a^2}$
- [ ] $r_0=\dfrac{a}{\sqrt[6]{2}}$ y $k=\dfrac{13D}{a^2}$
- [ ] $r_0=\dfrac a2$ y $k=\dfrac{D}{a^4}$

# pistas
1. El equilibrio está en el mínimo de $U$, donde $U'(r_0)=0$.
2. Cerca del mínimo, $U(r)\approx U(r_0)+\frac12U''(r_0)(r-r_0)^2$. Compara con la energía de un resorte.
3. $U''$ tiene dos términos, uno por cada potencia de $r$, y llevan signos opuestos.

# errores

1. Deriva solo el término de repulsión. El de atracción resta $7D/a^2$, y queda $13-7=6$.
2. Busca dónde $U(r)=0$ en lugar de dónde $U'(r)=0$. En $a/\sqrt[6]2$ la curva cruza el eje, y el mínimo está más lejos.
3. Usa el punto donde $U(r)=0$, no el mínimo. Además, a $k$ le falta el término de atracción.
4. En $r=a/2$ la fuerza es muy repulsiva, no nula. Además, $D/a^4$ no tiene unidades de constante de resorte.

# solución
El equilibrio está donde la fuerza $-U'(r)$ es cero. La constante de resorte sale de aproximar $U$ por una parábola en ese punto.

**Equilibrio.** Se deriva cada término: $a^{12}r^{-12}$ da $-12a^{12}r^{-13}$, y $-2a^6r^{-6}$ da $12a^6r^{-7}$. El factor $12$ se cancela con el denominador de $D/12$:

$$U'(r)=D\left[-\frac{a^{12}}{r^{13}}+\frac{a^6}{r^7}\right]$$

Se iguala a cero y se multiplica por $r_0^{13}/a^6$:

$$\frac{a^6}{r_0^7}=\frac{a^{12}}{r_0^{13}}\quad\Rightarrow\quad r_0^6=a^6$$

$$r_0=a$$

**Aproximación armónica.** Cerca de $r_0$ se desarrolla $U$ en serie de Taylor. El término lineal es cero, porque $U'(r_0)=0$:

$$U(r)\approx U(r_0)+\frac12U''(r_0)(r-r_0)^2$$

Se compara con la energía de un resorte, $\frac12k(r-r_0)^2$, y queda $k=U''(r_0)$.

**Segunda derivada.** Se deriva $U'$:

$$U''(r)=D\left[\frac{13a^{12}}{r^{14}}-\frac{7a^6}{r^8}\right]$$

En $r=a$ las dos fracciones quedan $13/a^2$ y $7/a^2$:

$$k=U''(a)=\frac{D}{a^2}(13-7)=\frac{6D}{a^2}$$

**Comprobación.** $D$ es una energía y $a$ una longitud, así que $D/a^2$ tiene las unidades de una constante de resorte. Además $k>0$, como corresponde a un mínimo.

**Error común.** Olvidar el término de atracción en $U''$ y quedarse con $13D/a^2$. Otro es usar $U(r)=0$ en lugar de $U'(r)=0$: eso da $r=a/\sqrt[6]{2}$, donde la curva cruza el eje.
