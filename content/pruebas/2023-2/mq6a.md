---
title: Pozo infinito centrado, densidad nula en el centro
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$ movendo-se em uma dimensão sob a ação de um potencial do tipo poço infinito

$$V(x)=\begin{cases}0,&|x|<a/2\\ \infty,&|x|\ge a/2\end{cases},$$

sendo $a$ uma constante positiva com dimensão de comprimento. As soluções para a equação de Schrödinger independente do tempo desse problema podem ser rotuladas por um inteiro positivo $n$: $H\psi_n(x)=E_n\psi_n(x)$, onde $H$ é o hamiltoniano, $\psi_n(x)$ a autofunção e $E_n$ o auto-valor de energia correspondente ao estado $n$. Para quais estados teríamos $|\psi_n(x)|^2=0$ em $x=0$?

- [x] Apenas estados com $n$ par.
- [ ] Apenas o estado fundamental, $n=1$.
- [ ] Apenas estados com $n$ ímpar.
- [ ] Todos os estados.
- [ ] Todos os estados exceto o estado fundamental.

# es
Considera una partícula de masa $m$ que se mueve en una dimensión en un pozo de potencial infinito

$$V(x)=\begin{cases}0,&|x|<a/2\\ \infty,&|x|\ge a/2\end{cases},$$

donde $a$ es una constante positiva con dimensión de longitud. Las soluciones de la ecuación de Schrödinger independiente del tiempo de este problema se pueden numerar con un entero positivo $n$: $H\psi_n(x)=E_n\psi_n(x)$, donde $H$ es el hamiltoniano, $\psi_n(x)$ la autofunción y $E_n$ el autovalor de energía del estado $n$. ¿Para qué estados se tiene $|\psi_n(x)|^2=0$ en $x=0$?

- [x] Solo los estados con $n$ par.
- [ ] Solo el estado fundamental, $n=1$.
- [ ] Solo los estados con $n$ impar.
- [ ] Todos los estados.
- [ ] Todos los estados excepto el estado fundamental.

# pistas
1. El pozo es simétrico respecto de $x=0$. ¿Qué paridades pueden tener las autofunciones?
2. Dibuja los tres primeros estados: el estado $n$ tiene $n-1$ ceros dentro del pozo.
3. Una función impar se anula en el origen. Una función par tiene ahí derivada nula.

# errores

1. El estado fundamental es un coseno y tiene su máximo justo en el centro.
2. Los estados con $n$ impar son cosenos, y $\cos0=1$. En el centro tienen un máximo, no un cero.
3. Los estados con $n$ impar no se anulan en el centro. El fundamental, por ejemplo, tiene ahí su máximo.
4. El estado $n=3$ tampoco es el fundamental y tiene un máximo en el centro.

# solución
Dentro del pozo no hay potencial, y la ecuación de Schrödinger es $\psi''=-k^2\psi$, con $k=\sqrt{2mE}/\hbar$. El pozo es simétrico, así que cada autofunción es par, $\cos kx$, o impar, $\sen kx$. Además debe anularse en $x=\pm a/2$:

- $\cos(ka/2)=0$ pide $ka/2=n\pi/2$ con $n$ impar;
- $\sen(ka/2)=0$ pide $ka/2=n\pi/2$ con $n$ par.

En los dos casos $k=n\pi/a$. Las autofunciones normalizadas son

$$\psi_n=\sqrt{\frac2a}\cos\left(\frac{n\pi x}a\right)\quad(n\text{ impar})$$

$$\psi_n=\sqrt{\frac2a}\sen\left(\frac{n\pi x}a\right)\quad(n\text{ par})$$

En $x=0$ el coseno vale 1 y el seno vale 0. La densidad se anula en el centro solo para $n$ par.

**Comprobación.** El estado fundamental, $n=1$, es un solo arco con el máximo en el centro. El siguiente, $n=2$, tiene un cero, y por simetría cae justo en el centro.

**Error común.** Pensar que $n$ par da una función par. Aquí la numeración empieza en $n=1$, y el estado fundamental ya es una función par.
