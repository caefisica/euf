---
title: Ciclo con isoterma hasta el doble de volumen
topics: [ciclos, procesos]
paper: true
---
# pt
Considere um mol de um gás ideal monoatômico $(C_V=\tfrac{3R}{2})$ que realiza um processo cíclico quase-estático A-B-C-A, conforme ilustra a figura. A etapa A-B é isocórica, a etapa B-C é isotérmica e a etapa C-A é isobárica. O trabalho realizado pelo gás ao longo do ciclo é

![Diagrama P-V. De A (V0, P0) sobe na vertical até B (V0, 2P0), desce por uma isoterma até C (2V0, P0) e volta a A na horizontal.](te3a-ciclo.svg)

- [x] $W_{ciclo}=P_0V_0(\ln4-1)$.
- [ ] $W_{ciclo}=P_0V_0(\ln4+1)$.
- [ ] $W_{ciclo}=P_0V_0(\ln4-2)$.
- [ ] $W_{ciclo}=P_0V_0$.
- [ ] $W_{ciclo}=-P_0V_0$.

# es
Considera un mol de un gas ideal monoatómico $(C_V=\tfrac{3R}{2})$ que realiza un proceso cíclico cuasiestático A-B-C-A, como muestra la figura. La etapa A-B es isocórica, la etapa B-C es isotérmica y la etapa C-A es isobárica. El trabajo que hace el gas a lo largo del ciclo es

![Diagrama P-V. De A (V0, P0) sube en vertical hasta B (V0, 2P0), baja por una isoterma hasta C (2V0, P0) y vuelve a A en horizontal.](te3a-ciclo.svg)

# pistas
1. El trabajo del ciclo es la suma de los trabajos de las tres etapas, con su signo. Una de ellas no aporta nada.
2. En la isoterma $PV$ es constante, y su valor se lee en el punto B.
3. En la isobárica el gas se comprime de $2V_0$ a $V_0$: ese trabajo es negativo.

# errores

1. Suma el trabajo de la etapa C-A. En ella el gas se comprime, así que su trabajo es negativo.
2. Toma $P_0\cdot2V_0$ como trabajo de la etapa C-A. El volumen solo cambia de $2V_0$ a $V_0$, y el trabajo es $-P_0V_0$.
3. Es el tamaño del trabajo en la etapa C-A, con el signo cambiado. Falta el de la isoterma B-C, $P_0V_0\ln4$.
4. Es solo el trabajo de la etapa C-A. Además, el ciclo va en sentido horario, así que el trabajo total es positivo.

# solución
El proceso es cuasiestático, así que el trabajo que hace el gas en cada etapa es $W=\int P\dd V$. El del ciclo es la suma de las tres etapas.

**A-B, isocórica.** El volumen no cambia, $\dd V=0$:

$$W_{AB}=0$$

**B-C, isotérmica.** Con $T$ constante, $PV=RT$ no cambia. Vale lo mismo que en B, donde $P=2P_0$ y $V=V_0$:

$$PV=2P_0V_0\quad\Rightarrow\quad P=\frac{2P_0V_0}V$$

El volumen va de $V_0$ a $2V_0$:

$$W_{BC}=\int_{V_0}^{2V_0}\frac{2P_0V_0}{V}\dd V=2P_0V_0\ln\frac{2V_0}{V_0}$$

$$W_{BC}=2P_0V_0\ln2=P_0V_0\ln4$$

En el último paso, $2\ln2=\ln2^2=\ln4$.

**C-A, isobárica.** La presión es $P_0$ y sale de la integral. El volumen va de $2V_0$ a $V_0$:

$$W_{CA}=P_0(V_0-2V_0)=-P_0V_0$$

Es negativo porque el gas se comprime.

**Ciclo.** Se suman las tres etapas:

$$W_{ciclo}=P_0V_0(\ln4-1)$$

**Comprobación.** $\ln4-1\approx0{,}39$. El triángulo ABC, con catetos $P_0$ y $V_0$, tiene área $0{,}5\,P_0V_0$. La isoterma es convexa y pasa por debajo de la recta BC, así que el área del ciclo debe ser menor. También es positiva, como corresponde a un ciclo recorrido en sentido horario.

**Error común.** Cambiar el signo de la compresión C-A da $\ln4+1$. El dato $C_V$ no hace falta: solo serviría para calcular los calores.
