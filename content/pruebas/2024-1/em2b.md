---
title: Potencial fuera de una esfera con borde en cos θ
topics: [electrostatica]
paper: true
---
# pt
O potencial elétrico $V$ na superfície de uma casca esférica de raio $R$ é igual a $V=(V_0R/a)\cos\theta$, em que $\theta$ é o ângulo polar em relação a um certo eixo que passa pelo centro da esfera, enquanto $V_0$ e $a$ são constantes. Qual é o potencial elétrico fora da esfera, na região a uma distância $r=2R$ do centro?

- [x] $V=\dfrac{V_0R}{4a}\,\cos\theta$
- [ ] $V=\dfrac{V_0R}{4a}$
- [ ] $V=\dfrac{V_0R^2}{4a^2}\,\cos\theta$
- [ ] $V=\dfrac{V_0R^2}{4a^2}$
- [ ] $V=\dfrac{V_0R^2}{2a^2}\sen\theta$

# es
El potencial eléctrico $V$ en la superficie de una cáscara esférica de radio $R$ es $V=(V_0R/a)\cos\theta$, donde $\theta$ es el ángulo polar respecto de cierto eje que pasa por el centro de la esfera, y $V_0$ y $a$ son constantes. ¿Cuál es el potencial eléctrico fuera de la esfera, en la región a una distancia $r=2R$ del centro?

# pistas
1. Sin cargas en la región, el potencial cumple la ecuación de Laplace. Con simetría alrededor del eje, sus soluciones son $r^l P_l(\cos\theta)$ y $r^{-(l+1)}P_l(\cos\theta)$.
2. En la superficie solo aparece $\cos\theta=P_1(\cos\theta)$. Basta el término $l=1$.
3. Fuera de la esfera, el potencial debe anularse muy lejos. Eso elimina una de las dos soluciones.

# solución
El borde solo contiene $P_1(\cos\theta)=\cos\theta$, así que basta el término $l=1$:

$$V(r,\theta)=\left(Ar+\frac{B}{r^2}\right)\cos\theta$$

Fuera de la esfera $V\to0$ cuando $r\to\infty$, de modo que $A=0$. En $r=R$:

$$\frac{B}{R^2}\cos\theta=\frac{V_0R}{a}\cos\theta\quad\Rightarrow\quad B=\frac{V_0R^3}{a}$$

Entonces

$$V(r,\theta)=\frac{V_0R}{a}\,\frac{R^2}{r^2}\cos\theta$$

$$V(2R,\theta)=\frac{V_0R}{4a}\cos\theta$$

**Comprobación.** Es el potencial de un dipolo, que cae como $1/r^2$: al duplicar la distancia, queda la cuarta parte del valor en la superficie. Las unidades también cierran, porque $R/a$ no tiene unidades si $V_0$ es un potencial.

**Error común.** Perder el $\cos\theta$. A un radio fijo fuera de la esfera, el potencial sigue variando con el ángulo como en el borde.
