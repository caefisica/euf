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

# errores

1. El módulo está bien, pero $\hat e_\varphi$ es la dirección de $\vec B$. El vector de Poynting es perpendicular a $\vec E$ y a $\vec B$, así que va en $\hat e_\rho$.
2. Es la densidad de energía eléctrica, no un flujo. Además, $\vec S$ no puede ir en la dirección de $\vec E$.
3. Es la densidad de energía eléctrica, no un flujo. Además, $\hat e_\varphi$ es la dirección de $\vec B$, y $\vec S$ es perpendicular a $\vec B$.
4. Olvida la corriente de desplazamiento. El campo eléctrico cambia con el tiempo y crea un campo magnético.

# solución
El vector de Poynting es $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B$. Falta el campo magnético, que nace del campo eléctrico variable según la ley de Ampère-Maxwell.

**El campo magnético.** Por simetría, $\vec B$ da vueltas alrededor del eje y su módulo depende solo de $\rho$. Tomamos un círculo de radio $\rho$ alrededor del eje. En el vacío no hay corriente, y el flujo eléctrico por el círculo es $\pi\rho^2E$:

$$B_\varphi\,(2\pi\rho)=\mu_0\epsilon_0\,\pi\rho^2\,\frac{\dd E}{\dd t}$$

Dividimos entre $2\pi\rho$:

$$B_\varphi=\frac{\mu_0\epsilon_0\rho}{2}\,\frac{\dd E}{\dd t}$$

La derivada de $E_0e^{-t/\tau}$ es $-\dfrac{E_0}{\tau}e^{-t/\tau}$:

$$B_\varphi=-\frac{\mu_0\epsilon_0\rho}{2\tau}\,E_0e^{-t/\tau}$$

**El vector de Poynting.** Los dos campos son perpendiculares:

$$\vec S=\frac{1}{\mu_0}E\,B_\varphi\,(\hat e_z\times\hat e_\varphi)$$

En coordenadas cilíndricas $\hat e_z\times\hat e_\varphi=-\hat e_\rho$. Ese signo se cancela con el de $B_\varphi$, y $\mu_0$ también se cancela. Las dos exponenciales se multiplican:

$$\vec S=\frac{\epsilon_0\rho}{2\tau}\,E_0^2e^{-2t/\tau}\,\hat e_\rho$$

**Comprobación.** El campo decae, así que la energía debe salir, y $\vec S$ apunta hacia fuera. Por unidad de longitud sale $2\pi\rho S=\pi\rho^2\,\dfrac{\epsilon_0E_0^2}{\tau}e^{-2t/\tau}$. Es justo lo que pierde la energía eléctrica $\pi\rho^2\,\frac12\epsilon_0E^2$ por unidad de tiempo.

**Un detalle del enunciado.** Un campo eléctrico uniforme que cambia en el tiempo no cumple del todo la ley de Faraday, porque el $\vec B$ que crea también cambia. La respuesta es una buena aproximación cuando $\rho$ es mucho menor que $c\tau$.
