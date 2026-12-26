---
notes:
  Análisis vectorial: electromagnetismo/1-análisis-vectorial
  Ondas electromagnéticas: óptica/1-ondas-electromagnéticas
---
## Ideas

- Las cuatro ecuaciones dicen de dónde salen los campos: cargas, corrientes y campos que cambian.
- La corriente de desplazamiento hace que Ampère sea compatible con la conservación de la carga.
- Los campos llevan energía y momento. El vector de Poynting dice cuánta energía cruza una superficie.

## Fórmulas

$$\nabla\cdot\vec E=\frac\rho{\varepsilon_0},\qquad\nabla\cdot\vec B=0$$

$$\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}$$

$$\nabla\times\vec B=\mu_0\vec J+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}$$

Conservación de la carga:

$$\nabla\cdot\vec J+\frac{\partial\rho}{\partial t}=0$$

Potenciales:

$$\vec E=-\nabla\phi-\frac{\partial\vec A}{\partial t},\qquad\vec B=\nabla\times\vec A$$

El cambio $\vec A\to\vec A+\nabla\chi$, $\phi\to\phi-\partial\chi/\partial t$ no altera los campos.

Energía:

$$u=\frac{\varepsilon_0E^2}2+\frac{B^2}{2\mu_0}$$

$$\vec S=\frac1{\mu_0}\vec E\times\vec B$$

$$\frac{\partial u}{\partial t}+\nabla\cdot\vec S=-\vec J\cdot\vec E$$

Capacitor de placas circulares de radio $R$ mientras se carga con corriente $I$, a distancia $r<R$ del eje:

$$B=\frac{\mu_0Ir}{2\pi R^2}$$

Identidades útiles:

$$\nabla\times(\nabla f)=0,\qquad\nabla\cdot(\nabla\times\vec F)=0$$

$$\nabla\times(\nabla\times\vec F)=\nabla(\nabla\cdot\vec F)-\nabla^2\vec F$$

## Cómo atacar un problema

1. Si dan un campo, calcula su divergencia y su rotacional. Las ecuaciones dicen qué fuentes lo producen.
2. Pasa de la forma diferencial a la integral con el teorema de Gauss, $\int\nabla\cdot\vec F\,\dd V=\oint\vec F\cdot\dd\vec A$, o el de Stokes, $\int\nabla\times\vec F\cdot\dd\vec A=\oint\vec F\cdot\dd\vec\ell$.
3. Un campo $\vec B$ propuesto con $\nabla\cdot\vec B\neq0$ es imposible. Es la primera revisión.

## Cuidado

- Si hubiera cargas magnéticas cambiarían dos ecuaciones: $\nabla\cdot\vec B$ tendría una fuente y $\nabla\times\vec E$ un término de corriente magnética.
- En un cable con resistencia, $\vec S$ apunta hacia dentro del cable. La energía entra por los lados.
- Los potenciales no son únicos. Los campos sí.
