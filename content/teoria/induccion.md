---
notes:
  Análisis vectorial: electromagnetismo/1-análisis-vectorial
---
## Ideas

- Un flujo magnético que cambia produce una fuerza electromotriz. Da igual si cambia el campo, el área o el ángulo.
- La corriente inducida se opone al cambio de flujo. Es la ley de Lenz, y viene de la conservación de la energía.
- El campo eléctrico inducido forma líneas cerradas, así que no tiene un potencial.

## Fórmulas

$$\Phi=\int\vec B\cdot\dd\vec A$$

$$\mathcal E=\oint\vec E\cdot\dd\vec\ell=-\frac{\dd\Phi}{\dd t}$$

Con $N$ vueltas, el flujo total se multiplica por $N$.

Varilla de largo $\ell$ que se mueve perpendicular a $B$, y varilla que gira por un extremo:

$$\mathcal E=B\ell v,\qquad\mathcal E=\frac12B\omega\ell^2$$

Dentro de un solenoide cuyo campo cambia, a distancia $r$ del eje:

$$E=\frac r2\left|\frac{\dd B}{\dd t}\right|$$

Fuera de él, con radio $R$, $E=\dfrac{R^2}{2r}\left|\dfrac{\dd B}{\dd t}\right|$.

Autoinducción e inducción mutua:

$$\Phi=LI,\qquad\mathcal E=-L\frac{\dd I}{\dd t}$$

$$\Phi_{21}=MI_1,\qquad M_{12}=M_{21}$$

Solenoide largo de volumen $A\ell$: $L=\mu_0n^2A\ell$.

Energía magnética:

$$U=\frac12LI^2=\int\frac{B^2}{2\mu_0}\,\dd V$$

Carga total que circula cuando el flujo cambia en $\Delta\Phi$:

$$Q=\frac{|\Delta\Phi|}R$$

## Cómo atacar un problema

1. Escribe $\Phi(t)$ y deriva. El signo déjalo para el final y decídelo con Lenz.
2. En los rieles con una varilla, la fuerza magnética frena: $F=B^2\ell^2v/R$. La velocidad límite sale de igualarla a la fuerza que empuja.
3. La potencia mecánica que entregas es la que se disipa en la resistencia. Úsalo para revisar.
4. Para la inductancia mutua, pon la corriente en el circuito cuyo campo es más simple.

## Cuidado

- Un flujo grande y constante no induce nada. Importa cuán rápido cambia.
- Hay campo inducido fuera del solenoide, aunque ahí $B=0$.
- Una espira que se mueve entera dentro de un campo uniforme no tiene corriente.
