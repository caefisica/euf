---
title: Atmósfera isotérmica bajo la gravedad
topics: [ensembles]
paper: true
---
# pt
Em primeira aproximação, a atmosfera terrestre pode ser tratada como um gás ideal (essencialmente nitrogênio) mantido a uma temperatura constante $T$. Desprezando a curvatura da Terra e a variação da força gravitacional com a altura, as partículas do gás, todas de massa $m$, estão sob a ação do potencial gravitacional

$$U=mgz,$$

onde $z$ é a coordenada na direção vertical. Qual é a altura média das partículas?

*Integrais úteis*:

$$\int_0^\infty e^{-ax}\dd x=\frac1a,\qquad\int_0^\infty xe^{-ax}\dd x=\frac1{a^2}.$$

- [x] $\mean z=\dfrac{\kB T}{mg}$.
- [ ] $\mean z=\dfrac{\kB T}{2mg}$.
- [ ] $\mean z=\dfrac{3\kB T}{mg}$.
- [ ] $\mean z=\dfrac{3\kB T}{2mg}$.
- [ ] $\mean z=0$.

# es
En primera aproximación, la atmósfera terrestre se puede tratar como un gas ideal (esencialmente nitrógeno) a temperatura constante $T$. Si se desprecian la curvatura de la Tierra y la variación de la fuerza gravitatoria con la altura, las partículas del gas, todas de masa $m$, están bajo la acción del potencial gravitatorio

$$U=mgz,$$

donde $z$ es la coordenada en la dirección vertical. ¿Cuál es la altura media de las partículas?

*Integrales útiles*:

$$\int_0^\infty e^{-ax}\dd x=\frac1a,\qquad\int_0^\infty xe^{-ax}\dd x=\frac1{a^2}.$$

# pistas
1. La probabilidad de hallar una partícula a la altura $z$ es proporcional a $\ee^{-U/\kB T}$.
2. La altura media es $\mean z=\dfrac{\int_0^\infty z\,\ee^{-az}\dd z}{\int_0^\infty\ee^{-az}\dd z}$. ¿Cuánto vale $a$?
3. Usa las dos integrales del enunciado.

# errores

1. Aplica la equipartición, $mg\mean z=\frac12\kB T$. Ese valor es para energías cuadráticas en la coordenada, y $mgz$ es lineal.
2. Cuenta tres coordenadas. La energía potencial solo depende de $z$, que aporta un único $\kB T$.
3. Iguala $mg\mean z$ a $\frac32\kB T$, que es la energía cinética media.
4. Las partículas solo están en $z\ge0$, así que la media es positiva. Solo sería cero con $T=0$.

# solución
El gas está en equilibrio a temperatura $T$, así que vale la distribución de Boltzmann: la probabilidad de un estado de energía $E$ es proporcional a $\ee^{-E/\kB T}$, donde $\kB$ es la constante de Boltzmann.

**Distribución de alturas.** El gas es ideal, así que cada partícula se trata por separado. Su energía es la cinética más la potencial, y la exponencial de una suma es un producto:

$$\ee^{-E/\kB T}=\ee^{-p^2/2m\kB T}\;\ee^{-mgz/\kB T}$$

El primer factor no depende de $z$. Al sumar sobre todos los momentos $\vec p$ da una constante, la misma a cualquier altura. Queda

$$P(z)=N\,\ee^{-az},\qquad a=\frac{mg}{\kB T}$$

**Normalización.** La partícula está a alguna altura entre $z=0$, el suelo, e infinito. La probabilidad total es 1, y con la primera integral del enunciado

$$1=\int_0^\infty P(z)\dd z=N\int_0^\infty\ee^{-az}\dd z=\frac Na$$

$$N=a$$

**Altura media.** Es el promedio de $z$ con esa distribución. Con la segunda integral del enunciado,

$$\mean z=\int_0^\infty z\,P(z)\dd z=a\int_0^\infty z\,\ee^{-az}\dd z$$

$$\mean z=a\cdot\frac1{a^2}=\frac1a$$

Se reemplaza $a=mg/\kB T$:

$$\mean z=\frac{\kB T}{mg}$$

**Comprobación.** Para el nitrógeno, $m\approx4{,}7\times10^{-26}\ \mathrm{kg}$. Con $T=290\ \mathrm K$ sale $\mean z\approx8{,}7\ \mathrm{km}$, la escala conocida de la atmósfera.

**Error común.** Aplicar la equipartición y dar $\kB T/2mg$. El término $\frac12\kB T$ vale para energías cuadráticas en la coordenada, y $mgz$ es lineal.
