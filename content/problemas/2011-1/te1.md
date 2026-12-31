---
title: Entropía del gas ideal y ciclo de Carnot
topics: [entropia, ciclos]
---

# pt

Considere $n$ moles de um gás ideal mono-atômico.

![Ciclo no plano P-V. De A a B pela isoterma Tq, de B a C por uma adiabática, de C a D pela isoterma Tf e de D a A por outra adiabática](te1-carnot.svg)

(a) Usando a primeira lei da termodinâmica, expresse a entropia do gás como função de $T$, $V$, e $n$.

(b) Um ciclo de Carnot corresponde a: 1) uma expansão isotérmica reversível à temperatura $T_q$; 2) uma expansão adiabática reversível até a temperatura $T_f$; 3) uma compressão isotérmica reversível à temperatura $T_f$; 4) uma compressão adiabática reversível (use a notação da figura). Calcule o trabalho realizado e o calor trocado em cada um dos 4 processos do ciclo de Carnot para $n$ moles de um gás ideal.

(c) Calcule a eficiência do ciclo.

# es

Considera $n$ moles de un gas ideal monoatómico.

![Ciclo en el plano P-V. De A a B por la isoterma Tq, de B a C por una adiabática, de C a D por la isoterma Tf y de D a A por otra adiabática](te1-carnot.svg)

(a) Usa la primera ley de la termodinámica para expresar la entropía del gas como función de $T$, $V$ y $n$.

(b) Un ciclo de Carnot corresponde a: 1) una expansión isotérmica reversible a la temperatura $T_q$; 2) una expansión adiabática reversible hasta la temperatura $T_f$; 3) una compresión isotérmica reversible a la temperatura $T_f$; 4) una compresión adiabática reversible (usa la notación de la figura). Calcula el trabajo realizado y el calor intercambiado en cada uno de los 4 procesos del ciclo de Carnot para $n$ moles de un gas ideal.

(c) Calcula la eficiencia del ciclo.

# pistas

(a) $T\,dS=dU+P\,dV$, con $U=\frac32nRT$. Para la dependencia en $n$, recuerda que $S$ es extensiva.

(b) En una isoterma $\Delta U=0$. En una adiabática $Q=0$. Relaciona $V_C/V_D$ con $V_B/V_A$.

(c) $\eta=W_{total}/Q_1$, con $Q_1$ el calor que entra a $T_q$.

# resultados

(a) $S=nR\bigg[\dfrac32\ln T+\ln\dfrac Vn\bigg]+n\,s_0$, con $s_0$ constante

(b) $W$ es el trabajo que hace el gas y $Q$ el calor que recibe:

- 1, A→B: $W=Q=nRT_q\ln\dfrac{V_B}{V_A}$
- 2, B→C: $Q=0$, $W=\dfrac32nR(T_q-T_f)$
- 3, C→D: $W=Q=-nRT_f\ln\dfrac{V_C}{V_D}$
- 4, D→A: $Q=0$, $W=-\dfrac32nR(T_q-T_f)$

(c) $\eta=1-\dfrac{T_f}{T_q}$

# solución

(a) **Primera ley.** En un proceso reversible $\delta Q=T\,dS$:

$$dS=\frac{dU}T+\frac{P\,dV}T$$

Con $U=\frac32nRT$ y $P=nRT/V$:

$$dS=\frac32nR\,\frac{dT}T+nR\,\frac{dV}V$$

**Integración.** Con $n$ fijo:

$$S=nR\bigg[\frac32\ln T+\ln V\bigg]+f(n)$$

**Dependencia en $n$.** $S$ es extensiva: si $n$ y $V$ se duplican, $S$ se duplica. Eso exige que $V$ aparezca como $V/n$:

$$S=nR\bigg[\frac32\ln T+\ln\frac Vn\bigg]+n\,s_0$$

$s_0$ es una constante que la termodinámica clásica no fija.

(b) **Convención.** $W$ es el trabajo que hace el gas y $Q$ el calor que recibe: $\Delta U=Q-W$.

**1, isoterma de A a B.** $\Delta U=0$:

$$Q_1=W_1=\int_{V_A}^{V_B}\frac{nRT_q}V\,dV=nRT_q\ln\frac{V_B}{V_A}$$

**2, adiabática de B a C.** $Q_2=0$:

$$W_2=-\Delta U=\frac32nR(T_q-T_f)$$

**3, isoterma de C a D.** $\Delta U=0$:

$$Q_3=W_3=nRT_f\ln\frac{V_D}{V_C}=-nRT_f\ln\frac{V_C}{V_D}$$

El gas cede calor.

**4, adiabática de D a A.** $Q_4=0$:

$$W_4=-\Delta U=-\frac32nR(T_q-T_f)$$

**Relación entre volúmenes.** En las adiabáticas $S$ no cambia. Por (a), $T^{3/2}V$ es constante:

$$T_q^{3/2}V_B=T_f^{3/2}V_C$$

$$T_q^{3/2}V_A=T_f^{3/2}V_D$$

Se divide una entre otra:

$$\frac{V_B}{V_A}=\frac{V_C}{V_D}$$

(c) **Trabajo total.** $W_2$ y $W_4$ se cancelan:

$$W=W_1+W_3=nR(T_q-T_f)\ln\frac{V_B}{V_A}$$

**Eficiencia.** Se divide por el calor que entra:

$$\eta=\frac W{Q_1}=\frac{T_q-T_f}{T_q}=1-\frac{T_f}{T_q}$$
