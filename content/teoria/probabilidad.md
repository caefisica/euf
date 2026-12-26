---
notes:
  Variables aleatorias: física-estadística/1-variables-aleatorias
  Variables aleatorias continuas: física-estadística/2-variables-aleatorias-continuas
  Función característica: física-estadística/3-función-característica
---
## Ideas

- Si todos los casos son igual de probables, la probabilidad es contar los favorables y dividir entre el total.
- Los sucesos independientes se multiplican. Los que no pueden ocurrir a la vez se suman.
- Con muchas partes, las fluctuaciones relativas caen como $1/\sqrt N$. Por eso la termodinámica es tan precisa.

## Fórmulas

Contar:

| Situación | Maneras |
| --- | --- |
| Ordenar $N$ objetos | $N!$ |
| Elegir $n$ de $N$ | $\binom Nn=\frac{N!}{n!(N-n)!}$ |
| $q$ cuantos en $N$ osciladores | $\binom{q+N-1}q$ |

Binomial, con probabilidad $p$ en cada intento:

$$P(n)=\binom Nnp^n(1-p)^{N-n}$$

$$\mean n=Np,\qquad\sigma^2=Np(1-p)$$

Poisson, con $p$ pequeño y media $\lambda=Np$:

$$P(n)=\frac{\lambda^n\ee^{-\lambda}}{n!},\qquad\sigma^2=\lambda$$

Gaussiana:

$$P(x)=\frac1{\sqrt{2\pi}\,\sigma}\,\ee^{-(x-\mu)^2/2\sigma^2}$$

Promedios:

$$\mean f=\int f(x)P(x)\,\dd x$$

$$\sigma^2=\mean{x^2}-\mean x^2$$

Camino al azar de $N$ pasos de largo $a$, a izquierda o derecha por igual:

$$\mean x=0,\qquad\sigma=a\sqrt N$$

Si las variables son independientes, las varianzas se suman.

Cambio de variable:

$$P(y)=P(x)\left|\frac{\dd x}{\dd y}\right|$$

Aproximación de Stirling:

$$\ln N!\approx N\ln N-N$$

Probabilidad condicional:

$$P(A|B)=\frac{P(A\text{ y }B)}{P(B)}$$

## Cómo atacar un problema

1. Pregunta si los objetos se distinguen y si el orden importa.
2. Si preguntan "al menos uno", calcula la probabilidad de ninguno y réstala de uno.
3. Normaliza antes de sacar promedios.
4. Para el valor más probable con $N$ grande, busca el máximo de $\ln P$, no de $P$.

## Cuidado

- El valor más probable y el valor medio no siempre coinciden.
- En una variable continua la probabilidad de un valor exacto es cero. $P(x)$ es una densidad y lleva unidades.
- La desviación crece como $\sqrt N$, y la desviación relativa baja como $1/\sqrt N$. No las confundas.
