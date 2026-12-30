---
title: Bobinas de Helmholtz
topics: [magnetostatica]
---

# pt

Duas bobinas idênticas, compostas cada uma por um anel de raio $R$ e espessura desprezível, são montadas com seus eixos coincidentes com o eixo-$z$, conforme se vê na figura abaixo. Seus centros estão separados por uma distância $d$, com o ponto médio P coincidindo com a origem do eixo-$z$. Cada bobina transporta uma corrente elétrica total de intensidade $I$. Ambas as correntes têm o mesmo sentido anti-horário.

![Dois anéis horizontais de raio R com centros no eixo z, separados por uma distância d. P é o ponto médio. A corrente I é anti-horária nos dois](em2-bobinas.svg)

![Gráfico de B em função de z/d, de −1,5 a 1,5. A curva 1 é ímpar e se anula em z = 0. A curva 2 tem um máximo estreito em z = 0. A curva 3 é quase plana entre −0,5 e 0,5](em2-campo.svg)

(a) Utilize a lei de Biot-Savart para determinar o campo magnético de uma única bobina ao longo de seu eixo de simetria.

(b) A partir do resultado anterior, obtenha o campo magnético $B(z)$ ao longo do eixo-$z$ das duas bobinas.

(c) Admitindo que o espaçamento $d$ seja igual ao raio $R$ das bobinas, mostre que, no ponto P, as seguintes igualdades são válidas: $dB/dz=0$ e $d^2B/dz^2=0$.

(d) Considerando os gráficos abaixo, de $B$ (em unidades arbitrárias) versus $z$, qual curva descreve o campo magnético ao longo do eixo-$z$ na configuração do item (b)? Justifique.

(e) Supondo que a corrente na bobina superior tenha seu sentido invertido, calcule o novo valor do campo magnético no ponto P.

# es

Dos bobinas idénticas, formadas cada una por un anillo de radio $R$ y espesor despreciable, se montan con sus ejes sobre el eje $z$, como en la primera figura. Sus centros están separados por una distancia $d$, y el punto medio P coincide con el origen del eje $z$. Cada bobina lleva una corriente eléctrica total de intensidad $I$. Las dos corrientes tienen el mismo sentido antihorario.

![Dos anillos horizontales de radio R con centros en el eje z, separados por una distancia d. P es el punto medio. La corriente I es antihoraria en los dos](em2-bobinas.svg)

![Gráfica de B en función de z/d, de −1,5 a 1,5. La curva 1 es impar y se anula en z = 0. La curva 2 tiene un máximo estrecho en z = 0. La curva 3 es casi plana entre −0,5 y 0,5](em2-campo.svg)

(a) Usa la ley de Biot-Savart para determinar el campo magnético de una sola bobina a lo largo de su eje de simetría.

(b) A partir del resultado anterior, obtén el campo magnético $B(z)$ a lo largo del eje $z$ de las dos bobinas.

(c) Si la separación $d$ es igual al radio $R$ de las bobinas, muestra que en el punto P se cumplen las igualdades $dB/dz=0$ y $d^2B/dz^2=0$.

(d) Según las gráficas de $B$ (en unidades arbitrarias) en función de $z$, ¿qué curva describe el campo magnético a lo largo del eje $z$ en la configuración del ítem (b)? Justifica.

(e) Si se invierte el sentido de la corriente en la bobina superior, calcula el nuevo valor del campo magnético en el punto P.

# pistas

(a) Las componentes perpendiculares al eje se cancelan. Suma solo la componente $z$ de cada tramo de corriente.

(b) Los centros están en $z=\pm d/2$. Escribe la distancia del punto $z$ a cada uno.

(c) Escribe $B$ como la suma de una misma función evaluada en $z-d/2$ y $z+d/2$, y deriva.

(d) Mira la simetría de cada curva y cuánto cambia el campo entre $z=0$ y $z=\pm d/2$.

(e) ¿Qué relación hay entre los campos de las dos bobinas en P?

# resultados

(a) A una distancia $z$ de su centro: $\vec B=\dfrac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}\,\hat z$

