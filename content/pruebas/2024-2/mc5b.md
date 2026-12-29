---
title: Péndulo que choca y se lleva otra masa (3M y M)
topics: [muchas-particulas]
paper: false
---
# pt
Um sistema composto por um pêndulo simples de massa $m_1=3M$ é solto do repouso a partir de uma altura $H$ em relação ao solo, conforme ilustrado na figura (a). Ao passar pelo ponto mais baixo de sua trajetória, a partícula de massa $m_1$ colide com outra partícula de massa $m_2=M$, que está em repouso no solo. Após a colisão, as duas partículas se movem juntas, formando um novo pêndulo, como mostrado na figura (b).

![(a) A massa m1, presa por um fio ao teto, está à altura H do solo. A massa m2 está no solo, embaixo do ponto de suspensão. (b) As duas massas juntas sobem do outro lado até a altura h.](mc5a-pendulo.svg)

Qual é a altura máxima $h$ que as duas massas subirão após a colisão, em termos de $H$? Considere que a resistência do ar e o atrito da massa $m_2$ com o solo são desprezíveis.

- [x] $h=\dfrac{9}{16}H$
- [ ] $h=\dfrac{3}{4}H$
- [ ] $h=\dfrac{1}{4}H$
- [ ] $h=\dfrac{1}{16}H$
- [ ] $h=\dfrac{3}{16}H$

# es
Un péndulo simple de masa $m_1=3M$ se suelta desde el reposo a una altura $H$ del piso, como muestra la figura (a). Al pasar por el punto más bajo de su trayectoria, la partícula de masa $m_1$ choca con otra partícula de masa $m_2=M$, que está en reposo en el piso. Después del choque, las dos partículas se mueven juntas y forman un nuevo péndulo, como muestra la figura (b).

![(a) La masa m1, sujeta al techo por un hilo, está a una altura H del piso. La masa m2 está en el piso, debajo del punto de suspensión. (b) Las dos masas juntas suben por el otro lado hasta la altura h.](mc5a-pendulo.svg)

¿Cuál es la altura máxima $h$ a la que suben las dos masas después del choque, en función de $H$? Considera despreciables la resistencia del aire y la fricción de la masa $m_2$ con el piso.

# pistas
1. Separa el problema en tres partes: la bajada, el choque y la subida. ¿Qué se conserva en cada una?
2. En el choque las masas quedan pegadas. Se conserva el momento lineal, pero no la energía mecánica.
3. En la subida, la altura es proporcional al cuadrado de la velocidad.

# errores

1. Iguala la energía del inicio con la del final, $3MgH=4Mgh$. En un choque en que las masas quedan unidas se pierde energía.
2. Usa la fracción de masa de $m_2$, $\frac14$, y no la eleva al cuadrado. La que llega con velocidad es $m_1$, y la altura depende de $v'^2$.
3. Eleva al cuadrado $\frac14$, la fracción de masa de $m_2$. La que llega con velocidad es $m_1$, y su fracción es $\frac34$.
4. Multiplica las dos fracciones de masa, $\frac34\cdot\frac14$. La conservación del momento da $v'=\frac34v$, y esa fracción va al cuadrado.

# solución
El movimiento tiene tres etapas, y en cada una se conserva algo distinto.

**Bajada.** La tensión es perpendicular a la velocidad y no hace trabajo. Se conserva la energía mecánica de $m_1$, que parte del reposo:

$$m_1gH=\frac12m_1v^2\quad\Rightarrow\quad v=\sqrt{2gH}$$

**Choque.** Las masas quedan juntas, así que se pierde energía. El choque es muy corto y ocurre en el punto más bajo, donde el hilo y el peso son verticales. No hay fuerza externa horizontal, y se conserva el momento lineal horizontal:

$$3M\,v=(3M+M)\,v'\quad\Rightarrow\quad v'=\frac34\,v$$

**Subida.** Otra vez se conserva la energía mecánica, ahora de las dos masas, que se detienen a la altura $h$:

$$\frac12(4M)v'^2=(4M)gh$$

$$h=\frac{v'^2}{2g}=\left(\frac34\right)^2\frac{v^2}{2g}=\frac{9}{16}H$$

**Comprobación.** La energía al final es $4Mgh=\frac{9}{4}MgH$, menor que la inicial, $3MgH$. El choque inelástico pierde la diferencia.

**Error común.** Si igualas la energía del inicio con la del final, $3MgH=4Mgh$, obtienes $h=\frac34H$. Eso supone que el choque no pierde energía.
