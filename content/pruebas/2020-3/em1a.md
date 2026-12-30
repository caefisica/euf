---
title: Radio de una esfera gaussiana atravesada por un alambre
topics: [electrostatica]
paper: false
---
# en
A long straight wire with linear charge density $\lambda_0$ passes through the center of a Gaussian sphere. The electric flux through the surface of the sphere is $\Phi_E$. What is the radius $R$ of the sphere?

- [x] $R=\dfrac12\dfrac{\epsilon_0\Phi_E}{\lambda_0}$
- [ ] $R=\dfrac{\epsilon_0\Phi_E}{\lambda_0}$
- [ ] $R=\dfrac{\epsilon_0\Phi_E}{\lambda_0}\ln(2)$
- [ ] $R=\dfrac{2\epsilon_0\Phi_E}{\lambda_0}$
- [ ] $R=\dfrac{1}{\ln(2)}\dfrac{\epsilon_0\Phi_E}{\lambda_0}$

# es
Un alambre recto y largo con densidad lineal de carga $\lambda_0$ pasa por el centro de una esfera gaussiana. El flujo eléctrico a través de la superficie de la esfera es $\Phi_E$. ¿Cuál es el radio $R$ de la esfera?

# pistas
1. La ley de Gauss relaciona el flujo solo con la carga encerrada.
2. ¿Qué longitud de alambre queda dentro de la esfera?

# errores
1. Toma $R$ como la longitud de alambre dentro de la esfera. El alambre pasa por el centro, así que adentro queda un diámetro, $2R$.
2. El logaritmo aparece al calcular el potencial de un alambre, no el flujo. El flujo solo depende de la carga encerrada.
3. Pone el factor 2 al revés: la carga encerrada es $2R\lambda_0$, así que al despejar $R$ el 2 divide.
4. Aquí no hay que integrar $1/r$, que es de donde sale un logaritmo. Basta la ley de Gauss.

# solución
La ley de Gauss da el flujo a partir de la carga encerrada, sin calcular el campo.

**Carga encerrada.** El alambre pasa por el centro, así que el tramo que queda dentro de la esfera es un diámetro, de longitud $2R$:

$$q_\text{enc}=2R\lambda_0$$

**Ley de Gauss.**

$$\Phi_E=\frac{q_\text{enc}}{\epsilon_0}=\frac{2R\lambda_0}{\epsilon_0}$$

Despejamos el radio:

$$R=\frac{\epsilon_0\Phi_E}{2\lambda_0}$$

**Por qué no hace falta el campo.** El campo del alambre no es uniforme sobre la esfera ni perpendicular a ella, y calcular la integral sería largo. La ley de Gauss vale igual, con cualquier superficie cerrada.

**Comprobación.** Con el campo del alambre, $E=\lambda_0/(2\pi\epsilon_0s)$, el flujo por un cilindro de radio $s$ y altura $2R$ es $E\cdot2\pi s\cdot2R=2R\lambda_0/\epsilon_0$: el mismo, porque encierra la misma carga.
