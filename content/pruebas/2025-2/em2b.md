---
title: El campo magnético de un potencial vectorial con componente z
topics: [magnetostatica]
paper: true
---
# pt
Considere o potencial vetor magnético $\mathbf A=(\alpha x+\beta e^{\gamma y})\hat y+\delta\cos(\epsilon x)\hat z$, onde $\alpha$, $\beta$, $\gamma$, $\delta$ e $\epsilon$ são constantes. Qual é o campo magnético $\mathbf B$ na origem do sistema de coordenadas?

- [x] $\mathbf B=\alpha\hat z$
- [ ] $\mathbf B=\beta\gamma\hat x-\alpha\hat z$
- [ ] $\mathbf B=\beta\hat x+\gamma\hat y-\alpha\hat z$
- [ ] $\mathbf B=\beta\hat x-\epsilon\hat y+\alpha\hat z$
- [ ] $\mathbf B=\beta\hat x$

# es
Considera el potencial vectorial magnético $\mathbf A=(\alpha x+\beta e^{\gamma y})\hat y+\delta\cos(\epsilon x)\hat z$, donde $\alpha$, $\beta$, $\gamma$, $\delta$ y $\epsilon$ son constantes. ¿Cuál es el campo magnético $\mathbf B$ en el origen del sistema de coordenadas?

# pistas
1. El campo es el rotacional del potencial: $\mathbf B=\nabla\times\mathbf A$.
2. Aquí $A_x=0$ y nada depende de $z$. Escribe las tres componentes del rotacional y tacha lo que se anula.
3. Deriva primero y evalúa en el origen después. ¿Cuánto vale $\sen(\epsilon x)$ allí?

# errores

1. $\beta\gamma$ es $\partial A_y/\partial y$, que es parte de la divergencia, no del rotacional. Además, el signo de $\alpha$ está cambiado: $B_z=\partial A_y/\partial x=+\alpha$.
2. El signo de $\alpha$ está cambiado. Además, $B_x=\partial A_z/\partial y=0$, y $B_y$ se anula en el origen.
3. La componente $z$ es correcta, pero sobran las otras dos: $B_x=\partial A_z/\partial y=0$, y $B_y=\delta\epsilon\sen(\epsilon x)$ se anula en el origen.
4. $\beta$ es parte del valor de $\mathbf A$ en el origen, no de su rotacional. Falta $\partial A_y/\partial x=\alpha$, que da la componente $z$.

# solución
El campo magnético es el rotacional del potencial vectorial, $\mathbf B=\nabla\times\mathbf A$. Primero derivamos y al final evaluamos en el origen. Las componentes de $\mathbf A$ son

$$A_x=0,\qquad A_y=\alpha x+\beta e^{\gamma y},\qquad A_z=\delta\cos(\epsilon x)$$

**La componente $x$.** $A_z$ no depende de $y$, y $A_y$ no depende de $z$:

$$B_x=\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}=0$$

**La componente $y$.** Con $A_x=0$ solo queda la derivada de $A_z$, que es $-\delta\epsilon\sen(\epsilon x)$:

$$B_y=\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}=\delta\epsilon\sen(\epsilon x)$$

**La componente $z$.** Al derivar $A_y$ respecto de $x$, el término con $e^{\gamma y}$ es constante:

$$B_z=\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}=\alpha$$

**El origen.** Con $x=0$, $\sen0=0$ y $B_y=0$. Solo queda

$$\mathbf B(0)=\alpha\hat z$$

**Comprobación.** $\beta$ y $\gamma$ no aparecen. Es correcto: el término $\beta e^{\gamma y}\hat y$ solo varía a lo largo de su propia dirección, y su rotacional es nulo.

**Error común.** Derivar $\beta e^{\gamma y}$ respecto de $y$ y ponerlo en $B_x$. Esa derivada, $\partial A_y/\partial y$, es parte de la divergencia, no del rotacional.
