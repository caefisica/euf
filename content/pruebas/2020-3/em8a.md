---
title: Velocidad de una espira que cae en un campo
topics: [induccion]
paper: false
---
# en
The figure below illustrates a rectangular loop of dimensions $d$ and $L$, of electric resistance $R$, and mass $m$ initially located just above a region in which there is a constant magnetic field perpendicular to the plane of the loop. The loop is then released from rest.

![A rectangular loop of width d and height L, with gravity pointing down. Just below it begins a region with magnetic field B pointing into the page.](em8a-espira.svg)

Choose the alternative which best represents the speed of the loop as a function of time, while it is **not totally immersed** in the magnetic field.

![Five graphs of v against t, all starting near zero. Graph I rises ever more slowly towards a constant value. Graph II rises, reaches a maximum and falls to zero. Graph III rises with several oscillations and ends near a constant value. Graph IV rises, dips once and rises again to a constant value. Graph V rises to a sharp peak, falls below zero and settles at zero.](em8a-curvas.svg)

- [x] I
- [ ] II
- [ ] III
- [ ] IV
- [ ] V

# es
La figura muestra una espira rectangular de lados $d$ y $L$, resistencia eléctrica $R$ y masa $m$. Al inicio está justo encima de una región con un campo magnético constante, perpendicular al plano de la espira. La espira se suelta desde el reposo.

![Una espira rectangular de ancho d y altura L, con la gravedad hacia abajo. Justo debajo empieza una región con campo magnético B que entra en la página.](em8a-espira.svg)

Elige la alternativa que mejor representa la rapidez de la espira en función del tiempo, mientras **no está totalmente dentro** del campo magnético.

![Cinco gráficos de v contra t, que empiezan cerca de cero. El gráfico I sube cada vez más despacio hacia un valor constante. El gráfico II sube, llega a un máximo y baja a cero. El gráfico III sube con varias oscilaciones y termina cerca de un valor constante. El gráfico IV sube, baja una vez y vuelve a subir a un valor constante. El gráfico V sube a un pico, baja de cero y termina en cero.](em8a-curvas.svg)

# pistas
1. Al entrar, el flujo crece y aparece una corriente. ¿Hacia dónde apunta la fuerza sobre el lado de abajo?
2. La fuerza magnética es proporcional a $v$, como un rozamiento viscoso.
3. ¿Qué pasa cuando esa fuerza iguala al peso?

# errores
1. Dice que la espira termina deteniéndose. Si $v=0$ no hay fuerza magnética, y el peso la aceleraría de nuevo.
2. Oscila. La fuerza magnética solo se opone a la velocidad, como un rozamiento; no hay nada parecido a un resorte.
3. Tiene un tramo en que la espira frena. Partiendo del reposo, la fuerza magnética crece hasta igualar al peso y nunca lo supera.
4. La rapidez baja de cero y termina en cero. La espira no puede quedarse quieta en el aire, porque quieta no hay corriente que la sostenga.

# solución
Escribimos la segunda ley de Newton con el peso y la fuerza magnética sobre el lado de abajo, el único lado horizontal dentro del campo.

**Corriente.** Mientras la espira entra con velocidad $v$, el lado de ancho $d$ barre un área $d\,v$ por segundo:

$$\mathcal E=Bdv\quad\Rightarrow\quad I=\frac{Bdv}{R}$$

**Fuerza magnética.** Actúa sobre el lado de abajo y, por la ley de Lenz, apunta hacia arriba:

$$F=IdB=\frac{B^2d^2}{R}\,v$$

Las fuerzas sobre los lados verticales se cancelan entre sí.

**Ecuación de movimiento.**

$$m\frac{\dd v}{\dd t}=mg-\frac{B^2d^2}{R}\,v$$

Es la misma ecuación de un cuerpo que cae con rozamiento viscoso. Con $v(0)=0$, la solución es

$$v(t)=v_\infty\left(1-e^{-t/\tau}\right),\quad v_\infty=\frac{mgR}{B^2d^2},\quad\tau=\frac{mR}{B^2d^2}$$

**Gráfico.** La rapidez empieza en cero con pendiente $g$, crece cada vez más despacio y se acerca a $v_\infty$ sin pasarla. Es el **gráfico I**.

**Comprobación.** Al reemplazar $v_\infty$ en la ecuación, el lado derecho se anula: la fuerza magnética iguala al peso y la aceleración es cero.
