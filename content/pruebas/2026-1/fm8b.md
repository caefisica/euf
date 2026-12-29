---
title: Ancho de un pozo a partir de una sonda de 2 nm
topics: [cuantos]
paper: false
---
# pt
Um elétron encontra-se no estado fundamental de um poço de potencial infinito unidimensional de largura $L$. A probabilidade de detecção do elétron por uma sonda de largura $a=2{,}0\un{nm}$, centrada em $x=L/2$, é igual a $1/25$. Considere $a\ll L$, de modo que a função de onda pode ser tomada aproximadamente constante na região da sonda. Determine o valor de $L$.

- [x] $100\un{nm}$
- [ ] $50\un{nm}$
- [ ] $25\un{nm}$
- [ ] $400\un{nm}$
- [ ] $10\un{nm}$

# es
Un electrón se encuentra en el estado fundamental de un pozo de potencial infinito unidimensional de ancho $L$. La probabilidad de detectar el electrón con una sonda de ancho $a=2{,}0\un{nm}$, centrada en $x=L/2$, es igual a $1/25$. Considera $a\ll L$, de modo que la función de onda se puede tomar como aproximadamente constante en la región de la sonda. Halla el valor de $L$.

# pistas
1. Si $\psi$ casi no cambia en la sonda, la probabilidad es $|\psi(L/2)|^2$ por el ancho $a$.
2. El estado fundamental es medio período de seno con máximo en el centro: $\psi(x)=\sqrt{2/L}\sen(\pi x/L)$.

# errores
1. Supone que el electrón está repartido por igual, con $P=a/L$. En el centro del pozo la densidad es el doble del promedio.
2. Toma solo el inverso de la probabilidad, 25. Faltan el ancho de la sonda, $a=2\un{nm}$, y el factor 2 de la densidad en el centro.
3. Tiene un factor 4 de más. Con $L=400\un{nm}$ la probabilidad sería $2a/L=\frac1{100}$.
4. Con $L=10\un{nm}$ la probabilidad sería $2a/L=\frac25$, diez veces mayor. Además, no se cumpliría $a\ll L$.

# solución
La autofunción normalizada del estado fundamental, con el pozo entre $0$ y $L$, es

$$\psi(x)=\sqrt{\frac2L}\sen\frac{\pi x}{L}$$

**La densidad en el centro.** La probabilidad por unidad de longitud es $|\psi|^2$. En $x=L/2$ el seno es $\sen(\pi/2)=1$, y

$$|\psi(L/2)|^2=\frac2L$$

**La probabilidad.** La sonda detecta al electrón si está en un tramo de ancho $a$. Como $a\ll L$, la densidad casi no cambia en ese tramo, y la integral es densidad por ancho:

$$P=\int_{\text{sonda}}|\psi|^2\,\dd x\approx\frac{2a}{L}=\frac{1}{25}$$

**El ancho del pozo.** Multiplicamos por $25L$:

$$L=50\,a=100\un{nm}$$

**Comprobación.** $a/L=1/50$, así que $a\ll L$ se cumple. La integral exacta es $P=\dfrac aL+\dfrac1\pi\sen\dfrac{\pi a}{L}\approx0{,}03999$, casi igual a $1/25=0{,}04$.

**Error común.** Suponer que el electrón está repartido por igual da $P=a/L$ y $L=50\un{nm}$. En el centro la densidad es el doble del promedio.
