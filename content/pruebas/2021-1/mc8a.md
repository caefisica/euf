---
title: Partícula en un alambre con forma de hélice, potencial en x
topics: [lagrange]
paper: true
---
# pt
Uma partícula na forma de uma pequena esfera de massa $m$ é atravessada por um arame rígido e pode se mover ao longo do arame sem atrito. O movimento da partícula é descrito em termos das coordenadas cilíndricas $\rho$, $\varphi$ e $z$. O arame tem a forma de uma hélice, cuja equação em coordenadas cilíndricas é dada por $\rho=R$ e $z=a\varphi$. A partícula também está sob a ação do potencial $V(x)=bx$. Aqui $a$ e $b$ são constantes positivas. A lagrangiana $L$ da partícula e sua equação de movimento são dadas por:

- [x] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\cos\varphi$ e $m\left(R^2+a^2\right)\ddot\varphi-bR\sen\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2+bR\cos\varphi$ e $m\left(R^2+a^2\right)\ddot\varphi+bR\sen\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\sen\varphi$ e $m\left(R^2+a^2\right)\ddot\varphi+bR\cos\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2+bR\sen\varphi$ e $m\left(R^2+a^2\right)\ddot\varphi-bR\cos\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\cos\varphi$ e $m\left(R^2+a^2\right)\ddot\varphi+bR\cos\varphi=0$

# es
Una partícula con forma de pequeña esfera de masa $m$ está atravesada por un alambre rígido y puede moverse a lo largo de él sin fricción. El movimiento de la partícula se describe con las coordenadas cilíndricas $\rho$, $\varphi$ y $z$. El alambre tiene forma de hélice, y su ecuación en coordenadas cilíndricas es $\rho=R$ y $z=a\varphi$. La partícula también está bajo la acción del potencial $V(x)=bx$. Aquí $a$ y $b$ son constantes positivas. La lagrangiana $L$ de la partícula y su ecuación de movimiento son:

- [x] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\cos\varphi$ y $m\left(R^2+a^2\right)\ddot\varphi-bR\sen\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2+bR\cos\varphi$ y $m\left(R^2+a^2\right)\ddot\varphi+bR\sen\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\sen\varphi$ y $m\left(R^2+a^2\right)\ddot\varphi+bR\cos\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2+bR\sen\varphi$ y $m\left(R^2+a^2\right)\ddot\varphi-bR\cos\varphi=0$
- [ ] $L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\cos\varphi$ y $m\left(R^2+a^2\right)\ddot\varphi+bR\cos\varphi=0$

# pistas
1. La partícula tiene un solo grado de libertad. Escribe todo en función de $\varphi$.
2. En cilíndricas, $v^2=\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2$. El alambre fija $\rho$ y une $z$ con $\varphi$.
3. En cilíndricas $x=\rho\cos\varphi$. Con $L=T-V$, cuida los signos al derivar.

# errores

1. Escribe $L=T+V$. La lagrangiana es $T-V$, y el cambio de signo llega hasta la ecuación de movimiento.
2. Toma $x=R\sen\varphi$. En cilíndricas $x=\rho\cos\varphi$; el seno corresponde a $y$.
3. Toma $x=R\sen\varphi$ y además escribe $L=T+V$. Son $x=R\cos\varphi$ y $L=T-V$.
4. La lagrangiana es correcta, pero la ecuación no sale de ella. Al derivar $\cos\varphi$ queda $-\sen\varphi$, no otro coseno.

# solución
**Las ligaduras.** El alambre impone $\rho=R$ y $z=a\varphi$. Queda una sola coordenada libre, $\varphi$. Al derivar respecto del tiempo:

$$\dot\rho=0,\qquad\dot z=a\dot\varphi$$

**La energía cinética.** En coordenadas cilíndricas:

$$T=\frac m2\left(\dot\rho^2+\rho^2\dot\varphi^2+\dot z^2\right)=\frac m2\left(R^2\dot\varphi^2+a^2\dot\varphi^2\right)$$

$$T=\frac12m\left(R^2+a^2\right)\dot\varphi^2$$

**La energía potencial.** Sobre el alambre, $x=R\cos\varphi$:

$$V=bx=bR\cos\varphi$$

**La lagrangiana.** $L=T-V$:

$$L=\frac12m\left(R^2+a^2\right)\dot\varphi^2-bR\cos\varphi$$

**La ecuación de movimiento.** Es la ecuación de Euler-Lagrange para $\varphi$:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\varphi}-\frac{\partial L}{\partial\varphi}=0$$

Cada término por separado:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\varphi}=\frac{\dd}{\dd t}\left[m\left(R^2+a^2\right)\dot\varphi\right]=m\left(R^2+a^2\right)\ddot\varphi$$

$$\frac{\partial L}{\partial\varphi}=-bR(-\sen\varphi)=bR\sen\varphi$$

Se restan:

$$m\left(R^2+a^2\right)\ddot\varphi-bR\sen\varphi=0$$

**Comprobación.** El potencial $bx$ empuja la partícula hacia $-x$. Con $\varphi$ un poco mayor que cero, $x$ está cerca de su máximo, y la ecuación da $\ddot\varphi>0$: la partícula se aleja de ahí, como debe ser. El equilibrio estable está en $\varphi=\pi$, donde $x=-R$.

**Error común.** Perder uno de los dos signos menos: uno viene de $L=T-V$ y el otro de derivar el coseno. Juntos dan $+bR\sen\varphi$ en $\partial L/\partial\varphi$, que pasa restando.
