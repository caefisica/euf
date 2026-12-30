---
title: Luz blanca que entra en un medio dispersivo
topics: [ondas]
paper: false
---
# pt
O gráfico abaixo (linha preta contínua) ilustra a relação de dispersão de ondas eletromagnéticas propagantes em um meio transparente. A banda espectral correspondente à luz visível está designada pela faixa de arco-íris, e as retas tracejadas são apenas para ajudar a visualização.

![Frequência ω em função do número de onda k. Abaixo da faixa visível a curva acompanha uma reta tracejada que passa pela origem. Dentro da faixa, do vermelho embaixo ao violeta em cima, a curva se achata e passa para outra reta tracejada pela origem, menos inclinada.](em5a-dispersion.svg)

Luz branca incide obliquamente sobre esse meio a partir do vácuo e se dispersa. Assinale a alternativa que representa esquematicamente o padrão de refração verdadeiro.

- [x] ![O raio se aproxima da normal ao entrar no meio, a região sombreada. O violeta fica mais perto da normal e o vermelho mais longe.](em5a-rayo-1.svg)
- [ ] ![O raio se aproxima da normal ao entrar no meio, a região sombreada. O vermelho fica mais perto da normal e o violeta mais longe.](em5a-rayo-2.svg)
- [ ] ![O raio se afasta da normal ao entrar no meio, a região sombreada. O vermelho fica mais perto da normal e o violeta mais longe.](em5a-rayo-3.svg)
- [ ] ![O raio se afasta da normal ao entrar no meio, a região sombreada. O violeta fica mais perto da normal e o vermelho mais longe.](em5a-rayo-4.svg)
- [ ] Não há informações suficientes para responder essa questão.

# es
El gráfico de abajo (línea continua) muestra la relación de dispersión de las ondas electromagnéticas que se propagan en un medio transparente. La banda espectral de la luz visible está marcada con la franja de arcoíris, y las rectas punteadas son solo una ayuda visual.

![Frecuencia ω en función del número de onda k. Debajo de la franja visible la curva acompaña a una recta punteada que pasa por el origen. Dentro de la franja, del rojo abajo al violeta arriba, la curva se aplana y pasa a otra recta punteada por el origen, menos inclinada.](em5a-dispersion.svg)

Luz blanca incide oblicuamente sobre ese medio desde el vacío y se dispersa. Marca la alternativa que representa de forma esquemática el patrón de refracción verdadero.

- [x] ![El rayo se acerca a la normal al entrar en el medio, la región sombreada. El violeta queda más cerca de la normal y el rojo más lejos.](em5a-rayo-1.svg)
- [ ] ![El rayo se acerca a la normal al entrar en el medio, la región sombreada. El rojo queda más cerca de la normal y el violeta más lejos.](em5a-rayo-2.svg)
- [ ] ![El rayo se aleja de la normal al entrar en el medio, la región sombreada. El rojo queda más cerca de la normal y el violeta más lejos.](em5a-rayo-3.svg)
- [ ] ![El rayo se aleja de la normal al entrar en el medio, la región sombreada. El violeta queda más cerca de la normal y el rojo más lejos.](em5a-rayo-4.svg)
- [ ] No hay información suficiente para responder esta pregunta.

# pistas
1. El índice de refracción de cada color es $n=c/v_f$, con velocidad de fase $v_f=\omega/k$.
2. En el gráfico, $\omega/k$ es la pendiente de la recta que une el origen con el punto de la curva. Compárala en el borde rojo y en el violeta.
3. Por la ley de Snell, $\sen\theta_t=\sen\theta_i/n$: a mayor índice, más cerca de la normal.

# errores

1. Invierte los colores. En el gráfico, el violeta tiene menor $\omega/k$ que el rojo, es decir, mayor índice, así que se desvía más y queda más cerca de la normal.
2. Tiene dos errores: al entrar desde el vacío en un medio con $n>1$ la luz se acerca a la normal, y el violeta es el que más se acerca.
3. El orden de los colores es correcto, pero la luz se acerca a la normal al entrar desde el vacío en un medio con $n>1$.
4. El gráfico basta. $\omega/k$ da la velocidad de cada color en el medio, y con ella se compara el índice del rojo con el del violeta.

# solución
Cada color se desvía según su índice de refracción $n$. El gráfico permite comparar los índices, y la ley de Snell los convierte en ángulos.

**Del gráfico al índice.** La velocidad de fase de una onda es $v_f=\omega/k$, y el índice de refracción es $n=c/v_f$:

$$n=\frac{ck}{\omega}$$

En el gráfico de $\omega$ contra $k$, el cociente $\omega/k$ es la pendiente de la recta que une el origen con el punto de la curva. Más pendiente significa más velocidad y menos índice.

- En el borde **rojo** de la franja, la curva toca la recta punteada más inclinada. La velocidad $v_f$ es la mayor y $n$ es el menor.
- En el borde **violeta**, toca la recta menos inclinada. La velocidad $v_f$ es la menor y $n$ es el mayor.

Entonces

$$n_{\text{violeta}}>n_{\text{rojo}}$$

**Del índice al ángulo.** La luz viene del vacío, de índice 1, con ángulo de incidencia $\theta_i$ respecto a la normal. La ley de Snell da el ángulo $\theta_t$ dentro del medio:

$$\sen\theta_i=n\sen\theta_t\quad\Rightarrow\quad\sen\theta_t=\frac{\sen\theta_i}{n}$$

El índice mayor da el ángulo menor. El violeta queda más cerca de la normal que el rojo.

**Hacia dónde se dobla el haz.** En un medio transparente común la luz visible viaja más lento que en el vacío, $n>1$. Entonces $\theta_t<\theta_i$ para todos los colores: el haz completo se acerca a la normal.

El dibujo correcto tiene las dos cosas: el haz se acerca a la normal, y el violeta más que el rojo.

**Comprobación.** Es lo que hace un prisma de vidrio: el violeta se desvía más que el rojo.

**Un detalle del enunciado.** El gráfico no trae la recta $\omega=ck$ ni escalas. El orden de los colores sale de él, pero $n>1$ hay que suponerlo a partir de lo que se sabe de los medios transparentes.
