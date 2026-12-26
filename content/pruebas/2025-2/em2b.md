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

# solución
El campo es $\mathbf B=\nabla\times\mathbf A$, con $A_x=0$ y sin dependencia en $z$:

$$B_x=\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z}=0$$

$$B_y=\frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x}=\delta\epsilon\sen(\epsilon x)$$

$$B_z=\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}=\alpha$$

En el origen $\sen0=0$, así que

$$\mathbf B(0)=\alpha\hat z$$

**Comprobación.** $\beta$ y $\gamma$ no aparecen. Es correcto: el término $\beta e^{\gamma y}\hat y$ solo varía a lo largo de su propia dirección, y su rotacional es nulo.

**Error común.** Derivar $\beta e^{\gamma y}$ respecto de $y$ y ponerlo en $B_x$. Esa derivada, $\partial A_y/\partial y$, es parte de la divergencia, no del rotacional.
