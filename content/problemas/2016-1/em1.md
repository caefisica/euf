---
title: Esfera aislante dentro de un conductor hueco
topics: [electrostatica]
---

# pt

Uma esfera isolante sólida de raio $a$ tem densidade de carga uniforme $\rho$ e carga total $Q$. Uma esfera oca condutora não carregada, cujos raios interno e externo são $b$ e $c$, respectivamente, é concêntrica à esfera isolante, como mostra a figura abaixo.

![Uma esfera isolante de raio a no centro de uma casca condutora de raio interno b e raio externo c.](em1-esferas.svg)

(a) Determine a magnitude do campo elétrico nas regiões: (i) $r<a$; (ii) $a<r<b$; (iii) $b<r<c$ e (iv) $r>c$.

(b) Ache a carga induzida por unidade de área nas superfícies interna e externa do condutor.

(c) Esboce o gráfico da magnitude do campo elétrico $E$ versus $r$. Identifique em seu gráfico cada uma das regiões citadas no item (a).

# es

Una esfera aislante sólida de radio $a$ tiene densidad de carga uniforme $\rho$ y carga total $Q$. Una esfera hueca conductora sin carga, de radios interno y externo $b$ y $c$, es concéntrica con la esfera aislante, como muestra la figura.

![Una esfera aislante de radio a en el centro de una cáscara conductora de radio interno b y radio externo c.](em1-esferas.svg)

(a) Determina la magnitud del campo eléctrico en las regiones: (i) $r<a$; (ii) $a<r<b$; (iii) $b<r<c$ y (iv) $r>c$.

(b) Halla la carga inducida por unidad de área en las superficies interna y externa del conductor.

(c) Dibuja la gráfica de la magnitud del campo eléctrico $E$ en función de $r$. Identifica en ella cada una de las regiones de (a).

# pistas

(a) Usa la ley de Gauss con una esfera de radio $r$. ¿Cuánta carga queda dentro en cada región?

(b) El campo es cero dentro del conductor. ¿Cuánta carga debe haber en su superficie interna?

(c) Dibuja cada región por separado. El campo salta donde hay carga en una superficie.

# resultados

(a) **(i)** $E=\dfrac{\rho r}{3\varepsilon_0}$

**(ii)** $E=\dfrac Q{4\pi\varepsilon_0r^2}$

**(iii)** $E=0$

**(iv)** $E=\dfrac Q{4\pi\varepsilon_0r^2}$

(b) $\sigma_b=-\dfrac Q{4\pi b^2}$ y $\sigma_c=+\dfrac Q{4\pi c^2}$

(c) Tu gráfica debe subir en línea recta hasta $a$, bajar como $1/r^2$ hasta $b$, ser cero entre $b$ y $c$, y volver en $c$ a la misma curva $1/r^2$.

![Gráfica de E contra r: sube recta hasta a, baja hasta b, es cero entre b y c, y desde c sigue bajando.](em1-campo.svg)

# solución

(a) La distribución de carga tiene simetría esférica, así que el campo es radial y su magnitud solo depende de $r$. Con una esfera de radio $r$ como superficie, la ley de Gauss da:

$$E\cdot4\pi r^2=\frac{q_{dentro}}{\varepsilon_0}$$

Falta la carga encerrada en cada región.

**(i) $r<a$.** Solo queda dentro una parte de la esfera aislante, $q=\rho\cdot\frac43\pi r^3$:

$$E=\frac1{4\pi r^2}\cdot\frac{\rho}{\varepsilon_0}\cdot\frac43\pi r^3=\frac{\rho r}{3\varepsilon_0}$$

Como $Q=\frac43\pi a^3\rho$, también es $E=Qr/(4\pi\varepsilon_0a^3)$.

**(ii) $a<r<b$.** Queda dentro toda la esfera aislante, con carga $Q$:

$$E=\frac Q{4\pi\varepsilon_0r^2}$$

**(iii) $b<r<c$.** Es el interior de un conductor en equilibrio. Si hubiera campo, sus cargas libres se moverían. Por lo tanto, $E=0$.

**(iv) $r>c$.** El conductor no tiene carga neta, así que la carga encerrada vuelve a ser $Q$:

$$E=\frac Q{4\pi\varepsilon_0r^2}$$

(b) **Superficie interna.** Tomamos una esfera de radio $r$ entre $b$ y $c$. Ahí $E=0$, así que la carga encerrada es cero. Dentro están $Q$ y la carga $q_b$ de la superficie interna:

$$Q+q_b=0\Rightarrow q_b=-Q$$

Por la simetría, se reparte de manera uniforme en el área $4\pi b^2$:

$$\sigma_b=-\frac Q{4\pi b^2}$$

**Superficie externa.** El conductor no tiene carga neta y en su interior no puede haber carga, así que toda está en las superficies:

$$q_b+q_c=0\Rightarrow q_c=+Q$$

$$\sigma_c=+\frac Q{4\pi c^2}$$

(c) Usamos los resultados de (a), con $Q>0$:

- **(i) Hasta $a$** el campo crece en línea recta desde cero.
- **(ii) De $a$ a $b$** baja como $1/r^2$. En $r=a$ las dos expresiones coinciden, porque $\rho a/3=Q/(4\pi a^2)$, así que no hay salto.
- **(iii) De $b$ a $c$** es cero. En $b$ cae de golpe, porque ahí está la carga $-Q$.
- **(iv) Desde $c$** vuelve de golpe a la curva $1/r^2$, porque ahí está la carga $+Q$.

![Gráfica de E contra r: sube recta hasta a, baja hasta b, es cero entre b y c, y desde c sigue bajando.](em1-campo.svg)
