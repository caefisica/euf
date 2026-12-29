---
title: El potencial entre dos cáscaras de radios a y 2a
topics: [electrostatica]
paper: true
---
# pt
Considere um capacitor esférico com suas duas cascas esféricas concêntricas possuindo raios $a$ e $b$ ($b>a$). O potencial elétrico é tal que $V(a)=V_0$ e $V(b)=0$. No espaço entre as duas cascas há vácuo. Qual é o potencial elétrico na região entre as duas cascas no caso em que $b=2a$?

- [x] $V(r)=\left(\dfrac{2a}{r}-1\right)V_0$
- [ ] $V(r)=2\left(\dfrac ar-1\right)V_0$
- [ ] $V(r)=\left(2-\dfrac ra\right)V_0$
- [ ] $V(r)=\left(\dfrac{2r}{a}-1\right)V_0$
- [ ] $V(r)=\left(\dfrac{a}{2r}-\dfrac12\right)V_0$

# es
Considera un capacitor esférico con dos cáscaras esféricas concéntricas de radios $a$ y $b$ ($b>a$). El potencial eléctrico es tal que $V(a)=V_0$ y $V(b)=0$. En el espacio entre las dos cáscaras hay vacío. ¿Cuál es el potencial eléctrico en la región entre las dos cáscaras en el caso en que $b=2a$?

# pistas
1. Entre las cáscaras no hay carga y el problema tiene simetría esférica. ¿Cómo depende el potencial de $r$?
2. La forma general es $V(r)=\dfrac{\alpha}{r}+\beta$.
3. Halla $\alpha$ y $\beta$ con los dos valores que da el enunciado.

# errores

1. No cumple las condiciones: da $V(a)=0$ y $V(2a)=-V_0$. Pone el cero en la cáscara interna.
2. Une los dos valores con una recta. Cumple las dos condiciones, pero eso vale entre placas planas. Entre esferas el potencial va como $1/r$.
3. Crece con $r$ y da $V(2a)=3V_0$ en lugar de cero. El potencial debe bajar de $V_0$ a cero, y como $1/r$.
4. Pone $\frac{a}{2r}$ donde va $\frac{2a}{r}$ y no cumple las condiciones: da $V(a)=0$ en lugar de $V_0$.

# solución
Entre las cáscaras no hay carga, así que el potencial cumple la ecuación de Laplace, $\nabla^2V=0$. Los dos valores en los bordes fijan las constantes.

**La forma del potencial.** Por la simetría esférica, $V$ depende solo de $r$:

$$\frac1{r^2}\,\frac{\dd}{\dd r}\left(r^2\frac{\dd V}{\dd r}\right)=0$$

Lo que está dentro de la derivada es entonces una constante, que llamamos $-\alpha$:

$$\frac{\dd V}{\dd r}=-\frac{\alpha}{r^2}\quad\Rightarrow\quad V(r)=\frac{\alpha}{r}+\beta$$

**La cáscara externa.** La condición $V(2a)=0$ da

$$\frac{\alpha}{2a}+\beta=0\quad\Rightarrow\quad\beta=-\frac{\alpha}{2a}$$

**La cáscara interna.** Con $V(a)=V_0$:

$$\frac{\alpha}{a}-\frac{\alpha}{2a}=\frac{\alpha}{2a}=V_0\quad\Rightarrow\quad\alpha=2aV_0$$

Entonces $\beta=-V_0$, y el potencial es

$$V(r)=\left(\frac{2a}{r}-1\right)V_0$$

**Comprobación.** En $r=a$ da $(2-1)V_0=V_0$. En $r=2a$ da $(1-1)V_0=0$.

**Error común.** Unir los dos valores con una recta, $\left(2-\frac ra\right)V_0$. También cumple las dos condiciones, pero eso vale entre placas planas. Entre esferas el potencial va como $1/r$.
