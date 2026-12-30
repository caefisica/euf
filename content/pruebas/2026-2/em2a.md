---
title: Fuerza magnética en tres hilos en triángulo, con I, I y 2I
topics: [magnetostatica]
paper: true
---
# pt
Três fios retilíneos, infinitamente longos e paralelos entre si, são perpendiculares ao plano $xy$. Os pontos em que os fios atravessam esse plano coincidem com os vértices A, B e C de um triângulo equilátero de lado $d$. Os fios A e B conduzem correntes de módulo $I$, enquanto o fio C conduz uma corrente de módulo $2I$. As três correntes têm o mesmo sentido. Qual é o módulo da força magnética por unidade de comprimento sobre o fio A, devido aos fios B e C?

- [x] $\dfrac FL=\dfrac{\sqrt7}{2}\,\dfrac{\mu_0I^2}{\pi d}$
- [ ] $\dfrac FL=\dfrac12\,\dfrac{\mu_0I^2}{\pi d}$
- [ ] $\dfrac FL=\dfrac{\sqrt3}{2}\,\dfrac{\mu_0I^2}{\pi d}$
- [ ] $\dfrac FL=\dfrac32\,\dfrac{\mu_0I^2}{\pi d}$
- [ ] $\dfrac FL=\dfrac{\mu_0I^2}{\pi d}$

# es
Tres hilos rectos, infinitamente largos y paralelos entre sí, son perpendiculares al plano $xy$. Los puntos en que los hilos atraviesan ese plano coinciden con los vértices A, B y C de un triángulo equilátero de lado $d$. Los hilos A y B llevan corrientes de módulo $I$, mientras que el hilo C lleva una corriente de módulo $2I$. Las tres corrientes tienen el mismo sentido. ¿Cuál es el módulo de la fuerza magnética por unidad de longitud sobre el hilo A, debida a los hilos B y C?

# pistas
1. Dos hilos paralelos con corrientes $I_1$ e $I_2$ se ejercen una fuerza por unidad de longitud $\mu_0I_1I_2/(2\pi d)$.
2. Con corrientes del mismo sentido, los hilos se atraen. ¿Hacia dónde apunta cada fuerza sobre A?
3. Las dos fuerzas forman $60^\circ$, el ángulo del triángulo. Súmalas como vectores.

# errores
1. Es solo la fuerza del hilo B. Falta sumar la del hilo C, que es el doble.
2. Toma $120^\circ$ entre las dos fuerzas. Las corrientes van en el mismo sentido, así que las dos fuerzas atraen a A hacia dentro del triángulo y forman $60^\circ$.
3. Suma los módulos como si las dos fuerzas apuntaran al mismo lado. Forman $60^\circ$, así que el resultado tiene que ser menor.
4. Es solo la fuerza del hilo C. Falta sumar la del hilo B.

# solución
Las corrientes tienen el mismo sentido, así que B y C atraen al hilo A. Calculamos cada fuerza y las sumamos como vectores.

**Fuerza de cada hilo.** El campo de un hilo con corriente $I'$ a distancia $d$ es $B=\mu_0I'/(2\pi d)$, y es perpendicular al hilo A. La fuerza por unidad de longitud es $IB$:

$$f_B=\frac{\mu_0I^2}{2\pi d},\qquad f_C=\frac{\mu_0I\,(2I)}{2\pi d}=2f_B$$

**Ángulo entre ellas.** $f_B$ apunta de A hacia B, y $f_C$, de A hacia C. Entre esos dos lados del triángulo equilátero hay $60^\circ$.

**Suma.** Por la ley de los cosenos para la suma de dos vectores:

$$f^2=f_B^2+f_C^2+2f_Bf_C\cos60^\circ$$

Con $f_C=2f_B$ y $\cos60^\circ=\frac12$:

$$f^2=f_B^2+4f_B^2+2f_B^2=7f_B^2$$

Entonces

$$\frac FL=\sqrt7\,f_B=\frac{\sqrt7}{2}\,\frac{\mu_0I^2}{\pi d}$$

**Comprobación.** $\sqrt7\approx2{,}65$ está entre $2f_B-f_B=f_B$ y $2f_B+f_B=3f_B$, y cerca del máximo, porque las dos fuerzas apuntan casi al mismo lado.
