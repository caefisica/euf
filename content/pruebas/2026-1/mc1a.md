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

# errores
1. Quita masa en vez de sumarla: con ese signo el recipiente se estaría vaciando. Además pone la velocidad inicial $v_0$ donde va la velocidad de cada instante, $\dot x$.
2. Deja fija la masa que se frena. El líquido que ya cayó también se mueve, así que la masa es $m_0+\gamma t$. Esta ecuación solo vale en el primer instante.
3. Da una aceleración positiva: el recipiente ganaría velocidad. Nada lo empuja hacia adelante, y el líquido que entra lo frena.
4. Da una velocidad negativa e infinita en $t=0$. En ese instante el recipiente avanza con $v_0$.

# solución
La masa que se mueve cambia, así que no sirve $F=ma$ con masa fija. Se usa el momento lineal horizontal del sistema completo: el recipiente y todo el líquido, también el que todavía no cayó.

**Por qué se conserva.** El plano no tiene fricción, y el peso y la normal son verticales. No hay fuerzas externas horizontales. Las fuerzas del choque entre el líquido y el recipiente son internas.

**Momento en el instante $t$.** Cayó una masa $\gamma t$ de líquido. El choque es perfectamente inelástico: ese líquido y el recipiente se mueven juntos con velocidad $\dot x$, y su masa es $m(t)=m_0+\gamma t$. El líquido que todavía cae no tiene velocidad horizontal y no aporta. Al inicio solo se movía el recipiente:

$$p=(m_0+\gamma t)\,\dot x=m_0v_0$$

**Ecuación de movimiento.** Se deriva respecto al tiempo con la regla del producto. El lado derecho es constante, y la derivada de $m_0+\gamma t$ es $\gamma$:

$$(m_0+\gamma t)\,\ddot x+\gamma\dot x=0$$

**Comprobación.** De la conservación sale $\dot x=\dfrac{m_0v_0}{m_0+\gamma t}$. En $t=0$ vale $v_0$ y luego baja: el recipiente frena porque debe poner en movimiento el líquido que recibe.

**Error común.** Escribir $m_0\ddot x=-\gamma\dot x$ deja fija la masa que se frena. Solo vale en el primer instante, cuando $\gamma t$ es mucho menor que $m_0$.
