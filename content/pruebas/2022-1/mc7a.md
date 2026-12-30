---
title: Una cuenta en una hélice, con el eje x vertical
topics: [lagrange]
paper: true
---
# pt
Uma conta de massa $m$ desliza ao longo de uma linha helicoidal sob a ação do campo gravitacional terrestre, como mostra a figura abaixo:

![Hélice com eixo ao longo de z, horizontal para a direita. O eixo x aponta para cima e g para baixo. Uma conta sobe pela primeira volta.](mc7a-helice.svg)

Sua trajetória é descrita parametricamente por

$$\vec r(\phi)=R\cos\phi\,\vec e_x+R\sen\phi\,\vec e_y+a\phi\,\vec e_z,$$

com $-\infty<\phi<\infty$. Aqui $a$ e $R$ são constantes. Desta forma podemos dizer que a lagrangeana do sistema é:

- [x] $\mathcal L(\phi,\dot\phi)=\frac12m(R^2+a^2)\dot\phi^2$ ${}-mgR\cos\phi$
- [ ] $\mathcal L(\phi,\dot\phi)=\frac12m(2R^2+a^2)\dot\phi^2$ ${}-mgR\sen\phi$
- [ ] $\mathcal L(\phi,\dot\phi)=\frac12ma^2\dot\phi^2$ ${}-mgR\sen\phi$
- [ ] $\mathcal L(\phi,\dot\phi)=\frac12m(2R^2+a^2)\dot\phi^2$ ${}-mgR\cos\phi$
- [ ] $\mathcal L(\phi,\dot\phi)=\frac12m(R^2+2a^2)\dot\phi^2$ ${}-mgR\cos\phi$

# es
Una cuenta de masa $m$ se desliza a lo largo de un alambre en forma de hélice bajo la acción del campo gravitatorio terrestre, como muestra la figura:

![Hélice con eje a lo largo de z, horizontal hacia la derecha. El eje x apunta hacia arriba y g hacia abajo. Una cuenta sube por la primera vuelta.](mc7a-helice.svg)

Su trayectoria se describe en forma paramétrica por

$$\vec r(\phi)=R\cos\phi\,\vec e_x+R\sen\phi\,\vec e_y+a\phi\,\vec e_z,$$

con $-\infty<\phi<\infty$. Aquí $a$ y $R$ son constantes. Entonces, el lagrangiano del sistema es:

# pistas
1. El único grado de libertad es $\phi$. Escribe $x$, $y$ y $z$ con $\phi$ y deriva respecto del tiempo.
2. Al sumar $\dot x^2+\dot y^2$ aparece $\sen^2\phi+\cos^2\phi$.
3. La energía potencial es $mg$ por la altura. Mira en la figura qué eje apunta hacia arriba, en sentido contrario a $\vec g$.

# errores

1. Cuenta $R^2$ dos veces: el seno y el coseno al cuadrado suman 1. Además, toma $y$ como altura, y en la figura el eje vertical es $x$.
2. Solo cuenta el avance a lo largo de $z$ y olvida el giro, que aporta $R^2\dot\phi^2$. Además, toma $y$ como altura en lugar de $x$.
3. El potencial es correcto, pero cuenta $R^2$ dos veces. $R^2\sen^2\phi+R^2\cos^2\phi$ es $R^2$.
4. El potencial es correcto, pero cuenta $a^2$ dos veces. El avance a lo largo de $z$ aporta $a^2\dot\phi^2$ una sola vez.

# solución
El lagrangiano es $\mathcal L=T-U$, la energía cinética menos la potencial. La cuenta no puede salir de la hélice, así que su posición queda fijada por una sola coordenada, $\phi$, y las dos energías se escriben con $\phi$ y $\dot\phi$.

**Velocidad.** De la trayectoria del enunciado,

$$x=R\cos\phi,\quad y=R\sen\phi,\quad z=a\phi$$

Se deriva cada una respecto del tiempo. Por la regla de la cadena aparece el factor $\dot\phi$:

$$\dot x=-R\dot\phi\sen\phi,\quad\dot y=R\dot\phi\cos\phi,\quad\dot z=a\dot\phi$$

**Energía cinética.** Se suman los cuadrados y se saca $R^2\dot\phi^2$ como factor común:

$$\dot x^2+\dot y^2=R^2\dot\phi^2(\sen^2\phi+\cos^2\phi)=R^2\dot\phi^2$$

$$T=\frac m2\left(\dot x^2+\dot y^2+\dot z^2\right)=\frac m2\left(R^2\dot\phi^2+a^2\dot\phi^2\right)$$

$$T=\frac12m(R^2+a^2)\dot\phi^2$$

**Energía potencial.** Es $mg$ por la altura. En la figura $\vec g$ apunta en sentido contrario al eje $x$, así que la altura es la coordenada $x=R\cos\phi$:

$$U=mgx=mgR\cos\phi$$

**Lagrangiano.** Se restan las dos energías:

$$\mathcal L=\frac12m(R^2+a^2)\dot\phi^2-mgR\cos\phi$$

**Comprobación.** En una vuelta la cuenta recorre $2\pi\sqrt{R^2+a^2}$: la circunferencia $2\pi R$ y el avance $2\pi a$ son los catetos de un triángulo rectángulo. Su rapidez es entonces $|\dot\phi|\sqrt{R^2+a^2}$, como en $T$. Con $a=0$ queda un péndulo de radio $R$ sobre un aro vertical.

**Error común.** Dar por hecho que la altura es $z$, sin mirar la figura. Aquí el eje de la hélice, $z$, es horizontal y la energía potencial no depende del avance $a\phi$.
