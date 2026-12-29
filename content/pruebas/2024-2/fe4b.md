---
title: Atmósfera isotérmica bajo la gravedad
topics: [ensembles]
paper: true
---
# pt
Em primeira aproximação, a atmosfera terrestre pode ser tratada como um gás ideal (essencialmente nitrogênio) mantido a uma temperatura constante $T$. Desprezando a curvatura da Terra e a variação da força gravitacional com a altura, as partículas do gás, todas de massa $m$, estão sob a ação do potencial gravitacional

$$U=mgz,$$

onde $z$ é a coordenada na direção vertical. Qual é a energia potencial média por partícula?

*Integrais úteis*:

$$\int_0^\infty e^{-ax}\dd x=\frac1a,\qquad\int_0^\infty xe^{-ax}\dd x=\frac1{a^2}.$$

- [x] $\mean U=\kB T$.
- [ ] $\mean U=\kB T/2$.
- [ ] $\mean U=3\kB T$.
- [ ] $\mean U=3\kB T/2$.
- [ ] $\mean U=0$.

# es
En primera aproximación, la atmósfera terrestre se puede tratar como un gas ideal (esencialmente nitrógeno) a temperatura constante $T$. Si se desprecian la curvatura de la Tierra y la variación de la fuerza gravitatoria con la altura, las partículas del gas, todas de masa $m$, están bajo la acción del potencial gravitatorio

$$U=mgz,$$

donde $z$ es la coordenada en la dirección vertical. ¿Cuál es la energía potencial media por partícula?

*Integrales útiles*:

$$\int_0^\infty e^{-ax}\dd x=\frac1a,\qquad\int_0^\infty xe^{-ax}\dd x=\frac1{a^2}.$$

# pistas
1. La probabilidad de hallar una partícula a la altura $z$ es proporcional a $\ee^{-U/\kB T}$.
2. La altura media es $\mean z=\dfrac{\int_0^\infty z\,\ee^{-az}\dd z}{\int_0^\infty\ee^{-az}\dd z}$. ¿Cuánto vale $a$?
3. Usa las dos integrales del enunciado. Después, relaciona $\mean U$ con $\mean z$.

# errores

1. Aplica la equipartición. Ese valor es para energías cuadráticas en la coordenada, y $mgz$ es lineal.
2. Cuenta tres coordenadas. La energía potencial solo depende de $z$, que aporta un único $\kB T$.
3. Es la energía cinética media, no la potencial.
4. Las partículas solo están en $z\ge0$, así que la media es positiva. Solo sería cero con $T=0$.

# solución
El gas está en equilibrio a temperatura $T$, así que cada partícula sigue la distribución de Boltzmann. Se halla la altura media con ella, y después la energía.

**Distribución de alturas.** La energía de una partícula es la cinética más $mgz$. La cinética no depende de $z$: su factor es el mismo a cualquier altura y se cancela al normalizar. Queda

$$P(z)=C\,\ee^{-mgz/\kB T}=C\,\ee^{-az},\qquad a=\frac{mg}{\kB T}$$

La altura va de $z=0$, el suelo, hasta infinito.

**Normalización.** La probabilidad total es 1. Con la primera integral útil,

$$C\int_0^\infty\ee^{-az}\dd z=\frac Ca=1\quad\Rightarrow\quad C=a$$

**Altura media.** Con la segunda integral útil,

$$\mean z=\int_0^\infty z\,P(z)\dd z=a\int_0^\infty z\,\ee^{-az}\dd z=a\cdot\frac1{a^2}=\frac1a$$

$$\mean z=\frac{\kB T}{mg}$$

**Energía potencial media.** El factor $mg$ es constante y sale del promedio:

$$\mean U=mg\mean z=\kB T$$

**Comprobación.** El resultado no depende de $m$ ni de $g$: si la gravedad es más fuerte, las partículas quedan más abajo y el producto $mg\mean z$ no cambia.

**Error común.** Aplicar la equipartición y dar $\frac12\kB T$. Ese valor es para energías cuadráticas en la coordenada, y $mgz$ es lineal. El valor $\frac32\kB T$ es la energía cinética media.
