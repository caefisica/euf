---
title: Desvío hacia el oeste de un proyectil lanzado hacia arriba
topics: [no-inerciales]
paper: true
---
# pt
Um projétil de massa $m$ é lançado verticalmente para cima a partir da superfície da Terra, em uma posição sobre a linha do equador, com velocidade inicial $v_0\hat z$. Considere que a Terra gira com velocidade angular constante de módulo $\Omega$, o campo gravitacional local é $\mathbf g=-g\hat z$, e as direções $\hat x$ e $\hat y$ apontam, respectivamente, para leste e norte. Determine, em primeira ordem em $\Omega$, as equações de movimento para as coordenadas $x$ e $y$ neste referencial. Despreze a resistência do ar e efeitos de segunda ordem em $\Omega$.

- [x] $\ddot x=-2(v_0-gt)\Omega$; $\ddot y=0$.
- [ ] $\ddot x=0$; $\ddot y=0$.
- [ ] $\ddot x=(v_0-gt)\Omega$; $\ddot y=-(v_0-gt)\Omega$.
- [ ] $\ddot x=0$; $\ddot y=2(v_0-gt)\Omega$.
- [ ] $\ddot x=0$; $\ddot y=-2(v_0-gt)\Omega$.

# es
Se lanza un proyectil de masa $m$ verticalmente hacia arriba desde la superficie de la Tierra, en un punto sobre la línea del ecuador, con velocidad inicial $v_0\hat z$. Considera que la Tierra gira con velocidad angular constante de módulo $\Omega$, que el campo gravitatorio local es $\mathbf g=-g\hat z$ y que las direcciones $\hat x$ y $\hat y$ apuntan, respectivamente, hacia el este y el norte. Determina, a primer orden en $\Omega$, las ecuaciones de movimiento para las coordenadas $x$ e $y$ en este marco de referencia. Desprecia la resistencia del aire y los efectos de segundo orden en $\Omega$.

# pistas
1. En un marco que gira aparecen fuerzas ficticias. ¿Cuál de ellas es de primer orden en $\Omega$?
2. La aceleración de Coriolis es $-2\,\mathbf\Omega\times\mathbf v$. En el ecuador, ¿hacia dónde apunta $\mathbf\Omega$?
3. Como $\mathbf v$ ya va multiplicada por $\Omega$, basta usar la velocidad que tendría el proyectil si la Tierra no girara.

# errores
1. Olvida la fuerza de Coriolis. Solo la centrífuga es de segundo orden en $\Omega$; la de Coriolis es de primer orden.
2. Reparte el efecto entre las dos direcciones y pierde el factor 2. En el ecuador $\mathbf\Omega$ apunta al norte, y la aceleración de Coriolis es perpendicular a $\mathbf\Omega$: no tiene componente norte.
3. Pone la desviación en la dirección norte-sur. Esa dirección es la de $\mathbf\Omega$ en el ecuador, y un producto vectorial con $\mathbf\Omega$ no tiene componente a lo largo de $\mathbf\Omega$.
4. También pone la desviación en la dirección norte-sur, solo que hacia el sur. La aceleración de Coriolis en el ecuador queda en el plano este-vertical.

# solución
En el marco que gira con la Tierra, la aceleración es la de la gravedad más las aceleraciones ficticias. A primer orden en $\Omega$ solo queda la de Coriolis, porque la centrífuga es proporcional a $\Omega^2$:

$$\ddot{\mathbf r}=\mathbf g-2\,\mathbf\Omega\times\mathbf v$$

**Dirección de $\mathbf\Omega$.** El eje de la Tierra apunta hacia el norte. En el ecuador, el norte local es paralelo a ese eje:

$$\mathbf\Omega=\Omega\,\hat y$$

**Velocidad.** En el término de Coriolis, $\mathbf v$ ya está multiplicada por $\Omega$. Cualquier corrección de $\mathbf v$ que contenga $\Omega$ daría un término en $\Omega^2$, que se desprecia. Basta entonces la velocidad sin rotación:

$$\mathbf v=(v_0-gt)\,\hat z$$

**Producto vectorial.** Con $\hat x$ al este, $\hat y$ al norte y $\hat z$ hacia arriba, los ejes son derechos y $\hat y\times\hat z=\hat x$:

$$-2\,\mathbf\Omega\times\mathbf v=-2\Omega(v_0-gt)\,\hat y\times\hat z=-2\Omega(v_0-gt)\,\hat x$$

**Componentes.** La gravedad solo tiene componente $z$, así que

$$\ddot x=-2(v_0-gt)\Omega,\qquad \ddot y=0$$

**Comprobación.** Al subir, $v_0-gt>0$ y el proyectil se acelera hacia el oeste. Tiene sentido: visto desde fuera, conserva la velocidad hacia el este que tenía en el suelo, pero a mayor altura haría falta más velocidad para seguir el giro de la Tierra, y se queda atrás.
