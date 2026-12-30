---
title: Dos bloques empujados con fricción
topics: [newton]
---

# pt

Considere os arranjos de dois blocos de massas $m_1$ e $m_2$ ($m_1<m_2$) ilustrados nas figuras abaixo. Os coeficientes de atrito cinético entre cada bloco e o chão são $\mu_1$ e $\mu_2$, respectivamente. A aceleração da gravidade é $g$. Na Figura 1, uma força horizontal $\vec F=F(x)\hat x$ atua no bloco $m_1$ e o conjunto se move sem movimento relativo entre os blocos.

![Figura 1: uma força F empurra o bloco m1, que empurra o bloco m2, os dois apoiados no chão. Figura 2: uma força f empurra o bloco m1, que carrega o bloco m2 sem que este toque o chão.](mc1-blocos.svg)

(a) Indique esquematicamente todas as forças atuando em cada bloco da Figura 1.

(b) Encontre a aceleração do bloco $m_1$ no caso da Figura 1. Dê sua resposta final em termos de $m_1$, $m_2$, $\mu_1$, $\mu_2$, $g$ e $F(x)$.

(c) Encontre a variação da energia cinética do arranjo da Figura 1 se a posição do bloco de massa $m_1$ variar de $x_1$ até $x_2$ ($x_2>x_1$) e se $F(x)=\alpha x$, onde $\alpha$ é uma constante positiva.

(d) Considere agora que ambos os conjuntos das Figuras 1 e 2 se movam instantaneamente com a mesma velocidade $v$ e que a potência dissipada por atrito no arranjo da Figura 2 seja o dobro da do arranjo da Figura 1. Encontre a razão $\mu_2/\mu_1$.

# es

Considera los dos arreglos de bloques de masas $m_1$ y $m_2$ ($m_1<m_2$) de las figuras. Los coeficientes de fricción cinética entre cada bloque y el suelo son $\mu_1$ y $\mu_2$, respectivamente. La aceleración de la gravedad es $g$. En la Figura 1, una fuerza horizontal $\vec F=F(x)\hat x$ actúa sobre el bloque $m_1$, y el conjunto se mueve sin movimiento relativo entre los bloques.

![Figura 1: una fuerza F empuja el bloque m1, que empuja el bloque m2, los dos apoyados en el suelo. Figura 2: una fuerza f empuja el bloque m1, que carga el bloque m2 sin que este toque el suelo.](mc1-blocos.svg)

(a) Dibuja un esquema con todas las fuerzas que actúan sobre cada bloque de la Figura 1.

(b) Halla la aceleración del bloque $m_1$ en el caso de la Figura 1. Da tu respuesta final en términos de $m_1$, $m_2$, $\mu_1$, $\mu_2$, $g$ y $F(x)$.

(c) Halla la variación de la energía cinética del arreglo de la Figura 1 si la posición del bloque de masa $m_1$ va de $x_1$ a $x_2$ ($x_2>x_1$) y $F(x)=\alpha x$, donde $\alpha$ es una constante positiva.

(d) Ahora los conjuntos de las Figuras 1 y 2 se mueven, en un instante, con la misma velocidad $v$. La potencia disipada por fricción en el arreglo de la Figura 2 es el doble que en el de la Figura 1. Halla la razón $\mu_2/\mu_1$.

# pistas

(a) Cada bloque toca el suelo y también al otro bloque. ¿Qué fuerza se hacen entre ellos?

(b) Los dos bloques tienen la misma aceleración. Al sumar sus ecuaciones, la fuerza de contacto desaparece.

(c) La variación de la energía cinética es el trabajo de la fuerza neta. $F$ cambia con $x$, así que hay que integrar.

(d) En la Figura 2, solo $m_1$ toca el suelo. ¿Cuánto vale su normal?

# resultados

(a) Tu esquema debe tener cinco fuerzas sobre $m_1$ y cuatro sobre $m_2$. Las dos fuerzas de contacto $C$ son iguales y opuestas.

