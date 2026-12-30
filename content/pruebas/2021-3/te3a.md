---
title: Ciclo triangular en el diagrama T-S
topics: [ciclos, entropia]
paper: false
---
# pt
Um estudante analisa um motor operando segundo um ciclo reversível representado pelas linhas orientadas do diagrama de temperatura ($T$) versus entropia ($S$) abaixo:

![Diagrama de T em função de S. O ciclo é um triângulo: vai de S1 a S2 na temperatura constante 2T0, desce até T0 com a entropia S2 constante, e volta em linha reta ao ponto inicial, em S1 e 2T0.](te3a-ciclo.svg)

Considere que o gás no motor é ideal. A ideia do estudante é então comparar o rendimento $\eta$ deste ciclo com o rendimento $\eta_{carnot}$ de um ciclo de Carnot funcionando entre duas fontes às mesmas temperaturas $T_0$ e $2T_0$. Sendo assim ele concluirá que:

- [x] $\eta=\eta_{carnot}/2$
- [ ] $\eta=\eta_{carnot}/4$
- [ ] $\eta=3\eta_{carnot}/4$
- [ ] $\eta=\eta_{carnot}$
- [ ] $\eta=5\eta_{carnot}/9$

# es
Un estudiante analiza un motor que opera según el ciclo reversible representado por las líneas orientadas del siguiente diagrama de temperatura ($T$) contra entropía ($S$):

![Diagrama de T en función de S. El ciclo es un triángulo: va de S1 a S2 a la temperatura constante 2T0, baja hasta T0 con la entropía S2 constante, y vuelve en línea recta al punto inicial, en S1 y 2T0.](te3a-ciclo.svg)

Considera que el gas del motor es ideal. La idea del estudiante es comparar el rendimiento $\eta$ de este ciclo con el rendimiento $\eta_{carnot}$ de un ciclo de Carnot que funciona entre dos fuentes a las mismas temperaturas $T_0$ y $2T_0$. Entonces concluirá que:

# pistas
1. En un proceso reversible, $\dd Q=T\,\dd S$: el calor es el área bajo la curva en el diagrama $T$-$S$.
2. El trabajo neto es el área encerrada por el ciclo. El calor absorbido es el área bajo el tramo donde $S$ aumenta.
3. Divide las dos áreas y compara con $\eta_{carnot}=1-T_{\text{fría}}/T_{\text{caliente}}$.

# errores

1. $\frac14$ es el rendimiento $\eta$, no la razón entre $\eta$ y $\eta_{carnot}$. Falta dividirlo entre $\eta_{carnot}=\frac12$.
2. El trabajo es el área del triángulo, la mitad del rectángulo de Carnot con el mismo calor absorbido. La razón es $\frac12$, no $\frac34$.
3. Solo se iguala a Carnot un ciclo que cede todo el calor a $T_0$. Este lo cede a temperaturas entre $T_0$ y $2T_0$.
4. El triángulo y el rectángulo de Carnot absorben el mismo calor, $2T_0(S_2-S_1)$. La razón entre sus áreas es exactamente $\frac12$.

# solución
En un proceso reversible $\dd Q=T\,\dd S$. En el diagrama de $T$ contra $S$, el calor de cada tramo es el área bajo la línea: positivo si $S$ aumenta y negativo si disminuye. Sea $\Delta S=S_2-S_1$.

**Tramo horizontal, de $S_1$ a $S_2$.** La temperatura es constante, $2T_0$, y la entropía aumenta. El gas absorbe

$$Q_{\text{abs}}=2T_0\,\Delta S$$

**Tramo vertical, de $2T_0$ a $T_0$.** La entropía no cambia, así que $Q=0$.

**Tramo inclinado, de $S_2$ a $S_1$.** La entropía disminuye y el gas cede calor. El área bajo la recta es la de un trapecio, con alturas $T_0$ y $2T_0$:

$$Q_{\text{ced}}=\frac{T_0+2T_0}{2}\,\Delta S=\frac32T_0\,\Delta S$$

**Trabajo.** Al completar el ciclo, la energía interna vuelve a su valor. El trabajo es el calor neto:

$$W=Q_{\text{abs}}-Q_{\text{ced}}$$

$$W=2T_0\,\Delta S-\frac32T_0\,\Delta S=\frac12T_0\,\Delta S$$

**Rendimiento.** Es el trabajo dividido entre el calor absorbido:

$$\eta=\frac{W}{Q_{\text{abs}}}=\frac{\frac12T_0\,\Delta S}{2T_0\,\Delta S}=\frac14$$

**Comparación con Carnot.** Entre las mismas temperaturas,

$$\eta_{carnot}=1-\frac{T_0}{2T_0}=\frac12$$

La razón es

$$\frac{\eta}{\eta_{carnot}}=\frac{1/4}{1/2}=\frac12$$

Por lo tanto, $\eta=\eta_{carnot}/2$.

**Comprobación.** El trabajo neto debe ser el área encerrada, un triángulo de base $\Delta S$ y altura $T_0$: $\frac12T_0\,\Delta S$, lo mismo. Además $\eta<\eta_{carnot}$, como exige la segunda ley.

**Error común.** Marcar $\eta_{carnot}/4$. El valor $\frac14$ es $\eta$, no la razón entre $\eta$ y $\eta_{carnot}$.
