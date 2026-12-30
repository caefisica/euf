---
title: Campo magnético e intensidad de una onda plana
topics: [ondas]
paper: true
---
# pt
Uma onda eletromagnética plana propaga-se no vácuo no sentido positivo do eixo $z$. Seu campo elétrico é dado por

$$\mathbf E(z,t)=\frac{E_0}{5}\,(3\hat x-4\hat y)\cos(kz-\omega t).$$

Qual é o campo magnético $\mathbf B(z,t)$ e a intensidade média $I$ da onda?

- [x] $\mathbf B(z,t)=\dfrac{E_0}{5c}\,(4\hat x+3\hat y)\allowbreak\cos(kz-\omega t),\allowbreak\quad I=\dfrac12c\epsilon_0E_0^2$
- [ ] $\mathbf B(z,t)=\dfrac{E_0}{5c}\,(-4\hat x-3\hat y)\allowbreak\cos(kz-\omega t),\allowbreak\quad I=\dfrac12c\epsilon_0E_0^2$
- [ ] $\mathbf B(z,t)=\dfrac{E_0}{5c}\,(4\hat x+3\hat y)\allowbreak\cos(kz-\omega t),\allowbreak\quad I=c\epsilon_0E_0^2$
- [ ] $\mathbf B(z,t)=\dfrac{E_0}{5c}\,(3\hat x-4\hat y)\allowbreak\cos(kz-\omega t),\allowbreak\quad I=\dfrac12c\epsilon_0E_0^2$
- [ ] $\mathbf B(z,t)=\dfrac{E_0}{5c}\,(-4\hat x+3\hat y)\allowbreak\cos(kz-\omega t),\allowbreak\quad I=\dfrac14c\epsilon_0E_0^2$

# es
Una onda electromagnética plana se propaga en el vacío en el sentido positivo del eje $z$. Su campo eléctrico es

$$\mathbf E(z,t)=\frac{E_0}{5}\,(3\hat x-4\hat y)\cos(kz-\omega t).$$

¿Cuál es el campo magnético $\mathbf B(z,t)$ y la intensidad media $I$ de la onda?

# pistas
1. En una onda plana en el vacío, $\mathbf E$, $\mathbf B$ y la dirección de propagación son perpendiculares entre sí.
2. $\mathbf B=\dfrac1c\,\hat z\times\mathbf E$. Recuerda que $\hat z\times\hat x=\hat y$ y $\hat z\times\hat y=-\hat x$.
3. La intensidad depende de la amplitud de $\mathbf E$. ¿Cuánto mide el vector $\frac15(3\hat x-4\hat y)$?

# errores
1. Tiene el signo contrario. Con ese $\mathbf B$, $\mathbf E\times\mathbf B$ apuntaría hacia $-z$, en contra de la propagación.
2. El campo magnético es correcto, pero la intensidad es la máxima, no la media. El promedio de $\cos^2$ en un ciclo es $\frac12$.
3. Pone $\mathbf B$ paralelo a $\mathbf E$. En una onda plana en el vacío son perpendiculares.
4. Este $\mathbf B$ no es perpendicular a $\mathbf E$: su producto escalar no es cero. La intensidad, además, tiene la mitad de lo que corresponde.

# solución
En una onda plana en el vacío, la ley de Faraday une los dos campos: $\mathbf B=\dfrac1c\,\hat k\times\mathbf E$, donde $\hat k$ es la dirección de propagación. Aquí $\hat k=\hat z$.

**Campo magnético.** Con $\hat z\times\hat x=\hat y$ y $\hat z\times\hat y=-\hat x$:

$$\hat z\times(3\hat x-4\hat y)=3\hat y-4(-\hat x)=4\hat x+3\hat y$$

Entonces

$$\mathbf B(z,t)=\frac{E_0}{5c}\,(4\hat x+3\hat y)\cos(kz-\omega t)$$

**Amplitud del campo eléctrico.** El vector $3\hat x-4\hat y$ mide $\sqrt{9+16}=5$. Al dividirlo entre 5 es unitario, y la amplitud de $\mathbf E$ es $E_0$.

**Intensidad.** Es el promedio del módulo del vector de Poynting. Como los campos son perpendiculares y $B=E/c$,

$$S=\frac{EB}{\mu_0}=\frac{E^2}{\mu_0c}=c\epsilon_0E^2$$

En el último paso usamos $1/\mu_0=c^2\epsilon_0$. El promedio de $\cos^2$ en un ciclo es $\frac12$:

$$I=\frac12c\epsilon_0E_0^2$$

**Comprobación.** $(3\hat x-4\hat y)\cdot(4\hat x+3\hat y)=12-12=0$: son perpendiculares. Y $(3\hat x-4\hat y)\times(4\hat x+3\hat y)=(9+16)\hat z$, que apunta hacia $+z$, como la propagación.
