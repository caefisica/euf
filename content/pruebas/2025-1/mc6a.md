---
title: Fuerza para que tres bloques se muevan juntos
topics: [newton]
paper: false
---
# pt
Três blocos, de massas $M$, $m_1$ e $m_2$, estão dispostos conforme ilustrado na figura. Supondo que **NÃO** haja atrito entre quaisquer superfícies, determine o valor do módulo $F$ da força horizontal que deve ser aplicada ao bloco de massa $M$ para que não haja movimento relativo entre os blocos. Considere que a aceleração da gravidade tem módulo $g$ e é orientada verticalmente para baixo.

![O bloco M está no chão e é empurrado para a direita por F. O bloco m1 está em cima de M e se liga por um fio, que passa por uma polia, ao bloco m2, pendurado e encostado na face direita de M.](bloques.svg)

- [x] $F=\dfrac{m_2}{m_1}(M+m_1+m_2)\,g$
- [ ] $F=(M+m_1+m_2)\,g$
- [ ] $F=\dfrac{m_1}{m_2}(M+m_1+m_2)\,g$
- [ ] $F=\dfrac{m_1}{M}(M+m_1+m_2)\,g$
- [ ] $F=\dfrac{m_2}{M}(M+m_1+m_2)\,g$

# es
Tres bloques, de masas $M$, $m_1$ y $m_2$, están dispuestos como muestra la figura. Si **NO** hay fricción entre ninguna de las superficies, determina el módulo $F$ de la fuerza horizontal que se debe aplicar al bloque de masa $M$ para que no haya movimiento relativo entre los bloques. La aceleración de la gravedad tiene módulo $g$ y apunta verticalmente hacia abajo.

![El bloque M está en el piso y F lo empuja hacia la derecha. El bloque m1 está encima de M y se une por una cuerda, que pasa por una polea, al bloque m2, que cuelga apoyado en la cara derecha de M.](bloques.svg)

# pistas
1. Si nada se mueve respecto de lo demás, los tres bloques comparten la misma aceleración horizontal $a$, y $m_2$ no sube ni baja.
2. Mira $m_2$ en la vertical para hallar la tensión.
3. Sin fricción, la única fuerza horizontal sobre $m_1$ es la tensión. Eso fija $a$.

# errores

1. Supone que la aceleración es $g$. Eso solo ocurre si $m_1=m_2$, porque la cuerda da $m_1a=m_2g$.
2. Invierte las masas. La cuerda sostiene a $m_2$ y acelera a $m_1$: $a=\frac{m_2}{m_1}g$. Si $m_2$ fuera casi cero, esta opción daría una fuerza enorme.
3. No depende bien de $m_2$. Si $m_2$ fuera cero, no habría nada que sostener y bastaría $F=0$, pero esta opción da una fuerza distinta de cero.
4. Usa la tensión $m_2g$ para acelerar a $M$. El bloque que la cuerda jala hacia adelante es $m_1$.

# solución
No hay movimiento relativo, así que los tres bloques tienen la misma aceleración horizontal $a$ y ninguno se mueve en la vertical. Se aplica la segunda ley de Newton a cada parte. Suponemos una cuerda y una polea ideales, sin masa ni fricción, para que la tensión $T$ sea la misma en los dos extremos de la cuerda.

**Bloque $m_2$, en la vertical.** La tensión tira hacia arriba y el peso hacia abajo. La cara de $M$ lo empuja solo en la horizontal, porque no hay fricción. Como no sube ni baja,

$$T-m_2g=0\quad\Rightarrow\quad T=m_2g$$

**Bloque $m_1$, en la horizontal.** Sin fricción con $M$, la única fuerza horizontal es la tensión:

$$T=m_1a$$

**La aceleración.** Se igualan las dos expresiones de $T$:

$$m_1a=m_2g\quad\Rightarrow\quad a=\frac{m_2}{m_1}\,g$$

**El conjunto, en la horizontal.** La tensión y las fuerzas de contacto entre los bloques son internas y se cancelan de a pares. El piso no tiene fricción, así que la única fuerza externa horizontal es $F$:

$$F=(M+m_1+m_2)\,a=\frac{m_2}{m_1}(M+m_1+m_2)\,g$$

**Comprobación.** Si $m_1$ es muy pequeña, hace falta una aceleración enorme para que sostenga a $m_2$, y $F$ crece sin límite.
