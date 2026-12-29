---
title: El campo magnético de un potencial vectorial en el plano
topics: [magnetostatica]
paper: true
---
# pt
Considere o potencial vetor magnético $\mathbf A=(\alpha x+\beta e^{\gamma y})\hat x+\delta\cos(\epsilon x)\hat y$, onde $\alpha$, $\beta$, $\gamma$, $\delta$ e $\epsilon$ são constantes. Qual é o campo magnético $\mathbf B$ na origem do sistema de coordenadas?

- [x] $\mathbf B=-\beta\gamma\hat z$
- [ ] $\mathbf B=\beta\epsilon\hat z$
- [ ] $\mathbf B=\beta\hat x+\delta\hat y-\alpha\hat z$
- [ ] $\mathbf B=\beta\hat x-\epsilon\hat y+\alpha\hat z$
- [ ] $\mathbf B=\beta\gamma\hat x$

# es
Considera el potencial vectorial magnético $\mathbf A=(\alpha x+\beta e^{\gamma y})\hat x+\delta\cos(\epsilon x)\hat y$, donde $\alpha$, $\beta$, $\gamma$, $\delta$ y $\epsilon$ son constantes. ¿Cuál es el campo magnético $\mathbf B$ en el origen del sistema de coordenadas?

# pistas
1. El campo es el rotacional del potencial: $\mathbf B=\nabla\times\mathbf A$.
2. $\mathbf A$ no tiene componente $z$ ni depende de $z$. ¿Qué componentes de $\mathbf B$ sobreviven?
3. Deriva primero y evalúa en el origen después. Usa $B_z=\dfrac{\partial A_y}{\partial x}-\dfrac{\partial A_x}{\partial y}$.

# errores

1. Mezcla constantes de dos componentes. La derivada de $\beta e^{\gamma y}$ da $\beta\gamma$, y $\epsilon$ solo aparece con $\delta$, en un término que se anula en el origen. Además, falta el signo menos.
2. Usa los valores de $\mathbf A$ en el origen, $\beta$ y $\delta$, como si fueran componentes de $\mathbf B$. Hay que derivar primero, y el rotacional aquí solo tiene componente $z$.
3. $\mathbf A$ está en el plano $xy$ y no depende de $z$, así que $\mathbf B$ solo tiene componente $z$. Además, $\alpha=\partial A_x/\partial x$ es parte de la divergencia, no del rotacional.
4. El módulo es correcto, pero la dirección no. $\mathbf A$ está en el plano $xy$ y no depende de $z$, así que $\mathbf B$ va en la dirección $z$.

# solución
El campo magnético es el rotacional del potencial vectorial, $\mathbf B=\nabla\times\mathbf A$. Primero derivamos y al final evaluamos en el origen.

**Las componentes $x$ e $y$.** Contienen derivadas de $A_z$ o derivadas respecto de $z$. Aquí $A_z=0$ y nada depende de $z$, así que $B_x=B_y=0$.

**La componente $z$.**

$$B_z=\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}$$

Con $A_y=\delta\cos(\epsilon x)$ y $A_x=\alpha x+\beta e^{\gamma y}$, las dos derivadas son

$$\frac{\partial A_y}{\partial x}=-\delta\epsilon\sen(\epsilon x),\qquad\frac{\partial A_x}{\partial y}=\beta\gamma e^{\gamma y}$$

$$B_z=-\delta\epsilon\sen(\epsilon x)-\beta\gamma e^{\gamma y}$$

**El origen.** Con $x=y=0$, $\sen0=0$ y $e^0=1$:

$$\mathbf B(0)=-\beta\gamma\hat z$$

**Comprobación.** $\alpha$ no aparece. Es correcto: el término $\alpha x\hat x$ tiene rotacional nulo.

**Error común.** Evaluar $\mathbf A$ en el origen antes de derivar. Un vector constante tiene rotacional cero y se pierde todo.
