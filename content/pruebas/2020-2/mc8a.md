---
title: Ecuaciones de movimiento en un cono
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ está restrita a se movimentar no interior da superfície de um cone vertical cuja equação em termos das coordenadas cilíndricas $\rho$, $\varphi$ e $z$ é dada por $z=\rho$. A partícula está sob a ação de um conjunto de potenciais, de modo que sua lagrangiana assume a forma

$$L=\frac12m\left(2\dot\rho^2+\rho^2\dot\varphi^2\right)-a\rho-b\cos\varphi,$$

onde $a$ e $b$ são constantes.

As equações de movimento da partícula são dadas por:

- [x] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ e $b\sen\varphi-2m\rho\dot\rho\dot\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a+2m\ddot\rho=0$ e $b\sen\varphi-2m\rho\dot\rho\dot\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ e $b\sen\varphi-2m\rho\dot\rho\dot\varphi+m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a+2m\ddot\rho=0$ e $b\sen\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ e $b\sen\varphi-m\rho^2\ddot\varphi=0$

# es
Una partícula de masa $m$ solo puede moverse por el interior de la superficie de un cono vertical cuya ecuación, en coordenadas cilíndricas $\rho$, $\varphi$ y $z$, es $z=\rho$. La partícula está bajo la acción de un conjunto de potenciales, de modo que su lagrangiana toma la forma

$$L=\frac12m\left(2\dot\rho^2+\rho^2\dot\varphi^2\right)-a\rho-b\cos\varphi,$$

donde $a$ y $b$ son constantes.

Las ecuaciones de movimiento de la partícula son:

- [x] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ y $b\sen\varphi-2m\rho\dot\rho\dot\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a+2m\ddot\rho=0$ y $b\sen\varphi-2m\rho\dot\rho\dot\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ y $b\sen\varphi-2m\rho\dot\rho\dot\varphi+m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a+2m\ddot\rho=0$ y $b\sen\varphi-m\rho^2\ddot\varphi=0$
- [ ] $m\rho\dot\varphi^2-a-2m\ddot\rho=0$ y $b\sen\varphi-m\rho^2\ddot\varphi=0$

# pistas
1. Aplica la ecuación de Euler-Lagrange, $\dfrac{\partial L}{\partial q}-\dfrac{\dd}{\dd t}\dfrac{\partial L}{\partial\dot q}=0$, una vez con $q=\rho$ y otra con $q=\varphi$.
2. En la ecuación de $\varphi$, el momento $m\rho^2\dot\varphi$ es un producto. Tanto $\rho$ como $\dot\varphi$ dependen del tiempo.

# errores

1. El signo de $2m\ddot\rho$ es incorrecto. En $\frac{\partial L}{\partial\rho}-\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\rho}=0$ la derivada temporal se resta.
2. El signo de $m\rho^2\ddot\varphi$ es incorrecto. Al derivar $m\rho^2\dot\varphi$ salen dos términos, y los dos se restan.
3. Tiene dos errores: el signo de $2m\ddot\rho$ y el término $2m\rho\dot\rho\dot\varphi$, que falta.
4. Falta $2m\rho\dot\rho\dot\varphi$. Al derivar $m\rho^2\dot\varphi$ hay que contar que $\rho$ también cambia con el tiempo.

# solución
La lagrangiana depende de dos coordenadas, $\rho$ y $\varphi$. Cada una tiene su ecuación de Euler-Lagrange:

$$\frac{\partial L}{\partial q}-\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=0$$

**Coordenada $\rho$.** De los términos de $L$, dependen de $\rho$ el que lleva $\rho^2\dot\varphi^2$ y $-a\rho$. De $\dot\rho$ depende solo $\frac12m(2\dot\rho^2)=m\dot\rho^2$:

$$\frac{\partial L}{\partial\rho}=m\rho\dot\varphi^2-a,\qquad\frac{\partial L}{\partial\dot\rho}=2m\dot\rho$$

La derivada temporal de $2m\dot\rho$ es $2m\ddot\rho$, y la ecuación queda

$$m\rho\dot\varphi^2-a-2m\ddot\rho=0$$

**Coordenada $\varphi$.** La derivada de $-b\cos\varphi$ es $+b\sen\varphi$:

$$\frac{\partial L}{\partial\varphi}=b\sen\varphi,\qquad\frac{\partial L}{\partial\dot\varphi}=m\rho^2\dot\varphi$$

Tanto $\rho$ como $\dot\varphi$ cambian con el tiempo. La derivada del producto tiene dos términos:

$$\frac{\dd}{\dd t}\left(m\rho^2\dot\varphi\right)=2m\rho\dot\rho\dot\varphi+m\rho^2\ddot\varphi$$

La ecuación es

$$b\sen\varphi-2m\rho\dot\rho\dot\varphi-m\rho^2\ddot\varphi=0$$

**Comprobación.** Si $b=0$, nada depende de $\varphi$, y la segunda ecuación dice que $m\rho^2\dot\varphi$ es constante. Es el momento angular alrededor del eje, que debe conservarse. Si $\dot\varphi=0$ y $a>0$, la primera da $\ddot\rho=-\dfrac a{2m}$: el potencial $a\rho$ empuja hacia el vértice.

**Error común.** Derivar $m\rho^2\dot\varphi$ como si $\rho$ fuera constante. Se pierde el término $2m\rho\dot\rho\dot\varphi$.
