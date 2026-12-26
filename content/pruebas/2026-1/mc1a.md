---
title: Recipiente que recibe líquido mientras avanza
topics: [muchas-particulas, newton]
paper: false
---
# pt
Um recipiente muito longo de massa $m_0$ move-se sobre um plano horizontal sem atrito com velocidade constante $v_0$ quando, no instante $t=0$, adentra uma região onde, sobre ele, é despejado verticalmente um líquido a uma taxa constante $\gamma>0$ (massa por unidade de tempo), como ilustra a figura. Considere que o choque do líquido com o recipiente é perfeitamente inelástico. Sendo $x$ a posição do recipiente e $\dot x$ sua velocidade, indique a alternativa que contém a equação correta do movimento.

![Um recipiente aberto sobre rodas avança para a direita. Um jato vertical de líquido, com taxa γ, cai dentro dele.](recipiente-llenado.svg)

- [x] $(m_0+\gamma t)\,\ddot x+\gamma\dot x=0$
- [ ] $(m_0-\gamma t)\,\ddot x-\gamma v_0=0$
- [ ] $m_0\dot v=-\gamma\dot x$
- [ ] $m_0\ddot x=\gamma v_0$
- [ ] $\gamma t\dot x=-m_0v_0$

# es
Un recipiente muy largo de masa $m_0$ se mueve sobre un plano horizontal sin fricción con velocidad constante $v_0$ cuando, en el instante $t=0$, entra en una región donde se vierte sobre él un líquido, en dirección vertical y a una tasa constante $\gamma>0$ (masa por unidad de tiempo), como muestra la figura. Considera que el choque del líquido con el recipiente es perfectamente inelástico. Si $x$ es la posición del recipiente y $\dot x$ su velocidad, indica la alternativa que contiene la ecuación de movimiento correcta.

![Un recipiente abierto sobre ruedas avanza hacia la derecha. Un chorro vertical de líquido, con tasa γ, cae dentro de él.](recipiente-llenado.svg)

# pistas
1. Mira solo la dirección horizontal. ¿Hay alguna fuerza externa en esa dirección?
2. El líquido llega sin velocidad horizontal, así que no trae momento lineal horizontal. ¿Qué pasa con el momento del conjunto?
3. La masa en movimiento en el instante $t$ es $m(t)=m_0+\gamma t$. Al derivar el momento, recuerda que la masa también cambia.

# solución
En el instante $t$, el recipiente y el líquido que ya cayó tienen masa $m(t)=m_0+\gamma t$ y se mueven juntos con velocidad $\dot x$. No hay fuerzas externas horizontales y el líquido cae sin velocidad horizontal, así que el momento lineal horizontal se conserva:

$$p=(m_0+\gamma t)\,\dot x=m_0v_0$$

Derivamos respecto al tiempo:

$$(m_0+\gamma t)\,\ddot x+\gamma\dot x=0$$

**Comprobación.** De la conservación sale $\dot x=\dfrac{m_0v_0}{m_0+\gamma t}$. En $t=0$ vale $v_0$ y luego baja: el recipiente frena porque debe poner en movimiento el líquido que recibe.

**Error común.** Escribir $m_0\ddot x=-\gamma\dot x$ deja fija la masa que se frena. Solo vale en el primer instante, cuando $\gamma t$ es mucho menor que $m_0$.
