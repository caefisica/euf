---
notes:
  Potenciales termodinámicos: termodinámica/5-potenciales-termodinámicos
  Equilibrio de fases: termodinámica/7-equilibrio-de-fases
proofs:
  Relaciones de Maxwell: Thermodynamics/MaxwellRelations
---
## Ideas

- Cada potencial es la energía escrita con las variables que se controlan en el laboratorio.
- A temperatura y volumen fijos el sistema busca el mínimo de $F$. A temperatura y presión fijas, el de $G$.
- Las derivadas cruzadas de un potencial son iguales. De ahí salen las relaciones de Maxwell.

## Fórmulas

| Potencial | Diferencial |
| --- | --- |
| $U$ | $T\dd S-P\dd V+\mu\dd N$ |
| $H=U+PV$ | $T\dd S+V\dd P+\mu\dd N$ |
| $F=U-TS$ | $-S\dd T-P\dd V+\mu\dd N$ |
| $G=F+PV$ | $-S\dd T+V\dd P+\mu\dd N$ |

De cada fila se leen las derivadas. Por ejemplo, de $F$:

$$S=-\left(\frac{\partial F}{\partial T}\right)_V$$

$$P=-\left(\frac{\partial F}{\partial V}\right)_T$$

Relaciones de Maxwell más usadas:

$$\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial P}{\partial T}\right)_V$$

$$\left(\frac{\partial S}{\partial P}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_P$$

Energía y volumen:

$$\left(\frac{\partial U}{\partial V}\right)_T=T\left(\frac{\partial P}{\partial T}\right)_V-P$$

Es cero en un gas ideal, y $a/v^2$ en uno de Van der Waals.

Capacidades y coeficientes:

$$C_V=T\left(\frac{\partial S}{\partial T}\right)_V,\qquad C_P=T\left(\frac{\partial S}{\partial T}\right)_P$$

$$\alpha=\frac1V\left(\frac{\partial V}{\partial T}\right)_P$$

$$\kappa_T=-\frac1V\left(\frac{\partial V}{\partial P}\right)_T$$

$$C_P-C_V=\frac{TV\alpha^2}{\kappa_T}$$

Regla del ciclo:

$$\left(\frac{\partial x}{\partial y}\right)_z\left(\frac{\partial y}{\partial z}\right)_x\left(\frac{\partial z}{\partial x}\right)_y=-1$$

Dos fases en equilibrio tienen la misma $T$, la misma $P$ y el mismo $\mu$. A lo largo de la curva que las separa:

$$\frac{\dd P}{\dd T}=\frac L{T\,\Delta V}$$

Para una sustancia pura, $G=\mu N$.

## Cómo atacar un problema

1. Mira qué variables se mantienen fijas y elige el potencial que las tiene como propias.
2. Escribe su diferencial y lee de ahí la derivada que buscas.
3. Si aparece una derivada de $S$, cámbiala por una de $P$, $V$ y $T$ con Maxwell, o por una capacidad.
4. Si te dan $F(T,V)$, todo lo demás sale con derivadas.

## Cuidado

- Di siempre qué queda fijo. $(\partial U/\partial T)_V$ y $(\partial U/\partial T)_P$ son distintas.
- En otros sistemas cambia el término de trabajo: $-P\dd V$ pasa a ser $f\dd\ell$ en un hilo o $\sigma\dd A$ en una superficie.
- El hielo se contrae al fundirse. Por eso su curva de fusión tiene pendiente negativa.
