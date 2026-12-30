---
title: Trabajo en un ciclo isotérmico, isobárico e isocórico
topics: [ciclos, procesos]
paper: true
---
# pt
Considere 1 mol de um gás ideal monoatômico ($C_v=\frac32R$ e $C_p=\frac52R$) que realiza um ciclo termodinâmico reversível $A\to B\to C\to A$ composto pelas seguintes etapas:

1\. $A\to B$: Expansão **isotérmica** à temperatura $T_0$, a partir do volume $V_A=V_0$ até $V_B=3V_0$.

2\. $B\to C$: Compressão **isobárica** à pressão $P_B$ até que o volume retorne ao valor inicial $V_C=V_0$.

3\. $C\to A$: Aquecimento **isocórico** mantido ao volume $V_0$, retornando o gás ao estado inicial $A$ com temperatura $T_0$.

Assinale a alternativa que expressa corretamente o **trabalho total realizado pelo gás no ciclo** $(W_c)$:

- [x] $W_c=RT_0\left(\ln3-\dfrac23\right)$
- [ ] $W_c=RT_0\ln3$
- [ ] $W_c=\dfrac23RT_0$
- [ ] $W_c=RT_0\left(\ln3+\dfrac23\right)$
- [ ] $W_c=0$

# es
Considera 1 mol de un gas ideal monoatómico ($C_v=\frac32R$ y $C_p=\frac52R$) que realiza un ciclo termodinámico reversible $A\to B\to C\to A$ con las siguientes etapas:

1\. $A\to B$: Expansión **isotérmica** a la temperatura $T_0$, desde el volumen $V_A=V_0$ hasta $V_B=3V_0$.

2\. $B\to C$: Compresión **isobárica** a la presión $P_B$ hasta que el volumen vuelve al valor inicial $V_C=V_0$.

3\. $C\to A$: Calentamiento **isocórico** a volumen $V_0$, que devuelve el gas al estado inicial $A$ con temperatura $T_0$.

Marca la alternativa que expresa correctamente el **trabajo total realizado por el gas en el ciclo** $(W_c)$:

# pistas
1. El trabajo del ciclo es la suma de los trabajos de las tres etapas, con su signo.
2. En la isoterma, $P=RT_0/V$. En la isocora el volumen no cambia: ¿cuánto trabajo hay?
3. Para la compresión necesitas $P_B$, que sale de la ley del gas ideal en $B$.

# errores
1. Es solo el trabajo de la isoterma. Falta restar el que recibe el gas al comprimirse a presión $P_B$.
2. Es el módulo del trabajo en la compresión isobárica. Falta la expansión isotérmica, y el signo.
3. Suma el trabajo de la compresión en vez de restarlo. Al comprimirse, el volumen baja y el gas realiza trabajo negativo.
4. En un ciclo es cero el cambio de energía interna, no el trabajo. El trabajo es el área encerrada en el diagrama $PV$.

# solución
El trabajo del gas en cada etapa es $W=\int P\,\dd V$. Sumamos las tres.

**Isoterma $A\to B$.** Con $P=RT_0/V$:

$$W_{AB}=\int_{V_0}^{3V_0}\frac{RT_0}{V}\,\dd V=RT_0\ln\frac{3V_0}{V_0}=RT_0\ln3$$

**Isobara $B\to C$.** La presión es la de $B$, donde el gas tiene temperatura $T_0$ y volumen $3V_0$:

$$P_B=\frac{RT_0}{3V_0}$$

El volumen baja de $3V_0$ a $V_0$:

$$W_{BC}=P_B(V_0-3V_0)=\frac{RT_0}{3V_0}\,(-2V_0)=-\frac23RT_0$$

**Isocora $C\to A$.** El volumen no cambia, así que $W_{CA}=0$.

**Ciclo.**

$$W_c=RT_0\ln3-\frac23RT_0=RT_0\left(\ln3-\frac23\right)$$

**Comprobación.** $\ln3\approx1{,}10>0{,}67$, así que $W_c>0$. El ciclo va en sentido horario en el diagrama $PV$: la expansión ocurre a mayor presión que la compresión, y el gas entrega trabajo neto.
