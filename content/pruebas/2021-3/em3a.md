---
title: Espira que se encoge en un campo constante
topics: [induccion]
paper: true
---
# pt
Uma espira circular de raio $r(t)$ é atravessada perpendicularmente por um campo magnético $\mathbf B$ constante. O raio $r(t)$ da espira diminui com o tempo $t$ na forma $r(t)=r_0e^{-t/t_0}$, onde $r_0$ e $t_0$ são constantes positivas. Qual é a força eletromotriz $\mathcal E$ induzida na espira?

- [x] $\mathcal E=2B\pi\dfrac{r_0^2}{t_0}e^{-2t/t_0}$
- [ ] $\mathcal E=B\pi\dfrac{r_0^2}{t_0}e^{-t/t_0}$
- [ ] $\mathcal E=4B\pi\dfrac{r_0^2}{t_0}e^{-t/t_0}$
- [ ] $\mathcal E=4B\dfrac{r_0^2}{t_0}e^{-t/t_0}$
- [ ] $\mathcal E=4B\dfrac{r_0^2}{t_0}e^{-2t/t_0}$

# es
Un campo magnético $\mathbf B$ constante atraviesa perpendicularmente una espira circular de radio $r(t)$. El radio $r(t)$ de la espira disminuye con el tiempo $t$ en la forma $r(t)=r_0e^{-t/t_0}$, donde $r_0$ y $t_0$ son constantes positivas. ¿Cuál es la fuerza electromotriz $\mathcal E$ inducida en la espira?

# pistas
1. El campo no cambia, pero el área sí. El flujo es $\Phi=B\,\pi r(t)^2$.
2. Eleva el radio al cuadrado antes de derivar y mira qué pasa con el exponente.

# errores

1. Deja el exponente del radio y pierde un $2$. El área va con $r^2$, decae con $e^{-2t/t_0}$, y al derivarla sale el factor $2/t_0$.
2. Deja el exponente del radio. El área va con $r^2$ y decae con $e^{-2t/t_0}$. Además, el factor es $2$, no $4$.
3. Pierde el $\pi$ del área del círculo y deja el exponente del radio. El área decae con $e^{-2t/t_0}$.
4. El exponente es correcto, pero falta el $\pi$ del área del círculo. El factor es $2\pi$, no $4$.

# solución
La espira se encoge, así que el flujo magnético que la atraviesa cambia aunque el campo no cambie. La ley de Faraday da la fuerza electromotriz:

$$\mathcal E=-\frac{\dd\Phi}{\dd t}$$

**El flujo.** El campo es uniforme y perpendicular al plano de la espira. El flujo es campo por área:

$$\Phi(t)=B\,\pi r(t)^2$$

Con $r(t)=r_0e^{-t/t_0}$, al elevar al cuadrado el exponente se duplica:

$$r(t)^2=r_0^2\,e^{-2t/t_0}$$

$$\Phi(t)=B\pi r_0^2\,e^{-2t/t_0}$$

**La derivada.** La exponencial baja el factor $-2/t_0$:

$$\frac{\dd\Phi}{\dd t}=-\frac{2}{t_0}\,B\pi r_0^2\,e^{-2t/t_0}$$

Con el signo menos de la ley de Faraday,

$$\mathcal E=2B\pi\,\frac{r_0^2}{t_0}\,e^{-2t/t_0}$$

El signo positivo dice que la corriente inducida crea un campo en el mismo sentido que $\mathbf B$. Es la ley de Lenz: el flujo disminuye y la espira trata de mantenerlo.

**Comprobación.** La fem acumulada debe ser todo el flujo que se pierde, porque al final la espira se reduce a un punto:

$$\int_0^\infty\mathcal E\,\dd t=\frac{2B\pi r_0^2}{t_0}\cdot\frac{t_0}{2}=B\pi r_0^2=\Phi(0)$$

**Error común.** Dejar el exponente en $-t/t_0$. El radio decae con $e^{-t/t_0}$, pero el área va con $r^2$ y decae con $e^{-2t/t_0}$.
