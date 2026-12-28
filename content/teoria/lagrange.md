---
notes:
  Principios variacionales y ecuaciones de Lagrange: mecánica-clásica/2-principios-variacionales
  Coordenadas generalizadas: mecánica-analítica/3-coordenadas-generalizadas
  "Momento, energía y simetrías": mecánica-analítica/4-momento-y-energía
  Ecuaciones de Hamilton: mecánica-clásica/3-ecuaciones-de-hamilton
proofs:
  Teorema de Noether: ClassicalMechanics/NoetherTheorem
  Ecuaciones de Hamilton: ClassicalMechanics/HamiltonEquations
---
## Ideas

- El movimiento real hace estacionaria la acción $S=\int L\,\dd t$. De ahí salen las ecuaciones de Lagrange.
- Basta una coordenada por cada grado de libertad. Las fuerzas de vínculo no aparecen.
- Cada simetría trae una cantidad conservada. Si una coordenada no aparece en $L$, su momento se conserva. Si el tiempo no aparece, se conserva $H$.

## Fórmulas

$$L=T-V$$

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$$

Momento conjugado y hamiltoniano:

$$p=\frac{\partial L}{\partial\dot q}$$

$$H=\sum_i p_i\dot q_i-L$$

Ecuaciones de Hamilton:

$$\dot q=\frac{\partial H}{\partial p},\qquad\dot p=-\frac{\partial H}{\partial q}$$

Corchetes de Poisson:

$$\{f,g\}=\sum_i\left(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\right)$$

$$\frac{\dd f}{\dd t}=\{f,H\}+\frac{\partial f}{\partial t}$$

Energía cinética en polares y en esféricas:

$$T=\frac m2(\dot r^2+r^2\dot\theta^2)$$

$$T=\frac m2(\dot r^2+r^2\dot\theta^2+r^2\sen^2\theta\,\dot\phi^2)$$

Cálculo de variaciones: la curva que hace estacionaria $\int f(y,y',x)\,\dd x$ cumple

$$\frac{\dd}{\dd x}\frac{\partial f}{\partial y'}=\frac{\partial f}{\partial y}$$

Si $f$ no depende de $x$, entonces $f-y'\,\partial f/\partial y'$ es constante.

Partícula cargada en un campo electromagnético:

$$L=\frac12mv^2-q\phi+q\vec v\cdot\vec A$$

$$H=\frac{(\vec p-q\vec A)^2}{2m}+q\phi$$

## Cómo atacar un problema

1. Escribe $x$ e $y$ de cada masa con las coordenadas elegidas y deriva. Así no se pierde ningún término de $T$.
2. Antes de derivar $L$, mira qué coordenada falta en ella. Su momento es constante.
3. Para pasar a $H$, despeja $\dot q$ en función de $p$ y reemplázalo en todos lados. $H$ no puede quedar con velocidades.

## Cuidado

- $H$ es la energía total cuando los vínculos no dependen del tiempo y $V$ no depende de las velocidades. En un alambre que gira a velocidad fija, $H$ se conserva pero no es $T+V$.
- El momento conjugado no siempre es $mv$. Para un ángulo es un momento angular, y con campo magnético es $m\vec v+q\vec A$.
- Sumar a $L$ la derivada total $\dd F(q,t)/\dd t$ no cambia las ecuaciones de movimiento.
