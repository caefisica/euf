---
title: Luz circular que atraviesa un polarizador
topics: [ondas]
paper: false
---
# pt
Uma onda eletromagnética cujo campo elétrico é $\mathrm{Re}[E_0(\hat x+i\hat y)e^{i(kz-\omega t)}]$ propaga-se no vácuo quando incide normalmente sobre um polarizador ideal muito fino cujo plano se encontra em $z=0$ e cujo eixo de polarização é $\cos\theta\,\hat x+\sen\theta\,\hat y$. Se $I_0$ e $I$ são as respectivas intensidades médias da onda eletromagnética antes e depois de atravessar o polarizador, qual é o valor da razão $I/I_0$?

- [x] $1/2$
- [ ] $1$
- [ ] $1/4$
- [ ] $\cos^2(\theta-\pi/4)$
- [ ] $\cos^2(\theta+\pi/4)$

# es
Una onda electromagnética cuyo campo eléctrico es $\mathrm{Re}[E_0(\hat x+i\hat y)e^{i(kz-\omega t)}]$ se propaga en el vacío e incide normalmente sobre un polarizador ideal muy fino, cuyo plano está en $z=0$ y cuyo eje de polarización es $\cos\theta\,\hat x+\sen\theta\,\hat y$. Si $I_0$ e $I$ son las intensidades medias de la onda antes y después de atravesar el polarizador, respectivamente, ¿cuánto vale la razón $I/I_0$?

# pistas
1. ¿Qué tipo de polarización describe $\hat x+i\hat y$? El factor $i$ es un desfase de $90^\circ$ entre las dos componentes.
2. El polarizador deja pasar solo la componente del campo a lo largo de su eje. Proyéctalo.
3. La intensidad media va con el módulo al cuadrado de la amplitud compleja.

# errores

1. Pasaría todo si la onda ya fuera lineal y paralela al eje. Esta es circular, y el polarizador elimina la componente perpendicular al eje.
2. Es la mitad de lo correcto. Las dos componentes de la onda llevan la misma intensidad, y el polarizador deja pasar una entera.
3. Pasa por alto el factor $i$. Es la ley de Malus para una onda lineal a $45^\circ$, $\hat x+\hat y$.
4. Es la ley de Malus para una onda lineal a $-45^\circ$, $\hat x-\hat y$. Esta es circular, y el resultado no depende de $\theta$.

# solución
La intensidad media de una onda es proporcional al módulo al cuadrado de su amplitud compleja. Hay que hallar la amplitud antes y después del polarizador.

**Antes.** La amplitud es $E_0(\hat x+i\hat y)$. El módulo al cuadrado de un vector complejo es la suma de los módulos al cuadrado de sus componentes:

$$I_0\propto|E_0|^2\left(|1|^2+|i|^2\right)=2|E_0|^2$$

El factor $i$ indica que la componente $y$ está desfasada $90^\circ$ respecto a la $x$. Con amplitudes iguales, la onda tiene polarización circular.

**El polarizador.** Un polarizador ideal deja pasar solo la componente del campo a lo largo de su eje, $\hat n=\cos\theta\,\hat x+\sen\theta\,\hat y$. La amplitud que pasa es la proyección:

$$E_0(\hat x+i\hat y)\cdot\hat n=E_0(\cos\theta+i\sen\theta)$$

Por la fórmula de Euler,

$$E_0(\cos\theta+i\sen\theta)=E_0e^{i\theta}$$

**Después.** El módulo de $e^{i\theta}$ es 1 para cualquier ángulo:

$$I\propto|E_0e^{i\theta}|^2=|E_0|^2$$

**La razón.** La constante de proporcionalidad es la misma, porque la onda sigue en el vacío:

$$\frac{I}{I_0}=\frac{|E_0|^2}{2|E_0|^2}=\frac12$$

**Comprobación.** En la luz circular el campo gira y no prefiere ninguna dirección, así que la razón no puede depender de $\theta$. Girar el polarizador solo cambia la fase de la onda que sale.

**Error común.** Pasar por alto el factor $i$. La onda $\hat x+\hat y$ sería lineal a $45^\circ$, y la ley de Malus daría $\cos^2(\theta-\pi/4)$.
