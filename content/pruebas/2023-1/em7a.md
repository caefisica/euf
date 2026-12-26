---
title: Flujo de energía con un campo que decae
topics: [maxwell, ondas]
paper: true
---
# pt
O campo elétrico no interior de um cilindro em que se fez vácuo é $\vec E(t)=E_0e^{-t/\tau}\,\hat e_z$, sendo $\hat e_z$ o vetor unitário na direção do eixo de simetria do cilindro, com $E_0>0$ e $\tau>0$ constantes. Em coordenadas cilíndricas, o vetor de Poynting no interior do cilindro é

- [x] $\dfrac{\epsilon_0\rho}{2\tau}E_0^2e^{-2t/\tau}\,\hat e_\rho$
- [ ] $\dfrac{\epsilon_0\rho}{2\tau}E_0^2e^{-2t/\tau}\,\hat e_\varphi$
- [ ] $\dfrac{\epsilon_0}{2}E_0^2e^{-2t/\tau}\,\hat e_z$
- [ ] $\dfrac{\epsilon_0}{2}E_0^2e^{-2t/\tau}\,\hat e_\varphi$
- [ ] $0$

# es
El campo eléctrico en el interior de un cilindro en el que se hizo vacío es $\vec E(t)=E_0e^{-t/\tau}\,\hat e_z$, donde $\hat e_z$ es el vector unitario en la dirección del eje de simetría del cilindro, con $E_0>0$ y $\tau>0$ constantes. En coordenadas cilíndricas, el vector de Poynting en el interior del cilindro es

# pistas
1. No hay corriente en el vacío, pero un campo eléctrico que cambia también crea un campo magnético.
2. Aplica la ley de Ampère-Maxwell a un círculo de radio $\rho$ centrado en el eje.
3. El vector de Poynting es $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B$. Usa $\hat e_z\times\hat e_\varphi=-\hat e_\rho$.

# solución
**El campo magnético.** Por simetría, $\vec B$ da vueltas alrededor del eje. En un círculo de radio $\rho$, sin corriente,

$$B_\varphi\,(2\pi\rho)=\mu_0\epsilon_0\,\pi\rho^2\,\frac{\dd E}{\dd t}$$

$$B_\varphi=-\frac{\mu_0\epsilon_0\rho}{2\tau}\,E_0e^{-t/\tau}$$

**El vector de Poynting.** Con $\hat e_z\times\hat e_\varphi=-\hat e_\rho$,

$$\vec S=\frac{1}{\mu_0}E\,B_\varphi\,(\hat e_z\times\hat e_\varphi)=\frac{\epsilon_0\rho}{2\tau}\,E_0^2e^{-2t/\tau}\,\hat e_\rho$$

**Comprobación.** El campo decae, así que la energía debe salir, y $\vec S$ apunta hacia fuera. Por unidad de longitud sale $2\pi\rho S=\pi\rho^2\,\dfrac{\epsilon_0E_0^2}{\tau}e^{-2t/\tau}$. Es justo lo que pierde la energía eléctrica $\pi\rho^2\,\frac12\epsilon_0E^2$ por unidad de tiempo.

**Un detalle del enunciado.** Un campo eléctrico uniforme que cambia en el tiempo no cumple del todo la ley de Faraday, porque el $\vec B$ que crea también cambia. La respuesta es una buena aproximación cuando $\rho$ es mucho menor que $c\tau$.
