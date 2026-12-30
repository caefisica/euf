---
title: Partícula en una esfera impenetrable, tres afirmaciones con Lₓ
topics: [momento-angular, formalismo]
paper: false
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação do potencial

$$V(r)=\begin{cases}0,&r\le a\\\infty,&r>a\end{cases},$$

onde $a$ é uma constante real e positiva, com dimensão de comprimento. Nesse caso, verifica-se que as autofunções de energia da partícula podem ser escritas como o produto de uma função radial $R_{n\,l}(r)$ por um harmônico esférico $Y_{l\,m}(\theta,\varphi)$, isto é,

$$\psi_{n\,l\,m}(r,\theta,\varphi)=R_{n\,l}(r)Y_{l\,m}(\theta,\varphi).$$

Em particular, para $l=0$ verifica-se que a solução geral do problema radial assume a forma

$$R_{n,l=0}(r)=\frac1r\left[A\cos(k_nr)+B\sen(k_nr)\right],$$

onde $A$, $B$ e $k_n$ são constantes. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. O potencial $V(r)$ é um potencial central.
II. O hamiltoniano $H$ e a componente $x$ do momento angular da partícula, $L_x$, são observáveis compatíveis.
III. Para $l=0$, as condições de contorno do problema implicam que as constantes $A$, $B$ e $k_n$ são tais que $A\ne0$, $B=0$ e $k_na=(2n+1)\pi/2$, onde $n=0,1,2,\ldots$

- [x] Apenas as afirmações I e II estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e III estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción del potencial

$$V(r)=\begin{cases}0,&r\le a\\\infty,&r>a\end{cases},$$

donde $a$ es una constante real y positiva, con dimensión de longitud. En este caso, las autofunciones de energía de la partícula se pueden escribir como el producto de una función radial $R_{n\,l}(r)$ por un armónico esférico $Y_{l\,m}(\theta,\varphi)$, es decir,

$$\psi_{n\,l\,m}(r,\theta,\varphi)=R_{n\,l}(r)Y_{l\,m}(\theta,\varphi).$$

En particular, para $l=0$ la solución general del problema radial tiene la forma

$$R_{n,l=0}(r)=\frac1r\left[A\cos(k_nr)+B\sen(k_nr)\right],$$

donde $A$, $B$ y $k_n$ son constantes. Analiza las tres afirmaciones siguientes sobre este sistema y elige la alternativa correcta.

I. El potencial $V(r)$ es un potencial central.
II. El hamiltoniano $H$ y la componente $x$ del momento angular de la partícula, $L_x$, son observables compatibles.
III. Para $l=0$, las condiciones de contorno del problema implican que las constantes $A$, $B$ y $k_n$ son tales que $A\ne0$, $B=0$ y $k_na=(2n+1)\pi/2$, donde $n=0,1,2,\ldots$

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. ¿De qué coordenadas depende el potencial? Eso decide la primera afirmación y ayuda con la segunda.
2. Dos observables son compatibles si conmutan. ¿Qué le pasa a $H$ si giras el sistema alrededor del eje $x$?
3. La función radial debe ser finita en $r=0$ y anularse en $r=a$. Prueba el coseno y el seno por separado.

# errores

1. Falta la II. El potencial es central, así que $H$ conmuta con cada componente de $\vec L$, también con $L_x$.
2. Falta la I. $V$ depende solo de la distancia $r$ al centro, y eso es un potencial central.
3. La III es falsa: con $A\ne0$, $\cos(k_nr)/r$ se hace infinita en $r=0$. Y falta la II, porque $H$ conmuta con $L_x$.
4. La III es falsa. Con $A\ne0$, $\cos(k_nr)/r$ se hace infinita en $r=0$, así que $A=0$ y $k_na=n\pi$.

# solución
Se revisa cada afirmación por separado.

**I es verdadera.** Un potencial central depende solo de la distancia $r$ al origen, no de la dirección. Este vale $0$ o $\infty$ según $r$, sin importar $\theta$ ni $\varphi$.

**II es verdadera.** Dos observables son compatibles cuando sus operadores conmutan. El hamiltoniano se puede escribir así:

$$H=-\frac{\hbar^2}{2m}\,\frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right)+\frac{L^2}{2mr^2}+V(r)$$

Las componentes de $\vec L$ solo derivan respecto a los ángulos, así que conmutan con todo lo que depende de $r$. También conmutan con $L^2$. Por lo tanto,

$$[H,L_x]=[H,L_y]=[H,L_z]=0$$

**III es falsa.** Hay dos condiciones para $R(r)$.

- En $r=0$ debe ser finita. El término $A\cos(k_nr)/r$ crece sin límite, porque el coseno tiende a 1. Entonces $A=0$. En cambio, $\sen(k_nr)/r$ tiende a $k_n$ y es finito, así que se conserva $B\ne0$.
- En $r=a$ debe anularse, porque fuera el potencial es infinito y la función de onda es continua:

$$\frac Ba\,\sen(k_na)=0\quad\Rightarrow\quad k_na=n\pi$$

con $n=1,2,\ldots$ El valor $n=0$ no sirve, porque da $R=0$ en todas partes.

La afirmación dice lo contrario: conserva el coseno y elimina el seno. Solo I y II son correctas.

**Comprobación.** Las energías con $l=0$ son $E_n=\hbar^2k_n^2/2m=n^2\pi^2\hbar^2/2ma^2$, las mismas de un pozo infinito unidimensional de ancho $a$. Tiene sentido, porque $rR(r)$ cumple la misma ecuación y se anula en $0$ y en $a$.

**Error común.** Descartar la segunda afirmación porque $L_x$, $L_y$ y $L_z$ no conmutan entre sí. Cada una sí conmuta con $H$, y eso es lo que se pregunta.
