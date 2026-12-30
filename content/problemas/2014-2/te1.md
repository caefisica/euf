---
title: Ciclo con dos isobaras y dos adiabáticas
topics: [ciclos, procesos]
---

# pt

Um gás ideal contido num recipiente, inicialmente com volume $V_A$ e pressão $p_A$ (estado A), sofre expansão isobárica até atingir o volume $V_B$ (estado B). O gás sofre então uma expansão adiabática, até que sua pressão seja $p_C$ (estado C), de forma que uma contração isobárica (até o estado D) seguida de uma compressão adiabática levem o gás novamente à situação inicial (estado A). Considere dada a razão $\gamma$ entre os calores específicos do gás a pressão constante e a volume constante.

(a) Represente as transformações descritas acima em um diagrama $p-V$, indicando os estados A, B, C e D.

(b) Calcule o calor trocado em cada trecho do ciclo, em termos de $p_A$, $V_A$, $V_B$, $p_C$ e $\gamma$.

(c) Determine a eficiência do ciclo, isto é, a razão entre o trabalho realizado pelo gás e o calor absorvido por ele.

# es

Un gas ideal contenido en un recipiente, inicialmente con volumen $V_A$ y presión $p_A$ (estado A), sufre una expansión isobárica hasta alcanzar el volumen $V_B$ (estado B). Después sufre una expansión adiabática hasta que su presión es $p_C$ (estado C), de modo que una contracción isobárica (hasta el estado D) seguida de una compresión adiabática llevan el gas otra vez a la situación inicial (estado A). La razón $\gamma$ entre los calores específicos del gas a presión constante y a volumen constante es un dato.

(a) Representa las transformaciones anteriores en un diagrama $p-V$ e indica los estados A, B, C y D.

(b) Calcula el calor intercambiado en cada tramo del ciclo, en términos de $p_A$, $V_A$, $V_B$, $p_C$ y $\gamma$.

(c) Determina la eficiencia del ciclo, es decir, la razón entre el trabajo realizado por el gas y el calor que absorbe.

# pistas

(a) Las isobaras son horizontales. Las dos adiabáticas bajan al aumentar el volumen.

(b) En una isobara $Q=nC_p\Delta T$, con $nR\Delta T=p\,\Delta V$. Usa $pV^\gamma=$ constante para hallar $V_C$ y $V_D$.

(c) En un ciclo $W$ es igual al calor neto.

# resultados

(a) Tu esquema debe mostrar:

- A y B en la horizontal de arriba, $p=p_A$, con $V_A<V_B$
- D y C en la horizontal de abajo, $p=p_C$, con $V_D<V_C$
- dos curvas adiabáticas, de B a C y de D a A
- el sentido A → B → C → D, horario

(b) Calor que recibe el gas:

- AB: $\dfrac\gamma{\gamma-1}\,p_A(V_B-V_A)$
- BC y DA: cero
- CD: $-\dfrac\gamma{\gamma-1}\,p_A(V_B-V_A)\allowbreak\bigg(\dfrac{p_C}{p_A}\bigg)^{(\gamma-1)/\gamma}$

(c) $\eta=1-\bigg(\dfrac{p_C}{p_A}\bigg)^{(\gamma-1)/\gamma}$

# solución

(a) Las isobaras son tramos horizontales. Las adiabáticas siguen $pV^\gamma=$ constante y unen las dos presiones:

![Ciclo en el plano p–V: A y B a presión p_A, C y D a presión p_C, con curvas adiabáticas de B a C y de D a A](te1-ciclo.svg)

El ciclo se recorre en sentido horario: el gas realiza trabajo neto positivo.

(b) **Adiabáticas.** En BC y DA no hay calor:

$$Q_{BC}=Q_{DA}=0$$

**Calor en una isobara.** Con $C_p=\gamma R/(\gamma-1)$ y $nR\Delta T=p\,\Delta V$:

$$Q=nC_p\Delta T=\frac\gamma{\gamma-1}\,p\,\Delta V$$

**Tramo AB.** El gas absorbe calor:

$$Q_{AB}=\frac\gamma{\gamma-1}\,p_A(V_B-V_A)$$

**Volúmenes de C y D.** De $p_AV_B^\gamma=p_CV_C^\gamma$ y $p_AV_A^\gamma=p_CV_D^\gamma$:

$$V_C=V_B\bigg(\frac{p_A}{p_C}\bigg)^{1/\gamma}$$

$$V_D=V_A\bigg(\frac{p_A}{p_C}\bigg)^{1/\gamma}$$

**Tramo CD.** El volumen disminuye y el gas cede calor:

$$Q_{CD}=-\frac\gamma{\gamma-1}\,p_C(V_C-V_D)$$

$$Q_{CD}=-\frac\gamma{\gamma-1}\,p_C\bigg(\frac{p_A}{p_C}\bigg)^{1/\gamma}(V_B-V_A)$$

Se reúnen las presiones con $p_C\,(p_A/p_C)^{1/\gamma}=p_A\,(p_C/p_A)^{1-1/\gamma}$:

$$Q_{CD}=-Q_{AB}\bigg(\frac{p_C}{p_A}\bigg)^{(\gamma-1)/\gamma}$$

(c) En un ciclo la energía interna no cambia, así que $W=Q_{AB}+Q_{CD}$. El calor absorbido es $Q_{AB}$:

$$\eta=\frac W{Q_{AB}}=1+\frac{Q_{CD}}{Q_{AB}}$$

$$\eta=1-\bigg(\frac{p_C}{p_A}\bigg)^{(\gamma-1)/\gamma}$$

La eficiencia depende solo del cociente de presiones y de $\gamma$. Es el ciclo de Brayton, el de las turbinas de gas.
