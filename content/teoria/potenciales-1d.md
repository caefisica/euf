---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
proofs:
  El pozo infinito y el pozo que se ensancha de golpe: QuantumMechanics/InfiniteWell
---
## Ideas

- Donde $E>V$ la función de onda oscila, y donde $E<V$ crece o decae como una exponencial.
- Las energías discretas salen de pedir que la función no crezca en el infinito.
- $\psi$ es continua siempre. $\psi'$ también, salvo donde el potencial es infinito.

## Fórmulas

$$-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi$$

$$k=\frac{\sqrt{2m(E-V)}}\hbar,\qquad\kappa=\frac{\sqrt{2m(V-E)}}\hbar$$

Pozo infinito entre $0$ y $L$:

$$\psi_n=\sqrt{\frac2L}\,\sen\frac{n\pi x}L$$

$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad n=1,2,\dots$$

En una caja de tres dimensiones las energías se suman.

Pozo finito: el estado fundamental es par y siempre existe. Las energías quedan por debajo de las del pozo infinito del mismo ancho.

Potencial $V=-\alpha\,\delta(x)$: hay un solo estado ligado.

$$\kappa=\frac{m\alpha}{\hbar^2},\qquad E=-\frac{m\alpha^2}{2\hbar^2}$$

$$\psi=\sqrt\kappa\,\ee^{-\kappa|x|}$$

En la delta, $\psi'$ salta $-\dfrac{2m\alpha}{\hbar^2}\psi(0)$.

Escalón con $E>V_0$:

$$R=\left(\frac{k_1-k_2}{k_1+k_2}\right)^2,\qquad R+T=1$$

Con $E<V_0$, $R=1$, aunque la función entra un poco en el escalón.

Barrera de ancho $a$ con $E<V_0$ y $\kappa a\gg1$:

$$T\sim\ee^{-2\kappa a}$$

Corriente de probabilidad:

$$j=\frac\hbar m\,\mathrm{Im}\left(\psi^*\frac{\dd\psi}{\dd x}\right)$$

Para $\psi=A\ee^{ikx}$, $j=|A|^2\hbar k/m$.

## Cómo atacar un problema

1. Escribe la solución en cada región y tira los términos que crecen en el infinito.
2. Si $V(x)$ es par, busca por separado las soluciones pares e impares.
3. Iguala $\psi$ y $\psi'$ en cada frontera.
4. Para dibujar o reconocer una función: el estado $n$ tiene $n-1$ nodos, y donde $E-V$ es mayor la onda es más corta y menos alta.

## Cuidado

- En un escalón $T$ no es el cuadrado de la razón de amplitudes: falta el factor $k_2/k_1$.
- En una pared infinita $\psi=0$, pero $\psi'$ salta.
- Si una pared se mueve de golpe, la función de onda no cambia en ese instante. Hay que escribirla en la base del pozo nuevo.
