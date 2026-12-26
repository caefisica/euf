---
notes:
  Ecuaciones de estado: termodinámica/1-ecuaciones-de-estado
  Energía interna: termodinámica/2-energía-interna
  Primera ley: termodinámica/3-primera-ley
---
## Ideas

- La energía interna cambia por calor y por trabajo. El cambio depende solo de los estados inicial y final. El calor y el trabajo dependen del camino.
- En un gas ideal la energía interna depende solo de la temperatura.
- El trabajo que hace el gas es el área bajo la curva en el diagrama $P$-$V$.

## Fórmulas

Aquí $W$ es el trabajo que hace el gas:

$$\Delta U=Q-W,\qquad W=\int P\,\dd V$$

Gas ideal:

$$PV=nRT=N\kB T$$

$$\Delta U=nc_V\Delta T,\qquad c_P-c_V=R$$

$$\gamma=\frac{c_P}{c_V}$$

| Gas | $c_V$ | $\gamma$ |
| --- | --- | --- |
| Monoatómico | $\frac32R$ | $\frac53$ |
| Diatómico, sin vibración | $\frac52R$ | $\frac75$ |

Procesos de un gas ideal:

| Proceso | $W$ | $Q$ |
| --- | --- | --- |
| Isocórico | $0$ | $nc_V\Delta T$ |
| Isobárico | $P\Delta V$ | $nc_P\Delta T$ |
| Isotérmico | $nRT\ln\frac{V_2}{V_1}$ | igual a $W$ |
| Adiabático | $-nc_V\Delta T$ | $0$ |

Adiabático y reversible:

$$PV^\gamma=\text{cte.},\qquad TV^{\gamma-1}=\text{cte.}$$

$$W=\frac{P_1V_1-P_2V_2}{\gamma-1}$$

Expansión libre: $Q=0$ y $W=0$. En un gas ideal la temperatura no cambia.

Entalpía, $H=U+PV$. A presión constante, $Q=\Delta H$.

Calor para cambiar la temperatura o la fase:

$$Q=mc\,\Delta T,\qquad Q=mL$$

Gas de Van der Waals, para un mol:

$$\left(P+\frac a{v^2}\right)(v-b)=RT$$

## Cómo atacar un problema

1. Dibuja el proceso en el plano $P$-$V$ y marca lo que se conoce de cada estado.
2. Halla las temperaturas con $PV=nRT$.
3. Calcula $\Delta U$ con las temperaturas, sin mirar el camino.
4. Calcula $W$ o $Q$, el que sea más fácil, y deja el otro a la primera ley.

## Cuidado

- Algunos textos llaman $W$ al trabajo hecho sobre el gas, y entonces $\Delta U=Q+W$. Lee el enunciado.
- $\Delta U=nc_V\Delta T$ vale en cualquier proceso de un gas ideal, no solo a volumen constante.
- $PV^\gamma$ constante pide que el proceso sea reversible además de adiabático. En la expansión libre no vale.
