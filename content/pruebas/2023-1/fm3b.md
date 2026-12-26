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

# solución
Un cuerpo negro esférico emite

$$P=\sigma T^4\,(4\pi R^2)$$

Si las potencias son iguales, $R^2T^4=R_S^2T_S^4$, y entonces

$$R=R_S\left(\frac{T_S}{T}\right)^2=\frac{R_S}{4}$$

**Comprobación.** Cada metro cuadrado emite $2^4=16$ veces más que en el Sol, y el área es $4^2=16$ veces menor. La potencia queda igual.

**Error común.** $R_S/\sqrt2$ sale de invertir la relación: $T$ va como $1/\sqrt R$, pero $R$ va como $1/T^2$.
