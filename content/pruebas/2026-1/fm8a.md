---
title: Ancho de un pozo a partir de una sonda de 1 nm
topics: [cuantos]
paper: false
---
# pt
Um elétron encontra-se no estado fundamental de um poço de potencial infinito unidimensional de largura $L$. A probabilidade de detecção do elétron por uma sonda de largura $a=1{,}0\un{nm}$, centrada em $x=L/2$, é igual a $1/20$. Considere $a\ll L$, de modo que a função de onda pode ser tomada aproximadamente constante na região da sonda. Determine o valor de $L$.

- [x] $40\un{nm}$
- [ ] $80\un{nm}$
- [ ] $160\un{nm}$
- [ ] $1600\un{nm}$
- [ ] $20\un{nm}$

# es
Un electrón se encuentra en el estado fundamental de un pozo de potencial infinito unidimensional de ancho $L$. La probabilidad de detectar el electrón con una sonda de ancho $a=1{,}0\un{nm}$, centrada en $x=L/2$, es igual a $1/20$. Considera $a\ll L$, de modo que la función de onda se puede tomar como aproximadamente constante en la región de la sonda. Halla el valor de $L$.

# pistas
1. Si $\psi$ casi no cambia en la sonda, la probabilidad es $|\psi(L/2)|^2$ por el ancho $a$.
2. El estado fundamental es medio período de seno con máximo en el centro: $\psi(x)=\sqrt{2/L}\sen(\pi x/L)$.

# errores
1. Tiene un factor 2 de más. Con $L=80\un{nm}$ la probabilidad sería $2a/L=\frac1{40}$, la mitad de la que da el enunciado.
2. Tiene un factor 4 de más. Con $L=160\un{nm}$ la probabilidad sería $2a/L=\frac1{80}$.
3. Es $40^2$: eleva al cuadrado un resultado que ya era correcto. Con ese ancho la probabilidad sería $\frac1{800}$.
4. Supone que el electrón está repartido por igual, con $P=a/L$. En el centro del pozo la densidad es el doble del promedio.

# solución
La autofunción normalizada del estado fundamental, con el pozo entre $0$ y $L$, es

$$\psi(x)=\sqrt{\frac2L}\sen\frac{\pi x}{L}$$

**La densidad en el centro.** La probabilidad por unidad de longitud es $|\psi|^2$. En $x=L/2$ el seno es $\sen(\pi/2)=1$, y

$$|\psi(L/2)|^2=\frac2L$$

**La probabilidad.** La sonda detecta al electrón si está en un tramo de ancho $a$. Como $a\ll L$, la densidad casi no cambia en ese tramo, y la integral es densidad por ancho:

$$P=\int_{\text{sonda}}|\psi|^2\,\dd x\approx\frac{2a}{L}=\frac{1}{20}$$

**El ancho del pozo.** Multiplicamos por $20L$:

$$L=40\,a=40\un{nm}$$

**Comprobación.** $a/L=1/40$, así que $a\ll L$ se cumple. La integral exacta es $P=\dfrac aL+\dfrac1\pi\sen\dfrac{\pi a}{L}\approx0{,}04997$, casi igual a $1/20=0{,}05$.

**Error común.** Suponer que el electrón está repartido por igual da $P=a/L$ y $L=20\un{nm}$. En el centro la densidad es el doble del promedio.
