---
title: Fem inducida por un campo que oscila
topics: [induccion]
paper: false
---
# en
A loop of area $A$ and resistance $R$ is located in a region for which the magnetic field is given by $\vec B(t)=B_0\cos(\omega t)\hat n$, where $\hat n$ is a unit vector perpendicular to the plane of the loop. What is the electromotive force $\mathcal E$ induced in the loop?

- [x] $\mathcal E=B_0A\omega\sin(\omega t)$
- [ ] $\mathcal E=B_0A\omega\cos(\omega t)$
- [ ] $\mathcal E=2\pi B_0A\omega\sin(\omega t)$
- [ ] $\mathcal E=2\pi B_0A\omega\cos(\omega t)$
- [ ] $\mathcal E=2\pi B_0A\omega\cos^2(\omega t)$

# es
Una espira de área $A$ y resistencia $R$ está en una región donde el campo magnético es $\vec B(t)=B_0\cos(\omega t)\hat n$, donde $\hat n$ es un vector unitario perpendicular al plano de la espira. ¿Cuál es la fuerza electromotriz $\mathcal E$ inducida en la espira?

# pistas
1. El campo es paralelo a la normal de la espira. ¿Cuánto vale el flujo?
2. La ley de Faraday es $\mathcal E=-\dd\Phi/\dd t$.

# errores
1. No deriva el coseno. La fem es máxima cuando el flujo cambia más rápido, que es cuando pasa por cero.
2. Sobra un $2\pi$. La derivada de $\cos(\omega t)$ ya da $\omega$, y $\omega$ ya incluye el $2\pi$ de la frecuencia.
3. Sobra un $2\pi$ y falta derivar el coseno.
4. El coseno al cuadrado nunca cambia de signo. Una fem así empujaría la corriente siempre en el mismo sentido, aunque el flujo oscile.

# solución
La fem sale de la ley de Faraday, y para usarla basta el flujo.

**Flujo.** El campo es uniforme y paralelo a la normal $\hat n$:

$$\Phi(t)=\vec B\cdot\hat n\,A=B_0A\cos(\omega t)$$

**Ley de Faraday.**

$$\mathcal E=-\frac{\dd\Phi}{\dd t}=-B_0A\,\frac{\dd}{\dd t}\cos(\omega t)=B_0A\omega\sin(\omega t)$$

**La resistencia no influye.** $R$ solo hace falta para calcular la corriente, $I=\mathcal E/R$. La pregunta pide la fem.

**Comprobación.** Entre $t=0$ y $t=\pi/(2\omega)$, el flujo baja, y la ley de Lenz pide una fem que lo sostenga, es decir, positiva respecto de $\hat n$. En ese intervalo, $\sin(\omega t)>0$.
