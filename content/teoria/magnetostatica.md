---
notes:
  Análisis vectorial: electromagnetismo/1-análisis-vectorial
---
## Ideas

- Las corrientes producen campo magnético. Sus líneas se cierran sobre sí mismas, porque no hay cargas magnéticas.
- La ley de Ampère cumple el papel de la ley de Gauss: vale siempre con corrientes estacionarias, pero solo da el campo cuando hay simetría.
- La fuerza magnética es perpendicular a la velocidad. Desvía la carga y no cambia su energía.

## Fórmulas

$$\vec F=q(\vec E+\vec v\times\vec B)$$

$$\dd\vec F=I\,\dd\vec\ell\times\vec B$$

$$\dd\vec B=\frac{\mu_0I}{4\pi}\frac{\dd\vec\ell\times\hat r}{r^2}$$

$$\oint\vec B\cdot\dd\vec\ell=\mu_0I_{\mathrm{enc}}$$

$$\vec B=\nabla\times\vec A$$

| Fuente | Campo |
| --- | --- |
| Cable recto largo | $\dfrac{\mu_0I}{2\pi r}$ |
| Dentro de un cable de radio $R$ | $\dfrac{\mu_0Ir}{2\pi R^2}$ |
| Centro de una espira | $\dfrac{\mu_0I}{2R}$ |
| Eje de una espira | $\dfrac{\mu_0IR^2}{2(R^2+z^2)^{3/2}}$ |
| Solenoide largo | $\mu_0nI$ |
| Toroide de $N$ vueltas | $\dfrac{\mu_0NI}{2\pi r}$ |
| Plano con corriente $K$ | $\dfrac{\mu_0K}2$ |

Un arco de ángulo $\theta$ da en su centro la fracción $\theta/2\pi$ del campo de la espira. Un tramo recto que apunta al centro no aporta.

Movimiento en un campo uniforme:

$$r=\frac{mv_\perp}{|q|B},\qquad\omega=\frac{|q|B}m$$

Cables paralelos: se atraen si las corrientes van en el mismo sentido.

$$\frac F\ell=\frac{\mu_0I_1I_2}{2\pi d}$$

Dipolo magnético:

$$\vec m=I\vec A,\qquad\vec\tau=\vec m\times\vec B$$

$$U=-\vec m\cdot\vec B$$

Para una carga que gira, $\vec m=\dfrac q{2m_q}\vec L$, con $m_q$ su masa.

## Cómo atacar un problema

1. Dibuja las líneas de $\vec B$ con la mano derecha antes de calcular.
2. Con simetría, elige un camino de Ampère donde $B$ sea constante o perpendicular.
3. Un cuerpo cargado que gira equivale a anillos de corriente $\dd I=\omega\,\dd q/2\pi$.
4. Un hueco en un cable es el cable completo más otro con corriente opuesta. Con ejes paralelos, el campo dentro del hueco es uniforme.

## Cuidado

- Un campo uniforme no empuja a una espira cerrada: solo la hace girar.
- Entre $\vec E$ y $\vec B$ cruzados, pasa recta la carga con $v=E/B$, tenga el signo que tenga.
- Si el campo eléctrico cambia con el tiempo, a Ampère le falta la corriente de desplazamiento.