![Fuerzas sobre cada bloque. Sobre m1: F hacia la derecha, contacto C y fricción f1 hacia la izquierda, normal N1 hacia arriba y peso m1 g hacia abajo. Sobre m2: contacto C hacia la derecha, fricción f2 hacia la izquierda, normal N2 hacia arriba y peso m2 g hacia abajo.](mc1-fuerzas.svg)

(b) $a=\dfrac{F(x)-(\mu_1m_1+\mu_2m_2)g}{m_1+m_2}$

(c) $\Delta K=\dfrac\alpha2(x_2^2-x_1^2)\allowbreak-(\mu_1m_1+\mu_2m_2)g(x_2-x_1)$

(d) $\dfrac{\mu_2}{\mu_1}=\dfrac{m_2-m_1}{2m_2}$

# solución

(a) **Sobre $m_1$.** Actúan la fuerza $\vec F$, el peso $m_1g$, la normal $N_1$, la fricción $f_1$ y el contacto $C$ con el otro bloque. El conjunto avanza hacia la derecha, así que la fricción apunta a la izquierda. El bloque $m_2$ también lo empuja hacia la izquierda.

**Sobre $m_2$.** Actúan el peso $m_2g$, la normal $N_2$, la fricción $f_2$ hacia la izquierda y el contacto $C$. Por la tercera ley de Newton, este $C$ tiene el mismo tamaño y apunta a la derecha. La fuerza $\vec F$ no actúa sobre $m_2$.

![Fuerzas sobre cada bloque. Sobre m1: F hacia la derecha, contacto C y fricción f1 hacia la izquierda, normal N1 hacia arriba y peso m1 g hacia abajo. Sobre m2: contacto C hacia la derecha, fricción f2 hacia la izquierda, normal N2 hacia arriba y peso m2 g hacia abajo.](mc1-fuerzas.svg)

(b) **Vertical.** Ningún bloque se acelera en vertical, así que $N_1=m_1g$ y $N_2=m_2g$. Las fricciones son:

$$f_1=\mu_1m_1g,\quad f_2=\mu_2m_2g$$

**Horizontal.** Los bloques se mueven juntos, con la misma aceleración $a$:

$$F(x)-C-\mu_1m_1g=m_1a$$

$$C-\mu_2m_2g=m_2a$$

Sumamos las dos ecuaciones y $C$ se cancela:

$$F(x)-(\mu_1m_1+\mu_2m_2)g=(m_1+m_2)a$$

$$a=\frac{F(x)-(\mu_1m_1+\mu_2m_2)g}{m_1+m_2}$$

(c) **Trabajo y energía.** La variación de la energía cinética del conjunto es el trabajo de las fuerzas externas. El contacto $C$ no suma, porque hace trabajos opuestos sobre los dos bloques:

$$\Delta K=\int_{x_1}^{x_2}\left[\alpha x-(\mu_1m_1+\mu_2m_2)g\right]dx$$

$$\begin{aligned}\Delta K={}&\frac\alpha2(x_2^2-x_1^2)\\&-(\mu_1m_1+\mu_2m_2)g(x_2-x_1)\end{aligned}$$

(d) **Figura 1.** La potencia que disipa la fricción es la fuerza por la velocidad:

$$P_1=(\mu_1m_1+\mu_2m_2)gv$$

**Figura 2.** El bloque $m_2$ va encima de $m_1$ y no toca el suelo. La normal del suelo sobre $m_1$ sostiene los dos pesos, $N=(m_1+m_2)g$:

$$P_2=\mu_1(m_1+m_2)gv$$

**Condición.** Ponemos $P_2=2P_1$ y dividimos entre $gv$:

$$\mu_1(m_1+m_2)=2\mu_1m_1+2\mu_2m_2$$

$$\mu_1(m_2-m_1)=2\mu_2m_2$$

$$\frac{\mu_2}{\mu_1}=\frac{m_2-m_1}{2m_2}$$

**Comprobación.** La razón es positiva solo si $m_1<m_2$, como dice el enunciado.
