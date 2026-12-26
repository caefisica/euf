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

# solución
A temperatura $T$, la distribución de alturas es $P(z)\propto\ee^{-mgz/\kB T}$. Con $a=mg/\kB T$,

$$\mean z=\frac{\displaystyle\int_0^\infty z\,\ee^{-az}\dd z}{\displaystyle\int_0^\infty\ee^{-az}\dd z}=\frac{1/a^2}{1/a}=\frac1a$$

$$\mean z=\frac{\kB T}{mg}$$

**Comprobación.** Para el nitrógeno, $m\approx4{,}7\times10^{-26}\ \mathrm{kg}$. Con $T=290\ \mathrm K$ sale $\mean z\approx8{,}7\ \mathrm{km}$, la escala conocida de la atmósfera.

**Error común.** Aplicar la equipartición y dar $\kB T/2mg$. El término $\frac12\kB T$ vale para energías cuadráticas en la coordenada, y $mgz$ es lineal.
