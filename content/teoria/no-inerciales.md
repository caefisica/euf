---
notes:
  Sistemas no inerciales: mecánica-analítica/8-sistemas-no-inerciales
---
## Ideas

- En un marco acelerado la segunda ley sigue sirviendo si se agregan fuerzas ficticias, todas proporcionales a la masa.
- Un cuerpo en reposo en el marco que gira solo siente la fuerza centrífuga. La de Coriolis aparece cuando se mueve en ese marco.
- El mismo problema se puede resolver en un marco inercial. Hacerlo es una buena forma de revisar.

## Fórmulas

Marco con aceleración $\vec A$, sin girar:

$$m\vec a'=\vec F-m\vec A$$

Dentro de él la gravedad efectiva es $\vec g'=\vec g-\vec A$.

Derivada de un vector visto desde un marco que gira con $\vec\Omega$:

$$\left(\frac{\dd\vec B}{\dd t}\right)_{\mathrm{fijo}}=\left(\frac{\dd\vec B}{\dd t}\right)_{\mathrm{gira}}+\vec\Omega\times\vec B$$

Fuerza de Coriolis, centrífuga y de Euler:

$$\vec F_{\mathrm{Cor}}=-2m\,\vec\Omega\times\vec v'$$

$$\vec F_{\mathrm{cf}}=-m\,\vec\Omega\times(\vec\Omega\times\vec r)$$

$$\vec F_{\mathrm{Eul}}=-m\,\dot{\vec\Omega}\times\vec r$$

La centrífuga vale $m\Omega^2\rho$ y apunta hacia afuera del eje, con $\rho$ la distancia al eje. Viene del potencial $-\frac12m\Omega^2\rho^2$.

En la Tierra, a latitud $\lambda$, la componente vertical de $\vec\Omega$ es $\Omega\sen\lambda$. El plano del péndulo de Foucault gira con esa velocidad angular.

Un cuerpo que cae desde la altura $h$ se desvía hacia el este:

$$d=\frac13\,\Omega g\cos\lambda\left(\frac{2h}{g}\right)^{3/2}$$

## Cómo atacar un problema

1. Busca el marco donde el cuerpo está quieto. Ahí el problema es de equilibrio.
2. En un ascensor o un vagón, cambia $\vec g$ por $\vec g'$ y usa los resultados de siempre. El péndulo oscila con $\sqrt{g'/\ell}$ alrededor de la dirección de $\vec g'$.
3. La superficie de un líquido es perpendicular a la gravedad efectiva. En un balde que gira forma la parábola $z=\Omega^2\rho^2/2g$.

## Cuidado

- Coriolis es perpendicular a la velocidad, así que no trabaja. Desvía hacia la derecha en el hemisferio norte y hacia la izquierda en el sur.
- Usa la velocidad medida en el marco que gira, no la del laboratorio.
- La desviación hacia el este al caer ocurre en los dos hemisferios.
