---
title: Fuerza conservativa en coordenadas cilíndricas
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação de uma força $\mathbf F$, cujas componentes em coordenadas cilíndricas $\rho$, $\varphi$ e $z$ são dadas por

$$F_\rho=a\rho^2\cos\varphi,\quad F_\varphi=b\rho^2\sen\varphi,\quad F_z=2az^2,$$

onde $a$ e $b$ são constantes. Determine o valor da constante $b$, de modo que a força $\mathbf F$ seja conservativa.

- [x] $b=-a/3$
- [ ] $b=-2a/3$
- [ ] $b=-4a/3$
- [ ] $b=-a$
- [ ] $b=-2a$

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción de una fuerza $\mathbf F$, cuyas componentes en coordenadas cilíndricas $\rho$, $\varphi$ y $z$ son

$$F_\rho=a\rho^2\cos\varphi,\quad F_\varphi=b\rho^2\sen\varphi,\quad F_z=2az^2,$$

donde $a$ y $b$ son constantes. Determina el valor de la constante $b$ para que la fuerza $\mathbf F$ sea conservativa.

# pistas
1. Una fuerza definida en todo el espacio es conservativa si su rotacional es cero.
2. Solo la componente $z$ del rotacional da una condición sobre $b$. En cilíndricas es $\dfrac1\rho\left[\dfrac{\partial(\rho F_\varphi)}{\partial\rho}-\dfrac{\partial F_\rho}{\partial\varphi}\right]$.
3. No olvides el factor $\rho$ que va dentro de la derivada.

# errores

1. Pondría $2a$ donde $F_\rho$ tiene $a$. El $2a$ está en $F_z$, que solo depende de $z$ y no interviene.
2. La condición es $3b=-a$. Con este valor $3b=-4a$, y el trabajo dependería del camino.
3. Olvida el factor $3$, que sale de derivar $\rho F_\varphi=b\rho^3\sen\varphi$ respecto de $\rho$.
4. Olvida el factor $3$ de derivar $\rho F_\varphi$, y además pondría $2a$ donde $F_\rho$ tiene $a$.

# solución
Una fuerza sin singularidades en todo el espacio es conservativa si y solo si $\nabla\times\mathbf F=0$.

**Las componentes que ya son cero.** $F_z$ solo depende de $z$, y $F_\rho$ y $F_\varphi$ no dependen de $z$. Por eso las componentes $\rho$ y $\varphi$ del rotacional, que contienen $\frac{\partial F_z}{\partial\varphi}$, $\frac{\partial F_\varphi}{\partial z}$, $\frac{\partial F_\rho}{\partial z}$ y $\frac{\partial F_z}{\partial\rho}$, se anulan para cualquier $b$.

**La componente $z$.** En coordenadas cilíndricas es

$$(\nabla\times\mathbf F)_z=\frac1\rho\left[\frac{\partial(\rho F_\varphi)}{\partial\rho}-\frac{\partial F_\rho}{\partial\varphi}\right]$$

El factor $\rho$ aparece porque un arco de ángulo $\dd\varphi$ mide $\rho\,\dd\varphi$.

**Las dos derivadas.**

$$\frac{\partial(\rho F_\varphi)}{\partial\rho}=\frac{\partial}{\partial\rho}\left(b\rho^3\sen\varphi\right)=3b\rho^2\sen\varphi$$

$$\frac{\partial F_\rho}{\partial\varphi}=\frac{\partial}{\partial\varphi}\left(a\rho^2\cos\varphi\right)=-a\rho^2\sen\varphi$$

**La condición.** Las dos derivadas deben ser iguales en todos los puntos:

$$3b=-a\quad\Rightarrow\quad b=-\frac a3$$

**Comprobación.** Con ese valor existe una energía potencial. Se propone

$$U=-\frac a3\rho^3\cos\varphi-\frac{2a}{3}z^3$$

y se calcula $\mathbf F=-\nabla U$:

$$F_\rho=-\frac{\partial U}{\partial\rho}=a\rho^2\cos\varphi$$

$$F_\varphi=-\frac1\rho\frac{\partial U}{\partial\varphi}=-\frac a3\rho^2\sen\varphi$$

Son las componentes del enunciado, y $-\frac{\partial U}{\partial z}$ da $F_z$.

**Error común.** Usar la fórmula cartesiana, $\frac{\partial F_\varphi}{\partial\rho}=\frac{\partial F_\rho}{\partial\varphi}$, sin los factores $\rho$. Saldría $2b\rho=-a\rho^2$, que no se cumple para todo $\rho$ con ninguna constante $b$.
