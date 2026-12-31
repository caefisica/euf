---
title: Expansión isotérmica y expansión libre
topics: [procesos, entropia]
---

# pt

Um mol de um gás ideal monoatômico se encontra na temperatura $T$ e ocupa um volume $V$. A energia interna por mol de um gás ideal é dada por $u=c_VT$, onde $c_V$ é o calor específico molar, que é considerado constante. Responda as questões abaixo:

(a) Considere a situação em que o gás se encontra em contato com um reservatório térmico na temperatura $T$ e sofre uma expansão quase-estática reversível na qual o seu volume passa de $V$ para $2V$. Calcule o trabalho realizado pelo gás durante a sua expansão.

(b) Ainda com relação ao processo físico descrito no item (a), determine o calor trocado pelo gás com o reservatório térmico.

(c) Determine as variações de entropia do gás e do reservatório térmico no processo descrito no item (a).

(d) Considere agora a situação em que o gás está isolado e sofre uma expansão livre na qual o seu volume passa de $V$ para $2V$. Determine as variações de entropia do gás e do universo durante o processo de expansão livre.

# es

Un mol de un gas ideal monoatómico está a la temperatura $T$ y ocupa un volumen $V$. La energía interna por mol de un gas ideal es $u=c_VT$, donde $c_V$ es el calor específico molar, que se considera constante. Responde:

(a) Considera la situación en que el gas está en contacto con un reservorio térmico a la temperatura $T$ y sufre una expansión cuasiestática reversible en la que su volumen pasa de $V$ a $2V$. Calcula el trabajo que realiza el gas durante la expansión.

(b) Para el mismo proceso de (a), determina el calor que intercambia el gas con el reservorio térmico.

(c) Determina las variaciones de entropía del gas y del reservorio térmico en el proceso de (a).

(d) Considera ahora la situación en que el gas está aislado y sufre una expansión libre en la que su volumen pasa de $V$ a $2V$. Determina las variaciones de entropía del gas y del universo durante la expansión libre.

# pistas

(a) $T$ es constante. Integra $P\,dV$ con $P=RT/V$.

(b) ¿Cuánto cambia $u$ si $T$ no cambia?

(c) $\Delta S=Q/T$ en un proceso reversible a $T$ constante.

(d) $S$ depende solo del estado inicial y final. ¿Cambia $T$ en la expansión libre?

# resultados

(a) $W=RT\ln2$

(b) $Q=RT\ln2$, que el gas recibe

(c) Gas: $+R\ln2$

Reservorio: $-R\ln2$

(d) $+R\ln2$ para el gas y también para el universo

# solución

(a) **Trabajo a $T$ constante.** Para un mol, $P=RT/V$:

$$W=\int_V^{2V}\frac{RT}{V'}\,dV'=RT\ln2$$

(b) **Primera ley.** $u=c_VT$ no cambia porque $T$ es constante:

$$Q=\Delta U+W=RT\ln2$$

Es positivo: el gas recibe calor del reservorio.

(c) **Gas.** El proceso es reversible y a $T$ constante:

$$\Delta S_{gas}=\frac QT=R\ln2$$

**Reservorio.** Cede el mismo calor a la misma temperatura:

$$\Delta S_{res}=-\frac QT=-R\ln2$$

La suma es cero, como en todo proceso reversible.

(d) **Temperatura final.** El gas está aislado y no empuja nada: $Q=0$ y $W=0$. Entonces $\Delta U=0$ y $T$ no cambia.

**Gas.** El estado final, $(T,2V)$, es el mismo que en (a). La entropía es función de estado:

$$\Delta S_{gas}=R\ln2$$

No se puede usar $Q/T$ con $Q=0$, porque el proceso es irreversible.

**Universo.** El entorno no intercambia nada, así que su entropía no cambia:

$$\Delta S_{univ}=R\ln2>0$$
