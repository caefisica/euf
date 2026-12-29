---
title: Campo magnético entre placas circulares con E ∝ t
topics: [maxwell]
paper: true
---
# pt
O campo elétrico no interior de um capacitor de placas paralelas circulares é dado por $\mathbf E=E_0\left(t/\tau\right)\hat{\mathbf z}$. Qual é o campo magnético $\mathbf B$ induzido entre as placas?

- [x] $\mathbf B=r\mu_0\epsilon_0\dfrac{E_0}{2\tau}\hat\varphi$
- [ ] $\mathbf B=r\mu_0\epsilon_0\dfrac{E_0}{2\tau}\hat{\mathbf z}$
- [ ] $\mathbf B=\pi r\mu_0\epsilon_0\dfrac{E_0}{2\tau}\hat\varphi$
- [ ] $\mathbf B=\pi r\mu_0\epsilon_0\dfrac{E_0}{2\tau}\hat{\mathbf z}$
- [ ] $\mathbf B=\pi r\mu_0\epsilon_0\dfrac{E_0}{\tau}\hat\varphi$

# es
El campo eléctrico en el interior de un capacitor de placas paralelas circulares es $\mathbf E=E_0\left(t/\tau\right)\hat{\mathbf z}$. ¿Cuál es el campo magnético $\mathbf B$ inducido entre las placas?

# pistas
1. Entre las placas no hay corriente de conducción. ¿Qué término de la ley de Ampère-Maxwell queda?
2. Por la simetría, las líneas de $\mathbf B$ son círculos alrededor del eje de las placas.
3. Aplica la ley a un círculo de radio $r$: circunferencia $2\pi r$, área $\pi r^2$.

# errores

1. El módulo es correcto, pero la dirección no. El campo magnético forma círculos alrededor de $\partial\mathbf E/\partial t$, que apunta en $\hat{\mathbf z}$.
2. Deja un $\pi$ de más. El del área, $\pi r^2$, se cancela con el de la circunferencia, $2\pi r$.
3. Deja un $\pi$ de más y, además, apunta en $\hat{\mathbf z}$, la dirección del campo eléctrico.
4. Pierde el $\frac12$ que queda al dividir $\pi r^2$ entre $2\pi r$ y, además, deja un $\pi$ de más.

# solución
Entre las placas no hay corriente de conducción, solo un campo eléctrico que cambia. La ley de Ampère-Maxwell queda

$$\oint\mathbf B\cdot\dd\mathbf l=\mu_0\epsilon_0\,\frac{\dd\Phi_E}{\dd t}$$

Usamos un círculo de radio $r$ centrado en el eje, dentro de las placas. Por la simetría, $\mathbf B$ es tangente al círculo y tiene módulo constante sobre él:

$$\oint\mathbf B\cdot\dd\mathbf l=B\,(2\pi r)$$

El campo eléctrico es uniforme y perpendicular al círculo, así que el flujo es $\Phi_E=\pi r^2E$:

$$B\,(2\pi r)=\mu_0\epsilon_0\,\pi r^2\,\frac{\dd E}{\dd t}$$

Dividimos entre $2\pi r$:

$$B=\frac{\mu_0\epsilon_0r}{2}\,\frac{\dd E}{\dd t}$$

La derivada de $E_0t/\tau$ es $\dfrac{\dd E}{\dd t}=\dfrac{E_0}{\tau}$. El sentido sale de la regla de la mano derecha: con el pulgar en $\partial\mathbf E/\partial t$, que apunta en $\hat{\mathbf z}$, los dedos giran en $\hat\varphi$. Entonces

$$\mathbf B=\frac{\mu_0\epsilon_0r}{2}\,\frac{E_0}{\tau}\,\hat\varphi=r\mu_0\epsilon_0\frac{E_0}{2\tau}\,\hat\varphi$$

**Comprobación.** El campo eléctrico crece a ritmo constante, así que $\mathbf B$ no depende del tiempo. Sobre el eje, $r=0$, el círculo no encierra flujo y $\mathbf B=0$.

**Error común.** Dejar un $\pi$ suelto. El del área se cancela con el de la circunferencia, y queda solo el factor $\frac12$. Tampoco puede apuntar en $\hat{\mathbf z}$: el campo magnético rodea a $\partial\mathbf E/\partial t$, no lo acompaña.
