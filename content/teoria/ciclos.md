---
notes:
  Segunda ley: termodinámica/4-segunda-ley
  Primera ley: termodinámica/3-primera-ley
---
## Ideas

- En un ciclo la energía interna vuelve a su valor. El trabajo neto es el calor que entra menos el que sale.
- Ninguna máquina entre dos temperaturas rinde más que una reversible. Todas las reversibles rinden lo mismo.
- El calor no pasa solo de un cuerpo frío a uno caliente.

## Fórmulas

Con $Q_q$ el calor que entra de la fuente caliente y $Q_f$ el que sale a la fría, ambos positivos:

$$W=Q_q-Q_f$$

$$\eta=\frac W{Q_q}=1-\frac{Q_f}{Q_q}$$

Límite de Carnot:

$$\eta\le1-\frac{T_f}{T_q}$$

En una máquina reversible:

$$\frac{Q_f}{Q_q}=\frac{T_f}{T_q}$$

Refrigerador y bomba de calor:

$$\frac{Q_f}W\le\frac{T_f}{T_q-T_f}$$

$$\frac{Q_q}W\le\frac{T_q}{T_q-T_f}$$

Desigualdad de Clausius para cualquier ciclo, con el calor positivo cuando entra:

$$\oint\frac{\delta Q}T\le0$$

La igualdad vale si el ciclo es reversible.

Ciclo de Carnot: dos isotermas y dos adiabáticas. En el plano $T$-$S$ es un rectángulo, y su área es el trabajo.

Ciclo Otto, con razón de compresión $r=V_{\max}/V_{\min}$:

$$\eta=1-\frac1{r^{\gamma-1}}$$

Trabajo máximo entre dos cuerpos iguales de capacidad $C$, a $T_1$ y $T_2$: la temperatura final es $\sqrt{T_1T_2}$ y

$$W_{\max}=C\left(T_1+T_2-2\sqrt{T_1T_2}\right)$$

## Cómo atacar un problema

1. Haz una tabla con $P$, $V$ y $T$ en cada vértice.
2. Calcula $Q$ en cada tramo y mira su signo. Solo los positivos cuentan en $Q_q$.
3. El trabajo neto es el área que encierra el ciclo en el plano $P$-$V$, o la suma de todos los calores.
4. Compara el resultado con el límite de Carnot entre la temperatura más alta y la más baja.

## Cuidado

- Las temperaturas van en kelvin.
- El ciclo hace trabajo positivo si se recorre como las agujas del reloj en el plano $P$-$V$. Al revés es un refrigerador.
- El rendimiento de un refrigerador puede ser mayor que uno. No viola nada.
