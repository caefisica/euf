---
title: Ecuación del campo eléctrico en un conductor
topics: [ondas, maxwell]
paper: true
---
# pt
Uma onda eletromagnética propaga-se em um meio homogêneo, linear e isotrópico com permissividade elétrica $\epsilon$ e permeabilidade magnética $\mu$. Suponha que o meio é um bom condutor com condutividade elétrica $\sigma$ e que dentro dele pode haver uma densidade de corrente livre não nula, mas a densidade de cargas livres é desprezível. Qual equação descreve o comportamento do campo elétrico $\mathbf E$?

- [x] $\nabla^2\mathbf E-\mu\sigma\dfrac{\partial\mathbf E}{\partial t}-\mu\epsilon\dfrac{\partial^2\mathbf E}{\partial t^2}=0$
- [ ] $\nabla^2\mathbf E-\mu\epsilon\dfrac{\partial^2\mathbf E}{\partial t^2}=0$
- [ ] $\nabla^2\mathbf E-\mu\sigma\dfrac{\partial\mathbf E}{\partial t}=0$
- [ ] $\nabla^2\mathbf E+\mu\sigma\dfrac{\partial\mathbf E}{\partial t}+\mu\epsilon\dfrac{\partial^2\mathbf E}{\partial t^2}=0$
- [ ] $\nabla^2\mathbf E+\mu\epsilon\dfrac{\partial^2\mathbf E}{\partial t^2}=0$

# es
Una onda electromagnética se propaga en un medio homogéneo, lineal e isotrópico con permitividad eléctrica $\epsilon$ y permeabilidad magnética $\mu$. Supón que el medio es un buen conductor con conductividad eléctrica $\sigma$ y que dentro de él puede haber una densidad de corriente libre no nula, pero la densidad de cargas libres es despreciable. ¿Qué ecuación describe el comportamiento del campo eléctrico $\mathbf E$?

# pistas
1. Parte de las leyes de Faraday y de Ampère-Maxwell, y toma el rotacional de la primera.
2. En el conductor vale la ley de Ohm, $\mathbf J=\sigma\mathbf E$. Sin carga libre, $\nabla\cdot\mathbf E=0$.
3. Usa $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$ y conserva tanto la corriente libre como la de desplazamiento.

# errores

1. Es la ecuación de un medio aislante. Falta la corriente libre, $\mathbf J=\sigma\mathbf E$, que aporta el término con $\mu\sigma$.
2. Olvida la corriente de desplazamiento. Es una buena aproximación si $\sigma\gg\omega\epsilon$, pero la ecuación completa lleva también el término con $\mu\epsilon$.
3. Tiene los signos de las dos derivadas temporales invertidos. Con $\sigma=0$ no quedaría una ecuación de onda.
4. Olvida la corriente libre y además invierte el signo. En una ecuación de onda, $\nabla^2\mathbf E$ y la segunda derivada temporal llevan signos opuestos.

# solución
Se busca una ecuación solo para $\mathbf E$. El camino es tomar el rotacional de la ley de Faraday y eliminar $\mathbf B$ con la ley de Ampère-Maxwell.

**Las ecuaciones en el medio.** La corriente libre cumple la ley de Ohm, $\mathbf J=\sigma\mathbf E$. El medio es lineal y homogéneo, así que $\mu$ y $\epsilon$ son constantes:

$$\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}$$

$$\nabla\times\mathbf B=\mu\sigma\mathbf E+\mu\epsilon\frac{\partial\mathbf E}{\partial t}$$

La densidad de carga libre es despreciable, y la ley de Gauss da $\nabla\cdot\mathbf E=0$.

**El rotacional de Faraday.** El rotacional y la derivada en el tiempo se pueden intercambiar:

$$\nabla\times(\nabla\times\mathbf E)=-\frac{\partial}{\partial t}(\nabla\times\mathbf B)$$

A la izquierda se usa la identidad $\nabla\times(\nabla\times\mathbf E)=\nabla(\nabla\cdot\mathbf E)-\nabla^2\mathbf E$. El primer término es cero:

$$-\nabla^2\mathbf E=-\frac{\partial}{\partial t}(\nabla\times\mathbf B)$$

**Eliminar $\mathbf B$.** Se reemplaza la ley de Ampère-Maxwell:

$$-\nabla^2\mathbf E=-\frac{\partial}{\partial t}\left(\mu\sigma\mathbf E+\mu\epsilon\frac{\partial\mathbf E}{\partial t}\right)$$

$$-\nabla^2\mathbf E=-\mu\sigma\frac{\partial\mathbf E}{\partial t}-\mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2}$$

Se cambia el signo de todo y se pasa al mismo lado:

$$\nabla^2\mathbf E-\mu\sigma\frac{\partial\mathbf E}{\partial t}-\mu\epsilon\frac{\partial^2\mathbf E}{\partial t^2}=0$$

**Comprobación.** Con $\sigma=0$ queda la ecuación de onda con velocidad $1/\sqrt{\mu\epsilon}$, como en un dieléctrico. El término con $\sigma$ es el que amortigua la onda.

**Un detalle del enunciado.** En un conductor muy bueno, con $\sigma\gg\omega\epsilon$, el último término es pequeño y suele despreciarse. Queda la ecuación de difusión, $\nabla^2\mathbf E=\mu\sigma\,\partial\mathbf E/\partial t$, que también está entre las opciones. La respuesta oficial es la ecuación completa, válida para cualquier $\sigma$.
