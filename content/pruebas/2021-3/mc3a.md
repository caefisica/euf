---
title: Ecuación de movimiento con potencial q⁴
topics: [lagrange]
paper: false
---
# pt
A Lagrangiana para um sistema mecânico é

$$L=a\dot q^2-bq^4,$$

em que $a$ e $b$ são constantes e $q$ é uma coordenada generalizada. A equação do movimento para o sistema é:

- [x] $\ddot q=-(2b/a)\,q^3$
- [ ] $\ddot q=(2b/a)\,q^3$
- [ ] $\ddot q=-(b/a)\,q^3$
- [ ] $\dot q=-(2b/a)\,q^3$
- [ ] $\dot q=\sqrt{b/a}\,q^2$

# es
El lagrangiano de un sistema mecánico es

$$L=a\dot q^2-bq^4,$$

donde $a$ y $b$ son constantes y $q$ es una coordenada generalizada. La ecuación de movimiento del sistema es:

# pistas
1. Usa la ecuación de Euler-Lagrange: $\dfrac{\dd}{\dd t}\dfrac{\partial L}{\partial\dot q}=\dfrac{\partial L}{\partial q}$.
2. Calcula cada derivada por separado y cuida los factores que salen de los exponentes $2$ y $4$.

# errores

1. Pierde el signo menos. La derivada de $-bq^4$ respecto de $q$ es $-4bq^3$.
2. Es la mitad. De $2a\ddot q=-4bq^3$ queda $4b/2a=2b/a$.
3. El coeficiente es correcto, pero falta una derivada. La ecuación de Euler-Lagrange da $\ddot q$, no $\dot q$.
4. Sale de igualar $L$ a cero, $a\dot q^2=bq^4$. El lagrangiano no tiene por qué ser cero: hay que usar la ecuación de Euler-Lagrange.

# solución
La ecuación de movimiento de un sistema con lagrangiano $L(q,\dot q)$ es la de Euler-Lagrange:

$$\frac{\dd}{\dd t}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0$$

En las derivadas parciales, $q$ y $\dot q$ se tratan como variables independientes.

**Derivada respecto a $\dot q$.** Solo el primer término de $L=a\dot q^2-bq^4$ depende de $\dot q$:

$$\frac{\partial L}{\partial\dot q}=2a\dot q$$

**Derivada en el tiempo.** Como $a$ es constante,

$$\frac{\dd}{\dd t}(2a\dot q)=2a\ddot q$$

**Derivada respecto a $q$.** Solo el segundo término depende de $q$:

$$\frac{\partial L}{\partial q}=-4bq^3$$

**La ecuación.** Se juntan las dos partes:

$$2a\ddot q-(-4bq^3)=0$$

$$2a\ddot q=-4bq^3$$

Al dividir entre $2a$ queda

$$\ddot q=-\frac{2b}{a}\,q^3$$

**Comprobación.** Con $a=m/2$, el lagrangiano es el de una partícula de masa $m$ en el potencial $V=bq^4$. La segunda ley de Newton da $m\ddot q=-V'=-4bq^3$, es decir, $\ddot q=-(4b/m)q^3$. Con $a=m/2$ la fórmula hallada da $2b/a=4b/m$, lo mismo.

**Error común.** Olvidar el $2$ que sale de derivar $\dot q^2$ cambia el coeficiente a $4b/a$, y olvidar el signo menos convierte el pozo en una colina. Además, el resultado debe tener $\ddot q$: una ecuación con $\dot q$ no es la de movimiento.
