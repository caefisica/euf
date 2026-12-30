---
title: Campo de un potencial apantallado
topics: [electrostatica]
paper: true
---
# pt
O potencial elétrico gerado por uma determinada distribuição de cargas é dado por

$$V(r)=\alpha\,\frac{e^{-\lambda r}}{r}$$

onde $\alpha$ e $\lambda$ são constantes. Qual é o campo elétrico $\mathbf E$ correspondente?

- [x] $\mathbf E(r)=\alpha e^{-\lambda r}\,(1+\lambda r)\,\dfrac{\hat r}{r^2}$
- [ ] $\mathbf E(r)=\alpha e^{-\lambda r}\,(1+2\lambda r)\,\dfrac{\hat r}{r^2}$
- [ ] $\mathbf E(r)=\alpha e^{-2\lambda r}\,(1+\lambda r)\,\dfrac{\hat r}{r^2}$
- [ ] $\mathbf E(r)=\alpha e^{-2\lambda r}\,(1+2\lambda r)\,\dfrac{\hat r}{r^2}$
- [ ] $\mathbf E(r)=\alpha e^{-\lambda r}\,(1+3\lambda r)\,\dfrac{\hat r}{r^2}$

# es
El potencial eléctrico generado por cierta distribución de cargas es

$$V(r)=\alpha\,\frac{e^{-\lambda r}}{r}$$

donde $\alpha$ y $\lambda$ son constantes. ¿Cuál es el campo eléctrico $\mathbf E$ correspondiente?

# pistas
1. El campo es $\mathbf E=-\nabla V$. Como $V$ solo depende de $r$, basta una derivada.
2. En coordenadas esféricas, $\mathbf E=-\dfrac{\dd V}{\dd r}\,\hat r$. Aplica la regla del producto a $e^{-\lambda r}$ y $1/r$.

# errores

1. Sobra un $2$. Al derivar $e^{-\lambda r}$ sale un solo factor $\lambda$.
2. Cambia el exponente. Al derivar una exponencial sale un factor delante, pero el exponente sigue siendo $-\lambda r$.
3. Es el campo de un potencial con $2\lambda$ en lugar de $\lambda$.
4. Sobra un $3$. Al derivar $e^{-\lambda r}$ sale un solo factor $\lambda$.

# solución
El campo electrostático es menos el gradiente del potencial, $\mathbf E=-\nabla V$. Aquí $V$ solo depende de la distancia $r$, así que las derivadas respecto a los ángulos son cero y queda la parte radial:

$$\mathbf E=-\frac{\dd V}{\dd r}\,\hat r$$

**La derivada.** $V$ es el producto de $e^{-\lambda r}$ y $1/r$. Sus derivadas son

$$\frac{\dd}{\dd r}e^{-\lambda r}=-\lambda e^{-\lambda r},\qquad \frac{\dd}{\dd r}\frac1r=-\frac1{r^2}$$

La regla del producto da

$$\frac{\dd V}{\dd r}=\alpha\left(-\frac{\lambda e^{-\lambda r}}{r}-\frac{e^{-\lambda r}}{r^2}\right)$$

**Factor común.** El primer término se escribe con denominador $r^2$, multiplicando arriba y abajo por $r$:

$$\frac{\dd V}{\dd r}=-\alpha e^{-\lambda r}\left(\frac{\lambda r}{r^2}+\frac{1}{r^2}\right)$$

$$\frac{\dd V}{\dd r}=-\alpha e^{-\lambda r}\,\frac{1+\lambda r}{r^2}$$

**El campo.** El signo menos de $\mathbf E=-\nabla V$ cancela al otro:

$$\mathbf E(r)=\alpha e^{-\lambda r}\,(1+\lambda r)\,\frac{\hat r}{r^2}$$

**Comprobación.** Con $\lambda=0$ el potencial es el de una carga puntual, $\alpha/r$, y el campo queda $\alpha\hat r/r^2$, como debe ser.

**Error común.** Elegir $e^{-2\lambda r}$. Al derivar una exponencial sale un factor delante, pero el exponente no cambia. El término $1$ del paréntesis viene de derivar $1/r$, y el término $\lambda r$, de derivar la exponencial.
