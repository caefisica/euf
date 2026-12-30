---
title: Escalón de potencial
topics: [potenciales-1d]
---

# pt

Considere a dinâmica quântica de um feixe de partículas de massa $m$ que se movem exclusivamente ao longo do eixo $x$ de um sistema de coordenadas, no sentido de $x$ positivo. Elas estão sujeitas a um potencial degrau ($V_0>0$)

$$V(x)=\begin{cases}0,&\text{se }x<0,\\V_0,&\text{se }x>0.\end{cases}$$

(a) Se a energia total $E$ de cada partícula é tal que $E>V_0$, encontre a forma geral da solução da equação de Schrödinger independente do tempo nas duas regiões do potencial.

(b) Segundo a Mecânica Clássica, quando $E>V_0$ todas as partículas passam pelo degrau de potencial. Segundo a Mecânica Quântica, entretanto, algumas partículas são refletidas. Qual é o percentual de partículas refletidas pelo degrau de potencial para $E>V_0$?

(c) Considere agora que $E<V_0$. Qual é a forma geral da solução da equação de Schrödinger independente do tempo para $x>0$?

(d) Determine a probabilidade de reflexão quando $E=V_0/2$.

# es

Considera la dinámica cuántica de un haz de partículas de masa $m$ que se mueven solo a lo largo del eje $x$, en el sentido de $x$ positivo. Están sujetas a un potencial escalón ($V_0>0$)

$$V(x)=\begin{cases}0,&\text{si }x<0,\\V_0,&\text{si }x>0.\end{cases}$$

(a) Si la energía total $E$ de cada partícula cumple $E>V_0$, encuentra la forma general de la solución de la ecuación de Schrödinger independiente del tiempo en las dos regiones del potencial.

(b) Según la mecánica clásica, cuando $E>V_0$ todas las partículas pasan el escalón de potencial. Según la mecánica cuántica, en cambio, algunas se reflejan. ¿Qué porcentaje de las partículas refleja el escalón para $E>V_0$?

(c) Considera ahora $E<V_0$. ¿Cuál es la forma general de la solución de la ecuación de Schrödinger independiente del tiempo para $x>0$?

(d) Determina la probabilidad de reflexión cuando $E=V_0/2$.

# pistas

(a) En cada región el potencial es constante y $E>V$: las soluciones son ondas planas. El haz llega solo desde la izquierda.

(b) Exige que $\psi$ y $\psi'$ sean continuas en $x=0$ y calcula $|B/A|^2$.

(c) Ahora $E-V_0<0$ y las soluciones son exponenciales reales. La función de onda no puede crecer sin límite.

(d) Para $E=V_0/2$ las constantes de las dos regiones son iguales.

# resultados

(a) $\psi=Ae^{ik_1x}+Be^{-ik_1x}$ para $x<0$ y $\psi=Ce^{ik_2x}$ para $x>0$, con $k_1=\dfrac{\sqrt{2mE}}\hbar$ y $k_2=\dfrac{\sqrt{2m(E-V_0)}}\hbar$. Para $x>0$ falta $De^{-ik_2x}$ porque nada llega desde la derecha.

(b) $100\,\%\times\left(\dfrac{\sqrt E-\sqrt{E-V_0}}{\sqrt E+\sqrt{E-V_0}}\right)^2$

(c) $\psi=Ce^{-\kappa x}$, con $\kappa=\dfrac{\sqrt{2m(V_0-E)}}\hbar$. El término $De^{\kappa x}$ se descarta porque diverge.

(d) $R=1$

# solución

(a) **Región $x<0$.** La ecuación es

$$-\frac{\hbar^2}{2m}\psi''=E\psi$$

o sea $\psi''=-k_1^2\psi$, con $k_1=\sqrt{2mE}/\hbar$. Su solución general es

$$\psi_1=Ae^{ik_1x}+Be^{-ik_1x}$$

El primer término es el haz incidente y el segundo, el reflejado.

**Región $x>0$.** Ahora $\psi''=-k_2^2\psi$, con $k_2=\sqrt{2m(E-V_0)}/\hbar$:

$$\psi_2=Ce^{ik_2x}+De^{-ik_2x}$$

El término con $D$ es una onda que viene desde la derecha. Como el haz llega solo desde la izquierda, $D=0$.

(b) **Continuidad en $x=0$.** De $\psi$ y de $\psi'$:

$$A+B=C$$

$$k_1(A-B)=k_2C$$

**Amplitud reflejada.** Sustituimos $C$ en la segunda:

$$k_1(A-B)=k_2(A+B)$$

$$\frac BA=\frac{k_1-k_2}{k_1+k_2}$$

**Reflexión.** La onda incidente y la reflejada tienen la misma velocidad, así que la fracción reflejada es $R=|B/A|^2$. El factor $\sqrt{2m}/\hbar$ se cancela:

$$R=\left(\frac{\sqrt E-\sqrt{E-V_0}}{\sqrt E+\sqrt{E-V_0}}\right)^2$$

El porcentaje es $100R$. Se acerca a 100 % cuando $E\to V_0$ y a 0 cuando $E\gg V_0$.

(c) Para $x>0$, $V_0-E>0$ y la ecuación es $\psi''=\kappa^2\psi$, con $\kappa=\sqrt{2m(V_0-E)}/\hbar$:

$$\psi=Ce^{-\kappa x}+De^{\kappa x}$$

El segundo término crece sin límite cuando $x\to\infty$, así que $D=0$ y

$$\psi=Ce^{-\kappa x}$$

(d) **Continuidad en $x=0$.** Para $x<0$ la solución es la de (a):

$$A+B=C$$

$$ik_1(A-B)=-\kappa C$$

$$\frac BA=\frac{ik_1+\kappa}{ik_1-\kappa}$$

**Caso $E=V_0/2$.** Entonces $V_0-E=E$ y $\kappa=k_1$:

$$\frac BA=\frac{i+1}{i-1}=-i$$

$$R=|-i|^2=1$$

Todas las partículas se reflejan. Pasa lo mismo para cualquier $E<V_0$, porque el numerador y el denominador de $B/A$ tienen siempre el mismo módulo.
