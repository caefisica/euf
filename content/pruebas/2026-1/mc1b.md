---
title: Recipiente que pierde líquido mientras avanza
topics: [muchas-particulas, newton]
paper: true
flawed: true
---
# pt
Um recipiente de massa $m_0$ move-se sobre um plano horizontal sem atrito com velocidade constante $v_0$ quando, no instante $t=0$, o líquido nele contido começa a vazar, perdendo massa a uma taxa constante $-\gamma<0$ (massa por unidade de tempo), como ilustra a figura. Considere que o líquido sai do recipiente com velocidade puramente vertical no referencial do recipiente. Sendo $x$ a posição do recipiente e $\dot x$ sua velocidade, indique a alternativa que contém a equação correta do movimento.

![Um recipiente aberto sobre rodas, com líquido, avança para a direita. Um jato vertical, com taxa γ, sai por um furo no fundo.](recipiente-fuga.svg)

- [x] $(m_0-\gamma t)\,\ddot x-\gamma\dot x=0$.
- [ ] $(m_0+\gamma t)\,\ddot x+\gamma v_0=0$.
- [ ] $m_0\dot v=-\gamma v$.
- [ ] $m_0\ddot x=\gamma v_0$.
- [ ] $\gamma t\dot x=m_0v_0$.

# es
Un recipiente de masa $m_0$ se mueve sobre un plano horizontal sin fricción con velocidad constante $v_0$ cuando, en el instante $t=0$, el líquido que contiene empieza a salir, de modo que pierde masa a una tasa constante $-\gamma<0$ (masa por unidad de tiempo), como muestra la figura. Considera que el líquido sale del recipiente con velocidad puramente vertical en el marco de referencia del recipiente. Si $x$ es la posición del recipiente y $\dot x$ su velocidad, indica la alternativa que contiene la ecuación de movimiento correcta.

![Un recipiente abierto sobre ruedas, con líquido, avanza hacia la derecha. Un chorro vertical, con tasa γ, sale por un agujero en el fondo.](recipiente-fuga.svg)

# pistas
1. Este enunciado tiene un problema, que se explica en la solución. Para llegar a la respuesta oficial, trabaja con el momento lineal horizontal y no con $F=ma$.
2. La masa que queda en el recipiente en el instante $t$ es $m(t)=m_0-\gamma t$.
3. La respuesta oficial supone que $m(t)\,\dot x$ no cambia con el tiempo. Deriva ese producto y no olvides la masa variable.

# errores
1. Hace crecer la masa con $+\gamma t$, pero el recipiente pierde líquido: su masa es $m_0-\gamma t$.
2. Deja la masa fija en $m_0$ y cambia un signo. Con esa ecuación el recipiente frenaría, y en la oficial acelera.
3. Usa todo el tiempo la masa y la velocidad iniciales. Solo coincide con la ecuación oficial en $t=0$.
4. Toma $\gamma t$ como la masa del recipiente. Esa es la masa que ya salió, no la que queda.

# solución
**Cómo se llega a la respuesta oficial.** En el instante $t$ queda una masa $m(t)=m_0-\gamma t$. La respuesta oficial supone que el momento horizontal de esa masa es constante, como en el caso del recipiente que se llena:

$$\frac{\dd}{\dd t}\big[(m_0-\gamma t)\,\dot x\big]=0$$

Por la regla del producto, con $-\gamma$ como derivada de $m_0-\gamma t$:

$$(m_0-\gamma t)\,\ddot x-\gamma\dot x=0$$

**Un detalle del enunciado.** Esa suposición no corresponde a la situación descrita. Si el líquido sale en vertical *respecto al recipiente*, en el marco del suelo conserva la velocidad horizontal $\dot x$. En cada unidad de tiempo sale una masa $\gamma$, que se lleva un momento $\gamma\dot x$:

$$\frac{\dd}{\dd t}\big[(m_0-\gamma t)\,\dot x\big]=-\gamma\dot x$$

Se deriva el lado izquierdo:

$$(m_0-\gamma t)\,\ddot x-\gamma\dot x=-\gamma\dot x$$

El término $-\gamma\dot x$ aparece en los dos lados y se cancela. Queda

$$(m_0-\gamma t)\,\ddot x=0\quad\Rightarrow\quad\dot x=v_0$$

Con lo que dice el texto, el recipiente sigue con velocidad constante, y ninguna alternativa expresa eso. La ecuación oficial valdría si el líquido saliera sin velocidad horizontal *respecto al suelo*, es decir, lanzado hacia atrás desde el recipiente con rapidez $\dot x$.

**Comprobación.** La ecuación oficial da $\dot x=\dfrac{m_0v_0}{m_0-\gamma t}$, que crece con el tiempo. Un chorro vertical no empuja hacia adelante, así que nada puede causar esa aceleración.

**Para recordar.** Cuando la masa cambia, pregunta siempre qué momento trae o se lleva la masa que entra o sale.
