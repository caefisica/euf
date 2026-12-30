---
title: Pozo con barrera
topics: [gravitacion, oscilaciones]
---

# pt

Uma partícula de massa $m$ está submetida a uma força central conservativa cuja energia potencial é dada por $U(r)=k\,(r^2-a^2)\,e^{-br^2}$, em que $r$ é a coordenada radial esférica, e $k$, $a$ e $b$ são constantes reais e positivas.

(a) Determine as unidades das constante $k$, $a$ e $b$ no SI (Sistema Internacional de Unidades).

(b) Esboce um gráfico da função $U(r)$, determinando seus pontos de máximo e mínimo em função dos parâmetros dados.

(c) Determine as faixas de energia $E$ da partícula para as quais (i) a partícula está em órbitas ligadas e (ii) não ligadas. (iii) Determine as condições, se existem, para a existência de órbitas com raio constante.

(d) Determine a força que age sobre a partícula, diga quais as situações de equilíbrio, se existirem, e, em caso afirmativo determine a frequência de oscilação da partícula para movimentos radiais próximos do(s) ponto(s) de equilíbrio estável.

# es

Una partícula de masa $m$ está sometida a una fuerza central conservativa cuya energía potencial es $U(r)=k\,(r^2-a^2)\,e^{-br^2}$, donde $r$ es la coordenada radial esférica, y $k$, $a$ y $b$ son constantes reales y positivas.

(a) Determina las unidades de las constantes $k$, $a$ y $b$ en el SI (Sistema Internacional de Unidades).

(b) Esboza la gráfica de la función $U(r)$ y determina sus puntos de máximo y mínimo en función de los parámetros dados.

(c) Determina los intervalos de energía $E$ de la partícula para los que (i) la partícula está en órbitas ligadas y (ii) no ligadas. (iii) Determina las condiciones, si existen, para que haya órbitas de radio constante.

(d) Determina la fuerza que actúa sobre la partícula, di cuáles son las situaciones de equilibrio, si existen, y, en caso afirmativo, determina la frecuencia de oscilación de la partícula para movimientos radiales cerca de los puntos de equilibrio estable.

# pistas

(a) El exponente no tiene unidades, y $r^2-a^2$ exige que $a$ se mida como $r$.

(b) Calcula $U'(r)$ y sus ceros. Fíjate también en $U(0)$, en $U(a)$ y en el límite $r\to\infty$.

(c) Compara $E$ con el valor de $U$ en el infinito y con la altura de la barrera. En una órbita circular la fuerza debe apuntar al centro: ¿en qué radios lo hace?

(d) $F=-U'(r)$. Cerca del equilibrio estable, desarrolla $U$ hasta $r^2$.

# resultados

(a) $a$ en m, $b$ en m$^{-2}$, $k$ en J/m$^2=$ kg/s$^2$

(b) Mínimo en $r=0$, con $U=-ka^2$. Máximo en $r_m=\sqrt{a^2+1/b}$, con $U_m=\dfrac kb\,e^{-(1+a^2b)}$. La curva cruza el cero en $r=a$ y tiende a cero por arriba.

(c) Para movimiento radial:

- ligada si $-ka^2\leq E\leq0$, y también si $0<E<U_m$ y la partícula está en $r<r_m$
- no ligada si $E>U_m$, o si $0<E<U_m$ y está en $r>r_m$
- hay órbitas circulares solo con $r<r_m$ y $L^2=mr^3U'(r)$

(d) $F=-2kr\,\big[1+b(a^2-r^2)\big]e^{-br^2}$. Equilibrio estable en $r=0$, con $\omega=\sqrt{\dfrac{2k(1+a^2b)}m}$, e inestable en $r=r_m$.

# solución

(a) El exponente $br^2$ no tiene unidades: $b$ se mide en m$^{-2}$. Para restar $a^2$ de $r^2$, $a$ se mide en m. Entonces $k$ es una energía dividida entre una longitud al cuadrado:

$$[k]=\frac{\text J}{\text m^2}=\frac{\text N}{\text m}=\frac{\text{kg}}{\text s^2}$$

(b) **Derivada.**

$$U'(r)=2kr\,e^{-br^2}\big[1-b(r^2-a^2)\big]$$

Se anula en $r=0$ y donde el corchete es cero:

$$r_m=\sqrt{a^2+\frac1b}$$

**Valores.** Entre $0$ y $r_m$ el corchete es positivo y $U$ crece; después decrece. En $r=0$ hay un mínimo y en $r_m$ un máximo:

$$U(0)=-ka^2$$

$$U_m=U(r_m)=\frac kb\,e^{-(1+a^2b)}$$

La curva pasa por cero en $r=a$ y tiende a cero por arriba cuando $r\to\infty$.

![Gráfica de U(r): sale de −ka² en r = 0, cruza el cero en r = a, llega a su máximo U_m en r_m y baja hacia cero](mc1-potencial.svg)

(c) **Movimiento radial, $L=0$.** La partícula solo puede estar donde $U(r)\leq E$.

**(i) Ligada:**

- Si $-ka^2\leq E\leq0$, no puede pasar de $r=a$, porque más allá $U>0$.
- Si $0<E<U_m$ y está dentro, en $r<r_m$, la barrera la retiene.

**(ii) No ligada:**

- Si $0<E<U_m$ y está fuera, en $r>r_m$, rebota en la barrera y se aleja.
- Si $E>U_m$, pasa sobre la barrera y escapa.

Con $L\neq0$ el razonamiento es el mismo con $U_{ef}=U+L^2/2mr^2$ en lugar de $U$.

**(iii) Radio constante.** En una órbita circular la fuerza hacia el centro, $U'(r)$, es la centrípeta:

$$\frac{L^2}{mr^3}=U'(r)$$

$$L^2=2mkr^4e^{-br^2}\big[1-b(r^2-a^2)\big]$$

El lado izquierdo es positivo, así que solo hay órbitas circulares con $0<r<r_m$. En ese intervalo el lado derecho sale de cero, llega a un máximo y vuelve a cero. Entonces $L$ no puede superar un valor $L_{\max}$. Para cada $L$ menor hay dos radios: el interior es estable y el exterior inestable.

(d) **Fuerza.** Es radial:

$$F(r)=-U'(r)=-2kr\,\big[1+b(a^2-r^2)\big]e^{-br^2}$$

Atrae hacia el centro si $r<r_m$ y repele si $r>r_m$.

**Equilibrio.** La fuerza es cero en dos casos:

- $r=0$, mínimo de $U$: equilibrio estable
- $r=r_m$, máximo de $U$: equilibrio inestable, en cualquier punto de esa esfera

**Oscilación.** Cerca de $r=0$ se desprecian los términos con $r^3$:

$$F\approx-2k(1+a^2b)\,r$$

Es una fuerza de resorte:

$$\omega=\sqrt{\frac{2k(1+a^2b)}m}$$
