---
title: Campo en la superficie de un conductor
topics: [electrostatica]
---

# pt

Considere um condutor macroscópico de forma arbitrária, cuja superfície é fechada e suave. Partindo da lei de Gauss e considerando que o rotacional do campo eletrostático é nulo:

(a) Calcule o campo elétrico no interior do condutor;

(b) Obtenha a componente normal do campo elétrico na superfície externa do condutor em termos da densidade superficial de carga;

(c) Obtenha a componente tangencial do campo elétrico na superfície do condutor.

# es

Considera un conductor macroscópico de forma arbitraria, cuya superficie es cerrada y suave. Partiendo de la ley de Gauss y considerando que el rotacional del campo electrostático es nulo:

(a) Calcula el campo eléctrico en el interior del conductor.

(b) Obtén la componente normal del campo eléctrico en la superficie externa del conductor en términos de la densidad superficial de carga.

(c) Obtén la componente tangencial del campo eléctrico en la superficie del conductor.

# pistas

(a) ¿Qué harían las cargas libres si el campo interior no fuera nulo?

(b) Aplica la ley de Gauss a un cilindro muy bajo, con una tapa dentro del conductor y otra fuera.

(c) Calcula la circulación de $\vec E$ en un rectángulo muy estrecho, con un lado dentro del conductor y otro fuera.

# resultados

(a) $\vec E=0$. Tu respuesta debe decir que las cargas libres están en reposo.

(b) $E_n=\dfrac\sigma{\epsilon_0}$

(c) $E_t=0$

# solución

(a) **Equilibrio.** Un conductor tiene cargas libres. Si hubiera un campo en su interior, esas cargas se moverían y el problema no sería electrostático. En equilibrio:

$$\vec E=0$$

**Dónde está la carga.** Cualquier superficie cerrada dentro del conductor tiene flujo nulo. Por la ley de Gauss, no encierra carga neta:

$$\rho=\epsilon_0\nabla\cdot\vec E=0$$

Toda la carga neta está en la superficie, con densidad $\sigma$.

(b) **Superficie de Gauss.** Se toma un cilindro con tapas de área $A$ paralelas a la superficie, una justo dentro y otra justo fuera. $A$ es tan pequeña que la superficie parece plana y $\sigma$ es uniforme.

**Flujo.** Hay tres contribuciones:

- La tapa interior no aporta, porque dentro $\vec E=0$.
- La cara lateral no aporta cuando la altura tiende a cero.
- La tapa exterior aporta $E_nA$.

**Ley de Gauss.** La carga encerrada es $\sigma A$:

$$E_nA=\frac{\sigma A}{\epsilon_0}$$

$$E_n=\frac\sigma{\epsilon_0}$$

El campo sale del conductor donde $\sigma>0$ y entra donde $\sigma<0$.

(c) **Circulación nula.** Como $\nabla\times\vec E=0$, el teorema de Stokes da, en cualquier curva cerrada:

$$\oint\vec E\cdot d\vec\ell=0$$

**Rectángulo.** Tiene dos lados de longitud $L$ paralelos a la superficie, uno justo dentro y otro justo fuera, y dos lados cortos que la atraviesan:

- El lado interior no aporta, porque $\vec E=0$.
- Los lados cortos no aportan cuando su longitud tiende a cero.
- El lado exterior aporta $E_tL$.

$$E_tL=0$$

$$E_t=0$$

El rectángulo puede tener cualquier orientación sobre la superficie, así que toda la componente tangencial es nula. El campo exterior es normal:

$$\vec E=\frac\sigma{\epsilon_0}\,\hat n$$
