---
title: Oscilaciones pequeñas de la molécula de LiBr
topics: [oscilaciones]
paper: true
---
# pt
A energia potencial de uma molécula de LiBr pode ser descrita aproximadamente como

$$U(r)=\alpha e^2\left[\frac{C}{7r^7}-\frac1r\right],$$

onde $\alpha$ e $C$ são constantes positivas, $e$ é o módulo da carga do elétron e $r$ é a distância relativa entre os dois átomos. O comportamento de $U(r)$ é apresentado na figura abaixo. Determine a distância interatômica $r_0$ de equilíbrio da molécula e a "constante de mola" $k$ (ou constante de força), assumindo uma aproximação harmônica no entorno de $r_0$.

```plot
alt: "U(r) desce de valores muito positivos, cruza o zero, tem um mínimo negativo em r0 e depois sobe devagar até zero. Uma parábola tracejada acompanha o mínimo."
x: "*r*"
y: "*U*(*r*)"
xs: [0, 4.2]
ys: [-1.05, 0.9]
yticks: {0: "0"}
hlines: [0]
size: [340, 200]
curves: [{points: [[0.668, 0.898], [0.669, 0.876], [0.672, 0.811], [0.677, 0.708], [0.684, 0.574], [0.693, 0.418], [0.704, 0.249], [0.717, 0.077], [0.731, -0.090], [0.748, -0.246], [0.767, -0.386], [0.787, -0.508], [0.810, -0.609], [0.834, -0.691], [0.861, -0.754], [0.889, -0.800], [0.920, -0.831], [0.952, -0.849], [0.986, -0.857], [1.023, -0.856], [1.061, -0.848], [1.101, -0.835], [1.143, -0.819], [1.187, -0.799], [1.234, -0.778], [1.282, -0.755], [1.332, -0.732], [1.384, -0.708], [1.438, -0.684], [1.493, -0.661], [1.551, -0.638], [1.611, -0.616], [1.673, -0.594], [1.737, -0.573], [1.803, -0.552], [1.870, -0.533], [1.940, -0.514], [2.011, -0.496], [2.085, -0.479], [2.161, -0.462], [2.238, -0.446], [2.318, -0.431], [2.399, -0.417], [2.482, -0.403], [2.568, -0.389], [2.655, -0.376], [2.744, -0.364], [2.835, -0.353], [2.929, -0.341], [3.024, -0.331], [3.121, -0.320], [3.220, -0.311], [3.321, -0.301], [3.424, -0.292], [3.529, -0.283], [3.636, -0.275], [3.745, -0.267], [3.856, -0.259], [3.968, -0.252], [4.083, -0.245], [4.200, -0.238]]}, {dashed: true, points: [[0.700, -0.587], [0.738, -0.650], [0.775, -0.705], [0.812, -0.752], [0.850, -0.790], [0.887, -0.819], [0.925, -0.840], [0.963, -0.853], [1.000, -0.857], [1.038, -0.853], [1.075, -0.840], [1.113, -0.819], [1.150, -0.790], [1.188, -0.752], [1.225, -0.705], [1.262, -0.650], [1.300, -0.587]]}, {dashed: true, points: [[1, 0], [1, -0.857]]}]
labels: [{at: [1, 0.1], text: "*r*_0", anchor: "start"}]
```

- [x] $r_0=C^{1/6}$ e $k=\dfrac{6\alpha e^2}{\sqrt C}$
- [ ] $r_0=C^{1/6}$ e $k=\dfrac{6}{\sqrt C}$
- [ ] $r_0=\left(\dfrac C7\right)^{1/6}$ e $k=\dfrac{6\sqrt7\alpha e^2}{\sqrt C}$
- [ ] $r_0=\left(\dfrac C7\right)^{1/6}$ e $k=\dfrac{6\sqrt7}{\sqrt C}$
- [ ] $r_0=\alpha e^2C^{1/6}$ e $k=\sqrt{\dfrac{\alpha e^2}{C}}$

# es
La energía potencial de una molécula de LiBr se puede describir de forma aproximada como

$$U(r)=\alpha e^2\left[\frac{C}{7r^7}-\frac1r\right],$$

donde $\alpha$ y $C$ son constantes positivas, $e$ es el módulo de la carga del electrón y $r$ es la distancia relativa entre los dos átomos. La figura muestra el comportamiento de $U(r)$. Determina la distancia interatómica de equilibrio $r_0$ de la molécula y la "constante de resorte" $k$ (o constante de fuerza), con una aproximación armónica alrededor de $r_0$.

