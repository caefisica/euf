---
title: Fuerza conservativa en coordenadas cilíndricas
topics: [newton]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação de uma força $\mathbf F$, cujas componentes em coordenadas cilíndricas $\rho$, $\varphi$ e $z$ são dadas por

$$F_\rho=b\rho^2\sen\varphi,\quad F_\varphi=2a\rho^2\cos\varphi,\quad F_z=az^2,$$

onde $a$ e $b$ são constantes. Determine o valor da constante $b$, de modo que a força $\mathbf F$ seja conservativa.

- [x] $b=6a$
- [ ] $b=2a$
- [ ] $b=3a$
- [ ] $b=4a$
- [ ] $b=5a$

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción de una fuerza $\mathbf F$, cuyas componentes en coordenadas cilíndricas $\rho$, $\varphi$ y $z$ son

$$F_\rho=b\rho^2\sen\varphi,\quad F_\varphi=2a\rho^2\cos\varphi,\quad F_z=az^2,$$

donde $a$ y $b$ son constantes. Determina el valor de la constante $b$ para que la fuerza $\mathbf F$ sea conservativa.

# pistas
1. Una fuerza definida en todo el espacio es conservativa si su rotacional es cero.
2. Solo la componente $z$ del rotacional da una condición sobre $b$. En cilíndricas es $\dfrac1\rho\left[\dfrac{\partial(\rho F_\varphi)}{\partial\rho}-\dfrac{\partial F_\rho}{\partial\varphi}\right]$.
3. No olvides el factor $\rho$ que va dentro de la derivada.

# errores

1. Olvida el factor $3$, que sale de derivar $\rho F_\varphi=2a\rho^3\cos\varphi$ respecto de $\rho$.
2. Olvida el $2$ de $F_\varphi=2a\rho^2\cos\varphi$. La condición es $b=3\cdot2a$.
3. Deriva $\rho^2$ en lugar de $\rho^3$, y sale un factor $2$ en vez de $3$. Lo que se deriva es $\rho F_\varphi$, no $F_\varphi$.
4. Suma el $3$ y el $2$. El $3$ de la derivada multiplica al $2$ de $F_\varphi$.

# solución
Una fuerza sin singularidades en todo el espacio es conservativa si y solo si $\nabla\times\mathbf F=0$.

**Las componentes que ya son cero.** $F_z$ solo depende de $z$, y $F_\rho$ y $F_\varphi$ no dependen de $z$. Por eso las componentes $\rho$ y $\varphi$ del rotacional, que contienen $\frac{\partial F_z}{\partial\varphi}$, $\frac{\partial F_\varphi}{\partial z}$, $\frac{\partial F_\rho}{\partial z}$ y $\frac{\partial F_z}{\partial\rho}$, se anulan para cualquier $b$.

**La componente $z$.** En coordenadas cilíndricas es

$$(\nabla\times\mathbf F)_z=\frac1\rho\left[\frac{\partial(\rho F_\varphi)}{\partial\rho}-\frac{\partial F_\rho}{\partial\varphi}\right]$$

El factor $\rho$ aparece porque un arco de ángulo $\dd\varphi$ mide $\rho\,\dd\varphi$.

**Las dos derivadas.**

$$\frac{\partial(\rho F_\varphi)}{\partial\rho}=\frac{\partial}{\partial\rho}\left(2a\rho^3\cos\varphi\right)=6a\rho^2\cos\varphi$$

$$\frac{\partial F_\rho}{\partial\varphi}=\frac{\partial}{\partial\varphi}\left(b\rho^2\sen\varphi\right)=b\rho^2\cos\varphi$$

**La condición.** Las dos derivadas deben ser iguales en todos los puntos:

$$b=6a$$

**Comprobación.** Con ese valor existe una energía potencial. Se propone

$$U=-2a\rho^3\sen\varphi-\frac a3z^3$$

y se calcula $\mathbf F=-\nabla U$:

$$F_\rho=-\frac{\partial U}{\partial\rho}=6a\rho^2\sen\varphi$$

$$F_\varphi=-\frac1\rho\frac{\partial U}{\partial\varphi}=2a\rho^2\cos\varphi$$

Son las componentes del enunciado, y $-\frac{\partial U}{\partial z}$ da $F_z$.

**Error común.** Usar la fórmula cartesiana, $\frac{\partial F_\varphi}{\partial\rho}=\frac{\partial F_\rho}{\partial\varphi}$, sin los factores $\rho$. Saldría $4a\rho=b\rho^2$, que no se cumple para todo $\rho$ con ninguna constante $b$.
