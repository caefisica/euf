---
notes:
  Segunda ley: termodinámica/4-segunda-ley
  Tercera ley: termodinámica/6-tercera-ley
  Entropía y flujo de calor: física-estadística/8a-entropía
---
## Ideas

- La entropía es una función de estado. Su cambio se calcula por cualquier camino reversible que una los dos estados, aunque el proceso real no lo sea.
- En un sistema aislado la entropía nunca baja. Se queda igual solo si el proceso es reversible.
- Cuenta de cuántas maneras microscópicas se puede dar el mismo estado que vemos.

## Fórmulas

$$\dd S=\frac{\delta Q_{\mathrm{rev}}}T$$

$$S=\kB\ln\Omega$$

Gas ideal:

$$\Delta S=nc_V\ln\frac{T_2}{T_1}+nR\ln\frac{V_2}{V_1}$$

$$\Delta S=nc_P\ln\frac{T_2}{T_1}-nR\ln\frac{P_2}{P_1}$$

Cuerpo de capacidad constante, fuente térmica y cambio de fase:

$$\Delta S=C\ln\frac{T_2}{T_1}$$

$$\Delta S=\frac QT,\qquad\Delta S=\frac{mL}T$$

Expansión libre de $V_1$ a $V_2$:

$$\Delta S=nR\ln\frac{V_2}{V_1}$$

Mezcla de dos gases ideales distintos, cada uno a la misma $T$ y $P$, con fracciones $x_1$ y $x_2$:

$$\Delta S=-nR\left(x_1\ln x_1+x_2\ln x_2\right)$$

Si los dos gases son el mismo, $\Delta S=0$.

Entropía a partir de probabilidades:

$$S=-\kB\sum_ip_i\ln p_i$$

Tercera ley: cuando $T\to0$, $S\to\kB\ln g_0$, donde $g_0$ es la degeneración del estado fundamental.

## Cómo atacar un problema

1. Separa el sistema del entorno. Calcula cada cambio por su lado y súmalos.
2. Si el proceso es irreversible, inventa uno reversible entre los mismos estados.
3. Para dos cuerpos que se ponen en contacto, halla antes la temperatura final con la conservación de la energía.
4. Revisa el signo del total: no puede salir negativo.

## Cuidado

- $Q=0$ no basta para que $\Delta S=0$. La expansión libre es adiabática y su entropía sube.
- La entropía de un cuerpo sí puede bajar, si la del entorno sube al menos lo mismo.
- Una fuente térmica gana $Q/T$ con su propia temperatura, no con la del cuerpo que toca.
