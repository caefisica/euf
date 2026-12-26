---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
---
## Ideas

- Los niveles están separados por la misma energía, $\hbar\omega$, y el más bajo no es cero.
- Con los operadores de subida y bajada casi todo se calcula sin integrales.

## Fórmulas

$$H=\frac{p^2}{2m}+\frac12m\omega^2x^2=\hbar\omega\left(a^\dagger a+\frac12\right)$$

$$E_n=\hbar\omega\left(n+\frac12\right),\qquad n=0,1,2,\dots$$

$$a=\sqrt{\frac{m\omega}{2\hbar}}\left(x+\frac{ip}{m\omega}\right)$$

$$[a,a^\dagger]=1$$

$$a\ket n=\sqrt n\,\ket{n-1}$$

$$a^\dagger\ket n=\sqrt{n+1}\,\ket{n+1}$$

Posición y momento:

$$x=\sqrt{\frac\hbar{2m\omega}}\,(a+a^\dagger)$$

$$p=-i\sqrt{\frac{m\hbar\omega}2}\,(a-a^\dagger)$$

En el estado $\ket n$, $\mean x=\mean p=0$ y

$$\mean{x^2}=\frac\hbar{m\omega}\left(n+\frac12\right)$$

$$\mean{p^2}=m\hbar\omega\left(n+\frac12\right)$$

Estado fundamental:

$$\psi_0=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}\ee^{-m\omega x^2/2\hbar}$$

El siguiente es $\psi_1\propto x\,\psi_0$. La paridad de $\psi_n$ es $(-1)^n$.

En tres dimensiones, con la misma $\omega$ en cada eje:

$$E_N=\hbar\omega\left(N+\frac32\right)$$

y la degeneración es $(N+1)(N+2)/2$.

Los valores medios siguen el movimiento clásico:

$$\mean x(t)=\mean x_0\cos\omega t+\frac{\mean p_0}{m\omega}\sen\omega t$$

Estado coherente: $a\ket\alpha=\alpha\ket\alpha$. Es una gaussiana que oscila sin deformarse, y la probabilidad de cada $n$ es de Poisson con media $|\alpha|^2$.

## Cómo atacar un problema

1. Escribe $x$ y $p$ con $a$ y $a^\dagger$, y quédate con los términos que devuelven el mismo $n$.
2. $x$ conecta $n$ solo con $n\pm1$. $x^2$ lo conecta con $n$ y $n\pm2$.
3. Un término lineal $-Fx$ se absorbe completando el cuadrado: corre el centro y baja todas las energías en $F^2/2m\omega^2$.
4. Medio oscilador, con una pared en $x=0$, solo conserva los estados impares: $\frac32\hbar\omega$, $\frac72\hbar\omega$ y así.

## Cuidado

- Los estados se cuentan desde $n=0$. El estado $\ket n$ tiene $n$ nodos.
- $a$ y $a^\dagger$ no son hermíticos, así que no son cantidades medibles.
- En cada estado estacionario la energía cinética y la potencial son iguales en promedio.
