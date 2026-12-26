---
notes:
  Introducción a la física moderna: física-moderna/1-introducción
  Dispersión e interacción de la radiación con la materia: física-nuclear/6-radiación-y-materia
---
## Ideas

- Rutherford vio partículas alfa que rebotaban. Eso exige que la carga positiva y casi toda la masa estén en un núcleo muy pequeño.
- Bohr supuso órbitas con momento angular cuantizado que no radian. El átomo solo emite al saltar de una a otra.
- El modelo de Bohr acierta con las energías del hidrógeno, pero no con el momento angular ni con átomos de varios electrones.

## Fórmulas

Modelo de Bohr, para un electrón y un núcleo de carga $Ze$:

$$L=m_evr=n\hbar$$

$$r_n=\frac{n^2}Za_0,\qquad v_n=\frac Zn\alpha c$$

$$E_n=-13{,}6\un{eV}\,\frac{Z^2}{n^2}$$

con $a_0\approx0{,}053\un{nm}$ y $\alpha\approx1/137$. En función de las constantes:

$$a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_ee^2},\qquad\alpha=\frac{e^2}{4\pi\varepsilon_0\hbar c}$$

Líneas espectrales:

$$\frac1\lambda=RZ^2\left(\frac1{n_f^2}-\frac1{n_i^2}\right)$$

con $R\approx1{,}097\times10^7\un{m^{-1}}$. Las series son Lyman ($n_f=1$, ultravioleta), Balmer ($n_f=2$, en parte visible) y Paschen ($n_f=3$, infrarrojo).

Núcleo de masa finita: cambia $m_e$ por la masa reducida. En el positronio las energías son la mitad que en el hidrógeno.

Rutherford, para una partícula de carga $ze$ y energía $K$:

$$\frac{\dd\sigma}{\dd\Omega}=\left(\frac{zZe^2}{16\pi\varepsilon_0K}\right)^2\frac1{\sen^4(\theta/2)}$$

Distancia mínima en un choque de frente:

$$d=\frac{zZe^2}{4\pi\varepsilon_0K}$$

Conviene recordar $e^2/4\pi\varepsilon_0\approx1{,}44\un{eV\,nm}$.

Rayos X: la longitud de onda mínima de un tubo con voltaje $V$ es $hc/eV$. Las líneas características siguen la ley de Moseley:

$$E_{K\alpha}\approx13{,}6\un{eV}\cdot\frac34\,(Z-1)^2$$

## Cómo atacar un problema

1. Para otra fuerza central $F(r)$, repite a Bohr: $mv^2/r=|F|$ y $mvr=n\hbar$ dan $r_n$ y $E_n$.
2. Escala desde el hidrógeno: la energía va como $\mu Z^2/n^2$ y el radio como $n^2/(\mu Z)$.
3. El número de líneas posibles al bajar desde el nivel $n$ es $n(n-1)/2$.

## Cuidado

- En el estado fundamental, Bohr da $L=\hbar$. El valor correcto es $L=0$.
- $K=-E$ y $U=2E$, como en toda órbita circular con fuerza $1/r^2$.
- Al absorber luz, un átomo en el estado fundamental solo muestra las líneas de Lyman.
