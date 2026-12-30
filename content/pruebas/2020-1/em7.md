---
title: Potencial y campo dentro de un cilindro partido en dos
topics: [electrostatica]
paper: false
---
# pt
Um cilindro condutor oco muito fino de raio $R$ e muito longo é dividido em duas partes iguais que são mantidas separadas por uma distância desprezivelmente pequena como ilustra a figura. Se as duas metades são mantidas em potenciais distintos $V_1=\overline V+\frac12\delta V$ e $V_2=\overline V-\frac12\delta V$ (com $\delta V>0$), verifica-se que o potencial elétrico dentro do condutor é

$$\overline V+\delta V\,\frac2\pi\sum_{n=1}^\infty\frac{(-1)^{n+1}}{2n-1}\left(\frac rR\right)^{2n-1}\cos\left((2n-1)\theta\right).$$

Dentre as alternativas abaixo, qual delas melhor representa as linhas equipotenciais e o vetor campo elétrico, respectivamente?

![Seção circular do cilindro, cortada em cima e embaixo. A metade esquerda está em V1 e a direita em V2. O ângulo θ é medido a partir do semieixo horizontal direito.](cilindro.svg)

- [x] ![Equipotenciais: curvas que unem o ponto mais alto e o mais baixo do círculo, com o diâmetro vertical no meio. Campo: setas da esquerda para a direita em toda a região, que não se anulam no centro, descem à esquerda e sobem à direita na parte de cima, e o contrário na parte de baixo.](mapa-1.svg)
- [ ] ![Equipotenciais: circunferências concêntricas. Campo: setas radiais para fora, maiores longe do centro.](mapa-2.svg)
- [ ] ![Equipotenciais: curvas que unem o ponto mais alto e o mais baixo do círculo, com o diâmetro vertical no meio. Campo: setas para a direita que se anulam no centro e crescem com a distância a ele.](mapa-3.svg)
- [ ] ![Equipotenciais: circunferências concêntricas. Campo: setas para baixo, nulas no diâmetro vertical e maiores nos lados.](mapa-4.svg)
- [ ] ![Equipotenciais: curvas que unem o ponto mais alto e o mais baixo do círculo, com o diâmetro vertical no meio. Campo: setas para baixo que se anulam no centro e crescem com a distância a ele.](mapa-5.svg)

# es
Un cilindro conductor hueco, muy delgado y muy largo, de radio $R$, está dividido en dos partes iguales separadas por una distancia despreciable, como muestra la figura. Si las dos mitades se mantienen a potenciales distintos $V_1=\overline V+\frac12\delta V$ y $V_2=\overline V-\frac12\delta V$ (con $\delta V>0$), el potencial eléctrico dentro del conductor es

$$\overline V+\delta V\,\frac2\pi\sum_{n=1}^\infty\frac{(-1)^{n+1}}{2n-1}\left(\frac rR\right)^{2n-1}\cos\left((2n-1)\theta\right).$$

¿Cuál de las alternativas representa mejor las líneas equipotenciales y el vector campo eléctrico, respectivamente?

![Sección circular del cilindro, cortada arriba y abajo. La mitad izquierda está a V1 y la derecha a V2. El ángulo θ se mide desde el semieje horizontal derecho.](cilindro.svg)

- [x] ![Equipotenciales: curvas que unen el punto más alto y el más bajo del círculo, con el diámetro vertical en el medio. Campo: flechas de izquierda a derecha en toda la región, que no se anulan en el centro, bajan a la izquierda y suben a la derecha en la parte de arriba, y al revés en la parte de abajo.](mapa-1.svg)
- [ ] ![Equipotenciales: circunferencias concéntricas. Campo: flechas radiales hacia afuera, mayores lejos del centro.](mapa-2.svg)
- [ ] ![Equipotenciales: curvas que unen el punto más alto y el más bajo del círculo, con el diámetro vertical en el medio. Campo: flechas hacia la derecha que se anulan en el centro y crecen con la distancia a él.](mapa-3.svg)
- [ ] ![Equipotenciales: circunferencias concéntricas. Campo: flechas hacia abajo, nulas en el diámetro vertical y mayores a los lados.](mapa-4.svg)
- [ ] ![Equipotenciales: curvas que unen el punto más alto y el más bajo del círculo, con el diámetro vertical en el medio. Campo: flechas hacia abajo que se anulan en el centro y crecen con la distancia a él.](mapa-5.svg)

