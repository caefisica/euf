---
notes:
  Ondas electromagnéticas: óptica/1-ondas-electromagnéticas
  Polarización: óptica/3-polarización
  Interferencia: óptica/4-interferencia
proofs:
  Ángulo de Brewster: Optics/BrewsterAngle
  Red de difracción: Optics/DiffractionGrating
---
## Ideas

- En una onda plana en el vacío, $\vec E$, $\vec B$ y la dirección de avance son perpendiculares entre sí, y los dos campos van en fase.
- Al pasar a otro medio la frecuencia no cambia. Cambian la velocidad y la longitud de onda.
- Una carga radia cuando acelera. Con velocidad constante no radia.

## Fórmulas

$$\nabla^2\vec E=\frac1{c^2}\frac{\partial^2\vec E}{\partial t^2},\qquad c=\frac1{\sqrt{\mu_0\varepsilon_0}}$$

$$\vec E=\vec E_0\cos(\vec k\cdot\vec r-\omega t)$$

$$\vec B=\frac1c\,\hat k\times\vec E,\qquad\omega=ck$$

Intensidad y presión de radiación:

$$I=\mean S=\frac12c\varepsilon_0E_0^2$$

La presión es $I/c$ si la superficie absorbe todo y $2I/c$ si refleja todo.

En un medio de índice $n$, $v=c/n$ y $\lambda=\lambda_0/n$, con $n\approx\sqrt{\varepsilon/\varepsilon_0}$.

Reflexión y refracción:

$$n_1\sen\theta_1=n_2\sen\theta_2$$

$$\sen\theta_c=\frac{n_2}{n_1},\qquad\tan\theta_B=\frac{n_2}{n_1}$$

El primero es el ángulo crítico, que existe si $n_1>n_2$. El segundo es el de Brewster: la luz reflejada queda polarizada perpendicular al plano de incidencia.

Incidencia normal:

$$R=\left(\frac{n_1-n_2}{n_1+n_2}\right)^2,\qquad T=1-R$$

Ley de Malus para un polarizador: $I=I_0\cos^2\theta$. Luz no polarizada: pasa la mitad.

En un buen conductor la onda decae en la distancia

$$\delta=\sqrt{\frac2{\mu\sigma\omega}}$$

En un plasma, $\omega^2=\omega_p^2+c^2k^2$, y solo se propaga si $\omega>\omega_p$.

Radiación de una carga lenta y de un dipolo oscilante:

$$P=\frac{q^2a^2}{6\pi\varepsilon_0c^3}$$

$$\mean P=\frac{\mu_0p_0^2\omega^4}{12\pi c}$$

La intensidad del dipolo va como $\sen^2\theta/r^2$: es cero a lo largo de su eje.

## Cómo atacar un problema

1. Lee $\vec k$ en la fase. $\cos(kz-\omega t)$ avanza hacia $+z$ y $\cos(kz+\omega t)$ hacia $-z$.
2. Halla la dirección de $\vec B$ con $\vec E\times\vec B\parallel\vec k$.
3. En una frontera, iguala las componentes tangenciales de $\vec E$ y de $\vec H$.
4. Polarización: dos componentes en fase dan lineal. Con amplitudes iguales y $90°$ de diferencia dan circular.

## Cuidado

- $I$ es un promedio en el tiempo. El factor $\frac12$ sale de $\mean{\cos^2}$.
- En incidencia normal sobre un medio de mayor índice, la onda reflejada sale invertida: $\vec E$ cambia de signo.
- En una onda estacionaria $\vec E$ y $\vec B$ están desfasados $90°$, y en promedio no llevan energía.
