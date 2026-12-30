---
title: Ecuaciones de movimiento sobre una esfera
topics: [lagrange]
paper: true
---
# pt
Uma partícula de massa $m$ está restrita a se movimentar na superfície de uma esfera de raio $R$ e sob a ação de um potencial. Em termos das coordenadas esféricas $\theta$ e $\varphi$, verifica-se que a lagrangiana da partícula é dada por

$$L=\frac12mR^2\dot\theta^2+\frac12mR^2\dot\varphi^2\sen^2\theta-aR\cos\theta,$$

onde $a$ é uma constante. As equações de movimento da partícula são dadas por:

- [x] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ e $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ e $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ e $\ddot\varphi\sen^2\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ e $\ddot\varphi\sen^2\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ e $\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$

# es
Una partícula de masa $m$ solo puede moverse en la superficie de una esfera de radio $R$ y está bajo la acción de un potencial. En términos de las coordenadas esféricas $\theta$ y $\varphi$, el lagrangiano de la partícula es

$$L=\frac12mR^2\dot\theta^2+\frac12mR^2\dot\varphi^2\sen^2\theta-aR\cos\theta,$$

donde $a$ es una constante. Las ecuaciones de movimiento de la partícula son:

- [x] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ y $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ y $2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ y $\ddot\varphi\sen^2\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta+mR\ddot\theta=0$ y $\ddot\varphi\sen^2\theta=0$
- [ ] $mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$ y $\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$

# pistas
1. Hay una ecuación de Euler-Lagrange por coordenada: $\dfrac{\dd}{\dd t}\dfrac{\partial L}{\partial\dot q}=\dfrac{\partial L}{\partial q}$.
2. $\theta$ aparece en dos términos de $L$: en $\sen^2\theta$ y en $\cos\theta$. Deriva los dos y cuida los signos.
3. $\varphi$ no aparece en $L$, así que $mR^2\dot\varphi\sen^2\theta$ se conserva. Al derivarlo respecto del tiempo, $\theta$ también cambia.

# errores

1. El signo de $mR\ddot\theta$ es incorrecto. La ecuación es $\frac{\partial L}{\partial\theta}-\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\theta}=0$, y la derivada temporal se resta.
2. La primera ecuación es correcta, pero la segunda trata $\sen^2\theta$ como constante. Al derivarlo aparece $2\dot\theta\dot\varphi\cos\theta$.
3. Tiene dos errores: el signo de $mR\ddot\theta$ y el término $2\dot\theta\dot\varphi\cos\theta$, que falta en la segunda ecuación.
4. Falta un $2$ en la segunda ecuación. La derivada de $\sen^2\theta$ es $2\sen\theta\cos\theta\,\dot\theta$.

# solución
Cada coordenada $q$ tiene su ecuación de Euler-Lagrange:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}=\frac{\partial L}{\partial q}$$

**Coordenada $\theta$.** En $L$, la velocidad $\dot\theta$ solo aparece en $\frac12mR^2\dot\theta^2$:

$$\frac{\partial L}{\partial\dot\theta}=mR^2\dot\theta\quad\Rightarrow\quad\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\theta}=mR^2\ddot\theta$$

El ángulo $\theta$ aparece en $\sen^2\theta$ y en $\cos\theta$. Usamos $\dfrac{\dd}{\dd\theta}\sen^2\theta=2\sen\theta\cos\theta$ y $\dfrac{\dd}{\dd\theta}\cos\theta=-\sen\theta$:

$$\frac{\partial L}{\partial\theta}=\frac12mR^2\dot\varphi^2\left(2\sen\theta\cos\theta\right)-aR\left(-\sen\theta\right)$$

$$\frac{\partial L}{\partial\theta}=mR^2\dot\varphi^2\sen\theta\cos\theta+aR\sen\theta$$

Igualamos las dos:

$$mR^2\ddot\theta=mR^2\dot\varphi^2\sen\theta\cos\theta+aR\sen\theta$$

Dividimos entre $R$ y pasamos todo a un lado:

$$mR\dot\varphi^2\sen\theta\cos\theta+a\sen\theta-mR\ddot\theta=0$$

**Coordenada $\varphi$.** El ángulo $\varphi$ no aparece en $L$, solo su velocidad. Por eso $\partial L/\partial\varphi=0$ y

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot\varphi}=\frac{\dd}{\dd t}\left(mR^2\dot\varphi\sen^2\theta\right)=0$$

Quitamos la constante $mR^2$ y derivamos el producto. Como $\theta$ depende del tiempo, la regla de la cadena da $\dfrac{\dd}{\dd t}\sen^2\theta=2\sen\theta\cos\theta\,\dot\theta$:

$$\ddot\varphi\sen^2\theta+2\dot\varphi\dot\theta\sen\theta\cos\theta=0$$

Dividimos entre $\sen\theta$, que no es cero fuera de los polos:

$$2\dot\theta\dot\varphi\cos\theta+\ddot\varphi\sen\theta=0$$

**Comprobación.** Con $\dot\varphi=0$ la primera ecuación queda $mR\ddot\theta=a\sen\theta$. Si $a=mg$, es un péndulo cuyo ángulo se mide desde arriba: cerca de la cima $\ddot\theta>0$ y la partícula se aleja de ella, como debe ser.

**Error común.** Tratar $\sen^2\theta$ como constante al derivar respecto del tiempo. Así se pierde el término $2\dot\theta\dot\varphi\cos\theta$ y queda solo $\ddot\varphi\sen^2\theta=0$. También es fácil perder el factor $2$ de ese término.
