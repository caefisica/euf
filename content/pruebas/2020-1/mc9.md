---
title: Una ecuación y un momento conjugado sobre la esfera
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ está restrita a se movimentar na superfície de uma esfera de raio $R$ e sob a ação de um potencial. Em termos das coordenadas esféricas $\theta$ e $\varphi$, verifica-se que a lagrangiana da partícula é dada por

$$L=\frac12mR^2\dot\theta^2+\frac12mR^2\sen^2\theta\,\dot\varphi^2-aR\cos\theta,$$

onde $a$ é uma constante. Uma das possíveis equações de movimento da partícula e um de seus momentos canonicamente conjugados são dados por:

- [x] $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$ e $p_\theta=mR^2\dot\theta$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ e $p_\varphi=mR^2\dot\varphi\sen^2\theta$
- [ ] $\ddot\varphi\sen^2\theta=0$ e $p_\theta=mR^2\dot\theta$
- [ ] $\ddot\varphi\sen^2\theta=0$ e $p_\varphi=mR^2\dot\varphi\sen^2\theta$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta-a\sen\theta-mR\ddot\theta=0$ e $p_\theta=mR^2\dot\theta$

# es
Una partícula de masa $m$ solo puede moverse en la superficie de una esfera de radio $R$ y está bajo la acción de un potencial. En términos de las coordenadas esféricas $\theta$ y $\varphi$, el lagrangiano de la partícula es

$$L=\frac12mR^2\dot\theta^2+\frac12mR^2\sen^2\theta\,\dot\varphi^2-aR\cos\theta,$$

donde $a$ es una constante. Una de las posibles ecuaciones de movimiento de la partícula y uno de sus momentos canónicamente conjugados son:

- [x] $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$ y $p_\theta=mR^2\dot\theta$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ y $p_\varphi=mR^2\dot\varphi\sen^2\theta$
- [ ] $\ddot\varphi\sen^2\theta=0$ y $p_\theta=mR^2\dot\theta$
- [ ] $\ddot\varphi\sen^2\theta=0$ y $p_\varphi=mR^2\dot\varphi\sen^2\theta$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta-a\sen\theta-mR\ddot\theta=0$ y $p_\theta=mR^2\dot\theta$

# pistas
1. Los momentos son $p_q=\dfrac{\partial L}{\partial\dot q}$. Compara primero los de las opciones: ¿alguno está mal?
2. Las ecuaciones deciden. La de $\varphi$ dice que $p_\varphi$ es constante, porque $\varphi$ no aparece en $L$.
3. En la de $\theta$, el potencial aporta $-\dfrac{\partial}{\partial\theta}(aR\cos\theta)$. Revisa ese signo y el de $\ddot\theta$.

# errores

1. El momento es correcto, pero el signo de $mR\ddot\theta$ no. En la ecuación de Lagrange la derivada temporal se resta.
2. El momento es correcto, pero la ecuación trata $\sen^2\theta$ como constante. Al derivarlo aparece $2\dot\theta\dot\varphi\cos\theta$.
3. El momento es correcto, pero no la ecuación. Lo que se conserva es el producto $\dot\varphi\sen^2\theta$, no $\dot\varphi$.
4. El momento es correcto, pero el signo de $a\sen\theta$ no. Al derivar $-aR\cos\theta$ sale $+aR\sen\theta$.

# solución
Cada opción junta una ecuación de movimiento y un momento conjugado. Calculamos los dos momentos y las dos ecuaciones, y comparamos.

**Paso 1: los momentos conjugados.** El momento de una coordenada es la derivada de $L$ respecto de su velocidad:

$$p_\theta=\frac{\partial L}{\partial\dot\theta}=mR^2\dot\theta$$

$$p_\varphi=\frac{\partial L}{\partial\dot\varphi}=mR^2\sen^2\theta\,\dot\varphi$$

Todas las opciones traen uno de estos dos, bien escrito. La diferencia está en las ecuaciones.

**Paso 2: la ecuación de $\varphi$.** El ángulo $\varphi$ no aparece en $L$, así que $\dot p_\varphi=\partial L/\partial\varphi=0$. Derivamos el producto, con $\theta$ también variable:

$$\frac{\dd p_\varphi}{\dd t}=mR^2\left(\ddot\varphi\sen^2\theta+2\dot\varphi\dot\theta\sen\theta\cos\theta\right)=0$$

Dividimos entre $mR^2\sen\theta$:

$$2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$$

**Paso 3: la ecuación de $\theta$.** Es $\dot p_\theta=\partial L/\partial\theta$. La derivada de $\sen^2\theta$ es $2\sen\theta\cos\theta$, y la de $-aR\cos\theta$ es $+aR\sen\theta$:

$$mR^2\ddot\theta=mR^2\dot\varphi^2\sen\theta\cos\theta+aR\sen\theta$$

Dividimos entre $R$ y pasamos todo a un lado:

$$mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$$

**Paso 4: comparar.** La ecuación de $\varphi$ aparece correcta una sola vez, junto con $p_\theta=mR^2\dot\theta$. Las dos opciones con $\ddot\theta$ tienen un signo cambiado: una en $mR\ddot\theta$ y la otra en $a\sen\theta$. Las dos con $\ddot\varphi\sen^2\theta=0$ perdieron el término con $\dot\theta\dot\varphi$.

**Comprobación.** En el ecuador, $\theta=\pi/2$, el coseno es cero y la ecuación de $\varphi$ da $\ddot\varphi=0$: la partícula gira con rapidez angular constante, como en un círculo de radio $R$.

**Error común.** Escribir $\ddot\varphi\sen^2\theta=0$. Eso trata a $\theta$ como constante al derivar $p_\varphi$. Lo que se conserva es el producto $\dot\varphi\sen^2\theta$, no $\dot\varphi$.
