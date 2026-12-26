---
notes:
  Campo eléctrico y función delta: electromagnetismo/3-electrostática
  Análisis vectorial: electromagnetismo/1-análisis-vectorial
---
## Ideas

- La ley de Gauss vale siempre, pero solo da el campo cuando la simetría permite sacar $E$ de la integral: esfera, cilindro largo o plano grande.
- El potencial es un número, así que se suma más fácil que el campo.
- Dentro de un conductor en equilibrio el campo es cero, y todo el conductor está al mismo potencial.

## Fórmulas

$$\oint\vec E\cdot\dd\vec A=\frac{Q_{\mathrm{int}}}{\varepsilon_0}$$

$$\vec E=-\nabla V,\qquad\nabla^2V=-\frac{\rho}{\varepsilon_0}$$

$$V=\frac1{4\pi\varepsilon_0}\int\frac{\dd q}{r}$$

| Fuente | Campo |
| --- | --- |
| Carga puntual o esfera, por fuera | $\dfrac{Q}{4\pi\varepsilon_0r^2}$ |
| Esfera uniforme, por dentro | $\dfrac{\rho\,r}{3\varepsilon_0}$ |
| Línea infinita | $\dfrac{\lambda}{2\pi\varepsilon_0r}$ |
| Plano infinito | $\dfrac{\sigma}{2\varepsilon_0}$ |
| Junto a un conductor | $\dfrac{\sigma}{\varepsilon_0}$ |

Al cruzar una superficie cargada, la componente normal de $\vec E$ salta $\sigma/\varepsilon_0$. La tangencial y el potencial no saltan.

Dipolo $\vec p$, lejos de él:

$$V=\frac{\vec p\cdot\hat r}{4\pi\varepsilon_0r^2}$$

$$U=-\vec p\cdot\vec E,\qquad\vec\tau=\vec p\times\vec E$$

Energía y capacitores:

$$U=\frac{\varepsilon_0}2\int E^2\,\dd V=\frac12\int\rho V\,\dd V$$

$$C=\frac QV,\qquad U=\frac{Q^2}{2C}$$

Placas paralelas: $C=\varepsilon_0A/d$. Esferas concéntricas: $C=4\pi\varepsilon_0\,ab/(b-a)$. Esfera sola: $C=4\pi\varepsilon_0R$.

La presión sobre la superficie de un conductor es $\sigma^2/2\varepsilon_0$, hacia afuera.

Imagen de una carga $q$ a distancia $d$ de un plano conductor a tierra: una carga $-q$ al otro lado, a la misma distancia. La fuerza es de atracción:

$$F=\frac{q^2}{4\pi\varepsilon_0(2d)^2}$$

Para una esfera a tierra de radio $R$ con $q$ a distancia $a$ del centro, la imagen es $-qR/a$, a distancia $R^2/a$ del centro.

## Cómo atacar un problema

1. Con simetría, usa Gauss y después integra $V=-\int\vec E\cdot\dd\vec\ell$ desde donde conoces $V$.
2. Sin simetría, pero con el punto sobre un eje, integra $\dd q/r$ y luego deriva.
3. Un hueco en una distribución uniforme es la distribución completa más otra de carga opuesta.
4. Con conductores, primero reparte las cargas en las superficies para que $E=0$ adentro.
5. Laplace con condiciones de borde: si una función las cumple, es la única.

## Cuidado

- $E=0$ en un punto no implica $V=0$, ni al revés.
- La energía de un capacitor con la batería conectada y con la batería desconectada cambia en sentidos opuestos cuando se separan las placas.
- El campo en un conductor lo producen todas las cargas, aunque $\sigma/\varepsilon_0$ solo nombre la carga local.
