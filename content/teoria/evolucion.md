---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
---
## Ideas

- Cada autoestado de la energía solo gana una fase con el tiempo. En una mezcla las fases giran a ritmos distintos, y eso es lo que se ve cambiar.
- Un estado de energía definida es estacionario: ninguna probabilidad cambia.
- Se puede poner el tiempo en los estados (Schrödinger) o en los operadores (Heisenberg). Los valores medios salen iguales.

## Fórmulas

$$i\hbar\frac{\dd}{\dd t}\ket\psi=H\ket\psi$$

Si $H$ no depende del tiempo:

$$\ket{\psi(t)}=\sum_nc_n\,\ee^{-iE_nt/\hbar}\,\ket n$$

$$U(t)=\ee^{-iHt/\hbar}$$

Mezcla de dos niveles: todo oscila con

$$\omega=\frac{|E_2-E_1|}\hbar$$

Imagen de Heisenberg:

$$A(t)=U^\dagger AU$$

$$\frac{\dd A}{\dd t}=\frac i\hbar[H,A]+\frac{\partial A}{\partial t}$$

Teorema de Ehrenfest:

$$\frac{\dd\mean x}{\dd t}=\frac{\mean p}m,\qquad\frac{\dd\mean p}{\dd t}=-\mean{V'(x)}$$

Si $[A,H]=0$, $\mean A$ y las probabilidades de $A$ no cambian.

Espín en un campo magnético $B$ a lo largo de $z$, con $H=\omega_0S_z$: gira alrededor del campo con frecuencia $\omega_0$. Si parte a lo largo de $+x$,

$$\mean{S_x}=\frac\hbar2\cos\omega_0t$$

$$\mean{S_y}=\frac\hbar2\sen\omega_0t$$

Probabilidad de pasar de $\ket1$ a $\ket2$ cuando $H$ los acopla con $w$ y tienen la misma energía:

$$P(t)=\sen^2\frac{|w|t}\hbar$$

Paquete gaussiano libre, con ancho inicial $\sigma$:

$$\Delta x(t)=\sigma\sqrt{1+\left(\frac{\hbar t}{2m\sigma^2}\right)^2}$$

## Cómo atacar un problema

1. Escribe el estado inicial en la base de autoestados de $H$, no en la del operador que se mide.
2. Pon la fase en cada término.
3. Proyecta sobre el estado que preguntan y toma el módulo al cuadrado.
4. Para valores medios de $x$ y $p$ con potenciales hasta cuadráticos, Ehrenfest da las ecuaciones clásicas y evita todo lo anterior.

## Cuidado

- Las probabilidades de medir cada energía no cambian con el tiempo, aunque $H$ no conmute con lo demás.
- Saca una fase común antes de comparar. Solo cuentan las diferencias de energía.
- En general $\mean{V'(x)}\neq V'(\mean x)$. Son iguales si $V$ es a lo sumo cuadrático.
