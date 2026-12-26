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

# solución
A temperatura $T$, la distribución de alturas es $P(z)\propto\ee^{-mgz/\kB T}$. Con $a=mg/\kB T$,

$$\mean z=\frac{\displaystyle\int_0^\infty z\,\ee^{-az}\dd z}{\displaystyle\int_0^\infty\ee^{-az}\dd z}=\frac{1/a^2}{1/a}=\frac1a$$

$$\mean z=\frac{\kB T}{mg}$$

La energía potencial media es

$$\mean U=mg\mean z=\kB T$$

**Comprobación.** El resultado no depende de $m$ ni de $g$: si la gravedad es más fuerte, las partículas quedan más abajo y el producto $mg\mean z$ no cambia.

**Error común.** Aplicar la equipartición y dar $\frac12\kB T$. Ese valor es para energías cuadráticas en la coordenada, y $mgz$ es lineal. El valor $\frac32\kB T$ es la energía cinética media.
