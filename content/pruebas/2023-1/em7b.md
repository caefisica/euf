---
title: Flujo de energía con un campo que oscila
topics: [maxwell, ondas]
paper: true
---
# pt
O campo elétrico no interior de um cilindro em que se fez vácuo é $\vec E(t)=E_0\cos(\omega t)\,\hat e_z$, sendo $\hat e_z$ o vetor unitário na direção do eixo de simetria do cilindro, com $E_0>0$ e $\omega>0$ constantes. Em coordenadas cilíndricas, o vetor de Poynting no interior do cilindro é

- [x] $\dfrac12\epsilon_0\omega\rho E_0^2\sen(\omega t)\cos(\omega t)\,\hat e_\rho$
- [ ] $\dfrac12\epsilon_0\omega\rho E_0^2\sen^2(\omega t)\,\hat e_\varphi$
- [ ] $\dfrac12\epsilon_0E_0^2\cos^2(\omega t)\,\hat e_\varphi$
- [ ] $\dfrac12\epsilon_0E_0^2\sen^2(\omega t)\,\hat e_z$
- [ ] $0$

# es
El campo eléctrico en el interior de un cilindro en el que se hizo vacío es $\vec E(t)=E_0\cos(\omega t)\,\hat e_z$, donde $\hat e_z$ es el vector unitario en la dirección del eje de simetría del cilindro, con $E_0>0$ y $\omega>0$ constantes. En coordenadas cilíndricas, el vector de Poynting en el interior del cilindro es

# pistas
1. Antes de calcular, piensa en la dirección: $\vec E$ va a lo largo del eje y $\vec B$ da vueltas a su alrededor. ¿Hacia dónde apunta $\vec E\times\vec B$?
2. Halla $B_\varphi$ con la corriente de desplazamiento que atraviesa un círculo de radio $\rho$.
3. Una de las dos funciones se deriva en el tiempo y la otra no.

# errores

1. Usa el seno de $\vec B$ dos veces. $\vec E$ aporta un coseno. Además, $\hat e_\varphi$ es la dirección de $\vec B$, y $\vec S$ es perpendicular a $\vec B$.
2. Es la densidad de energía eléctrica, no un flujo. Además, $\hat e_\varphi$ es la dirección de $\vec B$, y $\vec S$ es perpendicular a $\vec B$.
3. Tiene unidades de densidad de energía, no de flujo. Además, $\vec S$ no puede ir en la dirección de $\vec E$.
4. Olvida la corriente de desplazamiento. El campo eléctrico cambia con el tiempo y crea un campo magnético.

# solución
El vector de Poynting es $\vec S=\dfrac{1}{\mu_0}\vec E\times\vec B$. Falta el campo magnético, que nace del campo eléctrico variable según la ley de Ampère-Maxwell.

**El campo magnético.** Por simetría, $\vec B$ da vueltas alrededor del eje y su módulo depende solo de $\rho$. Tomamos un círculo de radio $\rho$ alrededor del eje. En el vacío no hay corriente, y el flujo eléctrico por el círculo es $\pi\rho^2E$:

$$2\pi\rho\,B_\varphi=\mu_0\epsilon_0\,\pi\rho^2\,\frac{\dd E}{\dd t}$$

Dividimos entre $2\pi\rho$:

$$B_\varphi=\frac12\mu_0\epsilon_0\rho\,\frac{\dd E}{\dd t}$$

La derivada de $E_0\cos(\omega t)$ es $-\omega E_0\sen(\omega t)$:

$$B_\varphi=-\frac12\mu_0\epsilon_0\omega\rho\,E_0\sen(\omega t)$$

**El vector de Poynting.** Los dos campos son perpendiculares:

$$\vec S=\frac{1}{\mu_0}E\,B_\varphi\,(\hat e_z\times\hat e_\varphi)$$

En coordenadas cilíndricas $\hat e_z\times\hat e_\varphi=-\hat e_\rho$. Ese signo se cancela con el de $B_\varphi$, y $\mu_0$ también se cancela:

$$\vec S=\frac12\epsilon_0\omega\rho\,E_0^2\sen(\omega t)\cos(\omega t)\,\hat e_\rho$$

**Comprobación.** Entre $t=0$ y $t=\pi/(2\omega)$ el campo eléctrico baja y $\vec S$ apunta hacia fuera: la energía sale. En el siguiente cuarto de período $\left|E\right|$ crece, el coseno es negativo y la energía entra. En un ciclo completo el promedio es cero.

**Un detalle del enunciado.** El campo dado es una aproximación, buena cuando $\rho$ es mucho menor que $c/\omega$. Para radios mayores, el campo magnético variable cambia a su vez el campo eléctrico, que deja de ser uniforme.
