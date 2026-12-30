---
title: Cuantización de Bohr con una fuerza de módulo constante
topics: [atomos]
paper: true
---
# pt
Uma partícula de massa $m$ move-se em um plano sob a ação de uma força central atrativa de módulo constante $F=k$, de modo que sua energia potencial é

$$V(r)=kr,$$

onde $r$ é a distância à origem e $k$ é uma constante positiva. Aplicando as regras de quantização do modelo de Bohr a órbitas circulares, isto é, impondo que o momento angular seja

$$L=n\hbar,\qquad n=1,2,3,\ldots,$$

a velocidade da partícula nas órbitas circulares permitidas é

- [x] $v_n=\left(\dfrac{n\hbar k}{m^2}\right)^{1/3}$
- [ ] $v_n=\left(\dfrac{\hbar k}{nm^2}\right)^{1/3}$
- [ ] $v_n=\left(\dfrac{n^2\hbar k}{m^2}\right)^{1/3}$
- [ ] $v_n=n\left(\dfrac{\hbar k}{m^2}\right)^{1/3}$
- [ ] $v_n=\left(\dfrac{n\hbar k}{2m^2}\right)^{1/3}$

# es
Una partícula de masa $m$ se mueve en un plano bajo la acción de una fuerza central atractiva de módulo constante $F=k$, de modo que su energía potencial es

$$V(r)=kr,$$

donde $r$ es la distancia al origen y $k$ es una constante positiva. Si se aplican las reglas de cuantización del modelo de Bohr a órbitas circulares, es decir, si se impone que el momento angular sea

$$L=n\hbar,\qquad n=1,2,3,\ldots,$$

la velocidad de la partícula en las órbitas circulares permitidas es

# pistas
1. En una órbita circular, la fuerza central da la aceleración centrípeta.
2. Tienes dos ecuaciones, la de la fuerza y $mvr=n\hbar$, y dos incógnitas, $v$ y $r$.
3. Elimina $r$ para quedarte con $v$.

# errores
1. Pone $n$ en el denominador, como en el átomo de hidrógeno, donde $v\propto1/n$. Con fuerza constante, la velocidad crece con $n$.
2. Eleva $n$ al cuadrado. La condición de Bohr aporta un solo factor $n$, siempre junto a $\hbar$.
3. Deja $n$ fuera de la raíz cúbica. $n$ aparece multiplicando a $\hbar$, así que los dos llevan el mismo exponente.
4. El factor 2 no sale de la segunda ley de Newton, $mv^2/r=k$. Aparece si se usa $\frac12mv^2$ en su lugar.

# solución
En una órbita circular, la fuerza central da la aceleración centrípeta. La condición de Bohr da la segunda ecuación.

**Fuerza.** Su módulo es $k$ a cualquier distancia:

$$\frac{mv^2}{r}=k$$

**Cuantización.** En una órbita circular $L=mvr$:

$$mvr=n\hbar\quad\Rightarrow\quad r=\frac{n\hbar}{mv}$$

**Velocidad.** Escribimos la primera ecuación como $mv^2=kr$ y reemplazamos $r$:

$$mv^2=\frac{kn\hbar}{mv}$$

Multiplicamos por $v/m$:

$$v^3=\frac{n\hbar k}{m^2}\quad\Rightarrow\quad v_n=\left(\frac{n\hbar k}{m^2}\right)^{1/3}$$

**Comprobación.** Las unidades de $\hbar k/m^2$ son $(\un{kg\,m^2/s})(\un{kg\,m/s^2})/\un{kg^2}=\un{m^3/s^3}$, un cubo de velocidad.
