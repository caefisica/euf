---
title: Primera degeneración de dos osciladores con ω2 = 2ω1
topics: [oscilador]
paper: true
---
# pt
Considere dois osciladores harmônicos quânticos independentes em uma dimensão, com frequências $\omega_1$ e $\omega_2$. O espectro de energia do sistema é dado por

$$E_{n_1,n_2}=\hbar\omega_1\left(n_1+\frac12\right)+\hbar\omega_2\left(n_2+\frac12\right),$$

em que $n_1,n_2=0,1,2,\ldots$. Suponha que $\omega_2=2\omega_1$. Qual é o menor valor de energia para o qual existem dois estados distintos $(n_1,n_2)$ com a mesma energia? Identifique esses estados.

- [x] $E=\dfrac72\hbar\omega_1$, correspondente aos estados $(n_1,n_2)=(2,0)$ e $(0,1)$
- [ ] $E=\dfrac52\hbar\omega_1$, correspondente aos estados $(n_1,n_2)=(1,0)$ e $(0,1)$
- [ ] $E=\dfrac92\hbar\omega_1$, correspondente aos estados $(n_1,n_2)=(3,0)$ e $(1,1)$
- [ ] $E=\dfrac32\hbar\omega_1$, correspondente aos estados $(n_1,n_2)=(0,0)$ e $(1,0)$
- [ ] O espectro não apresenta degenerescência para $\omega_2=2\omega_1$

# es
Considera dos osciladores armónicos cuánticos independientes en una dimensión, con frecuencias $\omega_1$ y $\omega_2$. El espectro de energía del sistema es

$$E_{n_1,n_2}=\hbar\omega_1\left(n_1+\frac12\right)+\hbar\omega_2\left(n_2+\frac12\right),$$

con $n_1,n_2=0,1,2,\ldots$. Supón que $\omega_2=2\omega_1$. ¿Cuál es el menor valor de energía para el que existen dos estados distintos $(n_1,n_2)$ con la misma energía? Identifica esos estados.

- [x] $E=\dfrac72\hbar\omega_1$, que corresponde a los estados $(n_1,n_2)=(2,0)$ y $(0,1)$
- [ ] $E=\dfrac52\hbar\omega_1$, que corresponde a los estados $(n_1,n_2)=(1,0)$ y $(0,1)$
- [ ] $E=\dfrac92\hbar\omega_1$, que corresponde a los estados $(n_1,n_2)=(3,0)$ y $(1,1)$
- [ ] $E=\dfrac32\hbar\omega_1$, que corresponde a los estados $(n_1,n_2)=(0,0)$ y $(1,0)$
- [ ] El espectro no tiene degeneración para $\omega_2=2\omega_1$

# pistas
1. Reemplaza $\omega_2=2\omega_1$ y escribe la energía en unidades de $\hbar\omega_1$.
2. La energía solo depende de $n_1+2n_2$. ¿Cuándo dan lo mismo dos pares distintos?
3. Prueba $n_1+2n_2=0,1,2,\ldots$ y cuenta los pares de cada valor.

# errores
1. Con $\omega_2=2\omega_1$, los estados $(1,0)$ y $(0,1)$ tienen energías distintas, $\frac52$ y $\frac72$. Serían iguales si las frecuencias fueran iguales.
2. Esos dos estados tienen la misma energía, pero hay otra pareja con una energía menor.
3. $(0,0)$ es el único estado con $\frac32\hbar\omega_1$. El estado $(1,0)$ tiene $\hbar\omega_1$ más.
4. Un cuanto del segundo oscilador vale lo mismo que dos del primero, así que sí hay estados con la misma energía.

# solución
Escribimos la energía con $\omega_2=2\omega_1$ y buscamos el primer valor que se repite.

**Energía.**

$$E=\hbar\omega_1\left(n_1+\frac12\right)+2\hbar\omega_1\left(n_2+\frac12\right)=\hbar\omega_1\left(n_1+2n_2+\frac32\right)$$

Solo depende de $N=n_1+2n_2$.

**Pares para cada $N$.**

- $N=0$: $(0,0)$.
- $N=1$: $(1,0)$.
- $N=2$: $(2,0)$ y $(0,1)$.

El primer valor con dos estados es $N=2$.

**Energía de ese nivel.**

$$E=\hbar\omega_1\left(2+\frac32\right)=\frac72\hbar\omega_1$$

con los estados $(2,0)$ y $(0,1)$.

**Comprobación.** Pasar de $(2,0)$ a $(0,1)$ quita dos cuantos $\hbar\omega_1$ y agrega uno de $\hbar\omega_2=2\hbar\omega_1$: la energía no cambia.