# pistas
1. Cada mitad del cilindro es una equipotencial. Entre las dos, el potencial cambia de $V_1$ a $V_2$: ¿dónde tienen que juntarse todas las líneas?
2. El potencial depende de $\theta$, no solo de $r$. ¿Cuánto vale en $\theta=\pm\pi/2$?
3. El campo es perpendicular a las equipotenciales y va del potencial mayor al menor. Cerca del centro domina el término $n=1$.

# errores

1. Con equipotenciales circulares el potencial solo dependería de $r$. Aquí cambia con $\theta$: la mitad izquierda está a más potencial que la derecha.
2. Las equipotenciales son correctas, pero el campo no se anula en el centro. Ahí vale $\frac{2\,\delta V}{\pi R}$ y apunta a la derecha.
3. Las equipotenciales no pueden ser circulares, porque el potencial depende de $\theta$. Y el campo va de la mitad de más potencial a la de menos, hacia la derecha.
4. Las equipotenciales son correctas, pero en el diámetro vertical el campo sería paralelo a ellas. Siempre es perpendicular.

# solución
**Paso 1: las equipotenciales.** Buscamos dónde el potencial toma algunos valores conocidos.

- En $\theta=\pm\pi/2$, todos los términos llevan $\cos\left((2n-1)\frac\pi2\right)$, el coseno de un múltiplo impar de $\pi/2$, que es cero. Ahí $V=\overline V$: el diámetro vertical es una equipotencial.
- Cada mitad del cilindro es un conductor, así que también es una equipotencial, una con $V_1$ y la otra con $V_2$.

Los valores entre $V_1$ y $\overline V$ quedan entre la pared de $V_1$ y el diámetro. Los valores entre $\overline V$ y $V_2$ quedan al otro lado. Todas esas líneas terminan en los dos cortes, arriba y abajo, que es donde el potencial salta de un valor al otro.

Las circunferencias concéntricas quedan descartadas. Pedirían un potencial que solo dependa de $r$, y este depende de $\theta$.

**Paso 2: la dirección del campo.** Como $\vec E=-\nabla V$, el campo cruza las equipotenciales en ángulo recto y va del potencial mayor al menor. Como $\delta V>0$, el mayor es $V_1$, la mitad izquierda de la figura. El campo va de izquierda a derecha.

El campo sale perpendicular a la pared izquierda y llega perpendicular a la derecha. En la parte de arriba eso lo hace bajar en la izquierda y subir en la derecha. En la parte de abajo ocurre lo contrario.

**Paso 3: el campo en el centro.** Cerca de $r=0$ domina el término con la menor potencia de $r$, el de $n=1$:

$$V-\overline V\approx\frac{2\,\delta V}{\pi}\,\frac{r\cos\theta}{R}$$

$r\cos\theta$ es la distancia medida a lo largo del eje horizontal. El potencial cambia de forma lineal con ella, así que el campo es uniforme y su magnitud es

$$E(0)=\frac{2\,\delta V}{\pi R}\neq0$$

Eso descarta los campos que se anulan en el centro. Queda el mapa con las curvas que unen los dos cortes y las flechas hacia la derecha en toda la región.

**Comprobación.** Cerca de los cortes la diferencia $\delta V$ se da en una distancia muy corta, así que ahí el campo debe ser más intenso. En el mapa correcto las flechas más largas están junto a los cortes.

**Error común.** Creer que en el centro el campo es cero por simetría. Eso pasaría si todo el cilindro tuviera el mismo potencial. Aquí un lado está a más potencial que el otro.

**Un detalle del enunciado.** La fórmula y la figura no concuerdan. En $\theta=0$ y $r=R$ la suma es $1-\frac13+\frac15-\dots=\frac\pi4$, y la fórmula da $\overline V+\frac12\delta V=V_1$. Pero la figura pone $V_2$ en ese lado. La fórmula corresponde a medir $\theta$ desde el lado de $V_1$. La respuesta oficial sigue la figura: el campo apunta de $V_1$ a $V_2$.
