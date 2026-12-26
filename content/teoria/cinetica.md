---
notes:
  Variables aleatorias continuas: física-estadística/2-variables-aleatorias-continuas
  Ecuaciones de estado: termodinámica/1-ecuaciones-de-estado
---
## Ideas

- La presión de un gas viene de los choques de sus moléculas con la pared. La temperatura mide su energía cinética media.
- Cada componente de la velocidad sigue una gaussiana centrada en cero. La rapidez no, porque hay más velocidades posibles cuanto mayor es la rapidez.

## Fórmulas

$$PV=\frac13Nm\mean{v^2}$$

$$\frac12m\mean{v^2}=\frac32\kB T$$

Distribución de una componente:

$$g(v_x)=\sqrt{\frac m{2\pi\kB T}}\,\ee^{-mv_x^2/2\kB T}$$

Distribución de la rapidez, de Maxwell:

$$f(v)=4\pi\left(\frac m{2\pi\kB T}\right)^{3/2}v^2\,\ee^{-mv^2/2\kB T}$$

Rapidez más probable, media y cuadrática media, de menor a mayor:

$$v_p=\sqrt{\frac{2\kB T}m}$$

$$\mean v=\sqrt{\frac{8\kB T}{\pi m}}$$

$$v_{\mathrm{rms}}=\sqrt{\frac{3\kB T}m}$$

Equipartición: cada término cuadrático en la energía aporta $\frac12\kB T$ por molécula.

Choques con la pared, por área y por tiempo, con $n=N/V$:

$$\Phi=\frac14n\mean v=\frac P{\sqrt{2\pi m\kB T}}$$

Camino libre medio, con moléculas de diámetro $d$:

$$\lambda=\frac1{\sqrt2\,\pi d^2n}$$

Atmósfera a temperatura constante:

$$n(z)=n_0\,\ee^{-mgz/\kB T}$$

Integrales útiles:

$$\int_{-\infty}^\infty\ee^{-ax^2}\dd x=\sqrt{\frac\pi a}$$

$$\int_{-\infty}^\infty x^2\ee^{-ax^2}\dd x=\frac12\sqrt{\frac\pi{a^3}}$$

## Cómo atacar un problema

1. Decide si preguntan por una componente, por la rapidez o por la energía. Cada una tiene su distribución.
2. Para un promedio, usa la simetría antes de integrar: $\mean{v_x}=0$ y $\mean{v_x^2}=\frac13\mean{v^2}$.
3. Para comparar gases, basta la proporción $v\propto\sqrt{T/m}$.
4. En un recipiente con un agujero pequeño, el número de moléculas cae como una exponencial si $T$ es constante.

## Cuidado

- En la fórmula va la masa de una molécula. Con masa molar, cambia $\kB$ por $R$.
- Las moléculas que escapan por un agujero son más rápidas que el promedio: su energía media es $2\kB T$, no $\frac32\kB T$.
- $\mean{v^2}$ no es $\mean v^2$.
