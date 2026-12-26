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

# solución
El campo es $\mathbf B=\nabla\times\mathbf A$. Como $A_z=0$ y nada depende de $z$, solo queda la componente $z$:

$$B_z=\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}$$

$$B_z=-\delta\epsilon\sen(\epsilon x)-\beta\gamma e^{\gamma y}$$

En el origen, $\sen0=0$ y $e^0=1$:

$$\mathbf B(0)=-\beta\gamma\hat z$$

**Comprobación.** $\alpha$ no aparece. Es correcto: el término $\alpha x\hat x$ tiene rotacional nulo.

**Error común.** Evaluar $\mathbf A$ en el origen antes de derivar. Un vector constante tiene rotacional cero y se pierde todo.
