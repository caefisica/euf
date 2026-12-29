---
title: Un hilo cargado y la pared curva de un cilindro
topics: [electrostatica]
paper: false
---
# pt
Na figura, representamos um fio longo carregado, cuja densidade linear de carga é $\lambda$. A figura mostra um cilindro de altura $h$ e base com raio $r$, cujo eixo coincide com o fio. O módulo $E$ do campo elétrico e o módulo do fluxo $\Phi_E$ de campo elétrico através das paredes curvas do cilindro, são, respectivamente:

![Um fio horizontal com densidade de carga lambda passa pelo eixo de um cilindro de altura h e raio r.](em5a-cilindro.svg)

- [x] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=0$
- [ ] $E=0$ e $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ e $\Phi_E=\dfrac{\pi r^2\lambda}{\epsilon_0}$
- [ ] $E=0$ e $\Phi_E=0$, pois a carga total no fio é nula.

# es
En la figura representamos un hilo largo cargado, cuya densidad lineal de carga es $\lambda$. La figura muestra un cilindro de altura $h$ y base de radio $r$, cuyo eje coincide con el hilo. El módulo $E$ del campo eléctrico y el módulo del flujo $\Phi_E$ de campo eléctrico a través de las paredes curvas del cilindro son, respectivamente:

![Un hilo horizontal con densidad de carga lambda pasa por el eje de un cilindro de altura h y radio r.](em5a-cilindro.svg)

- [x] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=0$
- [ ] $E=0$ y $\Phi_E=\dfrac{\lambda h}{\epsilon_0}$
- [ ] $E=\dfrac{\lambda}{2\pi\epsilon_0r}$ y $\Phi_E=\dfrac{\pi r^2\lambda}{\epsilon_0}$
- [ ] $E=0$ y $\Phi_E=0$, pues la carga total en el hilo es nula.

# pistas
1. El hilo es muy largo. Por simetría, ¿en qué dirección apunta el campo?
2. ¿Qué partes del cilindro atraviesa el campo, y cuáles solo roza?
3. La ley de Gauss da el flujo total a partir de la carga encerrada. ¿Cuánta carga hay en una longitud $h$ de hilo?

# errores

1. Un flujo nulo corresponde a las bases, donde el campo es paralelo a la superficie. La pared curva lo recibe de frente.
2. Se contradice: si el campo fuera cero, el flujo también lo sería. El flujo es correcto, y de él sale $E=\frac{\lambda}{2\pi\epsilon_0r}$.
3. Multiplica por el área de la base, $\pi r^2$. El campo no atraviesa las bases, y las unidades no son de flujo.
4. El hilo tiene carga $\lambda$ por unidad de longitud. Dentro del cilindro hay una carga $\lambda h$, así que ni el campo ni el flujo son cero.

# solución
El hilo largo se ve igual desde cualquier ángulo y a cualquier altura. Ninguno de los dos sentidos a lo largo del hilo es distinto del otro, así que el campo no puede apuntar en esa dirección. Es **radial**, perpendicular al hilo, y su módulo depende solo de $r$.

**Bases.** El campo es paralelo a ellas y no las atraviesa. Todo el flujo sale por la pared curva.

**Flujo.** Por la ley de Gauss, el flujo total es la carga encerrada entre $\epsilon_0$. El cilindro encierra una longitud $h$ de hilo, con carga $\lambda h$:

$$\Phi_E=\frac{\lambda h}{\epsilon_0}$$

**Campo.** Sobre la pared curva $E$ es constante y perpendicular a ella. Su área es $2\pi rh$:

$$E\cdot2\pi rh=\frac{\lambda h}{\epsilon_0}\quad\Rightarrow\quad E=\frac{\lambda}{2\pi\epsilon_0r}$$

**Comprobación.** El flujo no depende de $r$: un cilindro más ancho encierra la misma carga. El campo baja como $1/r$ y el área crece como $r$.

**Error común.** Multiplicar por el área de la base, $\pi r^2$. El campo no atraviesa las bases.
