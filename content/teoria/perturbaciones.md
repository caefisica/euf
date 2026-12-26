---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
---
## Ideas

- Si a un problema resuelto se le agrega un término pequeño, las energías cambian poco. El primer cambio es el valor medio de ese término en el estado sin perturbar.
- Si varios estados tienen la misma energía, primero hay que encontrar las combinaciones que la perturbación no mezcla.

## Fórmulas

$$H=H_0+\lambda W$$

Primer orden, sin degeneración:

$$E_n^{(1)}=\langle n|W|n\rangle$$

$$\ket{n}^{(1)}=\sum_{k\neq n}\frac{\langle k|W|n\rangle}{E_n^{(0)}-E_k^{(0)}}\,\ket k$$

Segundo orden:

$$E_n^{(2)}=\sum_{k\neq n}\frac{|\langle k|W|n\rangle|^2}{E_n^{(0)}-E_k^{(0)}}$$

Con degeneración: arma la matriz de $W$ solo entre los estados que comparten la energía. Sus autovalores son los cambios de primer orden:

$$\det(W_{ij}-E^{(1)}\delta_{ij})=0$$

Sistema de dos niveles, solución exacta de $H=\begin{pmatrix}E_1&w\\w^*&E_2\end{pmatrix}$:

$$E_\pm=\frac{E_1+E_2}2\pm\sqrt{\left(\frac{E_1-E_2}2\right)^2+|w|^2}$$

Método variacional: para cualquier estado de prueba,

$$\frac{\langle\psi|H|\psi\rangle}{\langle\psi|\psi\rangle}\ge E_0$$

Ejemplos conocidos:

- Oscilador con $W=bx^4$: $E_n^{(1)}=\dfrac{3b\hbar^2}{4m^2\omega^2}(2n^2+2n+1)$.
- Oscilador con $W=bx^3$ o $W=-Fx$: el primer orden es cero.
- Hidrógeno en un campo eléctrico: el nivel $n=1$ no cambia en primer orden. El nivel $n=2$ se abre en tres.

## Cómo atacar un problema

1. Mira la paridad antes de integrar. Si $W$ es impar y el estado tiene paridad definida, el primer orden es cero.
2. Pregunta si el nivel está degenerado. Si lo está, busca un operador que conmute con $H_0$ y con $W$: su base ya deja diagonal la matriz.
3. En el segundo orden, busca qué $\langle k|W|n\rangle$ no son cero. Suelen ser uno o dos.
4. Si existe la solución exacta, desarróllala en serie para revisar.

## Cuidado

- El segundo orden siempre baja la energía del estado fundamental.
- La aproximación pide que $|\langle k|W|n\rangle|$ sea mucho menor que la separación entre niveles.
- En el pozo infinito, una perturbación constante en media caja sube todas las energías en la mitad de su valor, pero solo en primer orden.