(b) $B(z)=\dfrac{\mu_0IR^2}2\,\big[f(z-\tfrac d2)\allowbreak+f(z+\tfrac d2)\big]$, con $f(u)=\dfrac1{(R^2+u^2)^{3/2}}$

(c) Tu respuesta debe mostrar que las primeras derivadas se cancelan entre las dos bobinas, y que la segunda derivada de cada una es proporcional a $4u^2-R^2$, que se anula en $u=\pm R/2$

(d) La curva 3. Tu justificación debe decir por qué se descartan las otras:

- la 1 cambia de signo, y con corrientes iguales $B$ siempre es positivo
- la 2 cae cerca de un 30 % entre $z=0$ y $z=\pm d/2$, y con dos bobinas un máximo central es mucho más plano

(e) $B=0$

# solución

(a) **Un tramo de la bobina.** Todos los puntos del anillo están a una distancia $\sqrt{R^2+z^2}$ del punto del eje, y $d\vec\ell$ es perpendicular a la línea que los une:

$$dB=\frac{\mu_0I}{4\pi}\,\frac{d\ell}{R^2+z^2}$$

**Componente axial.** Por simetría, las componentes perpendiculares al eje se cancelan. Queda la proyección sobre $z$, con factor $R/\sqrt{R^2+z^2}$:

$$dB_z=\frac{\mu_0I}{4\pi}\,\frac{R\,d\ell}{(R^2+z^2)^{3/2}}$$

**Suma.** La longitud total del anillo es $2\pi R$:

$$\vec B=\frac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}\,\hat z$$

Con corriente antihoraria vista desde arriba, la mano derecha da el sentido $+\hat z$ en todo el eje.

(b) Los centros están en $z=\pm d/2$, y los dos campos apuntan hacia $+\hat z$. Se define:

$$f(u)=\frac1{(R^2+u^2)^{3/2}}$$

$$B(z)=\frac{\mu_0IR^2}2\bigg[f\bigg(z-\frac d2\bigg)\allowbreak+f\bigg(z+\frac d2\bigg)\bigg]$$

(c) **Primera derivada.**

$$f'(u)=-\frac{3u}{(R^2+u^2)^{5/2}}$$

Es una función impar. En $z=0$ se evalúa en $-d/2$ y en $d/2$, y los dos términos se cancelan:

$$\frac{dB}{dz}\bigg|_{z=0}=0$$

Esto vale para cualquier $d$.

**Segunda derivada.**

$$f''(u)=-\frac3{(R^2+u^2)^{5/2}}+\frac{15u^2}{(R^2+u^2)^{7/2}}$$

$$f''(u)=\frac{3(4u^2-R^2)}{(R^2+u^2)^{7/2}}$$

Con $d=R$, los dos términos se evalúan en $u=\pm R/2$, donde $4u^2=R^2$:

$$\frac{d^2B}{dz^2}\bigg|_{z=0}=0$$

(d) Es la curva 3.

**Curva 1.** Es impar y cambia de signo. Con corrientes del mismo sentido, $B(z)$ es par y siempre positivo. Esta curva corresponde a corrientes opuestas.

**Curva 2.** Cae cerca de un 30 % entre $z=0$ y $z=\pm d/2$. Dos bobinas solo tienen un máximo en el centro si $d\leq R$. Con $d=R$:

$$\frac{B(d/2)}{B(0)}=\frac{1+2^{-3/2}}{2\,(5/4)^{-3/2}}\approx0{,}95$$

La caída es del 5 %, y para cualquier otro $d\leq R$ no pasa del 8 %. La curva 2 corresponde a una sola bobina en el origen.

**Curva 3.** Es par, positiva y casi plana entre las bobinas, como pide (c) para $d=R$: las dos primeras derivadas se anulan en P.

(e) En P las dos bobinas dan campos del mismo módulo, porque las distancias son iguales. Con la corriente superior invertida, los sentidos son opuestos:

$$B(0)=\frac{\mu_0IR^2}2\bigg[f\bigg(\frac d2\bigg)-f\bigg(-\frac d2\bigg)\bigg]=0$$
