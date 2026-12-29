---
title: Radio de una estrella con el doble de temperatura
topics: [cuantos]
paper: false
---
# pt
Uma estrela tem temperatura $T=2T_S$, onde $T_S$ é a temperatura do Sol. Se a potência emitida pela estrela é igual à potência emitida pelo Sol, qual o raio da estrela? Expresse a resposta em função do raio do Sol, $R_S$.

- [x] $R=\dfrac{R_S}{4}$
- [ ] $R=4R_S$
- [ ] $R=\dfrac{R_S}{\sqrt2}$
- [ ] $R=\sqrt2R_S$
- [ ] $R=R_S$

# es
Una estrella tiene temperatura $T=2T_S$, donde $T_S$ es la temperatura del Sol. Si la potencia que emite la estrella es igual a la que emite el Sol, ¿cuál es el radio de la estrella? Expresa la respuesta en función del radio del Sol, $R_S$.

# pistas
1. Usa la ley de Stefan-Boltzmann para un cuerpo negro.
2. Al duplicar $T$, ¿cuántas veces crece la potencia por unidad de área?
3. El área de la esfera tiene que compensar ese factor, y el área va con $R^2$.

# errores

1. Invierte la relación. Una estrella más caliente emite más por área, así que necesita menos área, no más.
2. Confunde los exponentes. $T$ va como $1/\sqrt R$, pero $R$ va como $1/T^2$.
3. Confunde los exponentes y además invierte la relación. Una estrella más caliente tiene que ser más pequeña para emitir lo mismo.
4. Con el mismo radio emitiría $2^4=16$ veces la potencia del Sol.

# solución
Tratamos a las dos estrellas como cuerpos negros. La ley de Stefan-Boltzmann dice que cada unidad de área emite una potencia $\sigma T^4$, y la superficie de una esfera es $4\pi R^2$:

$$P=\sigma T^4\,(4\pi R^2)$$

**Las potencias son iguales.** Los factores $4\pi\sigma$ se cancelan:

$$R^2T^4=R_S^2T_S^4$$

**Despejamos $R$.** Dividimos entre $T^4$ y sacamos la raíz cuadrada:

$$R^2=R_S^2\left(\frac{T_S}T\right)^4\quad\Rightarrow\quad R=R_S\left(\frac{T_S}{T}\right)^2$$

**El resultado.** Con $T=2T_S$, $T_S/T=\frac12$:

$$R=R_S\left(\frac12\right)^2=\frac{R_S}{4}$$

**Comprobación.** Cada metro cuadrado emite $2^4=16$ veces más que en el Sol, y el área es $4^2=16$ veces menor. La potencia queda igual.

**Error común.** $R_S/\sqrt2$ sale de invertir la relación: $T$ va como $1/\sqrt R$, pero $R$ va como $1/T^2$.
