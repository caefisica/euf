---
notes:
  El gas ideal con niveles cuánticos: física-estadística/9-gas-ideal
---
## Ideas

- Dos partículas idénticas no se pueden distinguir, ni siquiera en principio. Al intercambiarlas, el estado solo puede quedar igual o cambiar de signo.
- Las de espín entero son bosones y su estado es simétrico. Las de espín semientero son fermiones y su estado es antisimétrico.
- Dos fermiones no pueden ocupar el mismo estado. Es el principio de Pauli.

## Fórmulas

Dos partículas en los estados $a$ y $b$, distintos:

$$\psi_\pm=\frac{\psi_a(1)\psi_b(2)\pm\psi_b(1)\psi_a(2)}{\sqrt2}$$

con $+$ para bosones y $-$ para fermiones.

Para $N$ fermiones, un determinante de Slater. Con tres:

$$\Psi=\frac1{\sqrt{3!}}\begin{vmatrix}\psi_a(1)&\psi_b(1)&\psi_c(1)\\\psi_a(2)&\psi_b(2)&\psi_c(2)\\\psi_a(3)&\psi_b(3)&\psi_c(3)\end{vmatrix}$$

Con espín, la simetría es la del producto completo. Para dos electrones:

| Espín | Parte espacial |
| --- | --- |
| Singlete, $s=0$, antisimétrico | simétrica |
| Triplete, $s=1$, simétrico | antisimétrica |

Cuántos estados hay para dos partículas en $g$ estados:

| Partículas | Estados |
| --- | --- |
| Distinguibles | $g^2$ |
| Bosones | $g(g+1)/2$ |
| Fermiones | $g(g-1)/2$ |

Distancia entre las partículas, comparada con partículas distinguibles: en la parte espacial simétrica están más juntas en promedio, y en la antisimétrica más separadas.

$$\mean{(x_1-x_2)^2}_\pm=\mean{(x_1-x_2)^2}_{\mathrm d}\mp2|\langle a|x|b\rangle|^2$$

Energía de la separación entre singlete y triplete: viene de la integral de intercambio. En el helio, el triplete queda por debajo del singlete de la misma configuración.

## Cómo atacar un problema

1. Halla los niveles de una sola partícula.
2. Reparte las partículas: los bosones caben todos en el más bajo, y en cada nivel espacial caben dos electrones con espines opuestos.
3. Suma las energías y cuenta los estados con cuidado para la degeneración.
4. Si la fuerza no depende del espín, combina la parte espacial y la de espín según la tabla.

## Cuidado

- "Antisimétrico" se refiere al estado completo. Dos electrones pueden tener la misma parte espacial si su espín es singlete.
- La fuerza entre las partículas puede ser cero y aun así aparece una correlación, solo por la simetría.
- Un átomo es un bosón si su número total de protones, neutrones y electrones es par.
