---
title: Cuatro afirmaciones de termodinámica
topics: [ciclos, entropia, procesos]
paper: false
---
# pt
Considere as afirmativas abaixo:

i. Considerando $C_V$ e $C_p$ respectivamente as capacidades térmicas molares a volume e a pressão constante para um gás ideal monoatômico, então $C_p-C_V=R$, enquanto que para um líquido $C_p-C_V=2R$ e para um sólido $C_p-C_V=3R$.

ii. Num diagrama $P-V$, isotermas jamais se interceptam, e o mesmo vale para as adiabatas. Neste tipo de diagrama, adiabatas podem interceptar várias isotermas.

iii. A eficiência máxima possível para uma máquina térmica operando entre dois reservatórios térmicos, um à temperatura de 100 °C e o outro à temperatura de 0 °C, é de pouco mais de 30%.

iv. Considere uma expansão de Joule (também conhecida como "expansão livre"), que é um processo irreversível, de um mol de um gás ideal monoatômico confinado inicialmente num volume $V_i$ e que termina o processo confinado num volume $V_f$. Ao final da expansão de Joule, a variação da entropia do gás terá sido $\Delta S\propto\ln(V_i+V_f)$.

As afirmativas (i) a (iv), nesta ordem, estão ("C" para "certa" e "E" para "errada"):

- [x] E, C, E, E
- [ ] E, C, E, C
- [ ] E, C, C, C
- [ ] E, E, E, C
- [ ] C, E, C, E

# es
Considera las afirmaciones de abajo:

i. Si $C_V$ y $C_p$ son las capacidades térmicas molares a volumen y a presión constante de un gas ideal monoatómico, entonces $C_p-C_V=R$, mientras que para un líquido $C_p-C_V=2R$ y para un sólido $C_p-C_V=3R$.

ii. En un diagrama $P-V$, las isotermas nunca se cruzan entre sí, y lo mismo vale para las adiabáticas. En este tipo de diagrama, una adiabática puede cruzar varias isotermas.

iii. La eficiencia máxima posible de una máquina térmica que opera entre dos reservorios térmicos, uno a 100 °C y el otro a 0 °C, es de poco más de 30%.

iv. Considera una expansión de Joule (también llamada "expansión libre"), que es un proceso irreversible, de un mol de un gas ideal monoatómico confinado al inicio en un volumen $V_i$ y que termina confinado en un volumen $V_f$. Al final de la expansión de Joule, la variación de la entropía del gas habrá sido $\Delta S\propto\ln(V_i+V_f)$.

Las afirmaciones (i) a (iv), en este orden, son ("C" para "correcta" y "E" para "equivocada"):

- [x] E, C, E, E
- [ ] E, C, E, C
- [ ] E, C, C, C
- [ ] E, E, E, C
- [ ] C, E, C, E

# pistas
1. Para (i), $C_p-C_V$ aparece porque el material se dilata y hace trabajo al calentarse. ¿Cuánto se dilata un sólido o un líquido?
2. Para (iii), la eficiencia de Carnot usa temperaturas en kelvin.
3. Para (iv), prueba el caso $V_f=V_i$. ¿Cuánto debe valer $\Delta S$?

# errores

1. La (iv) es equivocada: $\Delta S=R\ln\frac{V_f}{V_i}$. Depende del cociente de los volúmenes, no de la suma.
2. La (iii) es equivocada: la eficiencia máxima es $1-\frac{273}{373}\approx27\%$. La (iv) también lo es: $\Delta S=R\ln\frac{V_f}{V_i}$.
3. La (ii) es correcta: por cada punto pasa una sola isoterma y una sola adiabática. La (iv) es equivocada: $\Delta S=R\ln\frac{V_f}{V_i}$.
4. La (i) es equivocada: $C_p-C_V=R$ solo vale para gases ideales, y en líquidos y sólidos la diferencia es pequeña. La (ii) es correcta, y la (iii) es equivocada: el máximo es $27\%$.

# solución
**Afirmación (i): equivocada.** $C_p-C_V=R$ vale para el gas ideal, porque al calentarlo a presión constante hace un trabajo $p\,\Delta V=R\,\Delta T$ por mol. Los líquidos y los sólidos se dilatan muy poco, y no hay para ellos una regla de $2R$ o $3R$. En un sólido común la diferencia es mucho menor que $R$. El valor $3R$ recuerda a la ley de Dulong y Petit, que habla de $C_V$ y no de la diferencia.

**Afirmación (ii): correcta.** En cada punto $(P,V)$ el gas tiene una sola temperatura, así que dos isotermas distintas no se cruzan. También tiene una sola entropía, y dos adiabáticas reversibles distintas no se cruzan. En una expansión adiabática la temperatura baja de forma continua, y la curva cruza muchas isotermas.

**Afirmación (iii): equivocada.** La eficiencia máxima es la de Carnot, con las temperaturas en kelvin:

$$\eta=1-\frac{T_f}{T_c}=1-\frac{273}{373}=\frac{100}{373}\approx0{,}27$$

Es menos de 30 %.

**Afirmación (iv): equivocada.** En la expansión libre no hay trabajo ni calor, así que la energía interna no cambia. En un gas ideal eso significa que la temperatura tampoco. La entropía es función de estado, y se puede calcular con otro proceso entre los mismos estados. Se usa una isoterma reversible, donde el calor es igual al trabajo:

$$\Delta S=\int\frac{\dd Q}T=\int_{V_i}^{V_f}\frac{p\,\dd V}T=\int_{V_i}^{V_f}\frac{R\,\dd V}V$$

$$\Delta S=R\ln\frac{V_f}{V_i}$$

Depende del cociente de los volúmenes, no de su suma. El orden es E, C, E, E.

**Comprobación.** Si $V_f=V_i$ no pasa nada, y $\ln(V_f/V_i)=0$. En cambio, $\ln(2V_i)$ no es cero. Además, el argumento de un logaritmo no puede tener unidades.

**Error común.** Decir que $\Delta S=0$ en la expansión libre porque $Q=0$. El proceso es irreversible, y $\Delta S=\int\dd Q/T$ solo vale en uno reversible.
