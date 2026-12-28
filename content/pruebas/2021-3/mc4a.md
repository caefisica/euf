---
title: Escape de un planeta con el doble de radio
topics: [gravitacion]
paper: false
---
# pt
Considere um planeta esférico e com uma distribuição uniforme de massa. Este planeta possui $R=2R_0$ e $M=M_0$ em que $R_0$ e $M_0$ correspondem ao raio e à massa da Terra, respectivamente. A velocidade mínima para que uma partícula lançada a partir de sua superfície escape deste planeta é (quando escrita em termos da aceleração da gravidade $g_0$ na superfície da Terra):

- [x] $\sqrt{R_0g_0}$
- [ ] $2\sqrt{R_0g_0}$
- [ ] $\sqrt{2R_0g_0}$
- [ ] $\sqrt{R_0g_0}/2$
- [ ] $2\sqrt{2R_0g_0}$

# es
Considera un planeta esférico con una distribución uniforme de masa. Este planeta tiene $R=2R_0$ y $M=M_0$, donde $R_0$ y $M_0$ son el radio y la masa de la Tierra, respectivamente. La velocidad mínima para que una partícula lanzada desde su superficie escape de este planeta es (escrita en términos de la aceleración de la gravedad $g_0$ en la superficie de la Tierra):

# pistas
1. Con la velocidad mínima, la partícula llega al infinito con velocidad cero. ¿Cuánto vale entonces su energía total?
2. Iguala la energía cinética inicial a $GMm/R$, con los datos de este planeta.
3. Para eliminar $GM_0$, usa la gravedad en la superficie de la Tierra: $g_0=GM_0/R_0^2$.

# solución
Después del lanzamiento solo actúa la gravedad, que es conservativa. La energía mecánica se conserva.

**La condición de escape.** La partícula escapa si llega al infinito. Con la velocidad mínima llega justo sin velocidad. En el infinito la energía potencial $-GMm/r$ también es cero, así que la energía total es cero. En la superficie, $r=R$:

$$\frac12mv^2-\frac{GMm}{R}=0$$

La masa $m$ de la partícula se cancela:

$$v^2=\frac{2GM}{R}\quad\Rightarrow\quad v=\sqrt{\frac{2GM}{R}}$$

**Los datos de este planeta.** Con $M=M_0$ y $R=2R_0$ el $2$ se cancela:

$$v=\sqrt{\frac{2GM_0}{2R_0}}=\sqrt{\frac{GM_0}{R_0}}$$

**En términos de $g_0$.** En la superficie de la Tierra, el peso de un cuerpo es la atracción gravitatoria:

$$mg_0=\frac{GM_0m}{R_0^2}\quad\Rightarrow\quad GM_0=g_0R_0^2$$

Al reemplazar,

$$v=\sqrt{\frac{g_0R_0^2}{R_0}}=\sqrt{R_0g_0}$$

**Comprobación.** La velocidad de escape de la Tierra es $\sqrt{2R_0g_0}$. Con $R_0=6{,}4\times10^6\un m$ y $g_0=9{,}8\un{m/s^2}$ son unos $11\un{km/s}$. En este planeta es $\sqrt2$ veces menor, unos $8\un{km/s}$. Tiene sentido: con la misma masa, la partícula parte de más lejos del centro y está menos atada.

**Error común.** Responder $\sqrt{2R_0g_0}$, la velocidad de escape de la Tierra. También se puede usar $\sqrt{2gR}$, pero con la gravedad de este planeta, $g=GM_0/(2R_0)^2=g_0/4$. Entonces $\sqrt{2(g_0/4)(2R_0)}=\sqrt{R_0g_0}$.
