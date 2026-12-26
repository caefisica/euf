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

# solución
La autofunción normalizada del estado fundamental, con el pozo entre $0$ y $L$, es

$$\psi(x)=\sqrt{\frac2L}\sen\frac{\pi x}{L}$$

En el centro el seno vale 1, y la densidad de probabilidad es $|\psi(L/2)|^2=2/L$. Como es casi constante en la sonda,

$$P\approx\frac{2a}{L}=\frac{1}{25}$$

$$L=50\,a=100\un{nm}$$

**Comprobación.** $a/L=1/50$, así que $a\ll L$ se cumple. La integral exacta es $P=\dfrac aL+\dfrac1\pi\sen\dfrac{\pi a}{L}\approx0{,}03999$, casi igual a $1/25=0{,}04$.

**Error común.** Suponer que el electrón está repartido por igual da $P=a/L$ y $L=50\un{nm}$. En el centro la densidad es el doble del promedio.
