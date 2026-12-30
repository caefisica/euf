---
title: Un ciclo triangular de un gas monoatómico
topics: [ciclos, procesos, entropia]
---

# pt

Uma amostra de 1,0 mol de gás ideal monoatômico (capacidades térmicas molares $C_V=3R/2$ e $C_p=5R/2$) é submetida ao processo termodinâmico cíclico mostrado no diagrama de pressão versus volume da figura abaixo. O ciclo é percorrido no sentido horário. As pressões e os volumes nos pontos A, B e C são mostrados na figura e todas as transformações sofridas pelo gás são reversíveis, seguindo as linhas retas contínuas AB, BC e CA. Dê suas respostas em termos da constante universal dos gases $R$ e da pressão $P_i$ e do volume $V_i$ do gás no ponto A.

![Diagrama P-V com um triângulo. A está em (Vi, Pi), B em (4Vi, Pi/16) e C em (Vi, Pi/16). As setas vão de A para B, de B para C e de C para A.](te1-ciclo.svg)

(a) Encontre as temperaturas $T_A$, $T_B$ e $T_C$ do gás nos pontos A, B e C.

(b) Encontre o calor total trocado entre a vizinhança e o gás a cada ciclo, $Q_\text{ciclo}$.

(c) Calcule o calor trocado entre a vizinhança e o gás entre os pontos A e B, $Q_{AB}$.

(d) Calcule a variação da entropia do gás entre os pontos A e B, $\Delta S_{AB}=S_B-S_A$.

# es

Una muestra de 1,0 mol de gas ideal monoatómico (capacidades caloríficas molares $C_V=3R/2$ y $C_p=5R/2$) recorre el ciclo termodinámico del diagrama de presión contra volumen de la figura. El ciclo se recorre en sentido horario. La figura muestra las presiones y los volúmenes en los puntos A, B y C. Todas las transformaciones son reversibles y siguen las rectas AB, BC y CA. Da tus respuestas en términos de la constante universal de los gases $R$, y de la presión $P_i$ y el volumen $V_i$ del gas en el punto A.

![Diagrama P-V con un triángulo. A está en (Vi, Pi), B en (4Vi, Pi/16) y C en (Vi, Pi/16). Las flechas van de A a B, de B a C y de C a A.](te1-ciclo.svg)

(a) Halla las temperaturas $T_A$, $T_B$ y $T_C$ del gas en los puntos A, B y C.

(b) Halla el calor total intercambiado entre el entorno y el gas en cada ciclo, $Q_\text{ciclo}$.

(c) Calcula el calor intercambiado entre el entorno y el gas entre los puntos A y B, $Q_{AB}$.

(d) Calcula la variación de la entropía del gas entre los puntos A y B, $\Delta S_{AB}=S_B-S_A$.

# pistas

(a) Usa $PV=RT$ en cada punto.

(b) En un ciclo la energía interna no cambia. ¿Qué área mide el trabajo?

(c) Primera ley: suma el trabajo, que es el área bajo la recta AB, y la variación de la energía interna.

(d) La entropía es función de estado: puedes calcularla por cualquier camino entre A y B.

# resultados

(a) $T_A=\dfrac{P_iV_i}R$; $T_B=\dfrac{P_iV_i}{4R}$; $T_C=\dfrac{P_iV_i}{16R}$

(b) $Q_\text{ciclo}=\dfrac{45}{32}P_iV_i$, que el gas recibe.

(c) $Q_{AB}=\dfrac{15}{32}P_iV_i$, que el gas recibe.

(d) $\Delta S_{AB}=-R\ln2$

# solución

(a) Para 1 mol, $T=PV/R$:

$$T_A=\frac{P_iV_i}R$$

$$T_B=\frac1R\cdot\frac{P_i}{16}\cdot4V_i=\frac{P_iV_i}{4R}$$

$$T_C=\frac1R\cdot\frac{P_i}{16}\cdot V_i=\frac{P_iV_i}{16R}$$

(b) El gas vuelve al mismo estado, así que $\Delta U=0$ y $Q_\text{ciclo}=W_\text{ciclo}$. El trabajo es el área del triángulo, positiva porque el ciclo es horario:

$$W_\text{ciclo}=\frac12(4V_i-V_i)\left(P_i-\frac{P_i}{16}\right)$$

$$Q_\text{ciclo}=\frac12\cdot3V_i\cdot\frac{15}{16}P_i=\frac{45}{32}P_iV_i$$

(c) **Trabajo.** Es el área del trapecio bajo la recta AB:

$$W_{AB}=\frac12\left(P_i+\frac{P_i}{16}\right)3V_i=\frac{51}{32}P_iV_i$$

**Energía interna.** Depende solo de la temperatura:

$$\Delta U_{AB}=\frac32R(T_B-T_A)=\frac32\left(\frac14-1\right)P_iV_i$$

$$\Delta U_{AB}=-\frac98P_iV_i=-\frac{36}{32}P_iV_i$$

**Primera ley.**

$$Q_{AB}=\Delta U_{AB}+W_{AB}=\frac{15}{32}P_iV_i$$

(d) Para 1 mol de gas ideal, $dS=C_V\frac{dT}T+R\frac{dV}V$. Integramos entre A y B:

$$\Delta S_{AB}=\frac32R\ln\frac{T_B}{T_A}+R\ln\frac{V_B}{V_A}$$

$$\Delta S_{AB}=\frac32R\ln\frac14+R\ln4=-\frac12R\ln4$$

$$\Delta S_{AB}=-R\ln2$$

**¿Entra calor y baja la entropía?** Sí. En la primera parte de AB el gas recibe calor a temperatura alta, y en la última lo cede a temperatura baja. El calor cedido es menor, pero cada joule cuenta más en $dQ/T$.
