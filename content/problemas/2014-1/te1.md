---
title: Expansión libre de un gas no ideal
topics: [potenciales, procesos]
---

# pt

A pressão $p$ de um gás se comporta, como função da temperatura $T$ e do volume molar $v$, de acordo com a seguinte equação de estado

$$p=\frac{RT}v-\frac a{v^2},$$

onde $a$ é uma constante positiva e $R$ é a constante universal dos gases.

(a) Utilize a identidade

$$\bigg(\frac{\partial u}{\partial v}\bigg)_T=T\bigg(\frac{\partial p}{\partial T}\bigg)_v-p$$

para determinar a energia molar $u$ como função de $v$.

(b) Admitindo que $c_v=(\partial u/\partial T)_v$ seja constante e igual a $c$, ache $u$ como função de $T$ e $v$.

(c) Numa expansão livre do gás, a temperatura cresce ou decresce? Leve em conta que numa expansão livre $u$ permanece invariante e $v$ cresce.

(d) Demonstre a identidade do item (a).

# es

La presión $p$ de un gas se comporta, en función de la temperatura $T$ y del volumen molar $v$, según la ecuación de estado

$$p=\frac{RT}v-\frac a{v^2},$$

donde $a$ es una constante positiva y $R$ es la constante universal de los gases.

(a) Usa la identidad

$$\bigg(\frac{\partial u}{\partial v}\bigg)_T=T\bigg(\frac{\partial p}{\partial T}\bigg)_v-p$$

para determinar la energía molar $u$ en función de $v$.

(b) Si $c_v=(\partial u/\partial T)_v$ es constante e igual a $c$, halla $u$ en función de $T$ y $v$.

(c) En una expansión libre del gas, ¿la temperatura crece o decrece? Ten en cuenta que en una expansión libre $u$ no cambia y $v$ crece.

(d) Demuestra la identidad del ítem (a).

# pistas

(a) Deriva $p$ respecto de $T$ con $v$ fijo. Al integrar en $v$, la «constante» puede depender de $T$.

(b) Deriva respecto de $T$ el resultado de (a) e iguala a $c$.

(c) Iguala $u(T_1,v_1)$ y $u(T_2,v_2)$ con $v_2>v_1$.

(d) Parte de $du=T\,ds-p\,dv$ y usa una relación de Maxwell.

# resultados

(a) $u=-\dfrac av+f(T)$, con $f$ una función solo de $T$

(b) $u=cT-\dfrac av+u_0$, con $u_0$ constante

(c) Decrece: $T_2-T_1=-\dfrac ac\bigg(\dfrac1{v_1}-\dfrac1{v_2}\bigg)<0$

(d) Tu respuesta debe partir de $du=T\,ds-p\,dv$ y usar la relación de Maxwell $\bigg(\dfrac{\partial s}{\partial v}\bigg)_T=\bigg(\dfrac{\partial p}{\partial T}\bigg)_v$

# solución

(a) **Derivada de la presión.**

$$\bigg(\frac{\partial p}{\partial T}\bigg)_v=\frac Rv$$

**Identidad.** El término $RT/v$ se cancela:

$$\bigg(\frac{\partial u}{\partial v}\bigg)_T=\frac{RT}v-\bigg(\frac{RT}v-\frac a{v^2}\bigg)=\frac a{v^2}$$

**Integral a $T$ fija.** La constante de integración puede depender de $T$:

$$u=-\frac av+f(T)$$

(b) Con el resultado de (a), $c_v=f'(T)$. Si vale $c$:

$$f(T)=cT+u_0$$

$$u(T,v)=cT-\frac av+u_0$$

(c) La energía no cambia al pasar de $v_1$ a $v_2$:

$$cT_1-\frac a{v_1}=cT_2-\frac a{v_2}$$

$$T_2-T_1=-\frac ac\bigg(\frac1{v_1}-\frac1{v_2}\bigg)$$

Como $a>0$, $c>0$ y $v_2>v_1$, la temperatura decrece. Las moléculas se atraen: al alejarse aumenta su energía potencial y disminuye la cinética. En un gas ideal, $a=0$ y la temperatura no cambia.

(d) **Primera ley.** Para un proceso reversible:

$$du=T\,ds-p\,dv$$

Se deriva respecto de $v$ con $T$ fija:

$$\bigg(\frac{\partial u}{\partial v}\bigg)_T=T\bigg(\frac{\partial s}{\partial v}\bigg)_T-p$$

**Relación de Maxwell.** La energía libre $f=u-Ts$ cumple:

$$df=-s\,dT-p\,dv$$

Así, $s=-(\partial f/\partial T)_v$ y $p=-(\partial f/\partial v)_T$. Las derivadas cruzadas de $f$ son iguales:

$$\bigg(\frac{\partial s}{\partial v}\bigg)_T=\bigg(\frac{\partial p}{\partial T}\bigg)_v$$

**Resultado.**

$$\bigg(\frac{\partial u}{\partial v}\bigg)_T=T\bigg(\frac{\partial p}{\partial T}\bigg)_v-p$$