```plot
alt: "U(r) baja desde valores muy positivos, cruza el cero, tiene un mínimo negativo en r0 y luego sube despacio hacia cero. Una parábola punteada acompaña al mínimo."
x: "*r*"
y: "*U*(*r*)"
xs: [0, 4.2]
ys: [-1.05, 0.9]
yticks: {0: "0"}
hlines: [0]
size: [340, 200]
curves: [{points: [[0.668, 0.898], [0.669, 0.876], [0.672, 0.811], [0.677, 0.708], [0.684, 0.574], [0.693, 0.418], [0.704, 0.249], [0.717, 0.077], [0.731, -0.090], [0.748, -0.246], [0.767, -0.386], [0.787, -0.508], [0.810, -0.609], [0.834, -0.691], [0.861, -0.754], [0.889, -0.800], [0.920, -0.831], [0.952, -0.849], [0.986, -0.857], [1.023, -0.856], [1.061, -0.848], [1.101, -0.835], [1.143, -0.819], [1.187, -0.799], [1.234, -0.778], [1.282, -0.755], [1.332, -0.732], [1.384, -0.708], [1.438, -0.684], [1.493, -0.661], [1.551, -0.638], [1.611, -0.616], [1.673, -0.594], [1.737, -0.573], [1.803, -0.552], [1.870, -0.533], [1.940, -0.514], [2.011, -0.496], [2.085, -0.479], [2.161, -0.462], [2.238, -0.446], [2.318, -0.431], [2.399, -0.417], [2.482, -0.403], [2.568, -0.389], [2.655, -0.376], [2.744, -0.364], [2.835, -0.353], [2.929, -0.341], [3.024, -0.331], [3.121, -0.320], [3.220, -0.311], [3.321, -0.301], [3.424, -0.292], [3.529, -0.283], [3.636, -0.275], [3.745, -0.267], [3.856, -0.259], [3.968, -0.252], [4.083, -0.245], [4.200, -0.238]]}, {dashed: true, points: [[0.700, -0.587], [0.738, -0.650], [0.775, -0.705], [0.812, -0.752], [0.850, -0.790], [0.887, -0.819], [0.925, -0.840], [0.963, -0.853], [1.000, -0.857], [1.038, -0.853], [1.075, -0.840], [1.113, -0.819], [1.150, -0.790], [1.188, -0.752], [1.225, -0.705], [1.262, -0.650], [1.300, -0.587]]}, {dashed: true, points: [[1, 0], [1, -0.857]]}]
labels: [{at: [1, 0.1], text: "*r*_0", anchor: "start"}]
```

- [x] $r_0=C^{1/6}$ y $k=\dfrac{6\alpha e^2}{\sqrt C}$
- [ ] $r_0=C^{1/6}$ y $k=\dfrac{6}{\sqrt C}$
- [ ] $r_0=\left(\dfrac C7\right)^{1/6}$ y $k=\dfrac{6\sqrt7\alpha e^2}{\sqrt C}$
- [ ] $r_0=\left(\dfrac C7\right)^{1/6}$ y $k=\dfrac{6\sqrt7}{\sqrt C}$
- [ ] $r_0=\alpha e^2C^{1/6}$ y $k=\sqrt{\dfrac{\alpha e^2}{C}}$

# pistas
1. El equilibrio está en el mínimo de $U$, donde $U'(r_0)=0$.
2. Cerca del mínimo, $U(r)\approx U(r_0)+\frac12U''(r_0)(r-r_0)^2$. Compara con la energía de un resorte.
3. Antes de reemplazar $r_0$ en $U''$, escribe $C$ como una potencia de $r_0$.

# errores

1. La distancia es correcta, pero $k$ pierde el factor $\alpha e^2$. Si la energía se duplica, la constante de resorte también.
2. Busca dónde $U(r)=0$ en lugar de dónde $U'(r)=0$. En $(C/7)^{1/6}$ la curva cruza el eje, y el mínimo está más lejos.
3. Usa el punto donde $U(r)=0$, no el mínimo. Además, $k$ pierde el factor $\alpha e^2$.
4. La posición del mínimo no depende de $\alpha e^2$, que multiplica a toda la energía. Tampoco va dentro de una raíz en $k$.

# solución
El equilibrio está donde la fuerza $-U'(r)$ es cero. La constante de resorte sale de aproximar $U$ por una parábola en ese punto.

**Equilibrio.** Se deriva cada término: $\frac{C}{7}r^{-7}$ da $-Cr^{-8}$, y $-r^{-1}$ da $r^{-2}$:

$$U'(r)=\alpha e^2\left[-\frac{C}{r^8}+\frac{1}{r^2}\right]$$

Se iguala a cero y se multiplica por $r_0^8$:

$$\frac{1}{r_0^2}=\frac{C}{r_0^8}\quad\Rightarrow\quad r_0^6=C$$

$$r_0=C^{1/6}$$

**Aproximación armónica.** Cerca de $r_0$ se desarrolla $U$ en serie de Taylor. El término lineal es cero, porque $U'(r_0)=0$:

$$U(r)\approx U(r_0)+\frac12U''(r_0)(r-r_0)^2$$

Se compara con la energía de un resorte, $\frac12k(r-r_0)^2$, y queda $k=U''(r_0)$.

**Segunda derivada.** Se deriva $U'$:

$$U''(r)=\alpha e^2\left[\frac{8C}{r^9}-\frac{2}{r^3}\right]$$

En $r_0$ se reemplaza $C=r_0^6$. El primer término queda $8r_0^6/r_0^9=8/r_0^3$, con el mismo denominador que el segundo. Como $r_0^3=\sqrt C$,

$$k=\alpha e^2\,\frac{8-2}{r_0^3}=\frac{6\alpha e^2}{\sqrt C}$$

**Comprobación.** $\alpha e^2/r$ es una energía, así que $\alpha e^2/r_0^3$ es energía entre longitud al cuadrado, las unidades de $k$. Una expresión sin $\alpha e^2$ no las tiene.

**Error común.** Usar $U(r)=0$ en lugar de $U'(r)=0$. Eso da $r=(C/7)^{1/6}$, el punto donde la curva cruza el eje, no el mínimo.
