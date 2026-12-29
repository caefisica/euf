---
title: Carga que flota sobre un anillo, a la mitad del radio
topics: [electrostatica]
paper: true
---
# pt
Considere um anel fino de raio $R$, uniformemente carregado com carga total $Q>0$, fixo no plano $xy$ e centrado na origem do sistema de coordenadas. Uma partícula de massa $m$ e carga $q_0>0$ é colocada sobre o eixo $z$, ao longo do eixo de simetria do sistema, a uma altura $z$ acima do centro do anel. Além da força elétrica exercida pelo anel sobre a partícula, atua também a força peso, associada à aceleração da gravidade $\mathbf g$, dirigida no sentido negativo do eixo $z$. Sabendo que a partícula está posicionada a uma altura igual à metade do raio do anel, isto é, $z=R/2$, qual é o valor da massa $m$ para que a partícula permaneça em equilíbrio nessa posição?

- [x] $m=\dfrac{q_0Q}{5\sqrt5\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{4\sqrt3\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{10\sqrt3\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{8\sqrt5\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{8\pi\varepsilon_0gR^2}$

# es
Considera un anillo delgado de radio $R$, cargado uniformemente con carga total $Q>0$, fijo en el plano $xy$ y centrado en el origen del sistema de coordenadas. Una partícula de masa $m$ y carga $q_0>0$ se coloca sobre el eje $z$, a lo largo del eje de simetría del sistema, a una altura $z$ sobre el centro del anillo. Además de la fuerza eléctrica que ejerce el anillo sobre la partícula, actúa también el peso, asociado a la aceleración de la gravedad $\mathbf g$, que apunta en el sentido negativo del eje $z$. Si la partícula está a una altura igual a la mitad del radio del anillo, es decir, $z=R/2$, ¿cuál es el valor de la masa $m$ para que la partícula permanezca en equilibrio en esa posición?

# pistas
1. La fuerza eléctrica hacia arriba debe igualar al peso.
2. Todos los puntos del anillo están a la misma distancia de la partícula. Por simetría, solo se suma la componente del campo a lo largo de $z$.
3. Esa distancia es $\sqrt{z^2+R^2}$ y la componente a lo largo de $z$ se obtiene con el factor $\dfrac z{\sqrt{z^2+R^2}}$.

# errores
1. El $\sqrt3$ no puede salir de $z=R/2$: la distancia al anillo cumple $d^2=R^2+R^2/4=\frac54R^2$, y eso deja un $\sqrt5$.
2. El $\sqrt3$ no puede salir de $z=R/2$, donde $d=\frac{\sqrt5}2R$. Es menos de la mitad del valor correcto.
3. Incluye bien el coseno, $1/\sqrt5$, pero no la distancia: $1/d^2$ vale $\frac4{5R^2}$, no $\frac1{2R^2}$.
4. Usa $R^3$ en lugar de $(z^2+R^2)^{3/2}$. Mide la distancia desde el centro del anillo hasta el borde, no desde la partícula.

# solución
La partícula queda en equilibrio si la fuerza eléctrica hacia arriba iguala al peso. Hallamos primero el campo del anillo sobre el eje.

**Campo del anillo.** Cada trozo de carga $\dd q$ está a la distancia $s=\sqrt{z^2+R^2}$ de la partícula y produce un campo de módulo

$$\dd E=\frac{\dd q}{4\pi\varepsilon_0s^2}$$

Las componentes horizontales de dos trozos opuestos se cancelan. La vertical es $\dd E\cos\alpha$, donde $\alpha$ es el ángulo con el eje y $\cos\alpha=z/s$:

$$\dd E_z=\frac{\dd q}{4\pi\varepsilon_0}\,\frac z{s^3}$$

$z$ y $s$ son iguales para todos los trozos, así que la suma solo junta la carga $Q$:

$$E_z=\frac Q{4\pi\varepsilon_0}\,\frac z{(z^2+R^2)^{3/2}}$$

**Equilibrio.** La fuerza eléctrica iguala al peso:

$$mg=q_0E_z$$

Con $z=R/2$ se tiene $z^2+R^2=\dfrac54R^2$. Su potencia $3/2$ es $\dfrac{5\sqrt5}8R^3$, y entonces

$$\frac z{(z^2+R^2)^{3/2}}=\frac{R/2}{\dfrac{5\sqrt5}8R^3}=\frac4{5\sqrt5R^2}$$

Despejamos la masa. El $4$ se cancela con el de $4\pi\varepsilon_0$:

$$m=\frac{q_0}{g}\,\frac{Q}{4\pi\varepsilon_0}\,\frac4{5\sqrt5R^2}$$

$$m=\frac{q_0Q}{5\sqrt5\pi\varepsilon_0gR^2}$$

**Comprobación.** El campo sobre el eje es cero en el centro y máximo en $z=R/\sqrt2\approx0{,}71R$. Allí el factor vale $\dfrac2{3\sqrt3R^2}\approx\dfrac{0{,}385}{R^2}$. En $z=R/2$ vale $\dfrac{0{,}358}{R^2}$, un poco menos, como debe ser.
