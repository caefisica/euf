---
title: Potencial dentro de una esfera con borde en cos θ
topics: [electrostatica]
paper: true
---
# pt
O potencial elétrico $V$ na superfície de uma casca esférica de raio $R$ é igual a $V=(V_0R/a)\cos\theta$, em que $\theta$ é o ângulo polar em relação a um certo eixo que passa pelo centro da esfera, enquanto $V_0$ e $a$ são constantes. Qual é o potencial elétrico dentro da esfera, na região a uma distância $r=R/2$ do centro?

- [x] $V=\dfrac{V_0}{2a}\,R\cos\theta$
- [ ] $V=\dfrac{V_0}{2a}\,R$
- [ ] $V=\dfrac{V_0}{3a}\,R\cos\theta$
- [ ] $V=\dfrac{V_0}{3a}\,R$
- [ ] $V=\dfrac{2V_0}{a}\,R\sen\theta$

# es
El potencial eléctrico $V$ en la superficie de una cáscara esférica de radio $R$ es $V=(V_0R/a)\cos\theta$, donde $\theta$ es el ángulo polar respecto de cierto eje que pasa por el centro de la esfera, y $V_0$ y $a$ son constantes. ¿Cuál es el potencial eléctrico dentro de la esfera, en la región a una distancia $r=R/2$ del centro?

# pistas
1. Sin cargas en la región, el potencial cumple la ecuación de Laplace. Con simetría alrededor del eje, sus soluciones son $r^l P_l(\cos\theta)$ y $r^{-(l+1)}P_l(\cos\theta)$.
2. En la superficie solo aparece $\cos\theta=P_1(\cos\theta)$. Basta el término $l=1$.
3. Dentro de la esfera, el potencial debe ser finito en $r=0$. Eso elimina una de las dos soluciones.

# errores

1. Pierde el $\cos\theta$. A un radio fijo, el potencial sigue variando con el ángulo como en la superficie.
2. Es el potencial en $r=R/3$, no en $r=R/2$.
3. Es el valor en $r=R/3$ y, además, pierde el $\cos\theta$.
4. El seno se anula en $\theta=0$, donde el potencial de la superficie es máximo. Además, multiplica por 2 en vez de dividir: dentro, el potencial no puede superar el máximo de la superficie.

# solución
Dentro de la esfera no hay carga, así que el potencial cumple la ecuación de Laplace, $\nabla^2V=0$. El potencial del borde determina la solución de manera única.

**La solución general.** El problema no depende del ángulo $\varphi$. En ese caso la solución en coordenadas esféricas es una suma con los polinomios de Legendre $P_l$:

$$V(r,\theta)=\sum_{l=0}^{\infty}\left(A_lr^l+\frac{B_l}{r^{l+1}}\right)P_l(\cos\theta)$$

**Los términos que quedan.** El borde es proporcional a $\cos\theta=P_1(\cos\theta)$. Los $P_l$ son independientes entre sí, así que solo puede aparecer $l=1$:

$$V(r,\theta)=\left(Ar+\frac{B}{r^2}\right)\cos\theta$$

En el centro no hay ninguna carga puntual y $V$ debe ser finito. El término $B/r^2$ crece sin límite en $r=0$, de modo que $B=0$.

**El borde.** En $r=R$ el potencial es el dado:

$$AR\cos\theta=\frac{V_0R}{a}\cos\theta\quad\Rightarrow\quad A=\frac{V_0}{a}$$

Entonces, en todo el interior,

$$V(r,\theta)=\frac{V_0}{a}\,r\cos\theta$$

**El punto pedido.** Con $r=R/2$,

$$V(R/2,\theta)=\frac{V_0}{2a}\,R\cos\theta$$

**Comprobación.** Con $z=r\cos\theta$, la solución es $V=V_0z/a$: un campo uniforme. Cumple la ecuación de Laplace y toma el valor pedido en la superficie.

**Error común.** Perder el $\cos\theta$. A un radio fijo dentro de la esfera, el potencial sigue variando con el ángulo como en el borde.
