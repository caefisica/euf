---
title: Ciclo de Carnot en el diagrama T–S
topics: [ciclos]
---

# pt

Um mol de uma determinada substância percorre o ciclo formado pelos trechos A→B, B→C, C→D e D→A conforme mostrado no diagrama temperatura $T$ versus entropia $S$ da figura.

![Diagrama T–S com um retângulo percorrido de A para B, C e D. A está embaixo à esquerda, B em cima à esquerda, C em cima à direita e D embaixo à direita](te1-ciclo.svg)

São dados $T_A$, $S_A$ e as razões $\alpha=T_B/T_A$ e $r=S_C/S_A$. Determine em função dos dados do problema:

(a) o calor trocado em cada um dos trechos e o trabalho total realizado no ciclo;

(b) o rendimento $\eta$ de um motor que opera de acordo com esse ciclo;

(c) o trabalho em cada um dos trechos do ciclo, considerando que a substância seja um gás ideal de capacidade térmica a volume constante $C_V$. Sugestão: utilize os resultados do item (a).

(d) Esboce o ciclo no diagrama $P-V$ para a substância considerada no item anterior orientando e identificando o tipo de processo termodinâmico associado a cada um dos trechos.

# es

Un mol de cierta sustancia recorre el ciclo formado por los tramos A→B, B→C, C→D y D→A, como muestra el diagrama de temperatura $T$ contra entropía $S$ de la figura.

![Diagrama T–S con un rectángulo recorrido de A a B, C y D. A está abajo a la izquierda, B arriba a la izquierda, C arriba a la derecha y D abajo a la derecha](te1-ciclo.svg)

Son datos $T_A$, $S_A$ y las razones $\alpha=T_B/T_A$ y $r=S_C/S_A$. Determina en función de los datos del problema:

(a) el calor intercambiado en cada tramo y el trabajo total realizado en el ciclo;

(b) el rendimiento $\eta$ de un motor que opera según ese ciclo;

(c) el trabajo en cada tramo del ciclo, si la sustancia es un gas ideal de capacidad térmica a volumen constante $C_V$. Sugerencia: usa los resultados de (a).

(d) Esboza el ciclo en el diagrama $P-V$ para la sustancia de la parte anterior, con su sentido, e identifica el tipo de proceso termodinámico de cada tramo.

# pistas

(a) $Q=\int T\,dS$: el calor es el área bajo cada tramo. ¿Cuánto vale $\Delta U$ en un ciclo?

(b) Divide el trabajo entre el calor que entra.

(c) $W=Q-\Delta U$, con $\Delta U=C_V\Delta T$.

(d) Con $S$ constante el proceso es adiabático. En el plano $P-V$, una adiabata cae más rápido que una isoterma.

# resultados

Con $Q>0$ si el calor entra y $W>0$ si lo hace la sustancia:

(a) $Q_{AB}=Q_{CD}=0$

$Q_{BC}=\alpha(r-1)T_AS_A$

$Q_{DA}=-(r-1)T_AS_A$

$W=(\alpha-1)(r-1)T_AS_A$

(b) $\eta=1-\dfrac1\alpha$

(c) Por tramo:

- $W_{AB}=-(\alpha-1)C_VT_A$
- $W_{BC}=\alpha(r-1)T_AS_A$
- $W_{CD}=(\alpha-1)C_VT_A$
- $W_{DA}=-(r-1)T_AS_A$

(d) Tu esquema debe mostrar un ciclo horario con:

- A→B, compresión adiabática
- B→C, expansión isotérmica a $\alpha T_A$
- C→D, expansión adiabática
- D→A, compresión isotérmica a $T_A$

# solución

Se toma $Q>0$ si el calor entra y $W>0$ si lo hace la sustancia. De los datos, $T_B=T_C=\alpha T_A$, $T_D=T_A$, $S_B=S_A$ y $S_C=S_D=rS_A$.

(a) **Tramos verticales.** En A→B y C→D la entropía no cambia:

$$Q_{AB}=Q_{CD}=0$$

**Tramos horizontales.** $T$ es constante y $Q=T\Delta S$:

$$Q_{BC}=\alpha T_A(rS_A-S_A)=\alpha(r-1)T_AS_A$$

$$Q_{DA}=T_A(S_A-rS_A)=-(r-1)T_AS_A$$

**Trabajo total.** En un ciclo $\Delta U=0$, así que $W$ es la suma de los calores:

$$W=(\alpha-1)(r-1)T_AS_A$$

Es el área del rectángulo.

(b) **Rendimiento.** El calor entra solo en B→C:

$$\eta=\frac W{Q_{BC}}=\frac{\alpha-1}\alpha=1-\frac1\alpha$$

Es el de Carnot, $1-T_A/T_B$, y no depende de la sustancia.

(c) **Primera ley en cada tramo.** $W=Q-\Delta U$. En un gas ideal, un mol tiene $\Delta U=C_V\Delta T$.

**Adiabáticos.** $Q=0$ y $W=-C_V\Delta T$:

$$W_{AB}=-C_V(\alpha T_A-T_A)=-(\alpha-1)C_VT_A$$

$$W_{CD}=-C_V(T_A-\alpha T_A)=(\alpha-1)C_VT_A$$

**Isotérmicos.** $\Delta U=0$ y $W=Q$:

$$W_{BC}=\alpha(r-1)T_AS_A$$

$$W_{DA}=-(r-1)T_AS_A$$

Los trabajos adiabáticos se cancelan y la suma es el $W$ de (a).

(d) **Forma de las curvas.** En las isotermas $P\propto1/V$. En las adiabatas $P\propto1/V^\gamma$, con $\gamma>1$: son más empinadas.

![Ciclo P–V horario. B arriba a la izquierda, C a su derecha y más abajo, D abajo a la derecha y A entre B y D](te1-pv.svg)

- **A→B:** compresión adiabática, sube de $T_A$ a $\alpha T_A$
- **B→C:** expansión isotérmica a $\alpha T_A$, entra calor
- **C→D:** expansión adiabática, baja a $T_A$
- **D→A:** compresión isotérmica a $T_A$, sale calor
