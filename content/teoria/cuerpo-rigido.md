---
notes:
  Rotaciones y momento angular: mecánica-analítica/6-rotaciones-y-momento-angular
---
## Ideas

- El movimiento de un cuerpo rígido es la traslación del centro de masa más una rotación alrededor de él.
- El momento de inercia mide cuán lejos del eje está la masa. Cambia con el eje.
- Rodar sin deslizar es un vínculo entre $v$ y $\omega$. La fricción que lo mantiene es estática y no gasta energía.

## Fórmulas

$$I=\int\rho^2\,\dd m$$

Ejes paralelos, con $d$ la distancia al eje que pasa por el centro de masa:

$$I=I_{\mathrm{cm}}+Md^2$$

Para una figura plana, $I_z=I_x+I_y$.

| Cuerpo, eje por el centro | $I_{\mathrm{cm}}$ |
| --- | --- |
| Aro | $MR^2$ |
| Disco o cilindro | $\frac12MR^2$ |
| Esfera maciza | $\frac25MR^2$ |
| Cáscara esférica | $\frac23MR^2$ |
| Varilla de largo $L$ | $\frac1{12}ML^2$ |

Dinámica alrededor de un eje fijo o del centro de masa:

$$\tau=I\alpha$$

$$K=\frac12Mv_{\mathrm{cm}}^2+\frac12I_{\mathrm{cm}}\omega^2$$

Rodar sin deslizar: $v_{\mathrm{cm}}=\omega R$. Con $I_{\mathrm{cm}}=\beta MR^2$, al bajar por un plano inclinado

$$a=\frac{g\sen\theta}{1+\beta}$$

El de menor $\beta$ llega primero, sin importar la masa ni el radio.

En tres dimensiones, $\vec L=\mathbf I\,\vec\omega$. Con ejes principales, las ecuaciones de Euler son

$$I_1\dot\omega_1=(I_2-I_3)\,\omega_2\omega_3+\tau_1$$

y las otras dos salen al rotar los índices.

Trompo que gira rápido, con el centro de masa a una distancia $d$ del apoyo:

$$\Omega_{\mathrm{prec}}=\frac{Mgd}{I\omega}$$

## Cómo atacar un problema

1. Para rodar sin deslizar, la energía da la velocidad en una línea. La fuerza de fricción sale después, de $\tau=I\alpha$.
2. Toma los torques respecto del punto donde actúan las fuerzas que no conoces.
3. En un choque con un cuerpo que gira, conserva $L$ respecto del eje. El momento lineal no se conserva, porque el eje empuja.
4. Si un cuerpo patina y después rueda, $L$ respecto de un punto del suelo se conserva todo el tiempo.

## Cuidado

- La fricción en el rodamiento puede apuntar hacia adelante, hacia atrás o ser cero. Depende de qué empuja.
- $\vec L$ y $\vec\omega$ solo son paralelos cuando el giro es alrededor de un eje principal.
- El giro alrededor del eje con momento de inercia intermedio es inestable.
