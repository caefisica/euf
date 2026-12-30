---
title: Primer nivel rotacional de una molécula con potencial dado
topics: [moleculas]
paper: true
---
# pt
Uma molécula é formada por dois átomos idênticos de massa $m$. O potencial efetivo de interação entre os átomos é $V(r)=V_0\left[\left(\dfrac ar\right)^{2\alpha}-2\left(\dfrac ar\right)^\alpha\right]$, onde $V_0$, $\alpha$ e $a$ são constantes positivas e $r$ é a distância entre os átomos. Qual é a diferença de energia entre o estado fundamental e o primeiro estado rotacional excitado dessa molécula? Assuma que $V_0$ é suficientemente grande e que o tamanho do átomo é muito menor que $a$.

- [x] $\dfrac{2\hbar^2}{ma^2}$
- [ ] $\dfrac{\alpha\hbar^2}{ma^2}$
- [ ] $\dfrac12V_0$
- [ ] $\hbar\sqrt{2\alpha(3\alpha+1)\dfrac{V_0}{ma^2}}$
- [ ] $\hbar\sqrt{\alpha(\alpha+1)\dfrac{V_0}{ma^2}}$

# es
Una molécula está formada por dos átomos idénticos de masa $m$. El potencial efectivo de interacción entre los átomos es $V(r)=V_0\left[\left(\dfrac ar\right)^{2\alpha}-2\left(\dfrac ar\right)^\alpha\right]$, donde $V_0$, $\alpha$ y $a$ son constantes positivas y $r$ es la distancia entre los átomos. ¿Cuál es la diferencia de energía entre el estado fundamental y el primer estado rotacional excitado de esta molécula? Supón que $V_0$ es suficientemente grande y que el tamaño del átomo es mucho menor que $a$.

# pistas
1. Con $V_0$ grande, los átomos casi no se alejan del mínimo del potencial. ¿Dónde está ese mínimo?
2. La molécula gira como un rotor rígido: $E_\ell=\hbar^2\ell(\ell+1)/(2I)$.
3. El momento de inercia es respecto al centro de masas. Con masas iguales, cada átomo está a $a/2$.

# errores
1. El exponente $\alpha$ cambia la rigidez del enlace, no la distancia de equilibrio. La energía de rotación solo depende de $m$ y $a$.
2. $V_0$ es la profundidad del pozo, la energía para separar los átomos. Girar no cambia la distancia entre ellos y cuesta muchísimo menos.
3. Crece como $\sqrt{V_0}$, la forma de una energía de vibración. La rotación no estira el enlace y no depende de $V_0$.
4. También tiene la forma de una vibración, $\hbar\sqrt{k/m}$. Se pide el primer nivel rotacional.

# solución
Con $V_0$ grande, el pozo es profundo y estrecho: la distancia entre los átomos queda fija en el mínimo de $V$. La molécula se comporta como un rotor rígido.

**Distancia de equilibrio.** Llamamos $u=(a/r)^\alpha$. El potencial es $V=V_0(u^2-2u)$, y su derivada respecto a $u$ se anula en

$$2u-2=0\quad\Rightarrow\quad u=1\quad\Rightarrow\quad r=a$$

Es un mínimo, porque $u^2-2u$ es una parábola que se abre hacia arriba.

**Momento de inercia.** Los átomos tienen la misma masa, así que cada uno está a $a/2$ del centro de masas. Como son mucho más pequeños que $a$, los tratamos como puntos:

$$I=2\,m\left(\frac a2\right)^2=\frac{ma^2}{2}$$

**Niveles de rotación.** La energía de un rotor es $L^2/(2I)$, con $L^2=\hbar^2\ell(\ell+1)$:

$$E_\ell=\frac{\hbar^2\ell(\ell+1)}{2I}=\frac{\hbar^2\ell(\ell+1)}{ma^2}$$

**Diferencia.** El estado fundamental tiene $\ell=0$ y el primer estado excitado, $\ell=1$:

$$E_1-E_0=\frac{2\hbar^2}{ma^2}$$

**Comprobación.** La vibración cuesta una energía proporcional a $\hbar\sqrt{V_0/(ma^2)}$, que crece con $V_0$. Si $V_0$ es grande, el primer estado excitado de la molécula es de rotación, como supone el enunciado.
