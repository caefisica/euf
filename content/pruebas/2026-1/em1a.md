---
title: Carga que flota sobre un anillo, a la altura del radio
topics: [electrostatica]
paper: true
---
# pt
Considere um anel fino de raio $R$, uniformemente carregado com carga total $Q>0$, fixo no plano $xy$ e centrado na origem do sistema de coordenadas. Uma partícula de massa $m$ e carga $q_0>0$ é colocada sobre o eixo $z$, ao longo do eixo de simetria do sistema, a uma altura $z$ acima do centro do anel. Além da força elétrica exercida pelo anel sobre a partícula, atua também a força peso, associada à aceleração da gravidade $\mathbf g$, dirigida no sentido negativo do eixo $z$. Sabendo que a partícula está posicionada a uma altura igual ao raio do anel, isto é, $z=R$, qual é o valor da massa $m$ para que a partícula permaneça em equilíbrio nessa posição?

- [x] $m=\dfrac{q_0Q}{8\sqrt2\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{4\sqrt2\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{8\sqrt3\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{4\sqrt3\pi\varepsilon_0gR^2}$
- [ ] $m=\dfrac{q_0Q}{4\pi\varepsilon_0gR^2}$

# es
Considera un anillo delgado de radio $R$, cargado uniformemente con carga total $Q>0$, fijo en el plano $xy$ y centrado en el origen del sistema de coordenadas. Una partícula de masa $m$ y carga $q_0>0$ se coloca sobre el eje $z$, a lo largo del eje de simetría del sistema, a una altura $z$ sobre el centro del anillo. Además de la fuerza eléctrica que ejerce el anillo sobre la partícula, actúa también el peso, asociado a la aceleración de la gravedad $\mathbf g$, que apunta en el sentido negativo del eje $z$. Si la partícula está a una altura igual al radio del anillo, es decir, $z=R$, ¿cuál es el valor de la masa $m$ para que la partícula permanezca en equilibrio en esa posición?

# pistas
1. La fuerza eléctrica hacia arriba debe igualar al peso.
2. Todos los puntos del anillo están a la misma distancia de la partícula. Por simetría, solo se suma la componente del campo a lo largo de $z$.
3. Esa distancia es $\sqrt{z^2+R^2}$ y la componente a lo largo de $z$ se obtiene con el factor $\dfrac z{\sqrt{z^2+R^2}}$.

# errores
1. Incluye el coseno, $1/\sqrt2$, pero usa $R$ como distancia. Cada punto del anillo está a $\sqrt2R$ de la partícula, y eso agrega un factor $\frac12$.
2. El $\sqrt3$ no puede salir de $z=R$: la distancia al anillo cumple $d^2=R^2+R^2=2R^2$.
3. El $\sqrt3$ no puede salir de $z=R$, donde $d=\sqrt2R$. Además le falta el factor $\frac12$ que viene de $1/d^2$.
4. Trata el anillo como una carga puntual en su centro. Solo es buena aproximación si $z\gg R$.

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

Con $z=R$ se tiene $z^2+R^2=2R^2$, y $(2R^2)^{3/2}=2\sqrt2R^3$:

$$\frac z{(z^2+R^2)^{3/2}}=\frac R{2\sqrt2R^3}=\frac1{2\sqrt2R^2}$$

Despejamos la masa:

$$m=\frac{q_0}{g}\,\frac{Q}{4\pi\varepsilon_0}\,\frac1{2\sqrt2R^2}$$

$$m=\frac{q_0Q}{8\sqrt2\pi\varepsilon_0gR^2}$$

**Comprobación.** Si toda la carga estuviera en el centro, la masa sería $\dfrac{q_0Q}{4\pi\varepsilon_0gR^2}$. El anillo sostiene menos, porque su carga está más lejos y empuja en diagonal.

**Error común.** Tratar el anillo como una carga puntual en el centro da justo ese valor mayor. Solo es buena aproximación si $z\gg R$.
