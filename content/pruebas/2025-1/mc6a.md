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

# solución
Los tres bloques se mueven con la misma aceleración $a$.

- **$m_2$ en la vertical:** no sube ni baja, así que $T=m_2g$.
- **$m_1$ en la horizontal:** solo actúa la tensión, así que $T=m_1a$.

Al igualar las dos tensiones,

$$a=\frac{m_2}{m_1}\,g$$

La fuerza externa $F$ acelera el conjunto completo:

$$F=(M+m_1+m_2)\,a=\frac{m_2}{m_1}(M+m_1+m_2)\,g$$

**Comprobación.** Si $m_1$ es muy pequeña, hace falta una aceleración enorme para que sostenga a $m_2$, y $F$ crece sin límite.
