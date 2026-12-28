---
notes:
  Operadores de posición y de momento: cuántica/1-operadores-de-posición-y-momento
proofs:
  El conmutador de la posición y el momento: QuantumMechanics/CanonicalCommutation
  Los estados de momento definido son ondas planas: QuantumMechanics/PlaneWaves
---
## Ideas

- El estado es un vector y cada cantidad medible es un operador hermítico. Los resultados posibles son sus autovalores.
- La probabilidad de un resultado es el cuadrado del módulo de la componente del estado en esa dirección.
- Después de medir, el estado queda proyectado sobre el resultado. Una segunda medida igual e inmediata da lo mismo.

## Fórmulas

Si $A\ket{a_n}=a_n\ket{a_n}$ y $\ket\psi=\sum c_n\ket{a_n}$:

$$c_n=\langle a_n|\psi\rangle,\qquad P(a_n)=|c_n|^2$$

$$\mean A=\langle\psi|A|\psi\rangle=\sum_n|c_n|^2a_n$$

$$\Delta A=\sqrt{\mean{A^2}-\mean A^2}$$

Si un autovalor está degenerado, se suman los $|c_n|^2$ de todos sus estados.

Posición y momento:

$$P(x)\,\dd x=|\psi(x)|^2\,\dd x$$

$$p=-i\hbar\frac{\dd}{\dd x},\qquad[x,p]=i\hbar$$

$$\phi(p)=\frac1{\sqrt{2\pi\hbar}}\int\ee^{-ipx/\hbar}\,\psi(x)\,\dd x$$

Incertidumbre:

$$\Delta A\,\Delta B\ge\frac12\left|\mean{[A,B]}\right|$$

$$\Delta x\,\Delta p\ge\frac\hbar2$$

La igualdad se alcanza con una gaussiana.

Conmutadores:

$$[A,BC]=[A,B]C+B[A,C]$$

$$[x,f(p)]=i\hbar f'(p),\qquad[p,f(x)]=-i\hbar f'(x)$$

Dos observables tienen una base común de autoestados si y solo si conmutan.

Completitud y matrices:

$$\sum_n\ket{a_n}\bra{a_n}=1$$

$$A_{mn}=\langle a_m|A|a_n\rangle$$

Operador densidad: $\rho=\sum p_i\ket{\psi_i}\bra{\psi_i}$, con $\mean A=\mathrm{Tr}(\rho A)$. Es un estado puro si $\mathrm{Tr}\,\rho^2=1$.

## Cómo atacar un problema

1. Normaliza primero.
2. Escribe el estado en la base del operador que se mide. Las probabilidades se leen de los coeficientes.
3. En una secuencia de medidas, proyecta, normaliza y vuelve a empezar en la base siguiente.
4. Para $\mean{x}$ y $\mean{p}$ revisa la simetría: si $\psi$ es par o impar, $\mean x=0$. Si $\psi$ es real, $\mean p=0$.

## Cuidado

- Una fase global no se puede medir. La fase relativa entre dos componentes sí cambia los resultados.
- El valor medio puede no ser ninguno de los resultados posibles.
- $(AB)^\dagger=B^\dagger A^\dagger$. El producto de dos operadores hermíticos solo es hermítico si conmutan.
