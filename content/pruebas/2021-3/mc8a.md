---
title: Oscilaciones pequeñas en un potencial de exponenciales
topics: [oscilaciones]
paper: true
---
# pt
Considere o movimento ao longo do eixo $x$ de uma partícula de massa $m$ sob a ação do potencial

$$V(x)=A(e^{-2\alpha x}-e^{-\alpha x})$$

onde $A,\alpha>0$. A frequência angular do movimento no limite de pequenas oscilações em torno do seu único ponto de equilíbrio estável é

- [x] $\alpha\sqrt{\dfrac{A}{2m}}$
- [ ] $3\alpha\sqrt{\dfrac{A}{2m}}$
- [ ] $3\alpha\sqrt{\dfrac{A}{m}}$
- [ ] $0$
- [ ] A frequência angular não depende de $A$

# es
Considera el movimiento a lo largo del eje $x$ de una partícula de masa $m$ bajo la acción del potencial

$$V(x)=A(e^{-2\alpha x}-e^{-\alpha x})$$

donde $A,\alpha>0$. La frecuencia angular del movimiento, en el límite de pequeñas oscilaciones alrededor de su único punto de equilibrio estable, es

- [x] $\alpha\sqrt{\dfrac{A}{2m}}$
- [ ] $3\alpha\sqrt{\dfrac{A}{2m}}$
- [ ] $3\alpha\sqrt{\dfrac{A}{m}}$
- [ ] $0$
- [ ] La frecuencia angular no depende de $A$

# pistas
1. Halla primero el punto de equilibrio $x_0$, donde $V'(x_0)=0$.
2. No hace falta despejar $x_0$: basta el valor de $u=e^{-\alpha x_0}$.
3. Cerca del mínimo, $V''(x_0)$ hace de constante de resorte: $\omega^2=V''(x_0)/m$.

# errores

1. Es el triple. Haría falta $V''(x_0)=\frac92\alpha^2A$, y en el equilibrio es $\frac12\alpha^2A$.
2. Haría falta $V''(x_0)=9\alpha^2A$. En el equilibrio, donde $e^{-\alpha x_0}=\frac12$, es solo $\frac12\alpha^2A$.
3. Sería cero si $V''$ se anulara en el equilibrio. Allí vale $\frac12\alpha^2A>0$, y la partícula oscila.
4. $A$ no cambia la posición del equilibrio, pero sí la curvatura del pozo. Con $A$ mayor el pozo es más cerrado y la oscilación, más rápida.

# solución
Cerca de un mínimo, todo potencial suave se parece a una parábola, $V\approx V(x_0)+\frac12V''(x_0)(x-x_0)^2$. La partícula oscila como atada a un resorte de constante $V''(x_0)$, con

$$\omega=\sqrt{\frac{V''(x_0)}{m}}$$

Hay que hallar el punto de equilibrio $x_0$ y la segunda derivada en él.

**Primera derivada.** Cada exponencial baja su factor:

$$V'(x)=A\left(-2\alpha e^{-2\alpha x}+\alpha e^{-\alpha x}\right)$$

Con $u=e^{-\alpha x}$ se tiene $e^{-2\alpha x}=u^2$, y se puede sacar factor común:

$$V'(x)=\alpha A\,u\,(1-2u)$$

**Equilibrio.** Se pide $V'(x_0)=0$. Como $u$ es una exponencial, nunca es cero. Queda

$$1-2u=0\quad\Rightarrow\quad u=\frac12$$

No hace falta despejar $x_0$: la segunda derivada también se escribe con $u$.

**Segunda derivada.** Se deriva otra vez:

$$V''(x)=A\left(4\alpha^2e^{-2\alpha x}-\alpha^2e^{-\alpha x}\right)$$

$$V''(x)=\alpha^2A\,(4u^2-u)$$

En $u=\frac12$,

$$V''(x_0)=\alpha^2A\left(4\cdot\frac14-\frac12\right)=\frac{\alpha^2A}{2}$$

Es positiva, así que el equilibrio es estable.

**Frecuencia.** Se reemplaza en $\omega$:

$$\omega=\sqrt{\frac{\alpha^2A}{2m}}=\alpha\sqrt{\frac{A}{2m}}$$

**Comprobación.** $A$ es una energía, así que $\sqrt{A/m}$ es una velocidad. Multiplicada por $\alpha$, el inverso de una longitud, da el inverso de un tiempo.

**Error común.** Evaluar $V''$ en $x=0$, donde $u=1$. Eso da $3\alpha^2A$, pero $x=0$ no es el punto de equilibrio: allí $V'=-\alpha A$.
