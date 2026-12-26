---
notes:
  Principios fundamentales: mecánica-clásica/1-principios-fundamentales
---
## Ideas

- El centro de masa se mueve como una partícula con toda la masa, empujada solo por las fuerzas externas.
- Las fuerzas internas no cambian el momento total. Sí pueden cambiar la energía cinética.
- En un choque corto el momento se conserva aunque haya gravedad, porque el impulso de la gravedad en ese instante es despreciable.

## Fórmulas

$$\vec R=\frac1M\sum_im_i\vec r_i$$

$$M\ddot{\vec R}=\vec F_{\mathrm{ext}}$$

Energía cinética y momento angular se separan en dos partes:

$$K=\frac12MV^2+K_{\mathrm{rel}}$$

$$\vec L=M\vec R\times\vec V+\vec L_{\mathrm{rel}}$$

Para dos partículas, con $\mu=m_1m_2/(m_1+m_2)$ y $v$ la velocidad relativa:

$$K_{\mathrm{rel}}=\frac12\mu v^2$$

Un choque completamente inelástico pierde justo esa energía.

Choque elástico de frente contra un cuerpo en reposo:

$$v_1'=\frac{m_1-m_2}{m_1+m_2}\,v_1$$

$$v_2'=\frac{2m_1}{m_1+m_2}\,v_1$$

En todo choque elástico de frente la velocidad relativa solo cambia de signo. Con coeficiente de restitución $e$ queda multiplicada por $-e$.

Masa variable, con $\vec u$ la velocidad relativa al cuerpo de la masa que entra o sale:

$$m\frac{\dd\vec v}{\dd t}=\vec F_{\mathrm{ext}}+\vec u\,\frac{\dd m}{\dd t}$$

Cohete sin fuerzas externas, que expulsa gases con rapidez $u$ respecto de él:

$$v-v_0=u\ln\frac{m_0}{m}$$

## Cómo atacar un problema

1. Elige el sistema para que la fuerza desconocida sea interna.
2. Separa el movimiento en etapas: antes del choque, el choque y después. En cada una se conserva algo distinto.
3. Para cuerdas y cadenas, sigue el momento total: la fuerza externa es su derivada.
4. Si no hay fuerza externa horizontal, el centro de masa no se mueve en esa dirección si partió en reposo.

## Cuidado

- La energía no se conserva cuando una cadena cae y se detiene, o cuando algo se pega.
- $\vec\tau=\dd\vec L/\dd t$ vale respecto de un punto fijo o del centro de masa. Con otro punto en movimiento aparecen términos extra.
- Dos masas iguales en un choque elástico que no es de frente salen a $90°$ si una estaba en reposo.
