---
title: Temperatura de una estrella con el doble de radio
topics: [cuantos]
paper: false
---
# pt
Uma estrela tem raio $R=2R_S$, onde $R_S$ é o raio do Sol. Se a potência emitida pela estrela é igual à potência emitida pelo Sol, qual a temperatura da estrela? Expresse a resposta em função da temperatura do Sol, $T_S$.

- [x] $T=\dfrac{T_S}{\sqrt2}$
- [ ] $T=\sqrt2T_S$
- [ ] $T=\dfrac{T_S}{4}$
- [ ] $T=4T_S$
- [ ] $T=T_S$

# es
Una estrella tiene radio $R=2R_S$, donde $R_S$ es el radio del Sol. Si la potencia que emite la estrella es igual a la que emite el Sol, ¿cuál es la temperatura de la estrella? Expresa la respuesta en función de la temperatura del Sol, $T_S$.

# pistas
1. Trata la estrella y el Sol como cuerpos negros y usa la ley de Stefan-Boltzmann.
2. La potencia total es $\sigma T^4$ por el área de la esfera.
3. Con potencias iguales, $R^2T^4$ es el mismo para las dos.

# errores

1. Invierte la relación. Con más área y más temperatura, la estrella emitiría 16 veces la potencia del Sol.
2. Compensa el área, que es 4 veces mayor, con $T$ en lugar de $T^4$.
3. Usa $T$ en lugar de $T^4$ y además invierte la relación. Una estrella más grande tiene que ser más fría para emitir lo mismo.
4. Con la misma temperatura emitiría 4 veces la potencia del Sol, porque tiene 4 veces su área.

# solución
Tratamos a las dos estrellas como cuerpos negros. La ley de Stefan-Boltzmann dice que cada unidad de área emite una potencia $\sigma T^4$, y la superficie de una esfera es $4\pi R^2$:

$$P=\sigma T^4\,(4\pi R^2)$$

**Las potencias son iguales.** Los factores $4\pi\sigma$ se cancelan:

$$R^2T^4=R_S^2T_S^4$$

**Despejamos $T$.** Dividimos entre $R^2$ y sacamos la raíz cuarta. La raíz cuarta de un cuadrado es una raíz cuadrada:

$$T^4=T_S^4\left(\frac{R_S}R\right)^2\quad\Rightarrow\quad T=T_S\sqrt{\frac{R_S}{R}}$$

**El resultado.** Con $R=2R_S$, $R_S/R=\frac12$:

$$T=\frac{T_S}{\sqrt2}$$

**Comprobación.** Con el doble de radio el área es 4 veces mayor. Y $T^4=T_S^4/4$ compensa justo ese 4. La estrella más grande debe ser más fría.

**Error común.** $T_S/4$ sale de compensar el área con $T$ en lugar de $T^4$.
