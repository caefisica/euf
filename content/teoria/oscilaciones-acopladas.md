---
notes:
  Movimiento en una dimensión: mecánica-analítica/5-movimiento-en-una-dimensión
---
## Ideas

- En un modo normal todas las partes oscilan con la misma frecuencia y en fase o en oposición.
- Hay tantos modos como grados de libertad. Cualquier movimiento es una suma de ellos.
- La simetría suele dar los modos sin resolver ecuaciones: uno simétrico y otro antisimétrico.

## Fórmulas

Cerca del equilibrio la energía es cuadrática:

$$T=\frac12\dot{\vec q}^{\,T}\mathbf M\,\dot{\vec q},\qquad V=\frac12\vec q^{\,T}\mathbf K\,\vec q$$

Frecuencias y formas de los modos:

$$\det(\mathbf K-\omega^2\mathbf M)=0$$

$$(\mathbf K-\omega^2\mathbf M)\,\vec a=0$$

Dos masas $m$ iguales, unidas a las paredes por resortes $k$ y entre sí por un resorte $k'$:

- Se mueven juntas: $\omega^2=k/m$. El resorte del medio no se estira.
- Se mueven opuestas: $\omega^2=(k+2k')/m$.

Dos péndulos iguales unidos por un resorte $k'$ a la altura de las masas:

$$\omega_1^2=\frac g\ell,\qquad\omega_2^2=\frac g\ell+\frac{2k'}{m}$$

Dos masas libres unidas por un resorte $k$, con $\mu$ la masa reducida:

$$\omega^2=\frac k\mu$$

El otro modo tiene $\omega=0$: es la traslación de todo el sistema.

Molécula lineal con masas $m$, $M$, $m$ y dos resortes $k$:

$$\omega_1^2=\frac km,\qquad\omega_2^2=\frac km+\frac{2k}M$$

Con acoplamiento débil la energía va y viene entre los dos osciladores. El paso completo de uno al otro tarda $\pi/|\omega_2-\omega_1|$.

## Cómo atacar un problema

1. Escribe la fuerza sobre cada masa cuando todas se desplazan un poco.
2. Con dos masas iguales, prueba $x_1=x_2$ y $x_1=-x_2$. Reemplaza y lee $\omega$.
3. Si no hay simetría, arma $\mathbf K$ y resuelve el determinante. Es una ecuación de segundo grado en $\omega^2$.
4. Las condiciones iniciales dicen cuánto hay de cada modo.

## Cuidado

- El signo de los términos cruzados de $\mathbf K$ importa: un resorte entre dos masas da $-k'$ fuera de la diagonal.
- Un modo con $\omega=0$ no es un error. Aparece siempre que el sistema puede moverse entero sin estirar nada.
- La suma de los $\omega^2$ es la traza de $\mathbf M^{-1}\mathbf K$. Sirve para revisar.
