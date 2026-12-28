---
notes:
  Fuerzas centrales: mecánica-analítica/7-fuerzas-centrales
proofs:
  Momento angular y plano del movimiento en una fuerza central: AnalyticalMechanics/CentralForce
---
## Ideas

- Una fuerza central no hace torque respecto del centro. Por eso $\vec L$ se conserva, el movimiento queda en un plano y el radio barre áreas iguales en tiempos iguales.
- El problema se reduce a una dimensión: la partícula se mueve en $r$ con un potencial efectivo.
- La forma de la órbita la decide la energía. El tamaño del eje mayor también.

## Fórmulas

Momento angular y energía:

$$L=mr^2\dot\theta$$

$$E=\frac12m\dot r^2+U_{\mathrm{ef}}(r)$$

$$U_{\mathrm{ef}}=U(r)+\frac{L^2}{2mr^2}$$

La órbita circular está donde $U_{\mathrm{ef}}'(r_0)=0$. Es estable si $U_{\mathrm{ef}}''(r_0)>0$, y al perturbarla el radio oscila con

$$\omega_r=\sqrt{\frac{U_{\mathrm{ef}}''(r_0)}{m}}$$

Gravitación, con $U=-GMm/r$:

$$v_{\mathrm{circ}}=\sqrt{\frac{GM}{r}},\qquad v_{\mathrm{esc}}=\sqrt{\frac{2GM}{r}}$$

Órbita elíptica con semieje mayor $a$:

$$E=-\frac{GMm}{2a}$$

$$T^2=\frac{4\pi^2}{GM}\,a^3$$

$$r=\frac{a(1-e^2)}{1+e\cos\theta}$$

El punto más cercano está en $a(1-e)$ y el más lejano en $a(1+e)$.

| Energía | Órbita |
| --- | --- |
| Mínima | Círculo |
| $E<0$ | Elipse |
| $E=0$ | Parábola |
| $E>0$ | Hipérbola |

Dentro de una esfera uniforme de radio $R$ solo atrae la masa interior, y $g$ crece como $r$. Dentro de una cáscara esférica $g=0$.

Dos cuerpos: usa la masa reducida $\mu=m_1m_2/(m_1+m_2)$ y la coordenada relativa. En la tercera ley entra $M=m_1+m_2$.

## Cómo atacar un problema

1. Escribe $E$ y $L$ en los dos puntos que compara el enunciado e iguala.
2. En el punto más cercano y en el más lejano la velocidad es perpendicular al radio: $r_1v_1=r_2v_2$.
3. Para una órbita circular con cualquier fuerza, empieza por $mv^2/r=|F(r)|$.

## Cuidado

- En una órbita circular, $K=-E$ y $U=2E$. Un satélite que pierde energía baja y va más rápido.
- Con $U\propto r^n$, el teorema del virial da $2\mean{K}=n\mean{U}$.
- Las órbitas acotadas solo se cierran siempre para $U\propto-1/r$ y $U\propto r^2$.
