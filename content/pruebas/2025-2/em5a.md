---
title: Un hilo cargado y las bases de un cilindro
topics: [electrostatica]
paper: false
---
# pt
Na figura, representamos um fio longo carregado, cuja densidade linear de carga é $\lambda$. A figura mostra um cilindro de altura $h$ e base com raio $r$, cujo eixo coincide com o fio. O módulo $E$ do campo elétrico a uma distância $r$ do fio e o módulo do fluxo $\Phi_E$ de campo elétrico através das bases do cilindro, são, respectivamente:

![Um fio horizontal com densidade de carga lambda passa pelo eixo de um cilindro de altura h e raio r.](em5a-cilindro.svg)

- [x] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=0$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=0$ e $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=\dfrac{\pi r^2\lambda}{\epsilon_0}$
- [ ] $E=0$ e $\Phi_E=0$, pois a carga total no fio é nula.

# es
En la figura representamos un hilo largo cargado, cuya densidad lineal de carga es $\lambda$. La figura muestra un cilindro de altura $h$ y base de radio $r$, cuyo eje coincide con el hilo. El módulo $E$ del campo eléctrico a una distancia $r$ del hilo y el módulo del flujo $\Phi_E$ de campo eléctrico a través de las bases del cilindro son, respectivamente:

![Un hilo horizontal con densidad de carga lambda pasa por el eje de un cilindro de altura h y radio r.](em5a-cilindro.svg)

- [x] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=0$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=0$ y $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=\dfrac{\pi r^2\lambda}{\epsilon_0}$
- [ ] $E=0$ y $\Phi_E=0$, pues la carga total en el hilo es nula.

# pistas
1. El hilo es muy largo. Por simetría, ¿en qué dirección apunta el campo?
2. Compara esa dirección con la normal de cada base y con la normal de la pared curva.
3. Aplica la ley de Gauss al cilindro entero. La carga encerrada es $\lambda h$.

# errores

1. $\lambda h/\epsilon_0$ es el flujo total del cilindro, y pasa entero por la pared curva. En las bases el campo es paralelo a la superficie.
2. El hilo está cargado, así que el campo a su alrededor no es cero. Además, $\lambda h/\epsilon_0$ es el flujo por la pared curva, no por las bases.
3. Multiplica por el área de la base, $\pi r^2$, pero el campo es paralelo a las bases y no las atraviesa. Además, las unidades no son de flujo.
4. El flujo es correcto, pero la razón no. El hilo tiene carga $\lambda$ por unidad de longitud y crea un campo radial.

# solución
El hilo largo se ve igual desde cualquier ángulo y a cualquier altura. Ninguno de los dos sentidos a lo largo del hilo es distinto del otro, así que el campo no puede apuntar en esa dirección. Es **radial**, perpendicular al hilo, y su módulo depende solo de $r$.

**Bases.** Su normal es paralela al hilo, perpendicular a $\mathbf E$. Entonces $\mathbf E\cdot\dd\mathbf A=0$ y

$$\Phi_E=0$$

**Campo.** Todo el flujo sale por la pared curva, de área $2\pi rh$. Ahí $\mathbf E$ es perpendicular a la pared y tiene el mismo módulo en todos los puntos. El cilindro encierra una longitud $h$ de hilo, con carga $\lambda h$. La ley de Gauss da

$$E\cdot2\pi rh=\frac{\lambda h}{\epsilon_0}\quad\Rightarrow\quad E=\frac{\lambda}{2\pi\epsilon_0r}$$

**Comprobación.** La altura $h$ se cancela en $E$. Tiene que ser así, porque el cilindro es imaginario y el campo no puede depender de él.

**Error común.** Dar $\lambda h/\epsilon_0$ como flujo de las bases. Ese es el flujo total del cilindro, y pasa entero por la pared curva.
