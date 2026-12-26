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

# solución
Dentro del cilindro no hay corriente. La ley de Ampère-Maxwell en un círculo de radio $\rho$ alrededor del eje da

$$2\pi\rho\,B_\varphi=\mu_0\epsilon_0\,\pi\rho^2\,\frac{\dd E}{\dd t}\quad\Rightarrow\quad B_\varphi=-\frac12\mu_0\epsilon_0\omega\rho\,E_0\sen(\omega t)$$

El vector de Poynting es $\vec S=\vec E\times\vec B/\mu_0$. Como $\hat e_z\times\hat e_\varphi=-\hat e_\rho$, los dos signos negativos se cancelan:

$$\vec S=\frac12\epsilon_0\omega\rho\,E_0^2\sen(\omega t)\cos(\omega t)\,\hat e_\rho$$

**Comprobación.** Entre $t=0$ y $t=\pi/(2\omega)$ el campo eléctrico baja y $\vec S$ apunta hacia fuera: la energía sale. En el siguiente cuarto de período $\left|E\right|$ crece, el coseno es negativo y la energía entra. En un ciclo completo el promedio es cero.

**Un detalle del enunciado.** El campo dado es una aproximación, buena cuando $\rho$ es mucho menor que $c/\omega$. Para radios mayores, el campo magnético variable cambia a su vez el campo eléctrico, que deja de ser uniforme.
