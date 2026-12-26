---
notes:
  Enlace químico: estado-sólido/6-enlace-químico
  Electrones libres: estado-sólido/1-electrones-libres
  Bandas de energía: estado-sólido/3-bandas-de-energía
  Semiconductores: estado-sólido/9-semiconductores
---
## Ideas

- Los electrones de una molécula se mueven mucho más rápido que los núcleos. Su energía, a cada distancia $R$, hace de potencial para los núcleos.
- Hay enlace si la energía total tiene un mínimo por debajo de la energía de los átomos separados.
- En un sólido los niveles atómicos se abren en bandas. El sólido conduce si la última banda quedó a medio llenar.

## Fórmulas

Tres escalas de energía en una molécula:

| Movimiento | Energía típica |
| --- | --- |
| Electrónico | algunos eV |
| Vibración | décimas de eV |
| Rotación | milésimas de eV |

Rotación de una molécula de dos átomos, con masa reducida $\mu$:

$$E_J=\frac{\hbar^2}{2I}J(J+1),\qquad I=\mu R_0^2$$

Cada nivel tiene $2J+1$ estados. Al absorber luz $J\to J+1$, y las líneas quedan separadas por $\hbar^2/I$.

Vibración:

$$E_v=\hbar\omega\left(v+\frac12\right),\qquad\omega=\sqrt{\frac K\mu}$$

con $K=U''(R_0)$. La energía de disociación se mide desde $v=0$, no desde el fondo del pozo.

Molécula de un electrón y dos núcleos: la combinación simétrica acumula carga entre los núcleos y enlaza. La antisimétrica tiene un nodo en el medio y no enlaza.

Electrones libres en un metal, a temperatura cero:

$$E_F=\frac{\hbar^2}{2m}(3\pi^2n)^{2/3}$$

$$\mean E=\frac35E_F$$

Semiconductor con banda prohibida $E_g$:

$$n_i\propto T^{3/2}\,\ee^{-E_g/2\kB T}$$

Absorbe luz si $hf\ge E_g$.

| Sólido | Bandas |
| --- | --- |
| Metal | la última banda está llena a medias |
| Semiconductor | llena, con $E_g$ de alrededor de 1 eV |
| Aislante | llena, con $E_g$ de varios eV |

Masa efectiva de un electrón en una banda:

$$m^*=\frac{\hbar^2}{E''(k)}$$

## Cómo atacar un problema

1. De la curva $E(R)$, lee el mínimo (distancia de equilibrio), su profundidad (disociación) y su curvatura (vibración).
2. Al cambiar un isótopo cambia $\mu$ y no la curva. La frecuencia de vibración va como $\mu^{-1/2}$ y la constante de rotación como $\mu^{-1}$.
3. Compara $\kB T\approx0{,}025\un{eV}$ a temperatura ambiente con cada escala. La rotación está excitada y la vibración casi nunca.

## Cuidado

- Una molécula de dos átomos iguales no tiene dipolo, así que no absorbe luz al rotar ni al vibrar.
- Al calentar, la resistencia de un metal sube y la de un semiconductor baja.
- Con impurezas donoras se agregan electrones (tipo n). Con aceptoras se agregan huecos (tipo p).
