---
title: El potencial entre dos cáscaras de radios a y 3a
topics: [electrostatica]
paper: true
---
# pt
Considere um capacitor esférico com suas duas cascas esféricas concêntricas possuindo raios $a$ e $b$ ($b>a$). O potencial elétrico é tal que $V(a)=V_0$ e $V(b)=0$. No espaço entre as duas cascas há vácuo. Qual é o potencial elétrico na região entre as duas cascas no caso em que $b=3a$?

- [x] $V(r)=\left(\dfrac{3a}{r}-1\right)\dfrac{V_0}{2}$
- [ ] $V(r)=\left(\dfrac{3a}{r}-1\right)V_0$
- [ ] $V(r)=\left(3-\dfrac ra\right)\dfrac{V_0}{2}$
- [ ] $V(r)=\left(\dfrac{3r}{a}-1\right)V_0$
- [ ] $V(r)=\left(\dfrac{a}{3r}-\dfrac13\right)V_0$

# es
Considera un capacitor esférico con dos cáscaras esféricas concéntricas de radios $a$ y $b$ ($b>a$). El potencial eléctrico es tal que $V(a)=V_0$ y $V(b)=0$. En el espacio entre las dos cáscaras hay vacío. ¿Cuál es el potencial eléctrico en la región entre las dos cáscaras en el caso en que $b=3a$?

# pistas
1. Entre las cáscaras no hay carga y el problema tiene simetría esférica. ¿Cómo depende el potencial de $r$?
2. La forma general es $V(r)=\dfrac{\alpha}{r}+\beta$.
3. Halla $\alpha$ y $\beta$ con los dos valores que da el enunciado.

# errores

1. Se anula en $3a$, pero en $r=a$ da $2V_0$. Falta dividir entre 2 para que $V(a)=V_0$.
2. Une los dos valores con una recta. Cumple las dos condiciones, pero eso vale entre placas planas. Entre esferas el potencial va como $1/r$.
3. Crece con $r$ y da $V(3a)=8V_0$ en lugar de cero. El potencial debe bajar de $V_0$ a cero, y como $1/r$.
4. No cumple las condiciones: da $V(a)=0$ en lugar de $V_0$, y en $3a$ no se anula.

# solución
Entre las cáscaras no hay carga, así que el potencial cumple la ecuación de Laplace, $\nabla^2V=0$. Los dos valores en los bordes fijan las constantes.

**La forma del potencial.** Por la simetría esférica, $V$ depende solo de $r$:

$$\frac1{r^2}\,\frac{\dd}{\dd r}\left(r^2\frac{\dd V}{\dd r}\right)=0$$

Lo que está dentro de la derivada es entonces una constante, que llamamos $-\alpha$:

$$\frac{\dd V}{\dd r}=-\frac{\alpha}{r^2}\quad\Rightarrow\quad V(r)=\frac{\alpha}{r}+\beta$$

**La cáscara externa.** La condición $V(3a)=0$ da

$$\frac{\alpha}{3a}+\beta=0\quad\Rightarrow\quad\beta=-\frac{\alpha}{3a}$$

**La cáscara interna.** Con $V(a)=V_0$:

$$\frac{\alpha}{a}-\frac{\alpha}{3a}=\frac{2\alpha}{3a}=V_0\quad\Rightarrow\quad\alpha=\frac{3aV_0}{2}$$

Entonces $\beta=-\dfrac{V_0}{2}$. Sacamos $V_0/2$ como factor común:

$$V(r)=\frac{3aV_0}{2r}-\frac{V_0}{2}=\left(\frac{3a}{r}-1\right)\frac{V_0}{2}$$

**Comprobación.** En $r=a$ da $(3-1)\frac{V_0}2=V_0$. En $r=3a$ da $(1-1)\frac{V_0}2=0$.

**Error común.** Unir los dos valores con una recta, $\left(3-\frac ra\right)\frac{V_0}2$. También cumple las dos condiciones, pero eso vale entre placas planas. Entre esferas el potencial va como $1/r$.
